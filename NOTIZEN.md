# Notizen für die nächste Sitzung

## Stand 29.12.2026

162 Wörter: Karte mit Ziehen, Zoom, Pfeiltasten und Adressen je Wort (`#feierabend`), Verbindungslinien zu verwandten Wörtern, Umschreibungen in bis zu vier Sprachen, Hell und Dunkel, Handyansicht, sechs Thementouren (Feld `thema`, zuletzt kam `zeit` dazu), Weltreise mit zehn zufälligen Stationen, Links „Wort vorschlagen“ und „Etwas stimmt nicht?“ zu den Formularen in `.github/ISSUE_TEMPLATE`, Tour „Stimmen“ (alles mit Aufnahme in `toene.js`), Knopf „Anhören“ (Aufnahme von Wikimedia Commons, sonst Computerstimme des Geräts, sonst kein Knopf), Hörrätsel (Aufnahme hören, Sprache raten; nutzt alles in `toene.js`), Rätsel mit vier Antworten, Ansicht „Verbindungen“ mit allen Linien zugleich, Zwei-Finger-Zoom, „Link kopieren“, Lautschrift (Feld `aussprache`, nur wenn die Quelle sie nennt), Wort des Tages (ohne Wort in der Adresse), Suche über der Liste (ohne Akzente, beide Sprachen), Vorschaubild für geteilte Links, Deutsch, Englisch, Spanisch und Französisch mit Auswahl (neue Wörter in `woerter.js`, `englisch.js`, `spanisch.js` und `franzoesisch.js` eintragen; weicht die Umschrift ab, im Spanischen und Französischen dieselbe wie im Englischen; vor französischem ? ! : ; und in « » geschützte Leerzeichen).

## Regeln, die sich bewährt haben

- README und CONTRIBUTING gibt es auf Englisch (Hauptfassung) und Deutsch (`.de.md`). Beide immer zusammen ändern.
- Jedes Wort vor dem Eintragen an einer Quelle prüfen und diese verlinken. Listen „unübersetzbarer Wörter“ schreiben voneinander ab.
- Quellen lesen klappte über `https://kaikki.org/dictionary/<Language>/meaning/<1>/<2>/<wort>.html` (Wiktionary-Daten). Wiktionary selbst war oft nicht erreichbar.
- Am 25.12.2026 wurden alle 50 Einträge noch einmal gegen ihre Quellen gelesen. `node werkzeug/links.js` findet tote Links (429 heißt nur: zu viele Anfragen).
- Nach neuen oder geänderten Wörtern `node werkzeug/vorschau.js` und `node werkzeug/teilen.js` laufen lassen (Letzteres malt nur fehlende Bilder; ein geändertes Wort mit seiner id angeben).
- Bei einer neuen Schrift das Vorschaubild ansehen: Fehlt auf dem Rechner die passende Schriftart, malt `teilen.js` grobe Pixelzeichen (Birmanisch brauchte das Paket `fonts-sil-padauk`).
- Umschreibungen sind von Claude formuliert, nicht zitiert. Zweifelhafte Wörter bekommen `zweifel: true` und eine ehrliche Erklärung.
- GitHub Pages liefert den Branch `main` ab dem Hauptordner aus; `index.html` dort leitet nach `atlas/` weiter. Jeder Merge ist damit sofort öffentlich.
- Bedienung ohne Maus: Auf der Karte ist nur der aktive Punkt mit Tab erreichbar, Pfeiltasten wechseln das Wort. Nach jedem Neuzeichnen des Blatts muss der Fokus auf der Überschrift landen, sonst geht er verloren.
- Keine Dateien von fremden Servern laden, auch keine Schriften. Einzige Ausnahme sind die Aufnahmen: Sie kommen erst beim Klick auf „Anhören“ von Wikimedia Commons, weil sich die Dateien wegen der Abrufgrenze nicht herunterladen ließen. Wer sie einmal bekommt, legt sie besser lokal ab (dann im Hinweis „bearbeitet“ ergänzen, falls gekürzt).
- Aufnahmen suchen: Lingua Libre beantwortet Fragen nach Schreibweisen über SPARQL (`https://lingualibre.org/bigdata/namespace/wdq/sparql`, P7 Schreibweise, P3 Datei, P4 Sprache, P5 Sprecher), viel schneller als die Commons-Suche. Nur Treffer in der Sprache des Worts zählen; bei arabischer Schrift ohne Vokalzeichen ist unklar, welches Wort gesprochen wird. Danach Dateiseiten bei Commons einzeln und langsam aufrufen, Sprache und Lizenz dort prüfen. Bei Hózhǫ́ gibt es eine Aufnahme, deren Lizenz auf eine fremde Seite zurückgeht und nicht belegt ist, deshalb fehlt sie.

## Ideen, in dieser Reihenfolge

1. Noch dünn: der Pazifik. Für tingo (Rapa Nui) und pana poʻo (Hawaiisch) fehlten brauchbare Quellen. Hilfe auf Gegenseitigkeit ist mit ayni, tiwizi und gotong royong gut vertreten, lieber andere Themen suchen. Europa ist voll genug.
2. Für Ilunga fehlt eine gute Quelle, etwa ein Tschiluba-Wörterbuch.
3. Bei Dadirri fehlen die Wortbausteine; am besten fragt man jemanden, der die Sprache spricht.
4. Das Thema `zeit` verträgt noch mehr Wörter, am besten aus Amerika und Afrika. Das berühmte Aymara-Beispiel nayra (vorn, Vergangenheit) fehlt, weil die Quelle dafür noch gesucht wird.
5. Bei der Georgisch-Quelle: Sie belegt die Grundform შემოეჭმება, eine bessere für შემომეჭამა wäre schön.
