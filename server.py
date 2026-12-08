"""
Elbląg Transit — lokalny proxy (ZKM Elbląg + PKP PLK OpenData)

Uruchomienie:
    pip install fastapi uvicorn tzdata
    set PKP_API_KEY=twoj_klucz        (Windows)   |   export PKP_API_KEY=twoj_klucz   (Linux/macOS)
    uvicorn server:app --reload --port 8000

Klucz PKP PLK NIGDY nie trafia do przeglądarki — używa go tylko ten serwer.
Opcjonalne zmienne środowiskowe:
    PKP_TTL_LIVE      (domyślnie 120)   – co ile sekund odświeżać /operations (limit Basic: 100/h, 1000/dzień)
    PKP_TTL_SCHEDULE  (domyślnie 21600) – cache rozkładów /schedules
    PKP_DEBUG=1       – włącza /api/pkp/debug (podgląd surowej struktury odpowiedzi PLK)
"""
import os
import json
import re
import time
import math
import ssl
import threading
import urllib.parse
import urllib.request
import urllib.error
from datetime import datetime, timedelta, date as date_cls, time as time_cls
from pathlib import Path
from zoneinfo import ZoneInfo

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import FileResponse, Response

app = FastAPI(title="Elbląg Transit Live Proxy (ZKM + PKP PLK)")

from zkm_api import router as zkm_router
app.include_router(zkm_router)

app.add_middleware(GZipMiddleware, minimum_size=1000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

import ssl

try:
    import certifi
    SSL_CTX = ssl.create_default_context(cafile=certifi.where())
except Exception:
    SSL_CTX = ssl.create_default_context()

# Jeśli serwer PLK lub antywirus na Windowsie podkłada własny certyfikat pośredni:
if os.getenv("PKP_SSL_VERIFY", "0") == "0":
    SSL_CTX.check_hostname = False
    SSL_CTX.verify_mode = ssl.CERT_NONE

# --- KONFIGURACJA ZKM ELBLĄG ---
ZKM_BASES = ["https://rozklad.zkm.elblag.pl", "https://rozklad.zkm.elblag.com.pl"]  # druga = fallback
ZKM_STOPS_PATH = "/BusStops/GetMapBusStopListJson?q=&tId=null"
ZKM_NEWS_PATH = "/News/GetMessagesJson"

# --- KONFIGURACJA PKP PLK OPENDATA ---
PKP_BASE_URL = "https://pdp-api.plk-sa.pl/api/v1"
PKP_API_KEY = os.getenv("PKP_API_KEY", "ZkKmbrNqXTtNB8FijXAW425ydKaIfWnNcc2USAwJ9uKClxF2EetboS68xX7Yy09b7tDqpmdrFn9cqHccGEJl4w").strip()
PKP_DEBUG = os.getenv("PKP_DEBUG", "0") == "1"
TZ = ZoneInfo("Europe/Warsaw")

# Obszary, wokół których szukamy stacji: (nazwa, lat, lng, promień km)
PKP_HUBS = [
    ("Elbląg", 54.1561, 19.4040, 30.0),
    ("Gdańsk", 54.3520, 18.6466, 15.0),
]
# Stacje, które chcemy mieć zawsze (nawet jeśli leżą poza promieniem)
PKP_EXTRA_NAMES = {
    "malbork", "tczew", "gdynia główna", "sopot", "pasłęk", "braniewo",
    "olsztyn główny", "iława główna", "gdynia orłowo", "gdańsk główny",
}

CACHE = {
    "stops": {"ts": 0, "data": []},
    "news": {"ts": 0, "data": []},
    "pkp_dict": {"ts": 0, "all": {}, "watch": {}},
    "pkp_live": {"ts": 0, "data": None},
    "pkp_disr": {"ts": 0, "data": []},
    "pkp_sched": {},   # (stationId, date) -> {"ts":..., "data": [...]}
}
PKP_QUOTA = {"hourly": None, "daily": None, "lastStatus": None, "lastError": None}
PKP_LOCK = threading.Lock()

TTL_STOPS = 1800        # 30 min
TTL_NEWS = 30   # sekundy – komunikaty „na żywo"
TTL_PKP_DICT = 86400    # 24 h
TTL_PKP_LIVE = int(os.getenv("PKP_TTL_LIVE", "120"))
TTL_PKP_DISR = 600
TTL_PKP_SCHED = int(os.getenv("PKP_TTL_SCHEDULE", "21600"))


def fetch_json(url: str, headers: dict | None = None):
    req_headers = {
        "User-Agent": "ElblagTransitApp/1.0",
        "Accept": "application/json",
    }
    if headers:
        req_headers.update(headers)
    req = urllib.request.Request(url, headers=req_headers)
    with urllib.request.urlopen(req, timeout=15, context=SSL_CTX) as resp:
        return json.loads(resp.read().decode("utf-8"))

def fetch_zkm(path: str):
    last = None
    for base in ZKM_BASES:
        try:
            data = fetch_json(base + path, headers={
                "Accept": "*/*",                       # bez „application/json" serwer nie zwraca napisu
                "X-Requested-With": "XMLHttpRequest",
                "Referer": base + "/",
            })
            # zabezpieczenie: jeśli mimo to przyjdzie JSON zapakowany w napis, rozpakuj go
            if isinstance(data, str):
                data = json.loads(data)
            return data
        except Exception as exc:  # noqa: BLE001
            last = exc
    raise last

# ==========================================
# PKP PLK — niskopoziomowe helpery
# ==========================================
class PkpError(Exception):
    def __init__(self, status: int, message: str):
        super().__init__(message)
        self.status = status
        self.message = message


def fetch_pkp(endpoint: str, params: dict | None = None):
    if not PKP_API_KEY:
        raise PkpError(0, "Brak klucza: ustaw zmienną środowiskową PKP_API_KEY i zrestartuj serwer")
    query = f"?{urllib.parse.urlencode(params)}" if params else ""
    url = f"{PKP_BASE_URL}{endpoint}{query}"
    req = urllib.request.Request(url, headers={
        "X-API-Key": PKP_API_KEY,
        "Accept": "application/json",
        "User-Agent": "ElblagTransitApp/1.0",
    })
    try:
        with urllib.request.urlopen(req, timeout=25, context=SSL_CTX) as resp:
            PKP_QUOTA["hourly"] = resp.headers.get("X-RateLimit-Hourly-Remaining")
            PKP_QUOTA["daily"] = resp.headers.get("X-RateLimit-Daily-Remaining")
            PKP_QUOTA["lastStatus"] = resp.status
            PKP_QUOTA["lastError"] = None
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        PKP_QUOTA["lastStatus"] = e.code
        hint = {
            401: "Nieprawidłowy lub brakujący klucz API (401)",
            403: "Brak uprawnień do zasobu (403)",
            429: "Przekroczono limit zapytań PLK (429) – poczekaj do resetu limitu",
        }.get(e.code, f"Błąd HTTP {e.code}")
        PKP_QUOTA["lastError"] = hint
        raise PkpError(e.code, hint)
    except urllib.error.URLError as e:
        PKP_QUOTA["lastError"] = f"Brak połączenia z PLK: {e.reason}"
        raise PkpError(-1, PKP_QUOTA["lastError"])


def pick(d, *keys, default=None):
    """Zwraca pierwszą niepustą wartość spośród kluczy (odporność na różne nazwy pól)."""
    if not isinstance(d, dict):
        return default
    for k in keys:
        if k in d and d[k] is not None and d[k] != "":
            return d[k]
    return default


def as_text(v) -> str:
    if v is None:
        return ""
    if isinstance(v, dict):
        return str(pick(v, "code", "symbol", "shortName", "name", default="")).strip()
    return str(v).strip()


def extract_list(data, keys=()):
    if isinstance(data, list):
        return data
    if isinstance(data, dict):
        for k in keys:
            if isinstance(data.get(k), list):
                return data[k]
        for v in data.values():
            if isinstance(v, list) and v and isinstance(v[0], dict):
                return v
    return []


def haversine_km(lat1, lon1, lat2, lon2) -> float:
    r = 6371.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dphi = p2 - p1
    dl = math.radians(lon2 - lon1)
    a = math.sin(dphi / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(a))


def parse_local_ms(value, base_date: date_cls | None = None, day_offset: int = 0):
    """
    Czas lokalny stacji (bez strefy, wg dokumentacji) -> epoch ms (UTC).
    Obsługuje 'YYYY-MM-DDTHH:MM:SS' oraz 'HH:MM[:SS]' (+ przesunięcie dnia, gdy rozkład podaje arrivalDay/departureDay).
    """
    if value is None or value == "":
        return None
    s = str(value).strip()
    try:
        if re.match(r"^\d{4}-\d{2}-\d{2}", s):
            dt = datetime.fromisoformat(s.replace("Z", "+00:00"))
            if dt.tzinfo is None:
                dt = dt.replace(tzinfo=TZ)
        else:
            parts = s.split(":")
            h, m = int(parts[0]), int(parts[1])
            sec = int(float(parts[2])) if len(parts) > 2 else 0
            base = base_date or datetime.now(TZ).date()
            dt = datetime.combine(base, time_cls(h % 24, m, sec), tzinfo=TZ)
            dt += timedelta(days=day_offset + (h // 24))
        return int(dt.timestamp() * 1000)
    except Exception:
        return None


def hhmm(ms):
    if ms is None:
        return None
    return datetime.fromtimestamp(ms / 1000, TZ).strftime("%H:%M")


def shape(obj, depth=0, max_depth=4):
    """Skrót struktury JSON do debugowania (klucze + typy + próbki)."""
    if depth >= max_depth:
        return "…"
    if isinstance(obj, dict):
        return {k: shape(v, depth + 1, max_depth) for k, v in list(obj.items())[:40]}
    if isinstance(obj, list):
        if not obj:
            return []
        return [f"len={len(obj)}", shape(obj[0], depth + 1, max_depth)]
    if isinstance(obj, str):
        return obj[:60]
    return obj


# ==========================================
# ZKM ELBLĄG (bez zmian)
# ==========================================
def normalize_stop_group_name(raw_name: str) -> str:
    name = re.sub(r"\s+", " ", str(raw_name)).strip()
    name = re.sub(r"\s*\(\s*", " (", name)
    name = re.sub(r"\s*\)\s*", ") ", name)
    return re.sub(r"\s+", " ", name).strip()


def parse_zkm_stops(raw_list: list) -> list:
    grouped = {}
    for row in raw_list:
        if not isinstance(row, list) or len(row) < 8:
            continue
        stop_id = row[0]
        raw_name = str(row[1]).strip()
        group_name = normalize_stop_group_name(raw_name)
        code = str(row[2]).strip()
        lng = float(row[4])
        lat = float(row[5])
        stop_type = "Tramwaj" if str(row[7]).upper() == "T" else "Autobus"
        alighting_only = (len(row) > 9 and row[9] == 0)

        if group_name not in grouped:
            grouped[group_name] = {
                "name": group_name,
                "operators": ["ZKM"],
                "types": [stop_type],
                "poles": [],
                "lat": lat,
                "lng": lng,
            }
        elif stop_type not in grouped[group_name]["types"]:
            grouped[group_name]["types"].append(stop_type)

        grouped[group_name]["poles"].append({
            "id": stop_id,
            "rawName": raw_name,
            "code": code,
            "type": stop_type,
            "lat": lat,
            "lng": lng,
            "alightingOnly": alighting_only,
        })

    result = list(grouped.values())
    result.sort(key=lambda x: x["name"].lower())
    return result


def _zkm_dt(s):
    try:
        return datetime.fromisoformat(str(s))
    except Exception:
        return None


def parse_zkm_news(raw_list: list) -> list:
    now = datetime.now(TZ).replace(tzinfo=None)
    parsed = []
    for item in raw_list:
        if not isinstance(item, dict):
            continue
        df, dt = _zkm_dt(item.get("dt_f")), _zkm_dt(item.get("dt_t"))
        if df and df > now:      # jeszcze nie obowiązuje
            continue
        if dt and dt < now:      # już wygasł
            continue
        title = (item.get("title") or "").strip()
        message = (item.get("message") or item.get("html") or "").strip()
        if not title and message:
            title = message[:68] + ("..." if len(message) > 68 else "")
        parsed.append({
            "id": item.get("id"),
            "operator": "ZKM",
            "title": title or "Komunikat ZKM Elbląg",
            "message": message,
            "validFrom": item.get("dt_f", ""),
            "validTo": item.get("dt_t", ""),
            "url": item.get("url") or "https://www.zkm.elblag.com.pl/",
            "lines": item.get("lines") or [],
        })
    parsed.sort(key=lambda x: x["validFrom"], reverse=True)
    return parsed


@app.get("/api/zkm/stops")
def get_zkm_stops(refresh: bool = False):
    now = time.time()
    if refresh or now - CACHE["stops"]["ts"] > TTL_STOPS or not CACHE["stops"]["data"]:
        try:
            parsed = parse_zkm_stops(fetch_zkm(ZKM_STOPS_PATH))
            if parsed:
                CACHE["stops"] = {"ts": now, "data": parsed}
        except Exception as exc:  # noqa: BLE001
            return {"ok": False, "error": str(exc), "stops": CACHE["stops"]["data"]}

    total_poles = sum(len(s["poles"]) for s in CACHE["stops"]["data"])
    return {"ok": True, "count": len(CACHE["stops"]["data"]),
            "polesCount": total_poles, "stops": CACHE["stops"]["data"]}


@app.get("/api/zkm/news")
def get_zkm_news(refresh: bool = False):
    now = time.time()
    c = CACHE["news"]
    if refresh or now - c["ts"] > TTL_NEWS:
        try:
            CACHE["news"] = {"ts": now, "data": parse_zkm_news(fetch_zkm(ZKM_NEWS_PATH))}
        except Exception as exc:  # noqa: BLE001
            return {"ok": False, "stale": True, "error": str(exc), "news": c["data"]}
    n = CACHE["news"]
    return {"ok": True, "count": len(n["data"]), "news": n["data"], "fetchedAt": int(n["ts"] * 1000)}


# ==========================================
# PKP PLK OPENDATA — słownik stacji
# ==========================================
def pkp_dictionary(force: bool = False) -> dict:
    """Cały słownik stacji (1 zapytanie na dobę) + wybór stacji z okolic Elbląga i Gdańska."""
    c = CACHE["pkp_dict"]
    now = time.time()
    if not force and c["all"] and now - c["ts"] < TTL_PKP_DICT:
        return c

    items = []
    page = 1
    while page <= 6:
        data = fetch_pkp("/dictionaries/stations", {"page": page, "pageSize": 10000})
        chunk = extract_list(data, ("stations", "items", "data", "results"))
        items.extend(chunk)
        if len(chunk) < 10000:
            break
        page += 1

    all_by_id = {}
    for it in items:
        sid = pick(it, "id", "stationId")
        name = pick(it, "name", "stationName")
        if sid is None or not name:
            continue
        lat = pick(it, "latitude", "lat")
        lng = pick(it, "longitude", "lng", "lon")
        all_by_id[int(sid)] = {
            "id": int(sid),
            "name": str(name).strip(),
            "lat": float(lat) if lat is not None else None,
            "lng": float(lng) if lng is not None else None,
        }

    watch = {}
    for st in all_by_id.values():
        lat, lng = st["lat"], st["lng"]
        best = None  # (dist, hubName)
        if lat is not None and lng is not None:
            for hub_name, hlat, hlng, radius in PKP_HUBS:
                d = haversine_km(lat, lng, hlat, hlng)
                if d <= radius and (best is None or d < best[0]):
                    best = (d, hub_name)
        is_extra = st["name"].lower() in PKP_EXTRA_NAMES
        if best or is_extra:
            region = best[1] if best else "Region"
            watch[st["id"]] = {**st, "region": region}

    CACHE["pkp_dict"] = {"ts": now, "all": all_by_id, "watch": watch}
    return CACHE["pkp_dict"]


# ==========================================
# PKP PLK — normalizacja realizacji pociągu (/operations)
# ==========================================
def normalize_operation_train(tr: dict, all_by_id: dict):
    stops_raw = None
    for key in ("stations", "stops", "route", "routeStations", "trainStations"):
        if isinstance(tr.get(key), list) and tr[key]:
            stops_raw = tr[key]
            break
    if not stops_raw:
        return None

    carrier = as_text(pick(tr, "carrierCode", "carrier", "carrierSymbol"))
    category = as_text(pick(tr, "commercialCategorySymbol", "commercialCategoryCode",
                            "commercialCategory", "categorySymbol", "category"))
    number = as_text(pick(tr, "trainNumber", "number", "nationalNumber", "internationalNumber", "trainOrderNumber"))
    name = as_text(pick(tr, "trainName", "name"))
    sched = pick(tr, "scheduleId")
    order = pick(tr, "orderId")
    op_date = as_text(pick(tr, "operatingDate", "date"))
    cancelled = bool(pick(tr, "isCancelled", "cancelled", "canceled", default=False))

    cur_delay = 0          # ms – aktualne przesunięcie względem rozkładu
    last_actual_delay = 0  # ms – opóźnienie z ostatniego zdarzenia rzeczywistego
    any_actual = False
    all_actual = True
    route = []

    for s in stops_raw:
        sid = pick(s, "stationId", "id")
        try:
            sid = int(sid) if sid is not None else None
        except (TypeError, ValueError):
            sid = None
        meta = all_by_id.get(sid, {})
        sname = pick(s, "stationName", "name") or meta.get("name") or f"Stacja {sid}"

        pa = parse_local_ms(pick(s, "plannedArrival"))
        pd = parse_local_ms(pick(s, "plannedDeparture"))
        aa = parse_local_ms(pick(s, "actualArrival"))
        ad = parse_local_ms(pick(s, "actualDeparture"))

        # fallback: planowa godzina z opóźnienia, jeśli API jej nie dało
        adm = pick(s, "arrivalDelayMinutes")
        ddm = pick(s, "departureDelayMinutes")
        if pa is None and aa is not None and adm is not None:
            pa = aa - int(adm) * 60000
        if pd is None and ad is not None and ddm is not None:
            pd = ad - int(ddm) * 60000

        if pa is None and pd is None and aa is None and ad is None:
            continue  # punkt bez żadnych czasów (np. posterunek)

        # --- przyjazd ---
        if aa is not None:
            ea = aa
            if pa is not None:
                cur_delay = aa - pa
            last_actual_delay = cur_delay
            any_actual = True
        elif pa is not None:
            ea = pa + cur_delay
            all_actual = False
        else:
            ea = None
        # --- odjazd ---
        if ad is not None:
            ed = ad
            if pd is not None:
                cur_delay = ad - pd
            last_actual_delay = cur_delay
            any_actual = True
        elif pd is not None:
            ed = pd + max(cur_delay, 0)   # pociąg nie odjedzie przed rozkładem
            all_actual = False
        else:
            ed = None
        if ea is None:
            ea = ed
        if ed is None:
            ed = ea
        if ed is not None and ea is not None and ed < ea:
            ed = ea

        route.append({
            "id": sid,
            "n": sname,
            "la": meta.get("lat"),
            "lo": meta.get("lng"),
            "pa": pa, "pd": pd, "ea": ea, "ed": ed,
            "act": bool(aa is not None or ad is not None),
            "dep": bool(ad is not None),
            "pl": as_text(pick(s, "departurePlatform", "arrivalPlatform")),
            "tr": as_text(pick(s, "departureTrack", "arrivalTrack")),
        })

    if len(route) < 2:
        return None

    return {
        "id": f"PKP-{sched}-{order}" + (f"-{op_date}" if op_date else ""),
        "carrier": carrier or "PKP",
        "category": category,
        "number": number or str(order or ""),
        "name": name,
        "origin": route[0]["n"],
        "destination": route[-1]["n"],
        "delayMin": int(round(last_actual_delay / 60000)),
        "cancelled": cancelled,
        "status": "done" if all_actual and any_actual else ("running" if any_actual else "waiting"),
        "route": route,
    }


def build_relations(trains: list) -> list:
    """Relacje = (stacja początkowa ⇄ końcowa) niezależnie od kierunku; do wyboru w liście linii PKP."""
    rel = {}
    for t in trains:
        a, b = t["origin"], t["destination"]
        if a == b:
            continue
        key = " ⇄ ".join(sorted([a, b], key=str.lower))
        r = rel.setdefault(key, {
            "key": key,
            "a": sorted([a, b], key=str.lower)[0],
            "b": sorted([a, b], key=str.lower)[1],
            "carriers": [],
            "count": 0,
            "via": [],
            "stationIds": set(),
        })
        r["count"] += 1
        t["relKey"] = key
        if t["carrier"] not in r["carriers"]:
            r["carriers"].append(t["carrier"])
        for s in t["route"]:
            if s["id"] is not None:
                r["stationIds"].add(s["id"])
        # najdłuższa trasa w kierunku a→b jako wzorcowa lista stacji
        ordered = t["route"] if t["origin"] == r["a"] else list(reversed(t["route"]))
        if len(ordered) > len(r["via"]):
            r["via"] = [{"id": s["id"], "n": s["n"]} for s in ordered]
    out = []
    for r in rel.values():
        r["stationIds"] = sorted(r["stationIds"])
        out.append(r)
    out.sort(key=lambda x: (-x["count"], x["key"].lower()))
    return out


# ==========================================
# PKP PLK — utrudnienia
# ==========================================
ELBLAG_CENTER = (54.1561, 19.4040)
PKP_DISRUPTIONS_RADIUS_KM = 70.0


def pkp_disruptions(watch_dict: dict) -> list:
    now = time.time()
    c = CACHE["pkp_disr"]
    if c["data"] is not None and now - c["ts"] < TTL_PKP_DISR and c["ts"]:
        return c["data"]

    # Wybieramy tylko stacje leżące w promieniu 70 km od Elbląga
    nearby_ids = set()
    for sid, st in watch_dict.items():
        lat, lng = st.get("lat"), st.get("lng")
        if lat is not None and lng is not None:
            if haversine_km(ELBLAG_CENTER[0], ELBLAG_CENTER[1], lat, lng) <= PKP_DISRUPTIONS_RADIUS_KM:
                nearby_ids.add(int(sid))

    if not nearby_ids:
        return []

    try:
        raw = fetch_pkp("/disruptions", {"stations": ",".join(str(i) for i in sorted(nearby_ids)[:60])})
        items = extract_list(raw, ("disruptions", "items", "data"))
        out = []
        for d in items:
            # Jeśli odpowiedź PLK zawiera listę stacji objętych utrudnieniem, upewnij się, że dotyczy strefy <= 70 km
            d_stations = pick(d, "stationIds", "stations", default=[])
            if isinstance(d_stations, list) and d_stations:
                extracted_ids = set()
                for s in d_stations:
                    val = pick(s, "stationId", "id") if isinstance(s, dict) else s
                    try:
                        extracted_ids.add(int(val))
                    except (TypeError, ValueError):
                        pass
                if extracted_ids and not (extracted_ids & nearby_ids):
                    continue

            title = as_text(pick(d, "title", "name", "typeName", "category", "type")) or "Utrudnienia kolejowe"
            msg = as_text(pick(d, "description", "message", "text", "details", "content")) \
                or "Utrudnienia w ruchu pociągów w promieniu 70 km od Elbląga."
            out.append({
                "id": pick(d, "disruptionId", "id"),
                "operator": "PKP",
                "title": title,
                "message": msg,
                "url": "https://portalpasazera.pl/",
            })
        CACHE["pkp_disr"] = {"ts": now, "data": out}
        return out
    except PkpError:
        return c["data"] or []


# ==========================================
# PKP PLK — endpointy
# ==========================================
def pkp_live_payload(force: bool = False) -> dict:
    now = time.time()
    c = CACHE["pkp_live"]
    if not force and c["data"] and now - c["ts"] < TTL_PKP_LIVE:
        return {**c["data"], "cached": True}

    with PKP_LOCK:
        c = CACHE["pkp_live"]
        if not force and c["data"] and time.time() - c["ts"] < TTL_PKP_LIVE:
            return {**c["data"], "cached": True}

        d = pkp_dictionary()
        watch = d["watch"]
        all_by_id = d["all"]
        if not watch:
            raise PkpError(0, "Słownik stacji PLK jest pusty – sprawdź /api/pkp/debug")

        ids_csv = ",".join(str(i) for i in watch.keys())
        trains_raw = []
        page = 1
        while page <= 3:
            raw = fetch_pkp("/operations", {
                "stations": ids_csv,
                "withPlanned": "true",
                "fullRoutes": "true",
                "page": page,
                "pageSize": 2000,
            })
            chunk = extract_list(raw, ("trains", "operations", "items", "data"))
            trains_raw.extend(chunk)
            if len(chunk) < 2000:
                break
            page += 1

        now_ms = int(time.time() * 1000)
        by_id = {}
        for tr in trains_raw:
            nt = normalize_operation_train(tr, all_by_id)
            if not nt:
                continue
            if not any(s["id"] in watch for s in nt["route"]):
                continue
            # odrzucamy pociągi, które skończyły bieg > 45 min temu lub zaczną za > 8 h
            end_ms = nt["route"][-1]["ea"] or 0
            start_ms = nt["route"][0]["ed"] or 0
            if end_ms and end_ms < now_ms - 45 * 60000:
                continue
            if start_ms and start_ms > now_ms + 8 * 3600000:
                continue
            prev = by_id.get(nt["id"])
            if not prev or len(nt["route"]) > len(prev["route"]):
                by_id[nt["id"]] = nt

        trains = sorted(by_id.values(), key=lambda t: t["route"][0]["ed"] or 0)

        # ruch na stacjach (ile pociągów się zatrzymuje) – do sortowania/ukrywania pustych punktów
        traffic = {}
        for t in trains:
            for s in t["route"]:
                if s["id"] in watch:
                    traffic[s["id"]] = traffic.get(s["id"], 0) + 1

        stations = [
            {**st, "traffic": traffic.get(st["id"], 0)}
            for st in watch.values()
        ]
        stations.sort(key=lambda s: (-s["traffic"], s["name"].lower()))

        disruptions = pkp_disruptions(watch)

        payload = {
            "serverTime": now_ms,
            "trainsCount": len(trains),
            "stations": stations,
            "trains": trains,
            "relations": build_relations(trains),
            "disruptions": disruptions,
            "quota": {"hourly": PKP_QUOTA["hourly"], "daily": PKP_QUOTA["daily"]},
            "ttl": TTL_PKP_LIVE,
        }
        CACHE["pkp_live"] = {"ts": time.time(), "data": payload}
        return {**payload, "cached": False}


@app.get("/api/pkp/live")
def get_pkp_live(refresh: bool = False):
    try:
        return {"ok": True, **pkp_live_payload(force=refresh)}
    except PkpError as exc:
        stale = CACHE["pkp_live"]["data"]
        return {"ok": False, "error": exc.message, "status": exc.status,
                "stale": bool(stale), **(stale or {"stations": [], "trains": [], "relations": [], "disruptions": []})}
    except Exception as exc:  # noqa: BLE001
        stale = CACHE["pkp_live"]["data"]
        return {"ok": False, "error": f"Błąd serwera: {exc}", "stale": bool(stale),
                **(stale or {"stations": [], "trains": [], "relations": [], "disruptions": []})}


@app.get("/api/pkp/stations")
def get_pkp_stations(refresh: bool = False):
    try:
        d = pkp_dictionary(force=refresh)
        return {"ok": True, "count": len(d["watch"]), "stations": list(d["watch"].values())}
    except PkpError as exc:
        return {"ok": False, "error": exc.message, "stations": []}


def _schedule_for_station(station_id: int, day: date_cls) -> list:
    """Rozkład planowy dla jednej stacji w danym dniu -> lista odjazdów."""
    key = (station_id, day.isoformat())
    cached = CACHE["pkp_sched"].get(key)
    if cached and time.time() - cached["ts"] < TTL_PKP_SCHED:
        return cached["data"]

    d = pkp_dictionary()
    all_by_id = d["all"]
    raw = fetch_pkp("/schedules", {
        "dateFrom": day.isoformat(),
        "dateTo": day.isoformat(),
        "stations": str(station_id),
    })
    routes = extract_list(raw, ("routes", "schedules", "trains", "items", "data"))
    out = []
    for r in routes:
        stops = None
        for k in ("stations", "stops", "route"):
            if isinstance(r.get(k), list) and r[k]:
                stops = r[k]
                break
        if not stops:
            continue

        op_dates = pick(r, "operatingDates", "dates", "operatingDays")
        if isinstance(op_dates, list) and op_dates:
            norm = [str(x)[:10] for x in op_dates]
            if day.isoformat() not in norm:
                continue

        this = None
        for s in stops:
            try:
                if int(pick(s, "stationId", "id")) == station_id:
                    this = s
                    break
            except (TypeError, ValueError):
                continue
        if this is None:
            continue

        def ms_for(stop, kind):
            val = pick(stop, f"{kind}Time", f"planned{kind.capitalize()}", kind)
            off = pick(stop, f"{kind}Day", default=0)
            try:
                off = int(off)
            except (TypeError, ValueError):
                off = 0
            return parse_local_ms(val, base_date=day, day_offset=off)

        arr_ms = ms_for(this, "arrival")
        dep_ms = ms_for(this, "departure")
        if arr_ms is None and dep_ms is None:
            continue

        def sname(stop):
            sid = pick(stop, "stationId", "id")
            try:
                return pick(stop, "stationName", "name") or all_by_id.get(int(sid), {}).get("name") or "—"
            except (TypeError, ValueError):
                return pick(stop, "stationName", "name") or "—"

        first, last = stops[0], stops[-1]
        carrier = as_text(pick(r, "carrierCode", "carrier", "carrierSymbol"))
        category = as_text(pick(r, "commercialCategorySymbol", "commercialCategoryCode",
                                "commercialCategory", "categorySymbol", "category"))
        number = as_text(pick(r, "trainNumber", "number", "nationalNumber", "internationalNumber", "orderId"))
        route_known = len(stops) > 1          # /schedules może zwrócić tylko wiersz tej stacji
        terminating = dep_ms is None or (route_known and this is last)
        ref_ms = dep_ms if dep_ms is not None else arr_ms
        out.append({
            "ms": ref_ms,
            "t": hhmm(ref_ms),
            "carrier": carrier or "PKP",
            "category": category,
            "number": number,
            "name": as_text(pick(r, "trainName", "name")),
            "from": sname(first) if route_known else None,
            "to": sname(last) if route_known else None,
            "routeKnown": route_known,
            "platform": as_text(pick(this, "departurePlatform", "arrivalPlatform")),
            "track": as_text(pick(this, "departureTrack", "arrivalTrack")),
            "terminating": bool(terminating),
            "scheduleId": pick(r, "scheduleId"),
            "orderId": pick(r, "orderId"),
        })
    out.sort(key=lambda x: x["ms"] or 0)
    CACHE["pkp_sched"][key] = {"ts": time.time(), "data": out}
    return out


@app.get("/api/pkp/timetable")
def get_pkp_timetable(station: int, date: str | None = None):
    """Rozkład planowy stacji na wybrany dzień (YYYY-MM-DD), domyślnie dziś."""
    try:
        day = date_cls.fromisoformat(date) if date else datetime.now(TZ).date()
    except ValueError:
        return {"ok": False, "error": "Zły format daty (oczekiwane YYYY-MM-DD)", "items": []}
    today = datetime.now(TZ).date()
    if day < today - timedelta(days=1) or day > today + timedelta(days=14):
        return {"ok": False, "error": "Rozkład dostępny od wczoraj do +14 dni", "items": []}
    try:
        items = _schedule_for_station(station, day)
        d = CACHE["pkp_dict"]["watch"].get(station) or CACHE["pkp_dict"]["all"].get(station) or {}
        return {"ok": True, "station": d.get("name"), "date": day.isoformat(), "count": len(items), "items": items}
    except PkpError as exc:
        return {"ok": False, "error": exc.message, "items": []}
    except Exception as exc:  # noqa: BLE001
        return {"ok": False, "error": f"Błąd parsowania rozkładu: {exc}", "items": []}


@app.get("/api/pkp/status")
def get_pkp_status():
    d = CACHE["pkp_dict"]
    return {
        "keyConfigured": bool(PKP_API_KEY),
        "stationsInDictionary": len(d["all"]),
        "watchedStations": len(d["watch"]),
        "liveCachedAgeSec": round(time.time() - CACHE["pkp_live"]["ts"]) if CACHE["pkp_live"]["ts"] else None,
        "quota": PKP_QUOTA,
        "debugEnabled": PKP_DEBUG,
    }


DEBUG_PATHS = {
    "/operations", "/schedules", "/disruptions", "/dictionaries/stations",
    "/dictionaries/carriers", "/dictionaries/commercial-categories", "/data-version",
    "/fields/operations", "/fields/schedules", "/fields/disruptions",
}


@app.get("/api/pkp/debug")
def pkp_debug(path: str = "/operations", stations: str | None = None, raw: bool = False,
              dateFrom: str | None = None, dateTo: str | None = None):
    """
    Podgląd struktury surowej odpowiedzi PLK (żeby dopasować parser do realnych pól).
    Włącz: PKP_DEBUG=1. Przykład: /api/pkp/debug?path=/operations&stations=<id>
    Nie wystawiaj tego endpointu publicznie.
    """
    if not PKP_DEBUG:
        return {"ok": False, "error": "Ustaw PKP_DEBUG=1 i zrestartuj serwer"}
    if path not in DEBUG_PATHS:
        return {"ok": False, "error": f"Dozwolone ścieżki: {sorted(DEBUG_PATHS)}"}
    params = {}
    if stations:
        params["stations"] = stations
    if path == "/operations":
        params.update({"withPlanned": "true", "fullRoutes": "true", "pageSize": 3})
    if path == "/dictionaries/stations":
        params.update({"pageSize": 3, "search": stations or "Elbląg"})
        params.pop("stations", None)
    if dateFrom:
        params["dateFrom"] = dateFrom
    if dateTo:
        params["dateTo"] = dateTo
    try:
        data = fetch_pkp(path, params or None)
    except PkpError as exc:
        return {"ok": False, "error": exc.message, "status": exc.status}
    return {"ok": True, "path": path, "shape": shape(data), "raw": data if raw else "dodaj &raw=true aby zobaczyć całość"}


def _stop_ms(stop, kind, day):
    val = pick(stop, f"{kind}Time", f"planned{kind.capitalize()}", kind)
    try:
        off = int(pick(stop, f"{kind}Day", default=0))
    except (TypeError, ValueError):
        off = 0
    return parse_local_ms(val, base_date=day, day_offset=off)

@app.get("/")
def serve_frontend():
    base_dir = Path(__file__).parent
    for fname in ("index.html", "elblag-transit-v8.html", "elblag-transit-v8.html"):
        candidate = base_dir / fname
        if candidate.exists():
            return FileResponse(candidate, headers={"Cache-Control": "no-cache"})
    return {"error": "Brak pliku HTML w katalogu serwera"}


@app.get("/{fname}.js")
def serve_js(fname: str):
    """Skrypty obok server.py (script.js, zkm-live.js, ...)."""
    candidate = Path(__file__).parent / f"{fname}.js"
    if re.fullmatch(r"[A-Za-z0-9_-]+", fname) and candidate.is_file():
        return FileResponse(candidate, media_type="application/javascript",
                            headers={"Cache-Control": "no-cache"})
    return Response(status_code=404)


@app.get("/api/pkp/route")
def get_pkp_route(scheduleId: int, orderId: int, date: str | None = None):
    """Pełna trasa pociągu z rozkładu (do wyboru stacji początkowej/docelowej przy zakupie biletu)."""
    try:
        day = date_cls.fromisoformat(date) if date else datetime.now(TZ).date()
    except ValueError:
        return {"ok": False, "error": "Zły format daty", "stops": []}
    key = (scheduleId, orderId, day.isoformat())
    cached = CACHE.setdefault("pkp_route", {}).get(key)
    if cached and time.time() - cached["ts"] < TTL_PKP_SCHED:
        return {"ok": True, "stops": cached["data"]}
    try:
        raw = fetch_pkp(f"/schedules/route/{scheduleId}/{orderId}")
        names = pkp_dictionary()["all"]
        stops = extract_list(raw, ("stations", "stops", "route", "routeStations"))
        if not stops and isinstance(raw, dict):
            for v in raw.values():       # trasa może być zagnieżdżona
                if isinstance(v, dict):
                    stops = extract_list(v, ("stations", "stops", "route", "routeStations"))
                    if stops:
                        break
        out = []
        for s in stops:
            try:
                sid = int(pick(s, "stationId", "id"))
            except (TypeError, ValueError):
                continue
            arr, dep = _stop_ms(s, "arrival", day), _stop_ms(s, "departure", day)
            if arr is None and dep is None:
                continue
            out.append({
                "id": sid,
                "n": pick(s, "stationName", "name") or names.get(sid, {}).get("name") or f"Stacja {sid}",
                "ms": dep if dep is not None else arr,
                "arr": arr, "dep": dep,
            })
        if len(out) < 2:
            return {"ok": False, "error": "PLK nie zwróciło trasy tego pociągu", "stops": []}
        CACHE["pkp_route"][key] = {"ts": time.time(), "data": out}
        return {"ok": True, "stops": out}
    except PkpError as exc:
        return {"ok": False, "error": exc.message, "stops": []}
    except Exception as exc:  # noqa: BLE001
        return {"ok": False, "error": f"Błąd parsowania trasy: {exc}", "stops": []}