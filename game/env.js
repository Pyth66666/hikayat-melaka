// Device detection shared by the renderer, the world builders and the touch UI.
export const MOBILE = (() => {
  try { return matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent); }
  catch (e) { return false; }
})();
