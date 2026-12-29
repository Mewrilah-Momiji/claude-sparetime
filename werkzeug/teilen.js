// Erzeugt für jedes Wort eine kleine Seite zum Teilen (wort/de/…, wort/en/…, wort/es/…, wort/fr/…) und ein Vorschaubild (wort/bild/…).
// Aufruf: node werkzeug/teilen.js            alle Seiten, dazu Bilder, die noch fehlen
//         node werkzeug/teilen.js komorebi   zusätzlich das Bild dieses Wortes neu
// Nur die Bilder brauchen Playwright mit Chromium.
const fs = require('fs'), path = require('path'), vm = require('vm');
const WURZEL = path.join(__dirname, '..'), ADRESSE = 'https://mewrilah-momiji.github.io/claude-sparetime/';
const lies = (datei, name) => vm.runInNewContext(`${fs.readFileSync(path.join(WURZEL, 'atlas', datei), 'utf8')}\n${name};`);
const WOERTER = lies('woerter.js', 'WOERTER'), FASSUNGEN = { en: lies('englisch.js', 'ENGLISCH'), es: lies('spanisch.js', 'SPANISCH'), fr: lies('franzoesisch.js', 'FRANZOESISCH') };
const NAMEN = { de: 'Wörter-Atlas', en: 'Atlas of Words', es: 'Atlas de palabras', fr: 'Atlas des mots' };
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
// Ein eigenes Bild gibt es nur, wenn das Wort anders geschrieben wird als im Deutschen, und bei gleicher Schreibung nur eines.
function bild(w, sprache) {
  const wort = FASSUNGEN[sprache]?.[w.id]?.wort;
  if (!wort) return `${w.id}.jpg`;
  return `${w.id}-${FASSUNGEN.en[w.id]?.wort === wort ? 'en' : sprache}.jpg`;
}

function seite(w, sprache) {
  const e = { ...w, ...FASSUNGEN[sprache]?.[w.id] };
  const name = NAMEN[sprache];
  const datei = `wort/bild/${bild(w, sprache)}`;
  const titel = esc(`${e.wort}: ${e.sinn}`), text = esc(`${e.sprache}. ${e.text}`), ziel = `../../atlas/?sprache=${sprache}#${w.id}`;
  return `<!DOCTYPE html>
<html lang="${sprache}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titel}</title>
<meta name="description" content="${text}">
<meta property="og:site_name" content="${name}">
<meta property="og:type" content="article">
<meta property="og:title" content="${titel}">
<meta property="og:description" content="${text}">
<meta property="og:url" content="${ADRESSE}wort/${sprache}/${w.id}.html">
<meta property="og:image" content="${ADRESSE}${fs.existsSync(path.join(WURZEL, datei)) ? datei : 'atlas/vorschau.png'}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('${ziel}');</script>
<noscript><meta http-equiv="refresh" content="0; url=${ziel}"></noscript>
</head>
<body><h1>${esc(e.wort)}</h1><p>${esc(e.sinn)}</p><p><a href="${ziel}">${name}</a></p></body>
</html>
`;
}

async function male(auftraege) {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  for (const sprache of Object.keys(NAMEN)) {
    const offen = auftraege.filter(a => a.sprache === sprache);
    if (!offen.length) continue;
    const p = await browser.newPage({ viewport: { width: 1200, height: 630 }, locale: sprache, colorScheme: 'light', reducedMotion: 'reduce' });
    await p.goto('file://' + path.join(WURZEL, 'atlas/index.html'));
    await p.addStyleTag({ content: '.blatt,.themen,.zoom,#umschalter,.unten{display:none!important}.buehne{display:block;height:630px}.karte{height:630px!important}.kopf{padding:34px 48px 26px;align-items:baseline;justify-content:start;gap:32px}h1{font-size:104px;white-space:nowrap;letter-spacing:-.03em}#urschrift{font-size:56px;font-weight:500;white-space:nowrap}' });
    await p.evaluate(() => document.fonts.ready);
    for (const { w, datei } of offen) {
      await p.evaluate(({ id, wort, schrift }) => new Promise(fertig => {
        location.hash = id;
        document.getElementById('urschrift')?.remove();
        const h = document.getElementById('titel');
        h.textContent = wort;
        if (schrift) h.insertAdjacentHTML('afterend', `<span id="urschrift">${schrift}</span>`);
        h.style.fontSize = '';
        const platz = 1104 - (schrift ? document.getElementById('urschrift').offsetWidth + 32 : 0);
        if (h.scrollWidth > platz) h.style.fontSize = `${Math.floor(104 * platz / h.scrollWidth)}px`;
        setTimeout(fertig, 120);
      }), { id: w.id, wort: FASSUNGEN[sprache]?.[w.id]?.wort || w.wort, schrift: w.schrift });
      await p.screenshot({ path: datei, type: 'jpeg', quality: 72 });
    }
    await p.close();
  }
  await browser.close();
}

module.exports = { WOERTER, NAMEN, seite };
if (require.main === module) (async () => {
  for (const o of [...Object.keys(NAMEN), 'bild']) fs.mkdirSync(path.join(WURZEL, 'wort', o), { recursive: true });
  const neu = process.argv.slice(2), auftraege = [];
  for (const w of WOERTER) for (const sprache of Object.keys(NAMEN)) {
    const datei = path.join(WURZEL, 'wort/bild', bild(w, sprache));
    if (auftraege.some(a => a.datei === datei)) continue;
    if (neu.includes(w.id) || !fs.existsSync(datei)) auftraege.push({ w, sprache, datei });
  }
  if (auftraege.length) await male(auftraege);
  for (const w of WOERTER) for (const sprache of Object.keys(NAMEN)) fs.writeFileSync(path.join(WURZEL, 'wort', sprache, `${w.id}.html`), seite(w, sprache));
  console.log(`${WOERTER.length * Object.keys(NAMEN).length} Seiten geschrieben, ${auftraege.length} Bilder gemalt.`);
})();
