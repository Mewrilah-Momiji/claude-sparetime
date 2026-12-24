// Prüft alle Einträge in atlas/woerter.js auf Vollständigkeit.
// Aufruf: node werkzeug/pruefe.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const quelltext = fs.readFileSync(path.join(__dirname, '../atlas/woerter.js'), 'utf8');
const WOERTER = vm.runInNewContext(quelltext + '\nWOERTER;');
const fehler = [], ids = new Set();
const text = t => typeof t === 'string' && t.trim() !== '';
const punkt = (breite, laenge) => Math.abs(breite) <= 90 && Math.abs(laenge) <= 180;

for (const [i, w] of WOERTER.entries()) {
  const pruefe = (ok, meldung) => { if (!ok) fehler.push(`${w.id || `Eintrag ${i + 1}`}: ${meldung}`); };
  pruefe(/^[a-z]+(-[a-z]+)*$/.test(w.id), 'id darf nur a-z und Bindestriche enthalten');
  pruefe(!ids.has(w.id), 'id ist doppelt');
  ids.add(w.id);
  for (const feld of ['wort', 'sprache', 'code', 'sinn', 'text']) pruefe(text(w[feld]), `${feld} fehlt`);
  pruefe(w.ort?.length === 2 && punkt(...w.ort), 'ort braucht [Breite, Länge]');
  pruefe(w.teile?.length > 0 && w.teile.every(t => t.length === 2 && t.every(text)), 'teile braucht Paare [Form, Bedeutung]');
  const saetze = Object.entries(w.saetze || {});
  pruefe(saetze.length > 0 && saetze.every(([c, s]) => ['de', 'en', 'fr', 'es'].includes(c) && text(s)), 'saetze braucht Texte für de, en, fr oder es');
  pruefe(Array.isArray(w.nachbarn) && w.nachbarn.every(n => n.length === 5 && [n[0], n[1], n[4]].every(text) && punkt(n[2], n[3])), 'nachbarn braucht [Wort, Sprache, Breite, Länge, Beziehung]');
  pruefe(w.quelle?.length === 2 && text(w.quelle[0]) && /^https:\/\//.test(w.quelle[1]), 'quelle braucht [Name, https-Adresse]');
}
if (fehler.length) {
  console.error(fehler.join('\n'));
  process.exit(1);
}
console.log(`${WOERTER.length} Wörter geprüft, alles vollständig.`);
