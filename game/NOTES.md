# Hikayat Melaka: notes for review

All story text is in `data/dialogue.js` (Malay + English side by side). I am not a native speaker, so please have these checked before you submit.

## Wording to check with a native Malay speaker
- **Register of the court.** The Sultan says *beta* (I), *engkau* (you) and *bermula hari ini... beta namakan pendekar Melaka*. The Bendahara says *patik* (your servant) and *Daulat Tuanku*. Please confirm the pronouns, the formal register and the closing blessing are right.
- **`Ampun Tuanku, patik menjunjung...`**: the usual court opening. Check the verb *menjunjung* (to carry on one's head, i.e. to present with honour).
- **`Songket ini kutenun selama tiga bulan`**: "three months" is invented for the story, not historical.
- **Trade words** (`WORDS` in `data/dialogue.js`): *untung, timbang, tawar, benang emas, kotak cendana, minyak wangi*. Check that these are the natural everyday terms for these things.
- **Pantun** (carved on the wall): *Pisang emas dibawa belayar...*. This is a traditional verse. Please confirm the exact wording and the rhyme (a-b-a-b), and that it is correctly attributed as folk verse.
- **Asal nama Melaka**: the wording of the legend lines, and the Sultan's founding words *"Yang kecil pun berani menentang yang kuat"*. This is a paraphrase of the legend, not a quotation from the Sejarah Melayu.
- **Ambient lines** (`AMBIENT`): short and simple, but please check for natural phrasing.

## Foreign greetings (kept short and in data, `fl:` fields)
- **Hokkien:** "Lí hó!" (Hello), written without tone marks.
- **Gujarati:** "Kem cho?" (How are you?), written in Latin script.
- **Arabic:** "As-salamu ʿalaykum!" and "Shukran!". The reply in Malay is "Waalaikumussalam".

Please check these with native speakers. I did not add non-Latin scripts to the dialogue boxes on purpose, to avoid errors. The stall signs show a few characters as decoration only.

## Historical and cultural choices to double-check
- The setting is Melaka around 1450. Parameswara founded Melaka in about 1400. The Sultan is deliberately unnamed.
- The "Chinese junk", the "Arab dhow" and the Gujarati merchants reflect Melaka's trade, but the exact ship shapes are stylised.
- **Shoes off at the steps** and **waiting to be called** are customs I modelled on Malay etiquette. The royal protocol is simplified.
- **The wayang kulit shadow play** is drawn as simple silhouettes. It is meant as a respectful, simplified retelling.
- The Sultan and the court are treated formally throughout, and there is no comic portrayal.

## Known limits
- I could not test performance on a real GPU. See the main report.
- Audio is procedural (WebAudio) and has not been heard by me, only wired up.
- Touch controls are in place but not tested on a phone.
