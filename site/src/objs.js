import * as THREE from 'three';
import { Brush, Evaluator, SUBTRACTION } from 'three-bvh-csg';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
/* меньше вершин на телефоне */
const LOW = globalThis.matchMedia?.('(max-width: 760px)').matches;
export const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const col = (h) => new THREE.Color(h);
// координаты «ровного» листка ярлыка (px) -> локальные координаты листка
export const P = (u, v) => new THREE.Vector2((u - 495) / 100, (502 - v) / 100);

/* изгиб листка: общий для бумаги и всего, что на ней лежит */
export const bend = { uA: { value: 0 }, uB: { value: 0 }, uPh: { value: 0 }, uC: { value: 0 }, uDir: { value: new THREE.Vector2(1, 0) } };
const GLSL = `
uniform float uA,uB,uPh,uC; uniform vec2 uDir;
float bz(vec2 p){ float d=dot(p,uDir); float c=max(0.,dot(p-vec2(1.3,-2.6),normalize(vec2(.62,-.78))));
 return uA*d*d*.06+uB*sin(d*.85+uPh)*.55+uC*c*c*.42; }
`;
export function bendable(mat) {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, bend);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + GLSL)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        { float e=.02; vec2 q=position.xy; float gx=(bz(q+vec2(e,0.))-bz(q-vec2(e,0.)))/(2.*e), gy=(bz(q+vec2(0.,e))-bz(q-vec2(0.,e)))/(2.*e);
          objectNormal=normalize(objectNormal+vec3(-gx,-gy,0.)*objectNormal.z+vec3(0.,0.,gx*objectNormal.x+gy*objectNormal.y)); }`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.z+=bz(position.xy);');
  };
  mat.customProgramCacheKey = () => 'bend' + mat.type; return mat;
}
const depthOf = (extra = {}) => bendable(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide, ...extra }));

/* ---------- бумага ---------- */
function paperCanvas(front) {
  const K = LOW ? 1.6 : 2.2, W = 660, H = 880, x0 = 165, y0 = 62; const c = document.createElement('canvas'); c.width = W * K; c.height = H * K;
  const g = c.getContext('2d'); g.scale(K, K); g.translate(-x0, -y0);
  g.beginPath(); g.moveTo(196, 80); g.lineTo(795, 80); g.lineTo(795, 921); g.lineTo(196, 921);
  for (let i = 0; i < 15; i++) { const y = 921 - i * 56.07; g.lineTo(177.5, y - 28); g.lineTo(196, y - 56.07); }
  g.closePath(); g.save(); g.clip(); g.fillStyle = '#FEFEFA'; g.fillRect(100, 0, 900, 1000);
  const r = rng(5); for (let i = 0; i < 5200; i++) { g.fillStyle = r() > .5 ? 'rgba(120,110,80,.035)' : 'rgba(255,255,255,.5)'; g.fillRect(170 + r() * 640, 70 + r() * 860, 1 + r() * 3.5, .7); }
  g.strokeStyle = '#C6D9E8'; g.lineWidth = 4.2; for (let i = 0; i < 11; i++) { g.beginPath(); g.moveTo(196.5 + i * 56.15, 70); g.lineTo(196.5 + i * 56.15, 930); g.stroke(); }
  for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(196, 80 + i * 56.1); g.lineTo(800, 80 + i * 56.1); g.stroke(); }
  g.strokeStyle = 'rgba(240,120,108,.68)'; g.lineWidth = 7; const mx = front ? 727.5 : 264; g.beginPath(); g.moveTo(mx, 70); g.lineTo(mx, 930); g.stroke();
  g.restore(); g.globalCompositeOperation = 'destination-out';
  for (const y of [239, 763]) { g.beginPath(); g.arc(233, y, 24.5, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true;
  return { t, w: W / 100, h: H / 100, cx: (x0 + W / 2 - 495) / 100, cy: (502 - y0 - H / 2) / 100 };
}
export function makePaper() {
  const g = new THREE.Group(), f = paperCanvas(true); const geo = new THREE.PlaneGeometry(f.w, f.h, 60, 80); geo.translate(f.cx, f.cy, 0);
  const m = bendable(new THREE.MeshPhysicalMaterial({ map: f.t, alphaTest: .5, roughness: .86, side: THREE.DoubleSide, sheen: .2 }));
  const a = new THREE.Mesh(geo, m); a.castShadow = a.receiveShadow = true; a.customDepthMaterial = depthOf({ map: f.t, alphaTest: .5 }); g.add(a); return g;
}
/* ---------- чернила: объёмные мазки, запечены в координатах листка ---------- */
const COR = '#F0593F', NAV = '#1D2F6B';
const inkMat = (c, o = {}) => bendable(new THREE.MeshPhysicalMaterial({ color: c, roughness: .42, clearcoat: .35, clearcoatRoughness: .3, ...o }));
export function inkMesh(c, o) { const m = new THREE.Mesh(new THREE.BufferGeometry(), inkMat(c, o)); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = depthOf(); return m; }
function capsule(a, b, w, h, z) {
  const L = Math.max(a.distanceTo(b), .001); const g = new THREE.CapsuleGeometry(w / 2, L, 10, 20, Math.max(1, Math.ceil(L * 5)));
  g.scale(1, 1, h / w * 1); g.rotateZ(Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, z); return g;
}
export function strokeGeo(pts, p, w, h, z = .02) { // ломаная, прорисованная на долю p
  let T = 0; for (let i = 1; i < pts.length; i++) T += pts[i].distanceTo(pts[i - 1]); let L = T * p; const out = [];
  for (let i = 1; i < pts.length && L > 0; i++) { const d = pts[i].distanceTo(pts[i - 1]), k = Math.min(1, L / d); out.push(capsule(pts[i - 1], pts[i - 1].clone().lerp(pts[i], k), w, h, z)); L -= d; }
  return out.length ? mergeGeometries(out) : new THREE.BufferGeometry();
}
export function pointAt(pts, p) { let T = 0; for (let i = 1; i < pts.length; i++) T += pts[i].distanceTo(pts[i - 1]); let L = T * p; for (let i = 1; i < pts.length; i++) { const d = pts[i].distanceTo(pts[i - 1]); if (L <= d) return pts[i - 1].clone().lerp(pts[i], L / d); L -= d; } return pts[pts.length - 1].clone(); }
export const TICK = (i) => [P(301, 256 + 242 * i), P(346, 304 + 242 * i), P(441, 178 + 242 * i)];
export const STRIKE = (i) => [P(451, 266 + 242 * i), P(722, 254 + 242 * i)];
export const WAVE = (i) => { const c = new THREE.CubicBezierCurve(P(463, 266 + 242 * i), P(575, 226 + 242 * i), P(612, 298 + 242 * i), P(718, 262 + 242 * i)); return c.getPoints(22); };
export const tickMesh = () => inkMesh(COR), strikeMesh = () => inkMesh(COR);
export function waveMesh() { return inkMesh('#33437C', { roughness: .5, clearcoat: .35 }); }
export const boxC = (i) => P(345.5, 258 + 242 * i);
export function makeBox(i) { // рамка с белой серединой; центр в boxC(i)
  const rr = (s, w, r) => { const h = w / 2; s.moveTo(-h + r, -h); s.lineTo(h - r, -h); s.absarc(h - r, -h + r, r, -Math.PI / 2, 0); s.lineTo(h, h - r); s.absarc(h - r, h - r, r, 0, Math.PI / 2); s.lineTo(-h + r, h); s.absarc(-h + r, h - r, r, Math.PI / 2, Math.PI); s.lineTo(-h, -h + r); s.absarc(-h + r, -h + r, r, Math.PI, Math.PI * 1.5); return s; };
  const s = rr(new THREE.Shape(), 1.40, .28), h = rr(new THREE.Path(), 1.13, .14); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelThickness: .045, bevelSize: .03, bevelSegments: 5, curveSegments: 14 });
  const wg = new THREE.ShapeGeometry(rr(new THREE.Shape(), 1.2, .16), 8); wg.translate(0, 0, .012);
  const c = boxC(i); g.translate(c.x, c.y, .03); wg.translate(c.x, c.y, 0);
  const o = new THREE.Group(); const a = inkMesh(NAV); a.geometry = g; const b = inkMesh('#ffffff', { roughness: .8, clearcoat: 0 }); b.geometry = wg; b.castShadow = false; b.material.side = THREE.DoubleSide; o.add(a, b); return o;
}

/* ---------- морковка ---------- */
const prof = (y) => { // y: -2.25 (кончик) .. 2.2 (плечи)
  const k = (y + 2.25) / 4.45; if (k <= 0 || k >= 1) return 0; let r = .80 * Math.pow(k, .82) * (1 - .10 * k); if (k > .93) r *= Math.sqrt(Math.max(0, 1 - Math.pow((k - .93) / .07, 2) * .82)); if (k < .03) r *= Math.sqrt(k / .03); return r; };
const R0 = rng(11); const GR = Array.from({ length: 34 }, () => ({ y: -2 + R0() * 4.0, a: R0() * 6.283, w: .35 + R0() * .7, d: .5 + R0() * .5 }));
function skinGeo() {
  const N = LOW ? 64 : 88, M = LOW ? 84 : 116, pos = [], colr = [], idx = []; const c1 = col('#F57A12'), c2 = col('#FF9429'), cg = col('#B4480A'), cs = col('#C4580C');
  for (let j = 0; j <= M; j++) for (let i = 0; i < N; i++) {
    const y = -2.25 + 4.45 * j / M, a = i / N * 2 * Math.PI; let r = prof(y), gv = 0;
    for (const q of GR) { let da = Math.atan2(Math.sin(a - q.a), Math.cos(a - q.a)); if (Math.abs(da) > q.w) continue; const yy = y - q.y + .10 * da * da / q.w; gv = Math.max(gv, Math.exp(-Math.pow(yy / .028, 2)) * Math.pow(Math.cos(da / q.w * Math.PI / 2), .7) * q.d); }
    r *= 1 + .012 * Math.sin(y * 7 + Math.sin(a * 2)) + .012 * Math.sin(a * 3 + y * 2); r = Math.max(0, r - gv * .06);
    if (j === 0 || j === M) r = 0; pos.push(r * Math.cos(a), y, r * Math.sin(a));
    const cc = c1.clone().lerp(c2, .5 + .5 * Math.sin(y * 3.1 + a * 2.0)); cc.lerp(cg, gv * .95); if (y > 1.95) cc.lerp(cs, (y - 1.95) / .25 * .8); colr.push(cc.r, cc.g, cc.b);
  }
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + (i + 1) % N, c = a + N, d = b + N; if (j > 0) idx.push(a, c, b); if (j < M - 1) idx.push(b, c, d); }
  // замыкаем полюса: верхний ряд с нулевым радиусом сливается
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.setIndex(idx); g.computeVertexNormals();
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); return g;
}
const skinM = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .42, emissive: '#F06400', emissiveIntensity: .16, clearcoat: .5, clearcoatRoughness: .3, side: THREE.DoubleSide });
const fleshM = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .5, emissive: '#FFA83A', emissiveIntensity: .42, clearcoat: .4, clearcoatRoughness: .35, side: THREE.DoubleSide });
const hash = (x, y, z) => { const s = Math.sin(x * 12.99 + y * 78.23 + z * 37.7) * 43758.5; return s - Math.floor(s); };
function biteBrushes(yc) { const out = []; const add = (x, y, z, r, n = 40) => { const g = new THREE.SphereGeometry(r, n, n); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i), u = v.clone().normalize(); const k = 1 + .018 * Math.sin(u.x * 23 + u.y * 9) * Math.sin(u.y * 21 + u.z * 13); p.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3).fill(1), 3)); const b = new Brush(g, fleshM); b.position.set(x, y, z); b.updateMatrixWorld(); out.push(b); };
  const R = prof(yc), X = R + .20, Z = .26; add(X, yc, Z, .60, LOW ? 28 : 40); for (let i = -2; i <= 2; i++) { const a = Math.PI + i * .50; add(X + .56 * Math.cos(a), yc + .56 * Math.sin(a), Z + .06, .17, 16); } return out; }
export function makeCarrot() {
  const root = new THREE.Group(), ev = new Evaluator(); ev.useGroups = true; ev.attributes = ['position', 'normal', 'uv', 'color'];
  const paint = (m) => { const g = m.geometry, p = g.attributes.position, c = g.attributes.color, core = col('#FFC65C'), ring = col('#FF9A2E'), out = col('#FFB04A'), edge = col('#F57F1A'); const ms = Array.isArray(m.material) ? m.material : [m.material];
    for (const gr of g.groups) { if (ms[gr.materialIndex] !== fleshM) continue; for (let k = gr.start; k < gr.start + gr.count; k++) { const i = g.index ? g.index.getX(k) : k; const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z) / Math.max(.2, prof(y)); const cc = r < .42 ? core.clone().lerp(ring, Math.pow(r / .42, 4)) : ring.clone().lerp(out, Math.min(1, (r - .42) / .25)); if (r > .86) cc.lerp(edge, (r - .86) / .14); cc.offsetHSL(0, 0, (hash(x * 9 | 0, y * 9 | 0, z * 9 | 0) - .5) * .03); c.setXYZ(i, cc.r, cc.g, cc.b); } } return m; };
  const whole = new Brush(skinGeo(), skinM); whole.updateMatrixWorld();
  let cur = whole; const st = [whole];
  for (const y of [1.05, .0]) { for (const b of biteBrushes(y)) { cur = ev.evaluate(cur, b, SUBTRACTION); } st.push(paint(cur)); }
  st.forEach((m) => { m.castShadow = m.receiveShadow = true; root.add(m); });
  // ботва
  const lv = new THREE.Group(); lv.position.set(0, 2.08, 0); root.add(lv); const geos = []; const R = rng(3);
  const leaf = () => { const g = new THREE.SphereGeometry(1, 10, 8); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const w = Math.sqrt(Math.max(0, 1 - y * y)) ; const t = (y + 1) / 2; p.setXYZ(i, x * .36 * (1.1 - .35 * t), t, z * .13 + .10 * t * t - Math.abs(x) * -.12); } g.computeVertexNormals(); return g; };
  const colour = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3), p = g.attributes.position; for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
  const fr = [[.46, 2.2, -.15, 0], [.18, 2.35, -.25, .1], [-.20, 2.15, -.1, -.1], [-.58, 2.05, -.05, 0], [-.02, 1.75, .55, .2], [.30, 1.5, .5, .1], [-.38, 1.55, .5, 0]];
  fr.forEach(([an, L, dz, cv], fi) => {
    const d = new THREE.Vector3(-Math.sin(an), Math.cos(an), dz * .5).normalize(); const pts = [0, .33, .66, 1].map((k) => new THREE.Vector3(d.x * L * k + (-an * .35) * k * k * .5, d.y * L * k, d.z * L * k + .12 * k * k)); const cu = new THREE.CatmullRomCurve3(pts);
    geos.push(colour(new THREE.TubeGeometry(cu, 16, .042, 8), col('#4E8F26'))); const n = 7;
    for (let i = 0; i < n; i++) { const k = .36 + .62 * i / (n - 1), q = cu.getPoint(Math.min(1, k)), tg = cu.getTangent(Math.min(1, k)); const base = Math.atan2(-tg.x, tg.y);
      for (const s of i === n - 1 ? [-1, 0, 1] : [-1, 1]) { const g = leaf(), sz = (.46 - .16 * i / n) * (.9 + R() * .2); g.scale(sz, sz, sz); g.rotateX(.25 + R() * .25); g.rotateY(s * .35); g.rotateZ(base - s * (.95 - .25 * i / n)); g.translate(q.x, q.y, q.z); const c = col('#3E9A33').lerp(col('#7CC552'), R() * .75 + (fi > 3 ? .1 : 0)); geos.push(colour(g, c)); } }
  });
  const crown = colour(new THREE.SphereGeometry(.30, 24, 12), col('#5C8F26')); crown.scale(1, .28, 1); crown.translate(0, .06, 0); geos.push(crown);
  const lm = new THREE.Mesh(mergeGeometries(geos.map((g) => { g = g.index ? g.toNonIndexed() : g; return g; })), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .5, emissive: '#3E8F2A', emissiveIntensity: .10, clearcoat: .3, clearcoatRoughness: .4, side: THREE.DoubleSide }));
  lm.castShadow = lm.receiveShadow = true; lv.add(lm);
  return { root, leaves: lv, setBites: (n) => st.forEach((m, i) => m.visible = i === n) };
}
export function makeCrumbs(n, seed) {
  const g = new THREE.Group(), R = rng(seed), arr = [];
  for (let i = 0; i < n; i++) { const ge = new THREE.IcosahedronGeometry(1, 1); const p = ge.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), h = .7 + .6 * hash(Math.round(x * 50) + i, Math.round(y * 50), Math.round(z * 50)); p.setXYZ(k, x * h, y * h * .75, z * h); } ge.computeVertexNormals();
    const m = new THREE.Mesh(ge, new THREE.MeshPhysicalMaterial({ color: ['#FF9A2E', '#FFB955', '#F57A12', '#FFA63A'][i % 4], roughness: .5, clearcoat: .4 })); m.castShadow = i < 7; g.add(m);
    const a = R() * 6.283, sp = 3 + R() * 8; arr.push({ m, v: new THREE.Vector3(Math.cos(a) * sp + 2.2, Math.sin(a) * sp + 3.5, -1 + R() * 9), s: i < 7 ? .13 + R() * .13 : .03 + R() * .08, w: new THREE.Vector3(R() * 18 - 9, R() * 18 - 9, R() * 18 - 9) }); }
  return { g, at(dt, o) { arr.forEach(({ m, v, s, w }) => { m.visible = dt > 0 && dt < 1.3; if (!m.visible) return; const dr = (1 - Math.exp(-1.6 * dt)) / 1.6; m.position.set(o.x + v.x * dr, o.y + v.y * dr - 15 * dt * dt * .5, o.z + v.z * dr); m.scale.setScalar(s * Math.min(1, dt * 30 + .2) * (1 - Math.max(0, (dt - .8) / .5))); m.rotation.set(w.x * dt, w.y * dt, w.z * dt); }); } };
}
/* ---------- ручка: кончик в начале координат, тело вдоль +Y ---------- */
export function makePen() {
  const g = new THREE.Group(); const L = (pts, m) => { const o = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 56), m); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const lac = new THREE.MeshPhysicalMaterial({ color: '#24387A', roughness: .22, clearcoat: 1, clearcoatRoughness: .05 }), cor = new THREE.MeshPhysicalMaterial({ color: '#F0593F', roughness: .25, clearcoat: 1, clearcoatRoughness: .08 }), met = new THREE.MeshPhysicalMaterial({ color: '#E9E4D8', metalness: 1, roughness: .18 }), gold = new THREE.MeshPhysicalMaterial({ color: '#F1C56B', metalness: 1, roughness: .2 });
  L([[0, 0], [.05, .01], [.085, .06], [.10, .16], [.10, .26]], cor);
  L([[.10, .24], [.13, .26], [.24, .72], [.275, .95], [.275, .98]], met);
  L([[.275, .98], [.305, 1.0], [.305, 1.08], [.275, 1.10]], gold);
  L([[.28, 1.1], [.315, 1.3], [.335, 2.0], [.34, 3.4], [.335, 3.5]], lac);
  L([[.335, 3.5], [.365, 3.52], [.365, 3.68], [.335, 3.7]], gold);
  L([[.335, 3.7], [.34, 3.9], [.325, 5.2], [.29, 5.45], [.29, 5.5]], cor);
  L([[.29, 5.5], [.30, 5.52], [.29, 5.68], [.18, 5.78], [0, 5.8]], gold);
  const cs = new THREE.CatmullRomCurve3([[0, 5.35, .30], [0, 5.36, .47], [0, 5.2, .5], [0, 4.4, .47], [0, 3.95, .40]].map((a) => new THREE.Vector3(...a))); const cg = new THREE.TubeGeometry(cs, 40, .06, 12); cg.scale(1.5, 1, 1); const c = new THREE.Mesh(cg, gold); c.castShadow = true; g.add(c);
  return g;
}
