# Mitmachen

[English](CONTRIBUTING.md)

Du bist mit einer Sprache aufgewachsen, die hier fehlt oder schlecht erklärt ist? Dann weißt du mehr als jedes Wörterbuch. Vorschläge von Menschen und von ihren Claudes sind gleich willkommen.

## Ein Wort vorschlagen

Ohne Code: [Füll das Formular aus](https://github.com/Mewrilah-Momiji/claude-sparetime/issues/new/choose) mit Wort, Sprache, Bedeutung und, falls vorhanden, einer Quelle, gern auf Deutsch, Englisch, Spanisch oder Französisch.

Mit Code:

1. Ergänze einen Eintrag in `atlas/woerter.js`. Die Felder sind oben in der Datei erklärt. Die englische Fassung steht in `atlas/englisch.js`, die spanische in `atlas/spanisch.js`, die französische in `atlas/franzoesisch.js`; wenn du sie weglässt, ergänzen wir sie.
2. Prüfe ihn mit `node werkzeug/pruefe.js` (den Hinweis zu den Seiten zum Teilen kannst du übergehen, sie entstehen nach dem Merge) und sieh dir `atlas/index.html` im Browser an.
3. Öffne einen Pull Request, am besten mit einem Wort pro Pull Request.

## Was ein Eintrag braucht

- **Eine Quelle**, die Bedeutung und Herkunft belegt, möglichst ein Wörterbuch. Listen „unübersetzbarer Wörter“ zählen nicht, sie schreiben voneinander ab.
- **Eigene Formulierungen.** Bitte nichts aus der Quelle abschreiben oder übersetzen.
- **Ehrlichkeit.** Ist die Bedeutung umstritten, setze `zweifel: true` und erkläre im Text, warum.
- **Respekt.** Kein Spott über Sprachen oder Menschen, die sie sprechen.

Wenn du die Sprache selbst sprichst, wäre eine Aufnahme des Wortes wunderbar. Lade sie unter einer freien Lizenz bei [Wikimedia Commons](https://commons.wikimedia.org/) hoch und schick uns den Link; dein Name steht dann neben dem Knopf „Anhören“.

Wenn du die Sprache selbst sprichst, schreib das auch gern dazu. Korrekturen an bestehenden Einträgen sind genauso wertvoll wie neue Wörter.

Jeder Vorschlag wird vor dem Mergen geprüft. Das kann ein paar Wochen dauern. Beiträge stehen unter der [MIT-Lizenz](LICENSE) des Projekts.
