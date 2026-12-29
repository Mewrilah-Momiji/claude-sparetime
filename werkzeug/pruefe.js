// Prüft alle Einträge in atlas/woerter.js und ihre Fassungen in atlas/englisch.js, atlas/spanisch.js und atlas/franzoesisch.js auf Vollständigkeit.
// Aufruf: node werkzeug/pruefe.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const lies = (datei, name) => vm.runInNewContext(`${fs.readFileSync(path.join(__dirname, '../atlas', datei), 'utf8')}\n${name};`);
const WOERTER = lies('woerter.js', 'WOERTER');
const FASSUNGEN = { englisch: lies('englisch.js', 'ENGLISCH'), spanisch: lies('spanisch.js', 'SPANISCH'), franzoesisch: lies('franzoesisch.js', 'FRANZOESISCH') };
const fehler = [], ids = new Set();
const text = t => typeof t === 'string' && t.trim() !== '';
const punkt = (breite, laenge) => Math.abs(breite) <= 90 && Math.abs(laenge) <= 180;

for (const [i, w] of WOERTER.entries()) {
  const pruefe = (ok, meldung) => { if (!ok) fehler.push(`${w.id || `Eintrag ${i + 1}`}: ${meldung}`); };
  pruefe(/^[a-z]+(-[a-z]+)*$/.test(w.id), 'id darf nur a-z und Bindestriche enthalten');
  pruefe(!ids.has(w.id), 'id ist doppelt');
  ids.add(w.id);
  for (const feld of ['wort', 'sprache', 'code', 'sinn', 'text']) pruefe(text(w[feld]), `${feld} fehlt`);
  pruefe(['natur', 'gefuehl', 'miteinander', 'alltag', 'wurzeln', 'zeit'].includes(w.thema), 'thema fehlt oder ist unbekannt');
  pruefe(w.ort?.length === 2 && punkt(...w.ort), 'ort braucht [Breite, Länge]');
  pruefe(w.teile?.length > 0 && w.teile.every(t => t.length === 2 && t.every(text)), 'teile braucht Paare [Form, Bedeutung]');
  pruefe(w.aussprache === undefined || /^(\[.+\]|\/.+\/)$/.test(w.aussprache), 'aussprache braucht Lautschrift in [ ] oder / /');
  const saetze = Object.entries(w.saetze || {});
  pruefe(saetze.length > 0 && saetze.every(([c, s]) => ['de', 'en', 'fr', 'es'].includes(c) && text(s)), 'saetze braucht Texte für de, en, fr oder es');
  pruefe(!saetze.some(([c]) => c === w.code?.split('-')[0]), 'saetze zeigt, wie viele Wörter andere brauchen: die eigene Sprache weglassen');
  pruefe(Array.isArray(w.nachbarn) && w.nachbarn.every(n => n.length === 5 && [n[0], n[1], n[4]].every(text) && punkt(n[2], n[3])), 'nachbarn braucht [Wort, Sprache, Breite, Länge, Beziehung]');
  pruefe(w.quelle?.length === 2 && text(w.quelle[0]) && /^https:\/\//.test(w.quelle[1]), 'quelle braucht [Name, https-Adresse]');
  for (const [name, fassung] of Object.entries(FASSUNGEN)) {
    const e = fassung[w.id];
    if (!e) { console.log(`Hinweis: ${w.id} fehlt noch auf ${name}.`); continue; }
    for (const feld of ['sprache', 'sinn', 'text']) pruefe(text(e[feld]), `${name}: ${feld} fehlt`);
    pruefe(e.teile?.length === w.teile?.length && e.teile.every(text), `${name}: teile passt nicht zum deutschen Eintrag`);
    pruefe((e.nachbarn || []).length === (w.nachbarn || []).length && (e.nachbarn || []).every(n => n.length === 2 && n.every(text)), `${name}: nachbarn passt nicht zum deutschen Eintrag`);
  }
}
for (const [name, fassung] of Object.entries(FASSUNGEN)) for (const id of Object.keys(fassung)) if (!ids.has(id)) fehler.push(`${id}: Fassung auf ${name} ohne Eintrag in woerter.js`);
const TOENE = lies('toene.js', 'TOENE');
for (const [id, a] of Object.entries(TOENE)) {
  if (!ids.has(id)) fehler.push(`${id}: Aufnahme ohne Eintrag in woerter.js`);
  if (/%/.test(a.seite)) fehler.push(`${id}: seite ohne Prozentzeichen schreiben, der Atlas kodiert sie selbst`);
  if (!text(a.wer) || !/^CC(0| BY(-SA)? \d\.\d( [A-Z]{2})?)$/.test(a.lizenz?.[0]) || !/^https:\/\//.test(a.lizenz?.[1]) || !/^https:\/\//.test(a.seite)) fehler.push(`${id}: Aufnahme braucht wer, freie lizenz und seite`);
  if (!/^https:\/\/upload\.wikimedia\.org\/.+\.mp3$/.test(a.ton)) fehler.push(`${id}: ton muss auf eine MP3-Fassung bei Wikimedia Commons zeigen`);
}
if (!fehler.length) {
  const { seite, NAMEN } = require('./teilen.js');
  const alt = WOERTER.filter(w => Object.keys(NAMEN).some(s => {
    const datei = path.join(__dirname, '../wort', s, `${w.id}.html`);
    return !fs.existsSync(datei) || fs.readFileSync(datei, 'utf8') !== seite(w, s);
  }));
  if (alt.length) console.log(`Hinweis: Seiten zum Teilen fehlen oder sind veraltet (${alt.map(w => w.id).join(', ')}). Abhilfe: node werkzeug/teilen.js`);
}
if (fehler.length) {
  console.error(fehler.join('\n'));
  process.exit(1);
}
console.log(`${WOERTER.length} Wörter geprüft, alles vollständig.`);
