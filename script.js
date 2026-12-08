    // ==========================================
    // SVG ICONS & PUSHEEN CUSTOM ARTWORK
    // ==========================================
    const SVG = {
      tram: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="14" rx="3"/><path d="M9 4V2h6v2"/><path d="M5 11h14"/><circle cx="8.5" cy="14.5" r="1"/><circle cx="15.5" cy="14.5" r="1"/><path d="M7 18l-2 3"/><path d="M17 18l2 3"/></svg>`,
      bus: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="14" rx="3"/><path d="M4 11h16"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/><path d="M7 18v2"/><path d="M17 18v2"/></svg>`,
      train: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 10h14"/><circle cx="9" cy="14.5" r="1"/><circle cx="15" cy="14.5" r="1"/><path d="M8 18l-3 3"/><path d="M16 18l3 3"/><path d="M12 3v7"/></svg>`,
      route: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>`,
      stop: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z"/><circle cx="12" cy="11" r="2.5"/></svg>`,
      compass: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
      map: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`,
      ticket: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6z"/><line x1="13" y1="5" x2="13" y2="19" stroke-dasharray="2 2"/></svg>`,
      trophy: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
      settings: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
      heart: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
      rail: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M7 3v18"/><path d="M17 3v18"/><path d="M5 7h14"/><path d="M5 12h14"/><path d="M5 17h14"/></svg>`,
      search: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.35" y2="16.35"/></svg>`,
      alert: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
      snowflake: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/></svg>`,
      wheelchair: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10" cy="4" r="1.5"/><path d="M10 8v6h5l2 5"/><path d="M13 18a5 5 0 1 1-4.5-7"/></svg>`,

      pusheenButtonDecor: `
        <svg class="absolute -top-[14px] left-5 w-7 h-5 overflow-visible" viewBox="0 0 28 20">
          <path d="M2 18 Q4 2 12 2 Q20 2 24 18" fill="#b5a9a2" stroke="#3d281e" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M7 16 Q9 6 12 6 Q16 6 19 16" fill="#f6b8c8"/>
        </svg>
        <div class="absolute top-0 left-1/2 -translate-x-1/2 flex gap-1.5">
          <span class="w-1.5 h-3.5 rounded-b-full bg-[#7c706a]"></span>
          <span class="w-1.5 h-3.5 rounded-b-full bg-[#7c706a]"></span>
        </div>
        <svg class="absolute -top-[14px] right-5 w-7 h-5 overflow-visible" viewBox="0 0 28 20">
          <path d="M4 18 Q8 2 16 2 Q24 2 26 18" fill="#b5a9a2" stroke="#3d281e" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M9 16 Q12 6 16 6 Q19 6 21 16" fill="#f6b8c8"/>
        </svg>
        <svg class="absolute -bottom-[3px] left-5 w-7 h-5" viewBox="0 0 32 22">
          <path d="M3 20 C3 7, 29 7, 29 20" fill="#b5a9a2" stroke="#3d281e" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="12" y1="14" x2="12" y2="19" stroke="#3d281e" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="20" y1="14" x2="20" y2="19" stroke="#3d281e" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
        <svg class="absolute -bottom-[3px] right-5 w-7 h-5" viewBox="0 0 32 22">
          <path d="M3 20 C3 7, 29 7, 29 20" fill="#b5a9a2" stroke="#3d281e" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="12" y1="14" x2="12" y2="19" stroke="#3d281e" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="20" y1="14" x2="20" y2="19" stroke="#3d281e" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
      `,

      pusheenMiniSticker: `
        <svg class="w-9 h-7 shrink-0" viewBox="0 0 76 56">
          <path d="M12 22 L17 7 L27 17 Q38 15 49 17 L59 7 L64 22 Q71 31 68 42 Q65 51 38 51 Q11 51 8 42 Q5 31 12 22 Z" fill="#b5a9a2" stroke="#3d281e" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M17 17 L19 10 L24 16" fill="#f6b8c8"/>
          <path d="M59 17 L57 10 L52 16" fill="#f6b8c8"/>
          <path d="M34 16 L34 22 M38 15 L38 23 M42 16 L42 22" stroke="#7c706a" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M3 30 L11 31 M3 36 L11 36 M73 30 L65 31 M73 36 L65 36" stroke="#3d281e" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="26" cy="31" r="3.2" fill="#3d281e"/>
          <circle cx="50" cy="31" r="3.2" fill="#3d281e"/>
          <path d="M33 34 Q35.5 38 38 34 Q40.5 38 43 34" fill="none" stroke="#3d281e" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M17 50 C17 41, 31 41, 31 50" fill="#b5a9a2" stroke="#3d281e" stroke-width="3"/>
          <path d="M45 50 C45 41, 59 41, 59 50" fill="#b5a9a2" stroke="#3d281e" stroke-width="3"/>
        </svg>
      `,

      pusheenAvatar: `
        <svg viewBox="0 0 120 110" class="w-full h-full">
          <path d="M26 42 L34 18 L48 34 Q60 31 72 34 L86 18 L94 42 Q104 56 100 76 Q96 96 60 96 Q24 96 20 76 Q16 56 26 42 Z" fill="#b5a9a2" stroke="#3d281e" stroke-width="4" stroke-linejoin="round"/>
          <path d="M33 34 L36 22 L44 32" fill="#f6b8c8"/>
          <path d="M87 34 L84 22 L76 32" fill="#f6b8c8"/>
          <path d="M53 33 L53 42 M60 32 L60 44 M67 33 L67 42" stroke="#7c706a" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M13 56 L24 58 M12 64 L24 64 M107 56 L96 58 M108 64 L96 64" stroke="#3d281e" stroke-width="3" stroke-linecap="round"/>
          <circle cx="46" cy="56" r="3.6" fill="#3d281e"/>
          <circle cx="74" cy="56" r="3.6" fill="#3d281e"/>
          <ellipse cx="38" cy="62" rx="4.5" ry="2.5" fill="#f472b6" opacity="0.7"/>
          <ellipse cx="82" cy="62" rx="4.5" ry="2.5" fill="#f472b6" opacity="0.7"/>
          <path d="M55 60 Q57.5 64 60 60 Q62.5 64 65 60" fill="none" stroke="#3d281e" stroke-width="3" stroke-linecap="round"/>
          <rect x="46" y="70" width="28" height="16" rx="5" fill="#f6b8c8" stroke="#3d281e" stroke-width="2.5"/>
        </svg>
      `
    };

    // ==========================================
    // LOCALSTORAGE PERSISTENCE
    // ==========================================
    const STORAGE_KEY = 'elblag_transit_state_v1';

    const DEFAULT_QUICK_ROUTES = [
      { id: 'qr-1', name: 'Dworzec PKP', tag: 'Z DOMU', from: 'Ogólna (Pętla)', to: 'Dworzec PKP / PKS Elbląg', isShared: false },
      { id: 'qr-2', name: 'Dom (Ogólna)', tag: 'POWRÓT', from: 'Dworzec PKP / PKS Elbląg', to: 'Ogólna (Pętla)', isShared: false },
      { id: 'qr-3', name: 'Słowiański', tag: 'WSPÓLNA', from: 'Dworzec PKP / PKS Elbląg', to: 'Plac Słowiański', isShared: true }
    ];

    const state = {
      theme: 'railfan',
      operator: 'ALL',
      userNameRailfan: 'Szymon',
      userNamePusheen: 'Wiktoria',
      customPusheenUrl: '',
      wakeAlarm: null,
      boardingVehicleId: null,
      collectedFleet: ['#402', '#218', 'EN57AL-1542'],
      quickRoutes: [...DEFAULT_QUICK_ROUTES],
      drawerHistory: [],
      mapInitialized: false,
      selectedTimetableDay: 0,
      selectedTimetableLine: '1',
      liveStopsLoaded: false,
      liveNews: [],
      newsTab: 'ALL'
    };

    function loadPersistedState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (saved.theme) state.theme = saved.theme;
        if (saved.operator) state.operator = saved.operator;
        if (saved.userNameRailfan) state.userNameRailfan = saved.userNameRailfan;
        if (saved.userNamePusheen) state.userNamePusheen = saved.userNamePusheen;
        if (typeof saved.customPusheenUrl === 'string') state.customPusheenUrl = saved.customPusheenUrl;
        if (Array.isArray(saved.collectedFleet)) state.collectedFleet = saved.collectedFleet;
        if (Array.isArray(saved.quickRoutes) && saved.quickRoutes.length > 0) state.quickRoutes = saved.quickRoutes;
      } catch (e) {
        console.warn('Nie udało się odczytać localStorage:', e);
      }
    }

    function savePersistedState() {
      try {
        const toSave = {
          theme: state.theme,
          operator: state.operator,
          userNameRailfan: state.userNameRailfan,
          userNamePusheen: state.userNamePusheen,
          customPusheenUrl: state.customPusheenUrl,
          collectedFleet: state.collectedFleet,
          quickRoutes: state.quickRoutes
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
      } catch (e) {
        console.warn('Nie udało się zapisać localStorage:', e);
      }
    }

    // ==========================================
    // STATIC TRANSIT CATALOG (ELBLĄG)
    // ==========================================
    const MAP_STYLE_URL = 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json?key=cb1_57p1_1_3065c4229765a32b4941056f';

    const FLEET_CATALOG = [
      { number: '#401', model: 'Pesa Tramicus 121N', op: 'ZKM Elbląg', year: 2006 },
      { number: '#402', model: 'Pesa Tramicus 121N', op: 'ZKM Elbląg', year: 2006 },
      { number: '#405', model: 'Pesa Tramicus 121N', op: 'ZKM Elbląg', year: 2007 },
      { number: '#408', model: 'Moderus Beta MF 09 AC', op: 'ZKM Elbląg', year: 2020 },
      { number: '#218', model: 'Solaris Urbino 12 IV', op: 'ZKM Elbląg', year: 2019 },
      { number: '#224', model: 'Solaris Urbino 12 Electric', op: 'ZKM Elbląg', year: 2023 },
      { number: 'EN57AL-1542', model: 'Pafawag / ZNTK Modernizacja', op: 'Polregio', year: 2015 },
      { number: 'SA133-014', model: 'Pesa Atribo (Spalinowy)', op: 'Polregio', year: 2007 }
    ];

    const LINES_DATA = [
      {
        id: 'ZKM-1', number: '1', operator: 'ZKM', type: 'Tramwaj', color: '#f15b4c',
        dirA: 'Ogólna', dirB: 'Druska',
        stops: [
          { id: 'S-OGOLNA', name: 'Ogólna (Pętla)', zone: 'strefa 0' },
          { id: 'S-PLK', name: 'Płk. Dąbka / Zielone Tarasy', zone: 'strefa 0' },
          { id: 'S-PLSLOW', name: 'Plac Słowiański', zone: 'strefa 0' },
          { id: 'S-1MAJA', name: '1 Maja / Ratusz', zone: 'strefa 0' },
          { id: 'S-DWORZEC', name: 'Dworzec PKP / PKS Elbląg', zone: 'strefa 0' },
          { id: 'S-DRUSKA', name: 'Druska (Pętla)', zone: 'strefa 0' }
        ]
      },
      {
        id: 'ZKM-13', number: '13', operator: 'ZKM', type: 'Autobus', color: '#3b82f6',
        dirA: 'Dworzec PKP', dirB: 'Rubno Wielkie',
        stops: [
          { id: 'S-DWORZEC', name: 'Dworzec PKP / PKS Elbląg', zone: 'strefa 0' },
          { id: 'S-PLSLOW', name: 'Plac Słowiański', zone: 'strefa 0' },
          { id: 'S-BEMA', name: 'Gen. Bema', zone: 'strefa 0' },
          { id: 'S-RUBNO', name: 'Rubno Wielkie', zone: 'strefa 0' }
        ]
      },
      {
        id: 'PKP-REG', number: 'REG 50621', operator: 'PKP', type: 'Polregio', color: '#10b981',
        dirA: 'Olsztyn Główny', dirB: 'Gdynia Główna',
        stops: [
          { id: 'S-BOGACZEWO', name: 'Bogaczewo', zone: 'PKP PLK' },
          { id: 'S-DWORZEC', name: 'Dworzec PKP / PKS Elbląg', zone: 'Peron 2' },
          { id: 'S-GRONOWO', name: 'Gronowo Elbląskie', zone: 'PKP PLK' },
          { id: 'S-MALBORK', name: 'Malbork', zone: 'Peron 1' }
        ]
      },
      {
        id: 'PKS-402', number: 'PKS 402', operator: 'PKS', type: 'Autobus Regionalny', color: '#f59e0b',
        dirA: 'Elbląg Dworzec', dirB: 'Tolkmicko / Krynica M.',
        stops: [
          { id: 'S-DWORZEC', name: 'Dworzec PKP / PKS Elbląg', zone: 'Stanowisko 4' },
          { id: 'S-PLSLOW', name: 'Plac Słowiański', zone: 'strefa 0' },
          { id: 'S-SUCHACZ', name: 'Suchacz Zamek', zone: 'Region' },
          { id: 'S-TOLKMICKO', name: 'Tolkmicko Port', zone: 'Region' }
        ]
      }
    ];

    const ALL_KNOWN_STOPS = Array.from(
      new Set(LINES_DATA.flatMap(l => l.stops.map(s => s.name)))
    ).sort((a, b) => a.localeCompare(b, 'pl'));

    const VEHICLES_LIVE = [
      {
        id: 'V-101', line: '1', operator: 'ZKM', destination: 'Druska',
        delayMin: 0, isGhost: false, lat: 54.1585, lng: 19.4032, speedKmh: 28,
        currentStop: 'Plac Słowiański', nextStop: '1 Maja / Ratusz', progressPct: 58,
        walkMinutes: 3, etaMinutes: 7, schedTime: '17:02', actualTime: '17:02',
        fleetNumber: '#402', model: 'Pesa Tramicus 121N', year: 2006,
        hasAc: true, hasLowFloor: true,
        amenities: ['Niska podłoga', 'Klimatyzacja', 'Biletomat'],
        photoUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=700&q=80',
        ticketApp: 'moBILET (ZKM Elbląg)', ticketUrl: 'https://mobilet.pl',
        timeline: [
          { name: 'Ogólna (Pętla)', time: '16:51', passed: true },
          { name: 'Płk. Dąbka / Zielone Tarasy', time: '16:55', passed: true },
          { name: 'Plac Słowiański', time: '<1 min', passed: false, current: true },
          { name: '1 Maja / Ratusz', time: '3 min', passed: false },
          { name: 'Dworzec PKP / PKS Elbląg', time: '7 min', passed: false },
          { name: 'Druska (Pętla)', time: '12 min', passed: false }
        ]
      },
      {
        id: 'V-102', line: '13', operator: 'ZKM', destination: 'Rubno Wielkie',
        delayMin: 3, isGhost: false, lat: 54.1642, lng: 19.4085, speedKmh: 34,
        currentStop: 'Gen. Bema', nextStop: 'Rubno Wielkie', progressPct: 72,
        walkMinutes: 2, etaMinutes: 4, schedTime: '16:56', actualTime: '16:59',
        fleetNumber: '#218', model: 'Solaris Urbino 12 IV', year: 2019,
        hasAc: true, hasLowFloor: true,
        amenities: ['100% Niska podłoga', 'Klimatyzacja', 'Ładowarki USB', 'Wi-Fi'],
        photoUrl: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80',
        ticketApp: 'moBILET (ZKM Elbląg)', ticketUrl: 'https://mobilet.pl',
        timeline: [
          { name: 'Dworzec PKP / PKS Elbląg', time: '16:47', passed: true },
          { name: 'Plac Słowiański', time: '16:52', passed: true },
          { name: 'Gen. Bema', time: '<1 min', passed: false, current: true },
          { name: 'Rubno Wielkie', time: '4 min', passed: false }
        ]
      },
      {
        id: 'V-201', line: 'REG 50621', operator: 'PKP', destination: 'Gdynia Główna',
        delayMin: -1, isGhost: false, lat: 54.1489, lng: 19.4175, speedKmh: 62,
        currentStop: 'Elbląg (Peron 2)', nextStop: 'Gronowo Elbląskie', progressPct: 40,
        walkMinutes: 6, etaMinutes: 12, schedTime: '17:08', actualTime: '17:07',
        fleetNumber: 'EN57AL-1542', model: 'Pafawag / ZNTK Mińsk Maz. (Modernizacja)', year: 2015,
        hasAc: true, hasLowFloor: false,
        amenities: ['Klimatyzacja', 'Gniazdka 230V', 'Strefa Rowerowa', 'WC'],
        photoUrl: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=700&q=80',
        ticketApp: 'KOLEO (Elbląg → Gdynia)', ticketUrl: 'https://koleo.pl',
        timeline: [
          { name: 'Bogaczewo', time: '16:56', passed: true },
          { name: 'Dworzec PKP / PKS Elbląg', time: '12 min', passed: false, current: true },
          { name: 'Gronowo Elbląskie', time: '20 min', passed: false },
          { name: 'Malbork', time: '35 min', passed: false }
        ]
      },
      {
        id: 'V-301', line: 'PKS 402', operator: 'PKS', destination: 'Tolkmicko / Krynica',
        delayMin: 0, isGhost: true, lat: 54.1610, lng: 19.3960, speedKmh: 45,
        currentStop: 'Plac Słowiański (Szac.)', nextStop: 'Suchacz Zamek', progressPct: 30,
        walkMinutes: 4, etaMinutes: 9, schedTime: '17:04', actualTime: '17:04',
        fleetNumber: 'NEL 4421A', model: 'Autosan Lider 10', year: 2014,
        hasAc: false, hasLowFloor: false,
        amenities: ['Bagażnik podpokładowy', 'Rozkład szacowany (Ghost GPS)'],
        photoUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80',
        ticketApp: 'e-podróżnik (PKS Elbląg)', ticketUrl: 'https://e-podroznik.pl',
        timeline: [
          { name: 'Dworzec PKP / PKS Elbląg', time: '16:55', passed: true },
          { name: 'Plac Słowiański', time: '9 min', passed: false, current: true },
          { name: 'Suchacz Zamek', time: '27 min', passed: false },
          { name: 'Tolkmicko Port', time: '40 min', passed: false }
        ]
      }
    ];

    const TIMETABLE_GRID = [
      { hour: '04', mins: ['44'] },
      { hour: '05', mins: ['09', '44'] },
      { hour: '06', mins: ['00', '14', '32', '47'] },
      { hour: '07', mins: ['01', '17', '31', '45', '57'] },
      { hour: '08', mins: ['12', '32', '45'] },
      { hour: '09', mins: ['00', '15', '30', '45'] },
      { hour: '10', mins: ['00', '15', '29', '44', '59'] },
      { hour: '11', mins: ['15', '30', '45'] },
      { hour: '16', mins: ['18', '32', '48', '58'] },
      { hour: '17', mins: ['02', '18', '34', '50'] }
    ];

    const PARTNER_LOCATION = {
      lat: 54.1586,
      lng: 19.4034
    };

    // ==========================================
    // STATIC ROUTE FINDER (FROM -> TO)
    // ==========================================
    function calculateStaticRoute(fromName, toName) {
      const fNorm = fromName.trim().toLowerCase();
      const tNorm = toName.trim().toLowerCase();

      // 1. Szukamy bezpośredniej linii zawierającej oba przystanki
      for (const line of LINES_DATA) {
        const idxFrom = line.stops.findIndex(s => s.name.toLowerCase().includes(fNorm) || fNorm.includes(s.name.toLowerCase().split(' ')[0]));
        const idxTo = line.stops.findIndex(s => s.name.toLowerCase().includes(tNorm) || tNorm.includes(s.name.toLowerCase().split(' ')[0]));

        if (idxFrom !== -1 && idxTo !== -1 && idxFrom !== idxTo) {
          const reversed = idxFrom > idxTo;
          const slice = reversed
            ? line.stops.slice(idxTo, idxFrom + 1).reverse()
            : line.stops.slice(idxFrom, idxTo + 1);
          const dir = reversed ? line.dirA : line.dirB;
          const liveVeh = VEHICLES_LIVE.find(v => v.line === line.number) || VEHICLES_LIVE[0];
          const stopsCount = Math.abs(idxTo - idxFrom);
          const rideMin = Math.max(3, stopsCount * 4);
          const walkMin = liveVeh.walkMinutes;

          return {
            isTransfer: false,
            legs: [
              {
                lineNumber: line.number,
                operator: line.operator,
                type: line.type,
                direction: dir,
                fromStop: slice[0].name,
                toStop: slice[slice.length - 1].name,
                stopsCount,
                rideMin,
                vehicleId: liveVeh.id,
                fleetNumber: liveVeh.fleetNumber
              }
            ],
            walkMin,
            totalMin: walkMin + rideMin
          };
        }
      }

      // 2. Jeśli brak bezpośredniej linii, budujemy trasę z przesiadką na Plac Słowiański / Dworzec PKP
      const leg1Line = LINES_DATA[0]; // Tramwaj 1
      const leg2Line = LINES_DATA[1]; // Autobus 13
      return {
        isTransfer: true,
        legs: [
          {
            lineNumber: leg1Line.number,
            operator: leg1Line.operator,
            type: leg1Line.type,
            direction: leg1Line.dirB,
            fromStop: fromName,
            toStop: 'Plac Słowiański',
            stopsCount: 2,
            rideMin: 6,
            vehicleId: 'V-101',
            fleetNumber: '#402'
          },
          {
            lineNumber: leg2Line.number,
            operator: leg2Line.operator,
            type: leg2Line.type,
            direction: leg2Line.dirB,
            fromStop: 'Plac Słowiański',
            toStop: toName,
            stopsCount: 2,
            rideMin: 7,
            vehicleId: 'V-102',
            fleetNumber: '#218'
          }
        ],
        walkMin: 3,
        totalMin: 18
      };
    }

    function renderQuickRoutes() {
      const grid = document.getElementById('quick-routes-grid');
      grid.innerHTML = state.quickRoutes.map(qr => {
        const calc = calculateStaticRoute(qr.from, qr.to);
        const firstLeg = calc.legs[0];
        const accentStyle = qr.isShared ? 'color: #ec4899;' : 'color: var(--accent);';
        return `
          <div onclick="openQuickRouteDetail('${qr.id}')" class="tactile-btn p-2.5 text-left cursor-pointer relative group">
            <div class="flex items-center justify-between gap-1">
              <span class="text-[9.5px] font-extrabold uppercase truncate ${qr.isShared ? 'text-pink-500' : 'opacity-65'}">${qr.tag || 'TRASA'}</span>
              <span class="text-[9.5px] font-extrabold mono px-1.5 rounded border" style="border-color: var(--border-main); background: var(--bg-elevated);">${firstLeg.lineNumber}</span>
            </div>
            <div class="text-xs font-extrabold truncate mt-0.5">→ ${qr.name}</div>
            <div class="text-[11px] font-extrabold mono mt-1" style="${accentStyle}">Wyjdź za ${calc.walkMin}m</div>
          </div>
        `;
      }).join('');
    }

    function openQuickRouteDetail(qrId) {
      const qr = state.quickRoutes.find(item => item.id === qrId);
      if (!qr) return;
      const calc = calculateStaticRoute(qr.from, qr.to);
      const primaryLeg = calc.legs[0];

      const legsHtml = calc.legs.map((leg, i) => `
        <div class="p-3 border-2 space-y-1.5" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              ${getVehicleBadgeHtml(leg.operator, leg.lineNumber)}
              <div>
                <div class="text-[10px] font-extrabold uppercase opacity-70">${leg.type} • Kierunek</div>
                <div class="text-xs font-extrabold">→ ${leg.direction}</div>
              </div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold mono border" style="background: var(--accent-soft); color: var(--accent); border-color: var(--border-main);">${leg.fleetNumber}</span>
          </div>
          <div class="text-xs pt-1 flex items-center justify-between opacity-90">
            <span><b>${leg.fromStop}</b> → <b>${leg.toStop}</b></span>
            <span class="mono font-extrabold">${leg.rideMin} min</span>
          </div>
        </div>
      `).join(calc.isTransfer ? `<div class="text-center text-[10px] font-extrabold uppercase opacity-70 py-0.5">↓ Przesiadka (ok. 2 min) ↓</div>` : '');

      openGenericModal(`
        <div class="flex items-center justify-between">
          <div>
            <div class="text-[10px] font-extrabold uppercase" style="color: var(--accent);">Obliczona szybka trasa</div>
            <h3 class="text-base font-extrabold">${qr.name}</h3>
          </div>
          <button onclick="closeGenericModal()" class="tactile-btn w-8 h-8 rounded-full flex items-center justify-center">✕</button>
        </div>

        <div class="p-2.5 border-2 flex items-center justify-between text-xs" style="border-color: var(--border-main); background: var(--accent-soft); border-radius: var(--radius-lg);">
          <span>Wyjdź za <b>${calc.walkMin} min</b></span>
          <span class="mono font-extrabold" style="color: var(--accent);">Łącznie: ~${calc.totalMin} min</span>
        </div>

        <div class="space-y-1.5">
          ${legsHtml}
        </div>

        <div class="grid grid-cols-2 gap-2">
          <button onclick="closeGenericModal(); openVehicleModalById('${primaryLeg.vehicleId}')" class="tactile-btn py-2.5 px-3 text-xs font-extrabold" style="background: var(--accent); color: var(--accent-fg);">
            Karta pojazdu
          </button>
          <button onclick="closeGenericModal(); setWakeAlarm('${primaryLeg.vehicleId}', '${qr.to}')" class="tactile-btn py-2.5 px-3 text-xs font-extrabold">
            Budzik wysiadki
          </button>
        </div>

        <button onclick="deleteQuickRoute('${qr.id}')" class="w-full py-1.5 text-[11px] font-bold opacity-60 hover:opacity-100 text-red-400">
          Usuń tę szybką trasę
        </button>
      `);
    }

    function openAddQuickRouteModal() {
      const stopOptions = ALL_KNOWN_STOPS.map(s => `<option value="${s}">${s}</option>`).join('');

      openGenericModal(`
        <div class="flex items-center justify-between">
          <div>
            <div class="text-[10px] font-extrabold uppercase" style="color: var(--accent);">Nowy skrót</div>
            <h3 class="text-base font-extrabold">Dodaj szybką trasę</h3>
          </div>
          <button onclick="closeGenericModal()" class="tactile-btn w-8 h-8 rounded-full flex items-center justify-center">✕</button>
        </div>

        <div class="space-y-3 text-xs">
          <div>
            <label class="block font-bold mb-1">Nazwa skrótu (np. Uczelnia, Siłownia, Praca)</label>
            <input id="qr-inp-name" type="text" placeholder="np. Galeria Zielone Tarasy" class="w-full p-2.5 border-2 bg-transparent font-bold" style="border-color: var(--border-main); border-radius: 12px;" />
          </div>

          <div>
            <label class="block font-bold mb-1">Lokalizacja startowa</label>
            <input id="qr-inp-from" list="elblag-stops-list" value="Ogólna (Pętla)" placeholder="Wybierz lub wpisz przystanek..." class="w-full p-2.5 border-2 bg-transparent font-bold" style="border-color: var(--border-main); border-radius: 12px;" />
          </div>

          <div>
            <label class="block font-bold mb-1">Lokalizacja końcowa</label>
            <input id="qr-inp-to" list="elblag-stops-list" placeholder="Dokąd jedziesz? (np. Plac Słowiański)" class="w-full p-2.5 border-2 bg-transparent font-bold" style="border-color: var(--border-main); border-radius: 12px;" />
          </div>

          <datalist id="elblag-stops-list">
            ${stopOptions}
          </datalist>

          <div id="qr-preview-box" class="p-3 border-2 space-y-1" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
            <div class="text-[10px] font-extrabold uppercase opacity-70">Podgląd połączenia</div>
            <div id="qr-preview-text" class="text-xs font-extrabold">Wpisz przystanek końcowy, aby obliczyć trasę...</div>
          </div>

          <button onclick="saveNewQuickRoute()" class="tactile-btn w-full py-2.5 font-extrabold" style="background: var(--accent); color: var(--accent-fg);">
            Zapisz szybką trasę
          </button>
        </div>
      `);

      const inpFrom = document.getElementById('qr-inp-from');
      const inpTo = document.getElementById('qr-inp-to');
      const updatePreview = () => {
        const f = inpFrom.value.trim();
        const t = inpTo.value.trim();
        const previewEl = document.getElementById('qr-preview-text');
        if (!f || !t) {
          previewEl.textContent = 'Wpisz przystanek startowy i końcowy...';
          return;
        }
        const calc = calculateStaticRoute(f, t);
        if (!calc.isTransfer) {
          const l = calc.legs[0];
          previewEl.innerHTML = `Bezpośrednio: <span style="color:var(--accent)">${l.type} ${l.lineNumber}</span> (→ ${l.direction}) • ok. ${calc.totalMin} min`;
        } else {
          previewEl.innerHTML = `Z przesiadką: <span style="color:var(--accent)">${calc.legs[0].lineNumber} → ${calc.legs[1].lineNumber}</span> (Plac Słowiański) • ok. ${calc.totalMin} min`;
        }
      };

      inpFrom.addEventListener('input', updatePreview);
      inpTo.addEventListener('input', updatePreview);
    }

    function saveNewQuickRoute() {
      const fromVal = document.getElementById('qr-inp-from').value.trim() || 'Ogólna (Pętla)';
      const toVal = document.getElementById('qr-inp-to').value.trim();
      if (!toVal) {
        document.getElementById('qr-inp-to').focus();
        return;
      }
      const nameVal = document.getElementById('qr-inp-name').value.trim() || toVal.split('/')[0].trim();

      state.quickRoutes.push({
        id: 'qr-' + Date.now(),
        name: nameVal,
        tag: 'WŁASNA',
        from: fromVal,
        to: toVal,
        isShared: false
      });

      savePersistedState();
      renderQuickRoutes();
      closeGenericModal();
    }

    function deleteQuickRoute(qrId) {
      state.quickRoutes = state.quickRoutes.filter(item => item.id !== qrId);
      if (state.quickRoutes.length === 0) {
        state.quickRoutes = [...DEFAULT_QUICK_ROUTES];
      }
      savePersistedState();
      renderQuickRoutes();
      closeGenericModal();
    }

    // ==========================================
    // GEOLOCATION MATCHING: PARTNER <-> NEAREST VEHICLE
    // ==========================================
    function getDistanceMeters(lat1, lon1, lat2, lon2) {
      const R = 6371000;
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLon = (lon2 - lon1) * Math.PI / 180;
      const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }

    function findPartnerNearestVehicle() {
      if (state.boardingVehicleId) {
        const v = VEHICLES_LIVE.find(item => item.id === state.boardingVehicleId);
        if (v) return { vehicle: v, distanceM: 0, checkedIn: true };
      }
      let closest = null;
      let minDist = Infinity;
      VEHICLES_LIVE.forEach(v => {
        if (v.kind === 'train' && !(v.hasPos && pkpIsActive(v))) return;
        const d = getDistanceMeters(PARTNER_LOCATION.lat, PARTNER_LOCATION.lng, v.lat, v.lng);
        if (d < minDist) {
          minDist = d;
          closest = v;
        }
      });
      return minDist <= 150 ? { vehicle: closest, distanceM: Math.round(minDist), checkedIn: false } : null;
    }

    function updatePartnerRadarUI() {
      const partnerName = getPartnerName();
      const match = findPartnerNearestVehicle();

      document.getElementById('partner-label-name').textContent = partnerName;

      if (match) {
        const v = match.vehicle;
        const typeLabel = v.operator === 'PKP' ? 'Pociąg' : (v.line === '1' ? 'Tramwaj' : 'Autobus');
        document.getElementById('partner-badge-line').textContent = `${typeLabel} ${v.line} (${v.fleetNumber})`;
        document.getElementById('partner-vehicle-desc').textContent = `→ ${v.destination} • Następny: ${v.nextStop}`;
        document.getElementById('map-partner-pill').textContent = `${partnerName} • ${typeLabel} ${v.line}`;
      } else {
        document.getElementById('partner-badge-line').textContent = 'Pieszo / na przystanku';
        document.getElementById('partner-vehicle-desc').textContent = 'Brak pojazdu w bezpośrednim pobliżu GPS';
        document.getElementById('map-partner-pill').textContent = `${partnerName} (Pieszo)`;
      }
    }

    function openPartnerVehicleDetails() {
      const match = findPartnerNearestVehicle();
      if (match) {
        openVehicleModal(match.vehicle, true);
      } else {
        focusPartnerOnMap();
      }
    }

    // ==========================================
    // INIT ICONS & SPLASH
    // ==========================================
    function injectStaticIcons() {
      document.getElementById('splash-svg').innerHTML = `<div class="scale-150">${SVG.tram}</div>`;
      document.getElementById('btn-icon-dex').innerHTML = SVG.trophy;
      document.getElementById('btn-icon-wallet').innerHTML = SVG.ticket;
      document.getElementById('btn-icon-settings').innerHTML = SVG.settings;
      document.getElementById('search-bar-icon').innerHTML = SVG.search;
      document.getElementById('alert-strip-icon').innerHTML = SVG.alert;
      document.getElementById('tile-icon-lines').innerHTML = SVG.route;
      document.getElementById('tile-icon-stops').innerHTML = SVG.stop;
      document.getElementById('tile-icon-planner').innerHTML = SVG.compass;
      document.getElementById('tile-icon-map').innerHTML = SVG.map;
      document.getElementById('partner-widget-icon').innerHTML = SVG.heart;
      document.getElementById('railfan-alert-icon').innerHTML = SVG.rail;

      document.querySelectorAll('.pusheen-decor').forEach(el => {
        el.innerHTML = SVG.pusheenButtonDecor;
      });
    }

    function hideSplash() {
      const splash = document.getElementById('splash-screen');
      splash.style.opacity = '0';
      setTimeout(() => splash.classList.add('hidden'), 400);
    }
    setTimeout(hideSplash, 1400);

    // ==========================================
    // THEME & OPERATOR SWITCHING
    // ==========================================
    function toggleTheme() {
      state.theme = state.theme === 'railfan' ? 'pusheen' : 'railfan';
      document.documentElement.setAttribute('data-theme', state.theme);
      savePersistedState();
      updateThemeUI();
      renderHomeFavorites();
      if (state.mapInitialized) renderMapMarkers();
    }

    function getUserName() {
      return state.theme === 'pusheen' ? state.userNamePusheen : state.userNameRailfan;
    }
    function getPartnerName() {
      return state.theme === 'pusheen' ? state.userNameRailfan : state.userNamePusheen;
    }

    function updateThemeUI() {
      document.documentElement.setAttribute('data-theme', state.theme);
      const isPusheen = state.theme === 'pusheen';

      document.getElementById('btn-theme-switch').innerHTML = isPusheen
        ? `${SVG.train}<span>Dispatch</span>`
        : `<span>Pusheen</span>`;

      document.getElementById('greeting-title').textContent = `Gdzie dziś jedziemy, ${getUserName()}?`;
      document.getElementById('status-badge-text').textContent = isPusheen
        ? 'PUSHEEN COZY EDITION • ELBLĄG'
        : 'DISPATCH CONSOLE • ELBLĄG';

      document.querySelectorAll('.pusheen-decor').forEach(el => {
        el.classList.toggle('hidden', !isPusheen);
      });

      const pusheenSlot = document.getElementById('pusheen-avatar-slot');
      if (isPusheen) {
        pusheenSlot.classList.remove('hidden');
        pusheenSlot.innerHTML = state.customPusheenUrl
          ? `<img src="${state.customPusheenUrl}" alt="Pusheen" class="w-full h-full object-cover rounded-2xl" />`
          : SVG.pusheenAvatar;
      } else {
        pusheenSlot.classList.add('hidden');
      }

      updateOperatorPills();
      updatePartnerRadarUI();
      renderQuickRoutes();
    }

    function setOperator(op) {
      state.operator = op;
      savePersistedState();
      updateOperatorPills();
      renderHomeFavorites();
      if (state.mapInitialized) renderMapMarkers();
    }

    function updateOperatorPills() {
      document.querySelectorAll('.op-btn').forEach(btn => {
        const active = btn.getAttribute('data-op') === state.operator;
        btn.style.background = active ? 'var(--accent)' : 'transparent';
        btn.style.color = active ? 'var(--accent-fg)' : 'var(--text-main)';
      });
    }

    // ==========================================
    // COMPACT DEPARTURE CARD COMPONENT
    // ==========================================
    function getVehicleBadgeHtml(operator, line) {
      if (state.theme === 'pusheen') {
        const bg = operator === 'ZKM' ? '#f15b4c' : operator === 'PKP' ? '#44b383' : '#f59e0b';
        return `
          <div class="pl-1.5 pr-3 py-1 rounded-full flex items-center gap-1.5 text-white font-extrabold text-sm shrink-0 border-2 border-[#3d281e]" style="background:${bg}; box-shadow: 0 2px 0 #3d281e;">
            ${SVG.pusheenMiniSticker}
            <span>${line}</span>
          </div>
        `;
      }
      const iconSvg = operator === 'PKP' ? SVG.train : (line === '1' ? SVG.tram : SVG.bus);
      const bg = operator === 'ZKM' ? '#ef4444' : operator === 'PKP' ? '#10b981' : '#f59e0b';
      return `
        <div class="px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 text-white font-extrabold text-sm mono shrink-0 border border-black" style="background:${bg}; box-shadow: 0 2px 0 #090a0c;">
          ${iconSvg}
          <span>${line}</span>
        </div>
      `;
    }

    function renderCompactDepartureCard({
      lineNumber, operator, destination, fleetNumber,
      etaMin, delayMin, isGhost, schedTime, actualTime,
      hasAc, hasLowFloor, vehicleId, extra = '', cancelled = false
    }) {
      let pillText = 'Planowo';
      let pillBg = '#44b383';
      let pillColor = state.theme === 'pusheen' ? '#3d281e' : '#090a0c';
      let newTimeColor = '#10b981';

      if (isGhost) {
        pillText = '~Rozkład';
        pillBg = '#f59e0b';
      } else if (delayMin > 0) {
        pillText = `+${delayMin} min`;
        pillBg = '#f15b4c';
        pillColor = '#ffffff';
        newTimeColor = '#f15b4c';
      } else if (delayMin < 0) {
        pillText = `${delayMin} min`;
        pillBg = '#38bdf8';
        newTimeColor = '#38bdf8';
      }

      if (cancelled) {
        pillText = 'Odwołany';
        pillBg = '#ef4444';
        pillColor = '#ffffff';
        newTimeColor = '#ef4444';
      }

      const hasTimeShift = !isGhost && !cancelled && delayMin !== 0;
      const clockHtml = hasTimeShift
        ? `<div class="flex items-center justify-end gap-1.5 text-[11px] mono leading-none mt-1">
             <span class="line-through opacity-50">${schedTime}</span>
             <span class="font-extrabold" style="color:${newTimeColor}">${actualTime}</span>
           </div>`
        : `<div class="text-[11px] mono opacity-70 leading-none mt-1">${schedTime}</div>`;

      return `
        <div onclick="closeDrawer(); openVehicleModalById('${vehicleId}')" class="p-3 border-2 flex items-center justify-between gap-2 cursor-pointer transition hover:translate-x-0.5" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
          <div class="flex items-center gap-2.5 min-w-0">
            ${getVehicleBadgeHtml(operator, lineNumber)}
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 opacity-75">
                <span class="text-[10px] font-bold px-1.5 py-0.2 rounded border mono" style="border-color: var(--border-main);">${fleetNumber}</span>
                ${hasAc ? SVG.snowflake : ''}
                ${hasLowFloor ? SVG.wheelchair : ''}
              </div>
              <div class="text-sm font-extrabold truncate mt-0.5">→ ${destination}</div>
              ${extra ? `<div class="text-[10px] font-bold opacity-65 truncate">${extra}</div>` : ''}
            </div>
          </div>

          <div class="flex flex-col items-end shrink-0 text-right">
            <div class="text-xs font-extrabold mono leading-none mb-1">za ${etaMin} min</div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold mono leading-tight border" style="background:${pillBg}; color:${pillColor}; border-color: var(--border-main);">
              ${pillText}
            </span>
            ${clockHtml}
          </div>
        </div>
      `;
    }

    function renderHomeFavorites() {
      const container = document.getElementById('home-fav-departures');
      if (state.operator === 'PKP' && PKP.loaded && PKP.stations.length) {
        const st = pkpNearby().elb[0];
        const rows = st ? pkpRows(st.id, { limit: 2 }) : [];
        if (rows.length) {
          container.innerHTML = rows.map(pkpRowCard).join('');
          return;
        }
      }
      const items = VEHICLES_LIVE
        .filter(v => v.kind !== 'train' && (state.operator === 'ALL' || v.operator === state.operator))
        .slice(0, 2);

      container.innerHTML = items.map(v => renderCompactDepartureCard({
        lineNumber: v.line,
        operator: v.operator,
        destination: v.destination,
        fleetNumber: v.fleetNumber,
        etaMin: v.etaMinutes,
        delayMin: v.delayMin,
        isGhost: v.isGhost,
        schedTime: v.schedTime,
        actualTime: v.actualTime,
        hasAc: v.hasAc,
        hasLowFloor: v.hasLowFloor,
        vehicleId: v.id
      })).join('');
    }

    // ==========================================
    // MAPLIBRE GL JS INITIALIZATION
    // ==========================================
    let map;
    let mapMarkers = [];

    function initMapOnce() {
      if (state.mapInitialized) return;
      map = new maplibregl.Map({
        container: 'map',
        style: MAP_STYLE_URL,
        center: [19.4065, 54.1575],
        zoom: 13.8
      });

      map.on('load', () => {
        map.addSource('old-railway', {
          type: 'geojson',
          data: {
            type: 'Feature',
            geometry: {
              type: 'LineString',
              coordinates: [
                [19.4175, 54.1489],
                [19.4010, 54.1560],
                [19.3935, 54.1650],
                [19.3890, 54.1745]
              ]
            }
          }
        });
        map.addLayer({
          id: 'old-railway-layer',
          type: 'line',
          source: 'old-railway',
          paint: {
            'line-color': '#f59e0b',
            'line-width': 3.5,
            'line-dasharray': [2, 2]
          }
        });
        pkpInitMapLayers();
      });

      state.mapInitialized = true;
      renderMapMarkers();
    }

    function openMapOverlay() {
      document.getElementById('map-overlay').classList.remove('hidden');
      initMapOnce();
      setTimeout(() => {
        map.resize();
        renderMapMarkers();
      }, 60);
    }

    function closeMapOverlay() {
      document.getElementById('map-overlay').classList.add('hidden');
    }

    function focusPartnerOnMap() {
      openMapOverlay();
      setTimeout(() => {
        map.flyTo({ center: [PARTNER_LOCATION.lng, PARTNER_LOCATION.lat], zoom: 15.8 });
      }, 120);
    }

    const vehicleMarkers = new Map();
    let partnerMarkerRef = null;

    function renderMapMarkers() {
      if (!state.mapInitialized) return;
      mapMarkers.forEach(m => m.remove());
      mapMarkers = [];
      vehicleMarkers.clear();
      partnerMarkerRef = null;

      const isPusheen = state.theme === 'pusheen';
      const filtered = VEHICLES_LIVE
        .filter(v => state.operator === 'ALL' || v.operator === state.operator)
        .filter(v => v.kind !== 'train' || (v.hasPos && pkpIsActive(v))).filter(v => !v.zkm || typeof ZKMX === 'undefined' || !ZKMX.filterLine || v.line === ZKMX.filterLine);

      filtered.forEach(v => {
        let delayShort = '0m';
        let delayBg = '#44b383';
        let delayFg = isPusheen ? '#3d281e' : '#090a0c';

        if (v.isGhost) {
          delayShort = '~PKS';
          delayBg = '#f59e0b';
        } else if (v.delayMin > 0) {
          delayShort = `+${v.delayMin}m`;
          delayBg = '#f15b4c';
          delayFg = '#ffffff';
        } else if (v.delayMin < 0) {
          delayShort = `${v.delayMin}m`;
          delayBg = '#38bdf8';
        }

        const el = document.createElement('div');
        el.className = 'map-marker-wrap';

        const pin = document.createElement('div');
        if (isPusheen) {
          const pillBg = v.operator === 'ZKM' ? '#f15b4c' : v.operator === 'PKP' ? '#44b383' : '#f59e0b';
          pin.className = 'pusheen-map-sticker';
          pin.style.background = pillBg;
          pin.innerHTML = `
            ${SVG.pusheenMiniSticker}
            <span>${v.line}</span>
            <span class="pusheen-sticker-delay" style="background:${delayBg}; color:${delayFg};">${delayShort}</span>
          `;
        } else {
          const pinBg = v.operator === 'ZKM' ? '#dc2626' : v.operator === 'PKP' ? '#059669' : '#d97706';
          const iconSvg = v.operator === 'PKP' ? SVG.train : ((v.vkind ? v.vkind === 'tram' : v.line === '1') ? SVG.tram : SVG.bus);
          pin.className = 'railfan-map-pin';
          pin.style.background = pinBg;
          pin.innerHTML = `
            ${iconSvg}
            <span>${v.line}</span>
            <span class="railfan-pin-delay" style="background:${delayBg}; color:${delayFg};">${delayShort}</span>
          `;
        }
        el.appendChild(pin);

        el.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (v.kind === 'train') pkpHighlightRoute(v);
          openVehicleModal(v);
        });
        const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
          .setLngLat([v.lng, v.lat])
          .addTo(map);
        mapMarkers.push(marker);
        vehicleMarkers.set(v.id, marker);
      });

      const match = findPartnerNearestVehicle();
      const detectedBadge = match ? match.vehicle.line : 'GPS';

      const partnerEl = document.createElement('div');
      partnerEl.className = 'map-marker-wrap';
      const partnerPin = document.createElement('div');
      partnerPin.className = isPusheen ? 'pusheen-map-sticker' : 'railfan-map-pin';
      partnerPin.style.background = '#ec4899';
      partnerPin.innerHTML = `
        ${SVG.heart}
        <span>${getPartnerName()}</span>
        <span class="${isPusheen ? 'pusheen-sticker-delay' : 'railfan-pin-delay'}" style="background:#fff; color:#ec4899;">${detectedBadge}</span>
      `;
      partnerEl.appendChild(partnerPin);
      partnerEl.addEventListener('click', (e) => {
        e.stopPropagation();
        openPartnerVehicleDetails();
      });

      partnerMarkerRef = new maplibregl.Marker({ element: partnerEl, anchor: 'bottom' })
        .setLngLat([PARTNER_LOCATION.lng, PARTNER_LOCATION.lat])
        .addTo(map);
      mapMarkers.push(partnerMarkerRef);
    }

    setInterval(() => {
      VEHICLES_LIVE.forEach((v, idx) => {
        if (v.kind !== 'train' && !v.zkm) {
          v.lat += (idx % 2 === 0 ? 0.0001 : -0.0001);
          v.lng += (idx % 2 === 0 ? -0.00008 : 0.00011);
          const m = vehicleMarkers.get(v.id);
          if (m) m.setLngLat([v.lng, v.lat]);
        }

        const trackedId = state.boardingVehicleId || 'V-101';
        if (v.id === trackedId) {
          PARTNER_LOCATION.lat = v.lat + 0.0001;
          PARTNER_LOCATION.lng = v.lng + 0.00015;
          if (partnerMarkerRef) {
            partnerMarkerRef.setLngLat([PARTNER_LOCATION.lng, PARTNER_LOCATION.lat]);
          }
        }
      });

      if (state.wakeAlarm && state.wakeAlarm.distanceM > 350) {
        state.wakeAlarm.distanceM = Math.max(350, state.wakeAlarm.distanceM - 45);
        updateWakeAlarmBanner();
      }
      updatePartnerRadarUI();
    }, 3500);

    // ==========================================
    // DRAWER FLOWS
    // ==========================================
    function openDrawer(title, renderFn) {
      state.drawerHistory = [{ title, renderFn }];
      renderCurrentDrawer();
      document.getElementById('drawer-backdrop').classList.remove('hidden');
      document.getElementById('drawer-panel').classList.remove('translate-y-full');
    }

    function pushDrawer(title, renderFn) {
      state.drawerHistory.push({ title, renderFn });
      renderCurrentDrawer();
    }

    function drawerGoBack() {
      if (state.drawerHistory.length > 1) {
        state.drawerHistory.pop();
        renderCurrentDrawer();
      }
    }

    function renderCurrentDrawer() {
      const current = state.drawerHistory[state.drawerHistory.length - 1];
      document.getElementById('drawer-title').textContent = current.title;
      document.getElementById('drawer-back-btn').classList.toggle('hidden', state.drawerHistory.length <= 1);
      document.getElementById('drawer-content').innerHTML = current.renderFn();
    }

    function closeDrawer() {
      document.getElementById('drawer-panel').classList.add('translate-y-full');
      setTimeout(() => document.getElementById('drawer-backdrop').classList.add('hidden'), 250);
    }

    const OPERATOR_SECTIONS = [
      { code: 'ZKM', title: 'ZKM Elbląg (Komunikacja Miejska)' },
      { code: 'PKP', title: 'PKP / Polregio (Kolej)' },
      { code: 'PKS', title: 'PKS Elbląg (Regionalne)' }
    ];

    function renderLineButtonCard(line) {
      return `
        <button onclick="selectLine('${line.id}', false)" class="w-full p-3.5 border-2 flex items-center justify-between text-left" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
          <div class="flex items-center gap-3">
            ${getVehicleBadgeHtml(line.operator, line.number)}
            <div>
              <div class="text-[11px] font-bold opacity-70">${line.operator} • ${line.type}</div>
              <div class="text-sm font-extrabold">${line.dirA} ⇄ ${line.dirB}</div>
            </div>
          </div>
          <span class="text-xs font-extrabold" style="color:var(--accent)">Trasa →</span>
        </button>
      `;
    }

    function openLinesDrawer() {
      openDrawer('Wybierz linię', () => {
        const sortLines = (arr) => [...arr].sort((a, b) => a.number.localeCompare(b.number, 'pl', { numeric: true }));

        if (state.operator !== 'ALL') {
          const list = sortLines(LINES_DATA.filter(l => l.operator === state.operator));
          if (state.operator === 'PKP' && list.some(l => l.pkp)) return pkpRelationsPanel();
          return `<div class="space-y-2.5">${list.map(renderLineButtonCard).join('')}</div>`;
        }

        return `
          <div class="space-y-4">
            ${OPERATOR_SECTIONS.map(sec => {
              const items = sortLines(LINES_DATA.filter(l => l.operator === sec.code));
              if (!items.length) return '';
              if (sec.code === 'PKP' && items.some(l => l.pkp)) return pkpRelationsPanel(true);
              return `
                <div class="space-y-2">
                  <div class="flex items-center justify-between px-1">
                    <span class="text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--accent);">${sec.title}</span>
                    <span class="text-[10px] font-bold opacity-60 mono">${items.length}</span>
                  </div>
                  <div class="space-y-2">
                    ${items.map(renderLineButtonCard).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      });
    }

    function selectLine(lineId, reversed = false) {
      const line = LINES_DATA.find(l => l.id === lineId);
      const stopsOrdered = reversed ? [...line.stops].reverse() : line.stops;
      const currentDest = reversed ? line.dirA : line.dirB;

      pushDrawer(`Linia ${line.number} • Przystanki`, () => `
        <div class="p-3 border-2 flex items-center justify-between gap-2" style="background: var(--accent-soft); border-color: var(--border-main); border-radius: var(--radius-lg);">
          <div>
            <div class="text-[10px] font-extrabold uppercase opacity-75">Kierunek jazdy</div>
            <div class="text-sm font-extrabold">→ ${currentDest}</div>
          </div>
          <button onclick="replaceLineDirection('${line.id}', ${!reversed})" class="tactile-btn px-3 py-1.5 text-xs font-extrabold" style="background: var(--accent); color: var(--accent-fg);">
            ⇄ Zmień kierunek
          </button>
        </div>

        <div class="relative pl-5 space-y-2 pt-1">
          <div class="absolute left-2 top-3 bottom-3 w-1 rounded-full" style="background: ${line.color};"></div>
          ${stopsOrdered.map((stop, idx) => `
            <button onclick="selectLineStopDepartures('${line.id}', '${stop.name}', '${currentDest}')" class="w-full p-3 border-2 flex items-center justify-between text-left" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
              <div class="flex items-center gap-2.5">
                <span class="w-3 h-3 rounded-full -ml-[22px] border-2" style="background:${line.color}; border-color: var(--border-main);"></span>
                <div>
                  <div class="text-sm font-bold">${stop.name}</div>
                  <div class="text-[11px] opacity-65">${pkpStopSub(line, stop, idx, reversed)}</div>
                </div>
              </div>
              <span class="text-xs font-extrabold" style="color:var(--accent)">Odjazdy →</span>
            </button>
          `).join('')}
        </div>
        ${line.pkp ? pkpRelationTrainsHtml(line, reversed) : ''}
      `);
    }

    function replaceLineDirection(lineId, reversed) {
      state.drawerHistory.pop();
      selectLine(lineId, reversed);
    }

    function selectLineStopDepartures(lineId, stopName, destination) {
      const line = LINES_DATA.find(l => l.id === lineId);
      if (line.pkp) return openPkpLineStopBoard(line, stopName, destination);
      const liveVehicle = VEHICLES_LIVE.find(v => v.line === line.number) || VEHICLES_LIVE[0];

      const departures = [
        { etaMin: 4, schedTime: '16:58', actualTime: '17:01', delayMin: 3, isGhost: liveVehicle.isGhost, fleet: liveVehicle.fleetNumber },
        { etaMin: 19, schedTime: '17:13', actualTime: '17:13', delayMin: 0, isGhost: liveVehicle.isGhost, fleet: '#405' },
        { etaMin: 33, schedTime: '17:28', actualTime: '17:27', delayMin: -1, isGhost: false, fleet: '#401' },
        { etaMin: 49, schedTime: '17:43', actualTime: '17:43', delayMin: 0, isGhost: false, fleet: '#408' }
      ];

      pushDrawer(`${stopName}`, () => `
        <div class="flex items-center justify-between gap-2 pb-1">
          <div class="flex gap-1.5">
            <span class="px-3 py-1 rounded-full text-xs font-extrabold border-2" style="background: var(--accent); color: var(--accent-fg); border-color: var(--border-main);">Na żywo</span>
            <button onclick="openTimetableGrid('${stopName}')" class="px-3 py-1 rounded-full text-xs font-extrabold border-2" style="border-color: var(--border-main);">Rozkład tabliczkowy</button>
          </div>
          <button onclick="openCourseTimeline('${liveVehicle.id}')" class="text-xs font-extrabold underline" style="color:var(--accent)">
            Trasa kursu ↗
          </button>
        </div>

        <div class="space-y-2">
          ${departures.map(d => renderCompactDepartureCard({
            lineNumber: line.number,
            operator: line.operator,
            destination,
            fleetNumber: d.fleet,
            etaMin: d.etaMin,
            delayMin: d.delayMin,
            isGhost: d.isGhost,
            schedTime: d.schedTime,
            actualTime: d.actualTime,
            hasAc: liveVehicle.hasAc,
            hasLowFloor: liveVehicle.hasLowFloor,
            vehicleId: liveVehicle.id
          })).join('')}
        </div>
      `);
    }

    function openCourseTimeline(vehicleId) {
      const v = VEHICLES_LIVE.find(item => item.id === vehicleId) || VEHICLES_LIVE[0];
      const renderTimeline = () => { const tl = v.kind === 'train' ? pkpBuildTimeline(v) : v.timeline; return `
        <div class="p-3 border-2 flex items-center justify-between" style="background: var(--accent-soft); border-color: var(--border-main); border-radius: var(--radius-lg);">
          <div>
            <div class="text-[10px] font-extrabold uppercase opacity-75">Kierunek docelowy</div>
            <div class="text-sm font-extrabold">→ ${v.destination}</div>
          </div>
          <button onclick="closeDrawer(); openVehicleModalById('${v.id}')" class="tactile-btn px-3 py-1.5 text-xs font-extrabold" style="background: var(--accent); color: var(--accent-fg);">
            Karta taboru
          </button>
        </div>

        <div class="relative pl-6 space-y-2.5 pt-2">
          <div class="absolute left-2.5 top-3 bottom-3 w-1 rounded-full" style="background: var(--accent);"></div>
          ${tl.map(stop => `
            <div class="flex items-center justify-between py-1 ${stop.passed ? 'opacity-45' : ''}">
              <div class="flex items-center gap-3">
                <span class="w-3.5 h-3.5 rounded-full -ml-[20px] border-2 ${stop.current ? 'scale-125' : ''}" style="background: ${stop.passed ? 'var(--bg-surface)' : 'var(--accent)'}; border-color: var(--border-main);"></span>
                <span class="text-xs ${stop.current ? 'font-extrabold' : 'font-semibold'}">${stop.name}</span>
              </div>
              <div class="flex items-center gap-2">
                ${!stop.passed ? `<button onclick="setWakeAlarm('${v.id}', '${stop.name}'); closeDrawer();" class="text-[10px] font-extrabold px-2 py-0.5 rounded-full border" style="border-color: var(--border-main); background: var(--bg-elevated);">Budzik</button>` : ''}
                <span class="text-xs mono font-extrabold ${stop.current ? 'px-2 py-0.5 rounded-full border' : ''}" style="${stop.current ? 'background: var(--accent-soft); color: var(--accent); border-color: var(--border-main);' : ''}">
                  ${stop.time}
                </span>
              </div>
            </div>
          `).join('')}
        </div>
      `; };

      const isHidden = document.getElementById('drawer-backdrop').classList.contains('hidden');
      if (isHidden) {
        openDrawer(`Trasa kursu • ${v.line} (${v.fleetNumber})`, renderTimeline);
      } else {
        pushDrawer(`Trasa kursu • ${v.line} (${v.fleetNumber})`, renderTimeline);
      }
    }

    function openTimetableGrid(stopName) {
      const days = [
        { label: 'Dziś', date: '05.12' },
        { label: 'Niedz.', date: '06.12' },
        { label: 'Pon.', date: '07.12' },
        { label: 'Wt.', date: '08.12' },
        { label: 'Śr.', date: '09.12' }
      ];
      const stopLines = ['1', '13', 'REG 50621', 'PKS 402'];

      pushDrawer(`Rozkład: ${stopName}`, () => `
        <div class="flex gap-1.5 overflow-x-auto pb-1">
          ${days.map((d, i) => `
            <button onclick="setTimetableDay(${i}, '${stopName}')" class="px-3 py-1.5 text-center shrink-0 border-2" style="border-color: var(--border-main); border-radius: 14px; background: ${state.selectedTimetableDay === i ? 'var(--accent)' : 'var(--bg-elevated)'}; color: ${state.selectedTimetableDay === i ? 'var(--accent-fg)' : 'var(--text-main)'};">
              <div class="text-xs font-extrabold">${d.label}</div>
              <div class="text-[10px] opacity-80 mono">${d.date}</div>
            </button>
          `).join('')}
        </div>

        <div class="text-[11px] font-bold opacity-75">Typ dnia: ${state.selectedTimetableDay === 0 ? 'Sobotni' : state.selectedTimetableDay === 1 ? 'Świąteczny' : 'Roboczy'}</div>

        <div class="flex gap-1.5 overflow-x-auto pb-1">
          ${stopLines.map(ln => `
            <button onclick="setTimetableLine('${ln}', '${stopName}')" class="px-3 py-1 text-xs font-extrabold mono shrink-0 border-2" style="border-color: var(--border-main); border-radius: 12px; background: ${state.selectedTimetableLine === ln ? 'var(--accent)' : 'var(--bg-elevated)'}; color: ${state.selectedTimetableLine === ln ? 'var(--accent-fg)' : 'var(--text-main)'};">
              ${ln}
            </button>
          `).join('')}
        </div>

        <div class="border-2 overflow-hidden divide-y-2" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
          ${TIMETABLE_GRID.map(row => `
            <div class="flex items-center px-3 py-2 text-xs mono" style="border-color: var(--border-main);">
              <span class="w-10 font-extrabold opacity-65">${row.hour}</span>
              <div class="flex flex-wrap gap-3 font-bold">
                ${row.mins.map(m => `<span class="px-1.5 py-0.5 rounded">${m}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `);
    }

    function setTimetableDay(idx, stopName) {
      state.selectedTimetableDay = idx;
      state.drawerHistory.pop();
      openTimetableGrid(stopName);
    }

    function setTimetableLine(ln, stopName) {
      state.selectedTimetableLine = ln;
      state.drawerHistory.pop();
      openTimetableGrid(stopName);
    }

    // Baza bazowa wyłącznie dla PKP/PKS; przystanki ZKM ładowane są w całości LIVE z serwera Python
    const BASE_REGIONAL_STOPS = [
      { name: 'Bogaczewo', operators: ['PKP'], dist: '11,2 km', poles: [] },
      { name: 'Dworzec PKP / PKS Elbląg', operators: ['PKP', 'PKS'], dist: '350 m', poles: [] },
      { name: 'Gronowo Elbląskie', operators: ['PKP'], dist: '6,8 km', poles: [] },
      { name: 'Malbork', operators: ['PKP'], dist: '29,0 km', poles: [] },
      { name: 'Plac Słowiański (PKS)', operators: ['PKS'], dist: '620 m', poles: [] },
      { name: 'Suchacz Zamek', operators: ['PKS'], dist: '14,5 km', poles: [] },
      { name: 'Tolkmicko Port', operators: ['PKS'], dist: '23,1 km', poles: [] }
    ];

    let STOPS_CATALOG = [...BASE_REGIONAL_STOPS];

    function renderStopButtonCard(s) {
      const safeName = s.name.replace(/'/g, "\\'");
      const hasMultiplePoles = Array.isArray(s.poles) && s.poles.length > 1;
      const badgeRight = hasMultiplePoles
        ? `<span class="text-xs font-extrabold px-2.5 py-1 rounded-full border" style="background: var(--accent-soft); color: var(--accent); border-color: var(--border-main);">${s.poles.length} słupki →</span>`
        : `<span class="text-xs font-extrabold" style="color:var(--accent)">Tablica →</span>`;

      return `
        <button onclick="selectStopFromCatalog('${safeName}')" class="w-full p-3.5 border-2 flex items-center justify-between text-left gap-2" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
          <div class="min-w-0">
            <div class="text-sm font-extrabold truncate">${s.name}</div>
            <div class="text-[11px] font-semibold opacity-65">${s.operators.join(' • ')} • ${s.dist}</div>
          </div>
          <div class="shrink-0">${badgeRight}</div>
        </button>
      `;
    }

    function selectStopFromCatalog(stopName) {
      const entry = STOPS_CATALOG.find(s => s.name === stopName);
      if (entry && entry.pkpId) return openPkpStationBoard(entry.pkpId);
      if (entry && Array.isArray(entry.poles) && entry.poles.length > 1) {
        openStopPolesChoice(entry);
      } else if (entry && Array.isArray(entry.poles) && entry.poles.length === 1) {
        const p = entry.poles[0];
        openStopBoard(`${entry.name} (słupek #${p.code})`, p);
      } else {
        openStopBoard(stopName);
      }
    }

    function openStopPolesChoice(entry) {
      const safeName = entry.name.replace(/'/g, "\\'");
      pushDrawer(`Wybierz słupek • ${entry.name}`, () => `
        <div class="p-3 border-2 text-xs font-semibold opacity-85" style="background: var(--accent-soft); border-color: var(--border-main); border-radius: var(--radius-lg);">
          Przystanek <b>${entry.name}</b> ma <b>${entry.poles.length} stanowiska</b> (różne kierunki lub autobus/tramwaj). Wybierz konkretny słupek:
        </div>

        <div class="space-y-2.5 pt-1">
          ${entry.poles.map((p, idx) => {
            const typeIcon = p.type === 'Tramwaj' ? SVG.tram : SVG.bus;
            const roleLabel = p.alightingOnly ? 'Tylko dla wysiadających' : `Stanowisko ${idx + 1} (${p.type})`;
            return `
              <button onclick="openStopBoard('${safeName} (słupek #${p.code})', { id: ${p.id}, code: '${p.code}', type: '${p.type}', lat: ${p.lat}, lng: ${p.lng} })" class="w-full p-3.5 border-2 flex items-center justify-between text-left gap-3" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center border-2 shrink-0" style="background: var(--bg-surface); border-color: var(--border-main); color: var(--accent);">
                    ${typeIcon}
                  </div>
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                      <span class="text-sm font-extrabold truncate">${entry.name}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold mono border" style="background: var(--accent-soft); color: var(--accent); border-color: var(--border-main);">#${p.code}</span>
                    </div>
                    <div class="text-[11px] font-semibold opacity-70 mt-0.5">${roleLabel} • GPS ${p.lat.toFixed(4)}, ${p.lng.toFixed(4)}</div>
                  </div>
                </div>
                <span class="text-xs font-extrabold shrink-0" style="color: var(--accent);">Tablica →</span>
              </button>
            `;
          }).join('')}
        </div>

        <button onclick="openStopBoard('${safeName} (wszystkie słupki)')" class="w-full py-2.5 text-xs font-extrabold border-2 mt-2" style="border-color: var(--border-main); background: var(--bg-surface); border-radius: var(--radius-lg);">
          Pokaż zbiorczą tablicę dla wszystkich (${entry.poles.length}) słupków
        </button>
      `);
    }

    function buildStopsListHtml(query = '') {
      const q = query.trim().toLowerCase();
      const sortAlpha = (arr) => [...arr].sort((a, b) => a.name.localeCompare(b.name, 'pl'));
      const matchesQuery = (s) => !q || s.name.toLowerCase().includes(q);

      if (state.operator !== 'ALL') {
        const filtered = sortAlpha(STOPS_CATALOG.filter(s => s.operators.includes(state.operator) && matchesQuery(s)));
        if (!filtered.length) {
          return `<div class="p-6 text-center text-xs font-bold opacity-60">Brak przystanków pasujących do „${query}”.</div>`;
        }
        return `<div class="space-y-2">${filtered.map(renderStopButtonCard).join('')}</div>`;
      }

      const sectionsHtml = OPERATOR_SECTIONS.map(sec => {
        const items = sortAlpha(STOPS_CATALOG.filter(s => s.operators.includes(sec.code) && matchesQuery(s)));
        if (!items.length) return '';
        return `
          <div class="space-y-2">
            <div class="flex items-center justify-between px-1">
              <span class="text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--accent);">${sec.title}</span>
              <span class="text-[10px] font-bold opacity-60 mono">${items.length}</span>
            </div>
            <div class="space-y-2">
              ${items.map(renderStopButtonCard).join('')}
            </div>
          </div>
        `;
      }).join('');

      if (!sectionsHtml.trim()) {
        return `<div class="p-6 text-center text-xs font-bold opacity-60">Brak przystanków pasujących do „${query}”.</div>`;
      }
      return `<div class="space-y-4">${sectionsHtml}</div>`;
    }

    function filterStopsDrawer(value) {
      const clearBtn = document.getElementById('stops-search-clear');
      if (clearBtn) clearBtn.classList.toggle('hidden', !value);
      const container = document.getElementById('stops-list-results');
      if (container) container.innerHTML = buildStopsListHtml(value);
    }

    function clearStopsSearch() {
      const inp = document.getElementById('stops-search-input');
      if (inp) {
        inp.value = '';
        filterStopsDrawer('');
        inp.focus();
      }
    }

    function openStopsDrawer() {
      openDrawer('Przystanki i stacje (A–Z)', () => `
        <div class="sticky top-0 z-10 pb-2.5 space-y-1.5" style="background: var(--bg-surface);">
          <div class="flex items-center gap-2 px-3 py-2 border-2" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
            <span style="color: var(--accent);">${SVG.search}</span>
            <input
              id="stops-search-input"
              type="text"
              oninput="filterStopsDrawer(this.value)"
              placeholder="Szukaj przystanku lub stacji..."
              autocomplete="off"
              class="w-full bg-transparent text-xs font-bold outline-none"
            />
            <button id="stops-search-clear" onclick="clearStopsSearch()" class="hidden text-xs font-extrabold opacity-65 hover:opacity-100 px-1">✕</button>
          </div>
          <div class="flex items-center justify-between px-1 text-[10px] font-bold opacity-75">
            <span>${state.liveStopsLoaded ? `LIVE ZKM: załadowano ${STOPS_CATALOG.length} przystanków` : (state.liveStopsError || 'Łączenie z serwerem ZKM...')}</span>
            <button onclick="syncLiveZkmData(true)" class="underline font-extrabold" style="color: var(--accent);">Odśwież</button>
          </div>
        </div>
        <div id="stops-list-results">
          ${buildStopsListHtml('')}
        </div>
      `);
    }

    function focusStopOnMap(lat, lng) {
      openMapOverlay();
      if (lat && lng) {
        setTimeout(() => {
          map.flyTo({ center: [lng, lat], zoom: 16.5 });
        }, 120);
      }
    }

    function openStopBoard(stopName, poleInfo = null) {
      const safeName = stopName.replace(/'/g, "\\'");
      const mapAction = (poleInfo && poleInfo.lat && poleInfo.lng)
        ? `focusStopOnMap(${poleInfo.lat}, ${poleInfo.lng})`
        : `openMapOverlay()`;

      const vehiclesForPole = poleInfo && poleInfo.type
        ? VEHICLES_LIVE.filter(v => {
            if (v.operator !== 'ZKM') return false;
            return poleInfo.type === 'Tramwaj' ? v.line === '1' : v.line !== '1';
          })
        : VEHICLES_LIVE;

      const nonTrain = VEHICLES_LIVE.filter(v => v.kind !== 'train');
      const listToShow = (vehiclesForPole.length > 0 ? vehiclesForPole : nonTrain).filter(v => v.kind !== 'train');
      const pkpHere = (() => {
        const n = stopName.toLowerCase();
        if (n.startsWith('dworzec pkp / pks elbląg')) return PKP.stations.find(s => s.name === 'Elbląg');
        return null;
      })();

      const renderBoard = () => `
        <div class="flex items-center justify-between gap-2 pb-1">
          <div class="flex gap-1.5">
            <span class="px-3 py-1 rounded-full text-xs font-extrabold border-2" style="background: var(--accent); color: var(--accent-fg); border-color: var(--border-main);">Najbliższe</span>
            <button onclick="openTimetableGrid('${safeName}')" class="px-3 py-1 rounded-full text-xs font-extrabold border-2" style="border-color: var(--border-main);">Wg daty i godzin</button>
          </div>
          <div class="flex items-center gap-3">
            ${pkpHere ? `<button onclick="openPkpStationBoard(${pkpHere.id})" class="text-xs font-extrabold underline" style="color:var(--accent)">Pociągi PKP →</button>` : ''}
            <button onclick="${mapAction}" class="text-xs font-extrabold" style="color:var(--accent)">Mapa ↗</button>
          </div>
        </div>

        <div class="space-y-2">
          ${listToShow.map(v => renderCompactDepartureCard({
            lineNumber: v.line,
            operator: v.operator,
            destination: v.destination,
            fleetNumber: v.fleetNumber,
            etaMin: v.etaMinutes,
            delayMin: v.delayMin,
            isGhost: v.isGhost,
            schedTime: v.schedTime,
            actualTime: v.actualTime,
            hasAc: v.hasAc,
            hasLowFloor: v.hasLowFloor,
            vehicleId: v.id
          })).join('')}
        </div>
      `;

      if (document.getElementById('drawer-backdrop').classList.contains('hidden')) {
        openDrawer(`Tablica: ${stopName}`, renderBoard);
      } else {
        pushDrawer(`Tablica: ${stopName}`, renderBoard);
      }
    }

    function openPlannerDrawer() {
      openDrawer('Planer & Wspólny Wagon', () => `
        <div class="space-y-2">
          <input type="text" value="Moja lokalizacja (GPS)" class="w-full p-2.5 border-2 bg-transparent text-xs font-bold" style="border-color: var(--border-main); border-radius: var(--radius-lg);" />
          <input type="text" placeholder="Dokąd jedziesz? (np. Dworzec PKP, Tolkmicko...)" class="w-full p-2.5 border-2 bg-transparent text-xs font-bold" style="border-color: var(--border-main); border-radius: var(--radius-lg);" />
        </div>

        <div class="p-3.5 border-2 space-y-2" style="background: var(--accent-soft); border-color: var(--border-main); border-radius: var(--radius-lg);">
          <div class="text-xs font-extrabold uppercase" style="color:var(--accent)">Spotkajmy się w jednym wagonie</div>
          <p class="text-xs opacity-85">Aplikacja wylicza godzinę wyjścia dla Ciebie i <b>${getPartnerName()}</b>, abyście spotkali się w tym samym kursie na przystanku <b>Plac Słowiański</b>.</p>
          <div class="grid grid-cols-2 gap-2 pt-1">
            <div class="p-2.5 border-2" style="background: var(--bg-surface); border-color: var(--border-main); border-radius: 12px;">
              <div class="text-[10px] opacity-65">${state.userNameRailfan} (Wyjście za)</div>
              <div class="text-sm font-extrabold mono" style="color:var(--accent)">3 min (17:01)</div>
            </div>
            <div class="p-2.5 border-2" style="background: var(--bg-surface); border-color: var(--border-main); border-radius: 12px;">
              <div class="text-[10px] opacity-65">${state.userNamePusheen} (Wyjście za)</div>
              <div class="text-sm font-extrabold mono text-pink-500">6 min (17:04)</div>
            </div>
          </div>
        </div>
      `);
    }

    // ==========================================
    // VEHICLE TELEMETRY MODAL
    // ==========================================
    function openVehicleModalById(id) {
      const v = VEHICLES_LIVE.find(item => item.id === id);
      if (v) openVehicleModal(v, false);
    }

        // ---------- KOLEO deeplink ----------
    function koleoSlug(name) {
      return String(name).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    }
    function koleoDateStr(ms) {
      const p = new Intl.DateTimeFormat('pl-PL', { timeZone: 'Europe/Warsaw', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(ms));
      const g = t => p.find(x => x.type === t).value;
      return `${g('day')}-${g('month')}-${g('year')}_${g('hour')}:${g('minute')}`;
    }
    function koleoUrl(from, to, ms) {
      return `https://koleo.pl/rozklad-pkp/${koleoSlug(from)}/${koleoSlug(to)}/${koleoDateStr(ms)}/all/all`;
    }

    function pkpDayStr(ms, long = false) {
      return new Date(ms).toLocaleDateString('pl-PL', {
        timeZone: 'Europe/Warsaw', weekday: long ? 'long' : 'short',
        day: '2-digit', month: '2-digit', ...(long ? { year: 'numeric' } : {})
      });
    }

    function openKoleoPicker(vehicleId) {
      const v = VEHICLES_LIVE.find(x => x.id === vehicleId);
      if (!v || !v.route) return;
      const r = v.route, now = pkpNow();
      // domyślnie: najbliższa przyszła stacja odjazdu; jeśli znamy Twoją pozycję – ta najbliższa Tobie
      let from = r.findIndex((s, i) => i < r.length - 1 && (s.ed ?? s.ea) >= now - 60000);
      if (from < 0) from = 0;
      if (state.userPos) {
        let best = null;
        r.forEach((s, i) => {
          if (i >= r.length - 1 || s.la == null || (s.ed ?? s.ea) < now - 60000) return;
          const d = getDistanceMeters(state.userPos.lat, state.userPos.lng, s.la, s.lo);
          if (d < 8000 && (!best || d < best.d)) best = { i, d };
        });
        if (best) from = best.i;
      }
      const t0 = r[from].pd ?? r[from].pa ?? r[from].ed;
      state.koleo2 = {
        label: `${v.line}${v.trainName ? ` „${v.trainName}”` : ''}`,
        stops: r.map(s => ({ n: s.n, ms: s.pd ?? s.pa ?? s.ed })),
        from, to: r.length - 1, baseIso: warsawParts(t0).iso
      };
      renderKoleoRoute();
    }

    function openVehicleModal(v, isPartnerRiding = false) {
      state.openVehicleId = v.id;
      state.openVehiclePartner = isPartnerRiding;
      if (v.kind === 'train') pkpRefresh(v, pkpNow());
      const diff = v.etaMinutes - v.walkMinutes;
      let paceText = diff >= 3
        ? `Idź spokojnie (${diff} min zapasu do przystanku)`
        : diff >= 0
          ? `Przyspiesz kroku (tylko ${diff} min zapasu!)`
          : `Nie zdążysz pieszo – następny kurs za 15 min`;
      let paceColor = diff >= 3 ? '#10b981' : diff >= 0 ? '#f59e0b' : '#ef4444';

      let delayLabel = v.isGhost ? '~Rozkład' : v.delayMin > 0 ? `+${v.delayMin} min` : v.delayMin < 0 ? `${v.delayMin} min` : 'Planowo';
      let delayBg = v.isGhost ? '#f59e0b' : v.delayMin > 0 ? '#f15b4c' : v.delayMin < 0 ? '#38bdf8' : '#44b383';
      if (v.kind === 'train') {
        const dl = pkpDelayLabel(v);
        delayLabel = dl.text;
        delayBg = dl.bg;
        const pp = pkpPace(v);
        paceText = pp ? pp.text : '';
        paceColor = pp ? pp.color : '#10b981';
      }
      if (v.zkm && typeof zkmPace === 'function') { const zp = zkmPace(v); paceText = zp ? zp.text : ''; paceColor = zp ? zp.color : '#10b981'; }
      const alarmActive = state.wakeAlarm && state.wakeAlarm.vehicleId === v.id;
      const isBoarded = state.boardingVehicleId === v.id;
      const isCollected = state.collectedFleet.includes(v.fleetNumber);

      const partnerBanner = isPartnerRiding
        ? `<div class="p-2.5 border-2 text-xs font-extrabold flex items-center gap-2 bg-pink-500/20 text-pink-500" style="border-color: #ec4899; border-radius: var(--radius-lg);">
             ${SVG.heart}
             <span>Tym pojazdem jedzie teraz <b>${getPartnerName()}</b> (wykryto po GPS)</span>
           </div>`
        : '';

      document.getElementById('vehicle-card-body').innerHTML = `
        <div class="relative h-44 w-full shrink-0 border-b-2" style="border-color: var(--border-main);">
          <img src="${v.photoUrl}" alt="${v.model}" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
          <button onclick="closeVehicleModal()" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/75 text-white border-2 border-white flex items-center justify-center text-xs font-bold">✕</button>
          <div class="absolute top-3 left-3 flex items-center gap-1.5">
            <span class="px-2.5 py-1 rounded-full text-xs font-extrabold bg-black/80 text-white mono border border-white">${v.operator}</span>
            <span id="vm-delay" class="px-2.5 py-1 rounded-full text-xs font-extrabold mono text-black border border-black" style="background:${delayBg}">${delayLabel}</span>
          </div>
          <div class="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
            <div>
              <div class="text-xs opacity-80 font-semibold">Kierunek</div>
              <div class="text-xl font-extrabold leading-tight">${v.line} → ${v.destination}</div>
            </div>
            <button onclick="toggleCollectFleet('${v.fleetNumber}', '${v.id}', ${isPartnerRiding})" class="px-2.5 py-1 rounded-xl bg-black/70 border text-xs font-extrabold mono flex items-center gap-1" style="border-color: ${isCollected ? '#f59e0b' : 'rgba(255,255,255,0.4)'}; color: ${isCollected ? '#f59e0b' : '#fff'};">
              <span>${isCollected ? '★' : '☆'}</span>
              <span>${v.fleetNumber}</span>
            </button>
          </div>
        </div>

        <div class="p-4 overflow-y-auto space-y-3">
          ${partnerBanner}

          <div class="p-3 border-2 space-y-2" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
            <div class="flex items-center justify-between text-xs">
              <span class="opacity-75 font-semibold">Obecnie: <b id="vm-current">${v.currentStop}</b></span>
              <span id="vm-speed" class="mono font-bold" style="color:var(--accent)">${v.speedKmh} km/h</span>
            </div>
            <div class="w-full h-2.5 rounded-full overflow-hidden border" style="border-color: var(--border-main); background: var(--bg-app);">
              <div id="vm-progress" class="h-full transition-all" style="width:${v.progressPct}%; background: var(--accent);"></div>
            </div>
            <div class="flex items-center justify-between text-[11px] opacity-80">
              <span>Następny: <b id="vm-next">${v.nextStop}</b></span>
              <span>${v.etaLabel || 'Odjazd za'} <b id="vm-eta">${v.etaMinutes} min</b></span>
            </div>
          </div>

          ${v.kind === 'train' ? pkpTrainInfoHtml(v) : ''}

          ${paceText ? `<div class="p-3 border-2 text-xs font-extrabold" style="background: ${paceColor}22; color: ${paceColor}; border-color: ${paceColor}; border-radius: var(--radius-lg);">
            ${paceText}
          </div>` : (v.kind === 'train' && !state.userPos ? `<button onclick="pkpLocateUser(); setTimeout(() => openVehicleModalById('${v.id}'), 1500)" class="w-full p-2.5 border-2 text-xs font-extrabold" style="border-color: var(--border-main); border-radius: var(--radius-lg);">📍 Włącz lokalizację, aby sprawdzić czy zdążysz na ten pociąg</button>` : '')}

          <div class="space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold opacity-75">${v.kind === 'train' ? 'Pociąg' : 'Baza Taborowa'} • ${v.model}${v.year ? ` (${v.year} r.)` : ''}</span>
              <span class="text-[10px] font-extrabold" style="color: var(--accent);">${isCollected ? 'ZALICZONY W KOLEKCJI' : 'KLIKNIJ ★ ABY ZALICZYĆ'}</span>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${v.amenities.map(a => `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold border" style="background: var(--accent-soft); color: var(--accent); border-color: var(--border-main);">✓ ${a}</span>`).join('')}
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-1">
            <button onclick="toggleBoardingStatus('${v.id}', ${isPartnerRiding})" class="tactile-btn py-2.5 px-3 font-extrabold text-xs flex items-center justify-center gap-1.5" style="background: ${isBoarded ? '#ec4899' : 'var(--accent)'}; color: ${isBoarded ? '#fff' : 'var(--accent-fg)'};">
              <span>${isBoarded ? '✓ Jedziesz tym' : 'Jadę tym kursem'}</span>
            </button>
            <button onclick="toggleWakeAlarm('${v.id}', '${v.destination}', ${isPartnerRiding})" class="tactile-btn py-2.5 px-3 font-extrabold text-xs flex items-center justify-center gap-1.5" style="background: ${alarmActive ? '#44b383' : 'var(--bg-elevated)'}; color: ${alarmActive ? '#fff' : 'var(--text-main)'};">
              ${alarmActive ? 'Budzik GPS aktywny!' : 'Budzik przed wysiadką'}
            </button>
          </div>

          <div class="grid grid-cols-2 gap-2">
            ${v.kind === 'train' ? `
            <button onclick="openKoleoPicker('${v.id}')" class="py-2 px-3 text-center text-xs font-extrabold border-2 flex items-center justify-center gap-1.5" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
              ${SVG.ticket}
              <span>Kup bilet (KOLEO)</span>
            </button>` : `
            <a href="${v.ticketUrl}" target="_blank" rel="noopener" class="py-2 px-3 text-center text-xs font-extrabold border-2 flex items-center justify-center gap-1.5" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
              ${SVG.ticket}
              <span>Kup bilet</span>
            </a>`}
            <button onclick="closeVehicleModal(); openCourseTimeline('${v.id}')" class="py-2 px-3 text-xs font-extrabold border-2" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
              Trasa kursu →
            </button>
          </div>
        </div>
      `;

      document.getElementById('vehicle-modal').classList.remove('hidden');
    }

    function closeVehicleModal() {
      state.openVehicleId = null;
      document.getElementById('vehicle-modal').classList.add('hidden');
    }

    // ==========================================
    // BUDZIK PRZYSTANKOWY GPS
    // ==========================================
    function setWakeAlarm(vehicleId, stopName) {
      const v = VEHICLES_LIVE.find(item => item.id === vehicleId) || VEHICLES_LIVE[0];
      state.wakeAlarm = {
        vehicleId: v.id,
        line: v.line,
        stopName,
        distanceM: 950
      };
      updateWakeAlarmBanner();
    }

    function cancelWakeAlarm() {
      state.wakeAlarm = null;
      updateWakeAlarmBanner();
    }

    function updateWakeAlarmBanner() {
      const banner = document.getElementById('active-alarm-banner');
      if (!state.wakeAlarm) {
        banner.classList.add('hidden');
        return;
      }
      banner.classList.remove('hidden');
      const warn = state.wakeAlarm.distanceM <= 400 ? ' — PRZYGOTUJ SIĘ DO WYSIADKI!' : '';
      document.getElementById('active-alarm-text').textContent = `Linia ${state.wakeAlarm.line} → ${state.wakeAlarm.stopName} (za ${state.wakeAlarm.distanceM} m)${warn}`;
    }

    function toggleWakeAlarm(id, defaultStop, isPartnerRiding) {
      if (state.wakeAlarm && state.wakeAlarm.vehicleId === id) {
        cancelWakeAlarm();
      } else {
        setWakeAlarm(id, defaultStop);
      }
      const v = VEHICLES_LIVE.find(item => item.id === id);
      if (v) openVehicleModal(v, isPartnerRiding);
    }

    function toggleBoardingStatus(id, isPartnerRiding) {
      state.boardingVehicleId = state.boardingVehicleId === id ? null : id;
      if (state.boardingVehicleId) {
        const v = VEHICLES_LIVE.find(item => item.id === id);
        if (v && !state.collectedFleet.includes(v.fleetNumber)) {
          state.collectedFleet.push(v.fleetNumber);
          savePersistedState();
        }
      }
      updatePartnerRadarUI();
      const v = VEHICLES_LIVE.find(item => item.id === id);
      if (v) openVehicleModal(v, isPartnerRiding);
    }

    // ==========================================
    // GARAŻ / KOLEKCJA TABOROWA (RAILFAN DEX)
    // ==========================================
    function toggleCollectFleet(fleetNumber, vehicleId, isPartnerRiding) {
      const idx = state.collectedFleet.indexOf(fleetNumber);
      if (idx >= 0) {
        state.collectedFleet.splice(idx, 1);
      } else {
        state.collectedFleet.push(fleetNumber);
      }
      savePersistedState();
      if (vehicleId) {
        const v = VEHICLES_LIVE.find(item => item.id === vehicleId);
        if (v) openVehicleModal(v, isPartnerRiding);
      } else {
        openRailfanDexModal();
      }
    }

    function openRailfanDexModal() {
      const pct = Math.round((state.collectedFleet.length / FLEET_CATALOG.length) * 100);
      openGenericModal(`
        <div class="flex items-center justify-between">
          <div>
            <div class="text-[10px] font-extrabold uppercase" style="color: var(--accent);">Railfan Dex • Elbląg</div>
            <h3 class="text-base font-extrabold">Kolekcja Taborowa (${state.collectedFleet.length}/${FLEET_CATALOG.length})</h3>
          </div>
          <button onclick="closeGenericModal()" class="tactile-btn w-8 h-8 rounded-full flex items-center justify-center">✕</button>
        </div>

        <div class="w-full h-3 rounded-full overflow-hidden border-2" style="border-color: var(--border-main); background: var(--bg-app);">
          <div class="h-full transition-all" style="width: ${pct}%; background: var(--accent);"></div>
        </div>

        <div class="space-y-2">
          ${FLEET_CATALOG.map(item => {
            const unlocked = state.collectedFleet.includes(item.number);
            return `
              <div onclick="toggleCollectFleet('${item.number}', null, false)" class="p-3 border-2 flex items-center justify-between cursor-pointer ${unlocked ? '' : 'opacity-55'}" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="text-xs font-extrabold mono px-2 py-0.5 rounded border" style="border-color: var(--border-main); background: ${unlocked ? 'var(--accent)' : 'transparent'}; color: ${unlocked ? 'var(--accent-fg)' : 'var(--text-main)'};">${item.number}</span>
                    <span class="text-xs font-extrabold">${item.model}</span>
                  </div>
                  <div class="text-[11px] opacity-70 mt-0.5">${item.op} • ${item.year} r.</div>
                </div>
                <span class="text-base font-extrabold" style="color: ${unlocked ? 'var(--accent)' : 'var(--text-muted)'};">${unlocked ? '★' : '☆'}</span>
              </div>
            `;
          }).join('')}
        </div>
      `);
    }

    // ==========================================
    // RAILFAN RADAR, ALERTS, WALLET & SETTINGS
    // ==========================================
    function triggerRailfanDemo() {
      document.getElementById('railfan-home-alert').classList.remove('hidden');
    }

    function showHistoricalDetail() {
      document.getElementById('railfan-home-alert').classList.add('hidden');
      openGenericModal(`
        <div class="flex items-center justify-between">
          <h3 class="text-base font-extrabold">Dawna Kolej Nadzalewowa</h3>
          <button onclick="closeGenericModal()" class="tactile-btn w-8 h-8 rounded-full flex items-center justify-center">✕</button>
        </div>
        <p class="text-xs leading-relaxed opacity-85">
          Zbliżasz się do śladu dawnej linii kolejowej nr 254 (<b>Haffuferbahn</b>), otwartej w 1899 roku, łączącej Elbląg z Tolkmickiem, Fromborkiem i Braniewem. W tym miejscu znajdował się rozjazd w stronę dawnej stacji <b>Elbląg Zdrój</b>.
        </p>
        <div class="p-3 border-2 text-xs font-extrabold" style="background:var(--accent-soft); color:var(--accent); border-color: var(--border-main); border-radius: var(--radius-lg);">
          Odblokowano odznakę: „Odkrywca Haffuferbahn”
        </div>
      `);
    }

    function setNewsTab(t) { state.newsTab = t; openAlertsModal(); }

    function openAlertsModal() {
      const tab = state.newsTab || 'ALL';
      const all = state.liveNews;
      const cnt = op => all.filter(n => newsOperator(n) === op).length;
      const list = tab === 'ALL' ? all : all.filter(n => newsOperator(n) === tab);
      const tabs = [['ALL', 'Wszystkie', all.length], ['ZKM', 'ZKM', cnt('ZKM')], ['PKP', 'PKP', cnt('PKP')], ['PKS', 'PKS', cnt('PKS')]];
      const emptyMsg = {
        ALL: 'Brak aktywnych komunikatów.',
        ZKM: 'Brak aktywnych komunikatów ZKM.',
        PKP: 'Brak utrudnień PKP w promieniu 70 km od Elbląga.',
        PKS: 'PKS Elbląg nie ma jeszcze podłączonego źródła komunikatów.'
      }[tab];
      openGenericModal(`
        <div id="alerts-root" class="flex items-center justify-between">
          <div>
            <div class="text-[10px] font-extrabold uppercase" style="color: var(--accent);">Komunikaty na żywo</div>
            <h3 class="text-base font-extrabold">Utrudnienia i ogłoszenia (${list.length})</h3>
          </div>
          <button onclick="closeGenericModal()" class="tactile-btn w-8 h-8 rounded-full flex items-center justify-center">✕</button>
        </div>
        <div class="flex gap-1.5 overflow-x-auto pb-1">
          ${tabs.map(([k, label, c]) => `
            <button onclick="setNewsTab('${k}')" class="px-3 py-1 text-xs font-extrabold shrink-0 border-2" style="border-color: var(--border-main); border-radius: 12px; background: ${tab === k ? 'var(--accent)' : 'var(--bg-elevated)'}; color: ${tab === k ? 'var(--accent-fg)' : 'var(--text-main)'};">${label} <span class="mono opacity-80">${c}</span></button>
          `).join('')}
        </div>
        <div class="space-y-2.5 text-xs">
          ${list.length ? list.map(item => `
            <div class="p-3 border-2 space-y-1.5" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
              <div class="flex items-center gap-1.5">
                <span class="px-1.5 py-0.5 rounded border mono text-[10px] font-extrabold" style="border-color: var(--border-main);">${newsOperator(item)}</span>
                <span class="font-extrabold" style="color: var(--accent);">${item.title}</span>
              </div>
              <p class="opacity-85 leading-relaxed">${item.message}</p>
              ${item.url ? `<a href="${item.url}" target="_blank" rel="noopener" class="inline-block pt-1 font-extrabold underline" style="color: var(--accent);">Pełny komunikat ↗</a>` : ''}
            </div>
          `).join('') : `<div class="p-5 text-center font-bold opacity-65">${emptyMsg}</div>`}
        </div>
      `);
    }

    // ==========================================
    // PKP PLK OPENDATA — integracja na żywo (v9)
    // Dane: server.py -> /api/pkp/live, /api/pkp/timetable
    // Pozycje pociągów są ESTYMOWANE: PLK nie podaje GPS, więc pozycja jest liczona
    // z godzin (rzeczywistych + prognozowanych) między stacjami, w linii prostej.
    // ==========================================
    const API_BASE = window.location.protocol.startsWith('http') ? '' : 'http://127.0.0.1:8000';
    const PKP_HUB_ELBLAG = { lat: 54.1575, lng: 19.4065 };
    const PKP_HUB_GDANSK = { lat: 54.3520, lng: 18.6466 };
    const PKP_CARRIERS = {
      PR: 'Polregio', IC: 'PKP Intercity', EIP: 'PKP Intercity (EIP)', KM: 'Koleje Mazowieckie',
      SKMT: 'SKM Trójmiasto', SKM: 'SKM Trójmiasto', KS: 'Koleje Śląskie', KD: 'Koleje Dolnośląskie',
      KW: 'Koleje Wielkopolskie', LKA: 'Łódzka Kolej Aglomeracyjna', AR: 'Arriva RP', KML: 'Koleje Małopolskie',
      SKPL: 'SKPL Cargo', WKD: 'WKD'
    };

    const PKP = {
      stations: [], relations: [], offset: 0, loaded: false, error: null, quota: null, lastOk: 0,
      tt: {}, ttView: { stationId: null, off: 0, carrier: 'ALL' },
      boardCarrier: 'ALL', relFilter: { hub: 'ALL', carrier: 'ALL' },
      routeSetAt: 0, mapReady: false, popup: null, geoError: null
    };
    state.userPos = null;
    state.openVehicleId = null;
    state.openVehiclePartner = false;

    function pkpEsc(s) {
      return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    }
    function pkpNow() { return Date.now() + PKP.offset; }
    function pkpHm(ms) {
      if (ms == null) return '--:--';
      return new Date(ms).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' });
    }
    function pkpRefPos() { return state.userPos || PKP_HUB_ELBLAG; }
    function pkpDistKm(la1, lo1, la2, lo2) { return getDistanceMeters(la1, lo1, la2, lo2) / 1000; }
    function pkpFmtKm(km) { return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1).replace('.', ',')} km`; }
    function pkpStation(id) { return PKP.stations.find(s => s.id === id) || null; }
    function pkpCarrierName(c) { return PKP_CARRIERS[c] || c; }
    function pkpHash(str) {
      let h = 0;
      for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
      return Math.abs(h).toString(36);
    }

    // ---------- pozycja i stan pociągu ----------
    function pkpPositionAt(route, t) {
      const n = route.length;
      const first = route[0];
      if (t <= (first.ed ?? first.ea)) return { st: 'before', i: 0, lat: first.la, lng: first.lo };
      for (let i = 0; i < n - 1; i++) {
        const a = route[i], b = route[i + 1];
        const dep = a.ed ?? a.ea, arr = b.ea ?? b.ed;
        if (t <= dep) return { st: 'dwell', i, lat: a.la, lng: a.lo };
        if (t < arr) {
          const f = (t - dep) / Math.max(1, arr - dep);
          let lat = null, lng = null, speed = 0;
          if (a.la != null && b.la != null) {
            lat = a.la + (b.la - a.la) * f;
            lng = a.lo + (b.lo - a.lo) * f;
            const km = pkpDistKm(a.la, a.lo, b.la, b.lo);
            speed = Math.min(160, km / ((arr - dep) / 3600000));
          } else if (a.la != null) { lat = a.la; lng = a.lo; }
          else if (b.la != null) { lat = b.la; lng = b.lo; }
          return { st: 'move', i, f, lat, lng, speed };
        }
      }
      const L = route[n - 1];
      return { st: 'after', i: n - 1, lat: L.la, lng: L.lo };
    }

    function pkpIsActive(v, now = pkpNow()) {
      if (v.cancelled) return false;
      const r = v.route;
      const t0 = r[0].ed ?? r[0].ea, t1 = r[r.length - 1].ea ?? r[r.length - 1].ed;
      return now >= t0 - 10 * 60000 && now <= t1 + 5 * 60000;
    }

    function pkpRefresh(v, now) {
      const r = v.route, p = pkpPositionAt(r, now);
      v.pos = p;
      v.hasPos = p.lat != null && p.lng != null;
      if (v.hasPos) { v.lat = p.lat; v.lng = p.lng; }
      v.speedKmh = p.st === 'move' ? Math.round(p.speed || 0) : 0;
      const a = r[p.i];
      let nextIdx;
      if (p.st === 'move') {
        nextIdx = p.i + 1;
        v.currentStop = `W drodze: ${a.n} → ${r[p.i + 1].n}`;
      } else if (p.st === 'dwell') {
        nextIdx = Math.min(p.i + 1, r.length - 1);
        v.currentStop = `${a.n}${a.pl ? ` (peron ${a.pl}${a.tr ? `, tor ${a.tr}` : ''})` : ''}`;
      } else if (p.st === 'before') {
        nextIdx = Math.min(1, r.length - 1);
        v.currentStop = `Stacja początkowa: ${a.n}`;
      } else {
        nextIdx = r.length - 1;
        v.currentStop = `Kurs zakończony: ${a.n}`;
      }
      const nx = r[nextIdx];
      v.nextStop = nx.n;
      const atStop = p.st === 'dwell' || p.st === 'before';
      const target = atStop ? (a.ed ?? a.ea) : (nx.ea ?? nx.ed);
      v.etaMinutes = Math.max(0, Math.ceil((target - now) / 60000));
      v.etaLabel = atStop ? 'Odjazd za' : 'Przyjazd za';
      v.schedTime = pkpHm((atStop ? a.pd : nx.pa) ?? target);
      v.actualTime = pkpHm(target);
      const t0 = r[0].ed ?? r[0].ea, t1 = r[r.length - 1].ea ?? r[r.length - 1].ed;
      v.progressPct = Math.max(0, Math.min(100, Math.round((now - t0) / Math.max(1, t1 - t0) * 100)));
      return v;
    }

    function pkpToVehicle(t, prev) {
      const v = prev || {};
      const cname = pkpCarrierName(t.carrier);
      Object.assign(v, {
        id: t.id, kind: 'train', operator: 'PKP',
        line: `${t.category || t.carrier} ${t.number}`.trim(),
        carrier: t.carrier, trainName: t.name || '',
        origin: t.origin, destination: t.destination, relKey: t.relKey,
        delayMin: t.delayMin, cancelled: !!t.cancelled, status: t.status,
        isGhost: false, estimated: true, route: t.route, walkMinutes: 0,
        fleetNumber: `${t.carrier} ${t.number}`.trim(),
        model: `${cname}${t.category ? ` • kat. ${t.category}` : ''}`, year: null,
        hasAc: false, hasLowFloor: false,
        amenities: ['Dane na żywo PKP PLK', 'Pozycja szacowana z rozkładu i opóźnień'],
        photoUrl: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=700&q=80',
        ticketApp: 'KOLEO / Portal Pasażera', ticketUrl: 'https://koleo.pl',
        timeline: []
      });
      pkpRefresh(v, pkpNow());
      v._act = pkpIsActive(v);
      return v;
    }

    function pkpBuildTimeline(v) {
      const now = pkpNow(), r = v.route, p = pkpPositionAt(r, now);
      return r.map((s, i) => {
        const depT = s.ed ?? s.ea;
        const passed = p.st === 'after' || i < p.i || (i === p.i && p.st === 'move');
        const current = (p.st === 'dwell' || p.st === 'before') && i === p.i;
        const t = (i === 0) ? (s.ed ?? s.ea) : (s.ea ?? s.ed);
        const planned = (i === 0) ? s.pd : s.pa;
        const dm = planned != null && t != null ? Math.round((t - planned) / 60000) : 0;
        const time = `${pkpHm(t)}${dm > 0 ? ` (+${dm})` : ''}${s.pl ? ` • p.${s.pl}` : ''}`;
        return { name: String(s.n).replace(/'/g, '’'), time, passed, current };
      });
    }

    // ---------- odbiór danych z serwera ----------
    function pkpRecomputeStations() {
      const ref = pkpRefPos();
      PKP.stations.forEach(s => {
        s.distKm = (s.lat != null && s.lng != null) ? pkpDistKm(ref.lat, ref.lng, s.lat, s.lng) : 9999;
      });
    }

    function pkpNearby() {
      const withTraffic = PKP.stations.filter(s => s.traffic > 0);
      const base = withTraffic.length ? withTraffic : PKP.stations;
      const elb = base.filter(s => s.region !== 'Gdańsk').sort((a, b) => a.distKm - b.distKm).slice(0, 3);
      const gda = base.filter(s => s.region === 'Gdańsk').sort((a, b) => (b.traffic - a.traffic) || (a.distKm - b.distKm)).slice(0, 2);
      return { elb, gda };
    }

    function pkpRebuildLines() {
      for (let i = LINES_DATA.length - 1; i >= 0; i--) {
        if (LINES_DATA[i].operator === 'PKP') LINES_DATA.splice(i, 1);
      }
      PKP.relations.forEach(rel => {
        const sample = VEHICLES_LIVE
          .filter(v => v.kind === 'train' && v.relKey === rel.key && v.origin === rel.a)
          .sort((x, y) => y.route.length - x.route.length)[0];
        let baseMs = null, total = null;
        const offsets = {};
        if (sample) {
          const f = sample.route[0];
          baseMs = f.pd ?? f.ed ?? f.pa;
          sample.route.forEach(s => {
            const t = s.pd ?? s.pa ?? s.ed;
            if (t != null && baseMs != null) offsets[s.id] = Math.round((t - baseMs) / 60000);
          });
          const l = sample.route[sample.route.length - 1];
          const tl = l.pa ?? l.ea;
          if (tl != null && baseMs != null) total = Math.round((tl - baseMs) / 60000);
        }
        LINES_DATA.push({
          id: `PKP-REL-${pkpHash(rel.key)}`, number: rel.carriers.join('/') || 'PKP', operator: 'PKP',
          type: 'Pociąg', color: '#10b981', dirA: rel.a, dirB: rel.b, pkp: true,
          relKey: rel.key, count: rel.count, carriers: rel.carriers, stationIds: rel.stationIds, totalMin: total,
          stops: rel.via.map(s => ({
            id: `S-${s.id}`, pkpId: s.id, name: String(s.n).replace(/'/g, '’'),
            zone: pkpStation(s.id) ? 'Stacja PLK' : 'PLK', offsetMin: offsets[s.id] ?? null
          }))
        });
      });
      const allNames = new Set([
        ...LINES_DATA.flatMap(l => l.stops.map(s => s.name)),
        ...STOPS_CATALOG.map(s => s.name)
      ]);
      ALL_KNOWN_STOPS.length = 0;
      ALL_KNOWN_STOPS.push(...Array.from(allNames).sort((a, b) => a.localeCompare(b, 'pl')));
    }

    function pkpUpdateCatalog() {
      const withTraffic = PKP.stations.filter(s => s.traffic > 0);
      const list = withTraffic.length ? withTraffic : PKP.stations;
      const entries = list.map(st => ({
        name: `${st.name} (PKP)`, operators: ['PKP'],
        dist: `${pkpFmtKm(st.distKm)} • ${st.region}`, poles: [], pkpId: st.id
      }));
      const nonPkp = STOPS_CATALOG.filter(s => !(s.operators.length === 1 && s.operators[0] === 'PKP'));
      STOPS_CATALOG = [...nonPkp, ...entries];
    }

    function applyPkpPayload(p, stale = false) {
      if (p.serverTime) PKP.offset = p.serverTime - Date.now();
      PKP.quota = p.quota || null;
      PKP.stations = (p.stations || []).map(s => ({ ...s }));
      PKP.relations = p.relations || [];
      pkpRecomputeStations();

      const prev = new Map(VEHICLES_LIVE.filter(v => v.kind === 'train').map(v => [v.id, v]));
      for (let i = VEHICLES_LIVE.length - 1; i >= 0; i--) {
        if (VEHICLES_LIVE[i].operator === 'PKP') VEHICLES_LIVE.splice(i, 1);   // demo + stare
      }
      (p.trains || []).forEach(t => VEHICLES_LIVE.push(pkpToVehicle(t, prev.get(t.id))));

      pkpUpdateCatalog();
      pkpRebuildLines();

      setNews('pkp', p.disruptions || []);

      renderHomeFavorites();
      renderHomePkp();
      pkpUpdateMapStations();
      if (state.mapInitialized) renderMapMarkers();
      pkpRerenderLiveDrawer();
    }

    async function syncPkpLive(force = false) {
      try {
        const res = await fetch(`${API_BASE}/api/pkp/live${force ? '?refresh=true' : ''}`);
        const p = await res.json();
        if (p.ok) {
          PKP.error = null; PKP.loaded = true; PKP.lastOk = Date.now();
          applyPkpPayload(p);
        } else {
          PKP.error = p.error || 'Błąd PKP PLK';
          if (p.stale && (p.trains || []).length) { PKP.loaded = true; applyPkpPayload(p, true); }
          else renderHomePkp();
        }
      } catch (e) {
        PKP.error = 'Brak połączenia z serwerem Pythona (port 8000)';
        renderHomePkp();
      }
    }

    // ---------- geolokalizacja ----------
    function pkpLocateUser(flyAfter = false) {
      if (!navigator.geolocation) { PKP.geoError = 'Przeglądarka nie obsługuje geolokalizacji'; renderHomePkp(); return; }
      navigator.geolocation.getCurrentPosition(pos => {
        state.userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        PKP.geoError = null;
        pkpRecomputeStations();
        pkpUpdateCatalog();
        renderHomePkp();
        if (flyAfter && typeof map !== 'undefined' && map) map.flyTo({ center: [state.userPos.lng, state.userPos.lat], zoom: 14.5 });
      }, err => {
        PKP.geoError = 'Brak zgody na lokalizację – używam centrum Elbląga';
        renderHomePkp();
      }, { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 });
    }

    // ---------- tablice odjazdów ----------
    function pkpRows(stationId, { relKey = null, dest = null, carrier = 'ALL', limit = 14 } = {}) {
      const now = pkpNow(), rows = [];
      VEHICLES_LIVE.forEach(v => {
        if (v.kind !== 'train') return;
        if (relKey && v.relKey !== relKey) return;
        if (dest && v.destination !== dest) return;
        if (carrier !== 'ALL' && v.carrier !== carrier) return;
        const i = v.route.findIndex(s => s.id === stationId);
        if (i < 0) return;
        const s = v.route[i], last = i === v.route.length - 1;
        const t = last ? (s.ea ?? s.ed) : (s.ed ?? s.ea);
        const planned = last ? (s.pa ?? s.pd) : (s.pd ?? s.pa);
        if (t == null || t < now - 90000) return;
        rows.push({ v, s, i, last, t, planned });
      });
      rows.sort((a, b) => a.t - b.t);
      return rows.slice(0, limit);
    }

    function pkpRowCard(r) {
      const now = pkpNow();
      const dm = r.planned != null ? Math.round((r.t - r.planned) / 60000) : r.v.delayMin;
      const bits = [];
      if (r.last) bits.push(`Kończy bieg (z ${pkpEsc(r.v.origin)})`);
      if (r.s.pl) bits.push(`peron ${pkpEsc(r.s.pl)}`);
      if (r.s.tr) bits.push(`tor ${pkpEsc(r.s.tr)}`);
      const chip = r.v.trainName ? `${r.v.fleetNumber} „${r.v.trainName}”` : r.v.fleetNumber;
      return renderCompactDepartureCard({
        lineNumber: pkpEsc(r.v.line), operator: 'PKP', destination: pkpEsc(r.v.destination),
        fleetNumber: pkpEsc(chip), etaMin: Math.max(0, Math.ceil((r.t - now) / 60000)),
        delayMin: dm, isGhost: false, schedTime: pkpHm(r.planned ?? r.t), actualTime: pkpHm(r.t),
        hasAc: false, hasLowFloor: false, vehicleId: r.v.id,
        extra: bits.join(' • '), cancelled: r.v.cancelled
      });
    }

    function pkpChip(label, active, onclick) {
      return `<button onclick="${onclick}" class="px-3 py-1 text-xs font-extrabold mono shrink-0 border-2" style="border-color: var(--border-main); border-radius: 12px; background: ${active ? 'var(--accent)' : 'var(--bg-elevated)'}; color: ${active ? 'var(--accent-fg)' : 'var(--text-main)'};">${label}</button>`;
    }

    function pkpShowDrawer(title, renderFn, live = false) {
      const hidden = document.getElementById('drawer-backdrop').classList.contains('hidden');
      if (hidden) openDrawer(title, renderFn); else pushDrawer(title, renderFn);
      state.drawerHistory[state.drawerHistory.length - 1].live = live;
    }

    function pkpRerenderLiveDrawer() {
      const panel = document.getElementById('drawer-panel');
      if (!panel || panel.classList.contains('translate-y-full')) return;
      const top = state.drawerHistory[state.drawerHistory.length - 1];
      if (!top || !top.live) return;
      const box = document.getElementById('drawer-content');
      const keep = box.scrollTop;
      renderCurrentDrawer();
      box.scrollTop = keep;
    }

    function setPkpBoardCarrier(c) { PKP.boardCarrier = c; renderCurrentDrawer(); }

    function openPkpStationBoard(stationId) {
      const st = pkpStation(stationId);
      if (!st) return;
      PKP.boardCarrier = 'ALL';
      const render = () => {
        const all = pkpRows(stationId, { limit: 60 });
        const carriers = [...new Set(all.map(r => r.v.carrier))];
        const rows = pkpRows(stationId, { carrier: PKP.boardCarrier, limit: 14 });
        const dis = state.liveNews.find(n => n.src === 'pkp');
        return `
          <div class="flex items-center justify-between gap-2 pb-1">
            <div class="flex gap-1.5">
              <span class="px-3 py-1 rounded-full text-xs font-extrabold border-2" style="background: var(--accent); color: var(--accent-fg); border-color: var(--border-main);">Najbliższe</span>
              <button onclick="openPkpTimetable(${st.id}, 0)" class="px-3 py-1 rounded-full text-xs font-extrabold border-2" style="border-color: var(--border-main);">Wg daty i godzin</button>
            </div>
            <button onclick="closeDrawer(); focusStopOnMap(${st.lat}, ${st.lng})" class="text-xs font-extrabold" style="color:var(--accent)">Mapa ↗</button>
          </div>
          <div class="text-[11px] font-bold opacity-70">${pkpEsc(st.region)} • ${pkpFmtKm(st.distKm)} od ${state.userPos ? 'Ciebie' : 'centrum Elbląga'} • dane PKP PLK na żywo</div>
          ${dis ? `<div onclick="openAlertsModal()" class="p-2.5 border-2 text-[11px] font-extrabold cursor-pointer" style="background:#f59e0b22; border-color:#f59e0b; border-radius: var(--radius-lg);">⚠ ${pkpEsc(dis.title)} — kliknij po szczegóły</div>` : ''}
          ${carriers.length > 1 ? `<div class="flex gap-1.5 overflow-x-auto pb-1">${pkpChip('Wszyscy', PKP.boardCarrier === 'ALL', "setPkpBoardCarrier('ALL')")}${carriers.map(c => pkpChip(pkpEsc(c), PKP.boardCarrier === c, `setPkpBoardCarrier('${pkpEsc(c)}')`)).join('')}</div>` : ''}
          <div class="space-y-2">
            ${rows.length ? rows.map(pkpRowCard).join('') : `<div class="p-5 text-center text-xs font-bold opacity-65">Brak pociągów w najbliższych godzinach w danych na żywo. Sprawdź „Wg daty i godzin”.</div>`}
          </div>`;
      };
      pkpShowDrawer(`Stacja: ${st.name}`, render, true);
    }

    // ---------- rozkład wg daty ----------
    function pkpDayInfo(off) {
      const d = new Date(); d.setDate(d.getDate() + off);
      const pad = n => String(n).padStart(2, '0');
      return {
        iso: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
        label: off === 0 ? 'Dziś' : off === 1 ? 'Jutro' : d.toLocaleDateString('pl-PL', { weekday: 'short' }),
        date: `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`
      };
    }

    function openPkpTimetable(stationId, off = 0) {
      PKP.ttView = { stationId, off, carrier: 'ALL' };
      const st = pkpStation(stationId);
      pkpShowDrawer(`Rozkład: ${st ? st.name : 'stacja'}`, pkpRenderTimetable);
      pkpEnsureTimetable();
    }

    function setPkpTtDay(off) { PKP.ttView.off = off; PKP.ttView.carrier = 'ALL'; renderCurrentDrawer(); pkpEnsureTimetable(); }
    function setPkpTtCarrier(c) { PKP.ttView.carrier = c; renderCurrentDrawer(); }

    function pkpEnsureTimetable() {
      const v = PKP.ttView, day = pkpDayInfo(v.off), key = `${v.stationId}|${day.iso}`;
      if (PKP.tt[key] && PKP.tt[key].state !== 'error') return;
      PKP.tt[key] = { state: 'loading' };
      fetch(`${API_BASE}/api/pkp/timetable?station=${v.stationId}&date=${day.iso}`)
        .then(r => r.json())
        .then(p => { PKP.tt[key] = p.ok ? { state: 'ok', items: p.items } : { state: 'error', error: p.error || 'Błąd rozkładu' }; })
        .catch(() => { PKP.tt[key] = { state: 'error', error: 'Brak połączenia z serwerem' }; })
        .finally(() => {
          const top = state.drawerHistory[state.drawerHistory.length - 1];
          if (top && top.title.startsWith('Rozkład:')) renderCurrentDrawer();
        });
    }

        // ---------- KOLEO z rozkładu stacji ----------
    function koleoFromTimetable(stationId, ms, scheduleId, orderId, iso, labelEnc) {
      const label = decodeURIComponent(labelEnc);
      openGenericModal(`<div class="p-6 text-center text-xs font-bold opacity-70">Pobieram trasę pociągu ${pkpEsc(label)}…</div>`);
      fetch(`${API_BASE}/api/pkp/route?scheduleId=${scheduleId}&orderId=${orderId}&date=${iso}`)
        .then(r => r.json())
        .then(p => {
          if (!p.ok || !p.stops || p.stops.length < 2) throw new Error(p.error || 'Brak trasy pociągu');
          const idx = p.stops.findIndex(s => s.id === stationId);
          // godziny przesunięte tak, by stacja z rozkładu miała dokładnie godzinę z wiersza
          const delta = idx >= 0 && p.stops[idx].ms != null ? ms - p.stops[idx].ms : 0;
          const stops = p.stops.map(s => ({ n: s.n, ms: s.ms != null ? s.ms + delta : null }));
          let from = idx >= 0 ? idx : 0;
          if (from >= stops.length - 1) from = 0;
          state.koleo2 = { label, stops, from, to: stops.length - 1, baseIso: warsawParts(ms).iso };
          renderKoleoRoute();
        })
        .catch(e => openGenericModal(`
          <div class="flex items-center justify-between"><h3 class="text-base font-extrabold">Kup bilet</h3>
          <button onclick="closeGenericModal()" class="tactile-btn w-8 h-8 rounded-full flex items-center justify-center">✕</button></div>
          <div class="p-3 border-2 text-xs font-bold" style="border-color:#ef4444; color:#ef4444; border-radius: var(--radius-lg);">${pkpEsc(e.message)}</div>`));
    }

    function koleoSet2(which, val) {
      const k = state.koleo2;
      k[which] = +val;
      if (which === 'from' && k.to <= k.from) k.to = k.stops.length - 1;
      renderKoleoRoute();
    }

        function warsawParts(ms) {
      const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(ms));
      const g = t => p.find(x => x.type === t).value;
      return { iso: `${g('year')}-${g('month')}-${g('day')}`, hm: `${g('hour')}:${g('minute')}` };
    }
    function addDaysIso(iso, n) { const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
    function diffDaysIso(a, b) { return Math.round((new Date(`${a}T12:00:00Z`) - new Date(`${b}T12:00:00Z`)) / 86400000); }
    function isoDayLabel(iso, long = false) {
      return new Date(`${iso}T12:00:00Z`).toLocaleDateString('pl-PL', { timeZone: 'UTC', weekday: long ? 'long' : 'short', day: '2-digit', month: '2-digit', ...(long ? { year: 'numeric' } : {}) });
    }
    function koleoUrlAt(from, to, iso, hm) {
      const [y, m, d] = iso.split('-');
      return `https://koleo.pl/rozklad-pkp/${koleoSlug(from)}/${koleoSlug(to)}/${d}-${m}-${y}_${hm}/all/all`;
    }
    function koleoSetDate(val) {
      if (!val) return;
      state.koleo2.dateIso = val;
      renderKoleoRoute();
    }

    function renderKoleoRoute() {
      const k = state.koleo2, r = k.stops;
      if (!k.dateIso) k.dateIso = k.baseIso;
      const shift = diffDaysIso(k.dateIso, k.baseIso);
      const at = i => {
        if (r[i].ms == null) return { iso: k.dateIso, hm: '--:--' };
        const p = warsawParts(r[i].ms);
        return { iso: addDaysIso(p.iso, shift), hm: p.hm };
      };
      const f = at(k.from);
      const url = koleoUrlAt(r[k.from].n, r[k.to].n, f.iso, f.hm === '--:--' ? '00:00' : f.hm);
      const today = warsawParts(Date.now()).iso;
      const opt = (i, sel) => { const a = at(i); return `<option value="${i}" ${i === sel ? 'selected' : ''}>${pkpEsc(r[i].n)} (${isoDayLabel(a.iso)}, ${a.hm})</option>`; };
      const fieldStyle = 'border-color: var(--border-main); background: var(--bg-elevated); color: var(--text-main); border-radius: var(--radius-lg);';
      openGenericModal(`
        <div class="flex items-center justify-between">
          <div>
            <div class="text-[10px] font-extrabold uppercase" style="color: var(--accent);">KOLEO • ${pkpEsc(k.label)}</div>
            <h3 class="text-base font-extrabold">Kup bilet</h3>
          </div>
          <button onclick="closeGenericModal()" class="tactile-btn w-8 h-8 rounded-full flex items-center justify-center">✕</button>
        </div>
        <label class="block text-[11px] font-extrabold uppercase opacity-70">Data podróży</label>
        <input type="date" value="${k.dateIso}" min="${today}" onchange="koleoSetDate(this.value)" class="w-full p-2.5 border-2 text-xs font-bold" style="${fieldStyle}">
        <label class="block text-[11px] font-extrabold uppercase opacity-70">Stacja początkowa</label>
        <select onchange="koleoSet2('from', this.value)" class="w-full p-2.5 border-2 text-xs font-bold" style="${fieldStyle}">
          ${r.map((_, i) => i < r.length - 1 ? opt(i, k.from) : '').join('')}
        </select>
        <label class="block text-[11px] font-extrabold uppercase opacity-70">Stacja docelowa</label>
        <select onchange="koleoSet2('to', this.value)" class="w-full p-2.5 border-2 text-xs font-bold" style="${fieldStyle}">
          ${r.map((_, i) => i > k.from ? opt(i, k.to) : '').join('')}
        </select>
        <div class="text-[11px] font-bold opacity-75">Odjazd: <b>${isoDayLabel(f.iso, true)}, ${f.hm}</b> • KOLEO pokaże połączenia od tej godziny.</div>
        ${k.dateIso !== k.baseIso ? `<div class="text-[11px] font-bold" style="color:#f59e0b;">Godziny pochodzą z rozkładu z ${isoDayLabel(k.baseIso)}. W innym dniu (święta, prace torowe) mogą się różnić — KOLEO pokaże aktualne połączenia.</div>` : ''}
        <a href="${url}" target="_blank" rel="noopener" class="tactile-btn block text-center py-2.5 text-xs font-extrabold" style="background: var(--accent); color: var(--accent-fg);">Otwórz w KOLEO ↗</a>
      `);
    }

    function pkpRenderTimetable() {
      const v = PKP.ttView, day = pkpDayInfo(v.off), key = `${v.stationId}|${day.iso}`;
      const data = PKP.tt[key] || { state: 'loading' };
      const stName = (pkpStation(v.stationId) || {}).name || '';
      const days = [0, 1, 2, 3, 4, 5, 6].map(pkpDayInfo);
      let body = '';
      if (data.state === 'loading') {
        body = `<div class="p-6 text-center text-xs font-bold opacity-65">Pobieram rozkład z PKP PLK…</div>`;
      } else if (data.state === 'error') {
        body = `<div class="p-4 border-2 text-xs font-bold" style="border-color:#ef4444; color:#ef4444; border-radius: var(--radius-lg);">${pkpEsc(data.error)}<br><button onclick="PKP.tt['${key}']=null; pkpEnsureTimetable(); renderCurrentDrawer();" class="underline mt-1">Spróbuj ponownie</button></div>`;
      } else {
        const items = data.items || [];
        const carriers = [...new Set(items.map(i => i.carrier))];
        const filtered = items.filter(i => v.carrier === 'ALL' || i.carrier === v.carrier);
        const byHour = {};
        filtered.forEach(i => { const h = (i.t || '--:--').slice(0, 2); (byHour[h] = byHour[h] || []).push(i); });
        const live = new Map(VEHICLES_LIVE.filter(x => x.kind === 'train').map(x => [x.id.split('-').slice(0, 3).join('-'), x]));
        body = `
          ${carriers.length > 1 ? `<div class="flex gap-1.5 overflow-x-auto pb-1">${pkpChip('Wszyscy', v.carrier === 'ALL', "setPkpTtCarrier('ALL')")}${carriers.map(c => pkpChip(pkpEsc(c), v.carrier === c, `setPkpTtCarrier('${pkpEsc(c)}')`)).join('')}</div>` : ''}
          ${filtered.length ? `
          <div class="border-2 overflow-hidden divide-y-2" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
            ${Object.keys(byHour).sort().map(h => `
              <div class="flex gap-3 px-3 py-2" style="border-color: var(--border-main);">
                <span class="w-8 text-xs mono font-extrabold opacity-65 pt-0.5">${h}</span>
                <div class="flex-1 space-y-1.5">
                  ${byHour[h].map(i => {
                    const lv = day.iso === pkpDayInfo(0).iso ? live.get(`PKP-${i.scheduleId}-${i.orderId}`) : null;
                    const d = lv ? lv.delayMin : 0;
                    const dTag = lv ? (lv.cancelled ? `<span class="text-red-500 font-extrabold">odwołany</span>` : d > 0 ? `<span class="font-extrabold" style="color:#f15b4c">+${d} min</span>` : `<span class="font-extrabold" style="color:#10b981">na żywo</span>`) : '';
                    return `<div class="text-xs leading-tight">
                      <span class="mono font-extrabold">${pkpEsc(i.t)}</span>
                      <span class="px-1.5 py-0.5 rounded border mono text-[10px] font-bold" style="border-color: var(--border-main);">${pkpEsc(i.carrier)}</span>
                      <span class="font-bold">${pkpEsc(`${i.category || ''} ${i.number}`.trim())}${i.name ? ` „${pkpEsc(i.name)}”` : ''}</span>
                      ${dTag}
                      <div class="opacity-70 text-[11px]">${[i.terminating ? (i.from ? `kończy bieg (z ${pkpEsc(i.from)})` : 'kończy bieg') : (i.to ? `→ ${pkpEsc(i.to)}` : ''), i.platform ? `peron ${pkpEsc(i.platform)}` : '', i.track ? `tor ${pkpEsc(i.track)}` : ''].filter(Boolean).join(' • ')}</div>
                        ${(i.terminating || i.scheduleId == null || i.orderId == null) ? '' : `<button onclick="koleoFromTimetable(${v.stationId}, ${i.ms}, ${i.scheduleId}, ${i.orderId}, '${day.iso}', '${encodeURIComponent(`${i.category || ''} ${i.number}`.trim()).replace(/'/g, '%27')}')" class="inline-block mt-0.5 text-[11px] font-extrabold underline" style="color: var(--accent);">Kup bilet (KOLEO) ↗</button>`}
                      </div>`;
                  }).join('')}
                </div>
              </div>`).join('')}
          </div>` : `<div class="p-6 text-center text-xs font-bold opacity-65">Brak kursów w rozkładzie na ten dzień.</div>`}`;
      }
      return `
        <div class="flex gap-1.5 overflow-x-auto pb-1">
          ${days.map((d, i) => `
            <button onclick="setPkpTtDay(${i})" class="px-3 py-1.5 text-center shrink-0 border-2" style="border-color: var(--border-main); border-radius: 14px; background: ${v.off === i ? 'var(--accent)' : 'var(--bg-elevated)'}; color: ${v.off === i ? 'var(--accent-fg)' : 'var(--text-main)'};">
              <div class="text-xs font-extrabold">${d.label}</div>
              <div class="text-[10px] opacity-80 mono">${d.date}</div>
            </button>`).join('')}
        </div>
        <div class="text-[11px] font-bold opacity-70">Rozkład planowy PKP PLK (bez bieżących opóźnień; kursy dzisiejsze oznaczone „na żywo”, jeśli są w danych realizacji).</div>
        ${body}`;
    }

    // ---------- relacje w wyborze linii ----------
    function setPkpRelFilter(key, val) { PKP.relFilter[key] = val; renderCurrentDrawer(); }

    function pkpRelationCard(line) {
      const activeNow = VEHICLES_LIVE.filter(v => v.kind === 'train' && v.relKey === line.relKey && pkpIsActive(v)).length;
      return `
        <button onclick="selectLine('${line.id}', false)" class="w-full p-3.5 border-2 flex items-center justify-between text-left gap-2" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
          <div class="flex items-center gap-3 min-w-0">
            ${getVehicleBadgeHtml('PKP', pkpEsc(line.number))}
            <div class="min-w-0">
              <div class="text-[11px] font-bold opacity-70">${line.count} ${line.count === 1 ? 'kurs' : (line.count % 10 >= 2 && line.count % 10 <= 4 && (line.count % 100 < 12 || line.count % 100 > 14)) ? 'kursy' : 'kursów'} • ${activeNow ? `${activeNow} w trasie teraz` : 'żaden nie jedzie teraz'}</div>
              <div class="text-sm font-extrabold truncate">${pkpEsc(line.dirA)} ⇄ ${pkpEsc(line.dirB)}</div>
            </div>
          </div>
          <span class="text-xs font-extrabold shrink-0" style="color:var(--accent)">Trasa →</span>
        </button>`;
    }

    function pkpRelationsPanel(withTitle = false) {
      const all = LINES_DATA.filter(l => l.operator === 'PKP' && l.pkp);
      const f = PKP.relFilter;
      const regionOf = id => (pkpStation(id) || {}).region;
      const carriers = [...new Set(all.flatMap(l => l.carriers))];
      let list = all.filter(l => f.hub === 'ALL' || l.stationIds.some(id => regionOf(id) === f.hub));
      list = list.filter(l => f.carrier === 'ALL' || l.carriers.includes(f.carrier));
      list = [...list].sort((a, b) => b.count - a.count || a.dirA.localeCompare(b.dirA, 'pl'));
      return `
        <div class="space-y-2">
          ${withTitle ? `<div class="flex items-center justify-between px-1">
            <span class="text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--accent);">PKP — relacje (Elbląg + Gdańsk)</span>
            <span class="text-[10px] font-bold opacity-60 mono">${list.length}/${all.length}</span></div>` : ''}
          <div class="flex gap-1.5 overflow-x-auto pb-1">
            ${pkpChip('Wszystkie', f.hub === 'ALL', "setPkpRelFilter('hub','ALL')")}
            ${pkpChip('przez Elbląg', f.hub === 'Elbląg', "setPkpRelFilter('hub','Elbląg')")}
            ${pkpChip('przez Gdańsk', f.hub === 'Gdańsk', "setPkpRelFilter('hub','Gdańsk')")}
          </div>
          ${carriers.length > 1 ? `<div class="flex gap-1.5 overflow-x-auto pb-1">
            ${pkpChip('Każdy przewoźnik', f.carrier === 'ALL', "setPkpRelFilter('carrier','ALL')")}
            ${carriers.map(c => pkpChip(pkpEsc(c), f.carrier === c, `setPkpRelFilter('carrier','${pkpEsc(c)}')`)).join('')}</div>` : ''}
          <div class="space-y-2">${list.length ? list.map(pkpRelationCard).join('') : `<div class="p-5 text-center text-xs font-bold opacity-65">Brak relacji dla wybranych filtrów.</div>`}</div>
        </div>`;
    }

    function pkpStopSub(line, stop, idx, reversed) {
      if (line.pkp) {
        let off = stop.offsetMin;
        if (off != null && reversed && line.totalMin != null) off = line.totalMin - off;
        return `${stop.zone}${off != null ? ` • +${off} min` : ''}`;
      }
      return `${stop.zone} • +${idx * 4} min`;
    }

    function pkpRelationTrainsHtml(line, reversed) {
      const dest = reversed ? line.dirA : line.dirB;
      const ordered = reversed ? [...line.stops].reverse() : line.stops;
      const ref = ordered.find(s => pkpStation(s.pkpId) && pkpStation(s.pkpId).region === 'Elbląg') || ordered.find(s => pkpStation(s.pkpId)) || ordered[0];
      const rows = pkpRows(ref.pkpId, { relKey: line.relKey, dest, limit: 8 });
      return `
        <div class="pt-3 space-y-2">
          <div class="text-[11px] font-extrabold uppercase tracking-wider" style="color: var(--accent);">Najbliższe kursy → ${pkpEsc(dest)} • ${pkpEsc(ref.name)}</div>
          ${rows.length ? rows.map(pkpRowCard).join('') : `<div class="p-4 text-center text-xs font-bold opacity-65">Brak kursów w tym kierunku w najbliższych godzinach.</div>`}
        </div>`;
    }

    function openPkpLineStopBoard(line, stopName, dest) {
      const stop = line.stops.find(s => s.name === stopName);
      if (!stop) return;
      pkpShowDrawer(stopName, () => {
        const rows = pkpRows(stop.pkpId, { relKey: line.relKey, dest, limit: 12 });
        return `
          <div class="flex items-center justify-between gap-2 pb-1">
            <div class="flex gap-1.5">
              <span class="px-3 py-1 rounded-full text-xs font-extrabold border-2" style="background: var(--accent); color: var(--accent-fg); border-color: var(--border-main);">Na żywo</span>
              <button onclick="openPkpTimetable(${stop.pkpId}, 0)" class="px-3 py-1 rounded-full text-xs font-extrabold border-2" style="border-color: var(--border-main);">Rozkład wg daty</button>
            </div>
            <button onclick="openPkpStationBoard(${stop.pkpId})" class="text-xs font-extrabold underline" style="color:var(--accent)">Wszystkie pociągi ↗</button>
          </div>
          <div class="text-[11px] font-bold opacity-70">Relacja ${pkpEsc(line.dirA)} ⇄ ${pkpEsc(line.dirB)} • kierunek → ${pkpEsc(dest)}</div>
          <div class="space-y-2">
            ${rows.length ? rows.map(pkpRowCard).join('') : `<div class="p-5 text-center text-xs font-bold opacity-65">Brak kursów tej relacji w tym kierunku w najbliższych godzinach.</div>`}
          </div>`;
      }, true);
    }

    // ---------- ekran główny: najbliższe stacje + puls kolei ----------
    function renderHomePkp() {
      const el = document.getElementById('home-pkp-nearby');
      if (!el) return;
      if (!PKP.stations.length) {
        el.innerHTML = PKP.error
          ? `<div class="text-xs font-bold" style="color:#f59e0b;">Tryb demo – ${pkpEsc(PKP.error)}</div><div class="text-[11px] opacity-70">Ustaw PKP_API_KEY i uruchom server.py, żeby zobaczyć stacje i pociągi na żywo.</div>`
          : `<div class="text-xs font-bold opacity-70">Łączenie z PKP PLK…</div>`;
        return;
      }
      pkpRecomputeStations();
      const now = pkpNow();
      const act = VEHICLES_LIVE.filter(v => v.kind === 'train' && pkpIsActive(v, now));
      const late = act.filter(v => v.delayMin > 0);
      const avg = act.length ? Math.round(act.reduce((s, v) => s + Math.max(0, v.delayMin), 0) / act.length) : 0;
      const worst = [...act].sort((a, b) => b.delayMin - a.delayMin)[0];
      const nb = pkpNearby();
      const row = st => {
        const next = pkpRows(st.id, { limit: 1 })[0];
        const nextTxt = next
          ? `${pkpHm(next.t)} → ${pkpEsc(next.last ? next.v.origin : next.v.destination)}${next.v.delayMin > 0 ? ` <span style="color:#f15b4c">+${next.v.delayMin}</span>` : ''}`
          : 'brak odjazdów w danych';
        return `<button onclick="openPkpStationBoard(${st.id})" class="w-full flex items-center justify-between gap-2 text-left py-1.5">
          <div class="min-w-0"><div class="text-xs font-extrabold truncate">${pkpEsc(st.name)}</div>
          <div class="text-[10px] opacity-65 font-semibold">${pkpFmtKm(st.distKm)} • ${pkpEsc(st.region)}</div></div>
          <div class="text-[11px] mono font-bold text-right shrink-0">${nextTxt}</div></button>`;
      };
      el.className = 'tactile-card p-3.5 space-y-2';
      el.innerHTML = `
        <div class="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold mono">
          <span class="px-2 py-0.5 rounded-full border" style="background: var(--accent-soft); color: var(--accent); border-color: var(--border-main);">${act.length} w trasie</span>
          <span class="px-2 py-0.5 rounded-full border" style="border-color: var(--border-main);">śr. opóźnienie ${avg} min</span>
          ${worst && worst.delayMin > 0 ? `<span class="px-2 py-0.5 rounded-full border" style="border-color:#f15b4c; color:#f15b4c;">${pkpEsc(worst.line)} +${worst.delayMin}</span>` : ''}
          <span class="opacity-55">${late.length} spóźnionych</span>
        </div>
        <div class="divide-y" style="border-color: var(--border-main);">
          ${nb.elb.map(row).join('')}
          ${nb.gda.length ? `<div class="pt-1.5 text-[10px] font-extrabold uppercase tracking-wider opacity-60">Gdańsk</div>${nb.gda.map(row).join('')}` : ''}
        </div>
        ${PKP.geoError ? `<div class="text-[10px] font-bold" style="color:#f59e0b;">${pkpEsc(PKP.geoError)}</div>` : ''}
        ${PKP.error ? `<div class="text-[10px] font-bold" style="color:#f59e0b;">Dane z pamięci podręcznej – ${pkpEsc(PKP.error)}</div>` : ''}
        <div class="text-[10px] opacity-55 font-semibold">Pozycje pociągów są szacowane z rozkładu i opóźnień${PKP.quota && PKP.quota.hourly ? ` • limit PLK: ${pkpEsc(PKP.quota.hourly)}/h, ${pkpEsc(PKP.quota.daily)}/dzień` : ''}</div>`;
    }

    // ---------- mapa: stacje, trasa wybranego pociągu ----------
    function pkpInitMapLayers() {
      PKP.mapReady = true;
      const empty = { type: 'FeatureCollection', features: [] };
      map.addSource('pkp-stations', { type: 'geojson', data: empty });
      map.addLayer({ id: 'pkp-stations-halo', type: 'circle', source: 'pkp-stations',
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 8, 4.5, 14, 10], 'circle-color': '#ffffff', 'circle-opacity': 0.92 } });
      map.addLayer({ id: 'pkp-stations-dot', type: 'circle', source: 'pkp-stations',
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 8, 2.8, 14, 6.5],
          'circle-color': ['case', ['>', ['get', 'traffic'], 0], '#059669', '#9ca3af'],
          'circle-stroke-width': 1.5, 'circle-stroke-color': '#064e3b' } });
      map.addSource('pkp-route', { type: 'geojson', data: empty });
      map.addLayer({ id: 'pkp-route-line', type: 'line', source: 'pkp-route', filter: ['==', ['geometry-type'], 'LineString'],
        paint: { 'line-color': '#10b981', 'line-width': 4, 'line-opacity': 0.85 } });
      map.addLayer({ id: 'pkp-route-stops', type: 'circle', source: 'pkp-route', filter: ['==', ['geometry-type'], 'Point'],
        paint: { 'circle-radius': 4, 'circle-color': ['case', ['get', 'passed'], '#9ca3af', '#10b981'], 'circle-stroke-width': 1.5, 'circle-stroke-color': '#ffffff' } });

      map.on('click', 'pkp-stations-dot', e => {
        const f = e.features && e.features[0];
        if (!f) return;
        const id = f.properties.id;
        if (PKP.popup) PKP.popup.remove();
        PKP.popup = new maplibregl.Popup({ offset: 10, closeButton: true })
          .setLngLat(f.geometry.coordinates)
          .setHTML(`<div style="font-family:inherit;color:#111;font-size:12px;font-weight:700;">${pkpEsc(f.properties.name)}<br><button onclick="closeMapOverlay(); openPkpStationBoard(${id})" style="margin-top:4px;color:#047857;font-weight:800;text-decoration:underline;">Tablica odjazdów →</button></div>`)
          .addTo(map);
      });
      map.on('mouseenter', 'pkp-stations-dot', () => { map.getCanvas().style.cursor = 'pointer'; });
      map.on('mouseleave', 'pkp-stations-dot', () => { map.getCanvas().style.cursor = ''; });
      map.on('click', e => {
        if (Date.now() - PKP.routeSetAt < 400) return;
        const hit = map.queryRenderedFeatures(e.point, { layers: ['pkp-stations-dot'] });
        if (!hit.length) pkpClearRoute();
      });
      pkpUpdateMapStations();
    }

    function pkpUpdateMapStations() {
      if (!PKP.mapReady || typeof map === 'undefined' || !map.getSource('pkp-stations')) return;
      const withTraffic = PKP.stations.some(s => s.traffic > 0);
      map.getSource('pkp-stations').setData({
        type: 'FeatureCollection',
        features: PKP.stations.filter(s => s.lat != null && (!withTraffic || s.traffic > 0)).map(s => ({
          type: 'Feature', geometry: { type: 'Point', coordinates: [s.lng, s.lat] },
          properties: { id: s.id, name: s.name, traffic: s.traffic || 0 }
        }))
      });
    }

    function pkpHighlightRoute(v) {
      if (!PKP.mapReady || !map.getSource('pkp-route')) return;
      PKP.routeSetAt = Date.now();
      const now = pkpNow();
      const pts = v.route.filter(s => s.la != null);
      const feats = [{ type: 'Feature', geometry: { type: 'LineString', coordinates: pts.map(s => [s.lo, s.la]) }, properties: {} }];
      pts.forEach(s => feats.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [s.lo, s.la] }, properties: { passed: (s.ed ?? s.ea) < now } }));
      map.getSource('pkp-route').setData({ type: 'FeatureCollection', features: feats });
    }

    function pkpClearRoute() {
      if (PKP.mapReady && map.getSource('pkp-route')) map.getSource('pkp-route').setData({ type: 'FeatureCollection', features: [] });
    }

    function pkpFly(where) {
      if (!state.mapInitialized) return;
      if (where === 'elb') map.flyTo({ center: [PKP_HUB_ELBLAG.lng, PKP_HUB_ELBLAG.lat], zoom: 12.3 });
      else map.flyTo({ center: [PKP_HUB_GDANSK.lng, PKP_HUB_GDANSK.lat], zoom: 11.4 });
    }

    // ---------- karta pojazdu: dodatki dla pociągów ----------
    function pkpDelayLabel(v) {
      if (v.cancelled) return { text: 'ODWOŁANY', bg: '#ef4444' };
      if (v.delayMin > 0) return { text: `+${v.delayMin} min`, bg: '#f15b4c' };
      if (v.delayMin < 0) return { text: `${v.delayMin} min`, bg: '#38bdf8' };
      return { text: 'Planowo', bg: '#44b383' };
    }

    function pkpPace(v) {
      if (!state.userPos) return null;
      const now = pkpNow();
      let best = null;
      v.route.forEach(s => {
        const dep = s.ed ?? s.ea;
        if (s.la == null || dep == null || dep < now) return;
        const d = getDistanceMeters(state.userPos.lat, state.userPos.lng, s.la, s.lo);
        if (!best || d < best.d) best = { s, d, dep };
      });
      if (!best || best.d > 8000) return null;
      const walk = Math.ceil(best.d / 75);
      const left = Math.floor((best.dep - now) / 60000);
      const diff = left - walk;
      const where = `${best.s.n}${best.s.pl ? `, peron ${best.s.pl}` : ''}`;
      if (diff >= 3) return { text: `Zdążysz na: ${where} (${walk} min pieszo, ${diff} min zapasu)`, color: '#10b981' };
      if (diff >= 0) return { text: `Przyspiesz: ${where} (zapas tylko ${diff} min)`, color: '#f59e0b' };
      return { text: `Nie zdążysz pieszo na: ${where} (potrzeba ${walk} min, odjazd za ${Math.max(left, 0)})`, color: '#ef4444' };
    }

    function pkpTrainInfoHtml(v) {
      const dl = pkpDelayLabel(v);
      const nxt = v.route.find(s => s.n === v.nextStop) || v.route[v.route.length - 1];
      return `
        ${v.cancelled ? `<div class="p-2.5 border-2 text-xs font-extrabold" style="background:#ef444422; color:#ef4444; border-color:#ef4444; border-radius: var(--radius-lg);">Ten pociąg jest oznaczony jako odwołany.</div>` : ''}
        <div class="p-3 border-2 text-xs space-y-1" style="border-color: var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
          <div class="flex justify-between"><span class="opacity-70 font-semibold">Relacja</span><b>${pkpEsc(v.origin)} → ${pkpEsc(v.destination)}</b></div>
          <div class="flex justify-between"><span class="opacity-70 font-semibold">Przewoźnik</span><b>${pkpEsc(pkpCarrierName(v.carrier))}</b></div>
          ${v.trainName ? `<div class="flex justify-between"><span class="opacity-70 font-semibold">Nazwa pociągu</span><b>${pkpEsc(v.trainName)}</b></div>` : ''}
          <div class="flex justify-between"><span class="opacity-70 font-semibold">Następna stacja (${pkpEsc(nxt.n)})</span><b class="mono">${pkpHm(nxt.pa ?? nxt.pd)} → ${pkpHm(nxt.ea ?? nxt.ed)}${nxt.pl ? ` • p.${pkpEsc(nxt.pl)}` : ''}</b></div>
          <div class="text-[10px] opacity-60 pt-1">Pozycja szacowana (linia prosta między stacjami z rozkładu i opóźnień) — PKP PLK nie udostępnia GPS pociągów.</div>
        </div>`;
    }

    function pkpUpdateOpenModal() {
      const id = state.openVehicleId;
      if (!id || document.getElementById('vehicle-modal').classList.contains('hidden')) return;
      const v = VEHICLES_LIVE.find(x => x.id === id);
      if (!v || v.kind !== 'train') return;
      const set = (i, t) => { const e = document.getElementById(i); if (e) e.textContent = t; };
      set('vm-current', v.currentStop);
      set('vm-speed', `${v.speedKmh} km/h`);
      set('vm-next', v.nextStop);
      set('vm-eta', `${v.etaMinutes} min`);
      const pr = document.getElementById('vm-progress');
      if (pr) pr.style.width = `${v.progressPct}%`;
      const dl = pkpDelayLabel(v), de = document.getElementById('vm-delay');
      if (de) { de.textContent = dl.text; de.style.background = dl.bg; }
    }

    // ---------- tick: płynny ruch pociągów + odświeżanie ----------
    setInterval(() => {
      if (!PKP.loaded) return;
      const now = pkpNow();
      let changed = false;
      VEHICLES_LIVE.forEach(v => {
        if (v.kind !== 'train') return;
        pkpRefresh(v, now);
        const act = pkpIsActive(v, now);
        if (act !== v._act) { v._act = act; changed = true; }
        const m = vehicleMarkers.get(v.id);
        if (m && v.hasPos) m.setLngLat([v.lng, v.lat]);
      });
      if (changed && state.mapInitialized) renderMapMarkers();
      pkpUpdateOpenModal();
    }, 1500);

    setInterval(() => { if (!document.hidden) syncPkpLive(false); }, 60000);
    setInterval(() => { if (!document.hidden) { renderHomePkp(); pkpRerenderLiveDrawer(); } }, 20000);

        function newsOperator(n) {
      return n.operator || (n.src === 'pkp' ? 'PKP' : n.src === 'pks' ? 'PKS' : 'ZKM');
    }

    function setNews(src, items) {
      state.liveNews = [...items.map(i => ({ ...i, src })), ...state.liveNews.filter(n => n.src !== src)];
      updateAlertStrip();
    }

    function updateAlertStrip() {
      const n = state.liveNews;
      const first = n.find(x => newsOperator(x) === 'ZKM') || n[0];
      document.getElementById('alert-strip-text').textContent = first ? (first.message || first.title) : 'Brak aktywnych komunikatów';
      document.getElementById('alert-strip-badge').textContent = n.length ? `LIVE (${n.length}) →` : 'Info →';
            // odświeżaj tylko wtedy, gdy okno komunikatów jest teraz WIDOCZNE
      const gm = document.getElementById('generic-modal');
      if (gm && !gm.classList.contains('hidden') && document.getElementById('alerts-root')) {
        openAlertsModal();
      }
    }

    async function syncZkmNews() {
      try {
        const res = await fetch(`${API_BASE}/api/zkm/news`, { cache: 'no-store' });
        const p = await res.json();
        if (Array.isArray(p.news) && (p.ok || p.news.length)) setNews('zkm', p.news);
      } catch (e) {
        console.warn('Brak połączenia z /api/zkm/news:', e);
      }
    }

    async function syncLiveZkmData(forceRefresh = false) {
      const apiBase = window.location.protocol.startsWith('http') ? '' : 'http://127.0.0.1:8000';

      // 1. Pobieranie komunikatów ZKM na żywo
      await syncZkmNews();

      // 2. Pobieranie pełnej listy przystanków ZKM Elbląg na żywo z serwera Pythona
      try {
        const url = forceRefresh ? `${apiBase}/api/zkm/stops?refresh=true` : `${apiBase}/api/zkm/stops`;
        const resStops = await fetch(url);
        if (resStops.ok) {
          const payload = await resStops.json();
          if (payload.ok && Array.isArray(payload.stops) && payload.stops.length > 0) {
            const liveZkmStops = payload.stops.map(st => {
              const polesArr = Array.isArray(st.poles) ? st.poles : [];
              const typesLabel = Array.isArray(st.types) ? st.types.join(' / ') : 'Autobus';
              return {
                name: st.name,
                operators: ['ZKM'],
                dist: typesLabel + (polesArr.length > 1 ? ` • ${polesArr.length} słupki` : ''),
                poles: polesArr
              };
            });

            STOPS_CATALOG = [...BASE_REGIONAL_STOPS, ...liveZkmStops];

            const allNames = new Set([
              ...LINES_DATA.flatMap(l => l.stops.map(s => s.name)),
              ...STOPS_CATALOG.map(s => s.name)
            ]);
            ALL_KNOWN_STOPS.length = 0;
            ALL_KNOWN_STOPS.push(...Array.from(allNames).sort((a, b) => a.localeCompare(b, 'pl')));

            state.liveStopsLoaded = true;
            state.liveStopsError = null;

            // Jeśli szuflada przystanków jest aktualnie otwarta, odśwież ją od razu
            const resultsContainer = document.getElementById('stops-list-results');
            if (resultsContainer) {
              const currentQuery = document.getElementById('stops-search-input')?.value || '';
              resultsContainer.innerHTML = buildStopsListHtml(currentQuery);
            }
          }
        }
      } catch (e) {
        state.liveStopsError = 'Brak połączenia z serwerem Python (port 8000)';
        console.warn('Brak połączenia z /api/zkm/stops:', e);
      }

      // 3. PKP PLK na żywo (stacje Elbląg + Gdańsk, pociągi, relacje, utrudnienia)
      await syncPkpLive(forceRefresh);
    }

    function openWalletModal() {
      openGenericModal(`
        <div class="flex items-center justify-between">
          <h3 class="text-base font-extrabold">Wspólny Portfel Biletowy</h3>
          <button onclick="closeGenericModal()" class="tactile-btn w-8 h-8 rounded-full flex items-center justify-center">✕</button>
        </div>
        <div class="p-4 border-2 text-center space-y-2" style="border-color:var(--border-main); background: var(--bg-elevated); border-radius: var(--radius-lg);">
          <div class="text-xs font-bold uppercase opacity-75">Bilet 2x Normalny • ZKM Elbląg</div>
          <div class="mx-auto w-28 h-28 rounded-xl bg-white p-2 flex items-center justify-center text-black font-mono text-[10px] font-bold border-2 border-black">
            [KOD QR KONTROLI]<br/>ELB-2026-9941
          </div>
          <div class="text-xs font-extrabold text-emerald-500">Ważny jeszcze 38 min • Zsynchronizowano</div>
        </div>
      `);
    }

    function openSettingsModal() {
      openGenericModal(`
        <div class="flex items-center justify-between">
          <h3 class="text-base font-extrabold">Ustawienia & Personalizacja</h3>
          <button onclick="closeGenericModal()" class="tactile-btn w-8 h-8 rounded-full flex items-center justify-center">✕</button>
        </div>
        <div class="space-y-3 text-xs">
          <div>
            <label class="block font-bold mb-1">Imię w stylu Dispatch (np. Szymon)</label>
            <input id="inp-name-railfan" type="text" value="${state.userNameRailfan}" class="w-full p-2.5 border-2 bg-transparent font-bold" style="border-color:var(--border-main); border-radius: 12px;" />
          </div>
          <div>
            <label class="block font-bold mb-1">Imię w stylu Pusheen (np. Wiktoria)</label>
            <input id="inp-name-pusheen" type="text" value="${state.userNamePusheen}" class="w-full p-2.5 border-2 bg-transparent font-bold" style="border-color:var(--border-main); border-radius: 12px;" />
          </div>
          <div>
            <label class="block font-bold mb-1">Własny link do GIF-a/obrazka Pusheena (opcjonalnie)</label>
            <input id="inp-pusheen-url" type="url" placeholder="https://.../pusheen.gif" value="${state.customPusheenUrl}" class="w-full p-2.5 border-2 bg-transparent font-medium" style="border-color:var(--border-main); border-radius: 12px;" />
          </div>
          <div class="text-[11px] opacity-70">Ustawienia, motyw, kolekcja taboru oraz szybkie trasy zapisują się automatycznie w pamięci przeglądarki (localStorage).</div>
          <button onclick="saveSettings()" class="tactile-btn w-full py-2.5 font-extrabold" style="background:var(--accent); color:var(--accent-fg);">
            Zapisz zmiany
          </button>
        </div>
      `);
    }

    function saveSettings() {
      state.userNameRailfan = document.getElementById('inp-name-railfan').value || 'Szymon';
      state.userNamePusheen = document.getElementById('inp-name-pusheen').value || 'Wiktoria';
      state.customPusheenUrl = document.getElementById('inp-pusheen-url').value.trim();
      savePersistedState();
      updateThemeUI();
      if (state.mapInitialized) renderMapMarkers();
      closeGenericModal();
    }

    function openGenericModal(html) {
      document.getElementById('generic-modal-body').innerHTML = html;
      document.getElementById('generic-modal').classList.remove('hidden');
    }

    function closeGenericModal() {
      document.getElementById('generic-modal').classList.add('hidden');
    }

    // ==========================================
    // BOOTSTRAP
    // ==========================================
    loadPersistedState();
    injectStaticIcons();
    updateThemeUI();
    renderHomeFavorites();
    renderHomePkp();

    setInterval(() => { if (!document.hidden) syncZkmNews(); }, 30000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) syncZkmNews(); });
    // przystanki: jeśli pierwsze pobranie się nie udało, ponawiaj co minutę
    setInterval(() => { if (!state.liveStopsLoaded && !document.hidden) syncLiveZkmData(false); }, 60000);
    syncLiveZkmData();