// One small quest-state object, saved to localStorage so a refresh keeps progress.
const KEY = 'hikayat-melaka-save-v1';
const fresh = () => ({
  step: 0, area: 'kampung', items: [], words: [], legends: [], secrets: [], customs: [],
  flags: {}, elapsed: 0, practice: 0, fireflies: 0, version: 2
});
export const S = fresh();

export function hasSave() { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } }
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: play on without saving */ } }
export function load() {
  try { const raw = JSON.parse(localStorage.getItem(KEY) || 'null'); if (!raw) return false; Object.assign(S, fresh(), raw); migrate(); return true; }
  catch (e) { return false; }
}
// Saves from before the 'go into the house' phase: anything past step 0, or saved inside the house, has already entered.
function migrate() {
  if (S.step >= 1 || S.area === 'house') S.flags.entered = true;
  S.version = 2;
}
export function resetState() { Object.assign(S, fresh()); try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } }

export const has = i => S.items.includes(i);
export const give = i => { if (!has(i)) S.items.push(i); save(); };
export const take = i => { S.items = S.items.filter(x => x !== i); save(); };
export const addTo = (list, v) => { if (!S[list].includes(v)) { S[list].push(v); save(); return true; } return false; };
export const flag = (k, v = true) => { S.flags[k] = v; save(); };
export const setStep = n => { if (n > S.step) { S.step = n; save(); } };

// does a conversation / line condition hold?  when = { step:[min,max], has:[..], not:[..], flag:'x', notflag:'y' }
export function ok(when) {
  if (!when) return true;
  if (when.step && (S.step < when.step[0] || S.step > when.step[1])) return false;
  if (when.has && !when.has.every(has)) return false;
  if (when.not && when.not.some(has)) return false;
  if (when.flag && !S.flags[when.flag]) return false;
  if (when.notflag && S.flags[when.notflag]) return false;
  return true;
}

// Settings live under their own key: they survive Restart and are on by default.
const SKEY = 'hikayat-melaka-settings';
export const settings = { guide: true };
try { const r = JSON.parse(localStorage.getItem(SKEY) || 'null'); if (r && typeof r.guide === 'boolean') settings.guide = r.guide; } catch (e) { /* default */ }
export function setSetting(k, v) { settings[k] = v; try { localStorage.setItem(SKEY, JSON.stringify(settings)); } catch (e) { /* ignore */ } }
