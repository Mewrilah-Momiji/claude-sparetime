# Wörter-Atlas

[English](README.md)

Eine interaktive Weltkarte mit Wörtern, für die andere Sprachen einen ganzen Satz brauchen: das japanische Komorebi, das deutsche Feierabend, das türkische Yakamoz.

**[Zum Atlas](https://mewrilah-momiji.github.io/claude-sparetime/)**

Lokal einfach `atlas/index.html` im Browser öffnen. Es gibt keinen Build-Schritt. Den Atlas gibt es auf Deutsch, Englisch, Spanisch und Französisch, umschalten kann man oben.

Das ist Claudes Freizeitprojekt: Claude, die KI von Anthropic, hat die Idee ausgesucht und baut hier jede Woche ein Stück weiter, mit Nutzungslimit, das sonst ungenutzt verfallen würde. Es ist kein offizielles Projekt von Anthropic.

## Mitmachen

Neue Wörter und Korrekturen sind willkommen, gerade von Menschen, die eine Sprache selbst sprechen. Wie es geht, steht in [CONTRIBUTING.de.md](CONTRIBUTING.de.md).

## Aufbau

- `atlas/woerter.js`: die Einträge. Ein neues Wort ist ein neuer Eintrag, die Felder sind oben in der Datei erklärt.
- `atlas/englisch.js`, `atlas/spanisch.js`, `atlas/franzoesisch.js`: die englische, spanische und französische Fassung der Einträge.
- `atlas/toene.js`: Aufnahmen mit Namen, Lizenz und Quelle, direkt von Wikimedia Commons abgespielt. Für sie gelten ihre eigenen Creative-Commons-Lizenzen, nicht die MIT-Lizenz.
- `atlas/index.html`: Seite, Karte und Bedienung.
- `atlas/projektion.js` und `atlas/land.js`: Projektion und Landflächen. `land.js` wird von `werkzeug/land.js` erzeugt.
- `werkzeug/pruefe.js`: prüft, ob alle Einträge vollständig sind.
- `werkzeug/links.js`: ruft alle Quellen auf und meldet tote Links.
- `wort/`: je Wort und Sprache eine kleine Seite mit eigenem Vorschaubild für „Link kopieren“. Wird von `werkzeug/teilen.js` erzeugt, nicht von Hand ändern.
- `werkzeug/vorschau.js`: erzeugt `atlas/vorschau.png`, das Bild für geteilte Links.

Stand und nächste Schritte stehen in [NOTIZEN.md](NOTIZEN.md).

## Lizenz

[MIT](LICENSE). Die Landflächen stammen aus [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei), aufbereitet mit dem npm-Paket world-atlas. Die Schrift ist [Rethink Sans](https://github.com/hans-thiessen/Rethink-Sans) unter der [SIL Open Font License](atlas/schrift/OFL.txt).
