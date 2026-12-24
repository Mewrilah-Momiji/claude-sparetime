// Erzeugt atlas/vorschau.png, das Bild für geteilte Links (1200 × 630).
// Aufruf: node werkzeug/vorschau.js   (braucht Playwright mit Chromium)
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const seite = await browser.newPage({ viewport: { width: 1200, height: 630 }, locale: 'en-US', colorScheme: 'light', reducedMotion: 'reduce' });
  await seite.goto('file://' + path.join(__dirname, '../atlas/index.html#komorebi'));
  await seite.addStyleTag({ content: '.blatt,.themen,.zoom,#umschalter,.unten{display:none!important}.buehne{display:block;height:630px}.karte{height:630px!important}.kopf{padding:36px 44px 20px}h1{font-size:56px;white-space:nowrap}' });
  await seite.evaluate(() => dispatchEvent(new Event('resize')));
  await seite.evaluate(() => document.fonts.ready);
  await seite.evaluate(() => document.getElementById('welt').click());
  await seite.waitForTimeout(500);
  await seite.screenshot({ path: path.join(__dirname, '../atlas/vorschau.png') });
  await browser.close();
})();
