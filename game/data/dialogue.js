// All story text lives here: Malay (ms) with English (en). Optional `fl` = a foreign greeting {t, lang, en}.
// Anything marked REVIEW is wording to be checked by a native speaker (also listed in NOTES.md).
// Effects (fx): give, take, word, legend, secret, custom, step, flag, start, end, play

export const WORDS = {
  salam:      { ms: 'salam', en: 'greeting; to greet with respect' },
  jurus:      { ms: 'jurus', en: 'a set move in silat' },
  silat:      { ms: 'silat', en: 'Malay martial art' },
  songket:    { ms: 'songket', en: 'cloth woven with gold or silver thread' },
  benang:     { ms: 'benang emas', en: 'gold thread' },
  kotak:      { ms: 'kotak cendana', en: 'sandalwood box' },
  attar:      { ms: 'minyak wangi', en: 'perfume oil (attar)' },
  untung:     { ms: 'untung', en: 'profit; good fortune' },
  timbang:    { ms: 'timbang', en: 'to weigh' },
  tawar:      { ms: 'tawar', en: 'to bargain' },
  pelanduk:   { ms: 'pelanduk', en: 'mouse deer' },
  kelip:      { ms: 'kelip-kelip', en: 'firefly' },
  istana:     { ms: 'istana', en: 'palace' },
  balairung:  { ms: 'balairung', en: 'audience hall' },
  daulat:     { ms: 'daulat', en: 'royal majesty; "long live"' },
  ampun:      { ms: 'ampun, Tuanku', en: 'pardon, Your Majesty' },
  kucing:     { ms: 'kucing', en: 'cat' },
  enggang:    { ms: 'enggang', en: 'hornbill' },
  pantun:     { ms: 'pantun', en: 'traditional Malay verse' },
  kasut:      { ms: 'kasut', en: 'shoes' }
};

export const LEGENDS = {
  melaka: { title: 'Asal nama Melaka', en: 'How Melaka got its name',
    ms: 'Parameswara berehat di bawah pokok Melaka. Seekor pelanduk menendang anjingnya ke dalam sungai. Baginda berkata, "Yang kecil pun berani." Maka dibinanya negeri di situ.',
    enText: 'Parameswara rested beneath the Melaka tree. A mouse deer kicked his dog into the river. He said, "Even the small are brave." So he built his city there.' }
};

export const SECRETS = {
  kucing:  { title: 'Kucing kampung', en: 'The village cat', ms: 'Seekor kucing yang manja menyukai gosokan di kepala.', enText: 'A friendly cat that loves a scratch on the head.' },
  enggang: { title: 'Burung enggang', en: 'The hornbill', ms: 'Enggang bertenggek di pokok kelapa. Burung ini dihormati dalam cerita Melayu.', enText: 'A hornbill perches on the coconut palm. The bird is honoured in Malay tales.' },
  pantun:  { title: 'Pantun di dinding', en: 'The carved pantun',
    ms: 'Pisang emas dibawa belayar,\nMasak sebiji di atas peti;\nHutang emas boleh dibayar,\nHutang budi dibawa mati.',
    enText: 'Golden bananas carried on a voyage, one ripens on top of the chest; a debt of gold can be repaid, a debt of kindness is carried to the grave.' },
  tebing:  { title: 'Tebing sungai', en: 'The river lookout', ms: 'Dari tebing ini, Sungai Melaka berkilau seperti benang perak.', enText: 'From this bank the Melaka river glitters like a silver thread.' }
};

// Objective text per quest phase (see quest.js phase()): says WHAT to do and WHERE. `hint` shows after 45 s without progress.
export const PHASES = {
  enter_house: { ms: 'Masuk ke rumah Tok Penghulu, naik tangga di hujung jalan', en: "Go into Tok Penghulu's house, up the steps at the end of the path",
    hint: { ms: 'Berjalan lurus ke utara dan naik tangga rumah.', en: 'Walk straight north and climb the steps of the house.' } },
  talk_elder: { ms: 'Bercakap dengan Tok Penghulu di hujung bilik', en: 'Talk to Tok Penghulu at the back of the room',
    hint: { ms: 'Tok Penghulu duduk di belakang bilik. Tekan E dekatnya.', en: 'Tok Penghulu sits at the back of the room. Press E near him.' } },
  practice: { ms: 'Ikut jurus silat di atas tikar di tengah bilik', en: 'Follow the silat moves on the mat in the middle of the room',
    hint: { ms: 'Berdiri di atas tikar, kemudian tekan butang jurus.', en: 'Stand on the mat, then press a move button.' } },
  chest: { ms: 'Ambil songket dari peti kayu di sudut bilik', en: 'Take the songket from the wooden chest in the corner of the room',
    hint: { ms: 'Cuba periksa peti di sudut bilik.', en: 'Try checking the chest in the corner of the room.' } },
  salam: { ms: 'Bersalam dengan Tok Penghulu sebelum pergi', en: 'Greet Tok Penghulu respectfully before leaving',
    hint: { ms: 'Kembali kepada Tok Penghulu dan tekan E.', en: 'Go back to Tok Penghulu and press E.' } },
  to_port: { ms: 'Pergi ke pelabuhan: keluar rumah, ikut jalan ke selatan', en: 'Go to the port: leave the house and follow the path south',
    hint: { ms: 'Keluar dari pintu rumah, kemudian ikut jalan tanah ke selatan.', en: 'Leave through the door, then follow the dirt path south.' } },
  cn: { ms: 'Dapatkan benang emas dari pedagang Cina di gerai kiri', en: 'Get gold thread from the Chinese trader at the left stall',
    hint: { ms: 'Pedagang Cina berada di gerai sebelah kiri. Tekan E.', en: 'The Chinese trader is at the left-hand stall. Press E.' } },
  gu1: { ms: 'Bercakap dengan pedagang Gujarat di gerai kanan', en: 'Talk to the Gujarati merchant at the right-hand stall',
    hint: { ms: 'Pedagang Gujarat berada di gerai sebelah kanan. Tekan E.', en: 'The Gujarati merchant is at the right-hand stall. Press E.' } },
  ar: { ms: 'Hantar lada kepada saudagar Arab di hujung jeti', en: 'Deliver the pepper to the Arab merchant at the end of the jetty',
    hint: { ms: 'Berjalan ke hujung jeti kayu di tepi sungai.', en: 'Walk to the end of the wooden jetty by the river.' } },
  gu2: { ms: 'Kembali kepada pedagang Gujarat untuk kotak cendana', en: 'Return to the Gujarati merchant for the sandalwood box',
    hint: { ms: 'Kembali ke gerai kanan dan tekan E.', en: 'Go back to the right-hand stall and press E.' } },
  thief: { ms: 'Kejar pencopet dan tangkap dengan jurus', en: 'Chase the pickpocket and catch him with a silat move',
    hint: { ms: 'Dekati pencopet berbaju gelap, kemudian tekan butang jurus.', en: 'Get close to the pickpocket in the dark shirt, then press a move button.' } },
  leave_port: { ms: 'Pergi ke Bukit Melaka, ikut jalan ke timur', en: 'Go to Melaka Hill, follow the east path',
    hint: { ms: 'Jalan ke Bukit Melaka berada di tepi kanan pelabuhan.', en: 'The path to Melaka Hill is at the right-hand edge of the port.' } },
  fireflies: { ms: 'Ikut kelip-kelip mendaki bukit', en: 'Follow the fireflies up the hill',
    hint: { ms: 'Sentuh kelip-kelip yang bercahaya, ia akan terbang ke depan.', en: 'Touch the glowing firefly and it flies ahead.' } },
  legend: { ms: 'Dengar hikayat di pokok Melaka', en: 'Hear the tale at the old Melaka tree',
    hint: { ms: 'Berdiri dekat pokok tua itu dan tekan E pada penglipur lara.', en: 'Stand near the old tree and press E on the storyteller.' } },
  leaf: { ms: 'Petik sehelai daun dari pokok Melaka', en: 'Pick a leaf from the Melaka tree',
    hint: { ms: 'Dekati pokok Melaka dan tekan E.', en: 'Go up to the Melaka tree and press E.' } },
  bendahara: { ms: 'Pergi ke Istana, ikut jalan ke utara, dan bercakap dengan Bendahara', en: 'Go to the palace, follow the north path, and speak to the Bendahara',
    hint: { ms: 'Bendahara menunggu di tepi tangga istana. Tekan E.', en: 'The Bendahara waits beside the palace steps. Press E.' } },
  shoes: { ms: 'Tanggalkan kasut di tangga istana', en: 'Take off your shoes at the palace steps',
    hint: { ms: 'Berdiri di bulatan emas di sebelah kiri tangga dan tekan E.', en: 'Stand on the golden circle left of the steps and press E.' } },
  wait_call: { ms: 'Tunggu panggilan Bendahara', en: "Wait for the Bendahara's call",
    hint: { ms: 'Bersabar. Bendahara akan memanggil anda sebentar lagi.', en: 'Be patient. The Bendahara will call you shortly.' } },
  sultan: { ms: 'Naik tangga dan menghadap Sultan di balairung (jangan berlari)', en: 'Climb the steps and present yourself to the Sultan in the hall (do not run)',
    hint: { ms: 'Berjalan perlahan di atas permaidani merah dan tekan E dekat Sultan.', en: 'Walk slowly along the red carpet and press E near the Sultan.' } },
  end: { ms: 'Tamat', en: 'The End', hint: { ms: '', en: '' } }
};

// Labels on exit signs, key = "from>to", shown as "-> ms (en)"
export const SIGNS = {
  'kampung>house': { ms: 'Rumah Tok Penghulu', en: "Tok Penghulu's house" },
  'kampung>port': { ms: 'Pelabuhan', en: 'Port' },
  'house>kampung': { ms: 'Halaman', en: 'Yard' },
  'port>kampung': { ms: 'Kampung', en: 'Village' },
  'port>hill': { ms: 'Bukit Melaka', en: 'Melaka Hill' },
  'hill>port': { ms: 'Pelabuhan', en: 'Port' },
  'hill>istana': { ms: 'Istana', en: 'Palace' },
  'istana>hill': { ms: 'Bukit Melaka', en: 'Melaka Hill' },
  'istana>balairung': { ms: 'Balairung', en: 'Audience hall' },
  'balairung>istana': { ms: 'Halaman istana', en: 'Palace courtyard' }
};

// Silat move names and per-device hints (keyboard vs touch)
export const MOVES = [
  { ms: 'TANGKIS', en: 'block', kind: 0, key: { ms: 'tekan SPACE', en: 'press SPACE' }, touch: { ms: 'Tekan TANGKIS', en: 'Tap BLOCK' } },
  { ms: 'PUKULAN', en: 'strike', kind: 1, key: { ms: 'tahan W + SPACE', en: 'hold W + SPACE' }, touch: { ms: 'Tekan PUKULAN', en: 'Tap STRIKE' } },
  { ms: 'SEPAK', en: 'kick', kind: 2, key: { ms: 'tahan A atau D + SPACE', en: 'hold A or D + SPACE' }, touch: { ms: 'Tekan SEPAK', en: 'Tap KICK' } }
];

// Small UI strings
export const UI = {
  waiting: { ms: 'Tok Penghulu menunggu di dalam rumah.', en: 'Tok Penghulu is waiting inside the house.' },
  hint: { ms: 'Petunjuk', en: 'Hint' },
  guideLabel: { ms: 'Penunjuk arah', en: 'Guide arrow' },
  on: { ms: 'Hidup', en: 'On' }, off: { ms: 'Mati', en: 'Off' },
  settings: { ms: 'Tetapan', en: 'Settings' },
  rotate: { ms: 'Pusingkan telefon untuk pengalaman terbaik', en: 'Rotate your phone for the best experience' },
  fullscreen: { ms: 'Skrin penuh', en: 'Fullscreen' },
  ctx: { talk: 'Bercakap (Talk)', inspect: 'Periksa (Inspect)', take: 'Ambil (Take)', enter: 'Masuk (Enter)' }
};

// Conversations. Each NPC lists [{when, conv}] checked in order (see state.ok).
export const CONV = {
  // ---------- Mission 1: kampung ----------
  elder_intro: [
    { who: 'Tok Penghulu', ms: 'Assalamualaikum, anak muda. Masuklah.', en: 'Peace be upon you, young one. Come in.', fx: { word: 'salam' } },
    { who: 'Tok Penghulu', ms: 'Songket ini kutenun selama tiga bulan. Ia untuk Tuanku Sultan di Istana Melaka.', en: 'I wove this songket over three months. It is for His Majesty the Sultan at the Melaka palace.', fx: { word: 'songket' } },
    { who: 'Tok Penghulu', ms: 'Pendekar tidak membawa hadiah dengan tangan yang lemah. Berdirilah di atas tikar. Aku tunjukkan tiga jurus.', en: 'A warrior does not carry a gift with weak hands. Stand on the mat. I will show you three moves.', fx: { word: 'jurus', step: 1, start: 'practice' } }
  ],
  elder_practice: [
    { who: 'Tok Penghulu', ms: 'Berdiri di atas tikar. Ikut jurus yang kusebut.', en: 'Stand on the mat. Follow the move I call.', fx: { start: 'practice' } }
  ],
  practice_done: [
    { who: 'Tok Penghulu', ms: 'Baik! Tangan dan kakimu sudah mengingat. Silat bukan untuk bergaduh, tetapi untuk menjaga diri dan maruah.', en: 'Good! Your hands and feet remember. Silat is not for quarrels, but to protect oneself and one\'s dignity.', fx: { word: 'silat' } },
    { who: 'Tok Penghulu', ms: 'Sekarang, ambillah songket itu dari peti kayu di sudut sana.', en: 'Now, take the songket from the wooden chest in that corner.', fx: { step: 2 } }
  ],
  elder_chest_hint: [
    { who: 'Tok Penghulu', ms: 'Songket itu ada dalam peti kayu di sudut sana.', en: 'The songket is in the wooden chest in that corner.' }
  ],
  chest_songket: [
    { who: 'Peti kayu', ms: 'Di dalam peti, songket merah dengan sulaman benang emas terlipat kemas.', en: 'Inside the chest, a red songket with gold-thread patterns lies neatly folded.', fx: { give: 'songket', step: 3 } }
  ],
  chest_empty: [{ who: 'Peti kayu', ms: 'Peti ini sudah kosong.', en: 'The chest is empty now.' }],
  chest_early: [{ who: 'Peti kayu', ms: 'Selesaikan jurus Tok Penghulu dahulu.', en: "Finish Tok Penghulu's moves first." }],
  salam: [
    { who: 'Tok Penghulu', ms: 'Sebelum pergi, bersalamlah dengan orang tua. Itu adat kita.', en: 'Before you go, greet your elder properly. That is our custom.' },
    { who: 'Tok Penghulu', ms: 'Pergilah ke Pasar Kuala di pelabuhan. Songket ini memerlukan benang emas, kotak cendana dan minyak wangi. Semoga selamat.', en: 'Go to Pasar Kuala at the port. The gift needs gold thread, a sandalwood box and perfume oil. Safe journey.', fx: { custom: 'salam', step: 4, word: 'salam' } }
  ],
  elder_callback: [
    { who: 'Tok Penghulu', ms: 'Anak muda, tunggu dahulu!', en: 'Young one, wait!' },
    { who: 'Tok Penghulu', ms: 'Orang Melayu tidak pergi tanpa bersalam dengan orang tua. Marilah ke sini.', en: 'A Malay does not leave without greeting their elder. Come here.' }
  ],
  elder_after: [
    { who: 'Tok Penghulu', ms: 'Pergilah, anak muda. Doaku bersamamu.', en: 'Go, young one. My prayers go with you.' }
  ],
  house_exit_early: [{ who: 'Tok Penghulu', ms: 'Mahu ke mana, anak muda? Marilah ke sini dahulu.', en: 'Where are you going, young one? Come here first.' }],
  yard_exit_early: [{ who: 'Anda', ms: 'Belum masanya. Tok Penghulu masih menunggu di dalam rumah.', en: 'Not yet. Tok Penghulu is still waiting inside the house.' }],

  // ---------- Mission 2: port ----------
  cn_0: [
    { who: 'Pedagang Cina', fl: { t: 'Lí hó!', lang: 'Hokkien', en: 'Hello!' }, ms: 'Selamat datang ke gerai saya. Saya ada benang emas dari negeri jauh.', en: 'Welcome to my stall. I have gold thread from a far country.' },
    { who: 'Pedagang Cina', ms: 'Tetapi tolong jawab satu soalan. Kain yang ditenun dengan benang emas di Melaka dipanggil apa?', en: 'But answer one question first. What is cloth woven with gold thread in Melaka called?',
      choices: [ { ms: 'Songket', en: 'Songket', fx: { right: true } }, { ms: 'Batik', en: 'Batik', retry: 'Hmm, batik dilukis dengan lilin. Cuba lagi.', retryEn: 'Hmm, batik is drawn with wax. Try again.' }, { ms: 'Kain pelikat', en: 'Kain pelikat', retry: 'Itu kain kotak-kotak. Cuba lagi.', retryEn: 'That is a checked cloth. Try again.' } ] },
    { who: 'Pedagang Cina', ms: 'Betul! Untung besar hari ini. Ambil benang emas ini.', en: 'Correct! A good profit today. Take this gold thread.', fx: { give: 'benang', word: ['benang', 'untung'], flag: 'cn_done' } }
  ],
  cn_after: [{ who: 'Pedagang Cina', ms: 'Semoga selamat sampai ke istana.', en: 'May you reach the palace safely.' }],
  gu_0: [
    { who: 'Pedagang Gujarat', fl: { t: 'Kem cho?', lang: 'Gujarati', en: 'How are you?' }, ms: 'Selamat datang, sahabat. Saya ada kotak cendana yang harum.', en: 'Welcome, friend. I have a fragrant sandalwood box.' },
    { who: 'Pedagang Gujarat', ms: 'Tetapi lada ini sudah saya timbang dan mesti sampai kepada saudagar Arab di hujung jeti dahulu. Boleh tolong hantarkan?', en: 'But this pepper is already weighed and must reach the Arab merchant at the end of the jetty first. Could you deliver it?', fx: { give: 'lada', word: 'timbang', flag: 'gu_packet' } }
  ],
  gu_wait: [{ who: 'Pedagang Gujarat', ms: 'Hantarlah lada itu ke hujung jeti, kepada saudagar Arab.', en: 'Take the pepper to the end of the jetty, to the Arab merchant.' }],
  gu_1: [
    { who: 'Pedagang Gujarat', ms: 'Terima kasih! Lada sudah sampai. Ini kotak cendana untuk persembahan Tuan.', en: 'Thank you! The pepper arrived. Here is the sandalwood box for your gift.', fx: { give: 'kotak', word: 'kotak', flag: 'gu_done', start: 'thief' } }
  ],
  gu_after: [{ who: 'Pedagang Gujarat', ms: 'Jaga kotak itu baik-baik.', en: 'Take good care of that box.' }],
  ar_0: [
    { who: 'Pedagang Arab', fl: { t: 'As-salamu ʿalaykum!', lang: 'Arabic', en: 'Peace be upon you!' }, ms: 'Waalaikumussalam. Selamat datang. Saya menunggu lada dari saudagar Gujarat.', en: 'And peace upon you. Welcome. I am waiting for pepper from the Gujarati merchant.' }
  ],
  ar_1: [
    { who: 'Pedagang Arab', fl: { t: 'Shukran!', lang: 'Arabic', en: 'Thank you!' }, ms: 'Ah, lada yang saya tunggu! Ini minyak wangi sebagai balasan.', en: 'Ah, the pepper I was waiting for! Here is perfume oil in return.', fx: { take: 'lada', give: 'attar', word: ['attar', 'tawar'], flag: 'ar_done' } },
    { who: 'Pedagang Arab', ms: 'Kami pedagang suka tawar-menawar, tetapi hari ini saya tidak menawar.', en: 'We traders love to bargain, but today I will not haggle.' }
  ],
  ar_after: [{ who: 'Pedagang Arab', ms: 'Minyak wangi itu akan menjadikan hadiah Tuan harum.', en: 'That perfume oil will make your gift fragrant.' }],
  thief_snatch: [
    { who: 'Anda', ms: 'Hei! Kotak cendana itu!', en: 'Hey! The sandalwood box!' },
    { who: 'Pencopet', ms: '(berlari melalui gerai)', en: '(runs through the stalls)' }
  ],
  thief_caught: [
    { who: 'Pencopet', ms: 'Ampun! Saya terlalu lapar. Ambillah semula kotak itu.', en: 'Forgive me! I was too hungry. Take the box back.', fx: { give: 'kotak', flag: 'thief_done' } },
    { who: 'Anda', ms: 'Ambillah sedikit wang ini dan belilah makanan. Jangan mencuri lagi.', en: 'Take a little money and buy food. Do not steal again.' }
  ],
  port_exit_early: [{ who: 'Anda', ms: 'Hadiah masih belum lengkap. Cari benang emas, kotak cendana dan minyak wangi dahulu.', en: 'The gift is not complete yet. Find the gold thread, sandalwood box and perfume oil first.' }],
  port_done: [{ who: 'Anda', ms: 'Semua bahan sudah ada. Jalan ke Bukit Melaka terbuka.', en: 'Everything is gathered. The path to Melaka Hill is open.', fx: { step: 6 } }],

  // ---------- Mission 3: hill ----------
  legend_play: [
    { who: 'Penglipur Lara', ms: 'Pada zaman dahulu, Parameswara berburu lalu berehat di bawah sebatang pokok di tepi sungai.', en: 'Long ago, Parameswara went hunting and rested beneath a tree beside a river.', fx: { play: 1 } },
    { who: 'Penglipur Lara', ms: 'Anjing perburuannya mengejar seekor pelanduk.', en: 'His hunting dog chased a mouse deer.', fx: { play: 2, word: 'pelanduk' } },
    { who: 'Penglipur Lara', ms: 'Pelanduk yang kecil itu menendang anjing itu hingga jatuh ke dalam sungai.', en: 'The small mouse deer kicked the dog into the river.', fx: { play: 3 } },
    { who: 'Penglipur Lara', ms: 'Baginda terkejut, lalu bersabda, "Tempat ini baik. Yang kecil pun berani menentang yang kuat."', en: 'He was amazed and said, "This place is good. Even the small dare stand against the strong."', fx: { play: 4 } },
    { who: 'Penglipur Lara', ms: 'Maka dibinanya sebuah negeri di situ dan dinamakannya Melaka, sempena pokok tempat baginda berehat.', en: 'So he founded a city there and named it Melaka, after the tree where he rested.', fx: { play: 5, legend: 'melaka' } }
  ],
  leaf: [{ who: 'Pokok Melaka', ms: 'Anda memetik sehelai daun dari pokok Melaka yang tua itu.', en: 'You pick a leaf from the old Melaka tree.', fx: { give: 'daun', step: 8 } }],
  hill_exit_early: [{ who: 'Anda', ms: 'Ikut kelip-kelip ke pokok Melaka dahulu.', en: 'Follow the fireflies to the Melaka tree first.' }],
  hill_leaf_early: [{ who: 'Anda', ms: 'Pokok itu tua dan hening. Dengarkan kisahnya dahulu.', en: 'The tree is old and still. Hear its tale first.' }],

  // ---------- Mission 4: istana ----------
  guard_0: [{ who: 'Pengawal', ms: 'Berhenti. Ini Istana Tuanku Sultan. Bercakaplah dengan Bendahara di tangga.', en: "Halt. This is His Majesty's palace. Speak to the Bendahara at the steps." }],
  bd_0: [
    { who: 'Bendahara', ms: 'Selamat datang, anak muda. Kamu membawa persembahan dari Tok Penghulu?', en: 'Welcome, young one. You bring a gift from Tok Penghulu?' },
    { who: 'Bendahara', ms: 'Tanggalkan kasutmu di tangga, kemudian tunggu panggilanku. Jangan masuk sebelum dipanggil.', en: 'Remove your shoes at the steps, then wait for my call. Do not enter before you are called.', fx: { word: 'kasut', step: 9, flag: 'told' } }
  ],
  bd_wait: [{ who: 'Bendahara', ms: 'Tunggu sebentar. Tanggalkan kasut di tangga.', en: 'Wait a moment. Take off your shoes at the steps.' }],
  bd_waiting: [{ who: 'Bendahara', ms: 'Sabar. Aku akan memanggilmu.', en: 'Be patient. I will call you.' }],
  bd_call: [
    { who: 'Bendahara', ms: 'Anak muda, masuklah menghadap Tuanku. Berjalan perlahan dan tunduk hormat.', en: 'Young one, come in before His Majesty. Walk slowly and bow with respect.', fx: { flag: 'called', custom: 'tunggu panggilan', step: 10 } }
  ],
  istana_block_shoes: [{ who: 'Pengawal', ms: 'Tanggalkan kasut dahulu, anak muda.', en: 'Remove your shoes first, young one.' }],
  istana_block_call: [{ who: 'Pengawal', ms: 'Tunggu panggilan Bendahara.', en: "Wait for the Bendahara's call." }],
  istana_block_early: [{ who: 'Pengawal', ms: 'Bercakaplah dengan Bendahara dahulu.', en: 'Speak with the Bendahara first.' }],
  shoes_off: [{ who: 'Anda', ms: 'Anda menanggalkan kasut dan meletakkannya di tangga.', en: 'You take off your shoes and leave them on the steps.', fx: { flag: 'shoes', custom: 'tanggal kasut' } }],
  hall_warn: [{ who: 'Bendahara', ms: 'Perlahan, anak muda. Di balairung kita berjalan dengan tertib.', en: 'Slowly, young one. In the hall we walk with composure.' }],
  audience: [
    { who: 'Bendahara', ms: 'Ampun Tuanku, patik menjunjung seorang anak muda dari kampung yang membawa persembahan.', en: 'Pardon, Your Majesty, your servant presents a young one from a village bearing a gift.', fx: { word: ['ampun', 'balairung'] } },
    { who: 'Sultan', ms: 'Bangunlah, anak muda. Apakah yang kamu bawa untuk beta?', en: 'Rise, young one. What do you bring for me?' },
    { who: 'Anda', ms: 'Ampun Tuanku. Songket tenunan Tok Penghulu, dengan benang emas, kotak cendana, minyak wangi dan daun pokok Melaka.', en: "Pardon, Your Majesty. A songket woven by Tok Penghulu, with gold thread, a sandalwood box, perfume oil and a leaf from the Melaka tree." },
    { who: 'Sultan', ms: 'Persembahan ini membawa tanah dan laut kita bersama. Beta berterima kasih kepada Tok Penghulu dan kepadamu.', en: 'This gift brings our land and sea together. I thank Tok Penghulu and you.' },
    { who: 'Sultan', ms: 'Bermula hari ini, engkau beta namakan pendekar Melaka. Jagalah adat dan bumi ini.', en: 'From this day I name you a pendekar of Melaka. Keep our customs and this land.' },
    { who: 'Bendahara', ms: 'Daulat Tuanku!', en: 'Long live the Sultan!', fx: { word: 'daulat', custom: 'menghadap dengan hormat', end: true } }
  ],
  audience_early: [{ who: 'Bendahara', ms: 'Lengkapkan persembahan dahulu, anak muda.', en: 'Complete your gift first, young one.' }],

  // ---------- Stage 3: secrets and ambient lines ----------
  cat_pet: [{ who: 'Kucing', ms: 'Meow... (kucing itu mendengkur ketika kepalanya digosok)', en: 'Meow... (the cat purrs as you scratch its head)', fx: { secret: 'kucing', word: 'kucing' } }],
  hornbill: [{ who: 'Enggang', ms: 'Seekor enggang bertenggek di pucuk kelapa, memerhati kampung.', en: 'A hornbill perches in the coconut crown, watching the village.', fx: { secret: 'enggang', word: 'enggang' } }],
  pantun_wall: [{ who: 'Ukiran dinding', ms: 'Pisang emas dibawa belayar,\nMasak sebiji di atas peti;\nHutang emas boleh dibayar,\nHutang budi dibawa mati.', en: 'A debt of gold may be repaid; a debt of kindness is carried to the grave.', fx: { secret: 'pantun', word: 'pantun' } }],
  lookout: [{ who: 'Tebing', ms: 'Dari tebing ini, Sungai Melaka berkilau seperti benang perak di bawah bulan.', en: 'From this bank, the Melaka river glitters like a silver thread under the moon.', fx: { secret: 'tebing' } }]
};

// one-line greetings for ambient NPCs
export const AMBIENT = {
  sweeper: [{ ms: 'Selamat malam, anak muda.', en: 'Good evening, young one.' }],
  child:   [{ ms: 'Kejar saya kalau boleh!', en: 'Catch me if you can!' }],
  porter:  [{ ms: 'Tepi sikit, bakul berat ini!', en: 'Step aside, this basket is heavy!' }],
  fisher:  [{ ms: 'Ikan malam ini banyak.', en: 'Plenty of fish tonight.' }],
  seller:  [{ ms: 'Rempah segar, rempah segar!', en: 'Fresh spices, fresh spices!' }],
  herb:    [{ ms: 'Daun ubat ini hanya tumbuh di bukit.', en: 'These medicine leaves only grow on the hill.' }],
  maid:    [{ ms: 'Silakan, jangan lewat di sini.', en: 'Please, do not pass this way.' }],
  elder2:  [{ ms: 'Melaka negeri yang ramai, nak.', en: 'Melaka is a busy city, child.' }]
};
