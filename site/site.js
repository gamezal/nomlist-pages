import { T, LANGS, NAMES } from './text.js';
import { RING, RECIPES, KITCHEN, PICS } from './data/shop.js';
import { GRAMS, UNITS } from './data/menu.js';
import { parse, info } from './data/parse.js'; // справочник и разбор фраз из самого приложения

/* PT: номер разработчика из ссылки кампании в App Store Connect. Пока пусто, ссылка обычная, без метки */
const PT = '', APP = 'https://apps.apple.com/app/id6848204865' + (PT && '?pt=' + PT + '&ct=site&mt=8'), SHARE = 'https://gamezal.github.io/nomlist-pages/l.html#';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
// все картинки товаров лежат одним файлом, каждая рисуется на своём маленьком холсте
const sheet = new Image(); sheet.src = '/img/products.webp'; const sheetOk = sheet.decode();
const pic = (id) => { const c = el('canvas', 'pic'), n = PICS.indexOf(id); c.width = c.height = 144; c.setAttribute('aria-hidden', 'true'); const d = () => c.getContext('2d').drawImage(sheet, n % 20 * 144, Math.floor(n / 20) * 144, 144, 144, 0, 0, 144, 144); if (sheet.complete && sheet.naturalWidth) d(); else sheetOk.then(d).catch(() => {}); return c; };
const mem = { get(k) { try { return JSON.parse(localStorage.getItem('nomlist.site.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('nomlist.site.' + k, JSON.stringify(v)); } catch { /* без памяти тоже работает */ } } };

/* true показывает метку «скоро» у сохранённых меню. 1.4.1 вышла 28.12.2026, метка снята */
const NEXT = false;
/* язык: из адреса (/de/), из ссылки (?l=de), выбранный раньше, язык браузера, иначе английский */
const inPath = () => location.pathname.split('/')[1];
let lang = [inPath(), new URLSearchParams(location.search).get('l'), mem.get('lang'), ...(navigator.languages || []).map((x) => x.slice(0, 2).toLowerCase())].find((x) => LANGS.includes(x)) || 'en', t = T[lang];
const eur = (v) => '€' + v.toFixed(2).replace('.', lang === 'en' ? '.' : ','), num = (v) => Math.round(v).toLocaleString(lang).replace(/\s/g, '\u00a0');
const say = (s) => { $('#live').textContent = s; };
const paint = (e, c) => { e.style.setProperty('--c', c[0]); e.style.setProperty('--d', c[1]); };

/* ---------- листок посетителя ---------- */
const good = (i) => { try { return i && ['уп', 'г', 'шт'].includes(i.u) && i.q > 0 && !!info('ru', i.id, i.u, i.q).n; } catch { return false; } };
let list = (mem.get('list') || [{ id: 'milk', u: 'уп', q: 2 }, { id: 'eggs', u: 'уп', q: 1, done: true }]).filter(good);
const defUnit = (id) => (['cucumber', 'pepper', 'salad', 'avocado', 'croissant'].includes(id) ? 'шт' : 'уп');
function add(id, u, q) {
  const row = list.find((i) => i.id === id && i.u === u);
  if (row) { row.q += q; row.done = false; } else if (list.length < 40) list.push({ id, u, q });
  drawList(id); say(info(lang, id, u, q).n + ', ' + t.items(list.length));
}
function drawList(fresh) {
  mem.set('list', list);
  $('#rows').replaceChildren(...list.map((i) => {
    const f = info(lang, i.id, i.u, i.q), li = el('li', i.id === fresh ? 'new' : ''), box = el('input'), lab = el('label'), nm = el('span', 'nm', f.n), qt = el('span', 'qt', f.l, el('br'), '≈ ' + eur(f.e)), x = el('button', 'x');
    li.dataset.id = i.id; box.type = 'checkbox'; box.checked = !!i.done; x.type = 'button'; x.setAttribute('aria-label', t.remove + ': ' + f.n);
    box.onchange = () => { i.done = box.checked; totals(); mem.set('list', list); };
    x.onclick = () => { list = list.filter((j) => j !== i); drawList(); };
    lab.append(box, pic(i.id), nm, qt); li.append(lab, x); return li;
  }));
  totals();
}
let shown = 0;
function totals() {
  let e = 0, k = 0, all = 0; for (const i of list) { const f = info(lang, i.id, i.u, i.q); all += f.e; if (!i.done) { e += f.e; k += f.k; } }
  $('#meta').textContent = list.length ? t.done(list.filter((i) => i.done).length, list.length) : ''; $('#sumk').textContent = num(k) + ' ' + t.kcal;
  const from = shown, t0 = performance.now(); shown = e; clearInterval(totals.tm);
  const put = (v) => { $('#sum').textContent = '≈ ' + eur(v); $('#mini b').textContent = '≈ ' + eur(v); };
  if (calm || from === e) put(e); else totals.tm = setInterval(() => { const p = clamp((performance.now() - t0) / 450); put(from + (e - from) * (1 - (1 - p) ** 3)); if (p === 1) clearInterval(totals.tm); }, 24);
  drawEnd(); mini();
}
/* предмет летит по дуге на листок, а если листка не видно, то на закладку внизу */
function fly(id, from, done) {
  const r = from.getBoundingClientRect(), sh = $('#sheet').getBoundingClientRect(), vis = sh.top < innerHeight - 140 && sh.bottom > 120;
  if (calm || !r.width) return done();
  const m = $('#mini'); let tx, ty;
  if (vis) { const row = $(`#rows li[data-id="${id}"]`)?.getBoundingClientRect(); tx = sh.left + 118; ty = clamp(row ? row.top + 30 : ($('#rows').getBoundingClientRect().bottom + 30), 60, innerHeight - 40); }
  else { m.hidden = false; m.classList.remove('off'); tx = innerWidth - 130; ty = innerHeight - 50; }
  const im = pic(id); im.classList.add('fly'); document.body.append(im); const x = r.left + r.width / 2 - 60, y = r.top + r.height / 2 - 60, h = 170 + Math.abs(tx - x) * .16, K = [];
  for (let i = 0; i <= 20; i++) { const p = i / 20, s = 1.25 - .87 * p * p; K.push({ transform: `translate(${x + (tx - 60 - x) * p}px,${y + (ty - 60 - y) * p - Math.sin(Math.PI * p) * h}px) scale(${s}) rotate(${p * 380}deg)` }); }
  im.animate(K, { duration: 680, easing: 'cubic-bezier(.4,.1,.7,1)' }).onfinish = () => { im.remove(); done(); if (!vis) { m.classList.remove('pop'); void m.offsetWidth; m.classList.add('pop'); } };
}
function flyAll(items, src) { items.forEach((i, n) => setTimeout(() => fly(i.id, src(i, n), () => add(i.id, i.u, i.q)), calm ? 0 : n * 130)); }
$$('.sizes button').forEach((b) => { b.onclick = () => { setSize(+b.dataset.s); mem.set('size', +b.dataset.s); }; });
const setSize = (s) => { $('#sheet').dataset.size = s; $$('.sizes button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.s === s)); };

/* ---------- карусель: те же правила, что в приложении ---------- */
const ring = $('#ring'); let cat = 'veg', tiles = [], rot = 0, goal = 0, vel = 0, drag = null, ringSeen = false;
const ids = () => RING[cat], step = () => 360 / tiles.length;
function drawRing() {
  $$('.tile').forEach((e) => e.remove()); tiles = ids().map((id, i) => {
    const u = defUnit(id), f = info(lang, id, u, 1), b = el('button', 'tile' + (f.n.replace(/\u00ad/g, '').length > 11 ? ' long' : '')), sp = el('span', 'spin'), kc = info(lang, id, 'г', 100).k;
    sp.style.backgroundImage = `url(/img/spin/${id}.webp)`; paint(b, f.c); b.append(sp, el('b', '', f.n), el('i', '', '≈ ' + eur(f.e)), el('small', '', f.l + ', ' + Math.round(kc) + ' ' + t.kcal + '/100 ' + (lang === 'ru' ? 'г' : 'g')));
    b.onclick = (e) => { if (drag?.moved) return; e.stopPropagation(); goal = near(-i * step()); fly(id, sp, () => add(id, u, 1)); b.firstChild.animate([{ transform: 'none' }, { transform: 'scale(1.16)' }, { transform: 'none' }], 260); };
    b.onfocus = () => { if (b.matches(':focus-visible')) goal = near(-i * step()); };
    ring.append(b); return { b, sp };
  }); $('.plate').style.zIndex = 0;
}
const near = (a) => a + 360 * Math.round((goal - a) / 360);
let last = 0;
function spinRing(now) {
  const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
  if (!drag) { if (Math.abs(vel) > 14) { goal += vel * dt; vel *= .94; if (Math.abs(vel) <= 14) goal = Math.round(goal / step()) * step(); } rot += (goal - rot) * (calm ? 1 : 1 - Math.exp(-dt * 9)); }
  const R = Math.min(300, ring.clientWidth * .44);
  tiles.forEach(({ b, sp }, i) => {
    let a = ((i * step() + rot) % 360 + 540) % 360 - 180; const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), front = clamp((c - .8) / .2), back = c < 0;
    b.style.transform = `translate3d(${s * R}px,${-c * 14 + (back ? -24 : 0)}px,${(c - 1) * R}px) rotateY(${back ? a - 180 * Math.sign(a || 1) : a * .72}deg) scale(${.82 + .2 * front})`;
    b.style.opacity = back ? .36 : clamp(.86 + front); b.style.zIndex = Math.round(c * 50) + 60; b.style.pointerEvents = back ? 'none' : ''; b.tabIndex = back ? -1 : 0;
    const fr = front > .9 && !calm ? Math.floor(now / 110) % 24 : ((Math.round(-a / 15) % 24) + 24) % 24; sp.style.backgroundPosition = `${fr / 23 * 100}% 0`;
  });
}
ring.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, r: rot, id: e.pointerId, t: e.timeStamp, lx: e.clientX, moved: false }; vel = 0; });
addEventListener('pointermove', (e) => { if (!drag || drag.done || e.pointerId !== drag.id) return; const d = e.clientX - drag.x; if (Math.abs(d) > 7) drag.moved = true; if (!drag.moved) return; rot = goal = drag.r + d * .28; const dt = e.timeStamp - drag.t; if (dt > 0) vel = vel * .6 + (e.clientX - drag.lx) / dt * 280 * .4; drag.lx = e.clientX; drag.t = e.timeStamp; });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { if (!drag) return; const d = drag; d.done = true; if (d.moved) { if (Math.abs(vel) <= 14) goal = Math.round(goal / step()) * step(); setTimeout(() => { if (drag === d) drag = null; }, 0); } else drag = null; });
$('#prev').onclick = () => { goal = (Math.round(goal / step()) + 1) * step(); }; $('#next').onclick = () => { goal = (Math.round(goal / step()) - 1) * step(); };

/* ---------- голос: фразу «произносит» прокрутка ---------- */
let words = [], voiceItems = [];
const bars = Array.from({ length: 70 }, (_, i) => { const b = el('i'); b.style.setProperty('--h', (.16 + .84 * Math.abs(Math.sin(i * .71) * Math.sin(i * .23 + 1) * Math.cos(i * 1.9))).toFixed(2)); return b; }); $('#wave').append(...bars);
const card = (f, id, tag = 'div') => { const c = el(tag, 'card'); paint(c, f.c); c.append(pic(id), el('div', '', el('b', '', f.n), el('span', '', f.l), el('span', '', '≈ ' + eur(f.e)))); return c; };
function drawVoice() {
  const P = $('#phrase'); P.replaceChildren(); words = [];
  for (const part of t.phrase.split(/(\{[^}]+\}[,.]?)/)) { const m = /^\{(\w+):([^}]+)\}(.*)$/.exec(part); if (m) { const e = el('em', '', el('span', '', m[2])); P.append(e, m[3]); words.push({ e: e.firstChild, id: m[1], em: e }); } else for (const w of part.split(/(\s+)/)) if (w.trim()) { const e = el('span', '', w); P.append(e); words.push({ e }); } else P.append(w); }
  voiceItems = parse(lang, t.phrase.replace(/\{\w+:([^}]+)\}/g, '$1')).items;
  $('#heard').replaceChildren(...voiceItems.map((i) => { const c = card(info(lang, i.id, i.u, i.q), i.id); c.dataset.id = i.id; return c; })); voiceScroll();
}
function voiceScroll() {
  const r = $('.track').getBoundingClientRect(), p = calm ? 1 : clamp((-r.top + innerHeight * .12) / (r.height - innerHeight) * 1.16), n = p * words.length;
  words.forEach((w, i) => { const on = i < n; w.e.classList.toggle('on', on); if (w.id) { w.em.classList.toggle('hit', on); $(`#heard [data-id="${w.id}"]`)?.classList.toggle('in', on); } }); bars.forEach((b, i) => b.classList.toggle('on', i / bars.length < p));
}
$('#voiceAll').onclick = () => flyAll(voiceItems, (i) => $(`#heard [data-id="${i.id}"] .pic`));
$('#try').onsubmit = (e) => { e.preventDefault(); const v = $('#say').value.trim() || t.tryPh; $('#say').value = v; readPhrase(v); };
function readPhrase(v) {
  const r = parse(lang, v), box = $('#got'); box.replaceChildren(...r.items.slice(0, 12).map((i) => { const c = card(info(lang, i.id, i.u, i.q), i.id, 'button'); c.type = 'button'; c.onclick = () => fly(i.id, $('.pic', c), () => add(i.id, i.u, i.q)); return c; }));
  if (!r.items.length) box.append(el('p', 'msg', t.none)); else { if (r.miss.length) box.append(el('p', 'msg', t.miss + r.miss.join(', '))); const b = el('button', 'btn lemon', t.all); b.type = 'button'; b.onclick = () => flyAll(r.items, (i, n) => box.children[n] || b); box.append(b); }
}

/* ---------- общий список: строка на экране — настоящий шифр AES-GCM, как и в приложении ---------- */
let fam = [{ id: 'bread' }, { id: 'cheese', done: true }], key; const famAdds = ['banana', 'coffee', 'tomato'];
async function encrypt(obj) {
  if (!crypto.subtle) return null; key ??= await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12)), b = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(obj)))); return btoa(String.fromCharCode(...iv, ...b));
}
const drawPhone = (n, fresh) => { $('#ph' + n + ' ul').replaceChildren(...fam.map((i) => { const li = el('li', (i.done ? 'done ' : '') + (i.id === fresh ? 'new' : '')), nm = info(lang, i.id, 'уп', 1).n, b = el('button'); b.type = 'button'; b.setAttribute('aria-pressed', !!i.done); b.setAttribute('aria-label', nm); b.onclick = () => { i.done = !i.done; drawPhone(n); send(1 - n, i.id); }; li.append(b, pic(i.id), el('span', '', nm)); return li; })); };
let sent = 0;
async function send(to, id) {
  const s = await encrypt(fam.map((i) => ({ ...i, n: info(lang, i.id, 'уп', 1).n }))) || '', box = $('#cipher'), me = ++sent, L = s.slice(0, 170);
  if (calm) { box.textContent = L; return drawPhone(to, id); }
  const t0 = performance.now(), dir = to; const f = () => { if (me !== sent) return drawPhone(to); const p = clamp((performance.now() - t0) / 900), n = Math.ceil(L.length * p); box.textContent = dir ? L.slice(0, n) : L.slice(L.length - n); if (p < 1) requestAnimationFrame(f); else drawPhone(to, id); }; f();
}
function drawFam() { drawPhone(0); drawPhone(1); $('.adds').replaceChildren(...famAdds.map((id) => { const f = info(lang, id, 'уп', 1), b = el('button', '', pic(id)); b.type = 'button'; paint(b, f.c); b.setAttribute('aria-label', f.n); b.disabled = fam.some((i) => i.id === id); b.onclick = () => famAdd(id); return b; })); }
function famAdd(id) { if (fam.some((i) => i.id === id)) return; fam.push({ id }); drawPhone(0, id); $$('.adds button')[famAdds.indexOf(id)].disabled = true; send(1, id); }

/* ---------- шесть видов ---------- */
const LOOKS = { classic: ['#D9E3D6', '#18261F', '#C8372A'], scales: ['#C6DDF0', '#10243A', '#C8301F'], shop: ['#0F4D46', '#FFFFFF', '#FFD65A'], air: ['#552464', '#FFF4EC', '#FFC145'], peach: ['#FFC796', '#43190A', '#C4451A'], garden: ['#FFEFAE', '#143420', '#267A3C'] }; let look = 'scales';
function drawLooks() {
  $('#names').replaceChildren(...Object.keys(LOOKS).map((k) => { const b = el('button', '', el('span', '', t.L[k]), el('small', '', k === 'classic' || k === 'scales' ? t.free : 'Pro')); b.type = 'button'; b.setAttribute('aria-pressed', k === look); b.onclick = (e) => setLook(k, e); return b; }));
  $('#lookA').src = `/img/looks/${look}-${lang}.webp`; $('#lookA').alt = 'NomList: ' + t.L[look];
}
async function setLook(k, e) {
  if (k === look) return; const old = look; look = k; const s = $('#looks'), w = $('.wipe', s), [bg, fg, ac] = LOOKS[k], src = `/img/looks/${k}-${lang}.webp`; $$('#names button').forEach((b, i) => b.setAttribute('aria-pressed', Object.keys(LOOKS)[i] === k));
  const im = new Image(); im.src = src; await im.decode().catch(() => {}); if (look !== k) return;
  s.style.setProperty('--fg', fg); s.style.setProperty('--ac', ac); const done = () => { $('#lookA').src = src; $('#lookA').alt = 'NomList: ' + t.L[k]; };
  if (calm) { s.style.setProperty('--bg', bg); return done(); }
  s.style.setProperty('--bg', LOOKS[old][0]); const r = s.getBoundingClientRect(), x = (e?.clientX || r.width / 2) - r.left, y = (e?.clientY || innerHeight / 2) - r.top, max = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)); w.style.background = bg;
  w.getAnimations().forEach((a) => a.cancel()); w.animate([{ clipPath: `circle(0 at ${x}px ${y}px)` }, { clipPath: `circle(${max}px at ${x}px ${y}px)` }], { duration: 750, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => s.style.setProperty('--bg', bg);
  const f = $('#flip'); f.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg)' }], { duration: 230, easing: 'ease-in' }).onfinish = () => { done(); f.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(12deg)', offset: .6 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' }); };
}

/* ---------- рецепты ---------- */
let dish = 0;
function drawRecipe(pop) {
  const r = RECIPES[dish]; $('#dishes').replaceChildren(...RECIPES.map((x, i) => { const b = el('button', '', x.n[lang]); b.type = 'button'; b.setAttribute('aria-pressed', i === dish); b.onclick = () => { dish = i; drawRecipe(true); }; return b; }));
  $('#dEur').textContent = '≈ ' + eur(r.eur); $('#dPer').textContent = t.per; $('#dInf').textContent = `${num(r.kc)} ${t.kcal}, ${r.t} ${t.min}\n${r.prot} ${t.prot}`;
  $$('.ing').forEach((e) => e.remove()); $('#table').append(...r.ing.map((i) => { const e = el('div', 'ing', pic(i.id), el('span', '', info(lang, i.id, i.u, i.q).n, el('small', '', i.need[lang]))); e.dataset.id = i.id; return e; }));
  $('#ings').textContent = r.ing.map((i) => info(lang, i.id, i.u, i.q).n + ' ' + i.need[lang]).join(', '); $('#steps').replaceChildren(...r.st[lang].map((s) => el('li', '', s))); if (pop) popT = performance.now(); ingPos();
}
let popT = -1e4;
function ingPos() {
  const b = $('#table'), r = b.getBoundingClientRect(), q = clamp((innerHeight - r.top) / (innerHeight * .85)), pop = clamp((performance.now() - popT) / 700), e = calm ? 1 : 1 - (1 - Math.min(q, pop)) ** 3, L = $$('.ing');
  const w = r.width, h = r.height, s = innerWidth <= 800 ? innerWidth * .19 : clamp(innerWidth * .09, 84, 136), rx = Math.min(w / 2 - s * .62, h * .92), ry = h / 2 - s * .72;
  L.forEach((x, i) => { const a = i / L.length * Math.PI * 2 - Math.PI / 2 + (1 - e) * 2.2; x.style.transform = `translate(${Math.cos(a) * rx * e}px,${Math.sin(a) * ry * e}px) rotate(${(1 - e) * 200}deg) scale(${.4 + .6 * e})`; });
}
$('#recAll').onclick = () => flyAll(RECIPES[dish].ing, (i) => $(`.ing[data-id="${i.id}"] .pic`));

/* ---------- кухня: затравка будущего раздела. Здесь только рецепты, которые и в приложении бесплатны ---------- */
const LID = '<svg class="lid" viewBox="0 0 300 190" aria-hidden="true"><defs><linearGradient id="dome" x1="0" x2="1" y1="0" y2=".35"><stop offset="0" stop-color="#F7FAFA"/><stop offset=".22" stop-color="#C3CDD0"/><stop offset=".4" stop-color="#F2F6F6"/><stop offset=".72" stop-color="#9DABB0"/><stop offset="1" stop-color="#6F8086"/></linearGradient></defs><circle cx="150" cy="17" r="14" fill="url(#dome)"/><path d="M137 29h26l4 12h-34z" fill="#84959B"/><path d="M22 172C22 88 80 38 150 38s128 50 128 134z" fill="url(#dome)"/><path d="M58 150c4-48 32-80 66-92" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".85"/><rect x="10" y="166" width="280" height="16" rx="8" fill="#B7C3C7"/></svg>';
const lifted = new Set(); let card1 = 0;
const recInfo = (r) => `≈ ${eur(r.eur)} ${t.per}, ${num(r.kc)} ${t.kcal}, ${r.t} ${t.min}`;
function drawKitchen() {
  $('#covers').replaceChildren(...KITCHEN.map((r, i) => {
    const li = el('li', 'cover'), b = el('button', 'lift'), food = el('span', 'food', ...r.ing.slice(0, 5).map((x) => pic(x.id))), cap = el('div', 'cap');
    b.type = 'button'; b.append(el('span', 'plate2'), food); b.insertAdjacentHTML('beforeend', LID.replaceAll('dome', 'dome' + i));
    const show = () => { li.classList.add('open'); b.setAttribute('aria-label', r.n[lang]); const o = el('button', 'btn small lemon', t.openRec); o.type = 'button'; o.onclick = () => openCard(i); cap.replaceChildren(el('b', '', r.n[lang]), el('span', '', recInfo(r)), o); };
    b.onclick = () => { if (lifted.has(i)) return openCard(i); lifted.add(i); show(); say(r.n[lang]); };
    if (lifted.has(i)) show(); else { b.setAttribute('aria-label', t.lift + ' ' + (i + 1)); cap.append(el('em', '', t.lift)); }
    li.append(b, cap); return li;
  })); if ($('#card').open) openCard(card1);
}
function openCard(i) {
  const r = KITCHEN[card1 = i], d = $('#card'); $('#cardT').textContent = r.n[lang]; $('#cardI').textContent = recInfo(r) + `, ${r.prot} ${t.prot}`;
  $('#cardL').replaceChildren(...r.ing.map((x) => el('li', '', pic(x.id), el('span', 'nm', info(lang, x.id, x.u, x.q).n), el('span', 'qt', x.need[lang])))); $('#cardS').replaceChildren(...r.st[lang].map((s) => el('li', '', s)));
  if (!d.open) d.showModal(); d.scrollTop = 0;
}
$('#cardX').onclick = () => $('#card').close(); $('#card').onclick = (e) => { if (e.target === $('#card')) $('#card').close(); };
$('#cardB').onclick = () => { $('#card').close(); const f = $$('.cover')[card1], P = $$('.food .pic', f); flyAll(KITCHEN[card1].ing, (x, n) => P[n % P.length]); };
$('#pot').insertAdjacentHTML('afterbegin', '<div>' + [0, 1, 2, 3].map((i) => LID.replaceAll('dome', 'pot' + i)).join('') + '</div>');
// один раз, когда стол виден, средняя крышка вздрагивает и подсказывает, что её можно поднять
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); $$('.cover')[1].classList.add('knock'); } }, { threshold: .5 }).observe($('#covers'));

/* ---------- меню на неделю: граммы на порцию и правила округления взяты из приложения (data/menu.js) ---------- */
const FREE = [...RECIPES, ...KITCHEN], WEEK = ['oatbowl', 'shakshuka', 'lentilsoup', 'carbonara', 'chickenveg', 'pumpkinpasta', 'schnitzel'];
const weekOk = (w) => w && Array.isArray(w.d) && w.d.length === 7 && w.d.every((x) => GRAMS[x]) && w.n >= 1 && w.n <= 8;
let week = mem.get('week'); if (!weekOk(week)) week = { d: WEEK, n: 2, put: null }; let day = 3;
/* сколько покупать на G граммов: одинаковые продукты разных блюд сначала складываются, потом округляются до упаковок */
const buy = (id, G) => { const [u, pg, pc] = UNITS[id], up = (v) => Math.ceil(+v.toFixed(6)); return u === 'г' ? Math.max(50, up(G / 50) * 50) : u === 'шт' ? Math.max(1, up(G / pc - .15)) : Math.max(1, up(G / pg)); };
function weekNeeds(d, n) { const G = {}; for (const r of d) for (const [id, g] of GRAMS[r]) G[id] = (G[id] || 0) + g * n; return Object.entries(G).map(([id, g]) => ({ id, u: UNITS[id][0], q: buy(id, g) })); }
const amount = (id, G) => (UNITS[id][0] === 'шт' && G >= UNITS[id][2] * .9 ? info(lang, id, 'шт', +(G / UNITS[id][2]).toFixed(1)).l.replace('.', lang === 'en' ? '.' : ',') : info(lang, id, 'г', Math.round(G)).l);
globalThis.__needs = weekNeeds; // для проверки сверки с приложением
/* листок следует за меню: меняется только разница, свои строки и удалённое человеком не трогаем */
function syncWeek() {
  if (!week.put) return; const want = Object.fromEntries(weekNeeds(week.d, week.n).map((i) => [i.id, i]));
  for (const id of new Set([...Object.keys(want), ...Object.keys(week.put)])) {
    const u = UNITS[id][0], was = week.put[id] || 0, q = want[id]?.q || 0, row = list.find((i) => i.id === id && i.u === u);
    if (row) { row.q += q - was; if (row.q <= 0) list = list.filter((i) => i !== row); } else if (!was && q) list.push({ id, u, q });
    if (q) week.put[id] = q; else delete week.put[id];
  }
  drawList();
}
function drawWeek(fresh) {
  mem.set('week', week); const { d, n } = week, needs = weekNeeds(d, n), sum = needs.reduce((a, i) => a + info(lang, i.id, i.u, i.q).e, 0), rec = (id) => FREE.find((r) => r.id === id), cur = rec(d[day]);
  $('#wEur').textContent = '≈ ' + eur(sum); $('#wN').textContent = t.ppl(n); $('#less').disabled = n === 1; $('#plus').disabled = n === 8;
  const wd = (i, w) => new Date(2024, 0, 1 + i).toLocaleDateString(lang, { weekday: w });
  $('#days').replaceChildren(...d.map((id, i) => {
    const li = el('li', i === day ? 'on' : ''), b = el('button', 'pick', el('b', '', wd(i, 'short')), pic(rec(id).ing[0].id), el('span', '', rec(id).n[lang])), s = el('button', 'swap'); b.type = s.type = 'button';
    b.setAttribute('aria-pressed', i === day); b.onclick = () => { day = i; drawWeek(true); $$('.pick')[i].focus({ preventScroll: true }); };
    s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9a8 8 0 0 1 14-3l2 2M20 3v5h-5M20 15a8 8 0 0 1-14 3l-2-2M4 21v-5h5"/></svg>'; s.title = t.swap; s.setAttribute('aria-label', t.swap + ': ' + wd(i, 'long'));
    s.onclick = () => { const all = FREE.map((r) => r.id), k = all.indexOf(d[i]); let x; for (let j = 1; j < all.length; j++) { x = all[(k + j) % all.length]; if (!d.includes(x)) break; } week.d = d.map((y, m) => (m === i ? x : y)); day = i; syncWeek(); drawWeek(true); $$('.swap')[i].focus({ preventScroll: true }); say(rec(x).n[lang]); };
    li.append(b, s); return li;
  }));
  $('#wDish').textContent = cur.n[lang] + ', ' + t.ppl(n); $('#wIng').textContent = GRAMS[cur.id].map(([id, g]) => info(lang, id, 'г', g).n + '\u00a0' + amount(id, g * n).replaceAll(' ', '\u00a0')).join(', ');
  const B = $('#board'), had = $$('.seat', B).length; while ($$('.seat', B).length > n) $$('.seat', B).pop().remove(); while ($$('.seat', B).length < n) B.append(el('div', 'seat'));
  $$('.seat', B).forEach((s, i) => { const a = i / n * Math.PI * 2 - Math.PI / 2; s.replaceChildren(...cur.ing.slice(0, 3).map((x) => pic(x.id))); s.style.left = 50 + Math.cos(a) * 36.5 + '%'; s.style.top = 50 + Math.sin(a) * 36.5 + '%'; if (!calm && (fresh || i >= had)) s.animate([{ scale: i >= had ? 0 : .82 }, { scale: 1.08, offset: .6 }, { scale: 1 }], { duration: 420, delay: fresh ? i * 35 : 0, easing: 'ease-out', fill: 'backwards' }); });
  $('#weekAll').hidden = !!week.put; $('#weekOn').hidden = !week.put;
}
const people = (k) => { week.n = clamp(week.n + k, 1, 8); syncWeek(); drawWeek(); };
$('#less').onclick = () => people(-1); $('#plus').onclick = () => people(1);
$('#weekAll').onclick = () => {
  const L = weekNeeds(week.d, week.n), from = $$('.days .pic'); week.put = {}; $('#weekAll').hidden = true; $('#weekOn').hidden = false;
  // летят семь картинок, по одной с каждого дня, а на листок ложатся все продукты сразу
  const all = () => { syncWeek(); drawWeek(); say(t.items(list.length)); }; if (calm) return all();
  week.d.forEach((r, i) => setTimeout(() => fly(FREE.find((x) => x.id === r).ing[0].id, from[i], () => { if (i === 6) all(); }), i * 110));
};

/* ---------- где подорожало: пример, цены те же, что в примере внутри приложения ---------- */
const SLIP = [['coffee', 6.49, 7.99], ['butter', 2.29, 2.79], ['banana', 1.79, 1.98], ['milk', 1.19, 1.19], ['eggs', 2.99, 2.79]];
function drawSlip() {
  const row = (a, b, c) => { const p = el('p', c, el('span', '', a)); p.append(el('b', '', b)); return p; };
  $('#slip').replaceChildren(el('h3', '', t.prEx), ...SLIP.map(([id, , b]) => row(info(lang, id, 'уп', 1).n.toLocaleUpperCase(lang), eur(b))), row('', eur(SLIP.reduce((s, x) => s + x[2], 0)), 'tot'), el('div', 'bars'));
  $('#ups').replaceChildren(...SLIP.map(([id, a, b]) => {
    const pc = Math.round((b / a - 1) * 100), li = el('li', pc > 0 ? 'up' : pc < 0 ? 'down' : '', pic(id)), bar = (v, c) => { const e = el('i', c); e.style.setProperty('--w', v / 8); return e; };
    li.append(el('div', '', el('b', '', info(lang, id, 'уп', 1).n), pc ? el('span', '', `${t.was} ${eur(a)}, ${t.now} ${eur(b)}`) : el('span', '', `${t.same}, ${eur(b)}`), bar(a, 'o'), bar(b, 'n')), el('strong', '', pc ? (pc > 0 ? '+' : '−') + Math.abs(pc) + '%' : '='));
    return li;
  })); slipScroll();
}
function slipScroll() {
  const s = $('#slip'), r = s.getBoundingClientRect(), q = calm ? 1 : clamp((innerHeight * .8 - r.top) / Math.min(r.height, innerHeight * .7)); $('#beam').style.transform = `translateY(${q * r.height}px)`; $('#beam').style.opacity = q > 0 && q < 1 ? 1 : 0;
  const P = $$('p', s); $$('#ups li').forEach((li, i) => { const on = r.top + q * r.height > P[i].getBoundingClientRect().bottom - 4; li.classList.toggle('in', on); P[i].classList.toggle('read', on); });
}

/* ---------- чек ---------- */
function drawBill() {
  const row = (a, b, c) => { const p = el('p', c, el('span', '', a)); p.append(el('b', '', b)); return p; };
  $('#bill').replaceChildren(el('h3', '', 'NomList'), el('h4', '', t.rcFree), ...t.F.map((x) => row(x, eur(0))), ...t.N.map((x) => row(x, t.no)), row(t.rcSum, eur(0), 'tot'), el('h4', '', t.rcPro), ...t.P.map((x, i) => row(x, NEXT && i === 1 ? t.soonS : t.once)), el('p', 'fin', t.rcEnd), el('div', 'bars'));
}
function billScroll() { const f = $('.feed'), r = f.getBoundingClientRect(); $('#bill').style.transform = calm ? '' : `translateY(${-(1 - clamp((innerHeight * .86 - r.top) / (r.height * .86))) * 100}%)`; }

/* ---------- конец: листок посетителя переезжает в приложение по QR-коду ---------- */
const U = { 'уп': 'u', 'г': 'g', 'шт': 'p' };
function drawEnd() {
  const left = list.filter((i) => !i.done), url = left.length ? SHARE + left.map((i) => [i.id, U[i.u], i.q].join('*')).join('~') : APP, phone = /iPhone|iPad|Android/i.test(navigator.userAgent);
  $('#endP').textContent = !left.length ? t.endEmpty : phone ? t.endMob : t.endFull; $('#openList').hidden = !left.length; $('#openList').href = url; 
  // цены здесь нет нарочно: сумма рядом с QR-кодом читалась как цена приложения
  const top = left.slice(0, left.length > 6 ? 5 : 6); $('#ticket').classList.toggle('nocode', phone); $('#ticket').hidden = phone && !left.length;
  $('#endT').textContent = left.length ? t.my : 'NomList'; $('#endCap').textContent = left.length ? t.cap : t.getFree; $('#endMore').textContent = left.length > top.length ? t.more(left.length - top.length) : '';
  $('#endRows').replaceChildren(...top.map((i) => { const f = info(lang, i.id, i.u, i.q); return el('li', '', pic(i.id), el('span', 'nm', f.n), el('span', 'qt', f.l)); }));
  if (globalThis.qrcode) { const q = qrcode(0, 'L'); q.addData(url); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; $('#qr').innerHTML = `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" shape-rendering="crispEdges"><path fill="#18261F" d="${d}"/></svg>`; }
}
function mini() { const m = $('#mini'), a = $('#shop').getBoundingClientRect(), z = $('#end').getBoundingClientRect(); m.hidden = !list.length; m.classList.toggle('off', a.top > -innerHeight * .1 || $('#sheet').getBoundingClientRect().bottom > 90 || z.top < innerHeight * .8); }

/* ---------- язык ---------- */
function setLang(l) {
  lang = l; t = T[l]; document.documentElement.lang = l; document.title = t.title; $('meta[name=description]').content = t.desc;
  $$('[data-t]').forEach((e) => { e.textContent = t[e.dataset.t]; }); $$('[data-aria]').forEach((e) => e.setAttribute('aria-label', t[e.dataset.aria])); $$('[data-app]').forEach((e) => { e.href = APP; }); $('#say').placeholder = t.tryPh; $('#say').value = ''; $('#got').replaceChildren();
  $('#lang').replaceChildren(...LANGS.map((x) => { const o = el('option', '', NAMES[x]); o.value = o.lang = x; return o; })); $('#lang').value = l; $$('[data-next]').forEach((e) => { e.hidden = !NEXT; });
  $('#cats').replaceChildren(...Object.keys(RING).map((c) => { const b = el('button', '', t[c]); b.type = 'button'; b.setAttribute('aria-pressed', c === cat); b.onclick = () => { cat = c; $$('#cats button').forEach((x) => x.setAttribute('aria-pressed', x === b)); rot = -50; goal = 0; vel = 0; drawRing(); }; return b; }));
  $('#qs').replaceChildren(...t.Q.map(([q, a, own]) => { const d = el('details', '', el('summary', '', q), el('p', '', own ? a + ' ' + own : a)); return d; }));
  drawRing(); drawVoice(); drawFam(); drawLooks(); drawRecipe(); drawKitchen(); drawWeek(); drawSlip(); drawBill(); drawList();
}

/* ---------- прокрутка: одна проверка на кадр ---------- */
let dirty = true, lastY = scrollY; addEventListener('scroll', () => { dirty = true; }, { passive: true }); addEventListener('resize', () => { dirty = true; });
new IntersectionObserver((e) => { ringSeen = e[0].isIntersecting; }, { rootMargin: '100px' }).observe(ring);
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); setTimeout(() => famAdd('banana'), 700); } }, { threshold: .6 }).observe($('.adds'));
encrypt(fam).then((s) => { if (s) $('#cipher').textContent = s.slice(0, 170); });
function frame(now) {
  if (dirty) { dirty = false; const y = scrollY; $('#nav').classList.toggle('on', y > innerHeight * .8); if (Math.abs(y - lastY) > 6) { $('#nav').classList.toggle('up', y > lastY && y > innerHeight * .5); lastY = y; } voiceScroll(); ingPos(); billScroll(); slipScroll(); mini(); }
  if (performance.now() - popT < 800) ingPos(); if (ringSeen) spinRing(now); requestAnimationFrame(frame);
}

/* ---------- заставка ---------- */
$$('.hero h1 span').forEach((s, i) => s.style.setProperty('--i', i));
const hero = $('.hero'), ready = () => hero.classList.add('ready'), snd = (f, v = 1) => { const a = new Audio('/sound/' + f); a.volume = v; return a; };
const slow = setTimeout(ready, 6500); // если сцена не успела, текст всё равно появится
const noScene = () => { clearTimeout(slow); $('#scene').hidden = true; $('#still').hidden = false; $('#sound').hidden = $('#bite').hidden = true; ready(); };
async function intro() {
  let S; const munch = [snd('bite1.mp3', .9), snd('bite2.mp3', .8)];
  try {
    const { mount } = await import('./hero3d.js');
    S = mount({ host: hero, canvas: $('#scene'), still: calm, layout: () => (innerWidth <= 800 ? { x: .5, y: .275, h: .37 } : { x: .75, y: .43, h: .66 }), onLand: () => { clearTimeout(slow); ready(); }, onBite: (n) => { const a = munch[n - 1]; a.currentTime = 0; a.play().catch(() => {}); } });
  } catch (e) { console.warn(e); return noScene(); }
  globalThis.nomScene = S; S.play();
  $('#bite').onclick = () => S.bite();
  hero.addEventListener('click', (e) => { if (e.target.closest('button,a')) return; if (!S.landed) S.skip(); else if (S.over(e)) S.bite(); });
  hero.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') hero.style.cursor = S.over(e) ? 'pointer' : ''; });
  if (calm) $('#sound').hidden = true;
  $('#sound').onclick = async () => { const a = snd('crunch.mp3'); hero.classList.remove('ready'); try { await a.play(); S.play(() => (a.ended ? 9 : a.currentTime)); } catch { S.play(); } };
}
$('#lang').onchange = (e) => { const l = e.target.value; mem.set('lang', l); history.replaceState(null, '', '/' + l + '/' + location.hash); setLang(l); };
setSize(mem.get('size') ?? 1); setLang(lang); requestAnimationFrame(frame); intro();
const qs = document.createElement('script'); qs.src = '/data/qrcode.js'; qs.onload = () => totals(); document.head.append(qs);
