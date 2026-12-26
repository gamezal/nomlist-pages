// Живая заставка NomList: та же сцена, что при запуске приложения, но рисуется прямо в браузере.
// Сборка: npm i && npm run scene (см. README в этой папке). Хореография взята из заставки приложения.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import * as O from './objs.js';

const D = 26, LOW = matchMedia('(max-width: 760px)').matches;
const sc = new THREE.Scene(); sc.environmentIntensity = .34;
const cam = new THREE.PerspectiveCamera(28, 1, .5, 120);
const sun = new THREE.DirectionalLight('#FFF6E8', 1.62); sun.position.set(-7, 11, 17); sun.castShadow = true; sun.shadow.mapSize.setScalar(LOW ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 14, bottom: -14, near: 1, far: 60 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 6; sc.add(sun, sun.target);
const fill = new THREE.DirectionalLight('#DDE9FF', .22); fill.position.set(10, -4, 14); sc.add(fill);
// невидимая стена: на неё ложится тень, а сквозь неё видно слово NomList на странице
const wall = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.ShadowMaterial({ color: '#16261D', opacity: .3 })); wall.receiveShadow = true; wall.position.z = -.7; sc.add(wall);
const stage = new THREE.Group(); sc.add(stage);
const sheet = new THREE.Group(); stage.add(sheet); sheet.add(O.makePaper());
const boxes = [0, 1, 2].map((i) => { const b = O.makeBox(i); const h = new THREE.Group(); h.add(b); const c = O.boxC(i); h.userData.c = c; b.position.set(-c.x, -c.y, 0); h.position.set(c.x, c.y, 0); sheet.add(h); return h; });
const waves = [0, 1, 2].map((i) => { const m = O.waveMesh(); sheet.add(m); return m; }), ticks = [0, 1].map(() => { const m = O.tickMesh(); sheet.add(m); return m; }), strikes = [0, 1].map(() => { const m = O.strikeMesh(); sheet.add(m); return m; });
const setGeo = (m, key, f) => { if (m.userData.k === key) return; m.userData.k = key; m.geometry.dispose(); m.geometry = f(); m.visible = m.geometry.attributes.position != null; };
const tick = (i, p) => setGeo(ticks[i], p.toFixed(3), () => O.strokeGeo(O.TICK(i), p, .345, .17, .10)), strike = (i, p) => setGeo(strikes[i], p.toFixed(3), () => O.strokeGeo(O.STRIKE(i), p, .125, .11, .10)), wave = (i, p) => setGeo(waves[i], p.toFixed(3), () => O.strokeGeo(O.WAVE(i), p, .195, .07, .02));
const pen = O.makePen(), penH = new THREE.Group(); penH.add(pen); sheet.add(penH);
const car = O.makeCarrot(), carH = new THREE.Group(); carH.add(car.root); stage.add(carH); carH.rotation.order = 'ZXY';
const crumbs = [O.makeCrumbs(46, 21), O.makeCrumbs(40, 77)]; crumbs.forEach((c) => stage.add(c.g));

/* ---------- время ---------- */
const cl = (x) => Math.min(1, Math.max(0, x)), seg = (t, a, b) => cl((t - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k;
const io = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, out = (x) => 1 - Math.pow(1 - x, 3), inn = (x) => x * x * x, ioS = (x) => x * x * (3 - 2 * x), out5 = (x) => 1 - Math.pow(1 - x, 5);
const back = (x, s = 1.5) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), mix = (a, b, k) => a.clone().lerp(b, k);
const TILT = -9.05 * Math.PI / 180, HOME = V3(1.81, -2.02, .95), HZ = -30 * Math.PI / 180;
const bez = (a, b, c, k) => mix(mix(a, b, k), mix(b, c, k), k);
/* ручка: штрихи с временами, между ними дуги с подъёмом */
function penAt(t, S, from, to, tin, tout) {
  const p3 = (v, z) => V3(v.x, v.y, z); let pos, lift = 0;
  if (t <= S[0].a) { const k = out(seg(t, tin, S[0].a)); const e = p3(S[0].p[0], .16); pos = bez(from, V3(e.x + 1.2, e.y + 1.6, 3), e, k); }
  else for (let i = 0; i < S.length; i++) { const s = S[i];
    if (t <= s.b) { pos = p3(O.pointAt(s.p, s.e(seg(t, s.a, s.b))), .16); break; }
    const n = S[i + 1]; if (n && t < n.a) { const k = ioS(seg(t, s.b, n.a)); const a = p3(s.p[s.p.length - 1], .16), b = p3(n.p[0], .16); pos = mix(a, b, k); pos.z += Math.sin(Math.PI * k) * .7; break; }
    if (!n) { const a = p3(s.p[s.p.length - 1], .16); pos = bez(a, V3(a.x + 1.2, a.y + 1, 3.2), to, inn(seg(t, s.b, tout)) * .6 + .4 * seg(t, s.b, tout)); } }
  penH.position.copy(pos); penH.visible = t > tin && t < tout;
  const lean = V3(.50 + .10 * Math.sin(pos.y * 1.1 + pos.x * .8), .62 + .08 * Math.sin(pos.x * 1.7), .62 + .06 * Math.sin(t * 9)).normalize(); penH.quaternion.setFromUnitVectors(V3(0, 1, 0), lean); pen.rotation.y = 2.3;
  for (const s of S) s.set(s.e(seg(t, s.a, s.b)));
}
const strokes = (t0, d) => { const [k, g1, s, g2] = d; const L = []; let t = t0; for (const i of [0, 1]) { L.push({ a: t, b: t + k, p: O.TICK(i), e: (x) => x < .3 ? .32 * ioS(x / .3) : .32 + .68 * out((x - .3) / .7), set: (p) => tick(i, p) }); t += k + g1; L.push({ a: t, b: t + s, p: O.STRIKE(i), e: ioS, set: (p) => strike(i, p) }); t += s + g2; } return L; };
/* общий хвост: листок и морковка сжимаются в ярлык, слово, открывается приложение */
const orient = (k0) => { boxes.forEach((b) => { b.position.set(b.userData.c.x, b.userData.c.y, 0); b.rotation.set(0, 0, 0); b.scale.setScalar(1); b.visible = true; }); [0, 1, 2].forEach((i) => wave(i, 1)); };
function camSet(pos, tgt) { cam.position.copy(pos); cam.lookAt(tgt); }
function reset() { stage.position.set(0, 0, 0); stage.rotation.set(0, 0, 0); stage.scale.setScalar(1); sheet.position.set(-.17, .10, 0); sheet.rotation.set(0, 0, TILT); O.bend.uA.value = O.bend.uB.value = O.bend.uC.value = 0; O.bend.uDir.value.set(1, 0); carH.visible = false; carH.scale.setScalar(1); car.root.rotation.set(0, 0, 0); car.leaves.rotation.set(0, 0, 0); car.root.scale.setScalar(1); camSet(V3(0, 0, D), V3(0, 0, 0)); penH.visible = false; sheet.visible = true; orient(); }
/* прилёт, два укуса, посадка на место (целая после прокрутки) */
function carrot(t, T, from, at, rz) { // T: in, stop, b1, b2, go, land
  carH.visible = t > T.in; if (!carH.visible) { crumbs.forEach((c) => c.at(-1, at)); return; }
  const k = out(seg(t, T.in, T.stop)); let p = bez(from, V3((from.x + at.x) / 2, Math.max(from.y, at.y) + 2.2, at.z + 1.5), at, k), z = lerp(rz + 5.2, rz, k), sy = lerp(-7, .0, k), sx = lerp(.9, 0, k), s = 1.27;
  const hit = (tb) => { const d = t - tb; return d < 0 ? 0 : Math.exp(-d * 13) * Math.sin(d * 46); }; const h = hit(T.b1) + hit(T.b2);
  p.x -= h * .28; p.y -= h * .1; z += h * .13; car.leaves.rotation.z = -h * .35 + .35 * (1 - k); car.root.scale.set(1 + h * .06, 1 - h * .05, 1 + h * .06);
  if (t > T.go) { const q = seg(t, T.go, T.land), e = io(q), f = inn(q) * .5 + q * .5; const mid = V3(at.x * .4 + HOME.x * .6 + .6, at.y + 1.6, at.z + 2.4); p = bez(at, mid, HOME, f); z = lerp(rz, HZ, e); sy = Math.PI * 4 * ioS(q); s = lerp(1.27, 1, e); car.leaves.rotation.z = -.3 * Math.sin(Math.PI * q); }
  const dl = t - T.land; if (dl > 0) { const j = Math.exp(-dl * 11) * Math.cos(dl * 34); car.root.scale.set(1 + j * .09, 1 - j * .07, 1 + j * .09); car.leaves.rotation.z = Math.exp(-dl * 7) * Math.sin(dl * 26) * .22; p.z -= j * .1; }
  carH.position.copy(p); carH.rotation.set(sx, sy, z); carH.scale.setScalar(s); car.setBites(t < T.b1 ? 0 : t < T.b2 ? 1 : t < T.go + (T.land - T.go) * .45 ? 2 : 0);
  const loc = (y) => V3(.55, y, .55).applyEuler(new THREE.Euler(0, 0, rz)).multiplyScalar(1.27).add(at); crumbs[0].at(t - T.b1, loc(1.05)); crumbs[1].at(t - T.b2, loc(.0));
}
const landBounce = (t, T) => { const d = t - T; if (d > 0) { const j = Math.exp(-d * 9) * Math.sin(d * 30); sheet.rotation.x += j * .10; sheet.rotation.y += j * .09; O.bend.uB.value += j * .35; O.bend.uPh.value = d * 20; } };


const intro = {
  T: { in: 1.95, stop: 2.38, b1: 2.42, b2: 2.68, go: 2.86, land: 3.2 }, S: strokes(.98, [.23, .06, .15, .09]),
    pose(t) { const k = seg(t, 0, .95), e = out(k); const p = bez(V3(-3.5, 9, -26), V3(4.5, 3, -4), V3(-.17, .10, 0), e); sheet.position.copy(p); sheet.rotation.set(lerp(-1.1, 0, back(k, 1.0)), lerp(-Math.PI * 4, 0, out(k)), lerp(1.2, TILT, out(k)));
      O.bend.uA.value = lerp(1.5, 0, ioS(k)); O.bend.uB.value = (1 - e) * 1.1 + .25 * Math.exp(-Math.max(0, t - .7) * 6) * Math.sin(t * 22) * (t > .7 ? 1 : 0); O.bend.uPh.value = t * 13; O.bend.uC.value = lerp(1.1, .38, k) * (1 - ioS(seg(t, 2.86, 3.3))); O.bend.uDir.value.set(.8, .6);
      const w = seg(t, .9, 2.0); sheet.rotation.y += Math.sin(w * Math.PI) * -.10; sheet.rotation.x += Math.sin(w * Math.PI) * -.13;
      penAt(t, this.S, V3(9, 7, 9), V3(10, 9, 10), .62, 2.32); carrot(t, this.T, V3(8, -9, 10), V3(-.45, -.1, 5.0), -.55); landBounce(t, this.T.land);
      const sw = ioS(seg(t, .9, 2.9)); camSet(V3(Math.sin(sw * Math.PI) * 2.2, Math.sin(sw * Math.PI) * -1.6, D), V3(0, 0, 0)); },
};
export const LAND = 3.2;

/* o: { host, canvas, layout() => { x, y, h } в долях, onLand(), onBite(n) } */
export function mount({ host, canvas, layout, onLand, onBite, still }) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.setClearColor(0, 0); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.NoToneMapping;
  const pm = new THREE.PMREMGenerator(R); sc.environment = pm.fromScene(new RoomEnvironment(), .03).texture;
  let W = 1, H = 1, t0 = null, clock = null, landed = false, seen = true, raf = 0, held = null;
  const size = () => { W = host.clientWidth; H = host.clientHeight; R.setPixelRatio(Math.min(devicePixelRatio, LOW ? 2 : 1.75)); R.setSize(W, H, false); const a = W / H; cam.aspect = a; cam.fov = 2 * Math.atan(Math.max(6.2, 5.4 / a) / D) * 180 / Math.PI; };
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  /* укусы по нажатию */
  const bite = { n: 0, at: -9, back: -9 }, crumbAt = V3(0, 0, 0);
  function doBite(now) {
    if (!landed || now - bite.back < .9 || now - bite.at < .18 || bite.n > 1) return false;
    const y = bite.n ? 0 : 1.05; crumbAt.copy(V3(-.3, y, .8).applyEuler(new THREE.Euler(0, 0, HZ)).add(HOME));
    bite.n++; bite.at = now; car.setBites(bite.n); onBite?.(bite.n); return true;
  }
  function idle(now) {
    ptr.sx += (ptr.x - ptr.sx) * .06; ptr.sy += (ptr.y - ptr.sy) * .06;
    stage.rotation.y += ptr.sx * .32; stage.rotation.x += ptr.sy * .22;
    if (!still) { stage.position.y += Math.sin(now * 1.1) * .08; O.bend.uB.value += .05 * Math.sin(now * .9); O.bend.uPh.value = now * 1.2; carH.rotation.z += Math.sin(now * 1.3 + 1) * .02; }
    const d = now - bite.at; if (d < 1) { const h = Math.exp(-d * 11) * Math.sin(d * 44); carH.position.x -= h * .3; carH.rotation.z += h * .16; car.leaves.rotation.z -= h * .4; car.root.scale.set(1 + h * .07, 1 - h * .06, 1 + h * .07); }
    crumbs[0].at(bite.n === 1 ? d : -1, crumbAt); crumbs[1].at(bite.n === 2 ? d : -1, crumbAt);
    if (bite.n === 2 && d > 1.5) { bite.back = now; bite.n = 3; }
    const q = seg(now, bite.back, bite.back + .85); if (bite.n === 3) { const a = Math.sin(Math.PI * q); carH.position.z += a * 3; carH.position.y += a * 1.1; carH.rotation.y += Math.PI * 4 * ioS(q); if (q > .5) car.setBites(0); else car.setBites(2); if (q >= 1) bite.n = 0; }
    else car.setBites(bite.n);
  }
  function draw(now) {
    const t = held ?? (still ? 9 : clock ? clock() : t0 === null ? 0 : now - t0);
    if (!landed && t >= LAND) { landed = true; onLand?.(); }
    reset(); intro.pose(Math.max(.001, t)); if (t > LAND) idle(now);
    const L = layout(), k = still ? 1 : io(seg(t, LAND - .28, LAND + .62));
    const p = Math.min(1, Math.max(0, -host.getBoundingClientRect().top / H)); // уход вверх при прокрутке
    stage.rotation.x -= p * .75; stage.rotation.y += p * .9; stage.position.z += p * 5;
    // высота предмета 9 единиц; вписываем его в долю L.h высоты экрана со сдвигом кадра
    const view = 2 * D * Math.tan(cam.fov * Math.PI / 360); cam.zoom = lerp(1, L.h * view / 9, k);
    cam.setViewOffset(W, H, lerp(0, .5 - L.x, k) * W, lerp(0, .5 - L.y, k) * H, W, H);
    R.render(sc, cam);
  }
  const loop = (ms) => { raf = 0; if (!seen || document.hidden) return; draw(ms / 1000); if (!still) raf = requestAnimationFrame(loop); };
  const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
  size(); new ResizeObserver(() => { size(); wake(); }).observe(host);
  new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (seen) wake(); }).observe(host); document.addEventListener('visibilitychange', wake);
  // прогрев: все детали попадают в память видеокарты до первого кадра, иначе заставка дёргается
  reset(); [2.5, 2.75, 1.2, .3].forEach((t) => { reset(); intro.pose(t); R.render(sc, cam); });
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  const over = (e) => { if (!landed) return false; const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v2, cam); return ray.intersectObjects([carH], true).length > 0; };
  return {
    play(c) { clock = c || null; t0 = performance.now() / 1000; landed = false; bite.n = 0; wake(); },
    skip() { if (!landed) { clock = null; t0 = performance.now() / 1000 - LAND + .02; } },
    bite: () => doBite(performance.now() / 1000), over, seek(t) { held = t; draw(performance.now() / 1000); },
    get landed() { return landed; },
  };
}
