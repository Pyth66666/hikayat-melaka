G = r'C:\Users\user\Documents\gamejam\game'
q = open(G + r'\quest.js', encoding='utf8').read()

q = q.replace("import { CONV, WORDS, AMBIENT, SECRETS, OBJECTIVES } from './data/dialogue.js';",
              "import { CONV, WORDS, AMBIENT, SECRETS, PHASES, MOVES as MOVE_DATA } from './data/dialogue.js';\nimport { INTERIOR } from './world.js';\nimport { MOBILE } from './env.js';")

# MOVES come from data (per-device hints)
a = q.index("const MOVES = [")
b = q.index("];", a) + 2
q = q[:a] + "const MOVES = MOVE_DATA;" + q[b:]

# explicit move kind instead of reading held keys
q = q.replace("""  function attackKind() {
    if (keys.w || keys.arrowup) return 1;
    if (keys.a || keys.d || keys.arrowleft || keys.arrowright) return 2;
    return 0;
  }
  function onAttack(areaId, onMat) {
    const kind = attackKind();
    if (!hero.attack(kind)) return false;""", """  // keyboard mapping lives here only: SPACE = 0, W+SPACE = 1, A/D+SPACE = 2. Touch buttons pass the kind directly.
  function keyKind() {
    if (keys.w || keys.arrowup) return 1;
    if (keys.a || keys.d || keys.arrowleft || keys.arrowright) return 2;
    return 0;
  }
  const hintOf = m => (ctx.touch() ? m.touch : m.key);
  function onAttack(areaId, onMat, kind = keyKind()) {
    if (!hero.attack(kind)) return false;""")
q = q.replace("""else toast('Cuba lagi: ' + MOVES[practice.i].ms + ' — ' + MOVES[practice.i].hint, 'Try again: ' + MOVES[practice.i].en + ' — ' + MOVES[practice.i].hintEn);""",
              """else { const h = hintOf(MOVES[practice.i]); toast('Cuba lagi: ' + MOVES[practice.i].ms + ' — ' + h.ms, 'Try again: ' + MOVES[practice.i].en + ' — ' + h.en); }""")
q = q.replace("""{ const m = MOVES[practice.i]; ui.banner(`Jurus ${practice.i + 1}/3: ${m.ms} — ${m.hint}`, `Move ${practice.i + 1}/3: ${m.en} — ${m.hintEn}`); } else ui.banner('');""",
              """{ const m = MOVES[practice.i], h = hintOf(m); ui.banner(`Jurus ${practice.i + 1}/3: ${m.ms} — ${h.ms}`, `Move ${practice.i + 1}/3: ${m.en} — ${h.en}`); ui.pulseMove(m.kind); } else { ui.banner(''); ui.pulseMove(-1); }""")
q = q.replace("else toast('Bagus! Jurus seterusnya: ' + MOVES[practice.i].ms, 'Good! Next move: ' + MOVES[practice.i].en);",
              "else toast('Bagus! Jurus seterusnya: ' + MOVES[practice.i].ms, 'Good! Next move: ' + MOVES[practice.i].en);")

# phases + targets
q = q.replace("const GIFT = ['songket', 'benang', 'kotak', 'attar', 'daun'];", """const GIFT = ['songket', 'benang', 'kotak', 'attar', 'daun'];

// Where the guide points for each phase: an interactable id or a fixed [x, z] in an area. If it is in another area
// the guide routes through exits. null = nothing to point at.
const IX = INTERIOR.x, IZ = INTERIOR.z;
export const TARGETS = {
  enter_house: { area: 'house', pos: [IX, IZ + 2.5] }, talk_elder: { area: 'house', id: 'elder' }, practice: { area: 'house', pos: [IX, IZ + .1] },
  chest: { area: 'house', id: 'chest' }, salam: { area: 'house', id: 'elder' }, to_port: { area: 'port', pos: [0, 8] },
  cn: { area: 'port', id: 'cn' }, gu1: { area: 'port', id: 'gu' }, ar: { area: 'port', id: 'ar' }, gu2: { area: 'port', id: 'gu' }, thief: { area: 'port', id: 'thief' },
  leave_port: { area: 'hill', pos: [-18, 12] }, fireflies: { area: 'hill', id: 'firefly' }, legend: { area: 'hill', id: 'storyteller' }, leaf: { area: 'hill', id: 'leaf' },
  bendahara: { area: 'istana', id: 'bendahara' }, shoes: { area: 'istana', id: 'shoes' }, wait_call: null, sultan: { area: 'balairung', id: 'sultan' }, end: null
};""")
q = q.replace("  function playLegend()", """  // current phase = quest step refined by what has been done inside it
  function phase() {
    const st = S.step;
    if (st >= 11) return 'end';
    if (st === 0) return S.flags.entered ? 'talk_elder' : 'enter_house';
    if (st === 1) return 'practice';
    if (st === 2) return 'chest';
    if (st === 3) return 'salam';
    if (st === 4) return 'to_port';
    if (st === 5) {
      if (areas.port.thief.active) return 'thief';
      if (!S.flags.cn_done) return 'cn';
      if (!S.flags.gu_packet) return 'gu1';
      if (!S.flags.ar_done) return 'ar';
      if (!S.flags.gu_done) return 'gu2';
      if (!S.flags.thief_done) return 'thief';
      return 'leave_port';
    }
    if (st === 6) return 'leave_port';
    if (st === 7) return !areas.hill.guide.done ? 'fireflies' : !S.flags.legend_done ? 'legend' : 'leaf';
    if (st === 8) return 'bendahara';
    if (st === 9) return S.flags.shoes ? 'wait_call' : 'shoes';
    return 'sultan';
  }
  const objective = () => PHASES[phase()];

  function playLegend()""")
q = q.replace("    if (areaId === 'port' && S.step === 4) setStep(5);", "    if (areaId === 'house' && S.step === 0) flag('entered');\n    if (areaId === 'port' && S.step === 4) setStep(5);")
q = q.replace("return { interact, onAttack, gate, onGate, update, onEnter, restore, say, practice, finish };",
              "return { interact, onAttack, gate, onGate, update, onEnter, restore, say, practice, finish, phase, objective, MOVES };")
open(G + r'\quest.js', 'w', encoding='utf8').write(q)
print('quest ok')
