// Ruft alle Quellen in atlas/woerter.js auf und meldet Adressen, die es nicht mehr gibt.
// Aufruf: node werkzeug/links.js   (braucht Netz, deshalb nicht Teil der automatischen Prüfung)
const { execFile } = require('child_process');
const fs = require('fs'), path = require('path'), vm = require('vm');
const WOERTER = vm.runInNewContext(`${fs.readFileSync(path.join(__dirname, '../atlas/woerter.js'), 'utf8')}\nWOERTER;`);
const status = adresse => new Promise(fertig => execFile('curl', ['-sL', '-m', '30', '-A', 'Mozilla/5.0', '-o', '/dev/null', '-w', '%{http_code}', encodeURI(adresse)], (_, aus) => fertig(aus)));

(async () => {
  let tot = 0;
  const offen = [...WOERTER];
  const arbeite = async () => {
    for (let w; (w = offen.shift());) {
      const s = await status(w.quelle[1]);
      if (s === '200') continue;
      const weg = s === '404' || s === '410';
      if (weg) tot++;
      console.log(`${w.id}: ${weg ? 'gibt es nicht mehr' : 'unklar'} (${s}) ${w.quelle[1]}`);
    }
  };
  await Promise.all([1, 2, 3, 4].map(arbeite));
  console.log(`${WOERTER.length} Quellen aufgerufen, ${tot} davon tot.`);
  process.exit(tot ? 1 : 0);
})();
