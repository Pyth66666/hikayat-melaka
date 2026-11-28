// Quest logic: what each interactable does, which exits are gated (gently), silat practice, thief chase, palace etiquette.
import { S, has, give, take, addTo, flag, setStep, save } from './state.js';
import { CONV, WORDS, AMBIENT, SECRETS, OBJECTIVES } from './data/dialogue.js';

const ITEM = { songket: 'songket', benang: 'benang emas (gold thread)', kotak: 'kotak cendana (sandalwood box)', attar: 'minyak wangi (attar)', lada: 'lada (pepper)', daun: 'daun Melaka (Melaka leaf)' };
const MOVES = [
  { ms: 'TANGKIS', en: 'block', hint: 'tekan SPACE', hintEn: 'press SPACE', kind: 0 },
  { ms: 'PUKULAN', en: 'strike', hint: 'tahan W + SPACE', hintEn: 'hold W + SPACE', kind: 1 },
  { ms: 'SEPAK', en: 'kick', hint: 'tahan A atau D + SPACE', hintEn: 'hold A or D + SPACE', kind: 2 }
];
const GIFT = ['songket', 'benang', 'kotak', 'attar', 'daun'];

export function createQuest(ctx) {
  const { ui, hero, A, areas, P, face, go, keys, sfx } = ctx;
  const practice = { active: false, i: 0 };
  let callT = -1, hallWarn = 0, post = [], ended = false;

  const toast = (ms, en) => ui.say(ms, en);
  const say = (name, extra) => { const lines = CONV[name]; if (!lines) return Promise.resolve(); post = []; return ui.dialogue(lines, fx).then(() => { const p = post; post = []; p.forEach(f => f()); if (extra) extra(); }); };

  function fx(e) {
    if (e.give) { give(e.give); toast('Dapat: ' + (ITEM[e.give] || e.give), 'Received'); sfx && sfx('get'); }
    if (e.take) take(e.take);
    if (e.word) [].concat(e.word).forEach(w => { if (WORDS[w] && addTo('words', w)) toast('Kata baharu: ' + WORDS[w].ms, WORDS[w].en + '  (Kitab → Kata)'); });
    if (e.legend && addTo('legends', e.legend)) toast('Hikayat baharu dalam Kitab', 'New legend added to the Kitab');
    if (e.secret && addTo('secrets', e.secret)) toast(SECRETS[e.secret].title, 'Rahsia ditemui (' + S.secrets.length + '/4)');
    if (e.custom && addTo('customs', e.custom)) { /* counted on the ending scroll */ }
    if (e.step) setStep(e.step);
    if (e.flag) flag(e.flag);
    if (e.start === 'practice') post.push(() => { practice.active = true; practice.i = S.practice || 0; });
    if (e.start === 'thief') post.push(startThief);
    if (e.play) areas.hill.play(e.play);
    if (e.end) post.push(finish);
  }

  // ---------------- Mission 2: the thief ----------------
  function startThief() {
    const port = areas.port;
    say('thief_snatch', () => { take('kotak'); toast('Pencopet merampas kotak cendana!', 'A thief snatches the sandalwood box!'); port.thief.start(ctx.time()); });
  }
  function catchThief() {
    const port = areas.port; port.thief.stop(); sfx && sfx('hit'); say('thief_caught');
  }

  // ---------------- finale ----------------
  function finish() {
    hero.kneeling = false; ended = true; setStep(11); S.elapsed = S.elapsed; save();
    ui.showEnding({
      time: S.elapsed, words: S.words.map(w => WORDS[w].ms).join(' · ') || '—', customs: S.customs.join(' · ') || '—',
      legends: S.legends.length ? 'Asal nama Melaka' : '—', secrets: S.secrets.length
    }, { restart: ctx.restart });
  }

  // ---------------- interactions ----------------
  function interact(areaId, it) {
    const id = it.id, st = S.step;
    if (it.amb) { const l = AMBIENT[it.amb][0]; toast(l.ms, l.en); return; }
    switch (id) {
      case 'jar': toast('Tempayan air hujan.', 'A rain-water jar.'); break;
      case 'cat': say('cat_pet'); break;
      case 'hornbill': say('hornbill'); break;
      case 'pantun': say('pantun_wall'); break;
      case 'lookout': say('lookout'); break;
      case 'elder':
        if (st === 0) say('elder_intro');
        else if (st === 1) say('elder_practice');
        else if (st === 2) say('elder_chest_hint');
        else if (st === 3) { hero.kneeling = true; say('salam', () => { hero.kneeling = false; }); }
        else say('elder_after');
        break;
      case 'chest':
        if (st < 2) say('chest_early'); else if (st === 2) say('chest_songket'); else say('chest_empty');
        break;
      case 'cn': if (st < 5) toast('Pedagang itu sibuk melayan pelanggan.', 'The trader is busy with customers.'); else say(S.flags.cn_done ? 'cn_after' : 'cn_0'); break;
      case 'gu':
        if (st < 5) { toast('Pedagang itu sibuk melayan pelanggan.', 'The merchant is busy with customers.'); break; }
        if (!S.flags.gu_packet) say('gu_0'); else if (!S.flags.ar_done) say('gu_wait'); else if (!S.flags.gu_done) say('gu_1'); else say('gu_after');
        break;
      case 'ar':
        if (st < 5) { toast('Pedagang itu sibuk melayan pelanggan.', 'The trader is busy with customers.'); break; }
        if (S.flags.ar_done) say('ar_after'); else if (has('lada')) say('ar_1'); else say('ar_0');
        break;
      case 'thief': catchThief(); break;
      case 'storyteller': if (st >= 7) playLegend(); break;
      case 'leaf':
        if (!S.flags.legend_done) say('hill_leaf_early'); else if (!has('daun')) say('leaf'); else toast('Daun itu sudah dipetik.', 'The leaf is already picked.');
        break;
      case 'guard': say('guard_0'); break;
      case 'bendahara':
        if (st === 8) say('bd_0');
        else if (st === 9) say(S.flags.shoes ? 'bd_waiting' : 'bd_wait');
        else toast('Menghadap Tuanku di balairung.', 'Present yourself to His Majesty in the hall.');
        break;
      case 'shoes':
        if (st < 9) toast('Bercakap dengan Bendahara dahulu.', 'Speak with the Bendahara first.');
        else if (S.flags.shoes) toast('Kasutmu sudah ditanggalkan.', 'Your shoes are already off.');
        else say('shoes_off', () => { areas.istana.shoes.visible = true; callT = 5; });
        break;
      case 'sultan':
        if (st === 10 && GIFT.every(has)) { hero.kneeling = true; areas.balairung.gift.visible = true; P.x = areas.balairung.X0; P.z = -4.9; say('audience'); }
        else say('audience_early');
        break;
    }
  }

  function playLegend() { areas.hill.events.length = 0; ctx.say2('legend_play', () => { areas.hill.stopPlay(); flag('legend_done'); }); }
  ctx.say2 = (name, after) => say(name, after);

  // ---------------- silat attack ----------------
  function attackKind() {
    if (keys.w || keys.arrowup) return 1;
    if (keys.a || keys.d || keys.arrowleft || keys.arrowright) return 2;
    return 0;
  }
  function onAttack(areaId, onMat) {
    const kind = attackKind();
    if (!hero.attack(kind)) return false;
    sfx && sfx('swing');
    if (areaId === 'house' && practice.active && S.step === 1) {
      if (!onMat) toast('Berdiri di atas tikar dahulu.', 'Stand on the mat first.');
      else if (kind === MOVES[practice.i].kind) {
        practice.i++; S.practice = practice.i; save();
        if (practice.i >= 3) { practice.active = false; setTimeout(() => say('practice_done'), 650); }
        else toast('Bagus! Jurus seterusnya: ' + MOVES[practice.i].ms, 'Good! Next move: ' + MOVES[practice.i].en);
      } else toast('Cuba lagi: ' + MOVES[practice.i].ms + ' — ' + MOVES[practice.i].hint, 'Try again: ' + MOVES[practice.i].en + ' — ' + MOVES[practice.i].hintEn);
    }
    if (areaId === 'port' && areas.port.thief.active) {
      const t = areas.port.thief.pos; if (Math.hypot(P.x - t.x, P.z - t.z) < 2.8) setTimeout(catchThief, 220);
    }
    return true;
  }

  // ---------------- gates: exits blocked gently with an explanation ----------------
  function gate(areaId, trig) {
    const st = S.step;
    if (areaId === 'kampung' && trig.id === 'exit_port' && st < 4) return 'yard_exit_early';
    if (areaId === 'house' && trig.id === 'exit' && st < 4) return st === 3 ? 'elder_callback' : st === 2 ? 'elder_chest_hint' : 'house_exit_early';
    if (areaId === 'port' && trig.id === 'to_hill' && !(st >= 6)) return 'port_exit_early';
    if (areaId === 'hill' && trig.id === 'to_istana' && !(st >= 8)) return 'hill_exit_early';
    if (areaId === 'istana' && trig.id === 'to_hall') {
      if (st < 9) return 'istana_block_early';
      if (!S.flags.shoes) return 'istana_block_shoes';
      if (!S.flags.called) return 'istana_block_call';
    }
    return null;
  }
  function onGate(name) { say(name); }

  // ---------------- per-frame ----------------
  function update(dt, areaId, busy) {
    if (S.step === 5 && has('benang') && has('attar') && has('kotak') && S.flags.thief_done && !busy && !S.flags.port_done) { flag('port_done'); say('port_done'); }
    if (callT >= 0 && S.step === 9 && S.flags.shoes && !S.flags.called) { if (!busy) callT -= dt; if (callT < 0 && areaId === 'istana') say('bd_call'); }
    if (hallWarn > 0) hallWarn -= dt;
    // practice banner
    if (practice.active && S.step === 1 && areaId === 'house' && !busy) { const m = MOVES[practice.i]; ui.banner(`Jurus ${practice.i + 1}/3: ${m.ms} — ${m.hint}`, `Move ${practice.i + 1}/3: ${m.en} — ${m.hintEn}`); } else ui.banner('');
    // palace etiquette: no running in the hall
    if (areaId === 'balairung' && keys.shift && hallWarn <= 0 && !busy) {
      hallWarn = 6; P.z += 1.3; toast('Bendahara: Perlahan, anak muda. Di balairung kita berjalan dengan tertib.', 'Slowly, young one. In the hall we walk with composure.'); addTo('customs', 'berjalan perlahan');
    }
    // firefly + legend events from the hill
    const ev = areas.hill.events;
    while (ev.length) {
      const e = ev.shift();
      if (e.type === 'firefly') { S.fireflies = e.n; save(); addTo('words', 'kelip'); toast(`Kelip-kelip ${e.n}/5`, e.n < 5 ? 'Follow the firefly up the path' : 'The last firefly flies to the old tree'); sfx && sfx('get'); }
      if (e.type === 'legend') setTimeout(() => { if (!S.flags.legend_done && !ui.D.active) playLegend(); }, 1800);
    }
  }

  function onEnter(areaId) {
    if (areaId === 'port' && S.step === 4) setStep(5);
    if (areaId === 'hill') { if (S.step === 6) setStep(7); areas.hill.guide.reset(S.fireflies || 0); }
    practice.active = S.step === 1 && S.flags.__p !== 0 ? practice.active : practice.active;
  }
  function restore() { practice.active = S.step === 1; practice.i = S.practice || 0; if (S.items.length === 0 || has('kotak') === false) areas.port.thief.stop(); areas.hill.guide.reset(S.fireflies || 0); if (S.flags.shoes) areas.istana.shoes.visible = true; if (S.flags.shoes && !S.flags.called) callT = 2; }

  return { interact, onAttack, gate, onGate, update, onEnter, restore, say, practice, finish };
}
