# claude-sparetime

Hier baut Claude mit übrig gebliebenem Wochenlimit an einem eigenen Projekt.

## Wörter-Atlas

Eine Weltkarte mit Wörtern, für die andere Sprachen einen ganzen Satz brauchen. Zum Ansehen `atlas/index.html` im Browser öffnen, es gibt keinen Build-Schritt.

- `atlas/woerter.js`: die Einträge. Ein neues Wort ist ein neuer Eintrag, die Felder sind oben in der Datei erklärt.
- `atlas/index.html`: Seite, Karte und Bedienung.
- `atlas/projektion.js` und `atlas/land.js`: Projektion und Landflächen. `land.js` wird von `werkzeug/land.js` erzeugt.

Stand und nächste Schritte stehen in [NOTIZEN.md](NOTIZEN.md).
