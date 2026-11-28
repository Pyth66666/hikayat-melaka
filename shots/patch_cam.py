G = r'C:\Users\user\Documents\gamejam\game'
m = open(G + r'\main.js', encoding='utf8').read()

# portrait: widen the field of view and pull back so the hero and the path ahead stay visible
m = m.replace("addEventListener('resize', () => { cam.aspect = A.aspect(); cam.updateProjectionMatrix(); });",
"""let portraitK = 1;
function fitCamera() { const a = A.aspect(); cam.aspect = a; portraitK = a < 1 ? Math.min(1.9, 1 + (1 - a) * 1.35) : 1; cam.fov = a < 1 ? Math.min(72, 48 + (1 - a) * 34) : 48; cam.updateProjectionMatrix(); }
addEventListener('resize', fitCamera); fitCamera();""")
m = m.replace("  wantV.set(fx, P.y + c.height, P.z + c.dist);", "  wantV.set(fx, P.y + c.height * (1 + (portraitK - 1) * .6), P.z + c.dist * portraitK);")

# new game starts OUTSIDE at the start of the path, facing the house; camera glides from the title view
m = m.replace("  if (cont && areas[S.area]) enter(S.area, null); else enter('house', 'enter');",
"""  const fromTitle = cam.position.clone();
  if (cont && areas[S.area]) enter(S.area, null); else enter('kampung', 'start');
  if (!cont || !areas[S.area]) { glide = { from: fromTitle, t: 0 }; }""")
m = m.replace("lastBlock = -9;", "lastBlock = -9, glide = null;")
# camera: smooth glide from the title camera to the gameplay camera
m = m.replace("  if (snapCam) { cam.position.copy(wantV); snapCam = false; } else cam.position.lerp(wantV, k);\n  cam.lookAt(lookV);",
"""  if (snapCam) { cam.position.copy(wantV); snapCam = false; if (glide) { cam.position.copy(glide.from); } } else cam.position.lerp(wantV, glide ? Math.min(1, dt * 1.6) : k);
  if (glide) { glide.t += dt; if (glide.t > 2.6) glide = null; }
  cam.lookAt(lookV);""")
# waiting toast: shown at the start outside, where it now makes sense
m = m.replace("  if (S.step === 0) setTimeout(() => ui.say('Tok Penghulu menunggu di dalam rumah.', 'Tok Penghulu is waiting inside the house.'), 1200);",
              "  if (S.step === 0 && !S.flags.entered) setTimeout(() => ui.say(UITXT.waiting.ms, UITXT.waiting.en), 1500);")
open(G + r'\main.js', 'w', encoding='utf8').write(m)

# kampung start spawn: bottom of the path, facing north (the house)
k = open(G + r'\areas\kampung.js', encoding='utf8').read()
k = k.replace("start: { x: 0, z: 9, yaw: Math.PI }", "start: { x: 0, z: 9, yaw: Math.PI }")
open(G + r'\areas\kampung.js', 'w', encoding='utf8').write(k)
print('cam ok')
