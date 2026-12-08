"""
ZKM Elbląg — parsery endpointów + zapis rozkładów do plików (do cotygodniowego odświeżania).

Układ plików (każdy plik = jeden kierunek jednej linii na jednym przystanku):
    data/zkm/routes.json                              lista linii (z głównej strony)
    data/zkm/timetables/<stopId>/<linia>/<dirId>.json rozkład (Niedzielne / Robocze / Sobotnie)

Same parsery nie wymagają internetu (bierze tekst) — dzięki temu da się je testować na wklejonych próbkach.
"""
import html
import json
import os
import re
import sys
import time
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

BASE = os.getenv("ZKM_BASE", "https://rozklad.zkm.elblag.pl")
DATA_DIR = Path(os.getenv("ZKM_DATA_DIR", "data/zkm"))
UA = {"User-Agent": "Mozilla/5.0 ElblagTransitApp/1.0", "Accept": "*/*", "X-Requested-With": "XMLHttpRequest"}


def http_get(path_or_url: str, timeout: int = 30) -> str:
    url = path_or_url if path_or_url.startswith("http") else BASE + path_or_url
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8-sig", errors="replace")


def _unesc(s):
    """ZKM podwójnie koduje encje (Og&amp;#243;lna) – rozpakowujemy do stabilnego tekstu."""
    if not isinstance(s, str):
        return s
    for _ in range(3):
        n = html.unescape(s)
        if n == s:
            break
        s = n
    return s


# ---------------------------------------------------------------- 6. lista linii (strona główna)
def parse_route_list(page_html: str) -> list:
    """<a nav="#route-36389" class="... transport-A" aria-label="Przejdź do linii 14">14</a>"""
    out, seen = [], set()
    for tag in re.findall(r"<a\b[^>]*\bnav=\"#route-\d+\"[^>]*>[^<]*</a>", page_html):
        rid = re.search(r'nav="#route-(\d+)"', tag).group(1)
        kind = re.search(r"transport-([A-Z])", tag)
        name = re.search(r'aria-label="Przejdź do linii ([^"]+)"', tag)
        if rid in seen or not name:
            continue
        seen.add(rid)
        k = kind.group(1) if kind else "?"
        out.append({"routeId": int(rid), "line": name.group(1).strip(),
                    "kind": {"T": "tram", "A": "bus"}.get(k, k)})
    return out


# ---------------------------------------------------------------- 7. rozkład przystankowy (Print)
def parse_print_timetable(page_html: str) -> dict:
    """
    Zwraca {"Niedzielne": ["06:40", ...], "Robocze": [...], "Sobotnie": [...], "_dirIds": ["97017"]}.
    Kolejność kolumn bierze z nagłówka (dayType), więc działa też gdy typów dni jest mniej/więcej.
    """
    day_types = [_unesc(t).strip() for t in re.findall(r'<td class="dayType"[^>]*>\s*([^<]*?)\s*</td>', page_html)]
    result = {d: [] for d in day_types}
    for row in re.split(r"<tr\b", page_html):
        cells = re.findall(r'<td class="departures">(.*?)</td>', row, re.S)
        for idx, cell in enumerate(cells):
            if idx >= len(day_types):
                break
            result[day_types[idx]].extend(re.findall(r'aria-label="(\d{1,2}:\d{2})"', cell))
    dir_ids = sorted(set(re.findall(r'class="departure (\d+)_\d+"', page_html)))
    for d in result:
        result[d] = sorted(result[d], key=lambda t: tuple(int(x) for x in t.split(":")))
    result["_dirIds"] = dir_ids
    return result


# ---------------------------------------------------------------- 1/4. pojazdy na żywo (CNR_GetVehicles)
def parse_vehicles(text: str) -> list:
    """
    Wiersz = lista JSON w <p>. Pewne kolumny (sprawdzone na próbkach): [1]=nb (numer taborowy, ten sam co nb w GetTimetableReal),
    [9]=lng, [10]=lat, [13]=opóźnienie w sekundach, [14]=opóźnienie jako tekst.
    Kolumny [2..4] (linia/wariant/typ), [16] (godz. startu kursu) i [18..21] (następny kurs) – hipotezy z próbek;
    zawsze zachowujemy też surowy wiersz ("raw"), żeby niczego nie tracić.
    """
    out = []
    for m in re.finditer(r"<p>\s*(\[.*?\])\s*</p>", text, re.S):
        try:
            row = json.loads(m.group(1))
        except json.JSONDecodeError:
            continue        # np. ucięty ostatni wiersz
        row = [_unesc(x) for x in row]
        if len(row) < 22:
            continue
        out.append({
            "nb": row[1], "lng": row[9], "lat": row[10],
            "delaySec": row[13], "delayText": row[14],
            "line": row[2] or None, "variant": row[3] or None, "vtype": row[4] or None,
            "courseStart": row[16] or None,
            "nextStart": row[18] or None, "nextLine": row[19] or None, "nextVariant": row[20] or None,
            "onCourse": bool(row[2]),
            "raw": row,
        })
    return out


# ---------------------------------------------------------------- 2. kolejne przystanki pojazdu
def parse_vehicle_timetable(text: str) -> dict:
    root = ET.fromstring(text.strip())
    return {
        "date": root.get("id"), "line": root.get("nr"), "variant": root.get("type"), "dest": _unesc(root.get("o")),
        "stops": [{"seq": int(s.get("lp")), "stopId": int(s.get("id")), "name": _unesc(s.get("name")),
                   "etaText": _unesc(s.get("tm")), "etaSec": int(s.get("s")), "m": s.get("m")}
                  for s in root.findall("Stop")],
    }


# ---------------------------------------------------------------- 5. tablica przystanku na żywo
def parse_stop_realtime(text: str) -> dict:
    """
    <S ts=...> ts = planowa godzina w sekundach od północy, s = sekundy do prognozowanego przyjazdu,
    nb = numer taborowy (łączy z CNR_GetVehicles). Opóźnienie = (teraz + s) - ts.
    """
    root = ET.fromstring(text.strip())
    now_hm = root.get("time")
    now_s = (int(now_hm[:2]) * 3600 + int(now_hm[3:5]) * 60) if now_hm else None
    stop = root.find("Stop")
    items = []
    if stop is None:
        return {"time": now_hm, "stop": None, "items": []}
    for day in stop.findall("Day"):
        for r in day.findall("R"):
            for s in r.findall("S"):
                ts, sec = int(s.get("ts")), int(s.get("s"))
                delay = (now_s + sec - ts) if now_s is not None else None
                items.append({
                    "line": r.get("nr"), "dir": _unesc(r.get("dir")), "vtype": r.get("vt"),
                    "nb": s.get("nb"), "plannedSec": ts, "etaSec": sec, "text": s.get("t"),
                    "delaySec": delay, "dayType": day.get("type"),
                })
    items.sort(key=lambda x: x["etaSec"])
    return {"time": now_hm, "stop": {"id": int(stop.get("id")), "name": _unesc(stop.get("name")), "notice": _unesc(stop.get("ds"))},
            "items": items}


# ---------------------------------------------------------------- 3. trasa linii (GetTracks)
def _pairs(flat):
    return [[flat[i], flat[i + 1]] for i in range(0, len(flat) - 1, 2)]


def clean_stop_label(name: str) -> str:
    """'Ogólna(pętla)' -> 'Ogólna' (nazwa kierunku jak na tablicach), gdy brak lepszej etykiety z kursów."""
    n = re.sub(r"\s*\(.*?\)", "", name or "").strip()
    n = re.sub(r"\s+\d+$", "", n).strip()
    return n or (name or "")


def parse_tracks(text: str) -> dict:
    """
    GetTracks = [ przystanki, grupy_wariantów, odcinki ]
      przystanki: [[id, nazwa, kod, lng, lat, 0, ""], ...]            (id = numer słupka)
      grupy:      [[lista, lista], ...]  listy INDEKSÓW przystanków (jawnie opisane warianty)
      odcinki:    [[x, od_idx, do_idx, [lng,lat,lng,lat,...], 0, 0], ...]  – geometria między sąsiednimi przystankami

    Zamiast ufać interpretacji grup, budujemy trasy z GRAFU odcinków (od→do), a jawne warianty z grup dokładamy,
    jeśli tworzą poprawny łańcuch. Dzięki temu nie powstają „proste linie przez pół miasta".
    Wynik: paths = [{key, src, idx, ids, path, missingSegments}], każdy to jeden wariant/kierunek linii.
    """
    data = json.loads(text)
    if isinstance(data, str):
        data = json.loads(data)
    stops_raw, groups, segs = data[0], data[1], data[2]
    stops = [{"id": int(s[0]), "name": _unesc(s[1]), "code": str(s[2]), "lng": float(s[3]), "lat": float(s[4])}
             for s in stops_raw]
    n = len(stops)
    seg_map, out_edges, indeg = {}, {}, {}
    for sg in segs:
        try:
            frm, to, flat = int(sg[1]), int(sg[2]), sg[3]
        except (TypeError, ValueError, IndexError):
            continue
        if not (0 <= frm < n and 0 <= to < n) or (frm, to) in seg_map:
            continue
        seg_map[(frm, to)] = _pairs(flat)
        out_edges.setdefault(frm, []).append(to)
        indeg[to] = indeg.get(to, 0) + 1

    def chain_ok(lst):
        pairs = list(zip(lst, lst[1:]))
        return bool(pairs) and sum(1 for p in pairs if p in seg_map) >= 0.9 * len(pairs)

    def contains(big, small):
        m = len(small)
        return any(big[i:i + m] == small for i in range(len(big) - m + 1))

    candidates = []                       # (src, idx-list)
    for g in groups:
        if isinstance(g, list):
            for lst in g:
                if isinstance(lst, list) and len(lst) >= 2:
                    idx = [int(x) for x in lst if isinstance(x, (int, float)) and 0 <= int(x) < n]
                    if chain_ok(idx):
                        candidates.append(("group", idx))

    # ścieżki z grafu: od węzłów bez wejść, po odcinkach, bez nawrotów (limit 40)
    starts = [i for i in sorted(out_edges) if indeg.get(i, 0) == 0] or ([min(out_edges)] if out_edges else [])
    graph_paths, stack = [], [[s] for s in starts]
    while stack and len(graph_paths) < 40:
        path = stack.pop()
        nxt = [j for j in out_edges.get(path[-1], []) if j not in path]
        if not nxt:
            graph_paths.append(path)
        for j in reversed(nxt):
            stack.append(path + [j])
    for p in graph_paths:
        if len(p) >= 2:
            candidates.append(("graph", p))

    uniq = []                             # bez duplikatów; warianty z grup mają pierwszeństwo
    for src, idx in candidates:
        if any(idx == u[1] for u in uniq):
            continue
        if src == "graph" and any(contains(u[1], idx) for u in uniq):
            continue                      # ścieżka z grafu zawarta w jawnym wariancie
        uniq.append((src, idx))

    def build(idx):
        path, missing = [], 0
        for a_, b_ in zip(idx, idx[1:]):
            pts = seg_map.get((a_, b_))
            if pts is None and (b_, a_) in seg_map:
                pts = list(reversed(seg_map[(b_, a_)]))
            if pts is None:
                missing += 1
                pts = [[stops[a_]["lng"], stops[a_]["lat"]], [stops[b_]["lng"], stops[b_]["lat"]]]
            path.extend(pts[1:] if path and pts and pts[0] == path[-1] else pts)
        return path, missing

    paths = []
    for src, idx in uniq:
        pts, missing = build(idx)
        ids = [stops[i]["id"] for i in idx]
        paths.append({"key": f"p{ids[0]}_{ids[-1]}_{len(ids)}", "src": src, "idx": idx, "ids": ids,
                      "path": pts, "missingSegments": missing})
    return {"stops": stops, "segments": len(seg_map), "paths": paths}


# ---------------------------------------------------------------- zapis / odświeżanie
def save_json_atomic(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    os.replace(tmp, path)


def is_fresh(path: Path, max_age_days: float) -> bool:
    return path.exists() and (time.time() - path.stat().st_mtime) < max_age_days * 86400


def safe_line(line) -> str:
    """Nazwa folderu linii; kropka zamieniona na '_' (Windows ucina końcową kropkę: '12.' kolidowałoby z '12')."""
    return re.sub(r"[^A-Za-z0-9_-]", "_", str(line))


def timetable_path(stop_id, line, dir_id) -> Path:
    return DATA_DIR / "timetables" / str(stop_id) / safe_line(line) / f"{dir_id}.json"


def print_url(stop_id, route_id, direction, tid, dir_id, sub_id=0) -> str:
    return f"/TimeTable/Print?stopId={stop_id}&routeId={route_id}&dir={direction}&tid={tid}&dirId={dir_id}&subId={sub_id}"


def refresh_routes() -> list:
    routes = parse_route_list(http_get("/"))
    save_json_atomic(DATA_DIR / "routes.json", {"fetchedAt": int(time.time()), "routes": routes})
    return routes


def crawl(targets: list, max_age_days: float = 7, delay: float = 0.4, log=print) -> dict:
    """
    targets: [{"stopId":74,"routeId":36389,"line":"14","dir":2,"tid":5000,"dirId":97017,"subId":0}, ...]
    Pomija pliki młodsze niż max_age_days (można przerwać i wznowić), odstęp `delay` s między zapytaniami.
    """
    stats = {"fetched": 0, "skipped": 0, "errors": 0}
    for t in targets:
        p = timetable_path(t["stopId"], t["line"], t["dirId"])
        if is_fresh(p, max_age_days):
            stats["skipped"] += 1
            continue
        try:
            page = http_get(print_url(t["stopId"], t["routeId"], t["dir"], t.get("tid", 5000), t["dirId"], t.get("subId", 0)))
            tt = parse_print_timetable(page)
            save_json_atomic(p, {"fetchedAt": int(time.time()), **t, "timetable": tt})
            stats["fetched"] += 1
        except Exception as e:  # noqa: BLE001
            stats["errors"] += 1
            log(f"BŁĄD {t}: {e}")
        time.sleep(delay)
    return stats


# ======================================================================== pająk + masowe pobieranie rozkładów
_SKIP = re.compile(r"(?i)\.(js|css|png|jpe?g|gif|svg|ico|woff2?|ttf|map|pdf)(\?|$)|CNR_Get|GetMessages|GetTimetableReal|GetMapBusStopList|GetTracks")


def _print_params(url: str):
    from urllib.parse import parse_qs, urlparse
    q = {k: v[0] for k, v in parse_qs(urlparse(html.unescape(url)).query).items()}
    try:
        return {"stopId": int(q["stopId"]), "routeId": int(q["routeId"]), "dir": q.get("dir", "1"),
                "tid": q.get("tid", "5000"), "dirId": int(q["dirId"]), "subId": q.get("subId", "0")}
    except (KeyError, ValueError):
        return None


def spider(max_pages: int = 600, delay: float = 0.3, log=print) -> dict:
    """
    Przechodzi po stronie ZKM (linki wewnętrzne) i zbiera:
      • gotowe linki /TimeTable/Print?stopId=..&routeId=..&dir=..&tid=..&dirId=..  -> targets
      • kombinacje (routeId, dir, tid, dirId) z dowolnych adresów                  -> directions
    Wynik: data/zkm/targets.json, data/zkm/directions.json, data/zkm/debug/spider_visited.txt
    """
    routes = {r["routeId"]: r["line"] for r in (json.loads((DATA_DIR / "routes.json").read_text(encoding="utf-8"))["routes"]
                                                  if (DATA_DIR / "routes.json").exists() else refresh_routes())}
    seen, queue, pages = set(), ["/"], 0
    targets, directions = {}, {}
    link_re = re.compile(r"""(?:href|src|action|data-url|data-href|data-link)=["'](/[^"'#\s]*)["']""")
    js_re = re.compile(r"""["'](/(?:Routes|TimeTable|BusStops|Home|Stop|Line)[^"'\s<>]*)["']""")
    while queue and pages < max_pages:
        path = queue.pop(0)
        key = re.sub(r"&amp;", "&", path)
        if key in seen or _SKIP.search(key):
            continue
        seen.add(key)
        try:
            text = http_get(key)
        except Exception as e:  # noqa: BLE001
            log(f"  pominięto {key}: {e}")
            continue
        pages += 1
        found = set(re.findall(r"/TimeTable/Print\?[^\"'<>\s]+", text)) | set(link_re.findall(text)) | set(js_re.findall(text))
        for url in found:
            url = html.unescape(url)
            if "dirId=" in url and "routeId=" in url:
                from urllib.parse import parse_qs, urlparse
                q = {k: v[0] for k, v in parse_qs(urlparse(url).query).items()}
                try:
                    rid = int(q["routeId"])
                    directions[f"{rid}|{q.get('dir', '')}|{q.get('tid', '')}|{q['dirId']}"] = {
                        "routeId": rid, "line": routes.get(rid), "dir": q.get("dir"), "tid": q.get("tid"), "dirId": int(q["dirId"])}
                except (KeyError, ValueError):
                    pass
            if "/TimeTable/Print" in url:
                t = _print_params(url)
                if t:
                    t["line"] = routes.get(t["routeId"], str(t["routeId"]))
                    targets[f"{t['stopId']}|{t['routeId']}|{t['dir']}|{t['dirId']}"] = t
            elif url.startswith("/") and not _SKIP.search(url) and url not in seen:
                queue.append(url)
        if pages % 25 == 0:
            log(f"  …{pages} stron, {len(targets)} gotowych linków Print, {len(directions)} kombinacji kierunków")
        time.sleep(delay)
    save_json_atomic(DATA_DIR / "targets.json", {"fetchedAt": int(time.time()), "targets": list(targets.values())})
    save_json_atomic(DATA_DIR / "directions.json", {"fetchedAt": int(time.time()), "directions": list(directions.values())})
    dbg = DATA_DIR / "debug"
    dbg.mkdir(parents=True, exist_ok=True)
    (dbg / "spider_visited.txt").write_text("\n".join(sorted(seen)), encoding="utf-8")
    return {"pages": pages, "targets": len(targets), "directions": len(directions)}


def synth_targets(log=print) -> list:
    """
    Dla każdej znanej kombinacji (routeId, dir, tid, dirId) z directions.json wstawia WSZYSTKIE przystanki linii
    (z plików tras). Pobranie niepasującej kombinacji zwraca pusty rozkład – to jest pomijane.
    """
    dpath = DATA_DIR / "directions.json"
    if not dpath.exists():
        return []
    dirs = json.loads(dpath.read_text(encoding="utf-8"))["directions"]
    out = {}
    for d in dirs:
        tf = DATA_DIR / "tracks" / f"{d['routeId']}.json"
        if not tf.exists():
            continue
        tr = json.loads(tf.read_text(encoding="utf-8"))
        for st in tr["stops"]:
            t = {"stopId": st["id"], "routeId": d["routeId"], "line": d.get("line") or tr.get("line"),
                 "dir": d.get("dir") or "1", "tid": d.get("tid") or "5000", "dirId": d["dirId"], "subId": "0"}
            out[f"{t['stopId']}|{t['routeId']}|{t['dir']}|{t['dirId']}"] = t
    return list(out.values())


def load_targets(with_synth: bool = False) -> list:
    tpath = DATA_DIR / "targets.json"
    base = json.loads(tpath.read_text(encoding="utf-8"))["targets"] if tpath.exists() else []
    if with_synth:
        seen = {f"{t['stopId']}|{t['routeId']}|{t['dir']}|{t['dirId']}" for t in base}
        base += [t for t in synth_targets() if f"{t['stopId']}|{t['routeId']}|{t['dir']}|{t['dirId']}" not in seen]
    return base


# ======================================================================== CLI
def _abs(p: Path) -> str:
    return str(p.resolve())


def cmd_routes():
    routes = refresh_routes()
    print(f"Zapisano {len(routes)} linii -> {_abs(DATA_DIR / 'routes.json')}")
    for r in routes:
        print(f"  {r['line']:>4}  routeId={r['routeId']}  ({r['kind']})")


def cmd_fetch(path: str):
    """Pobiera dowolny endpoint i zapisuje surową odpowiedź (do wglądu / wysłania mi)."""
    text = http_get(path)
    name = re.sub(r"[^A-Za-z0-9._-]+", "_", path.strip("/"))[:120] or "index"
    out = DATA_DIR / "debug" / f"{name}.txt"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(text, encoding="utf-8")
    print(f"{len(text)} znaków -> {_abs(out)}\n--- początek ---\n{text[:800]}")


def cmd_one(stop_id, route_id, direction, tid, dir_id, sub_id="0"):
    """Pobiera JEDEN rozkład przystankowy i zapisuje go w układzie folderów (test całego mechanizmu)."""
    routes_file = DATA_DIR / "routes.json"
    routes = json.loads(routes_file.read_text(encoding="utf-8"))["routes"] if routes_file.exists() else refresh_routes()
    line = next((r["line"] for r in routes if str(r["routeId"]) == str(route_id)), str(route_id))
    page = http_get(print_url(stop_id, route_id, direction, tid, dir_id, sub_id))
    tt = parse_print_timetable(page)
    p = timetable_path(stop_id, line, dir_id)
    save_json_atomic(p, {"fetchedAt": int(time.time()), "stopId": int(stop_id), "routeId": int(route_id), "line": line,
                         "dir": direction, "tid": tid, "dirId": dir_id, "subId": sub_id, "timetable": tt})
    print(f"Linia {line}, przystanek {stop_id} -> {_abs(p)}")
    for day, hours in tt.items():
        if day != "_dirIds":
            print(f"  {day}: {len(hours)} odjazdów" + (f" (np. {', '.join(hours[:6])})" if hours else ""))


_KEYWORDS = ["TimeTable/Print", "Print?", "dirId", "GetTracks", "tid=", "CNR_Get", "GetTimetableReal", "subId", "routeId"]


def _snips(text: str, kw: str, n: int = 4, w: int = 180):
    out = []
    for m in re.finditer(re.escape(kw), text):
        out.append(text[max(0, m.start() - w): m.end() + w].replace("\n", " "))
        if len(out) >= n:
            break
    return out


def cmd_discover():
    """
    Szuka, jak strona sama buduje adresy rozkładów (dirId, tid, dir...): analizuje stronę główną i jej skrypty JS.
    Wynik: data/zkm/debug/report.txt  (wyślij mi ten plik albo jego początek).
    """
    dbg = DATA_DIR / "debug"
    (dbg / "js").mkdir(parents=True, exist_ok=True)
    lines = []
    page = http_get("/")
    (dbg / "index.html").write_text(page, encoding="utf-8")
    lines.append(f"== Strona główna: {len(page)} znaków")

    routes = parse_route_list(page)
    lines.append(f"== Linie w nawigacji: {len(routes)}")

    # sekcja jednej linii (nie sam przycisk nawigacji)
    first = routes[0]["routeId"] if routes else None
    if first:
        hits = [m.start() for m in re.finditer(rf"route-{first}\b", page)]
        lines.append(f"== Wystąpienia 'route-{first}' w HTML: {len(hits)}")
        for pos in hits[1:3]:
            lines.append(f"-- fragment HTML od pozycji {pos} (2500 znaków):\n{page[pos - 200: pos + 2500]}\n")

    lines.append("== Słowa kluczowe na stronie głównej:")
    for kw in _KEYWORDS:
        c = page.count(kw)
        lines.append(f"  {kw}: {c}")
        for sn in _snips(page, kw, 3):
            lines.append(f"      …{sn}…")

    attrs = sorted(set(re.findall(r'(?:href|action|data-[\w-]+)="([^"#][^"]*)"', page)))
    interesting = [a for a in attrs if re.search(r"(?i)route|timetable|stop|dir|print|track", a)]
    lines.append(f"== Ciekawe adresy/atrybuty ({len(interesting)}):")
    lines += [f"  {a}" for a in interesting[:80]]

    scripts = re.findall(r'<script[^>]+src="([^"]+)"', page)
    lines.append(f"== Skrypty: {scripts}")
    for src in scripts:
        if re.search(r"(?i)jquery|bootstrap|maplibre|leaflet|popper|cdn|google", src):
            continue
        try:
            js = http_get(src if src.startswith("http") else (BASE + (src if src.startswith("/") else "/" + src)))
        except Exception as e:  # noqa: BLE001
            lines.append(f"  (nie pobrano {src}: {e})")
            continue
        name = re.sub(r"[^A-Za-z0-9._-]+", "_", src.split("?")[0].strip("/"))
        (dbg / "js" / name).write_text(js, encoding="utf-8")
        lines.append(f"-- {src} ({len(js)} znaków)")
        for kw in _KEYWORDS:
            for sn in _snips(js, kw, 3, 220):
                lines.append(f"   [{kw}] …{sn}…")

    out = dbg / "report.txt"
    out.write_text("\n".join(lines), encoding="utf-8")
    print("\n".join(lines[:60]))
    print(f"\nPełny raport: {_abs(out)}")


def cmd_spider(max_pages="600"):
    r = spider(int(max_pages))
    print(f"Strony: {r['pages']} | gotowe linki Print: {r['targets']} | kombinacje kierunków: {r['directions']}")
    print(f"-> {_abs(DATA_DIR / 'targets.json')}\n-> {_abs(DATA_DIR / 'directions.json')}\n-> {_abs(DATA_DIR / 'debug' / 'spider_visited.txt')}")


def cmd_crawl(synth="0"):
    targets = load_targets(with_synth=(synth in ("1", "synth", "true")))
    if not targets:
        print("Brak zadań. Najpierw:  py zkm_scraper.py spider")
        return
    print(f"Zadań: {len(targets)} (pominę pliki młodsze niż 7 dni; ~{len(targets) * 0.4 / 60:.0f} min)")
    print(crawl(targets))


HELP = """Użycie:  py zkm_scraper.py <komenda>

  spider [maxStron]            przejdź po stronie ZKM i zbierz linki do rozkładów (targets.json, directions.json)
  crawl [synth]                pobierz WSZYSTKIE rozkłady z targets.json do data/zkm/timetables/<przystanek>/<linia>/<dirId>.json
                               (crawl synth – dodatkowo zgaduje przystanki dla znanych kierunków; wolniej)

  routes                       lista linii ze strony głównej -> data/zkm/routes.json
  discover                     analiza strony głównej i jej JS (jak powstają dirId/tid) -> data/zkm/debug/report.txt
  fetch <ścieżka>              zapisz surową odpowiedź endpointu, np.  fetch "/Routes/GetTracks?routeId=36397&tId=0&transits=1"
  one <stopId> <routeId> <dir> <tid> <dirId> [subId]
                               pobierz JEDEN rozkład i zapisz w folderach, np.  one 74 36389 2 5000 97017 0
"""

if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:  # noqa: BLE001
        pass
    args = sys.argv[1:]
    if not args:
        print(HELP)
    elif args[0] == "routes":
        cmd_routes()
    elif args[0] == "discover":
        cmd_discover()
    elif args[0] == "spider":
        cmd_spider(*args[1:2])
    elif args[0] == "crawl":
        cmd_crawl(*args[1:2])
    elif args[0] == "fetch" and len(args) >= 2:
        cmd_fetch(args[1])
    elif args[0] == "one" and len(args) >= 6:
        cmd_one(*args[1:7])
    else:
        print(HELP)
