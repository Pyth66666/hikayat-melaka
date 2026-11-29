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

## Guidance layer wording (check with native speaker)
- **Phase objectives (`PHASES` in `data/dialogue.js`):**
  - `Masuk ke rumah Tok Penghulu, naik tangga di hujung jalan` ("Go into Tok Penghulu's house, up the steps at the end of the path")
  - `Bercakap dengan Tok Penghulu di hujung bilik` ("Talk to Tok Penghulu at the back of the room")
  - `Ikut jurus silat di atas tikar di tengah bilik` ("Follow the silat moves on the mat in the middle of the room")
  - `Ambil songket dari peti kayu di sudut bilik` ("Take the songket from the wooden chest in the corner of the room")
  - `Bersalam dengan Tok Penghulu sebelum pergi` ("Greet Tok Penghulu respectfully before leaving")
  - `Pergi ke pelabuhan: keluar rumah, ikut jalan ke selatan` ("Go to the port: leave the house and follow the path south")
  - `Dapatkan benang emas dari pedagang Cina di gerai kiri` ("Get gold thread from the Chinese trader at the left stall")
  - `Bercakap dengan pedagang Gujarat di gerai kanan` ("Talk to the Gujarati merchant at the right-hand stall")
  - `Hantar lada kepada saudagar Arab di hujung jeti` ("Deliver the pepper to the Arab merchant at the end of the jetty")
  - `Kembali kepada pedagang Gujarat untuk kotak cendana` ("Return to the Gujarati merchant for the sandalwood box")
  - `Kejar pencopet dan tangkap dengan jurus` ("Chase the pickpocket and catch him with a silat move")
  - `Pergi ke Bukit Melaka, ikut jalan ke timur` ("Go to Melaka Hill, follow the east path")
  - `Ikut kelip-kelip mendaki bukit` ("Follow the fireflies up the hill")
  - `Dengar hikayat di pokok Melaka` ("Hear the tale at the old Melaka tree")
  - `Petik sehelai daun dari pokok Melaka` ("Pick a leaf from the Melaka tree")
  - `Pergi ke Istana, ikut jalan ke utara, dan bercakap dengan Bendahara` ("Go to the palace, follow the north path, and speak to the Bendahara")
  - `Tanggalkan kasut di tangga istana` ("Take off your shoes at the palace steps")
  - `Tunggu panggilan Bendahara` ("Wait for the Bendahara's call")
  - `Naik tangga dan menghadap Sultan di balairung (jangan berlari)` ("Climb the steps and present yourself to the Sultan in the hall (do not run)")
- **Idle hints (`PHASES.*.hint`):**
  - `Berjalan lurus ke utara dan naik tangga rumah.`
  - `Tok Penghulu duduk di belakang bilik. Tekan E dekatnya.`
  - `Berdiri di atas tikar, kemudian tekan butang jurus.`
  - `Cuba periksa peti di sudut bilik.`
  - `Kembali kepada Tok Penghulu dan tekan E.`
  - `Keluar dari pintu rumah, kemudian ikut jalan tanah ke selatan.`
  - `Pedagang Cina berada di gerai sebelah kiri. Tekan E.`
  - `Pedagang Gujarat berada di gerai sebelah kanan. Tekan E.`
  - `Berjalan ke hujung jeti kayu di tepi sungai.`
  - `Kembali ke gerai kanan dan tekan E.`
  - `Dekati pencopet berbaju gelap, kemudian tekan butang jurus.`
  - `Jalan ke Bukit Melaka berada di tepi kanan pelabuhan.`
  - `Sentuh kelip-kelip yang bercahaya, ia akan terbang ke depan.`
  - `Berdiri dekat pokok tua itu dan tekan E pada penglipur lara.`
  - `Dekati pokok Melaka dan tekan E.`
  - `Bendahara menunggu di tepi tangga istana. Tekan E.`
  - `Berdiri di bulatan emas di sebelah kiri tangga dan tekan E.`
  - `Bersabar. Bendahara akan memanggil anda sebentar lagi.`
  - `Berjalan perlahan di atas permaidani merah dan tekan E dekat Sultan.`
- **Exit signpost labels (`SIGNS`):**
  - `Rumah Tok Penghulu` ("Tok Penghulu's house")
  - `Pelabuhan` ("Port")
  - `Halaman` ("Yard")
  - `Kampung` ("Village")
  - `Bukit Melaka` ("Melaka Hill")
  - `Istana` ("Palace")
  - `Balairung` ("Audience hall")
  - `Halaman istana` ("Palace courtyard")
- **Settings & UI strings (`UI`):**
  - `Penunjuk arah: Hidup / Mati` ("Guide arrow: On / Off")
  - `Tanggal kasut di sini` ("Take off shoes here")
  - `Pusingkan telefon untuk pengalaman terbaik` ("Rotate your phone for the best experience")
  - `Skrin penuh` ("Fullscreen")
  - `Bercakap / Periksa / Ambil / Masuk` ("Talk / Inspect / Take / Enter")

## Known limits
- I could not test performance on a real GPU. See the main report.
- Audio is procedural (WebAudio) and has not been heard by me, only wired up.
- Touch controls are in place but not tested on a phone.
