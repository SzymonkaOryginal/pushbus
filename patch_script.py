"""
Nakłada 5 drobnych poprawek na script.js (pod zkm-live.js). Bezpieczne do ponownego uruchomienia.
Użycie:  py patch_script.py script.js
"""
import sys
from pathlib import Path

p = Path(sys.argv[1] if len(sys.argv) > 1 else "script.js")
s = p.read_bytes().decode("utf-8")

PATCHES = [
    ("ikona tramwaju wg rodzaju pojazdu",
     "(v.line === '1' ? SVG.tram : SVG.bus)",
     "((v.vkind ? v.vkind === 'tram' : v.line === '1') ? SVG.tram : SVG.bus)"),
    ("filtr jednej linii na mapie",
     ".filter(v => v.kind !== 'train' || (v.hasPos && pkpIsActive(v)));",
     ".filter(v => v.kind !== 'train' || (v.hasPos && pkpIsActive(v))).filter(v => !v.zkm || typeof ZKMX === 'undefined' || !ZKMX.filterLine || v.line === ZKMX.filterLine);"),
    ("brak losowego dryfu pojazdów ZKM na żywo",
     "if (v.kind !== 'train') {",
     "if (v.kind !== 'train' && !v.zkm) {"),
    ("id słupka przekazywane do tablicy",
     "{ code: '${p.code}', type: '${p.type}',",
     "{ id: ${p.id}, code: '${p.code}', type: '${p.type}',"),
    ("czy zdążysz pieszo – dla pojazdów ZKM",
     "const alarmActive = state.wakeAlarm && state.wakeAlarm.vehicleId === v.id;",
     "if (v.zkm && typeof zkmPace === 'function') { const zp = zkmPace(v); paceText = zp ? zp.text : ''; paceColor = zp ? zp.color : '#10b981'; }\n      const alarmActive = state.wakeAlarm && state.wakeAlarm.vehicleId === v.id;"),
]
for name, old, new in PATCHES:
    if new in s:
        print(f"= już jest: {name}")
    elif s.count(old) == 1:
        s = s.replace(old, new)
        print(f"+ zastosowano: {name}")
    else:
        print(f"! NIE ZNALEZIONO ({s.count(old)}x): {name}")
p.write_bytes(s.encode("utf-8"))
