// Procedural audio (WebAudio only, no files, no network). Starts on the first user gesture.
export function createAudio() {
  let ac = null, master = null, bed = null, bedId = null, muted = false, nbuf = null, bells = null;
  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ac = new C(); master = ac.createGain(); master.gain.value = .55; master.connect(ac.destination);
    nbuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const noise = (type, freq, q, gain, lfoHz = 0, lfoDepth = 0) => {
    const s = ac.createBufferSource(); s.buffer = nbuf; s.loop = true; const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ac.createGain(); g.gain.value = gain; s.connect(f); f.connect(g);
    if (lfoHz) { const o = ac.createOscillator(), og = ac.createGain(); o.frequency.value = lfoHz; og.gain.value = lfoDepth; o.connect(og); og.connect(g.gain); o.start(); }
    s.start(); return g;
  };
  const tone = (type, freq, gain, lfoHz = 0, lfoDepth = 0) => {
    const o = ac.createOscillator(); o.type = type; o.frequency.value = freq; const g = ac.createGain(); g.gain.value = gain; o.connect(g);
    if (lfoHz) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = lfoHz; lg.gain.value = lfoDepth; l.connect(lg); lg.connect(g.gain); l.start(); }
    o.start(); return g;
  };
  function makeBed(id) {
    const out = ac.createGain(); out.gain.value = 0; out.connect(master); const add = n => n.connect(out);
    if (id === 'kampung' || id === 'house') {
      add(noise('bandpass', 4800, 6, .05, .35, .03)); add(noise('bandpass', 3300, 8, .035, .22, .02));                // night insects
      add(noise('lowpass', 420, .7, id === 'house' ? .02 : .09, .1, .03));                                              // rain / hush
    } else if (id === 'port') {
      add(noise('lowpass', 520, .7, .12, .13, .05)); add(noise('bandpass', 700, 1.2, .1, .5, .05)); add(noise('bandpass', 1600, 2, .035, .9, .02));   // river + crowd
    } else if (id === 'hill') {
      add(noise('lowpass', 700, .5, .11, .08, .06)); add(noise('bandpass', 5200, 7, .02, .2, .015));                    // wind + a few crickets
    } else { add(tone('triangle', 110, .06, .15, .02)); add(tone('sine', 164.8, .045, .11, .015)); add(tone('sine', 220.8, .025, .2, .01)); add(tone('sine', 55, .06)); }   // palace drone
    return out;
  }
  function setBed(id) {
    if (!ac || id === bedId) return; const old = bed, t = ac.currentTime; bedId = id;
    if (old) { old.gain.cancelScheduledValues(t); old.gain.setTargetAtTime(0, t, .5); setTimeout(() => { try { old.disconnect(); } catch (e) { /* done */ } }, 3000); }
    bed = makeBed(id === 'balairung' ? 'istana' : id); bed.gain.setTargetAtTime(muted ? 0 : 1, t, .8);
  }
  const SC = [523.25, 587.33, 659.25, 783.99, 880];     // pentatonic bells for the palace
  function bell() { if (!ac || muted || (bedId !== 'istana' && bedId !== 'balairung')) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'sine'; o.frequency.value = SC[(Math.random() * SC.length) | 0] / (Math.random() < .5 ? 2 : 1); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.07, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + 2.2); o.connect(g); g.connect(master); o.start(t); o.stop(t + 2.3); }
  setInterval(() => { if (Math.random() < .5) bell(); }, 2600);
  function sfx(name) {
    if (!ac || muted) return; const t = ac.currentTime;
    const blip = (type, f0, f1, dur, vol) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .02); };
    const burst = (f, dur, vol) => { const s = ac.createBufferSource(); s.buffer = nbuf; const fl = ac.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = 1; const g = ac.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + dur + .02); };
    if (name === 'step') burst(220 + Math.random() * 120, .08, .12);
    else if (name === 'swing') burst(1400, .16, .16);
    else if (name === 'hit') { burst(500, .14, .3); blip('square', 180, 60, .14, .12); }
    else if (name === 'get') { blip('sine', 660, 990, .18, .12); setTimeout(() => ac && blip('sine', 990, 1320, .22, .1), 110); }
    else if (name === 'ui') blip('sine', 520, 520, .06, .06);
  }
  return { init, setBed, sfx, toggleMute() { muted = !muted; if (bed) bed.gain.setTargetAtTime(muted ? 0 : 1, ac.currentTime, .2); return muted; }, get ready() { return !!ac; } };
}
