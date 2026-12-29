// Grow Up! — A ladn's Original. Game design & concept: Last Dulani. Code: Claude by Anthropic.
'use strict';
{
const $ = id => document.getElementById(id);
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
                set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

// ---------- data ----------
const STAGES = [
  { name: 'Baby', m: 'Waaah!', f: '*giggles*' },
  { name: 'Toddler', m: 'No!', f: 'Mine!' },
  { name: 'Kid', m: 'Are we there yet?', f: 'Can I have a phone?' },
  { name: 'Preteen', m: '*rolls eyes*', f: "That's so embarrassing!" },
  { name: 'Teen', m: 'Ugh, whatever.', f: "You don't understand me!" },
  { name: 'Young adult', m: "I'm broke.", f: "I'm broke." },
  { name: '20s hustler', m: '*phone buzzing*', f: 'Let me check my calendar.' },
  { name: '30s parent', m: 'Who left this here?', f: 'Have you eaten?' },
  { name: '40s adult', m: 'Eish! My back!', f: 'Where are my glasses?' },
  { name: '50s', mName: '50s uncle', fName: '50s auntie', m: 'Did you hear the one about…', f: 'When are you getting married?' },
  { name: 'Elder', mName: 'Sekuru', fName: 'Gogo', m: 'Mhmm… let me tell you something.', f: 'In my day…' }
];
const stageName = (s, g) => (g === 'm' ? STAGES[s].mName : STAGES[s].fName) || STAGES[s].name;
const RADII = [15, 20, 26, 32, 38, 45, 52, 60, 68, 77, 86];
const RING = ['#ffd6e7', '#ffd23f', '#ff8a3d', '#3ccf7a', '#2fb6ff', '#8a5cff', '#ff3fa4', '#1fc7b6', '#f0a020', '#9aa7c7', '#ffffff'];
const PTS = s => s * (s + 1) / 2;            // points for growing into stage s
const DROP_W = [36, 28, 20, 11, 5];
const need = n => Math.round((240 + Math.min(n, 60) * 6) / 10) * 10;   // points to add in level n, on top of the running score
const POWERS = [
  { id: 'school', ico: '🎒', name: 'Boarding school', cost: 12, ok: s => s === 2 || s === 3, who: 'a kid or preteen', line: ["Bye Dad! I'll write!", "Bye Mum! I'll write!"] },
  { id: 'college', ico: '🎓', name: 'Off to college', cost: 18, ok: s => s === 4 || s === 5, who: 'a teen or young adult', line: ['Finally, freedom!', 'Finally, freedom!'] },
  { id: 'job', ico: '💼', name: 'New job!', cost: 25, ok: s => s === 5 || s === 6, who: 'a young adult or 20s hustler', line: ["They're paying me in Joburg!", "They're paying me in Joburg!"] },
  { id: 'transfer', ico: '🚚', name: 'Transferred for work', cost: 32, ok: s => s === 7 || s === 8, who: 'a 30s parent or 40s adult', line: ["Eish, they're sending me to Polokwane…", "Eish, they're sending me to Polokwane…"] },
  { id: 'holiday', ico: '✈️', name: 'Holiday in Europe', cost: 45, ok: () => true, who: 'anyone', line: ["Bonjour! Don't wait up!", "Bonjour! Don't wait up!"] },
  { id: 'kumusha', ico: '🏡', name: 'Back to kumusha', cost: 35, ok: s => s >= 9, who: 'a 50s uncle or auntie, Sekuru or Gogo', line: ['Off to kumusha to count my cows!', 'Off to kumusha, my garden is waiting!'] },
  { id: 'grow', ico: '⏩', name: 'Fast grow', cost: 20, ok: s => s < 10, who: 'anyone younger than an elder', line: ['They grow up so fast! 🥲', 'They grow up so fast! 🥲'] }
];

// ---------- settings & save ----------
const SET = Object.assign({ music: true, sfx: true, vib: true }, store.get('gu_set', {}));
const SAVE = Object.assign({ m: { level: 1, coins: 20, best: 0, sekuru: 0 }, f: { level: 1, coins: 20, best: 0, sekuru: 0 }, helped: false }, store.get('gu_save', {}));
const persist = () => store.set('gu_save', SAVE);
// Backgrounds: `open` = how many are unlocked (one per 5 levels), `use` = the one on show (0 = the purple house).
delete SAVE.portraits;
const earned = Math.min(20, Math.floor((Math.max(SAVE.m.level, SAVE.f.level) - 1) / 5));
if (!SAVE.bg) SAVE.bg = { open: earned, use: earned }; else SAVE.bg.open = Math.max(SAVE.bg.open, earned);
persist();

// ---------- images ----------
const FACE = {};
function loadImg(src) { return new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(i); i.src = src; }); }
async function loadFaces() { const ps = []; for (const g of 'mf') for (let s = 0; s < 11; s++) ps.push(loadImg(`assets/faces/${g}${s}.webp`).then(i => FACE[g + s] = i)); await Promise.all(ps); }

// ---------- audio ----------
const A = { ctx: null, buf: {}, cur: null, curName: null, want: null };
function audioInit() {
  if (A.ctx) { if (A.ctx.state !== 'running') A.ctx.resume(); return; }
  try { A.ctx = new (window.AudioContext || window.webkitAudioContext)();
    A.master = A.ctx.createGain(); A.master.connect(A.ctx.destination);
    A.mus = A.ctx.createGain(); A.mus.gain.value = SET.music ? .7 : 0; A.mus.connect(A.master);
    A.fx = A.ctx.createGain(); A.fx.gain.value = SET.sfx ? .6 : 0; A.fx.connect(A.master);
  } catch (e) { A.ctx = null; }
}
async function loadSound(n) {
  if (!A.ctx || A.buf[n]) return;
  try { const r = await fetch(`assets/${n}.mp3`), ab = await r.arrayBuffer(); A.buf[n] = await new Promise((ok, no) => A.ctx.decodeAudioData(ab, ok, no));
    if (A.want === n) { A.want = null; A.curName = null; music(n); } } catch (e) {}
}
function music(n) {
  if (!A.ctx || A.curName === n) return;
  if (A.cur) { const { s, g } = A.cur, t = A.ctx.currentTime; g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + .8); try { s.stop(t + .85); } catch (e) {} A.cur = null; }
  A.curName = n; const b = A.buf[n]; if (!b) { A.want = n; return; }
  const s = A.ctx.createBufferSource(), g = A.ctx.createGain(); s.buffer = b; s.loop = true; s.connect(g); g.connect(A.mus);
  const t = A.ctx.currentTime; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .6); s.start(t); A.cur = { s, g };
}
function tone(f, d, type = 'sine', v = .2, slide = 0, at = 0) {
  if (!A.ctx || !SET.sfx) return; const t = A.ctx.currentTime + at, o = A.ctx.createOscillator(), g = A.ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g); g.connect(A.fx); o.start(t); o.stop(t + d + .02);
}
const SFX = {
  drop() { tone(300, .1, 'sine', .14, 260); },
  merge(s) { const b = 420 * Math.pow(1.09, s); tone(b, .16, 'triangle', .22, b * .5); tone(b * 1.5, .12, 'sine', .1, 0, .05); },
  big() { [523, 659, 784, 1046].forEach((f, i) => tone(f, .35, 'triangle', .18, 0, i * .08)); },
  coin() { tone(1318, .06, 'square', .05); tone(1760, .12, 'square', .05, 0, .05); },
  whoosh() { tone(600, .4, 'sine', .12, 900); },
  warn() { tone(220, .18, 'square', .06); },
  deny() { tone(160, .14, 'square', .07); },
  win() { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, .28, 'triangle', .18, 0, i * .09)); },
  lose() { [392, 349, 311, 262].forEach((f, i) => tone(f, .3, 'triangle', .16, 0, i * .14)); }
};
const hapI = $('hapI'), hapL = $('hapL');
function haptic(ms = 12) {
  if (!SET.vib) return;
  try { if (navigator.vibrate) { navigator.vibrate(ms); return; } hapL.click(); } catch (e) {}
}

// ---------- screens ----------
const show = id => { document.querySelectorAll('.scr').forEach(s => s.classList.toggle('on', s.id === id)); document.documentElement.style.background = document.body.style.background = id === 'splash' ? '#000' : '#1c0b38'; };
// Installed iPhone apps report a screen that is short by the status bar's height, leaving a black strip below. Use the real height.
function fitScreen() {
  const gap = screen.height - innerHeight, short = navigator.standalone === true && innerHeight > innerWidth && gap > 0 && gap < 80;
  const h = short ? screen.height + 'px' : '', st = document.documentElement.style;
  if (st.getPropertyValue('--full') === h) return;
  if (h) st.setProperty('--full', h); else st.removeProperty('--full');
  if (G) { layout(); buildWalls(); paintBg(); }
}
const sheet = (id, on = true) => $(id).classList.toggle('on', on);
let toastT; function toast(t, ms = 1800) { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), ms); }
function confirmBox(title, text, yes) { $('cfT').textContent = title; $('cfP').textContent = text; sheet('confirm'); $('cfYes').onclick = () => { sheet('confirm', false); yes(); }; $('cfNo').onclick = () => sheet('confirm', false); }

let ready = false;
$('tap').addEventListener('click', () => { if (!ready) return; audioInit(); loadSound('menu').then(() => loadSound('game')); runSplash(); });
function runSplash() {
  show('splash'); music('menu');
  const [a, b, c] = document.querySelectorAll('#splash .sp');
  a.classList.add('show');
  setTimeout(() => { a.classList.remove('show'); b.classList.add('show'); }, 1500);
  setTimeout(() => { b.classList.remove('show'); c.classList.add('show'); }, 3000);
  setTimeout(() => { c.classList.remove('show'); toMenu(); }, 5000);
}
function toMenu() {
  G = null; show('menu'); music('menu');
  $('hisLv').textContent = SAVE.m.level > 100 ? 'Complete! 🎉' : `Level ${SAVE.m.level}`;
  $('herLv').textContent = SAVE.f.level > 100 ? 'Complete! 🎉' : `Level ${SAVE.f.level}`;
}
$('sHis').onclick = () => startStory('m');
$('sHer').onclick = () => startStory('f');
function startStory(g) {
  if (SAVE[g].level > 100) { confirmBox('Story complete!', 'You grew the whole family. Start this story again from level 1? Your backgrounds stay unlocked.', () => { SAVE[g].level = 1; SAVE[g].run = null; persist(); startLevel(g); }); return; }
  startLevel(g);
  if (!SAVE.helped) { SAVE.helped = true; persist(); openHelp(); }
}

// settings
function syncToggles() { $('tMusic').setAttribute('aria-checked', SET.music); $('tSfx').setAttribute('aria-checked', SET.sfx); $('tVib').setAttribute('aria-checked', SET.vib); }
function setSet(k) { SET[k] = !SET[k]; store.set('gu_set', SET); syncToggles();
  if (A.ctx) { A.mus.gain.value = SET.music ? .7 : 0; A.fx.gain.value = SET.sfx ? .6 : 0; }
  if (k === 'vib' && SET.vib) haptic(20); }
$('tMusic').onclick = () => setSet('music'); $('tSfx').onclick = () => setSet('sfx'); $('tVib').onclick = () => setSet('vib');
syncToggles();
$('bSet').onclick = () => sheet('settings'); $('bSet2').onclick = () => sheet('settings');
$('bSetClose').onclick = () => sheet('settings', false);
$('bReset').onclick = () => confirmBox('Reset all progress?', 'Both stories go back to level 1, coins reset and all backgrounds lock again.', () => {
  SAVE.m = { level: 1, coins: 20, best: 0, sekuru: 0 }; SAVE.f = { level: 1, coins: 20, best: 0, sekuru: 0 }; SAVE.bg = { open: 0, use: 0 }; persist(); toast('Progress reset'); ['settings', 'pause'].forEach(s => sheet(s, false)); toMenu(); });
const CREDITS = [
  ['Created by', 'Last Dulani'], ['Original concept & creative direction', 'Last Dulani'], ['Game design', 'Last Dulani'],
  ['Character design & face generation', 'ChatGPT by OpenAI'], ['Background scenes', 'Claude by Anthropic<br><small>Reward concept: Last Dulani</small>'],
  ['Game title & concept development support', 'Claude by Anthropic'], ['Game logo & visual identity', 'Microsoft Copilot<br><small>Creative direction: Last Dulani</small>'],
  ['Menu music', 'Silviu on the street<br><small>Artist on Pixabay</small>'], ['Gameplay music', 'Nikita Kondrashev<br><small>Artist on Pixabay</small>'],
  ['Programming & implementation', 'Claude by Anthropic'],
  ['AI creative collaborators', 'ChatGPT by OpenAI<br><small>Character face generation and artwork assistance</small><br>Claude by Anthropic<br><small>Game naming, game design, background scenes and concept support</small><br>Microsoft Copilot by Microsoft<br><small>Logo and visual identity assistance</small>']
];
$('credits').innerHTML = CREDITS.map(([h, p]) => `<div class="credit"><h4>${h}</h4><p>${p}</p></div>`).join('');
$('bAbout').onclick = () => {
  $('about').querySelector('.panel').scrollTop = 0;
  $('aboutStats').innerHTML = `His story: level ${Math.min(100, SAVE.m.level)} · best ${SAVE.m.best}<br>Her story: level ${Math.min(100, SAVE.f.level)} · best ${SAVE.f.best}<br>Backgrounds: ${SAVE.bg.open} of 20<br>Elders grown: ${SAVE.m.sekuru + SAVE.f.sekuru}`;
  sheet('about'); };
$('bAboutClose').onclick = () => sheet('about', false);
function openHelp() { sheet('help'); if (G) G.paused = true; }
$('bHelpOk').onclick = () => { sheet('help', false); if (G && !$('pause').classList.contains('on')) G.paused = false; };
$('bHelp2').onclick = () => { sheet('pause', false); openHelp(); };

// ---------- physics game ----------
const { Engine, Bodies, Body, Composite, Events } = Matter;
const cv = $('cv'), cx = cv.getContext('2d');
let G = null, LW = 390, LH = 600, SC = 1, DPR = 1;
// People float UP: J.top is the ceiling they pile against, J.bot is the open doorway, J.line the crowd line just inside it.
const J = { l: 10, r: 380, top: 8, bot: 510, line: 488, aimY: 555 };
const LIFT = 2.3, LAUNCH = 17, STEP = 1 / 120;   // upward pull, launch speed, physics step
function layout() {
  const w = $('wrap').clientWidth, h = $('wrap').clientHeight; if (!w || !h) return;
  DPR = Math.min(2, window.devicePixelRatio || 1); cv.width = w * DPR; cv.height = h * DPR;
  SC = w / LW; LH = h / SC;
  J.top = 8; J.bot = LH - 88; J.line = J.bot - 22; J.aimY = LH - 43;
}
fitScreen(); addEventListener('pageshow', fitScreen); setTimeout(fitScreen, 400);
addEventListener('resize', () => { fitScreen(); if (G) { layout(); buildWalls(); paintBg(); } });

// The family carries over: SAVE[g].run holds the board and running score, plus a snapshot from the start of the level.
const snap = () => Composite.allBodies(G.engine.world).filter(b => b.label === 'p' && !b.merging).map(b => [b.stage, Math.round(b.position.x * 10) / 10, Math.round(b.position.y * 10) / 10, Math.round(b.angle * 100) / 100]);
function saveRun() { // mid-level: remember exactly where we are
  if (!G || G.done) return; const S = SAVE[G.g]; S.coins = G.coins; S.best = Math.max(S.best, G.score);
  Object.assign(S.run, { now: snap(), score: G.score, uses: G.uses, max: G.maxStage, cur: G.cur, next: G.next }); persist();
}
function newRun(level, base, board, coins) { return { level, base, coins0: coins, start: board, now: board, score: base, uses: {}, max: board.reduce((m, b) => Math.max(m, b[0]), 0) }; }
function startLevel(g, mode) { // mode: undefined = carry on, 'restart' = level's starting board, 'fresh' = empty house

  show('game'); music('game'); ['done', 'over', 'pause'].forEach(s => sheet(s, false));
  renderPowers(); paintBg(); layout();   // power-ups first, so the canvas is measured at its final height
  const S = SAVE[g], level = S.level;
  if (!S.run || S.run.level !== level) S.run = newRun(level, 0, [], S.coins);
  else if (mode === 'restart') { S.coins = S.run.coins0; S.run = newRun(level, S.run.base, S.run.start, S.coins); }
  else if (mode === 'fresh') S.run = newRun(level, S.run.base, [], S.coins);
  const R = S.run;
  G = { g, level, base: R.base, target: R.base + need(level), score: R.score, coins: S.coins, uses: { ...R.uses }, maxStage: R.max, power: null, acc: 0, won: false,
    engine: Engine.create({ gravity: { y: -LIFT } }), walls: [], next: R.next ?? pickDrop(), cur: R.cur ?? pickDrop(), aimX: LW / 2, cd: 0, fx: [], texts: [],
    over: 0, done: false, paused: false, t: 0, warnT: 0, legend: false };
  G.engine.positionIterations = 8; G.engine.velocityIterations = 6;
  buildWalls();
  for (const [s, x, y, a] of R.now) { const b = addPerson(s, x, Math.min(y, J.bot - RADII[s])); Body.setAngle(b, a); }
  persist();
  Events.on(G.engine, 'collisionStart', onCollide); Events.on(G.engine, 'collisionActive', onCollide);
  showNext(); hud();
  tip(`Level ${level}: grow your score to ${G.target}`, 1800);
}
function buildWalls() {
  const E = G.engine; G.walls.forEach(w => Composite.remove(E.world, w));
  const th = 60, opt = { isStatic: true, friction: .5, restitution: .1, label: 'wall' };
  G.walls = [Bodies.rectangle((J.l + J.r) / 2, J.top - th / 2, J.r - J.l + th * 2, th, opt),
    Bodies.rectangle(J.l - th / 2, (J.top + J.bot) / 2 + 200, th, J.bot - J.top + 400, opt),
    Bodies.rectangle(J.r + th / 2, (J.top + J.bot) / 2 + 200, th, J.bot - J.top + 400, opt)];
  Composite.add(E.world, G.walls);
}
function showNext() { $('nxt').src = `assets/faces/${G.g}${G.next}.webp`; $('nxt').alt = 'Next: ' + stageName(G.next, G.g); $('nxt').style.borderColor = RING[G.next]; }
function pickDrop() { const tot = DROP_W.reduce((a, b) => a + b); let r = Math.random() * tot; for (let i = 0; i < DROP_W.length; i++) { if ((r -= DROP_W[i]) < 0) return i; } return 0; }
function addPerson(stage, x, y, vy = 0) {
  const b = Bodies.circle(x, y, RADII[stage], { restitution: .12, friction: .35, frictionAir: .01, density: .0012, label: 'p' });
  b.stage = stage; b.born = G.t; b.merging = false; Body.setVelocity(b, { x: 0, y: vy }); Composite.add(G.engine.world, b); return b;
}
const merges = [];
function onCollide(e) {
  for (const p of e.pairs) { const a = p.bodyA, b = p.bodyB;
    if (a.label === 'p' && b.label === 'p' && a.stage === b.stage && !a.merging && !b.merging) { a.merging = b.merging = true; merges.push([a, b]); } }
}
function doMerges() {
  while (merges.length) {
    const [a, b] = merges.shift(); const W = G.engine.world;
    Composite.remove(W, a); Composite.remove(W, b);
    const x = (a.position.x + b.position.x) / 2, y = (a.position.y + b.position.y) / 2, s = a.stage + 1;
    if (s > 10) { // two elders: family legend
      G.score += 100; G.coins += 50; SAVE[G.g].sekuru++; burst(x, y, '#ffd23f', 40); SFX.big(); haptic(60);
      say(x, y, G.g === 'm' ? 'Legends! The whole village is proud!' : 'Legends! The whole village is proud!', '#ffd23f'); toast('🌟 Family legends! +50 coins');
    } else {
      const nb = addPerson(s, x, y); Body.setVelocity(nb, { x: 0, y: 1.2 });
      G.score += PTS(s); G.coins += s; G.maxStage = Math.max(G.maxStage, s);
      burst(x, y, RING[s], 10 + s * 2); SFX.merge(s); haptic(s >= 8 ? 35 : 14);
      if (s >= 4 || Math.random() < .45) say(x, y - RADII[s], STAGES[s][G.g], RING[s]);
      if (s === 10) { SAVE[G.g].sekuru++; SFX.big(); toast(G.g === 'm' ? '👴🏾 Sekuru has arrived! Mhmm…' : '👵🏾 Gogo has arrived!'); }
    }
    hud();
  }
}
function burst(x, y, col, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 3.5; G.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, t: .7 + Math.random() * .4, col, r: 2 + Math.random() * 3 }); } }
function say(x, y, txt, col) { G.texts.push({ x: Math.max(70, Math.min(LW - 70, x)), y: Math.max(J.top + 66, y), txt, col, t: 1.6 }); }
let tipT; function tip(t, ms = 1600) { const el = $('tip'); el.textContent = t; el.classList.add('on'); clearTimeout(tipT); if (ms) tipT = setTimeout(() => el.classList.remove('on'), ms); }

function hud() {
  if (!G) return;
  $('lvTxt').innerHTML = `Level ${G.level} <em>${G.score} / ${G.target}</em>`;
  $('lvBar').style.width = Math.min(100, (G.score - G.base) / (G.target - G.base) * 100) + '%';
  $('coinTxt').textContent = G.coins;
  document.querySelectorAll('.pu').forEach(el => { const P = POWERS.find(p => p.id === el.dataset.id), c = costOf(P);
    el.querySelector('small').textContent = c; el.classList.toggle('poor', G.coins < c); el.classList.toggle('sel', G.power === P.id); });
  if (!G.done && G.score >= G.target) levelDone();
}
const costOf = P => Math.round(P.cost * Math.pow(1.5, G.uses[P.id] || 0));
function renderPowers() {
  $('pw').innerHTML = POWERS.map(p => `<button class="pu" data-id="${p.id}" aria-label="${p.name}">${p.ico}<small>${p.cost}</small></button>`).join('');
  document.querySelectorAll('.pu').forEach(el => el.onclick = () => {
    const P = POWERS.find(p => p.id === el.dataset.id);
    if (G.power === P.id) { G.power = null; $('tip').classList.remove('on'); hud(); return; }
    if (G.coins < costOf(P)) { SFX.deny(); toast(`${P.name} costs ${costOf(P)} coins`); return; }
    G.power = P.id; hud(); tip(`${P.ico} ${P.name}: tap ${P.who}`, 0); haptic(8);
  });
}
function usePower(px, py) {
  const P = POWERS.find(p => p.id === G.power); if (!P) return false;
  const bodies = Composite.allBodies(G.engine.world).filter(b => b.label === 'p');
  const hit = bodies.find(b => Math.hypot(b.position.x - px, b.position.y - py) < b.circleRadius + 6);
  if (!hit) { G.power = null; $('tip').classList.remove('on'); hud(); return true; }
  if (!P.ok(hit.stage)) { SFX.deny(); toast(`${P.name} is for ${P.who}`); return true; }
  G.coins -= costOf(P); G.uses[P.id] = (G.uses[P.id] || 0) + 1; G.power = null; $('tip').classList.remove('on');
  const line = P.line[G.g === 'm' ? 0 : 1];
  if (P.id === 'grow') {
    const s = hit.stage + 1, x = hit.position.x, y = hit.position.y; Composite.remove(G.engine.world, hit);
    addPerson(s, x, y + (RADII[s] - RADII[s - 1])); G.maxStage = Math.max(G.maxStage, s); burst(x, y, RING[s], 16); SFX.merge(s); say(x, y - RADII[s], line, '#ffd23f');
  } else {
    Composite.remove(G.engine.world, hit); G.fx.push({ kind: 'leave', x: hit.position.x, y: hit.position.y, stage: hit.stage, ico: P.ico, t: 1.6, a: hit.angle });
    SFX.whoosh(); say(hit.position.x, hit.position.y - hit.circleRadius, line, '#ffd23f');
  }
  haptic(20); hud(); saveRun(); return true;
}

// input
let aiming = false;
function pt(e) { const r = cv.getBoundingClientRect(), t = e.touches ? (e.touches[0] || e.changedTouches[0]) : e; return { x: (t.clientX - r.left) / SC, y: (t.clientY - r.top) / SC }; }
function down(e) { e.preventDefault(); if (!G || G.paused || G.done || G.over > 9) return; audioInit(); const p = pt(e);
  if (G.power) { usePower(p.x, p.y); return; } aiming = true; G.aimX = p.x; }
function move(e) { if (!aiming || !G) return; e.preventDefault(); G.aimX = pt(e).x; }
function up(e) { if (!aiming || !G) return; aiming = false; e.preventDefault(); drop(); }
cv.addEventListener('touchstart', down, { passive: false }); cv.addEventListener('touchmove', move, { passive: false }); cv.addEventListener('touchend', up, { passive: false });
cv.addEventListener('mousedown', down); addEventListener('mousemove', move); addEventListener('mouseup', up);
function drop() {
  if (G.cd > 0 || G.paused || G.done) return;
  const r = RADII[G.cur], x = Math.max(J.l + r + 1, Math.min(J.r - r - 1, G.aimX));
  addPerson(G.cur, x, J.aimY, -LAUNCH); G.maxStage = Math.max(G.maxStage, G.cur); SFX.drop(); haptic(8);
  G.cur = G.next; G.next = pickDrop(); G.cd = .32; showNext(); saveRun();
}

// pause / end
$('bPause').onclick = () => { if (!G || G.done) return; G.paused = true; sheet('pause'); };
$('bResume').onclick = () => { sheet('pause', false); G.paused = false; };
$('bRestart').onclick = () => { sheet('pause', false); startLevel(G.g, 'restart'); };
$('bQuit').onclick = () => { sheet('pause', false); saveRun(); toMenu(); };
addEventListener('pagehide', saveRun);
document.addEventListener('visibilitychange', () => { if (document.hidden) saveRun(); if (document.hidden && G && !G.done && !G.paused) { G.paused = true; sheet('pause'); } if (document.hidden && A.ctx) A.ctx.suspend(); else if (A.ctx) A.ctx.resume(); });

function levelDone() {
  G.done = G.won = true; SFX.win(); haptic(50); tip('🎉 Level complete!', 2000);
  const S = SAVE[G.g], bonus = 10 + Math.floor(G.level / 2);
  G.coins += bonus; S.coins = G.coins; S.best = Math.max(S.best, G.score); const lv = G.level, place = lv % 5 === 0 && lv / 5 > SAVE.bg.open ? lv / 5 : 0; S.level = lv + 1; if (place) SAVE.bg = { open: place, use: place };
  const bank = () => { S.coins = G.coins; S.best = Math.max(S.best, G.score); S.run = Object.assign(newRun(lv + 1, G.score, snap(), G.coins), { cur: G.cur, next: G.next }); persist(); };
  bank();
  for (let i = 0; i < 4; i++) setTimeout(() => G && burst(60 + Math.random() * 270, 150 + Math.random() * 200, RING[(Math.random() * 11) | 0], 30), i * 180);
  const run = G;
  setTimeout(() => {
    if (G !== run) return;
    bank(); G.paused = true;   // freeze the board exactly as it carries over
    $('doneT').textContent = lv === 100 ? 'You grew the whole family!' : `Level ${lv} complete!`;
    $('doneP').innerHTML = `Score ${G.score} · +${bonus} coins<br>${place ? `🌍 New background: <b style="color:var(--yel)">${BACKGROUNDS.names[place]}</b>` : SAVE.bg.open < 20 ? `Next background at level ${(SAVE.bg.open + 1) * 5}` : 'All backgrounds unlocked!'}${lv === 100 ? '' : '<br>Your family stays on the board!'}`;
    $('doneEm').style.display = place ? 'none' : ''; $('doneBg').style.display = place ? 'block' : 'none'; if (place) BACKGROUNDS.paint(place, $('doneBg'));
    $('bNext').textContent = lv === 100 ? 'The end' : place ? 'Go there' : 'Next level';
    sheet('done');
    $('bNext').onclick = () => {
      sheet('done', false);
      if (lv === 100) finale(); else startLevel(G.g);
    };
    $('bDoneMenu').onclick = () => { sheet('done', false); toMenu(); };
  }, 2200);
}
function finale() { toMenu(); toast('🎉 The end… for now! Thank you for playing Grow Up!', 4500); }
function gameOver() {
  G.done = true; SFX.lose(); haptic(80); const S = SAVE[G.g]; S.coins = G.coins; S.best = Math.max(S.best, G.score); S.run = newRun(G.level, G.base, [], G.coins); persist();
  $('overP').innerHTML = `You reached ${G.score} of ${G.target}.<br>Level ${G.level} starts again with an empty house${G.base ? ` and your ${G.base} points` : ''}. Your coins are kept. Try sending someone to college sooner! 🎓`;
  setTimeout(() => sheet('over'), 600);
}
$('bRetry').onclick = () => { sheet('over', false); startLevel(G.g, 'fresh'); };
$('bOverMenu').onclick = () => { sheet('over', false); toMenu(); };

// ---------- backgrounds: a new place every 5 levels ----------
function paintBg() { // the chosen place fills the whole game screen, behind everything
  const c = $('bg'), box = $('game'), d = Math.min(2, window.devicePixelRatio || 1), w = Math.round(box.clientWidth * d), h = Math.round(box.clientHeight * d), i = SAVE.bg.use, key = `${i}/${w}/${h}`;
  $('game').classList.toggle('scene', i > 0); if (!w || c.dataset.key === key) return;
  c.dataset.key = key; c.width = w; c.height = h; if (i) BACKGROUNDS.paint(i, c);
}
function openGallery() {
  const n = SAVE.bg.open; $('galN').textContent = n >= BACKGROUNDS.count ? 'All 20 unlocked! Tap one to use it.' : `${n} of ${BACKGROUNDS.count} unlocked. Tap one to use it.`;
  $('galG').innerHTML = BACKGROUNDS.names.map((name, i) => `<button class="gcard${i === SAVE.bg.use ? ' use' : ''}" data-i="${i}" ${i > n ? 'disabled' : ''}>${i > n ? '<div class="ph">🔒</div>' : '<canvas class="ph" width="180" height="270"></canvas>'}<p>${i > n ? `Level ${i * 5}` : name}</p></button>`).join('');
  sheet('gallery');
  document.querySelectorAll('.gcard').forEach(b => { const i = +b.dataset.i; if (i > n) return; if (i) BACKGROUNDS.paint(i, b.querySelector('canvas'));
    b.onclick = () => { SAVE.bg.use = i; persist(); haptic(8); document.querySelectorAll('.gcard').forEach(o => o.classList.toggle('use', o === b)); toast(`${BACKGROUNDS.names[i]} is your background`); }; });
}
$('bGal').onclick = openGallery;
$('bGalClose').onclick = () => sheet('gallery', false);

// ---------- closing windows: X in the corner, or tap outside ----------
for (const [id, btn] of [['pause', 'bResume'], ['settings', 'bSetClose'], ['about', 'bAboutClose'], ['help', 'bHelpOk'], ['gallery', 'bGalClose'], ['confirm', 'cfNo']]) {
  const sh = $(id), box = document.createElement('div'), x = document.createElement('button');
  box.className = 'box'; x.className = 'x'; x.textContent = '✕'; x.setAttribute('aria-label', 'Close');
  box.append(sh.querySelector('.panel'), x); sh.append(box);
  x.onclick = () => $(btn).click();
  sh.onclick = e => { if (e.target === sh) $(btn).click(); };
}

// ---------- loop & draw ----------
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);   // book the next frame first, so one bad frame can never freeze the game
  const dt = Math.min(.033, (now - last) / 1000); last = now;
  if (G && !G.paused) {
    G.t += dt; G.cd = Math.max(0, G.cd - dt);
    if (!G.done || G.won) { // keep moving after a win so the last merge is seen
      G.acc += dt; while (G.acc >= STEP) { G.acc -= STEP; Engine.update(G.engine, STEP * 1000); doMerges(); }
    }
    if (!G.done) {
      // crowding check
      let high = false;
      for (const b of Composite.allBodies(G.engine.world)) if (b.label === 'p' && G.t - b.born > 1.2 && b.position.y + b.circleRadius > J.line && Math.abs(b.velocity.y) < 1.5) { high = true; break; }
      if (high) { G.over += dt; if (G.warnT <= 0) { G.warnT = 1; SFX.warn(); tip('🏠 The house is getting crowded!', 1200); } G.warnT -= dt; if (G.over > 2.6) gameOver(); }
      else G.over = Math.max(0, G.over - dt * 2);
    }
    for (const f of G.fx) { f.t -= dt; if (f.kind === 'leave') { f.y += 260 * dt; f.x += Math.sin(f.t * 6) * .6; } else { f.x += f.vx; f.y += f.vy; f.vy += .12; } }
    G.fx = G.fx.filter(f => f.t > 0);
    for (const t of G.texts) { t.t -= dt; t.y -= 18 * dt; } G.texts = G.texts.filter(t => t.t > 0);
  }
  if (G) draw();
}
function face(stage, x, y, r, ang = 0, alpha = 1) {
  if (r < 5) return;   // too small to see, and canvas throws on a negative radius
  cx.save(); cx.globalAlpha = alpha; cx.translate(x, y); cx.rotate(ang);
  cx.fillStyle = RING[stage]; cx.beginPath(); cx.arc(0, 0, r, 0, 6.283); cx.fill();
  cx.fillStyle = 'rgba(255,255,255,.55)'; cx.beginPath(); cx.arc(0, 0, r - 3, 0, 6.283); cx.fill();
  const lw = Math.max(2, r * .07), ri = r - lw, im = FACE[G.g + stage];   // the face fills exactly the space inside the ring
  if (im && im.width) { cx.save(); cx.beginPath(); cx.arc(0, 0, ri + .5, 0, 6.283); cx.clip(); cx.drawImage(im, -ri, -ri, ri * 2, ri * 2); cx.restore(); }
  cx.lineWidth = lw; cx.strokeStyle = RING[stage]; cx.beginPath(); cx.arc(0, 0, r - lw / 2, 0, 6.283); cx.stroke();
  cx.fillStyle = 'rgba(255,255,255,.5)'; cx.beginPath(); cx.ellipse(-r * .38, -r * .5, r * .2, r * .1, -.6, 0, 6.283); cx.fill();
  cx.restore();
}
function draw() {
  cx.setTransform(DPR * SC, 0, 0, DPR * SC, 0, 0); cx.clearRect(0, 0, LW, LH);
  // jar
  if (SAVE.bg.use) { // smoked glass, so the place shows through and the faces still stand out
    cx.fillStyle = 'rgba(20,8,45,.28)'; roundRect(J.l, J.top, J.r - J.l, J.bot - J.top, 20); cx.fill(); cx.lineWidth = 3; cx.strokeStyle = 'rgba(255,255,255,.4)'; cx.stroke();
  } else {
  cx.fillStyle = '#2b1356'; roundRect(J.l - 6, J.top - 6, J.r - J.l + 12, J.bot - J.top + 6, 26); cx.fill();
  cx.fillStyle = '#331a66'; roundRect(J.l, J.top, J.r - J.l, J.bot - J.top, 20); cx.fill();
  cx.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 6; i++) cx.fillRect(J.l + 20 + i * 62, J.top, 24, J.bot - J.top);
  }
  // crowd line
  const danger = G.over > 0; cx.setLineDash([10, 8]); cx.lineWidth = 3; cx.strokeStyle = danger ? (Math.sin(G.t * 18) > 0 ? '#ff3b3b' : '#ffd23f') : SAVE.bg.use ? '#ff5a78' : 'rgba(255,90,120,.55)';
  cx.beginPath(); cx.moveTo(J.l + 6, J.line); cx.lineTo(J.r - 6, J.line); cx.stroke(); cx.setLineDash([]);
  // aim
  if (!G.done) { const r = RADII[G.cur], x = Math.max(J.l + r + 1, Math.min(J.r - r - 1, G.aimX));
    cx.strokeStyle = SAVE.bg.use ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.18)'; cx.lineWidth = 2; cx.setLineDash([4, 8]); cx.beginPath(); cx.moveTo(x, J.aimY - r); cx.lineTo(x, J.top); cx.stroke(); cx.setLineDash([]);
    face(G.cur, x, J.aimY, r, 0, G.cd > 0 ? .4 : 1); }
  for (const b of Composite.allBodies(G.engine.world)) if (b.label === 'p') face(b.stage, b.position.x, b.position.y, b.circleRadius, b.angle);
  for (const f of G.fx) {
    if (f.kind === 'leave') { face(f.stage, f.x, f.y, RADII[f.stage] * Math.min(1, f.t), f.a, Math.min(1, f.t)); cx.font = `${22}px sans-serif`; cx.textAlign = 'center'; cx.fillText(f.ico, f.x + RADII[f.stage] * .7, f.y - RADII[f.stage] * .6); }
    else { cx.globalAlpha = Math.min(1, f.t * 2); cx.fillStyle = f.col; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill(); cx.globalAlpha = 1; }
  }
  cx.textAlign = 'center';
  for (const t of G.texts) { cx.globalAlpha = Math.min(1, t.t * 2); cx.font = '600 15px Fredoka, sans-serif'; const w = cx.measureText(t.txt).width + 20;
    cx.fillStyle = '#fff'; roundRect(t.x - w / 2, t.y - 30, w, 26, 13); cx.fill(); cx.beginPath(); cx.moveTo(t.x - 6, t.y - 5); cx.lineTo(t.x + 6, t.y - 5); cx.lineTo(t.x, t.y + 2); cx.fill();
    cx.fillStyle = '#2b1356'; cx.fillText(t.txt, t.x, t.y - 12); cx.globalAlpha = 1; }
}
function roundRect(x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }

// ---------- boot ----------
(async () => {
  await loadFaces(); ready = true; $('tapTxt').textContent = 'Tap to start';
  requestAnimationFrame(frame);
})();
document.addEventListener('gesturestart', e => e.preventDefault());
try { if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
