// ==========================================================================
// ZKM ELBLĄG — NA ŻYWO  (zkm-live.js — ładować PO script.js)
//   • linie i trasy A/B z plików serwera       → LINES_DATA (zamiast makiet)
//   • wszystkie pojazdy na mapie               → VEHICLES_LIVE (co ~6 s, płynny ruch)
//   • karta pojazdu: opóźnienie, godziny planowe/prognoza, dalsza trasa
//   • tablice przystanków na żywo, trasa linii/pojazdu rysowana na mapie
// Można też wkleić całość na koniec script.js.
// ==========================================================================
const ZKM_API = (typeof API_BASE !== 'undefined')
  ? API_BASE
  : (window.location.protocol.startsWith('http') ? '' : 'http://127.0.0.1:8000');

const ZKMX = {
  lines: {},            // line -> wpis z /api/zkm/lines
  paths: {},            // line -> odpowiedź /api/zkm/line/<line> (geometria)
  vehicles: new Map(),  // id -> obiekt pojazdu (ten sam, który siedzi w VEHICLES_LIVE)
  mocksRemoved: false,
  filterLine: null,     // gdy ustawione – na mapie tylko ta linia
  routeSetAt: 0,
  pendingRoute: null,
  retryTimer: null,
  board: null,
  lastMarkerRender: 0,
  linesReady: false,
  error: null,
  photos: { tram: null, bus: null },
  fleetPhotoOk: {}
};

// Grupy taboru -> zdjęcia w folderze fleet/ (obok server.py). Brak pliku = zdjęcie domyślne.
const ZKM_FLEET_GROUPS = [
  { id: 'konstal', kind: 'tram', from: 40, to: 69, label: 'Konstal', file: 'konstal.jpg' },
  { id: 'moderus', kind: 'tram', from: 70, to: 79, label: 'Moderus', file: 'moderus.jpg' },
  { id: 'pesa', kind: 'tram', from: 401, to: 406, label: 'Pesa', file: 'pesa.jpg' },
  { id: 'duwag', kind: 'tram', list: [810, 812], label: 'Duewag', file: 'duwag.jpg' },
  { id: 'male', kind: 'bus', from: 510, to: 540, label: 'Autobus mały', file: 'male.jpg' },
  { id: 'duze', kind: 'bus', from: 550, to: 570, label: 'Autobus duży', file: 'duze.jpg' }
];
function zkmFleetNumbers(g) {
  return g.list ? g.list : Array.from({ length: g.to - g.from + 1 }, (_, i) => g.from + i);
}
function zkmFleetGroup(nb) {
  const n = Number(nb);
  return ZKM_FLEET_GROUPS.find(g => (g.list ? g.list.includes(n) : n >= g.from && n <= g.to)) || null;
}
function zkmFleetPhotoUrl(file) { return `${ZKM_API}/api/zkm/fleet/${file}`; }

const ZKM_PALETTE = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#84cc16', '#06b6d4'];

function zkmEsc(s) {
  return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}
function zkmColor(line) {
  let h = 0;
  for (let i = 0; i < String(line).length; i++) h = (h * 31 + String(line).charCodeAt(i)) | 0;
  return ZKM_PALETTE[Math.abs(h) % ZKM_PALETTE.length];
}
function zkmClean(name) {
  const n = String(name || '').replace(/\s*\(.*?\)/g, '').replace(/\s+\d+$/, '').trim();
  return n || String(name || '');
}
function zkmClockIn(sec) {
  return new Date(Date.now() + sec * 1000).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' });
}
function zkmNorm(s) {
  return String(s || '').toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9ąćęłńóśźż ]/g, '').trim();
}
function zkmFetch(path) {
  return fetch(`${ZKM_API}${path}`, { cache: 'no-store' }).then(r => r.json());
}
function zkmShowDrawer(title, renderFn, live = false) {
  const hidden = document.getElementById('drawer-backdrop').classList.contains('hidden');
  if (hidden) openDrawer(title, renderFn); else pushDrawer(title, renderFn);
  state.drawerHistory[state.drawerHistory.length - 1].live = live;
}
function zkmRerenderDrawerKeepScroll() {
  const panel = document.getElementById('drawer-panel');
  if (!panel || panel.classList.contains('translate-y-full')) return;
  const box = document.getElementById('drawer-content');
  const keep = box.scrollTop;
  renderCurrentDrawer();
  box.scrollTop = keep;
}

// ==========================================================================
// 1. LINIE (z plików serwera)
// ==========================================================================
async function zkmLoadLines() {
  try {
    const r = await zkmFetch('/api/zkm/lines');
    if (!r.ok) throw new Error(r.error || 'lines');
    r.lines.forEach(l => { if (l.paths && l.paths.length) ZKMX.lines[l.line] = l; });
    ZKMX.linesReady = !!r.ready;
    zkmRebuildLines();
    if (!r.ready) setTimeout(zkmLoadLines, 5000);       // serwer dociąga trasy w tle
  } catch (e) {
    ZKMX.error = String(e.message || e);
    setTimeout(zkmLoadLines, 15000);
  }
}

function zkmRebuildLines() {
  for (let i = LINES_DATA.length - 1; i >= 0; i--) {
    if (LINES_DATA[i].operator === 'ZKM') LINES_DATA.splice(i, 1);
  }
  Object.values(ZKMX.lines).forEach(l => {
    if (!l.paths || !l.paths.length) return;
    const paths = l.paths.map(p => ({
      key: p.key, label: p.label,
      stops: p.stops.map(s => ({
        id: `S-${s.id}`, zkmId: s.id, name: String(s.name).replace(/'/g, '’'),
        zone: l.kind === 'tram' ? 'Tramwaj' : 'Autobus', lat: s.lat, lng: s.lng
      }))
    }));
    LINES_DATA.push({
      id: `ZKM-${l.line}`, number: l.line, operator: 'ZKM', zkm: true, vkind: l.kind, routeId: l.routeId,
      type: l.kind === 'tram' ? 'Tramwaj' : 'Autobus', color: zkmColor(l.line),
      paths,
      dirA: paths.length > 1 ? paths[1].label : zkmClean(paths[0].stops[0].name),
      dirB: paths[0].label,
      stops: paths[0].stops, stopsB: (paths[1] || paths[0]).stops
    });
  });
  const names = new Set([
    ...LINES_DATA.flatMap(l => l.stops.map(s => s.name)),
    ...STOPS_CATALOG.map(s => s.name)
  ]);
  ALL_KNOWN_STOPS.length = 0;
  ALL_KNOWN_STOPS.push(...Array.from(names).sort((a, b) => a.localeCompare(b, 'pl')));
}

async function zkmFetchLinePath(line) {
  if (ZKMX.paths[line]) return ZKMX.paths[line];
  const r = await zkmFetch(`/api/zkm/line/${encodeURIComponent(line)}`);
  if (r.ok) ZKMX.paths[line] = r;
  return r;
}

// ==========================================================================
// 2. POJAZDY NA ŻYWO
// ==========================================================================
function zkmApplyVehicles(r) {
  const now = Date.now();
  let changed = false;

  if (!ZKMX.mocksRemoved) {                     // pierwsze prawdziwe dane -> wyrzucamy makiety ZKM
    for (let i = VEHICLES_LIVE.length - 1; i >= 0; i--) {
      const m = VEHICLES_LIVE[i];
      if (m.operator === 'ZKM' && !m.zkm) {
        if (m.line === '1' && !ZKMX.photos.tram) ZKMX.photos.tram = m.photoUrl;
        if (m.line !== '1' && !ZKMX.photos.bus) ZKMX.photos.bus = m.photoUrl;
        VEHICLES_LIVE.splice(i, 1);
      }
    }
    ZKMX.mocksRemoved = true;
    changed = true;
  }

  const seen = new Set();
  r.vehicles.forEach(p => {
    const id = `ZKM-V${p.nb}`;
    seen.add(id);
    let v = ZKMX.vehicles.get(id);
    if (!v) {
      v = { currentStop: 'W trasie', nextStop: '—', etaMinutes: 0, etaLabel: 'Przyjazd za', progressPct: 0,
            schedTime: '--:--', actualTime: '--:--', walkMinutes: 0, speedKmh: 0, timeline: [], lat: p.lat, lng: p.lng };
      ZKMX.vehicles.set(id, v);
      VEHICLES_LIVE.push(v);
      changed = true;
    }
    // prędkość z kolejnych pozycji (wygładzona)
    if (v._fix && now - v._fix.t > 2000) {
      const d = getDistanceMeters(v._fix.lat, v._fix.lng, p.lat, p.lng);
      const sp = Math.min(80, (d / ((now - v._fix.t) / 1000)) * 3.6);
      v.speedKmh = Math.round(0.5 * v.speedKmh + 0.5 * sp);
      if (sp < 1) v.speedKmh = 0;
    }
    v._fix = { lat: p.lat, lng: p.lng, t: now };
    v.lat = p.lat;                                   // pozycja „przeskakuje” przy każdym odczycie (bez płynnego ruchu)
    v.lng = p.lng;
    const mk = vehicleMarkers.get(id);
    if (mk) mk.setLngLat([p.lng, p.lat]);

    const grp = zkmFleetGroup(p.nb);
    const flags = p.flags || '';
    const kindName = p.kind === 'tram' ? 'Tramwaj' : 'Autobus';
    Object.assign(v, {
      id, zkm: true, nb: p.nb, vkind: p.kind, line: p.line, operator: 'ZKM',
      origin: p.origin, heading: p.heading,
      destination: (v._d && v._d.dest) || p.dest || '—',
      delayMin: Math.round(p.delaySec / 60) || 0,         /* dodatnie = spóźniony (serwer odwraca znak ZKM) */ delaySec: p.delaySec, isGhost: false,
      courseStart: p.courseStart, nextStart: p.nextStart, nextLine: p.nextLine,
      fleetNumber: `#${p.nb}`,
      model: grp ? (grp.kind === 'tram' ? `Tramwaj ${grp.label}` : grp.label) : `${kindName} ZKM Elbląg`, year: null, fleetGroup: grp ? grp.id : null,
      hasAc: flags.includes('K'), hasLowFloor: flags.includes('N'),
      amenities: [flags.includes('N') ? 'Niska podłoga' : null, flags.includes('K') ? 'Klimatyzacja' : null,
                  flags.includes('B') ? 'Biletomat' : null, 'Dane na żywo ZKM Elbląg'].filter(Boolean),
      photoUrl: (p.kind === 'tram' ? ZKMX.photos.tram : ZKMX.photos.bus) || v.photoUrl ||
        'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80',
      ticketApp: 'moBILET (ZKM Elbląg)', ticketUrl: 'https://mobilet.pl/'
    });
  });

  ZKMX.vehicles.forEach((v, id) => {            // pojazdy, które zjechały z kursu
    if (!seen.has(id)) {
      ZKMX.vehicles.delete(id);
      const i = VEHICLES_LIVE.indexOf(v);
      if (i >= 0) VEHICLES_LIVE.splice(i, 1);
      changed = true;
    }
  });

  if (state.mapInitialized && (changed || now - ZKMX.lastMarkerRender > 30000)) {
    renderMapMarkers();
    ZKMX.lastMarkerRender = now;
  }
  zkmUpdateOpenModal();
}

async function zkmPollLive() {
  try {
    const r = await zkmFetch('/api/zkm/live');
    if (!r.ok) throw new Error(r.error || 'live');
    ZKMX.error = null;
    zkmApplyVehicles(r);
  } catch (e) {
    ZKMX.error = String(e.message || e);
  }
}

// ==========================================================================
// 3. KARTA POJAZDU (szczegóły: dalsza trasa, plan vs prognoza)
// ==========================================================================
function zkmApplyDetails(v, d) {
  v._d = d;
  v.pathKey = d.pathKey;
  if (d.dest) v.destination = d.dest;
  const rem = d.stops || [];
  const atStop = rem.length && rem[0].etaSec < 30;
  if (rem.length) {
    v.nextStop = atStop && rem[1] ? rem[1].name : rem[0].name;
    const tgt = atStop && rem[1] ? rem[1] : rem[0];
    v.etaMinutes = Math.max(0, Math.ceil(tgt.etaSec / 60));
    v.etaLabel = 'Przyjazd za';
  }
  v.currentStop = atStop ? rem[0].name : (d.passed && d.passed.length ? d.passed[d.passed.length - 1].name : 'W trasie');
  if (d.progressPct != null) v.progressPct = d.progressPct;
  if (d.next) { v.schedTime = d.next.schedHm; v.actualTime = d.next.actualHm; }
  const clean = n => String(n).replace(/'/g, '’');
  v.timeline = [
    ...(d.passed || []).map(p => ({ name: clean(p.name), time: '—', passed: true, current: false })),
    ...rem.map((s, i) => ({
      name: clean(s.name), passed: false, current: !!(i === 0 && atStop),
      time: s.etaSec < 600 ? String(s.etaText || '').replace('&lt;', '<') : zkmClockIn(s.etaSec)
    }))
  ];
}

function zkmLoadDetails(v, force = false) {
  if (!v || !v.zkm) return Promise.resolve();
  if (v._dLoading) return v._dLoading;
  if (!force && v._dAt && Date.now() - v._dAt < 5000) return Promise.resolve();
  v._dLoading = zkmFetch(`/api/zkm/vehicle/${v.nb}`)
    .then(d => { if (d.ok) { v._dError = null; zkmApplyDetails(v, d); } else v._dError = d.error; })
    .catch(e => { v._dError = String(e.message || e); })
    .finally(() => { v._dLoading = null; v._dAt = Date.now(); zkmUpdateOpenModal(); });
  return v._dLoading;
}

function zkmDelayLabel(v) {
  if (v.delayMin > 0) return { text: `+${v.delayMin} min`, bg: '#f15b4c' };
  if (v.delayMin < 0) return { text: `${v.delayMin} min`, bg: '#38bdf8' };
  return { text: 'Planowo', bg: '#44b383' };
}

function zkmPace(v) {
  if (!state.userPos || !v._d || !v._d.stops || !v._d.stops.length) return null;
  let best = null;
  v._d.stops.forEach(s => {
    if (s.lat == null) return;
    const d = getDistanceMeters(state.userPos.lat, state.userPos.lng, s.lat, s.lng);
    if (!best || d < best.d) best = { s, d };
  });
  if (!best || best.d > 3000) return null;
  const walk = Math.ceil(best.d / 75);
  const left = Math.floor(best.s.etaSec / 60);
  const diff = left - walk;
  if (diff >= 3) return { text: `Zdążysz na: ${best.s.name} (${walk} min pieszo, ${diff} min zapasu)`, color: '#10b981' };
  if (diff >= 0) return { text: `Przyspiesz: ${best.s.name} (zapas tylko ${diff} min)`, color: '#f59e0b' };
  return { text: `Nie zdążysz pieszo na: ${best.s.name} (potrzeba ${walk} min, pojazd za ${Math.max(left, 0)})`, color: '#ef4444' };
}

function zkmInfoHtml(v) {
  const d = v._d;
  const nxt = d && d.next;
  const flagBits = [v.hasLowFloor ? 'niska podłoga' : null, v.hasAc ? 'klimatyzacja' : null].filter(Boolean).join(', ');
  return `
    <div id="zkm-info" class="p-3 border-2 text-xs space-y-1" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
      <div class="flex justify-between gap-2"><span class="opacity-70 font-semibold">Kierunek</span><b>→ ${zkmEsc(v.destination)}</b></div>
      ${v.courseStart ? `<div class="flex justify-between"><span class="opacity-70 font-semibold">Start kursu wg rozkładu</span><b class="mono">${zkmEsc(v.courseStart)}</b></div>` : ''}
      ${nxt ? `<div class="flex justify-between"><span class="opacity-70 font-semibold">${zkmEsc((d.stops && d.stops[0] ? d.stops[0].name : v.nextStop))} • plan → prognoza</span><b class="mono">${zkmEsc(nxt.schedHm)} → ${zkmEsc(nxt.actualHm)}</b></div>` : ''}
      ${v.nextStart && v.nextLine ? `<div class="flex justify-between"><span class="opacity-70 font-semibold">Następny kurs pojazdu</span><b class="mono">${zkmEsc(v.nextStart)} • linia ${zkmEsc(v.nextLine)}</b></div>` : ''}
      ${flagBits ? `<div class="flex justify-between"><span class="opacity-70 font-semibold">Wyposażenie</span><b>${zkmEsc(flagBits)}</b></div>` : ''}
      ${v._dError ? `<div class="text-[10px]" style="color:#f59e0b;">${zkmEsc(v._dError)}</div>` : ''}
      <div class="text-[10px] opacity-60 pt-1">Dane ZKM Elbląg na żywo (odświeżane co kilka sekund). Opóźnienie dodatnie = pojazd spóźniony.</div>
    </div>`;
}

function zkmInjectInfo(v) {
  const body = document.getElementById('vehicle-card-body');
  if (!body || state.openVehicleId !== v.id) return;
  const old = document.getElementById('zkm-info');
  const html = zkmInfoHtml(v);
  if (old) old.outerHTML = html;
  else body.insertAdjacentHTML('beforeend', html);
}

function zkmUpdateOpenModal() {
  const id = state.openVehicleId;
  const m = document.getElementById('vehicle-modal');
  if (!id || !m || m.classList.contains('hidden')) return;
  const v = ZKMX.vehicles.get(id);
  if (!v) return;
  const set = (i, t) => { const e = document.getElementById(i); if (e) e.textContent = t; };
  set('vm-current', v.currentStop);
  set('vm-speed', `${v.speedKmh} km/h`);
  set('vm-next', v.nextStop);
  set('vm-eta', `${v.etaMinutes} min`);
  const pr = document.getElementById('vm-progress');
  if (pr) pr.style.width = `${v.progressPct}%`;
  const dl = zkmDelayLabel(v), de = document.getElementById('vm-delay');
  if (de) { de.textContent = dl.text; de.style.background = dl.bg; }
  zkmInjectInfo(v);
}

setInterval(() => {                      // odświeżanie otwartej karty co ~6 s
  const v = state.openVehicleId ? ZKMX.vehicles.get(state.openVehicleId) : null;
  if (v) zkmLoadDetails(v);
}, 6000);

function zkmOnVehicleOpen(v) {
  zkmLoadDetails(v, true).then(() => { zkmInjectInfo(v); zkmDrawVehicleRoute(v); });
}

const _zkmOrigOpenVehicleModal = openVehicleModal;
openVehicleModal = function (v, isPartnerRiding = false) {
  if (v && v.zkm) {                                       // zdjęcie z folderu fleet/ (jeśli jest), inaczej domyślne
    const g = ZKM_FLEET_GROUPS.find(x => x.id === v.fleetGroup);
    if (g && ZKMX.fleetPhotoOk[g.file]) v.photoUrl = zkmFleetPhotoUrl(g.file);
  }
  _zkmOrigOpenVehicleModal(v, isPartnerRiding);
  if (v && v.zkm) zkmOnVehicleOpen(v);
};

const _zkmOrigOpenCourseTimeline = openCourseTimeline;
openCourseTimeline = function (vehicleId) {
  const v = ZKMX.vehicles.get(vehicleId);
  _zkmOrigOpenCourseTimeline(vehicleId);
  if (v) zkmLoadDetails(v, true).then(() => zkmRerenderDrawerKeepScroll());
};

// ==========================================================================
// 4. MAPA — trasa linii / pojazdu
// ==========================================================================
function zkmEnsureLayers() {
  if (!state.mapInitialized || typeof map === 'undefined' || !map || !PKP.mapReady) return false;
  if (map.getSource('zkm-route')) return true;
  const empty = { type: 'FeatureCollection', features: [] };
  map.addSource('zkm-route', { type: 'geojson', data: empty });
  map.addLayer({ id: 'zkm-route-casing', type: 'line', source: 'zkm-route', filter: ['==', ['geometry-type'], 'LineString'],
    layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#000000', 'line-width': 9, 'line-opacity': 0.35 } });
  map.addLayer({ id: 'zkm-route-line', type: 'line', source: 'zkm-route', filter: ['==', ['geometry-type'], 'LineString'],
    layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': 5, 'line-opacity': 0.95 } });
  map.addLayer({ id: 'zkm-route-stops', type: 'circle', source: 'zkm-route', filter: ['==', ['geometry-type'], 'Point'],
    paint: { 'circle-radius': 4.5, 'circle-color': ['case', ['get', 'passed'], '#9ca3af', '#ffffff'],
             'circle-stroke-width': 2, 'circle-stroke-color': ['get', 'color'] } });
  map.on('click', () => { if (Date.now() - ZKMX.routeSetAt > 400) zkmClearRoute(); });
  return true;
}

function zkmDrawRoute(route) {
  ZKMX.pendingRoute = route;
  if (!zkmEnsureLayers()) {                       // mapa jeszcze nie gotowa – ponów później
    if (!ZKMX.retryTimer) {
      let tries = 0;
      ZKMX.retryTimer = setInterval(() => {
        tries++;
        if (zkmEnsureLayers()) { clearInterval(ZKMX.retryTimer); ZKMX.retryTimer = null; if (ZKMX.pendingRoute) zkmDrawRoute(ZKMX.pendingRoute); }
        else if (tries > 75) { clearInterval(ZKMX.retryTimer); ZKMX.retryTimer = null; }
      }, 800);
    }
    return;
  }
  ZKMX.routeSetAt = Date.now();
  const color = route.color;
  const feats = [];
  if (route.path && route.path.length > 1) {
    feats.push({ type: 'Feature', geometry: { type: 'LineString', coordinates: route.path }, properties: { color } });
  }
  (route.stops || []).forEach(s => {
    if (s.lat == null) return;
    feats.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [s.lng, s.lat] }, properties: { color, passed: !!s.passed } });
  });
  map.getSource('zkm-route').setData({ type: 'FeatureCollection', features: feats });
  if (route.fit && route.path && route.path.length > 1) {
    const b = new maplibregl.LngLatBounds(route.path[0], route.path[0]);
    route.path.forEach(c => b.extend(c));
    map.fitBounds(b, { padding: 60, duration: 800, maxZoom: 15.5 });
  }
}

function zkmClearRoute() {
  ZKMX.pendingRoute = null;
  if (typeof map !== 'undefined' && map && PKP.mapReady && map.getSource && map.getSource('zkm-route')) {
    map.getSource('zkm-route').setData({ type: 'FeatureCollection', features: [] });
  }
}

async function zkmDrawVehicleRoute(v) {
  if (!state.mapInitialized || !v._d) return;
  const lineInfo = ZKMX.lines[v.line];
  const path = await zkmFetchLinePath(v.line);
  if (!path.ok || !path.variants) return;
  const key = v._d.pathKey;
  const variant = path.paths[key];
  if (!variant) return;                                   // nie wiemy, którym wariantem jedzie – nie rysujemy zgadując
  const remaining = new Set((v._d.stops || []).map(s => s.stopId));
  const meta = lineInfo && lineInfo.paths && lineInfo.paths.find(p => p.key === key);
  const firstRem = meta ? meta.stops.findIndex(s => remaining.has(s.id)) : -1;
  const stops = meta ? meta.stops.map((s, i) => ({ ...s, passed: firstRem >= 0 ? i < firstRem : false })) : [];
  zkmDrawRoute({ path: variant.path, stops, color: zkmColor(v.line), fit: false });
}

async function zkmShowLineOnMap(lineId, key) {
  const line = LINES_DATA.find(l => l.id === lineId);
  if (!line) return;
  const p = line.paths.find(x => x.key === key) || line.paths[0];
  const info = await zkmFetchLinePath(line.number);
  const geo = info.ok && info.paths && info.paths[p.key];
  ZKMX.filterLine = line.number;
  zkmUpdateFilterChip();
  closeDrawer();
  openMapOverlay();
  if (!geo) return;
  const route = { path: geo.path, stops: p.stops, color: line.color, fit: true };
  setTimeout(() => { if (state.mapInitialized) renderMapMarkers(); zkmDrawRoute(route); }, 600);
}

function zkmResetMapState() {                              // zamknięcie mapy = czysty start przy następnym otwarciu
  zkmClearRoute();
  ZKMX.filterLine = null;
  if (ZKMX.retryTimer) { clearInterval(ZKMX.retryTimer); ZKMX.retryTimer = null; }
  zkmUpdateFilterChip();
  if (typeof pkpClearRoute === 'function') pkpClearRoute();
}
const _zkmOrigCloseMapOverlay = closeMapOverlay;
closeMapOverlay = function () {
  _zkmOrigCloseMapOverlay();
  zkmResetMapState();
};

function zkmUpdateFilterChip() {
  let chip = document.getElementById('zkm-filter-chip');
  if (!ZKMX.filterLine) { if (chip) chip.remove(); return; }
  if (!chip) {
    chip = document.createElement('button');
    chip.id = 'zkm-filter-chip';
    chip.className = 'tactile-btn px-3 py-1 rounded-full text-[11px] font-extrabold';
    chip.style.cssText = 'position:fixed; top:110px; left:12px; z-index:60; background: var(--accent); color: var(--accent-fg);';
    chip.onclick = () => { ZKMX.filterLine = null; zkmClearRoute(); zkmUpdateFilterChip(); if (state.mapInitialized) renderMapMarkers(); };
    document.body.appendChild(chip);
  }
  chip.textContent = `Linia ${ZKMX.filterLine} ✕`;
}

// ==========================================================================
// 5. WYBÓR LINII (trasa w dobrym kierunku + pojazdy na linii)
// ==========================================================================
function zkmLineVehiclesHtml(line, path) {
  const all = [...ZKMX.vehicles.values()].filter(v => v.line === line.number);
  const list = all.filter(v => v._d && v._d.pathKey === path.key);
  const pending = all.filter(v => !v._d && !v._dError).length;
  return `
    <div class="pt-3 space-y-2">
      <div class="text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--accent);">Pojazdy na tym wariancie teraz → ${zkmEsc(path.label)} (${list.length})</div>
      ${list.length ? list.map(v => {
        const dl = zkmDelayLabel(v);
        return `<button onclick="openVehicleModalById('${v.id}')" class="w-full p-3 border-2 flex items-center justify-between text-left" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
          <div><div class="text-sm font-extrabold">${zkmEsc(v.fleetNumber)} → ${zkmEsc(v.destination)}</div>
          <div class="text-[11px] opacity-65">${zkmEsc(v.currentStop)}</div></div>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold mono text-black border border-black" style="background:${dl.bg}">${dl.text}</span></button>`;
      }).join('') : `<div class="p-4 text-center text-xs font-bold opacity-65">${pending ? 'Ustalam kierunki pojazdów…' : 'Brak pojazdów na tym wariancie w tej chwili.'}</div>`}
    </div>`;
}

function zkmLoadLineVehicles(line, title) {
  const todo = [...ZKMX.vehicles.values()].filter(v => v.line === line.number && !v._dAt && !v._dLoading).slice(0, 14);
  if (!todo.length) return;
  Promise.all(todo.map(v => zkmLoadDetails(v))).then(() => {
    const top = state.drawerHistory[state.drawerHistory.length - 1];
    if (top && top.title === title) zkmRerenderDrawerKeepScroll();
  });
}

function zkmSetPath(lineId, key) {
  state.drawerHistory.pop();
  zkmSelectLine(lineId, key);
}

function zkmLineStop(lineId, key, idx) {
  const line = LINES_DATA.find(l => l.id === lineId);
  const p = line.paths.find(x => x.key === key) || line.paths[0];
  const stop = p.stops[idx];
  zkmOpenStopBoard(stop.name, [{ id: stop.zkmId }], { line: line.number, dest: p.label });
}

function zkmSelectLine(lineId, key = null) {
  const line = LINES_DATA.find(l => l.id === lineId);
  const path = line.paths.find(p => p.key === key) || line.paths[0];
  const title = `Linia ${line.number} • Przystanki`;
  zkmShowDrawer(title, () => `
    <div class="space-y-1.5">
      <div class="text-[10px] font-extrabold uppercase opacity-75">Kierunek / wariant trasy (${line.paths.length})</div>
      <div class="flex gap-1.5 overflow-x-auto pb-1">
        ${line.paths.map(p => `
          <button onclick="zkmSetPath('${line.id}', '${p.key}')" class="px-3 py-1.5 text-xs font-extrabold shrink-0 border-2 text-left" style="border-color: var(--border-main); border-radius: 14px; background: ${p.key === path.key ? 'var(--accent)' : 'var(--bg-elevated)'}; color: ${p.key === path.key ? 'var(--accent-fg)' : 'var(--text-main)'};">
            → ${zkmEsc(p.label)}<div class="text-[10px] font-semibold opacity-75">${p.stops.length} przystanków</div>
          </button>`).join('')}
      </div>
    </div>
    <button onclick="zkmShowLineOnMap('${line.id}', '${path.key}')" class="tactile-btn w-full py-2.5 text-xs font-extrabold" style="background: var(--bg-elevated);">Pokaż trasę i pojazdy na mapie ↗</button>
    <div class="relative pl-5 space-y-2 pt-1">
      <div class="absolute left-2 top-3 bottom-3 w-1 rounded-full" style="background: ${line.color};"></div>
      ${path.stops.map((stop, idx) => `
        <button onclick="zkmLineStop('${line.id}', '${path.key}', ${idx})" class="w-full p-3 border-2 flex items-center justify-between text-left" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
          <div class="flex items-center gap-2.5">
            <span class="w-3 h-3 rounded-full -ml-[22px] border-2" style="background:${line.color}; border-color: var(--border-main);"></span>
            <div><div class="text-sm font-bold">${zkmEsc(stop.name)}</div><div class="text-[11px] opacity-65">${stop.zone} • ${idx + 1}/${path.stops.length}</div></div>
          </div>
          <span class="text-xs font-extrabold" style="color:var(--accent)">Odjazdy →</span>
        </button>`).join('')}
    </div>
    ${zkmLineVehiclesHtml(line, path)}
  `, true);
  zkmLoadLineVehicles(line, title);
}

const _zkmOrigSelectLine = selectLine;
selectLine = function (lineId, reversed = false) {
  const line = LINES_DATA.find(l => l.id === lineId);
  if (line && line.zkm) return zkmSelectLine(lineId, null);
  return _zkmOrigSelectLine(lineId, reversed);
};

const _zkmOrigLineStopDepartures = selectLineStopDepartures;
selectLineStopDepartures = function (lineId, stopName, destination) {
  const line = LINES_DATA.find(l => l.id === lineId);
  if (line && line.zkm) {
    const p = line.paths.find(x => x.label === destination) || line.paths[0];
    const stop = p.stops.find(s => s.name === stopName) || line.stops.find(s => s.name === stopName);
    if (stop) return zkmOpenStopBoard(stopName, [{ id: stop.zkmId }], { line: line.number, dest: p.label });
  }
  return _zkmOrigLineStopDepartures(lineId, stopName, destination);
};

// ==========================================================================
// 6. TABLICE PRZYSTANKÓW NA ŻYWO
// ==========================================================================
function zkmOpenStopBoard(title, poles, opts = {}) {
  ZKMX.board = { title, poles: poles.map(p => ({ id: Number(p.id), code: p.code })), opts, data: {}, error: null, loaded: false };
  zkmShowDrawer(title, zkmRenderBoard, true);
  zkmRefreshBoard();
}

function zkmRefreshBoard() {
  const b = ZKMX.board;
  if (!b) return;
  Promise.all(b.poles.map(p => zkmFetch(`/api/zkm/stop/${p.id}/live`).then(r => { b.data[p.id] = r; }).catch(e => { b.data[p.id] = { ok: false, error: String(e.message || e), items: [] }; })))
    .then(() => {
      b.loaded = true;
      const top = state.drawerHistory[state.drawerHistory.length - 1];
      if (ZKMX.board === b && top && top.title === b.title) zkmRerenderDrawerKeepScroll();
    });
}

setInterval(() => {
  const b = ZKMX.board, top = state.drawerHistory[state.drawerHistory.length - 1];
  const panel = document.getElementById('drawer-panel');
  if (b && top && top.title === b.title && panel && !panel.classList.contains('translate-y-full')) zkmRefreshBoard();
}, 8000);

function zkmRenderBoard() {
  const b = ZKMX.board;
  if (!b) return '';
  if (!b.loaded) return `<div class="p-6 text-center text-xs font-bold opacity-70">Pobieram odjazdy na żywo…</div>`;
  let items = [];
  const errs = [];
  let notice = '';
  b.poles.forEach(p => {
    const d = b.data[p.id] || {};
    if (!d.ok) { if (d.error) errs.push(d.error); return; }
    if (d.stop && d.stop.notice) notice = d.stop.notice;
    d.items.forEach(it => items.push({ ...it, poleCode: p.code }));
  });
  const o = b.opts || {};
  if (o.line) {
    const byLine = items.filter(i => i.line === o.line);
    const dn = zkmNorm(o.dest);
    const byDir = dn ? byLine.filter(i => { const x = zkmNorm(i.dir); return x && (x.includes(dn) || dn.includes(x)); }) : byLine;
    items = byDir.length ? byDir : byLine;
  }
  items.sort((a, b2) => a.etaSec - b2.etaSec);
  items = items.slice(0, 16);
  const firstPole = b.poles[0];
  return `
    <div class="flex items-center justify-between gap-2 pb-1">
      <div class="flex gap-1.5">
        <span class="px-3 py-1 rounded-full text-xs font-extrabold border-2" style="background: var(--accent); color: var(--accent-fg); border-color: var(--border-main);">Na żywo</span>
        <button onclick="zkmOpenTimetable(${firstPole.id}, ${o.line ? `'${zkmEsc(o.line)}'` : 'null'})" class="px-3 py-1 rounded-full text-xs font-extrabold border-2" style="border-color: var(--border-main);">Rozkład tabliczkowy</button>
      </div>
      <span class="text-[10px] font-bold opacity-60 mono">odświeżane co 8 s</span>
    </div>
    ${notice ? `<div class="p-2.5 border-2 text-[11px] font-extrabold" style="background:#f59e0b22; border-color:#f59e0b; border-radius: var(--radius-lg);">⚠ ${zkmEsc(notice)}</div>` : ''}
    ${errs.length ? `<div class="text-[11px] font-bold" style="color:#f59e0b;">${zkmEsc(errs[0])}</div>` : ''}
    <div class="space-y-2">
      ${items.length ? items.map(it => {
        const veh = ZKMX.vehicles.get(`ZKM-V${it.nb}`);
        return renderCompactDepartureCard({
          lineNumber: zkmEsc(it.line), operator: 'ZKM', destination: zkmEsc(it.dir), fleetNumber: `#${zkmEsc(it.nb)}`,
          etaMin: it.etaMin, delayMin: it.delayMin, isGhost: false, schedTime: it.schedHm, actualTime: it.actualHm,
          hasAc: veh ? veh.hasAc : false, hasLowFloor: veh ? veh.hasLowFloor : false, vehicleId: veh ? veh.id : '',
          extra: b.poles.length > 1 && it.poleCode ? `słupek ${zkmEsc(it.poleCode)}` : ''
        });
      }).join('') : `<div class="p-5 text-center text-xs font-bold opacity-65">Brak odjazdów w danych na żywo.</div>`}
    </div>`;
}

const _zkmOrigOpenStopBoard = openStopBoard;
openStopBoard = function (stopName, poleInfo = null) {
  if (poleInfo && poleInfo.id != null && Number.isFinite(Number(poleInfo.id))) {
    return zkmOpenStopBoard(stopName, [poleInfo]);
  }
  const entry = STOPS_CATALOG.find(s => s.name === stopName && !s.pkpId && s.poles && s.poles.length &&
                                        s.poles.every(p => p.id != null && Number.isFinite(Number(p.id))));
  if (entry) {
    const boardable = entry.poles.filter(p => !p.alightingOnly);
    return zkmOpenStopBoard(stopName, (boardable.length ? boardable : entry.poles).slice(0, 6));
  }
  return _zkmOrigOpenStopBoard(stopName, poleInfo);
};

// ==========================================================================
// 7. ROZKŁAD TABLICZKOWY (z plików serwera)
// ==========================================================================
async function zkmOpenTimetable(poleId, line) {
  const r = await zkmFetch(`/api/zkm/timetable?stop=${poleId}${line ? `&line=${encodeURIComponent(line)}` : ''}`).catch(() => null);
  const body = () => {
    if (!r || !r.ok || !r.available) {
      return `<div class="p-4 border-2 text-xs font-bold space-y-2" style="border-color: var(--border-main); border-radius: var(--radius-lg);">
        Rozkład tabliczkowy tego przystanku nie jest jeszcze pobrany na serwerze.
        <div class="opacity-70 font-semibold">Wszystkie rozkłady pobierzesz poleceniami: <span class="mono">py zkm_scraper.py spider</span> a potem <span class="mono">py zkm_scraper.py crawl</span> (serwer odświeża je później sam co tydzień).</div></div>`;
    }
    return r.items.map(it => {
      const days = Object.keys(it.timetable || {}).filter(k => k !== '_dirIds');
      return `<div class="space-y-2">
        <div class="text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--accent);">Linia ${zkmEsc(it.line)} • kierunek ${zkmEsc(it.dirName || ('nr ' + it.dirId))}</div>
        ${days.map(day => {
          const byHour = {};
          (it.timetable[day] || []).forEach(t => { const h = t.split(':')[0]; (byHour[h] = byHour[h] || []).push(t.split(':')[1]); });
          const hours = Object.keys(byHour).sort((a, b) => a - b);
          return `<div class="border-2 overflow-hidden" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
            <div class="px-3 py-1.5 text-[11px] font-extrabold uppercase" style="background: var(--accent-soft);">${zkmEsc(day)}</div>
            ${hours.length ? hours.map(h => `<div class="flex gap-3 px-3 py-1.5 border-t" style="border-color: var(--border-main);"><span class="w-6 text-xs mono font-extrabold opacity-65">${h}</span>
              <div class="flex flex-wrap gap-1.5">${byHour[h].map(m => `<span class="px-1.5 py-0.5 rounded border mono text-xs font-bold" style="border-color: var(--border-main);">${m}</span>`).join('')}</div></div>`).join('')
              : `<div class="px-3 py-2 text-xs opacity-60">brak kursów</div>`}
          </div>`;
        }).join('')}
      </div>`;
    }).join('');
  };
  zkmShowDrawer(`Rozkład: ${(r && r.stopName) || `przystanek ${poleId}`}`, () => `<div class="space-y-3">${body()}</div>`);
}

// ==========================================================================
// 8. EKRAN GŁÓWNY: sensowne „Ulubione” dla pojazdów ZKM (czas dojazdu z szczegółów)
// ==========================================================================
const _zkmOrigRenderHomeFavorites = renderHomeFavorites;
renderHomeFavorites = function () {
  _zkmOrigRenderHomeFavorites();
  const first = VEHICLES_LIVE
    .filter(v => v.kind !== 'train' && (state.operator === 'ALL' || v.operator === state.operator))
    .slice(0, 2)
    .filter(v => v.zkm && !v._dAt && !v._dLoading);
  if (first.length) Promise.all(first.map(v => zkmLoadDetails(v))).then(() => _zkmOrigRenderHomeFavorites());
};

// ==========================================================================
// 9. KOLEKCJA TABOROWA wg numerów (zdjęcia w folderze fleet/)
// ==========================================================================
function zkmBuildFleetCatalog() {
  FLEET_CATALOG.length = 0;
  ZKM_FLEET_GROUPS.forEach(g => zkmFleetNumbers(g).forEach(n => {
    FLEET_CATALOG.push({ number: `#${n}`, model: g.label, op: 'ZKM Elbląg', year: null, group: g.id });
  }));
}

function zkmResetFleetOnce() {                         // jednorazowy reset kolekcji pod nowy katalog
  try {
    if (!localStorage.getItem('et_fleet_reset_v2')) {
      state.collectedFleet = [];
      savePersistedState();
      localStorage.setItem('et_fleet_reset_v2', '1');
    }
  } catch (e) { /* brak localStorage */ }
}

function zkmProbeFleetPhotos() {
  ZKM_FLEET_GROUPS.forEach(g => {
    const img = new Image();
    img.onload = () => { ZKMX.fleetPhotoOk[g.file] = true; };
    img.onerror = () => { ZKMX.fleetPhotoOk[g.file] = false; };
    img.src = zkmFleetPhotoUrl(g.file);
  });
}

openRailfanDexModal = function () {
  const total = FLEET_CATALOG.length;
  const pct = total ? Math.round((state.collectedFleet.length / total) * 100) : 0;
  openGenericModal(`
    <div class="flex items-center justify-between">
      <div>
        <div class="text-[10px] font-extrabold uppercase" style="color: var(--accent);">Railfan Dex • Elbląg</div>
        <h3 class="text-base font-extrabold">Kolekcja Taborowa (${state.collectedFleet.length}/${total})</h3>
      </div>
      <button onclick="closeGenericModal()" class="tactile-btn w-8 h-8 rounded-full flex items-center justify-center">✕</button>
    </div>
    <div class="w-full h-3 rounded-full overflow-hidden border-2" style="border-color: var(--border-main); background: var(--bg-app);">
      <div class="h-full transition-all" style="width: ${pct}%; background: var(--accent);"></div>
    </div>
    <div class="space-y-3">
      ${ZKM_FLEET_GROUPS.map(g => {
        const nums = zkmFleetNumbers(g);
        const got = nums.filter(n => state.collectedFleet.includes(`#${n}`)).length;
        return `
        <div class="border-2 overflow-hidden" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
          <div class="flex items-center gap-3 p-3">
            <div class="w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 flex items-center justify-center text-[9px] font-bold opacity-70 text-center" style="border-color: var(--border-main); background: var(--bg-app);">
              <img src="${zkmFleetPhotoUrl(g.file)}" alt="" class="w-full h-full object-cover" onerror="this.style.display='none'; this.parentNode.insertAdjacentText('beforeend', 'fleet/${g.file}')">
            </div>
            <div class="min-w-0">
              <div class="text-sm font-extrabold">${g.kind === 'tram' ? 'Tramwaj' : 'Autobus'} • ${g.label}</div>
              <div class="text-[11px] opacity-70">${g.list ? g.list.join(', ') : `numery ${g.from}–${g.to}`} • ${got}/${nums.length}</div>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5 px-3 pb-3">
            ${nums.map(n => {
              const has = state.collectedFleet.includes(`#${n}`);
              return `<button onclick="toggleCollectFleet('#${n}', null, false)" class="px-2 py-1 rounded border-2 mono text-[11px] font-extrabold" style="border-color: var(--border-main); background: ${has ? 'var(--accent)' : 'transparent'}; color: ${has ? 'var(--accent-fg)' : 'var(--text-main)'}; opacity: ${has ? 1 : 0.6};">${n}</button>`;
            }).join('')}
          </div>
        </div>`;
      }).join('')}
    </div>
  `);
};

// ==========================================================================
// 10. SZYBKIE TRASY: usuwanie bez „resetu do domyślnych”
// ==========================================================================
function zkmDeleteQuick(qrId) {
  if (!confirm('Usunąć tę szybką trasę?')) return;
  state.quickRoutes = state.quickRoutes.filter(item => item.id !== qrId);
  savePersistedState();
  renderQuickRoutes();
}
function zkmRestoreDefaultQuick() {
  state.quickRoutes = [...DEFAULT_QUICK_ROUTES];
  savePersistedState();
  renderQuickRoutes();
}

deleteQuickRoute = function (qrId) {                     // używane w oknie szczegółów trasy
  state.quickRoutes = state.quickRoutes.filter(item => item.id !== qrId);
  savePersistedState();
  renderQuickRoutes();
  closeGenericModal();
};

renderQuickRoutes = function () {
  const grid = document.getElementById('quick-routes-grid');
  if (!state.quickRoutes.length) {
    grid.innerHTML = `<div class="col-span-3 p-4 text-center text-xs font-bold opacity-70">Brak szybkich tras — dodaj własną przyciskiem „+”.
      <button onclick="zkmRestoreDefaultQuick()" class="underline ml-1" style="color: var(--accent);">Przywróć domyślne</button></div>`;
    return;
  }
  grid.innerHTML = state.quickRoutes.map(qr => {
    const calc = calculateStaticRoute(qr.from, qr.to);
    const firstLeg = calc.legs[0];
    const accentStyle = qr.isShared ? 'color: #ec4899;' : 'color: var(--accent);';
    return `
      <div onclick="openQuickRouteDetail('${qr.id}')" class="tactile-btn p-2.5 text-left cursor-pointer relative group">
        <button onclick="event.stopPropagation(); zkmDeleteQuick('${qr.id}')" aria-label="Usuń trasę" class="absolute -top-2 -right-2 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[11px] font-extrabold" style="border-color: var(--border-main); background: var(--bg-elevated);">✕</button>
        <div class="flex items-center justify-between gap-1">
          <span class="text-[9.5px] font-extrabold uppercase truncate ${qr.isShared ? 'text-pink-500' : 'opacity-65'}">${qr.tag || 'TRASA'}</span>
          <span class="text-[9.5px] font-extrabold mono px-1.5 rounded border" style="border-color: var(--border-main); background: var(--bg-elevated);">${firstLeg.lineNumber}</span>
        </div>
        <div class="text-xs font-extrabold truncate mt-0.5">→ ${qr.name}</div>
        <div class="text-[11px] font-extrabold mono mt-1" style="${accentStyle}">Wyjdź za ${calc.walkMin}m</div>
      </div>`;
  }).join('');
};

function zkmRestoreQuickFromStorage() {                  // pusta lista też ma się zapamiętać (script.js ignoruje pustą)
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (Array.isArray(saved.quickRoutes)) state.quickRoutes = saved.quickRoutes;
  } catch (e) { /* ignoruj */ }
  renderQuickRoutes();
}

// ==========================================================================
// START
// ==========================================================================
function zkmInit() {
  zkmResetFleetOnce();
  zkmBuildFleetCatalog();
  zkmProbeFleetPhotos();
  zkmRestoreQuickFromStorage();
  zkmLoadLines();
  zkmPollLive();
  setInterval(() => { if (!document.hidden) zkmPollLive(); }, 6000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) zkmPollLive(); });
}
zkmInit();
