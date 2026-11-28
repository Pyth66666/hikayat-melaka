import re
G = r'C:\Users\user\Documents\gamejam\game'

# ---------------- data/dialogue.js ----------------
d = open(G + r'\data\dialogue.js', encoding='utf8').read()
a = d.index("export const OBJECTIVES = [")
b = d.index("];", a) + 2
new = r'''// Objective text per quest phase (see quest.js phase()): says WHAT to do and WHERE. `hint` shows after 45 s without progress.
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
};'''
d = d[:a] + new + d[b:]
open(G + r'\data\dialogue.js', 'w', encoding='utf8').write(d)

# ---------------- state.js: save format v2 + migration ----------------
s = open(G + r'\state.js', encoding='utf8').read()
s = s.replace("fireflies: 0, version: 1", "fireflies: 0, version: 2")
s = s.replace("Object.assign(S, fresh(), raw); return true; }", "Object.assign(S, fresh(), raw); migrate(); return true; }")
s = s.replace("export function resetState()", """// Saves from before the 'go into the house' phase: anything past step 0, or saved inside the house, has already entered.
function migrate() {
  if (S.step >= 1 || S.area === 'house') S.flags.entered = true;
  S.version = 2;
}
export function resetState()""")
open(G + r'\state.js', 'w', encoding='utf8').write(s)
print('ok')
