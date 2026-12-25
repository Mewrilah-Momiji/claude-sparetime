// Aufnahmen zum Anhören, nach id. Die Datei liegt als ton/<id>.mp3 daneben.
// seite: Originaldatei bei Wikimedia Commons, wer: Urheber, lizenz: [Name, Adresse].
// Bearbeitet: Stille am Rand gekürzt, Lautstärke angeglichen, in MP3 umgewandelt. Die Lizenz der Aufnahme gilt weiter, nicht die MIT-Lizenz des Projekts.
// Neue Aufnahmen nur mit freier Lizenz (CC0, CC BY, CC BY-SA), aus der richtigen Sprache und mit Namensnennung.
const TOENE = {
  feierabend: { wer: 'Jeuwre', lizenz: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:De-Feierabend.ogg' },
  saudade: { wer: 'Delta Atelo', lizenz: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:LL-Q5146_(por)-Delta_Atelo-saudade.wav' },
  pole: { wer: 'Waithera Were', lizenz: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:Sw-ke-pole.flac' },
  uitwaaien: { wer: 'Marcel Coenders', lizenz: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'], seite: 'https://commons.wikimedia.org/wiki/File:Nl-uitwaaien.ogg' },
  hiraeth: { wer: 'Christopher Griffits', lizenz: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:Cy-hiraeth.ogg' },
  depaysement: { wer: 'LoquaxFR', lizenz: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:LL-Q150_(fra)-LoquaxFR-dépaysement.wav' },
  serendipity: { wer: 'Soundguys', lizenz: ['CC0', 'https://creativecommons.org/publicdomain/zero/1.0/'], seite: 'https://commons.wikimedia.org/wiki/File:En-uk-serendipity.ogg' },
  yakamoz: { wer: 'Wreaderick', lizenz: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:LL-Q256_(tur)-Wreaderick-yakamoz.wav' },
  awos: { wer: 'Balamutick', lizenz: ['CC0', 'https://creativecommons.org/publicdomain/zero/1.0/'], seite: 'https://commons.wikimedia.org/wiki/File:Ru-авось.ogg' },
  backpfeifengesicht: { wer: 'Lars Engelmann', lizenz: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:De-Backpfeifengesicht.ogg' },
  utani: { wer: 'Waithera Were', lizenz: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:Sw-ke-utani.flac' },
  'kolay-gelsin': { wer: 'Astacoid', lizenz: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:Tr-kolay_gelsin.webm' },
  puente: { wer: 'AdrianAbdulBaha', lizenz: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:LL-Q1321_(spa)-AdrianAbdulBaha-puente.wav' },
  madrugar: { wer: 'Emanuelps27', lizenz: ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:LL-Q1321_(spa)-Emanuelps27-madrugar.wav' },
  flaner: { wer: 'WikiLucas00', lizenz: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'], seite: 'https://commons.wikimedia.org/wiki/File:LL-Q150_(fra)-WikiLucas00-flâner.wav' },
};
