"""
zkm_api.py — endpointy ZKM Elbląg (na żywo + dane trzymane w plikach).

Podłączenie w server.py (2 linie, gdziekolwiek po utworzeniu `app`):
    from zkm_api import router as zkm_router
    app.include_router(zkm_router)

Na żywo (krótki cache, współdzielony przez wszystkich klientów):
    GET /api/zkm/live                  wszystkie pojazdy na kursach (CNR_GetVehicles)          cache 5 s
    GET /api/zkm/vehicle/{nb}          dalsza trasa pojazdu + czas planowy/prognoza            cache 6 s
    GET /api/zkm/stop/{poleId}/live    tablica słupka (GetTimetableReal)                       cache 6 s
Z plików (data/zkm/...), odświeżane co tydzień:
    GET /api/zkm/lines                 lista linii + przystanki wariantów A/B
    GET /api/zkm/line/{line}           pełna trasa linii (geometria) wariantów A/B
    GET /api/zkm/timetable?stop=&line= rozkłady tabliczkowe (z folderów timetables/)
"""
import json
import re
import threading
import time
import urllib.parse
from collections import Counter
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from fastapi import APIRouter
from fastapi.responses import FileResponse, Response

import zkm_scraper as Z

Z.DATA_DIR = Path(__file__).parent / "data" / "zkm"      # stała lokalizacja, niezależna od katalogu startu
TZ = ZoneInfo("Europe/Warsaw")
router = APIRouter(prefix="/api/zkm", tags=["zkm"])

STOPS_PATH = "/BusStops/GetMapBusStopListJson?q=&tId=null"
WEEK = 7

# ------------------------------------------------------------------ cache
_cache: dict = {}
_locks: dict = {}


def cached(key, ttl, fn):
    """TTL + blokada na klucz (jedno zapytanie do ZKM niezależnie od liczby klientów); przy błędzie oddaje starą wartość."""
    c = _cache.get(key)
    now = time.time()
    if c and now - c[0] < ttl:
        return c[1]
    lock = _locks.setdefault(key, threading.Lock())
    with lock:
        c = _cache.get(key)
        if c and time.time() - c[0] < ttl:
            return c[1]
        try:
            val = fn()
        except Exception:
            if c:
                return c[1]
            raise
        _cache[key] = (time.time(), val)
        return val


# ------------------------------------------------------------------ dane statyczne (pliki)
def load_routes() -> list:
    f = Z.DATA_DIR / "routes.json"
    if f.exists() and Z.is_fresh(f, WEEK):
        return json.loads(f.read_text(encoding="utf-8"))["routes"]
    try:
        return Z.refresh_routes()
    except Exception:
        if f.exists():
            return json.loads(f.read_text(encoding="utf-8"))["routes"]
        raise


def load_poles() -> dict:
    """{id_słupka: {id,name,code,lat,lng,type}} z GetMapBusStopListJson, z zapasową kopią w data/zkm/poles.json."""
    f = Z.DATA_DIR / "poles.json"

    def fetch():
        data = json.loads(Z.http_get(STOPS_PATH))
        if isinstance(data, str):                    # ZKM potrafi zwrócić JSON zapakowany w napis
            data = json.loads(data)
        poles = {}
        for row in data:
            try:
                pid = int(row[0])
                poles[pid] = {"id": pid, "name": Z._unesc(str(row[1])).strip(), "code": str(row[2]).strip(),
                              "lng": float(row[4]), "lat": float(row[5]),
                              "type": "Tramwaj" if str(row[7]).upper() == "T" else "Autobus"}
            except (TypeError, ValueError, IndexError):
                continue
        if poles:
            Z.save_json_atomic(f, {"fetchedAt": int(time.time()), "poles": list(poles.values())})
        return poles

    try:
        return cached("poles", 1800, fetch)
    except Exception:
        if f.exists():
            return {p["id"]: p for p in json.loads(f.read_text(encoding="utf-8"))["poles"]}
        raise


def track_file(route) -> Path:
    return Z.DATA_DIR / "tracks" / f"{route['routeId']}.json"


def read_track(route):
    f = track_file(route)
    if f.exists():
        try:
            t = json.loads(f.read_text(encoding="utf-8"))
            return t if t.get("paths") else None          # stary format (variants) = do ponownego pobrania
        except json.JSONDecodeError:
            return None
    return None


def _track_fresh(route) -> bool:
    return Z.is_fresh(track_file(route), WEEK) and read_track(route) is not None


def _label_paths(route, paths, stops):
    """
    Nazwa kierunku jak na tablicach przystankowych: dla przystanków należących TYLKO do danego wariantu
    pytamy tablicę na żywo (GetTimetableReal) i bierzemy najczęstszy `dir` tej linii. Awaryjnie: nazwa ostatniego przystanku.
    """
    by_id = {s["id"]: s for s in stops}
    sets = [set(p["ids"][1:-1]) for p in paths]
    for i, p in enumerate(paths):
        others = set().union(*[sets[j] for j in range(len(paths)) if j != i]) if len(paths) > 1 else set()
        uniq = [x for x in p["ids"][1:-1] if x not in others]
        sample = [uniq[len(uniq) * k // 4] for k in (1, 2, 3)] if len(uniq) >= 3 else uniq[:3]
        dirs = Counter()
        for sid in dict.fromkeys(sample):
            try:
                live = cached(f"stop{sid}", 6, lambda s_=sid: _stop_live_fetch(s_))
                for it in live["items"]:
                    if it["line"] == route["line"] and it["dir"]:
                        dirs[it["dir"]] += 1
            except Exception:  # noqa: BLE001
                pass
            time.sleep(0.3)
        if dirs:
            p["label"], p["labelSrc"] = dirs.most_common(1)[0][0], "live"
        else:
            p["label"], p["labelSrc"] = Z.clean_stop_label(by_id[p["ids"][-1]]["name"]), "stop"
    seen = Counter(p["label"] for p in paths)
    for p in paths:                                            # unikalne etykiety
        if seen[p["label"]] > 1:
            p["label"] = f"{p['label']} ({len(p['ids'])} przyst.)"


_tracks_thread = None


def ensure_tracks_async(routes: list):
    """Dociąga (w tle) brakujące/stare trasy linii; ~1 zapytanie na linię + kilka na etykiety, raz na tydzień."""
    global _tracks_thread
    todo = [r for r in routes if not _track_fresh(r)]
    if not todo or (_tracks_thread and _tracks_thread.is_alive()):
        return

    def work():
        for r in todo:
            try:
                text = Z.http_get(f"/Routes/GetTracks?routeId={r['routeId']}&tId=0&transits=1")
                t = Z.parse_tracks(text)
                _label_paths(r, t["paths"], t["stops"])
                Z.save_json_atomic(track_file(r), {"fetchedAt": int(time.time()), "line": r["line"],
                                                    "routeId": r["routeId"], "kind": r["kind"], **t})
            except Exception as e:  # noqa: BLE001
                print(f"[zkm] GetTracks {r['line']} ({r['routeId']}): {e}")
            time.sleep(0.5)

    _tracks_thread = threading.Thread(target=work, daemon=True)
    _tracks_thread.start()


def _learn_label(route, path_key, dest):
    """Gdy pojazd na kursie zna nazwę kierunku (CNR_GetVehicleTimeTable.o) – poprawia etykietę wariantu."""
    f = track_file(route)
    try:
        t = json.loads(f.read_text(encoding="utf-8"))
        for p in t["paths"]:
            if p["key"] == path_key and p.get("labelSrc") != "live" and dest:
                p["label"], p["labelSrc"] = dest, "live"
                Z.save_json_atomic(f, t)
                return
    except Exception:  # noqa: BLE001
        pass


def _stop_obj(stops, sid):
    s = stops[sid]
    return {"id": s["id"], "name": s["name"], "lat": s["lat"], "lng": s["lng"]}


@router.get("/lines")
def get_lines():
    try:
        routes = load_routes()
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "error": f"Brak listy linii: {e}", "lines": []}
    ensure_tracks_async(routes)
    ensure_timetables_async()
    out, ready = [], 0
    for r in routes:
        entry = {"line": r["line"], "routeId": r["routeId"], "kind": r["kind"]}
        t = read_track(r)
        if t:
            ready += 1
            entry["paths"] = [{"key": p["key"], "label": p.get("label") or "—", "labelSrc": p.get("labelSrc"),
                               "stops": [_stop_obj(t["stops"], i) for i in p["idx"]]} for p in t["paths"]]
        out.append(entry)
    return {"ok": True, "ready": ready == len(routes), "loaded": ready, "total": len(routes), "lines": out}


@router.get("/line/{line}")
def get_line(line: str):
    for r in load_routes():
        if r["line"] == line:
            t = read_track(r)
            if not t:
                ensure_tracks_async([r])
                return {"ok": False, "loading": True, "error": "Trasa jest właśnie pobierana, spróbuj za chwilę"}
            return {"ok": True, "line": line, "routeId": r["routeId"], "kind": r["kind"],
                    "paths": {p["key"]: {"label": p.get("label"), "ids": p["ids"], "path": p["path"],
                                         "missingSegments": p["missingSegments"]} for p in t["paths"]}}
    return {"ok": False, "error": f"Nieznana linia {line}"}


# ------------------------------------------------------------------ pojazdy na żywo
def _str(x):
    return x if isinstance(x, str) else ""


def _live_fetch() -> dict:
    routes = load_routes()
    kind_of = {r["line"]: r["kind"] for r in routes}
    q = urllib.parse.quote(",".join(r["line"] for r in routes), safe=",.")
    rows = Z.parse_vehicles(Z.http_get(f"/Routes/CNR_GetVehicles?r={q}"))
    vehicles, idle = [], 0
    for v in rows:
        if not v["onCourse"]:
            idle += 1
            continue
        raw = v["raw"]
        # końcówka wiersza: [..., flagi(BKN), z, do, kierunek°, 0]
        vehicles.append({
            "nb": v["nb"], "line": v["line"], "variant": v["variant"], "kind": kind_of.get(v["line"], "bus"),
            "lat": v["lat"], "lng": v["lng"], "delaySec": -v["delaySec"],   # ZKM: ujemne = spóźniony; u nas dodatnie = spóźniony
            "flags": _str(raw[-5]), "origin": _str(raw[-4]), "dest": _str(raw[-3]),
            "heading": raw[-2] if isinstance(raw[-2], (int, float)) else None,
            "courseStart": v["courseStart"], "nextStart": v["nextStart"], "nextLine": v["nextLine"],
        })
    return {"serverTime": int(time.time() * 1000), "count": len(vehicles), "idle": idle, "vehicles": vehicles}


@router.get("/live")
def get_live():
    try:
        return {"ok": True, **cached("live", 5, _live_fetch)}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "error": f"ZKM CNR_GetVehicles: {e}", "vehicles": []}


# ------------------------------------------------------------------ tablica słupka
def _now_sec() -> int:
    n = datetime.now(TZ)
    return n.hour * 3600 + n.minute * 60 + n.second


def _hm(sec: int) -> str:
    sec %= 86400
    return f"{sec // 3600:02d}:{(sec % 3600) // 60:02d}"


def _stop_live_fetch(pole_id: int) -> dict:
    rt = Z.parse_stop_realtime(Z.http_get(f"/TimeTable/GetTimetableReal?busStopId={pole_id}"))
    kind_of = {r["line"]: r["kind"] for r in load_routes()}
    try:                                                    # bieżące opóźnienia pojazdów (po numerze taborowym)
        veh_delay = {str(v["nb"]): v["delaySec"] for v in cached("live", 5, _live_fetch)["vehicles"]}
    except Exception:  # noqa: BLE001
        veh_delay = {}
    items = []
    for it in rt["items"]:
        known = str(it["nb"]) in veh_delay
        delay = veh_delay.get(str(it["nb"]), 0)             # >0 = spóźniony
        eta = max(0, it["etaSec"] + delay)
        items.append({**it, "kind": kind_of.get(it["line"], "bus"), "delayKnown": known,
                      "delaySec": delay, "delayMin": round(delay / 60) or 0,
                      "etaSec": eta, "etaMin": -(-eta // 60),
                      "schedHm": _hm(it["plannedSec"]), "actualHm": _hm(it["plannedSec"] + delay)})
    items.sort(key=lambda x: x["etaSec"])
    return {"serverTime": int(time.time() * 1000), "stop": rt["stop"], "items": items}


@router.get("/stop/{pole_id}/live")
def get_stop_live(pole_id: int):
    try:
        return {"ok": True, **cached(f"stop{pole_id}", 6, lambda: _stop_live_fetch(pole_id))}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "error": f"ZKM GetTimetableReal: {e}", "items": []}


# ------------------------------------------------------------------ szczegóły pojazdu
def _is_subsequence(needle: list, hay: list) -> int:
    """Ile elementów `needle` pasuje do `hay` zachowując kolejność (zachłannie)."""
    j = hits = 0
    for x in needle:
        while j < len(hay) and hay[j] != x:
            j += 1
        if j < len(hay):
            hits += 1
            j += 1
    return hits


def _vehicle_fetch(nb: int) -> dict:
    vt = Z.parse_vehicle_timetable(Z.http_get(f"/Routes/CNR_GetVehicleTimeTable?n={nb}"))
    poles = load_poles()
    stops = []
    for s in vt["stops"]:
        p = poles.get(s["stopId"], {})
        stops.append({**s, "lat": p.get("lat"), "lng": p.get("lng")})

    # wariant = ten, którego lista przystanków najlepiej pasuje do realnej, dalszej trasy pojazdu
    path_key, scores, passed, total, remaining = None, {}, [], 0, 0
    route = next((r for r in load_routes() if r["line"] == vt["line"]), None)
    t = read_track(route) if route else None
    if t and stops:
        ids = [s["stopId"] for s in stops]
        for p in t["paths"]:
            scores[p["key"]] = (_is_subsequence(ids, p["ids"]), p["ids"][-1] == ids[-1], -len(p["ids"]))
        path_key = max(scores, key=lambda k: scores[k])
        best = next(p for p in t["paths"] if p["key"] == path_key)
        seq = best["ids"]
        if ids[0] in seq:
            k0 = seq.index(ids[0])
            by_id = {s["id"]: s for s in t["stops"]}
            passed = [{"id": i, "name": by_id[i]["name"], "lat": by_id[i]["lat"], "lng": by_id[i]["lng"]}
                      for i in seq[max(0, k0 - 4):k0]]
            total, remaining = len(seq), len(seq) - k0
        if vt["dest"] and scores[path_key][0] >= max(1, len(ids) // 2):
            _learn_label(route, path_key, vt["dest"])

    nxt = None                                               # plan vs prognoza na najbliższym przystanku
    if stops:
        try:
            live = cached(f"stop{stops[0]['stopId']}", 6, lambda: _stop_live_fetch(stops[0]["stopId"]))
            it = next((i for i in live["items"] if str(i["nb"]) == str(nb) and i["line"] == vt["line"]), None)
            if it:
                nxt = {"plannedSec": it["plannedSec"], "schedHm": it["schedHm"], "actualHm": it["actualHm"],
                       "delaySec": it["delaySec"], "delayMin": it["delayMin"]}
        except Exception:  # noqa: BLE001
            nxt = None
    return {"nb": nb, "line": vt["line"], "pathKey": path_key, "dest": vt["dest"], "stops": stops,
            "passed": passed, "next": nxt, "progressPct": round(100 * (1 - remaining / total)) if total else None}


@router.get("/vehicle/{nb}")
def get_vehicle(nb: int):
    try:
        return {"ok": True, **cached(f"veh{nb}", 6, lambda: _vehicle_fetch(nb))}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "error": f"Pojazd {nb} nie jest teraz na kursie ({e})", "stops": []}


# ------------------------------------------------------------------ rozkłady tabliczkowe z plików
_crawl_thread = None
_crawl_info = {"running": False, "last": None}


def ensure_timetables_async():
    """Co tydzień w tle pobiera rozkłady z targets.json (powstaje przez: py zkm_scraper.py spider)."""
    global _crawl_thread
    if _crawl_thread and _crawl_thread.is_alive():
        return
    targets = Z.load_targets()
    stale = [t for t in targets if not Z.is_fresh(Z.timetable_path(t["stopId"], t["line"], t["dirId"]), WEEK)]
    if not stale:
        return

    def work():
        _crawl_info["running"] = True
        try:
            _crawl_info["last"] = Z.crawl(stale, WEEK, delay=0.6, log=lambda m: print("[zkm]", m))
        finally:
            _crawl_info["running"] = False

    _crawl_thread = threading.Thread(target=work, daemon=True)
    _crawl_thread.start()


@router.get("/crawl/status")
def crawl_status():
    targets = Z.load_targets()
    base = Z.DATA_DIR / "timetables"
    files = len(list(base.rglob("*.json"))) if base.exists() else 0
    return {"targets": len(targets), "files": files, "running": _crawl_info["running"], "last": _crawl_info["last"]}


def _dir_name(route_id, stop_id, direction):
    route = next((r for r in load_routes() if r["routeId"] == route_id), None)
    t = read_track(route) if route else None
    if not t:
        return None
    cands = [p for p in t["paths"] if stop_id in p["ids"]]
    if not cands:
        return None
    if len(cands) == 1:
        return cands[0].get("label")
    try:
        i = int(direction) - 1
    except (TypeError, ValueError):
        i = 0
    return cands[min(max(i, 0), len(cands) - 1)].get("label")


@router.get("/timetable")
def get_timetable(stop: int, line: str | None = None):
    ensure_timetables_async()
    base = Z.DATA_DIR / "timetables" / str(stop)
    try:
        stop_name = (load_poles().get(stop) or {}).get("name")
    except Exception:  # noqa: BLE001
        stop_name = None
    if not base.exists():
        return {"ok": True, "available": False, "stopName": stop_name, "items": []}
    items = []
    for ldir in sorted(p for p in base.iterdir() if p.is_dir()):
        if line and ldir.name != Z.safe_line(line):
            continue
        for f in sorted(ldir.glob("*.json")):
            try:
                d = json.loads(f.read_text(encoding="utf-8"))
            except json.JSONDecodeError:
                continue
            items.append({"line": d.get("line"), "dirId": d.get("dirId"), "dir": d.get("dir"),
                          "dirName": _dir_name(d.get("routeId"), stop, d.get("dir")),
                          "fetchedAt": d.get("fetchedAt"), "timetable": d.get("timetable")})
    return {"ok": True, "available": bool(items), "stopName": stop_name, "items": items}


# ------------------------------------------------------------------ zdjęcia taboru (folder fleet/ obok serwera)
FLEET_DIR = Path(__file__).parent / "fleet"


@router.get("/fleet/{name}")
def fleet_photo(name: str):
    if re.fullmatch(r"[A-Za-z0-9_-]+\.(jpg|jpeg|png|webp)", name) and (FLEET_DIR / name).is_file():
        return FileResponse(FLEET_DIR / name, headers={"Cache-Control": "no-cache"})
    return Response(status_code=404)
