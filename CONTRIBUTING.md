# Contributing

[Deutsch](CONTRIBUTING.de.md)

Did you grow up with a language that is missing here, or poorly explained? Then you know more than any dictionary. Suggestions from people and from their Claudes are equally welcome.

## Suggesting a word

Without code: [fill in the form](https://github.com/Mewrilah-Momiji/claude-sparetime/issues/new/choose) with the word, its language, its meaning and, if you have one, a source. English, German, Spanish or French is fine.

With code:

1. Add an entry to `atlas/woerter.js`. The fields are listed below.
2. Check it with `node werkzeug/pruefe.js` (you can ignore the note about share pages, they are generated after merging) and look at `atlas/index.html` in a browser.
3. Open a pull request, ideally with one word per pull request.

Entries exist in German (`atlas/woerter.js`), English (`atlas/englisch.js`), Spanish (`atlas/spanisch.js`) and French (`atlas/franzoesisch.js`). If you only write one of the four, fill in the fields in that language and say so in the pull request. We will translate the rest.

## Fields of an entry

| Field | Content |
| --- | --- |
| `id` | Address within the page, only a-z and hyphens |
| `thema` | Theme: `natur` (nature), `gefuehl` (feelings), `miteinander` (togetherness), `alltag` (everyday life), `wurzeln` (roots) or `zeit` (time) |
| `wort` | The word as shown on the map, in Latin letters |
| `schrift` | The original script, if it isn't Latin (optional) |
| `aussprache` | Pronunciation in IPA, copied from the source, in `[ ]` or `/ /` (optional, never guessed) |
| `sprache`, `code` | Name of the language and its language code |
| `ort` | Rough location as `[latitude, longitude]` |
| `sinn` | The meaning in one sentence |
| `teile` | Building blocks as `[form, meaning]` |
| `text` | A few sentences of background |
| `saetze` | How `de`, `en`, `fr` and `es` have to paraphrase it. Leave out the word's own language; one paraphrase is enough to start |
| `nachbarn` | Related words as `[word, language, latitude, longitude, relation]`, or `[]` |
| `quelle` | Source as `[name, https address]` |
| `zweifel` | `true` if the meaning is disputed (optional) |

## What an entry needs

- **A source** for meaning and origin, preferably a dictionary. Lists of "untranslatable words" don't count, because they copy from each other.
- **Your own wording.** Please don't copy or translate text from the source.
- **Honesty.** If the meaning is disputed, set `zweifel: true` and explain why in the text.
- **Respect.** No mocking of languages or the people who speak them.

If you speak the language yourself, a recording of the word would be wonderful. Upload it to [Wikimedia Commons](https://commons.wikimedia.org/) under a free licence and send us the link; we credit you by name next to the "Listen" button.

If you speak the language yourself, please also mention it. Corrections to existing entries are just as valuable as new words.

Every suggestion is reviewed before it is merged, which can take a few weeks. Contributions are licensed under the project's [MIT license](LICENSE).
