// Grow Up! family portraits — scene concepts by Last Dulani, drawn in code.
'use strict';
const PORTRAITS = [
  { title: 'The Sunday Best', cat: 'Formal family portrait', charm: 'A picture-perfect family with one tiny rebel.' },
  { title: 'The Great Family Picnic', cat: 'Outdoor family gathering', charm: 'Nobody notices the little food thief.' },
  { title: 'Holiday Mode!', cat: 'Family vacation', charm: 'Sekuru is having the time of his life.' },
  { title: 'The School Run', cat: 'Morning family chaos', charm: 'Everyone is late, but somebody still wants a photograph.' },
  { title: 'PHOTOBOMB!', cat: 'The ruined family picture', charm: 'Sekuru is the biggest child in the family.' },
  { title: 'The Family Road Trip', cat: 'On the road', charm: 'Nobody agrees on the destination.' },
  { title: 'SEKURU IS SHOUTING!', cat: 'Family drama', charm: 'Everyone has heard this lecture before.' },
  { title: "Gogo's Kitchen", cat: 'Family cooking', charm: 'Gogo knows exactly what he is doing.' },
  { title: 'Dance Around the Fire', cat: 'Family celebration', charm: 'The elders steal the show.' },
  { title: 'The Birthday Cake Disaster', cat: 'Family birthday', charm: 'The cake did not survive the candles.' },
  { title: 'The Wedding Guests', cat: 'Family wedding', charm: 'There is always that one uncle.' },
  { title: 'The Family Braai', cat: 'Weekend gathering', charm: 'The Braai Boss might have burnt the meat.' },
  { title: 'The Graduation', cat: 'Proud family moment', charm: 'One graduate, twenty proud relatives.' },
  { title: 'The Rainy Day Rescue', cat: 'Unexpected family adventure', charm: 'Nobody stayed dry.' },
  { title: 'The Family Selfie', cat: 'Modern family moment', charm: 'Terrible framing, wonderful memory.' },
  { title: "Gogo's Garden", cat: 'Gardening together', charm: 'Sekuru supervises more than he works.' },
  { title: 'The Football Final', cat: 'Family sports day', charm: 'Nobody knows whether his team actually scored.' },
  { title: 'The Christmas Gathering', cat: 'Festive family celebration', charm: 'The box wins Christmas.' },
  { title: 'The Family Reunion', cat: 'Generations together', charm: 'The photographer counted too early.' },
  { title: 'The Legendary Family Nap', cat: 'Peaceful Sunday afternoon', charm: 'The only one with energy is the most dangerous one.' }
];

const drawPortrait = (() => {
  const ROLE = { sekuru: 'm10', gogo: 'f10', dad: 'm7', mum: 'f7', uncle: 'm9', auntie: 'f9', man40: 'm8', ya: 'f5', yam: 'm5', hus: 'm6', teen: 'm4', teenf: 'f4', pre: 'f3', prem: 'm3', kid: 'f2', kidm: 'm2', tod: 'm1', todf: 'f1', baby: 'f0' };
  const HEIGHT = [120, 165, 215, 255, 295, 320, 330, 335, 335, 330, 320];
  const SKIN = '#8a4b2a', INK = '#2a1636';
  let g, F, featured;
  const R = (x, y, w, h, c, r = 0) => { g.fillStyle = c; if (!r) { g.fillRect(x, y, w, h); return; } g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fill(); };
  const C = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); };
  const E = (x, y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.283); g.fill(); };
  const Poly = (pts, c) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
  const Line = (x1, y1, x2, y2, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  const T = (txt, x, y, size, c, w = 700) => { g.fillStyle = c; g.font = `${w} ${size}px Fredoka, system-ui, sans-serif`; g.textAlign = 'center'; g.fillText(txt, x, y); };
  const sky = (a, b, horizon) => { const gr = g.createLinearGradient(0, 0, 0, horizon); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, 720, horizon); };
  const grass = (y, a = '#5cb85c', b = '#4aa04a') => { R(0, y, 720, 900 - y, a); for (let i = 0; i < 60; i++) { const x = (i * 97) % 720, yy = y + 10 + ((i * 53) % (760 - y)); Line(x, yy, x + 4, yy - 10, 3, b); } };
  const cloud = (x, y, s) => { C(x, y, 22 * s, '#fff'); C(x + 26 * s, y - 10 * s, 28 * s, '#fff'); C(x + 56 * s, y, 22 * s, '#fff'); R(x, y - 4 * s, 56 * s, 26 * s, '#fff'); };
  const tree = (x, y, s = 1) => { R(x - 14 * s, y - 170 * s, 28 * s, 170 * s, '#7a4a2a', 6); C(x, y - 210 * s, 90 * s, '#2f8f46'); C(x - 70 * s, y - 170 * s, 60 * s, '#3aa556'); C(x + 70 * s, y - 175 * s, 62 * s, '#3aa556'); C(x, y - 250 * s, 60 * s, '#46b863'); };
  const wall = (c, floorY, floor) => { R(0, 0, 720, floorY, c); R(0, floorY, 720, 900 - floorY, floor); R(0, floorY - 10, 720, 10, 'rgba(0,0,0,.12)'); };
  const frame = (x, y, w, h, c) => { R(x - 6, y - 6, w + 12, h + 12, '#6b3d1f', 4); R(x, y, w, h, c); };
  const sofa = (x, y, w, c) => { R(x, y - 120, w, 70, c, 18); R(x - 20, y - 80, w + 40, 60, c, 16); R(x - 30, y - 110, 40, 90, c, 14); R(x + w - 10, y - 110, 40, 90, c, 14); R(x, y - 20, 16, 20, '#4a2c1a'); R(x + w - 16, y - 20, 16, 20, '#4a2c1a'); };
  const chair = (x, y, c) => { R(x - 45, y - 150, 90, 100, c, 14); R(x - 55, y - 70, 110, 40, c, 12); R(x - 50, y - 30, 12, 30, '#4a2c1a'); R(x + 38, y - 30, 12, 30, '#4a2c1a'); };

  function stageOf(face) { return +face.slice(1); }
  function person(p) {
    const face = p.face, st = stageOf(face), H = (p.h || HEIGHT[st]) * 1.22, x = p.x, fy0 = p.y;
    const kid = st <= 4, hd = H * (st <= 1 ? .44 : kid ? .34 : .29), fy = fy0 - (p.pose === 'jump' ? H * .14 : 0);
    const pose = p.pose || 'stand';
    const hip = pose === 'sit' ? fy - H * .16 : pose === 'kneel' ? fy - H * .2 : fy - H * .36;
    const tw = H * (kid ? .3 : .28), th = H * (st <= 1 ? .26 : .33), sh = hip - th;
    const shirt = p.shirt || '#3c6fd8', pants = p.pants || '#2c2c48', dir = p.flip ? -1 : 1;
    // shadow
    E(x, fy0 + 4, tw * .8, 8, 'rgba(0,0,0,.18)');
    // legs
    const lw = H * .085;
    if (pose === 'sit') { const kx = x + dir * H * .2; R(Math.min(x, kx) - lw * .2, hip - lw * .8, Math.abs(kx - x) + lw * .4, lw * 1.5, pants, 8); R(kx - lw / 2, hip, lw, fy - hip, pants, 6); E(kx + dir * lw * .3, fy, lw * .9, lw * .45, INK); }
    else if (pose === 'kneel') { R(x - tw * .45, hip, tw * .9, fy - hip, pants, 10); E(x - tw * .3, fy, lw, lw * .4, INK); E(x + tw * .3, fy, lw, lw * .4, INK); }
    else { const sp = p.pose === 'jump' ? lw * .8 : lw * .2;
      if (p.skirt) { Poly([[x - tw * .5, hip - 4], [x + tw * .5, hip - 4], [x + tw * .75, hip + (fy - hip) * .55], [x - tw * .75, hip + (fy - hip) * .55]], p.skirt); }
      R(x - lw - sp, hip, lw, fy - hip, p.skirt ? SKIN : pants, 6); R(x + sp, hip, lw, fy - hip, p.skirt ? SKIN : pants, 6);
      if (p.skirt) Poly([[x - tw * .5, hip - 4], [x + tw * .5, hip - 4], [x + tw * .75, hip + (fy - hip) * .55], [x - tw * .75, hip + (fy - hip) * .55]], p.skirt);
      E(x - lw * .5 - sp, fy, lw * .9, lw * .45, INK); E(x + lw * .5 + sp, fy, lw * .9, lw * .45, INK); }
    // torso
    R(x - tw / 2, sh, tw, th + 6, shirt, tw * .3);
    if (p.tie) { Poly([[x, sh + 6], [x - 6, sh + 20], [x, sh + th * .7], [x + 6, sh + 20]], p.tie); }
    if (p.apron) { R(x - tw * .36, sh + th * .25, tw * .72, th * .8, p.apron, 6); if (p.apronTxt) { g.save(); T(p.apronTxt, x, sh + th * .55, Math.max(9, tw * .13), '#fff'); g.restore(); } }
    // arms
    const aw = H * .07, sx1 = x - tw / 2 + aw * .3, sx2 = x + tw / 2 - aw * .3, sy = sh + aw * .7, la = H * .3;
    const arm = (sx, side, kind) => { let ex, ey;
      if (kind === 'up') { ex = sx + side * la * .25; ey = sy - la * .95; }
      else if (kind === 'out') { ex = sx + side * la; ey = sy - la * .1; }
      else if (kind === 'hold') { ex = x + side * tw * .15; ey = sy + la * .55; }
      else if (kind === 'fwd') { ex = sx + dir * la * .9; ey = sy + la * .2; }
      else if (kind === 'hip') { ex = sx + side * la * .35; ey = sy + la * .45; }
      else if (kind === 'cross') { ex = x - side * tw * .2; ey = sy + la * .35; }
      else { ex = sx + side * la * .12; ey = sy + la * .95; }
      Line(sx, sy, ex, ey, aw, shirt); C(ex, ey, aw * .55, SKIN); return [ex, ey]; };
    const arms = p.arms || ['down', 'down'];
    p.hands = [arm(sx1, -1, arms[0]), arm(sx2, 1, arms[1])];
    // neck + head
    R(x - H * .04, sh - hd * .12, H * .08, hd * .2, SKIN, 4);
    const hy = sh - hd * .42 + (p.tilt ? 4 : 0), im = F[face];
    if (featured === face) { g.save(); g.shadowColor = '#ffd23f'; g.shadowBlur = 26; C(x, hy, hd / 2 + 7, '#ffd23f'); g.restore(); }
    if (p.hat === 'santa') {}
    g.save(); g.translate(x, hy); if (p.tilt) g.rotate(p.tilt); g.beginPath(); g.arc(0, 0, hd / 2, 0, 6.283); g.clip();
    C(0, 0, hd / 2, '#f3e6d8'); if (im && im.width) g.drawImage(im, -hd / 2, -hd / 2, hd, hd); g.restore();
    if (featured === face) { C(x + hd * .38, hy - hd * .38, 15, '#ffd23f'); T('★', x + hd * .38, hy - hd * .38 + 7, 20, '#7a3d00'); }
    if (p.hat === 'santa') { Poly([[x - hd * .42, hy - hd * .32], [x + hd * .42, hy - hd * .32], [x + hd * .55, hy - hd * .85]], '#d62828'); R(x - hd * .48, hy - hd * .4, hd * .96, hd * .14, '#fff', 8); C(x + hd * .55, hy - hd * .85, 9, '#fff'); }
    if (p.cap) { R(x - hd * .55, hy - hd * .55, hd * 1.1, hd * .12, INK); Poly([[x - hd * .3, hy - hd * .5], [x + hd * .3, hy - hd * .5], [x + hd * .25, hy - hd * .3], [x - hd * .25, hy - hd * .3]], INK); Line(x + hd * .5, hy - hd * .5, x + hd * .55, hy - hd * .2, 3, '#ffd23f'); }
    if (p.glasses) { R(x - hd * .42, hy - hd * .12, hd * .36, hd * .2, '#111', 6); R(x + hd * .06, hy - hd * .12, hd * .36, hd * .2, '#111', 6); R(x - hd * .08, hy - hd * .06, hd * .16, 4, '#111'); }
    if (p.zzz) { T('Z', x + hd * .6, hy - hd * .5, 26, '#fff'); T('z', x + hd * .85, hy - hd * .8, 20, '#fff'); }
    return p;
  }
  function people(list) {
    const want = featured, wst = stageOf(want);
    let placed = list.some(p => p.face === want);
    if (!placed) { const same = list.find(p => stageOf(p.face) === wst && !p.keep); if (same) { same.face = want; placed = true; } }
    if (!placed) { const slot = list.slot || { x: 360, y: 860 }; list.push({ face: want, x: slot.x, y: slot.y, shirt: '#ffd23f', pants: '#2c2c48' }); }
    list.slice().sort((a, b) => a.y - b.y).forEach(person); return list;
  }
  const L = (role, x, y, o = {}) => Object.assign({ face: ROLE[role], x, y }, o);

  const SCENES = [
    // 01 Sunday Best
    () => { wall('#7a2d3a', 640, '#5a3a28'); R(70, 60, 580, 520, '#8e3a48', 10); for (let i = 0; i < 7; i++) R(90 + i * 82, 60, 14, 520, 'rgba(0,0,0,.12)');
      frame(300, 90, 120, 90, '#f2d58a'); T('★', 360, 150, 40, '#b06b00');
      const ps = [L('sekuru', 280, 760, { shirt: '#1f3a6e', pants: '#1f3a6e', tie: '#d4a017', arms: ['down', 'hip'] }), L('gogo', 440, 760, { shirt: '#6a2a8a', skirt: '#6a2a8a', arms: ['hold', 'down'] }),
        L('dad', 140, 720, { shirt: '#2c2c48', tie: '#c0392b' }), L('mum', 580, 720, { shirt: '#c0392b', skirt: '#c0392b' }), L('teenf', 200, 830, { shirt: '#f0f0f0', skirt: '#1f3a6e' }), L('kidm', 520, 830, { shirt: '#f0f0f0', tie: '#1f3a6e' }),
        L('tod', 360, 860, { shirt: '#fff', pants: '#1f3a6e', tilt: .35, keep: true })]; ps.slot = { x: 620, y: 860 }; people(ps);
      T('looking at shoes…', 360, 890, 16, '#ffe9a8', 600); },
    // 02 Picnic
    () => { sky('#8fd3ff', '#d8f1ff', 520); cloud(80, 100, 1); cloud(500, 70, .8); grass(520); tree(560, 600, 1.2);
      Poly([[60, 700], [460, 680], [520, 820], [20, 860]], '#e84a5f'); for (let i = 0; i < 6; i++) Line(60 + i * 70, 700, 30 + i * 80, 860, 10, '#ffffff66');
      E(250, 760, 40, 14, '#fff'); E(330, 740, 36, 12, '#fff'); C(250, 752, 14, '#f0a020'); C(330, 732, 12, '#3ccf7a');
      chair(600, 790, '#2f6db5');
      const ps = [L('sekuru', 600, 790, { pose: 'sit', shirt: '#c98a2a', flip: true }), L('gogo', 180, 720, { shirt: '#6a2a8a', skirt: '#6a2a8a', arms: ['fwd', 'hold'] }), L('mum', 380, 700, { shirt: '#2fb6ff', skirt: '#2fb6ff', pose: 'sit' }),
        L('dad', 470, 690, { shirt: '#3ccf7a', pose: 'sit', flip: true }), L('kidm', 300, 850, { shirt: '#ff8a3d', pose: 'kneel', arms: ['down', 'fwd'], keep: true }), L('teenf', 90, 840, { shirt: '#ff3fa4', pose: 'sit' })];
      ps.slot = { x: 470, y: 860 }; people(ps); C(ps[4].hands[1][0] + 10, ps[4].hands[1][1], 10, '#f0a020'); T('psst… 🤫', 300, 600, 20, '#fff'); },
    // 03 Holiday
    () => { sky('#4fc3ff', '#bfeaff', 470); C(600, 110, 60, '#ffe066'); R(0, 420, 720, 70, '#1e90d6'); R(0, 470, 720, 430, '#f6d98b'); for (let i = 0; i < 5; i++) Line(i * 160, 440, i * 160 + 60, 440, 4, '#fff8');
      Poly([[520, 520], [700, 560], [610, 470]], '#ff3fa4'); Line(610, 470, 600, 760, 8, '#7a4a2a');
      const ps = [L('sekuru', 300, 800, { shirt: '#ff5e3a', pants: '#f6f0e0', arms: ['up', 'up'], glasses: true }), L('gogo', 600, 780, { pose: 'sit', shirt: '#2fb6ff', skirt: '#2fb6ff', glasses: true, flip: true, arms: ['down', 'fwd'] }),
        L('teen', 140, 790, { shirt: '#6b6b80', arms: ['cross', 'cross'] }), L('dad', 450, 760, { shirt: '#3ccf7a', pants: '#f0a020' }), L('kid', 220, 860, { shirt: '#ffd23f', skirt: '#ff3fa4' })];
      ps.slot = { x: 380, y: 870 }; people(ps); T('🍹', 650, 700, 34, '#000'); T('ugh 🙄', 140, 470, 22, '#fff'); },
    // 04 School Run
    () => { sky('#ffd9a8', '#fff1dc', 420); R(60, 120, 420, 340, '#e9d2b0'); Poly([[40, 130], [500, 130], [270, 40]], '#a33b2e'); R(330, 300, 70, 160, '#7a4a2a'); R(100, 200, 80, 70, '#bfe3ff'); R(220, 200, 80, 70, '#bfe3ff'); R(0, 460, 720, 440, '#b9b9c6');
      R(430, 560, 270, 110, '#2fb6ff', 30); R(470, 510, 180, 70, '#2fb6ff', 26); R(485, 520, 70, 50, '#cfeeff', 8); R(565, 520, 70, 50, '#cfeeff', 8); C(480, 670, 28, INK); C(650, 670, 28, INK);
      const ps = [L('gogo', 365, 470, { shirt: '#6a2a8a', skirt: '#6a2a8a', arms: ['down', 'out'], h: 240 }), L('kidm', 170, 800, { shirt: '#fff', pants: '#1f3a6e', pose: 'kneel', arms: ['hold', 'hold'] }),
        L('pre', 300, 820, { shirt: '#fff', skirt: '#1f3a6e', arms: ['hold', 'fwd'] }), L('teen', 600, 820, { shirt: '#fff', pants: '#1f3a6e', arms: ['up', 'down'] }), L('mum', 460, 800, { shirt: '#ff3fa4', skirt: '#2c2c48', arms: ['fwd', 'up'] })];
      ps.slot = { x: 80, y: 860 }; people(ps); R(ps[0].hands[1][0] - 4, ps[0].hands[1][1] - 14, 34, 22, '#ff8a3d', 5); T('🍞', ps[2].hands[1][0], ps[2].hands[1][1] + 6, 22, '#000'); T('👟', 120, 880, 22, '#000'); T('📸 LATE!', 600, 540, 22, '#fff'); },
    // 05 Photobomb
    () => { sky('#9fd8ff', '#e6f6ff', 540); cloud(100, 90, 1.1); grass(540); tree(100, 620, .9); tree(640, 600, .8);
      const ps = [L('sekuru', 360, 640, { shirt: '#c98a2a', arms: ['up', 'up'], h: 360, keep: true }), L('gogo', 250, 800, { shirt: '#6a2a8a', skirt: '#6a2a8a' }), L('dad', 470, 790, { shirt: '#2f6db5' }),
        L('mum', 140, 780, { shirt: '#ff3fa4', skirt: '#ff3fa4' }), L('teenf', 580, 800, { shirt: '#3ccf7a', skirt: '#2c2c48' }), L('kidm', 340, 870, { shirt: '#ffd23f' })];
      ps.slot = { x: 640, y: 870 }; people(ps); T('😜', 410, 300, 40, '#000'); T('SURPRISE!', 360, 250, 30, '#d62828'); },
    // 06 Road trip
    () => { sky('#ffb36b', '#ffe3b8', 470); Poly([[0, 470], [200, 300], [400, 470]], '#7a6aa8'); Poly([[250, 470], [480, 260], [720, 470]], '#6a5a98'); R(0, 470, 720, 430, '#7fbf6a'); R(0, 600, 720, 90, '#55555f'); for (let i = 0; i < 6; i++) R(i * 140, 640, 70, 8, '#fff');
      R(360, 470, 330, 130, '#e84a5f', 34); R(400, 410, 220, 90, '#e84a5f', 30); R(420, 420, 85, 60, '#cfeeff', 8); R(515, 420, 85, 60, '#cfeeff', 8); C(420, 600, 34, INK); C(630, 600, 34, INK);
      R(410, 370, 60, 44, '#c98a2a', 6); R(480, 360, 70, 54, '#2fb6ff', 6); R(560, 375, 50, 40, '#3ccf7a', 6);
      const ps = [L('sekuru', 260, 800, { shirt: '#2f6db5', arms: ['down', 'up'] }), L('gogo', 140, 790, { shirt: '#ffd23f', skirt: '#ffd23f', glasses: true }), L('kidm', 360, 850, { shirt: '#ff8a3d', arms: ['hold', 'hold'] }),
        L('teenf', 470, 820, { shirt: '#8a5cff', skirt: '#2c2c48', arms: ['out', 'down'] }), L('dad', 600, 800, { shirt: '#3ccf7a', arms: ['out', 'down'], flip: true })];
      ps.slot = { x: 60, y: 870 }; people(ps); T('🔑', ps[0].hands[1][0], ps[0].hands[1][1] - 6, 26, '#000'); T('⬅️ this way!', 470, 520, 18, '#fff'); T('that way! ➡️', 600, 550, 18, '#fff'); },
    // 07 Sekuru shouting
    () => { wall('#e8c39e', 620, '#8a5a3a'); frame(90, 110, 140, 110, '#7fbf6a'); frame(480, 90, 160, 120, '#2fb6ff'); sofa(80, 800, 300, '#c0392b'); R(520, 580, 140, 40, '#5a3a28'); R(540, 520, 100, 60, '#222', 6);
      const ps = [L('sekuru', 470, 820, { shirt: '#c98a2a', arms: ['up', 'out'], h: 345, keep: true }), L('gogo', 640, 800, { pose: 'sit', shirt: '#6a2a8a', skirt: '#6a2a8a', arms: ['fwd', 'down'], flip: true }),
        L('teen', 140, 790, { pose: 'sit', shirt: '#2fb6ff' }), L('teenf', 250, 790, { pose: 'sit', shirt: '#ff3fa4' }), L('kidm', 340, 800, { pose: 'sit', shirt: '#ffd23f' })];
      ps.slot = { x: 200, y: 880 }; people(ps); R(ps[0].hands[0][0] - 8, ps[0].hands[0][1] - 30, 16, 40, '#222', 4); T('🍵', 690, 700, 30, '#000'); T('IN MY DAY…!', 470, 200, 34, '#d62828'); T('😂', 200, 560, 30, '#000'); },
    // 08 Gogo's kitchen
    () => { wall('#fff2c8', 600, '#c8a27a'); for (let i = 0; i < 8; i++) R(i * 90 + 10, 260, 80, 60, i % 2 ? '#ffd9a8' : '#fff'); R(80, 560, 560, 50, '#7a4a2a'); R(100, 610, 520, 160, '#a3683a');
      R(280, 470, 160, 100, '#555', 16); E(360, 470, 80, 18, '#333'); for (let i = 0; i < 3; i++) T('〰️', 320 + i * 40, 430 - i * 10, 24, '#ccc');
      const ps = [L('gogo', 360, 760, { shirt: '#6a2a8a', apron: '#fff', arms: ['up', 'hold'], keep: true }), L('sekuru', 590, 760, { shirt: '#c98a2a', arms: ['fwd', 'down'], flip: true }),
        L('kid', 150, 850, { shirt: '#ff3fa4', skirt: '#ffd23f', arms: ['up', 'down'] }), L('tod', 240, 870, { shirt: '#3ccf7a' }), L('kidm', 460, 870, { shirt: '#2fb6ff' })];
      ps.slot = { x: 60, y: 880 }; people(ps); Line(ps[0].hands[0][0], ps[0].hands[0][1], 360, 480, 6, '#c98a2a'); E(ps[1].hands[0][0], ps[1].hands[0][1], 22, 8, '#fff'); T('🍗', ps[1].hands[0][0], ps[1].hands[0][1] - 2, 18, '#000'); T('I SEE YOU 👀', 360, 200, 26, '#6a2a8a'); },
    // 09 Fire dance
    () => { sky('#0b1030', '#3a2160', 560); for (let i = 0; i < 40; i++) C((i * 131) % 720, (i * 71) % 400, 2, '#fff'); C(600, 110, 40, '#fff3c4'); R(0, 560, 720, 340, '#2a1a1a');
      Poly([[300, 700], [420, 700], [360, 520]], '#ff8a00'); Poly([[320, 700], [400, 700], [360, 580]], '#ffd23f'); R(300, 690, 120, 20, '#5a3a28', 6);
      g.save(); g.globalAlpha = .25; C(360, 640, 260, '#ff9a3c'); g.restore();
      const ps = [L('gogo', 230, 820, { shirt: '#ff3fa4', skirt: '#ffd23f', arms: ['up', 'out'], pose: 'jump', keep: true }), L('sekuru', 500, 820, { shirt: '#c98a2a', arms: ['out', 'up'], tilt: .15 }),
        L('dad', 110, 800, { shirt: '#3ccf7a', arms: ['hold', 'hold'] }), L('teenf', 620, 800, { shirt: '#8a5cff', skirt: '#2c2c48', arms: ['up', 'up'] }), L('kidm', 360, 870, { shirt: '#2fb6ff', arms: ['up', 'up'] })];
      ps.slot = { x: 680, y: 880 }; people(ps); R(ps[2].hands[0][0] - 20, ps[2].hands[0][1] - 10, 40, 50, '#a3683a', 8); T('🥁', 110, 600, 28, '#000'); T('GO GOGO!', 230, 420, 28, '#ffd23f'); },
    // 10 Birthday cake
    () => { wall('#ffd6e7', 620, '#b98a6a'); for (let i = 0; i < 12; i++) C(30 + i * 60, 60 + (i % 2) * 20, 14, ['#ffd23f', '#2fb6ff', '#ff3fa4', '#3ccf7a'][i % 4]); R(140, 620, 440, 30, '#7a4a2a'); R(160, 650, 400, 120, '#a3683a');
      const ps = [L('sekuru', 140, 780, { shirt: '#c98a2a', arms: ['up', 'up'] }), L('gogo', 580, 780, { shirt: '#6a2a8a', skirt: '#6a2a8a', arms: ['up', 'down'] }), L('mum', 260, 760, { shirt: '#ff3fa4', skirt: '#ff3fa4' }), L('dad', 470, 760, { shirt: '#2fb6ff' }), L('tod', 360, 660, { shirt: '#ffd23f', arms: ['fwd', 'fwd'], h: 190, keep: true })];
      ps.slot = { x: 660, y: 870 }; people(ps); R(280, 560, 160, 70, '#fff', 14); R(280, 595, 160, 10, '#ff3fa4'); for (let i = 0; i < 5; i++) { R(300 + i * 30, 530, 6, 30, '#2fb6ff'); C(303 + i * 30, 525, 6, '#ffb703'); }
      C(330, 575, 22, '#ff9fc4'); C(395, 572, 20, '#ff9fc4'); T('😱', 140, 450, 34, '#000'); T('😱', 580, 450, 34, '#000'); T('Happy birthday to…', 360, 120, 24, '#a3125f'); },
    // 11 Wedding
    () => { sky('#cfe9ff', '#f5fbff', 520); grass(520, '#7ccf7c'); R(200, 120, 320, 30, '#fff'); R(210, 150, 26, 400, '#fff'); R(484, 150, 26, 400, '#fff'); for (let i = 0; i < 14; i++) C(210 + i * 23, 125, 16, ['#ff9fc4', '#fff', '#ffd23f'][i % 3]);
      const ps = [L('sekuru', 300, 780, { shirt: '#1f3a6e', tie: '#d4a017' }), L('gogo', 420, 780, { shirt: '#d4a017', skirt: '#d4a017' }), L('uncle', 620, 700, { shirt: '#3ccf7a', arms: ['up', 'out'], pose: 'jump', keep: true }),
        L('kid', 200, 860, { shirt: '#ff9fc4', skirt: '#ff9fc4', arms: ['fwd', 'down'] }), L('kidm', 300, 870, { shirt: '#fff', arms: ['fwd', 'down'], flip: true }), L('mum', 110, 790, { shirt: '#8a5cff', skirt: '#8a5cff' }), L('dad', 520, 800, { shirt: '#2c2c48', tie: '#ff3fa4' })];
      ps.slot = { x: 680, y: 880 }; people(ps); C(250, 790, 18, '#ff3fa4'); C(240, 780, 12, '#fff'); C(262, 778, 10, '#ffd23f'); T('🕺', 680, 470, 30, '#000'); T("It's MINE!", 250, 700, 18, '#fff'); },
    // 12 Braai
    () => { sky('#8fd3ff', '#e0f4ff', 500); grass(500); R(0, 420, 720, 90, '#c98a5a'); for (let i = 0; i < 18; i++) R(i * 42, 420, 6, 90, '#a3683a');
      R(150, 560, 200, 30, '#333', 8); R(170, 590, 12, 120, '#333'); R(320, 590, 12, 120, '#333'); for (let i = 0; i < 5; i++) E(180 + i * 36, 555, 14, 7, i % 2 ? '#3a2010' : '#6a3010');
      for (let i = 0; i < 4; i++) { g.save(); g.globalAlpha = .4; C(220 + i * 30, 500 - i * 50, 30 + i * 8, '#888'); g.restore(); }
      R(470, 620, 200, 20, '#fff'); R(480, 640, 12, 70, '#ddd'); R(650, 640, 12, 70, '#ddd'); E(520, 612, 30, 10, '#ffd23f'); E(610, 612, 30, 10, '#3ccf7a');
      const ps = [L('sekuru', 380, 760, { shirt: '#2f6db5', apron: '#d62828', apronTxt: 'BRAAI BOSS', arms: ['fwd', 'hip'], flip: true, keep: true }), L('gogo', 580, 800, { pose: 'sit', shirt: '#6a2a8a', skirt: '#6a2a8a', flip: true }),
        L('kidm', 150, 860, { shirt: '#ffd23f', arms: ['up', 'down'] }), L('teen', 260, 870, { shirt: '#3ccf7a', arms: ['down', 'fwd'] }), L('dad', 680, 760, { shirt: '#ff8a3d', arms: ['cross', 'cross'], flip: true })];
      ps.slot = { x: 60, y: 880 }; people(ps); C(200, 880, 18, '#fff'); T('⚽', 200, 888, 30, '#000'); T('🤨', 680, 470, 28, '#000'); T('…is it burnt?', 560, 440, 20, '#fff'); },
    // 13 Graduation
    () => { sky('#9fd0ff', '#e8f5ff', 520); grass(520); R(120, 160, 480, 300, '#e9d2b0'); for (let i = 0; i < 6; i++) R(140 + i * 80, 200, 30, 260, '#f6ead6'); Poly([[100, 170], [620, 170], [360, 80]], '#cfa76a');
      const ps = [L('ya', 360, 800, { shirt: '#1d1d2e', skirt: '#1d1d2e', cap: true, arms: ['up', 'hold'], keep: true }), L('gogo', 200, 790, { shirt: '#ffd23f', skirt: '#ffd23f', arms: ['up', 'up'] }), L('sekuru', 510, 790, { shirt: '#1f3a6e', arms: ['fwd', 'down'], flip: true }),
        L('kidm', 620, 870, { shirt: '#3ccf7a', cap: true, arms: ['up', 'down'] }), L('mum', 90, 800, { shirt: '#ff3fa4', skirt: '#ff3fa4' })];
      ps.slot = { x: 280, y: 880 }; people(ps); R(ps[0].hands[0][0] - 6, ps[0].hands[0][1] - 30, 16, 40, '#fff', 4); R(ps[0].hands[0][0] - 6, ps[0].hands[0][1] - 14, 16, 4, '#d62828'); T('🎉', 120, 420, 34, '#000'); T('🎉', 600, 420, 34, '#000'); },
    // 14 Rainy day
    () => { sky('#7b8aa8', '#aeb9cc', 520); R(0, 520, 720, 380, '#6b7d6b'); E(200, 820, 120, 24, '#8fa6c8'); E(560, 860, 110, 20, '#8fa6c8');
      for (let i = 0; i < 120; i++) { const x = (i * 61) % 720, y = (i * 113) % 900; Line(x, y, x - 6, y + 18, 2, '#cfe0ff'); }
      const ps = [L('gogo', 300, 780, { shirt: '#6a2a8a', skirt: '#6a2a8a', arms: ['up', 'down'] }), L('mum', 420, 780, { shirt: '#ff3fa4', skirt: '#ff3fa4', arms: ['down', 'up'] }), L('sekuru', 600, 760, { shirt: '#c98a2a', arms: ['up', 'up'], flip: true, keep: true }),
        L('kidm', 160, 860, { shirt: '#ffd23f', pose: 'jump', arms: ['up', 'up'] }), L('kid', 520, 880, { shirt: '#3ccf7a', skirt: '#2fb6ff', pose: 'jump', arms: ['out', 'out'] })];
      ps.slot = { x: 80, y: 880 }; people(ps);
      g.fillStyle = '#d62828'; g.beginPath(); g.arc(360, 420, 150, Math.PI, 0); g.fill(); Line(360, 420, 360, 520, 6, INK);
      g.fillStyle = '#2fb6ff'; g.beginPath(); g.moveTo(520, 310); g.lineTo(660, 260); g.lineTo(700, 380); g.closePath(); g.fill(); Line(610, 300, 600, 420, 6, INK); T('💦', 160, 700, 30, '#000'); },
    // 15 Selfie
    () => { wall('#d8c4ff', 640, '#8a6ab8'); frame(80, 90, 120, 90, '#ffd23f'); frame(520, 80, 130, 100, '#3ccf7a'); sofa(60, 840, 600, '#2fb6ff');
      const ps = [L('gogo', 200, 800, { pose: 'sit', shirt: '#6a2a8a', skirt: '#6a2a8a', tilt: -.2 }), L('sekuru', 520, 800, { pose: 'sit', shirt: '#c98a2a', flip: true, tilt: .25 }), L('mum', 360, 800, { pose: 'sit', shirt: '#ff3fa4', skirt: '#ff3fa4', arms: ['up', 'down'] }),
        L('teenf', 90, 790, { pose: 'sit', shirt: '#3ccf7a' }), L('tod', 380, 960, { h: 420, shirt: '#ffd23f', keep: true })];
      ps.slot = { x: 640, y: 830 }; people(ps); R(ps[2].hands[0][0] - 14, ps[2].hands[0][1] - 30, 28, 46, '#111', 6); T('👀 wrong camera', 560, 520, 18, '#fff'); },
    // 16 Gogo's garden
    () => { sky('#9fdcff', '#e9f8ff', 460); grass(460, '#6cc06c'); for (let r = 0; r < 3; r++) { R(40, 560 + r * 90, 640, 34, '#7a4a2a', 12); for (let i = 0; i < 8; i++) { C(80 + i * 80, 560 + r * 90, 18, '#3aa556'); if (r === 1) C(80 + i * 80, 548, 8, ['#ff3fa4', '#ffd23f'][i % 2]); } }
      chair(620, 760, '#e9e3d0');
      const ps = [L('gogo', 280, 760, { shirt: '#6a2a8a', skirt: '#3ccf7a', arms: ['hold', 'fwd'], keep: true }), L('sekuru', 620, 760, { pose: 'sit', shirt: '#c98a2a', arms: ['fwd', 'down'], flip: true }),
        L('kid', 150, 860, { shirt: '#ffd23f', skirt: '#ff3fa4', arms: ['up', 'down'] }), L('kidm', 430, 870, { shirt: '#2fb6ff', arms: ['hold', 'hold'] })];
      ps.slot = { x: 60, y: 880 }; people(ps); Poly([[ps[2].hands[0][0] - 10, ps[2].hands[0][1]], [ps[2].hands[0][0] + 10, ps[2].hands[0][1]], [ps[2].hands[0][0], ps[2].hands[0][1] - 70]], '#ff8a1c'); T('🥕', ps[2].hands[0][0] + 30, ps[2].hands[0][1] - 40, 28, '#000');
      T('Dig deeper! 👉', 560, 520, 18, '#fff'); },
    // 17 Football final
    () => { wall('#2b3a66', 640, '#5a3a28'); R(160, 120, 400, 240, '#111', 12); R(175, 135, 370, 210, '#3ccf7a'); R(355, 135, 10, 210, '#fff'); C(360, 240, 40, 'transparent'); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(360, 240, 40, 0, 6.283); g.stroke(); C(300, 220, 8, '#fff');
      sofa(80, 840, 560, '#c0392b');
      const ps = [L('sekuru', 300, 820, { shirt: '#ffd23f', arms: ['up', 'up'], pose: 'jump', keep: true }), L('kidm', 460, 840, { shirt: '#ffd23f', arms: ['up', 'up'], pose: 'jump' }), L('gogo', 600, 800, { pose: 'sit', shirt: '#6a2a8a', skirt: '#6a2a8a', arms: ['hold', 'hold'], flip: true }),
        L('dad', 140, 800, { pose: 'sit', shirt: '#2fb6ff', arms: ['up', 'down'] })];
      ps.slot = { x: 380, y: 880 }; people(ps); E(600, 720, 34, 12, '#fff'); T('🍿', 600, 718, 26, '#000'); T('GOOOAL?!', 300, 420, 34, '#ffd23f'); },
    // 18 Christmas
    () => { wall('#1f4a3a', 640, '#7a4a2a'); Poly([[560, 600], [700, 600], [630, 140]], '#1f8f4a'); for (let i = 0; i < 10; i++) C(580 + (i * 37) % 110, 220 + i * 38, 8, ['#ffd23f', '#ff3fa4', '#2fb6ff'][i % 3]); T('★', 630, 160, 44, '#ffd23f'); R(615, 600, 30, 40, '#5a3a28');
      [[470, 760, '#d62828'], [560, 780, '#2fb6ff'], [650, 770, '#ffd23f']].forEach(([x, y, c]) => { R(x - 36, y - 60, 72, 60, c, 6); R(x - 5, y - 60, 10, 60, '#fff'); });
      const ps = [L('sekuru', 220, 790, { shirt: '#d62828', hat: 'santa' }), L('gogo', 360, 790, { shirt: '#1f8f4a', skirt: '#d62828' }), L('mum', 100, 780, { shirt: '#ffd23f', skirt: '#2c2c48' }), L('tod', 300, 870, { shirt: '#fff', pose: 'sit', keep: true })];
      ps.slot = { x: 480, y: 880 }; people(ps); R(320, 780, 100, 80, '#c9a06a', 4); R(320, 780, 100, 12, '#a07a4a'); T('📦❤️', 370, 760, 22, '#000'); T('🎁? nah.', 140, 560, 22, '#fff'); },
    // 19 Reunion
    () => { sky('#a8dcff', '#eaf7ff', 440); grass(440); R(160, 160, 400, 300, '#f0d7b0'); Poly([[140, 170], [580, 170], [360, 70]], '#a33b2e'); R(330, 330, 60, 130, '#7a4a2a');
      const ps = [L('gogo', 300, 690, { shirt: '#6a2a8a', skirt: '#6a2a8a' }), L('sekuru', 420, 690, { shirt: '#1f3a6e', tie: '#d4a017' }), L('auntie', 180, 680, { shirt: '#ff3fa4', skirt: '#ff3fa4' }), L('man40', 540, 680, { shirt: '#3ccf7a' }),
        L('mum', 80, 690, { shirt: '#ffd23f', skirt: '#2c2c48' }), L('dad', 640, 700, { shirt: '#2fb6ff' }), L('teen', 120, 790, { shirt: '#ff8a3d' }), L('hus', 600, 790, { shirt: '#8a5cff' }),
        L('kid', 240, 870, { shirt: '#ffd23f', pose: 'kneel' }), L('kidm', 360, 870, { shirt: '#2fb6ff', pose: 'kneel' }), L('todf', 470, 880, { shirt: '#ff3fa4', pose: 'kneel' }), L('uncle', 730, 760, { shirt: '#c98a2a', arms: ['out', 'up'], flip: true, keep: true })];
      ps.slot = { x: 580, y: 880 }; people(ps); T('WAIT FOR ME!', 610, 540, 22, '#d62828'); T('3… 2… 📸', 360, 50, 24, '#2b1356'); },
    // 20 Family nap
    () => { wall('#f5e0c0', 640, '#a07a5a'); frame(300, 100, 140, 100, '#7fbf6a'); sofa(60, 820, 360, '#8a5cff'); chair(560, 820, '#c0392b');
      const ps = [L('sekuru', 560, 820, { pose: 'sit', shirt: '#c98a2a', tilt: .45, zzz: true, flip: true }), L('gogo', 160, 800, { pose: 'sit', shirt: '#6a2a8a', skirt: '#6a2a8a', tilt: -.4, zzz: true }), L('dad', 320, 800, { pose: 'sit', shirt: '#2fb6ff', tilt: .35, zzz: true }),
        L('teenf', 140, 900, { pose: 'sit', shirt: '#3ccf7a', tilt: .5, zzz: true }), L('tod', 380, 890, { shirt: '#ffd23f', arms: ['hold', 'up'], keep: true })];
      ps.slot = { x: 660, y: 890 }; people(ps); E(ps[4].hands[0][0] + 10, ps[4].hands[0][1] + 10, 26, 16, '#d62828'); Line(ps[4].hands[1][0], ps[4].hands[1][1], ps[4].hands[1][0] + 20, ps[4].hands[1][1] - 30, 5, '#f6d98b'); T('🥁 BOOM!', 470, 620, 26, '#d62828'); }
  ];

  return function drawPortrait(i, featFace, faces, width = 720) {
    const c = document.createElement('canvas'); c.width = 720; c.height = 1020; g = c.getContext('2d'); F = faces; featured = featFace || 'm7';
    g.save(); g.beginPath(); g.rect(0, 0, 720, 900); g.clip();
    try { SCENES[i](); } catch (e) { console.error(e); }
    g.restore();
    // caption band
    R(0, 900, 720, 120, '#1c0b38'); R(0, 900, 720, 6, '#ffd23f');
    T(`${String(i + 1).padStart(2, '0')} · ${PORTRAITS[i].title}`, 360, 950, 34, '#ffd23f');
    T("Grow Up! · A ladn's Original", 360, 994, 20, '#d9c9ff', 500);
    if (width === 720) return c.toDataURL('image/jpeg', .9);
    const s = document.createElement('canvas'); s.width = width; s.height = Math.round(width * 1020 / 720);
    const sg = s.getContext('2d'); sg.drawImage(c, 0, 0, s.width, s.height); return s.toDataURL('image/jpeg', .8);
  };
})();
