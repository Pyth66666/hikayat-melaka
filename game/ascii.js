import * as THREE from './lib/three.module.js';
import { MOBILE } from './env.js';

// Hybrid ASCII renderer.
//  1. scene  -> rtScene (full res, linear)           the real 3D picture
//  2. masked -> rtMask  (hero, halo, fireflies, flames, attack fx; drawn raw, no glyphs)
//  3. bright-pass + separable blur at 1/2 and 1/4 res -> bloom
//  4. composite: dim real picture + sparse thin glyphs on mid/bright cells + raw masked objects + bloom
const RAMP = " -:;ics*";
const VERT = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
const fsMat = (frag, uniforms) => new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: frag, depthTest: false, depthWrite: false });

export function createAscii(canvas, cell = { w: 6, h: 10 }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1);
  const gl = renderer.getContext();
  const hasHalf = !!(gl.getExtension('EXT_color_buffer_half_float') || gl.getExtension('EXT_color_buffer_float'));
  const type = hasHalf ? THREE.HalfFloatType : THREE.UnsignedByteType;
  const mk = (depth) => new THREE.WebGLRenderTarget(4, 4, { type, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter, generateMipmaps: false, depthBuffer: depth });
  const rtScene = mk(true), rtMask = mk(true), rtGlow = mk(true), b0 = mk(false), b1 = mk(false), q0 = mk(false), q1 = mk(false);

  // thin glyph atlas, white on black
  const ac = document.createElement('canvas');
  ac.width = RAMP.length * cell.w; ac.height = cell.h;
  const ax = ac.getContext('2d');
  ax.fillStyle = '#000'; ax.fillRect(0, 0, ac.width, ac.height);
  ax.fillStyle = '#fff'; ax.font = `${cell.h}px "Cascadia Mono", Consolas, monospace`; ax.textBaseline = 'middle'; ax.textAlign = 'center';
  [...RAMP].forEach((ch, i) => ax.fillText(ch, i * cell.w + cell.w / 2, cell.h / 2 + 1));
  const atlas = new THREE.CanvasTexture(ac); atlas.minFilter = atlas.magFilter = THREE.LinearFilter; atlas.generateMipmaps = false;

  // ---- passes ----
  const bright = fsMat(`precision highp float; varying vec2 vUv; uniform sampler2D tScene,tMask,tGlow; uniform vec2 uTexel; uniform float uThr;
    vec3 src(vec2 uv){ vec3 c=texture2D(tScene,uv).rgb; vec4 m=texture2D(tMask,uv); vec4 g=texture2D(tGlow,uv); return c*(1.-m.a)+g.rgb*1.6; }
    void main(){ vec3 c=(src(vUv+uTexel*vec2(-.5,-.5))+src(vUv+uTexel*vec2(.5,-.5))+src(vUv+uTexel*vec2(-.5,.5))+src(vUv+uTexel*vec2(.5,.5)))*.25;
      float l=dot(c,vec3(.299,.587,.114)); gl_FragColor=vec4(c*max(l-uThr,0.)/max(l,1e-3),1.); }`,
    { tScene: { value: null }, tMask: { value: null }, tGlow: { value: null }, uTexel: { value: new THREE.Vector2() }, uThr: { value: .5 } });
  const blur = fsMat(`precision highp float; varying vec2 vUv; uniform sampler2D t; uniform vec2 uDir;
    void main(){ vec3 s=texture2D(t,vUv).rgb*.2270;
      s+=(texture2D(t,vUv+uDir).rgb+texture2D(t,vUv-uDir).rgb)*.1946; s+=(texture2D(t,vUv+uDir*2.).rgb+texture2D(t,vUv-uDir*2.).rgb)*.1216;
      s+=(texture2D(t,vUv+uDir*3.).rgb+texture2D(t,vUv-uDir*3.).rgb)*.0540; s+=(texture2D(t,vUv+uDir*4.).rgb+texture2D(t,vUv-uDir*4.).rgb)*.0162;
      gl_FragColor=vec4(s,1.); }`, { t: { value: null }, uDir: { value: new THREE.Vector2() } });
  const copy = fsMat(`precision highp float; varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor=texture2D(t,vUv); }`, { t: { value: null } });

  const comp = fsMat(`
    precision highp float; varying vec2 vUv;
    uniform sampler2D tScene,tMask,tAtlas,tBloomH,tBloomQ;
    uniform vec2 uCell,uRes; uniform float uN,uMix,uCut,uFade,uBloom,uExposure,uGlyph;
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.,1.); }
    vec3 tm(vec3 c){ return pow(aces(c*uExposure),vec3(1./2.2)); }
    void main(){
      vec2 px=vUv*uRes, grid=uRes/uCell, cuv=(floor(px/uCell)+.5)/grid, o=.25/grid;
      vec3 raw=texture2D(tScene,vUv).rgb;
      vec3 cs=(texture2D(tScene,cuv+vec2(-o.x,-o.y)).rgb+texture2D(tScene,cuv+vec2(o.x,-o.y)).rgb+texture2D(tScene,cuv+vec2(-o.x,o.y)).rgb+texture2D(tScene,cuv+vec2(o.x,o.y)).rgb)*.25;
      float ma=(texture2D(tMask,cuv+vec2(-o.x,-o.y)).a+texture2D(tMask,cuv+vec2(o.x,-o.y)).a+texture2D(tMask,cuv+vec2(-o.x,o.y)).a+texture2D(tMask,cuv+vec2(o.x,o.y)).a)*.25;
      vec3 c=tm(cs); float lum=dot(aces(cs*uExposure),vec3(.299,.587,.114));   // gate/ramp on pre-gamma luminance so dark grass really is empty
      float on=smoothstep(uCut,uCut+.23,lum)*step(uCut,lum)*(1.-smoothstep(.03,.30,ma));      // no glyph in dark cells or over masked objects
      float l=clamp((lum-uCut)/(1.-uCut),0.,1.);   // 0 at the cut
      float idx=1.+floor(pow(l,.75)*(uN-2.)+.5);                                // 1..N-1 (never the blank)
      vec2 loc=fract(px/uCell);
      float g=texture2D(tAtlas,vec2((idx+loc.x)/uN,loc.y)).r*on;
      vec3 gc=mix(vec3(dot(c,vec3(.299,.587,.114))),c,1.25)*uGlyph;
      vec3 col=tm(raw)*uMix + gc*g;                                              // dim real picture + glyphs on top, black gaps
      vec4 m=texture2D(tMask,vUv);
      col=col*(1.-m.a)+tm(m.rgb);                                                // masked objects: raw render, readable
      vec3 bl=texture2D(tBloomH,vUv).rgb*.7+texture2D(tBloomQ,vUv).rgb*1.1;
      col+=pow(aces(bl*uBloom),vec3(1./2.2));                                    // glow on top of everything
      col=mix(col,vec3(0.),uFade);
      col+=(fract(sin(dot(vUv*uRes,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
      gl_FragColor=vec4(col,1.); }`,
    { tScene: { value: rtScene.texture }, tMask: { value: rtMask.texture }, tAtlas: { value: atlas }, tBloomH: { value: b0.texture }, tBloomQ: { value: q0.texture },
      uCell: { value: new THREE.Vector2(cell.w, cell.h) }, uRes: { value: new THREE.Vector2(1, 1) }, uN: { value: RAMP.length },
      uMix: { value: .28 }, uCut: { value: .12 }, uFade: { value: 0 }, uBloom: { value: 1.0 }, uExposure: { value: 1.35 }, uGlyph: { value: 1.45 } });

  // tuning from the URL, e.g. ?mix=0.4&cut=0.1&bloom=1.5
  const qs = new URLSearchParams(location.search);
  for (const [k, u] of [['mix', 'uMix'], ['cut', 'uCut'], ['bloom', 'uBloom'], ['exposure', 'uExposure'], ['glyph', 'uGlyph']]) if (qs.has(k)) comp.uniforms[u].value = parseFloat(qs.get(k));
  if (qs.has('thr')) bright.uniforms.uThr.value = parseFloat(qs.get('thr'));

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), comp); quad.frustumCulled = false;
  const post = new THREE.Scene(); post.add(quad); const postCam = new THREE.Camera();
  const pass = (mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(post, postCam); };

  // ---- sizing + adaptive resolution ----
  let scale = parseFloat(qs.get('scale') || (MOBILE ? '0.7' : '1')), W = 1, H = 1;   // phones start lower; adaptive scaling still applies
  function resize() {
    W = innerWidth; H = innerHeight;
    renderer.setSize(W, H, false);
    comp.uniforms.uRes.value.set(W, H);
    const dpr = Math.min(devicePixelRatio || 1, MOBILE ? 1.5 : 1), sw = Math.max(2, Math.round(W * scale * (MOBILE ? Math.min(dpr, 1) : 1))), sh = Math.max(2, Math.round(H * scale * (MOBILE ? Math.min(dpr, 1) : 1)));
    rtScene.setSize(sw, sh); rtMask.setSize(sw, sh); rtGlow.setSize(sw >> 1, sh >> 1);
    b0.setSize(sw >> 1, sh >> 1); b1.setSize(sw >> 1, sh >> 1); q0.setSize(sw >> 2, sh >> 2); q1.setSize(sw >> 2, sh >> 2);
  }
  addEventListener('resize', resize); resize();
  let ema = 16, slow = 0, lastT = performance.now();

  // ---- ASCII mask: only objects flagged userData.mask are drawn in rtMask ----
  let renderables = [], scanN = 0;
  const collect = scene => { renderables = []; scene.traverseVisible(o => { if (o.isMesh || o.isPoints || o.isLine || o.isSprite) renderables.push(o); }); };
  function maskPass(scene, camera) {
    if (!renderables.length || ++scanN % 45 === 0) collect(scene);
    const hidden = [];
    for (const o of renderables) if (!o.userData.mask && o.visible) { o.visible = false; hidden.push(o); }
    const prevAuto = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
    renderer.setClearColor(0x000000, 0);
    renderer.setRenderTarget(rtMask); renderer.clear(); renderer.render(scene, camera);
    renderer.setClearColor(0x000000, 1); renderer.shadowMap.autoUpdate = prevAuto;
    // glow pass: only objects flagged userData.glow (halo, flames, fireflies, attack fx) -> bloom source
    const hid2 = [];
    for (const o of renderables) if (o.userData.mask && !o.userData.glow && o.visible) { o.visible = false; hid2.push(o); }
    for (const o of hidden) { /* stay hidden */ }
    renderer.setClearColor(0x000000, 0);
    renderer.setRenderTarget(rtGlow); renderer.clear(); renderer.render(scene, camera);
    renderer.setClearColor(0x000000, 1); renderer.shadowMap.autoUpdate = prevAuto;
    for (const o of hid2) o.visible = true;
    for (const o of hidden) o.visible = true;
  }

  return {
    renderer, THREE, params: comp.uniforms, bright,
    mask(obj) { obj.traverse(o => { o.userData.mask = true; }); renderables = []; },
    glow(obj) { obj.traverse(o => { o.userData.mask = true; o.userData.glow = true; }); renderables = []; },
    render(scene, camera, t, fade = 0) {
      comp.uniforms.uFade.value = fade;
      const now = performance.now(), dt = now - lastT; lastT = now; ema += (Math.min(dt, 100) - ema) * .05;
      if (ema > 24 && scale > .55) { if (++slow > 90) { scale = Math.max(.55, scale - .15); slow = 0; ema = 16; resize(); } } else slow = 0;
      if (qs.has('raw')) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
      renderer.setClearColor(0x000000, 1);
      renderer.setRenderTarget(rtScene); renderer.render(scene, camera);
      maskPass(scene, camera);
      // bloom chain
      bright.uniforms.tScene.value = rtScene.texture; bright.uniforms.tMask.value = rtMask.texture; bright.uniforms.tGlow.value = rtGlow.texture;
      bright.uniforms.uTexel.value.set(1 / rtScene.width, 1 / rtScene.height);
      pass(bright, b0);
      blur.uniforms.t.value = b0.texture; blur.uniforms.uDir.value.set(1.4 / b0.width, 0); pass(blur, b1);
      blur.uniforms.t.value = b1.texture; blur.uniforms.uDir.value.set(0, 1.4 / b0.height); pass(blur, b0);
      copy.uniforms.t.value = b0.texture; pass(copy, q0);
      blur.uniforms.t.value = q0.texture; blur.uniforms.uDir.value.set(1.6 / q0.width, 0); pass(blur, q1);
      blur.uniforms.t.value = q1.texture; blur.uniforms.uDir.value.set(0, 1.6 / q0.height); pass(blur, q0);
      pass(comp, null);
    },
    rescan() { renderables = []; },
    get scale() { return scale; },
    aspect() { return innerWidth / innerHeight; }
  };
}
