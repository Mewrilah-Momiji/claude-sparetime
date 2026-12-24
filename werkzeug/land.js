// Erzeugt atlas/land.js aus der Datei land-110m.json des npm-Pakets world-atlas (Natural Earth, gemeinfrei).
// Aufruf: node werkzeug/land.js pfad/zu/land-110m.json
const fs = require('fs'), path = require('path');
const { projiziere } = require('../atlas/projektion.js');
const topo = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const { scale: [sx, sy], translate: [tx, ty] } = topo.transform;
const boegen = topo.arcs.map(bogen => {
  let x = 0, y = 0;
  return bogen.map(([dx, dy]) => [(x += dx) * sx + tx, (y += dy) * sy + ty]);
});
const ring = ids => ids.flatMap((id, i) => {
  const punkte = id < 0 ? [...boegen[~id]].reverse() : boegen[id];
  return i ? punkte.slice(1) : punkte;
});
// Ringe über die Datumsgrenze hinweg fortsetzen, sonst laufen Striche quer über die Karte.
const abwickeln = r => {
  let plus = 0;
  const glatt = r.map(([lon, lat], i) => {
    if (i) { const sprung = lon - r[i - 1][0]; if (sprung > 180) plus -= 360; else if (sprung < -180) plus += 360; }
    return [lon + plus, lat];
  });
  const mitte = glatt.reduce((s, p) => s + p[0], 0) / glatt.length;
  const schub = mitte < -180 ? 360 : mitte > 200 ? -360 : 0;
  return glatt.map(([lon, lat]) => [lon + schub, lat]);
};
const flaechen = topo.objects.land.geometries.flatMap(g => g.type === 'Polygon' ? [g.arcs] : g.arcs);
const d = flaechen
  .map(f => f.map(r => abwickeln(ring(r))))
  .filter(f => Math.max(...f[0].map(p => p[1])) > -60) // ohne Antarktis
  .map(f => f.map(r => 'M' + r.map(p => projiziere(...p).map(n => n.toFixed(1)).join(' ')).join('L') + 'Z').join(''))
  .join('');
fs.writeFileSync(path.join(__dirname, '../atlas/land.js'), `const LAND = '${d}';\n`);
console.log(`${flaechen.length} Flächen, ${d.length} Zeichen`);
