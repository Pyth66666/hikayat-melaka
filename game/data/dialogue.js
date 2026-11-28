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

export const OBJECTIVES = [
  /* 0 */ { ms: 'Bercakap dengan Tok Penghulu di dalam rumah', en: 'Talk to Tok Penghulu inside the house' },
  /* 1 */ { ms: 'Ikut jurus silat Tok Penghulu di atas tikar', en: "Follow Tok Penghulu's silat moves on the mat" },
  /* 2 */ { ms: 'Ambil songket dari peti kayu', en: 'Take the songket from the wooden chest' },
  /* 3 */ { ms: 'Bersalam dengan Tok Penghulu sebelum pergi', en: 'Greet Tok Penghulu respectfully before leaving' },
  /* 4 */ { ms: 'Pergi ke pelabuhan', en: 'Go to the port' },
  /* 5 */ { ms: 'Cari benang emas, kotak cendana dan minyak wangi', en: 'Find gold thread, a sandalwood box and attar' },
  /* 6 */ { ms: 'Daki Bukit Melaka', en: 'Climb Melaka Hill' },
  /* 7 */ { ms: 'Ikut kelip-kelip ke pokok Melaka', en: 'Follow the fireflies to the Melaka tree' },
  /* 8 */ { ms: 'Pergi ke Istana', en: 'Go to the palace' },
  /* 9 */ { ms: 'Tanggal kasut dan tunggu panggilan Bendahara', en: "Remove your shoes and wait for the Bendahara's call" },
  /* 10 */ { ms: 'Menghadap Sultan di balairung', en: 'Present yourself to the Sultan in the hall' },
  /* 11 */ { ms: 'Tamat', en: 'The End' }
];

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
