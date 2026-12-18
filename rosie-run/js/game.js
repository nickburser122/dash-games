'use strict';
const W = 480, H = 270, cv = document.getElementById('g');
cv.width = W;
cv.height = H;
let c = cv.getContext('2d');
c.imageSmoothingEnabled = false;
const R = Math.random, S = Math.sin, C = Math.cos, PI = Math.PI, abs = Math.abs, rd = Math.round, min = Math.min, max = Math.max, hyp = Math.hypot;
const rnd = (a, b) => a + R() * (b - a), cl = (v, a, b) => v < a ? a : v > b ? b : v;
const hash = n => { n = S(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const nz = x => { const i = Math.floor(x), f = x - i; return hash(i) + (hash(i + 1) - hash(i)) * f * f * (3 - 2 * f); };
let OL = null, GL = [];
const O4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const B = (x, y, w, h, col) => { c.fillStyle = OL || col; c.fillRect(rd(x), rd(y), Math.ceil(w), Math.ceil(h)); };
const seg = (x0, y0, x1, y1, t, col) => { c.fillStyle = OL || col; const n = Math.ceil(max(abs(x1 - x0), abs(y1 - y0))) || 1, o = t / 2; for (let i = 0; i <= n; i++) c.fillRect(rd(x0 + (x1 - x0) * i / n - o), rd(y0 + (y1 - y0) * i / n - o), t, t); };
const disc = (x, y, r, col) => { c.fillStyle = OL || col; x = rd(x); y = rd(y); r = Math.floor(r); for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(r * r - j * j) + .5); c.fillRect(x - w, y + j, w * 2 + 1, 1); } };
const outlined = fn => { OL = '#1a0f24'; for (const o of O4) { c.save(); c.translate(o[0], o[1]); fn(); c.restore(); } OL = null; fn(); };
const GLY = { '0': '01110 10001 10011 10101 11001 10001 01110', '1': '00100 01100 00100 00100 00100 00100 01110', '2': '01110 10001 00001 00010 00100 01000 11111', '3': '11110 00001 00001 01110 00001 00001 11110', '4': '00010 00110 01010 10010 11111 00010 00010', '5': '11111 10000 11110 00001 00001 10001 01110', '6': '00110 01000 10000 11110 10001 10001 01110', '7': '11111 00001 00010 00100 01000 01000 01000', '8': '01110 10001 10001 01110 10001 10001 01110', '9': '01110 10001 10001 01111 00001 00010 01100', B: '11110 10001 10001 11110 10001 10001 11110', E: '11111 10000 10000 11110 10000 10000 11111', S: '01111 10000 10000 01110 00001 00001 11110', T: '11111 00100 00100 00100 00100 00100 00100', C: '01110 10001 10000 10000 10000 10001 01110', O: '01110 10001 10001 10001 10001 10001 01110', R: '11110 10001 10001 11110 10100 10010 10001', m: '11010 10101 10101 10101 10101', x: '10001 01010 00100 01010 10001', '!': '00100 00100 00100 00100 00100 00000 00100', A: '01110 10001 10001 11111 10001 10001 10001', D: '11110 10001 10001 10001 10001 10001 11110', F: '11111 10000 10000 11110 10000 10000 10000', G: '01110 10001 10000 10111 10001 10001 01111', H: '10001 10001 10001 11111 10001 10001 10001', I: '01110 00100 00100 00100 00100 00100 01110', J: '00111 00010 00010 00010 00010 10010 01100', K: '10001 10010 10100 11000 10100 10010 10001', L: '10000 10000 10000 10000 10000 10000 11111', M: '10001 11011 10101 10101 10001 10001 10001', N: '10001 11001 10101 10011 10001 10001 10001', P: '11110 10001 10001 11110 10000 10000 10000', Q: '01110 10001 10001 10001 10101 10010 01101', U: '10001 10001 10001 10001 10001 10001 01110', V: '10001 10001 10001 10001 10001 01010 00100', W: '10001 10001 10001 10101 10101 11011 10001', X: '10001 10001 01010 00100 01010 10001 10001', Y: '10001 10001 01010 00100 00100 00100 00100', Z: '11111 00001 00010 00100 01000 10000 11111', '▲': '00000 00100 01110 01110 11111 11111 00000', '▼': '00000 11111 11111 01110 01110 00100 00000', '.': '00000 00000 00000 00000 00000 01100 01100', ',': '00000 00000 00000 00000 01100 00100 01000', ':': '00000 01100 01100 00000 01100 01100 00000', '-': '00000 00000 00000 11111 00000 00000 00000', '?': '01110 10001 00001 00010 00100 00000 00100', '\'': '00100 00100 01000 00000 00000 00000 00000', '+': '00000 00100 00100 11111 00100 00100 00000' }, GM = new Map();
const glyph = (ch, col, k) => {
  const key = ch + col + k; let v = GM.get(key);
  if (!v) {
    const rows = GLY[ch].split(' '); v = document.createElement('canvas'); v.width = 5 * k + 2; v.height = rows.length * k + 2; v.h = rows.length; const g = v.getContext('2d');
    const paint = (ox, oy, f) => { g.fillStyle = f; rows.forEach((r, ry) => { for (let rx = 0; rx < 5; rx++) if (r[rx] == '1') g.fillRect(1 + ox + rx * k, 1 + oy + ry * k, k, k); }); };
    for (const o of O4) paint(o[0], o[1], '#1a0f24'); paint(0, 0, col); GM.set(key, v);
  }
  return v;
};
const num = (s, x, y, sz, col, al) => { const k = sz >= 16 ? 2 : 1, a = 6 * k, n = s.length * a - k, x0 = al == 'right' ? x - n : al == 'center' ? x - n / 2 : x; for (let i = 0; i < s.length; i++) if (GLY[s[i]]) { const v = glyph(s[i], col, k); c.drawImage(v, rd(x0 + i * a) - 1, rd(y) - v.h * k - 1); } };
const GT = new Map();
const tglyph = (ch, col, k) => {
  const key = ch + col + k; let v = GT.get(key);
  if (!v) {
    const rows = GLY[ch].split(' '), e = k > 2 ? 2 : 1, pd = 2 * e + 1, gh = rows.length * k, w = 5 * k + pd * 2, h = gh + pd * 2;
    v = document.createElement('canvas'); v.width = w; v.height = h; v.h = rows.length; v.pd = pd;
    const g = v.getContext('2d'), u = document.createElement('canvas'), q = u.getContext('2d');
    u.width = w; u.height = h;
    const paint = (t, f) => { t.fillStyle = f; rows.forEach((r, ry) => { for (let rx = 0; rx < 5; rx++) if (r[rx] == '1') t.fillRect(pd + rx * k, pd + ry * k, k, k); }); };
    paint(g, col); paint(q, '#1a0f24');
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, 0, w, pd + (gh * .4 | 0)); g.fillStyle = 'rgba(70,0,50,.34)'; g.fillRect(0, pd + (gh * .72 | 0), w, h);
    g.globalCompositeOperation = 'destination-over';
    for (const o of O4) g.drawImage(u, o[0] * e, o[1] * e);
    for (let i = -e; i <= e; i += e) { g.drawImage(u, i, e); g.drawImage(u, i, e * 2); }
    GT.set(key, v);
  }
  return v;
};
const txt = (s, x, y, sz, col, al) => {
  const k = sz <= 12 ? 1 : sz <= 20 ? 2 : sz <= 30 ? 3 : sz <= 36 ? 4 : 5, a = 6 * k, n = s.length * a - k, x0 = al == 'right' ? x - n : al == 'center' ? x - n / 2 : x;
  for (let i = 0; i < s.length; i++) { const ch = s[i].toUpperCase(); if (!GLY[ch]) continue; const v = tglyph(ch, col, k); c.drawImage(v, rd(x0 + i * a) - v.pd, rd(y) - v.h * k - v.pd); }
};
const SC = [0, 1, 2].map(() => { const v = document.createElement('canvas'); v.width = 160; v.height = 112; const g = v.getContext('2d'); g.imageSmoothingEnabled = false; return g; });
let LD = 1, LG = null;
const lit = (x, y, fn, rot, sq, wh, big) => {
  const m = c, a = SC[0], b = SC[1], d = SC[2], X = big ? 0 : 36, Y = big ? 0 : 16, w = 160 - X * 2, h = big ? 112 : 84, tr = rot || sq, s = tr ? d : a, cp = (g, o, dx, dy) => g.drawImage(o.canvas, X, Y, w, h, X + dx, Y + dy, w, h);
  s.setTransform(1, 0, 0, 1, 80, 64); s.globalCompositeOperation = 'source-over'; s.clearRect(X - 80, Y - 64, w, h);
  c = s; fn(); c = m;
  if (tr) { a.setTransform(1, 0, 0, 1, 80, 80); a.globalCompositeOperation = 'source-over'; a.clearRect(X - 80, Y - 80, w, h); a.scale(1 + (sq || 0), 1 - (sq || 0)); a.translate(0, -16); a.rotate(rot || 0); a.drawImage(d.canvas, X, Y, w, h, X - 80, Y - 64, w, h); }
  a.setTransform(1, 0, 0, 1, 0, 0);
  
  
  a.globalCompositeOperation = 'source-atop'; a.fillStyle = LG; a.fillRect(X, Y, w, h);
  
  if (wh) { a.fillStyle = 'rgba(255,255,255,' + wh + ')'; a.fillRect(X, Y, w, h); }
  b.globalCompositeOperation = 'source-over'; b.clearRect(X, Y, w, h); cp(b, a, 0, 0); b.globalCompositeOperation = 'source-in'; b.fillStyle = '#1a0f24'; b.fillRect(X, Y, w, h);
  a.globalCompositeOperation = 'destination-over'; for (const o of O4) cp(a, b, o[0], o[1]);
  m.drawImage(a.canvas, X, Y, w, h, rd(x) - 80 + X, rd(y) - 64 + Y, w, h);
};
const litA = (x, y, fn, big) => { x = rd(x); y = rd(y); lit(x, y, () => { c.translate(-x, -y); fn(); }, 0, 0, 0, big); };
const shd = (x, y, w) => { const o = -LD * 2; c.fillStyle = 'rgba(14,4,30,.42)'; c.fillRect(x - w, y, w * 2, 1); c.fillRect(x - w + 1 + o, y + 1, w * 2 - 2, 1); c.fillRect(x - w + 3 + o * 2, y + 2, w * 2 - 6, 1); };
const glow = (x, y, r, rgb, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + rgb + ',' + a * .6 + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over'; };
const heart = (x, y, col) => { disc(x - 3, y, 3, col); disc(x + 3, y, 3, col); for (let j = 0; j < 7; j++) B(x - 6 + j, y + 1 + j, 13 - j * 2, 1, col); B(x - 5, y - 2, 2, 2, '#fff'); };
const gem = (x, y, col, hi) => { for (let j = -5; j <= 5; j++) { const hw = 5 - abs(j); B(x - hw, y + j, hw * 2 || 1, 1, j < -1 ? hi : col); } for(let j=0;j<5;j++){B(x-5+j,y+j,5-j,1,col=='#2ed8f0'?'#2172d9':'#bd2369');B(x,y+j,5-j,1,j<2?hi:col)} B(x - 2, y - 2, 2, 2, '#fff'); B(x,y-4,1,3,'#fff'); };
let AC = null, mute = false, NB = null;
const snd = (f, d, type, v, f2) => { if (!AC || mute) return; const o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime; o.type = type || 'square'; o.frequency.setValueAtTime(f, n); if (f2) o.frequency.exponentialRampToValueAtTime(f2, n + d); g.gain.setValueAtTime(v || .05, n); g.gain.exponentialRampToValueAtTime(.001, n + d); o.connect(g); g.connect(AC.destination); o.start(n); o.stop(n + d); };
const boom = (d, v) => { if (!AC || mute) return; if (!NB) { NB = AC.createBuffer(1, 22050, 22050); const a = NB.getChannelData(0); for (let i = 0; i < 22050; i++) a[i] = R() * 2 - 1; } const s = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter(), n = AC.currentTime; s.buffer = NB; f.type = 'lowpass'; f.frequency.setValueAtTime(2200, n); f.frequency.exponentialRampToValueAtTime(90, n + d); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d); s.connect(f); f.connect(g); g.connect(AC.destination); s.start(n); s.stop(n + d); };
const BASS = [110, 110, 220, 110, 131, 131, 262, 131, 147, 147, 294, 147, 98, 98, 196, 147];
const HP = { sk: '#ffd2a6', skd: '#d98e62', hr: '#ff3478', hrl: '#ffb0cb', hrd: '#981449', ve: '#15decc', vel: '#8ff2dc', ved: '#157a7c', sh: '#3b4a9a', shd: '#252c66', bt: '#8a4522', btd: '#4f2414', sc: '#ffd23c', scd: '#e08a1c', skl: '#ffe9c9', shl: '#6a7fd0', btl: '#c8803e' };
const trooper = (x, y, e) => {
  const v = e.v | 0, dd = e.dead, pn = e.pn || dd, a = e.an || 0, kn = v == 2 && !pn, run = v == 1 && !dd, by = y - (kn ? 7 : 11) - (pn ? abs(S(t * 20 + e.x)) * 2 : run ? abs(C(a)) * 1.5 : dd ? 0 : S(t * 3 + e.x) * .7), rc = e.fl > 0 ? 2 : 0, hy = by - 17, [U,UD,UL] = [['#8e3046','#421e39','#ff7359'],['#657036','#353d27','#bbbf53'],['#42425f','#23223a','#b68168'],['#92afce','#3d5275','#e9f9ff']][e.zone??th], SK = '#f2c492', SD = '#b87a52', BT = '#2a2420', GN = '#2c2c3a';
  const lg = (o, ph, bk) => { const f = run ? S(a + ph) * 7 : pn ? o + S(t * 20 + ph) * 3 : o, fx = x + f, fy = y - 3 - (run ? max(0, C(a + ph)) * 4 : 0), kx = (x + o * .4 + fx) / 2 - 2, ky = (by + fy) / 2; seg(x + o * .4, by, kx, ky, 5, bk ? UD : U); seg(kx, ky, fx, fy, 4, bk ? UD : U); B(fx - 3, fy - 3, 6, 6, BT); B(fx - 6, fy, 4, 3, BT); B(fx - 3, fy - 3, 6, 1, '#6a5a4c'); B(fx - 6, fy + 2, 9, 1, '#120c10'); };
  if (kn) { seg(x + 1, by, x + 5, y - 3, 4, UD); B(x + 3, y - 3, 8, 3, BT); seg(x - 1, by, x - 7, by, 4, U); seg(x - 7, by, x - 7, y - 3, 4, U); B(x - 11, y - 3, 7, 3, BT); }
  else { lg(4, PI, 1); lg(-3, 0, 0); }
  B(x + 3, by - 11, 6, 9, '#8a6a3c'); B(x + 3, by - 11, 6, 1, '#b89858'); B(x + 7, by - 10, 2, 8, '#5a4424'); B(x + 2, by - 14, 7, 3, '#6a7a8a');
  B(x - 5, by - 11, 10, 12, U); B(x - 5, by - 11, 2, 12, UL); B(x + 3, by - 11, 2, 12, UD); B(x - 5, by - 2, 10, 2, '#3a2a1a'); B(x - 2, by - 2, 2, 2, '#d8b040'); B(x - 3, by - 7, 3, 3, UD);
  B(x - 6, hy - 1, 10, 7, SK); B(x - 5, hy + 6, 8, 1, SK); B(x + 1, hy + 1, 3, 5, SD); B(x - 8, hy + 2, 2, 2, SK);
  for (let j = 0; j < 6; j++) { const w = j < 1 ? 7 : j < 2 ? 10 : j < 3 ? 12 : 13; B(x - 6 + (13 - w >> 1), hy - 7 + j, w, 1, j < 2 ? UL : U); }
  B(x + 4, hy - 5, 3, 4, UD); B(x - 8, hy - 1, 16, 1, UD);
  if (pn) { B(x - 6, hy, 4, 4, '#fff'); B(x - 6, hy + 1, 2, 2, '#1a0f24'); B(x - 7, hy + 4, 4, 3, '#6a1420'); B(x - 7, hy + 4, 4, 1, '#fff'); }
  else { B(x - 5, hy + 1, 2, 2, '#1a0f24'); B(x - 6, hy, 4, 1, UD); B(x - 6, hy + 5, 3, 1, SD); }
  B(x-7,hy-4,13,2,UD);B(x-6,hy-4,6,1,'#fff397');B(x-3,hy-7,5,1,'#e0fa94');B(x+3,hy-1,4,6,'#283047');B(x+4,hy,2,3,UL);B(x-5,by-3,3,2,'#e4ba63');B(x+3,by-9,4,5,UD);B(x+3,by-9,4,1,UL);
  if((e.zone??th)===0){B(x-7,hy-5,15,5,'#cc1d39');B(x-6,hy-6,11,2,'#ff5141');B(x+6,hy-3,6,3,'#ff3636');B(x+8,hy,3,4,'#d91f36');B(x-4,hy-4,3,3,'#f9d197')}
  if(!pn){B(x-7,hy,9,4,'#241931');B(x-6,hy+1,7,2,'#ef4134');B(x-6,hy+1,4,1,'#ffeb89');B(x-4,hy+4,7,3,UD);B(x-3,hy+5,4,1,UL)}
  if (pn) { const w = S(t * 25 + e.x) * 2; seg(x + 3, by - 9, x + 8, by - 19 - w, 3, UD); B(x + 7, by - 22 - w, 3, 3, SK); seg(x - 3, by - 9, x - 9, by - 18 + w, 3, U); B(x - 11, by - 21 + w, 3, 3, SK); for (let i = 0; i < 2; i++) B(x - 12 + i * 22, hy - 4 - (t * 30 + i * 5) % 8, 1, 2, '#bfefff'); }
  else if (v == 1) { seg(x + 3, by - 9, x + 6 + S(a) * 3, by - 3, 3, UD); seg(x - 3, by - 9, x - 9, by - 14, 3, U); B(x - 11, by - 16, 3, 3, SK); seg(x - 10, by - 16, x - 15, by - 30, 1, '#f0f0f8'); seg(x - 9, by - 16, x - 14, by - 30, 1, '#9a9ab0'); B(x - 12, by - 16, 5, 1, '#d8b040'); }
  else if (v == 2) { seg(x - 2, by - 9, x - 8 + rc, by - 10, 3, U); B(x - 16 + rc, by - 15, 26, 4, '#4f5f4a'); B(x - 16 + rc, by - 15, 26, 1, '#8a9a80'); B(x - 18 + rc, by - 16, 3, 6, '#2e3a2c'); B(x + 9 + rc, by - 16, 3, 6, '#2e3a2c'); B(x - 10 + rc, by - 11, 3, 3, SK); }
  else if (v == 3) { seg(x - 3, by - 9, x - 8 + rc, y - 14, 3, U); B(x - 10 + rc, y - 15, 3, 3, SK); }
  else { seg(x + 3, by - 9, x - 1 + rc, by - 6, 3, UD); B(x - 4 + rc, by - 9, 7, 3, '#6a4424'); B(x - 19 + rc, by - 10, 16, 3, GN); B(x - 18 + rc, by - 10, 13, 1, '#7a7a90'); B(x - 20 + rc, by - 11, 2, 2, '#9a9aa8'); seg(x - 3, by - 9, x - 8 + rc, by - 7, 3, U); B(x - 10 + rc, by - 8, 3, 3, SK); }
  if (v == 3 && !dd) { B(x - 28 + rc, y - 15, 18, 2, GN); B(x - 12 + rc, y - 17, 5, 5, '#3a3a48'); for (let i = 0; i < 5; i++) { const bx = x - 24 + (i % 3) * 8 + (i > 2 ? 4 : 0), b2 = y - (i > 2 ? 10 : 5); B(bx, b2, 8, 5, '#b8a070'); B(bx, b2, 8, 1, '#e0cc98'); B(bx, b2 + 4, 8, 1, '#7a6844'); B(bx + 7, b2 + 1, 1, 3, '#7a6844'); } }
};
const tank = (x, y, wa, rc) => {
  B(x - 31, y - 11, 62, 11, '#1c1a22'); B(x - 34, y - 9, 68, 7, '#1c1a22');
  for (let i = 0; i < 6; i++) { disc(x - 25 + i * 10, y - 5, 4, '#4a4a56'); disc(x - 25 + i * 10, y - 5, 1, '#b8b8c4'); }
  for (let i = 0; i < 11; i++) { const u = (i * 6 + wa) % 66; B(x - 33 + u, y - 1, 3, 1, '#6a6a78'); B(x + 30 - u, y - 11, 3, 1, '#6a6a78'); }
  B(x - 30, y - 23, 58, 12, '#5c6e3a'); B(x - 30, y - 23, 58, 2, '#8fa25c'); B(x - 30, y - 14, 60, 3, '#39482a'); for (let j = 0; j < 8; j++) B(x + 28 + j, y - 23 + j, 1, 12 - j, '#4a5a30');
  for (let i = 0; i < 6; i++) B(x - 26 + i * 10, y - 19, 2, 2, '#39482a');
  B(x - 36, y - 21, 7, 3, '#2a2420'); B(x - 24, y - 20, 9, 5, '#39482a');
  B(x - 16, y - 35, 28, 13, '#5c6e3a'); B(x - 16, y - 35, 28, 2, '#8fa25c'); B(x - 16, y - 35, 3, 13, '#39482a'); B(x - 16, y - 24, 28, 2, '#39482a');
  B(x + 10 - rc, y - 32, 30, 5, '#4a5a30'); B(x + 10 - rc, y - 32, 30, 1, '#8fa25c'); B(x + 37 - rc, y - 33, 6, 7, '#2e3a22');
  B(x + 1, y - 31, 7, 5, '#c02c38'); B(x + 3, y - 30, 3, 3, '#ffd23c');
  B(x - 11, y - 38, 12, 3, '#39482a'); B(x - 8, y - 44, 8, 6, '#f2c492'); B(x - 9, y - 48, 10, 4, '#5c6e3a'); B(x - 8, y - 49, 8, 1, '#8fa25c'); B(x - 10, y - 44, 13, 1, '#39482a'); B(x - 2, y - 42, 2, 2, '#1a0f24'); B(x - 3, y - 40, 3, 1, '#6a1420');
};
const plane = (x, y) => {
  B(x - 5, y - 11, 8, 13, '#56664a'); B(x - 9, y - 1, 15, 3, '#2a3228'); B(x, y, 62, 7, '#56664a'); B(x, y, 62, 2, '#6a7a60'); B(x + 62, y + 1, 6, 5, '#56664a'); B(x + 50, y - 3, 10, 4, '#8fd8f0'); B(x + 51, y - 3, 3, 1, '#fff');
  B(x + 16, y + 4, 32, 5, '#2a3228'); B(x + 24, y + 8, 9, 5, '#1c1a22'); B(x + 34, y + 10 - 7 * abs(S(t * 50)), 1, 14 * abs(S(t * 50)) + 1, '#d8d8e0'); B(x + 7, y + 1, 7, 5, '#f0f0e0'); B(x + 9, y + 2, 3, 3, '#c02c38'); B(x, y + 5, 60, 2, '#2a3228'); B(x - 4, y - 8, 5, 3, '#ffd23c'); B(x + 24, y + 8, 9, 1, '#5a5a66'); B(x + 26, y + 13, 5, 4, '#2a2a34'); for (let i = 0; i < 5; i++) B(x + 16 + i * 7, y + 3, 2, 1, '#1c1a22');
};
const sbag = (x, y) => { for (let j = 0; j < 5; j++) { const bx = x + (j % 3) * 9 + (j > 2 ? 4 : 0), b2 = y - (j > 2 ? 10 : 5); B(bx, b2, 9, 5, '#a89468'); B(bx, b2, 9, 1, '#d4c090'); B(bx, b2 + 4, 9, 1, '#6e5c3c'); } };
let K = HP;
const leg = (hx, hy, a, bd, bk) => {
  const kx = hx + S(a) * 6, ky = hy + C(a) * 6, b = a - bd, fx = kx + S(b) * 6, fy = ky + C(b) * 6, cx = (kx + fx) / 2, cy = (ky + fy) / 2, tx = C(b), ty = -S(b);
  seg(hx, hy, kx, ky, 5, bk ? K.shd : K.sh); if (!bk) seg(hx + 1, hy, kx + 1, ky - 1, 1, K.shl);
  seg(kx, ky, cx, cy, 4, bk ? K.skd : K.sk);
  seg(cx, cy, fx, fy, 5, bk ? K.btd : K.bt); seg(fx, fy, fx + tx * 4, fy + ty * 4, 4, bk ? K.btd : K.bt); seg(fx - tx + S(b) * 2, fy - ty + C(b) * 2, fx + tx * 5 + S(b) * 2, fy + ty * 5 + C(b) * 2, 1, '#2a1420');
  B(cx - 2, cy - 2, 4, 1, bk ? K.bt : K.btl); if (!bk) B(fx + tx * 3 - 1, fy + ty * 3 - 2, 2, 1, K.btl);
};
const arm = (sx, sy, a, bd, bk, gun) => {
  const ex = sx + S(a) * 5, ey = sy + C(a) * 5, b = a + bd, ux = S(b), uy = C(b), hx = ex + ux * 5, hy = ey + uy * 5;
  seg(sx, sy, ex, ey, 4, bk ? K.skd : K.sk); seg(ex, ey, hx, hy, 4, bk ? K.skd : K.sk);
  seg(sx, sy, (sx + ex) / 2, (sy + ey) / 2, 5, bk ? K.ved : K.ve); if (!bk) B(sx - 1, sy - 2, 3, 1, K.vel);
  if (gun) { const tx = hx + ux * 9, ty = hy + uy * 9; seg(hx, hy, tx, ty, 4, '#34344a'); seg(hx + ux * 2, hy + uy * 2 - 1, tx, ty - 1, 1, '#a8a8c4'); B(tx - 1, ty - 2, 3, 4, '#1c1c2a'); B(hx - 1, hy + 1, 3, 3, '#5a3418'); }
  B(hx - 3, hy - 3, 5, 5, bk ? K.btd : K.bt); if (!bk) { B(hx - 3, hy - 3, 4, 1, K.btl); B(hx - 3, hy + 1, 5, 1, K.btd); }
};
function rig(x, y, P) {
  y -= P.bob;
  const hx = x, hy = y - 14, ln = P.lean, nx = hx + ln * 10, ny = hy - (P.nh || 10), hdx = rd(nx + 1 + ln * 3), hdy = rd(ny - 6 + (P.hb || 0)), T = P.t, fl = P.fl, dr = P.dr, bx = rd(hx - 8 + ln * 6), by = rd(hy - 11), mx = (hx + nx) / 2, my = (hy + ny) / 2;
  arm(nx, ny + 3, P.a2, P.e2, 1);
  leg(hx - 1, hy, P.l2, P.b2, 1);
  if (!P.en) for (let i = 1; i < 9; i++) { const sx = nx - 2 - i * 2.4 * fl, sy = ny + 1 + S(T * 14 + i * .85) * (.5 + i * .34) + i * dr; B(sx, sy, 3, i < 6 ? 3 : 2, i % 3 ? K.sc : K.scd); B(sx, sy, 3, 1, i % 3 ? '#fff0a0' : K.sc); }
  B(bx, by, 5, 9, '#7a5a3a'); B(bx, by, 5, 1, '#c09a60'); B(bx, by + 1, 1, 8, '#a07a4a'); B(bx, by + 5, 5, 1, '#4a3420'); B(bx + 1, by + 6, 2, 2, '#d8b040'); B(bx - 1, by - 3, 7, 3, '#5c7a4a'); B(bx - 1, by - 3, 7, 1, '#8aa86a'); B(bx + 2, by - 3, 1, 3, '#3a2a1a');
  seg(hx, hy - 2, nx, ny + 3, 7, K.ve); seg(hx - 2, hy - 2, nx - 2, ny + 3, 2, K.ved); seg(hx + 2, hy - 3, nx + 2, ny + 3, 1, K.vel); seg(nx - 1, ny + 3, hx + 2, hy - 3, 1, '#5a3418'); B(mx + 1, my, 2, 2, K.ved); B(mx + 1, my, 2, 1, K.vel);
  B(hx - 3, hy - 1, 7, 2, '#5a3418'); B(hx - 3, hy - 1, 7, 1, '#8a5a30'); B(hx + 1, hy - 1, 2, 2, K.sc); B(hx - 4, hy, 3, 4, '#8a6a3c'); B(hx - 4, hy, 3, 1, '#c09a60');
  B(nx - 3, ny, 7, 3, K.sc); B(nx - 3, ny + 2, 7, 1, K.scd); B(nx - 2, ny, 4, 1, '#fff0a0');
  leg(hx + 1, hy, P.l1, P.b1, 0);
  if (!P.en) for (let i = 0; i < 8; i++) { const r = i < 3 ? 3 : i < 6 ? 2 : 1, qx = hdx - 6 - i * 2.3 * fl, qy = hdy - 1 + S(T * 12 + i * .8) * (.4 + i * .36) + i * i * .26 * (1 - fl) + i * dr; disc(qx, qy, r, i % 3 == 2 ? K.hrd : K.hr); if (i < 5) B(qx - 1, qy - r, 2, 1, K.hrl); }
  disc(hdx, hdy, 6, K.hr); B(hdx - 4, hdy - 5, 5, 1, K.hrl); B(hdx - 5, hdy - 4, 2, 2, K.hrl); B(hdx - 5, hdy + 2, 3, 3, K.hrd); B(hdx - 4, hdy + 4, 4, 2, K.hrd); B(hdx - 3, hdy - 6, 6, 1, K.hrl); B(hdx - 1, hdy - 5, 3, 1, '#ffd6e6');
  disc(hdx + 2, hdy + 2, 4, K.sk); B(hdx - 1, hdy + 5, 5, 1, K.skd); B(hdx - 2, hdy + 1, 1, 3, K.skd); B(hdx + 4, hdy - 1, 2, 1, K.skl); B(hdx + 7, hdy + 2, 1, 1, K.sk);
  B(hdx - 5, hdy - 3, 11, 2, K.sc); B(hdx - 5, hdy - 2, 11, 1, K.scd); B(hdx - 7, hdy - 3, 2, 3, K.scd); B(hdx, hdy - 1, 2, 2, K.hr); B(hdx - 1, hdy - 1, 1, 4, K.hr);
  if (P.en) B(hdx - 7, hdy - 1, 14, 2, K.hrd);
  if (T * .6 % 1 < .04) B(hdx + 3, hdy + 1, 3, 1, '#2a1838'); else { B(hdx + 3, hdy, 2, 3, '#2a1838'); B(hdx + 3, hdy, 1, 1, '#fff'); B(hdx + 5, hdy + 1, 1, 2, '#fff'); }
  B(hdx + 2, hdy + 3, 2, 1, '#ff8a8a'); if (P.mo) { B(hdx + 4, hdy + 4, 2, 2, '#7a1428'); B(hdx + 4, hdy + 4, 2, 1, '#fff'); } else B(hdx + 4, hdy + 4, 2, 1, '#b0403a');
  if(!P.en){
    const X=hdx,Y=hdy-1;
    for(let i=0;i<19;i++){
      const xx=X-5-i*fl,yy=Y-2+S(T*12+i*.35)*(1+i*.14)+i*dr*.45+i*i*.05*(1-fl),w=rd(2+S(i*.24)*2);
      B(xx,yy-w,2,w*2+1,K.hrd);B(xx,yy-w,2,w+1,K.hr);B(xx,yy-w,2,1,K.hrl);
    }
    disc(X,Y,8,K.hrd);disc(X,Y-2,7,K.hr);B(X-4,Y-8,8,1,K.hrl);B(X-5,Y-7,4,2,K.hrl);B(X-4,Y-7,2,1,'#fff');
    disc(X+3,Y+2,5,K.skd);disc(X+4,Y+2,4,K.sk);B(X+2,Y+6,5,1,K.sk);B(X-1,Y,2,5,K.hr);B(X,Y-1,4,2,K.hr);B(X-3,Y+3,2,2,K.sk);B(X-3,Y+5,2,2,K.sc);
    for(let i=-8;i<=7;i++){let yy=Y-5+rd((i-3)*(i-3)*.032);B(X+i,yy,1,3,K.scd);B(X+i,yy,1,2,K.sc);if(i<2)B(X+i,yy,1,1,'#fff3a4')}
    B(X+3,Y+1,3,3,'#291230');B(X+2,Y+4,2,1,'#ff7383');B(X+5,Y+5,2,1,'#882039');if(T%2.8>.1){B(X+3,Y+1,1,1,'#fff');B(X+5,Y+3,1,1,'#aa546b')}else B(X+3,Y+1,3,2,K.sk);
    B(hx-1,hy-1,3,2,K.sc);B(hx,hy-1,1,1,'#fff');
  }
  arm(nx + (P.kx || 0), ny + 3, P.a1, P.e1, 0, P.gun);
}
const car = (x, y, wa, col, cd, ch) => {
  B(x - 22, y - 18, 42, 10, col); B(x - 22, y - 18, 42, 2, ch); B(x - 22, y - 10, 44, 3, cd); B(x + 8, y - 20, 13, 3, ch); B(x + 20, y - 15, 4, 5, '#c8c8d0'); B(x + 20, y - 17, 2, 3, '#fff6c0');
  seg(x + 7, y - 19, x + 3, y - 28, 1, '#bfefff'); seg(x - 14, y - 18, x - 14, y - 30, 2, cd); seg(x - 14, y - 30, x + 2, y - 29, 2, cd); disc(x - 24, y - 15, 4, '#2a2030');
  B(x-22,y-15,42,2,'#f67b20');B(x-5,y-17,10,10,'#693327');B(x-4,y-16,8,8,'#fd8b2c');B(x-3,y-15,5,1,'#ffe68c');B(x-2,y-12,2,3,'#382537');B(x-22,y-11,5,2,'#ff3548');for(let j=0;j<4;j++)B(x+9+j*3,y-15,1,4,'#613126');
  for (const o of [-13, 13]) { disc(x + o, y - 5, 6, '#1c1420'); disc(x + o, y - 5, 2, '#b8b8c4'); B(x + o + C(wa) * 4 - 1, y - 5 + S(wa) * 4 - 1, 2, 2, '#6a6a78'); }
};
const heliD = (x, y) => {
  B(x + 14, y - 3, 46, 5, '#4a5a3a'); B(x + 14, y - 3, 46, 1, '#7a8a5a'); B(x + 56, y - 15, 5, 15, '#4a5a3a'); seg(x + 58 - C(t * 40) * 7, y - 13 - S(t * 40) * 7, x + 58 + C(t * 40) * 7, y - 13 + S(t * 40) * 7, 1, '#d8d8e0');
  disc(x, y + 2, 13, '#5a6a44'); B(x - 2, y - 11, 24, 24, '#5a6a44'); disc(x + 20, y + 2, 10, '#5a6a44'); B(x - 6, y - 11, 28, 2, '#8a9a64'); B(x - 8, y + 10, 34, 4, '#34401f');
  disc(x - 5, y, 8, '#8fe8ff'); B(x - 10, y - 5, 6, 2, '#fff'); B(x - 12, y + 3, 14, 4, '#3aa0c8'); B(x + 10, y - 2, 8, 6, '#d8323c');
  B(x - 14, y + 19, 42, 2, '#22202a'); B(x - 6, y + 13, 2, 7, '#22202a'); B(x + 16, y + 13, 2, 7, '#22202a'); B(x - 24, y + 12, 14, 3, '#22202a');
  B(x-4,y+6,28,2,'#23233a');B(x+6,y-8,2,14,'#2d3438');B(x+10,y-6,11,9,'#25273a');B(x+11,y-5,9,7,'#bf2444');B(x+14,y-5,3,7,'#ffe764');B(x+11,y-3,9,3,'#ffe764');for(let j=0;j<4;j++)B(x+24+j*2,y-3,1,6,'#293341');B(x+56,y-14,4,2,t*4%2<1?'#ff5566':'#ffffff');
  B(x + 4, y - 17, 3, 6, '#22202a'); const rw = 44 * abs(C(t * 30)) + 10; B(x + 5 - rw, y - 19, rw * 2, 2, '#1c1420');
};
const TH = [
  { sky: [[0, '#33406e'], [.3, '#7a5f8f'], [.52, '#d98a84'], [.68, '#f6bd82'], [.8, '#ffe9b0']], sun: [330, 172, 24], far: ['#9c88a4', '#d9a89a'], mid: ['#6a5a7c', '#b98488'], near: ['#3a3350', '#8a6470'], fog: '255,196,160', b: '#b88a5e', bd: '#86583e', bl: '#dab583', top: '#9a6a3c', th: '#dcae6c', ol: '#3a2430', fg: '#231726', w: ['#fff4d0', '#ffd0a0'], wx: 30, wy: 6, cl: ['#eba596', '#ffd9b8', '#b9788c'] },
  { sky: [[0, '#1b5a9c'], [.35, '#2fcec4'], [.62, '#b5dba0'], [.82, '#f4f0b8'], [1, '#fff8d6']], sun: [120, 92, 18], far: ['#86b8a8', '#c0e0b8'], mid: ['#137668', '#74b071'], near: ['#1d4a3a', '#3f7d4f'], fog: '205,236,190', b: '#8a8468', bd: '#5a5a48', bl: '#b5b08a', top: '#48b725', th: '#e1ff54', ol: '#1f2a20', fg: '#0d2018', w: ['#e8f5a0', '#fff6c0'], wx: 10, wy: 12, cl: ['#e4f2e0', '#ffffff', '#9fcdbb'] },
  { sky: [[0, '#16132f'], [.3, '#502ba4'], [.55, '#bf3061'], [.75, '#fa5827'], [.9, '#ffab3d'], [1, '#ffd76a']], sun: [96, 48, 12], far: ['#5a2a48', '#9a4048'], mid: ['#3d2244', '#7a3446'], near: ['#130b1c', '#4a2030'], fog: '255,112,56', b: '#756a80', bd: '#463c58', bl: '#a69aa8', top: '#5a4a64', th: '#d9a070', ol: '#1d1226', fg: '#0d0714', w: ['#ffb040', '#ff6a2c'], wx: 25, wy: -45, cl: ['#5a2a48', '#a84a44', '#2f1a38'] }
];
TH.push({...TH[1],sky:[[0,'#181649'],[.29,'#383093'],[.58,'#ea619c'],[.83,'#ffba89'],[1,'#fffcca']],sun:[365,75,29],fog:'121,175,255',b:'#365482',bd:'#233058',bl:'#88b5cb',top:'#a8eeff',th:'#ffffff',ol:'#191734',fg:'#131437',w:['#ffffff','#9eeaff'],wx:26,wy:39});
TH.forEach((T, n) => {
  T.k = n; const v = T.cv = document.createElement('canvas'); v.width = W; v.height = H;
  const s = v.getContext('2d'), g = s.createLinearGradient(0, 0, 0, 220), sx = T.sun[0], sy = T.sun[1], sr = T.sun[2];
  T.sky.forEach(a => g.addColorStop(a[0], a[1])); s.fillStyle = g; s.fillRect(0, 0, W, H);
  { const im = s.getImageData(0, 0, W, H), d = im.data, o = d.slice(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = min(H - 1, (y + ((x + y) & 1) * 3 >> 3) << 3) * W * 4, i = (y * W + x) * 4; d[i] = o[q]; d[i + 1] = o[q + 1]; d[i + 2] = o[q + 2]; } s.putImageData(im, 0, 0); }
  if (n != 1) for (let i = 0; i < (n ? 60 : 25); i++) { s.fillStyle = 'rgba(255,255,255,' + (.3 + hash(i) * .6) + ')'; s.fillRect(hash(i + 50) * W | 0, hash(i + 90) * (n ? 90 : 40) | 0, 1, 1); }
  
  s.fillStyle = 'rgba(255,240,200,.1)'; for (let q = 3.4; q > 1; q -= .8) { s.beginPath(); s.arc(sx, sy, sr * q, 0, 7); s.fill(); }
  for (let j = -sr; j <= sr; j++) { const hw = Math.sqrt(sr * sr - j * j) | 0; s.fillStyle = j < 0 ? '#fffbe0' : n ? '#f4f0d8' : '#ffd878'; s.fillRect(sx - hw, sy + j, hw * 2, 1); }
  
  if (!n) { ['#f3bf95', '#cf9d96', '#9c849c', '#6d7399', '#4c5c8c', '#36497c'].forEach((q, j) => { s.fillStyle = q; s.fillRect(0, 172 + j * j * 2.4 | 0, W, H); }); for (let j = 0; j < 48; j++) { const w = 3 + hash(j) * (6 + j * .7) | 0; s.fillStyle = j % 3 ? '#ffe9b0' : '#fff8dc'; s.fillRect(sx - w / 2 + (hash(j + 9) - .5) * j * 1.4 | 0, 173 + j * 2, w, 1); } }
  const mk = (y0, a) => { const l = c.createLinearGradient(0, y0, 0, H); l.addColorStop(0, 'rgba(' + T.fog + ',0)'); l.addColorStop(1, 'rgba(' + T.fog + ',' + a + ')'); return l; };
  T.hz = mk(80, .5); T.ab = mk(205, .55);
  const lp = [[1, '255,226,180', '60,30,80'], [-1, '240,250,200', '10,45,50'], [1, '255,170,90', '30,10,60'],[1,'142,245,255','45,14,88']][n], lg = T.lg = SC[0].createLinearGradient(0, 36, 0, 84);
  T.ld = lp[0];
  lg.addColorStop(0, 'rgba(' + lp[1] + ',.24)'); lg.addColorStop(.35, 'rgba(' + lp[1] + ',0)'); lg.addColorStop(.55, 'rgba(' + lp[2] + ',0)'); lg.addColorStop(1, 'rgba(' + lp[2] + ',.36)');
  
  
  
  
});
const shadeG = c.createLinearGradient(0, 80, 0, H);
shadeG.addColorStop(0, 'rgba(16,6,28,0)');
shadeG.addColorStop(1, 'rgba(16,6,28,.72)');
const FB = document.createElement('canvas');
FB.width = W;
FB.height = H;
const FC = FB.getContext('2d');
const vig = document.createElement('canvas');
vig.width = W;
vig.height = H;
{ const s = vig.getContext('2d'), g = s.createRadialGradient(W / 2, H / 2, 110, W / 2, H / 2, 300); g.addColorStop(0, 'rgba(8,2,20,0)'); g.addColorStop(1, 'rgba(8,2,20,.3)'); s.fillStyle = g; s.fillRect(0, 0, W, H); }

const HW = 6, PH = 30, G = 950, spd = x => 190 + min(120, max(0, x) / 250);
let plats, gems, crates, zips, hooks, ens, eb, hb, parts, pops, lights, trigs, heli, chaser, gx, gy, gth, th = 0, pth = 0, tf = 0, pid, chunkN, setN, hints, p, cam, co, hp, over, qk, rockT, cn = 0, cs = '', bar = 0, t = 0, shake = 0, stop = 0, flash = 0, red = 0, score = 0, gc = 0, combo = 0, comboT = 0, started = false, paused = false, beat = 0, step = 0, dustT = 0, fire = false, down = false, touch = false, best = 0, strike = 0, bombT = 0, bombN = 0, slo = 0, sq = 0, booms = [], rt = 0, deadT = 0;
try { best = +localStorage.getItem('rosieBest') || 0; } catch (e) {}
const total = () => over ? deadT : score + (max(0, p.x) / 20 | 0);
const cine = s => { cn = 2.4; cs = s; snd(110, .5, 'sawtooth', .07, 55); };
const addP = (x, y, w, h, o) => { const q = Object.assign({ x, y, w, h: h || 400, id: pid++, th: gth }, o); plats.push(q); return q; };
const gemLine = (x0, y0, x1, y1, n) => { for (let i = 0; i < n; i++) { const k = i / (n - 1); gems.push({ x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k }); } };
const gemArc = (x0, x1, y, hg, n) => { for (let i = 0; i < n; i++) { const k = i / (n - 1); gems.push({ x: x0 + (x1 - x0) * k, y: y - S(k * PI) * hg }); } };
const puff = (x, y, n, col, sp, g, life, sz) => { for (let i = 0; i < n; i++) { const a = rnd(0, PI * 2), v = rnd(.3, 1) * sp; parts.push({ x, y, vx: C(a) * v, vy: S(a) * v, g: g || 0, l: life * rnd(.6, 1), m: life, col: Array.isArray(col) ? col[i % col.length] : col, s: sz || 2 }); } };
const bang = (x, y, big) => { puff(x, y, big ? 28 : 14, ['#fff', '#ffd23c', '#ff6a3c', '#3a2030'], big ? 240 : 140, 250, .7, big ? 4 : 3); puff(x, y - 6, big ? 7 : 3, ['#3a3038', '#5a4a52'], 40, -90, 1.2, big ? 7 : 5); booms.push({ x, y, r: big ? 26 : 13, t: 0 }); shake = max(shake, big ? 8 : 4); if (big == 1) flash = .12; boom(big ? .55 : .25, big ? .3 : .15); lights.push({ x, y, r: big ? 100 : 55, c: '255,170,80', l: .3, m: .3 }); };
const feat = (x, y, w) => {
  const lv = x / 3000, sc = spd(x) / 190, o = ['c', 'c'];
  if (lv > .35) o.push('s', 'g'); if (lv > 1) o.push('b', 'g'); if(gth>=2)o.push('d');else o.push('g');if(gth===3)o.push('d'); if (lv > 2.6) o.push('g','b','s');
  for (let fx = x + 70 * sc; fx < x + w - 45; fx += rnd(100, 150) * sc) {
    if (R() > .5 + min(.4, lv * .08)) { gemLine(fx - 20, y - 14, fx + 20, y - 14, 3); continue; }
    const k = o[R() * o.length | 0], h = hints[k] ? 0 : (hints[k] = 1);
    if (k == 'c') { crates.push({ x: fx, y, b: R() < .35 }); if (R() < .4) crates.push({ x: fx + 18, y, b: 0 }); }
    else if (k == 's') { ens.push({ k, x: fx, y, h }); gemArc(fx - 30, fx + 30, y - 24, 30, 3); }
    else if (k == 'g') { const v = [[1,0],[1,2,0],[0,2,3],[1,3,0]][gth][R()*(gth?3:2)|0]; ens.push({ k,zone:gth,x:fx,y,h,ft:rnd(.62,1.15),v,mn:x+16 }); }
    else if (k == 'b') { ens.push({ k, x: fx, y, h }); gemLine(fx - 24, y - 7, fx + 24, y - 7, 3); }
    else ens.push({ k, x: fx + 30, y: y - 27, by: y - 27, h, bot:gth===3?2:0, phase:0 });
    if (lv > 1 && R() < .06) ens.push({ k: 'h', x: fx + 50, y: y - 36 });
  }
};
const solid = (x, y, w, pl) => { addP(x, y, w); pl ? gemLine(x + 30, y - 14, x + w - 40, y - 14, 5) : feat(x, y, w); gx = x + w; gy = y; };
const unveh = () => { p.veh = 0; bang(p.x, p.y - 10, 1); if (chaser && chaser.k == 't') { bang(chaser.x, chaser.y - 10, 1); chaser = null; } };
const eject = () => { if (!p.veh) return; unveh(); p.st = 'air'; p.vy = -390; p.j = 1; p.spin = .01; p.inv = 1.5; slo = .6; score += 25; pops.push({ s: 'WOW!', x: p.x, y: p.y - 40, t: 0 }); };
let sequence=null;
const SEQ = ['escape','wall','zip','run','bridge','gap','escape','wall','hook','boulder','run','gap','escape','wall','zip','strike','gap','run','escape','wall','drop','jeep','bridge','run'], RND = ['run', 'run', 'gap', 'gap', 'wall', 'gapwall', 'drop', 'bridge', 'highway', 'zip', 'hook'], SET = ['strike', 'heli', 'jeep', 'quake', 'boulder'];
function chunk() {
  const n = chunkN++, sc = spd(gx) / 190, w = rnd(190, 280) * sc;
  if (n && n % 6 == 0) { const a = gth = (gth + 1) % TH.length; trigs.push({ x: gx - 400, f: () => { pth = th; th = a; tf = 1; } }); }
  let k = n < SEQ.length ? SEQ[n] : n%6===0?'escape':n%6===3?SET[setN++%5] : RND[R() * RND.length | 0];
  if ((k == 'wall' || k == 'gapwall' || k == 'highway' || k == 'boulder') && gy < 128) k = 'drop';
  if (k == 'hook' && gy < 125) k = 'drop';
  if ((k == 'zip' || k == 'hook') && gy > 150) k = 'wall';
  if (k == 'drop' && gy > 185) k = 'wall';
  if(k==='escape'){
    if(gy<159)solid(gx,175,265*sc,1);
    const id=gth, start=gx, y=gy, length=1030*sc, finish=start+length;
    trigs.push({x:start-245*sc,f:()=>{sequence={id,start,y,length,finish};cine(['BROADSIDE!','TEMPLE FALL!','INFERNO!','DERAILMENT!'][id]);boom(.45,.16)}});
    for(let i=0;i<4;i++){
      let a=start+i*260*sc,z=a+205*sc;
      for(let j=0;j<5;j++){let q=addP(a+j*41*sc,y,41*sc+.2,12,{cr:1,nt:1,deck:id});trigs.push({x:q.x+64*sc,f:()=>{q.ct=.05;if(j%2===0){bang(q.x+17,y+5,j===4?2:0);puff(q.x,y,10,['#783828','#fcb661','#ffe37a'],170,390,.8,4)}}})}
      if(i===(id===1?1:id===2?2:id===3?0:-1)){ens.push({k:'s',x:a+82*sc,y,h:1});gemArc(a+20*sc,a+145*sc,y-18,51,6)}
      else if(i!==(id===1?2:1)){let g={k:'g',zone:id,x:a+97*sc,y,ft:i===0?1.08:.85,v:i===2?1:0,mn:a+65*sc,h:i===0};ens.push(g);if(i===3)crates.push({x:g.x-28,y,b:1})}
      if(i===(id===1?2:1)){ens.push({k:'b',x:a+112*sc,y,h:1});gemLine(a+65*sc,y-7,a+147*sc,y-7,5)}
      if(i<3){gemArc(z-36*sc,z+88*sc,y-21,45,7);trigs.push({x:z-130*sc,f:()=>{pops.push({s:'JUMP!',x:z,y:y-78,t:0});snd(770,.08,'triangle',.04)}})}
      else gemLine(a+135*sc,y-18,z,y-18,4);
    }
    trigs.push({x:finish-116*sc,f:()=>{slo=.38;for(let j=0;j<4;j++)bang(cam+60+j*61,y-66-rnd(0,40),2);score+=100;pops.push({s:'+100',x:p.x,y:p.y-46,t:0})}});
    trigs.push({x:finish+185*sc,f:()=>{sequence=null}});solid(start+985*sc,y,300*sc,1);ens.push({k:'h',x:gx-150*sc,y:y-19});
  }
  else if (k == 'run') solid(gx, gy, w + 40);
  else if (k == 'gap') { const g = rnd(50, 85) * sc, ny = cl(gy + rnd(-25, 25), 90, 215); gemArc(gx - 10, gx + g + 10, gy - 22, 38, 5); solid(gx + g, ny, w); }
  else if (k == 'wall') { const ny = max(70, gy - rnd(55, 90)); gemLine(gx - 8, gy - 22, gx - 8, ny - 6, 4); solid(gx, ny, w); }
  else if (k == 'gapwall') { const g = rnd(40, 58) * sc, ny = max(70, gy - rnd(45, 70)); gemArc(gx - 10, gx + g - 8, gy - 22, 36, 4); solid(gx + g, ny, w); }
  else if (k == 'drop') { const ny = min(222, gy + rnd(40, 70)); gemArc(gx - 20, gx + 50, gy - 20, 20, 4); solid(gx, ny, w); }
  else if (k == 'bridge') { const m = 6; for (let i = 0; i < m; i++) addP(gx + 4 + i * 30, gy, 28, 8, { cr: 1 }); gemLine(gx + 18, gy - 16, gx + m * 30 - 10, gy - 16, 6); solid(gx + 6 + m * 30, gy, w); }
  else if (k == 'highway') { const x0 = gx; let y = gy; addP(x0, min(245, gy + 50), 450); for (let i = 0; i < 3; i++) { y -= 18; const sx = gx + 45; addP(sx, y, 90, 10, { pil: 1 }); gemArc(gx - 5, sx + 12, y - 6, 30, 3); gx = sx + 90; } solid(x0 + 450, y, w); }
  else if (k == 'zip') { const g = rnd(170, 230), ny = min(215, gy + rnd(60, 90)), z = { x0: gx - 24, y0: gy - 34, x1: gx + g + 24, y1: ny - 50 }; zips.push(z); for (let i = 1; i < 7; i++) { const u = i / 7; gems.push({ x: z.x0 + (z.x1 - z.x0) * u, y: z.y0 + (z.y1 - z.y0) * u + 18 }); } solid(gx + g, ny, w); }
  else if (k == 'hook') { hooks.push({ x: gx + 130, y: gy - 105 }); gemArc(gx + 40, gx + 220, gy - 16, -38, 6); solid(gx + 265, min(215, gy + rnd(-8, 25)), w); }
  else if (k == 'heli') { trigs.push({ x: gx, f: () => { heli = { x: W + 90, y: -40, hp: 8 + min(10, p.x / 2500 | 0), t: 0, ft: 2.5, n: 0, vy: 0 }; cine('CHOPPER!'); } }); solid(gx, gy, w + 60); }
  else if (k == 'jeep') {
    solid(gx, gy, 170, 1); ens.push({ k: 'j', x: gx - 80, y: gy });
    for (let i = 0; i < 5; i++) { const g = rnd(80, 110), ww = rnd(300, 380), y = min(222, gy + (i % 2 ? rnd(14, 30) : 0)); gemArc(gx, gx + g, gy - 36, 26, 4); addP(gx + g, y, ww); for (let j = 0; j < 3; j++) { const fx = gx + g + 60 + j * 100; R() < .5 ? crates.push({ x: fx, y, b: R() < .5 }) : ens.push({ k: 'g', x: fx, y, ft: 1, v: R() < .5 ? 1 : 0, mn: gx + g + 20 }); } gx += g + ww; gy = y; }
    trigs.push({ x: gx - 20, f: eject }); solid(gx + 100, gy, w, 1);
  }
  else if (k == 'strike') {
    solid(gx, gy, 220 * sc, 1); trigs.push({ x: gx - 150 * sc, f: () => { strike = 60; bombT = .6; cine('AIR RAID!'); } });
    for (let i = 0; i < 35; i++) { if (i % 9 == 8) { gx += 48 * sc; gy = cl(gy + rnd(0, 16), 100, 215); continue; } addP(gx, gy, 40, 400, { cr: 1, nt: 1 }); if (i % 2) gems.push({ x: gx + 20, y: gy - 16 }); gx += 40; }
    trigs.push({ x: gx + 40, f: () => { strike = 0; slo = .5; score += 25; pops.push({ s: 'PHEW!', x: p.x, y: p.y - 50, t: 0 }); } }); solid(gx, gy, w, 1);
  }
  else if (k == 'quake') {
    trigs.push({ x: gx - 160, f: () => { qk = 6.5; cine('EARTHQUAKE!'); } });
    for (let i = 0; i < 24; i++) { if (i % 6 == 5) { gx += 44 * sc; continue; } gy = cl(gy + (R() < .45 ? rnd(-9, 9) : 0), 100, 215); addP(gx, gy, 38, 400, { cr: 1, qk: 1 }); if (i % 2) gems.push({ x: gx + 19, y: gy - 16 }); gx += 38; }
    solid(gx, gy, w, 1);
  }
  else {
    solid(gx, gy, 230 * sc, 1); trigs.push({ x: gx - 150 * sc, f: () => { chaser = { k: 'b', x: cam - 50, y: p.y - 60, vy: 0, an: 0 }; cine('RUN!'); } });
    for (let i = 0; i < 6; i++) { const ww = 170 * sc; if (i % 2 == 0) { const ny = max(72, gy - rnd(32, 46)); gemLine(gx - 8, gy - 20, gx - 8, ny - 6, 3); addP(gx, ny, ww); gy = ny; } else { const g = 55 * sc, ny = min(215, gy + rnd(45, 65)); gemArc(gx - 10, gx + g + 10, gy - 22, 30, 4); gx += g; addP(gx, ny, ww); gy = ny; } gx += ww; }
    trigs.push({ x: gx - 30, f: () => { if (chaser) { bang(chaser.x, chaser.y, 1); chaser = null; score += 25; pops.push({ s: 'PHEW!', x: p.x, y: p.y - 50, t: 0 }); } } }); solid(gx + 70 * sc, gy, w, 1);
  }
}
function reset() {
  plats = []; gems = []; crates = []; zips = []; hooks = []; ens = []; eb = []; hb = []; parts = []; pops = []; lights = []; trigs = []; booms = []; strike = slo = 0; heli = chaser = null; pid = 1; chunkN = setN = gth = th = pth = 0; tf = 0; score = gc = combo = 0; hp = 3; over = 0; qk = 0; rockT = 0; hints = {}; co = 150; cn = 0;
  sequence=null;shake=stop=red=flash=bar=0;down=fire=false;
  addP(-300, 190, 720); gx = 420; gy = 190;gemLine(118,174,328,174,9);
  p = { x: 0, y: 190, vy: 0, st: 'run', j: 0, an: 0, spin: 0, punch: 0, coy: 0, buf: 0, dn: 0, sl: 0, boost: 0, mt: 0, zv: 0, inv: 0, cd: 0, sh: 0, aim: 0, so: 19, veh: 0, wall: null, zip: null, hk: null, zc: 0 };
  cam = -150;
}
const wake = () => { if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} if (AC && AC.state == 'suspended') AC.resume(); };
function press() {
  wake();
  if (Dash.isOpen()) { Dash.resume(); return; }
  if (!started || over > 1) { started = true; reset(); return; }
  p.buf = .15;
}
const land = () => { sq = .22; puff(p.x, p.y, 7, ['#f3d6a4', '#c9a58a'], 60, 0, .35); snd(140, .08, 'triangle', .08, 70); };
const onTop = q => !q.fall && p.x > q.x - 4 && p.x < q.x + q.w + 4;
const hkOK = h => !h.u && p.x > h.x - 180 && p.x < h.x + 12 && p.y - 24 > h.y && hyp(p.x - h.x, p.y - 30 - h.y) < 200;
const grab = h => { h.u = 1; p.st = 'hook'; p.hk = h; p.buf = 0; p.spin = 0; p.sl = 0; const dx = p.x - h.x, dy = p.y - 30 - h.y; h.L = max(40, hyp(dx, dy)); h.a = Math.atan2(dx, dy); h.o = max(1.3, spd(p.x) * .9 / h.L); snd(900, .15, 'sawtooth', .05, 300); pops.push({ s: 'SWING!', x: p.x, y: p.y - 50, t: 0 }); };
const die = () => { deadT = total(); over = .01; p.st = 'dead'; p.vy = -320; stop = .25; fire = down = false; const s = deadT; if (s > best) { best = s; try { localStorage.setItem('rosieBest', best); } catch (e) {} } boom(.6, .3); };
const hurt = () => { if (p.inv > 0 || p.veh || !started || over) return; hp--; p.inv = 1.6; shake = 7; red = .3; stop = .07; snd(220, .25, 'sawtooth', .09, 70); puff(p.x, p.y - 16, 12, ['#fff', '#ff5a6a'], 140, 200, .5, 3); if (hp <= 0) die(); };
const fell = () => {
  if (p.veh) unveh();
  const q = plats.filter(q => q.h > 20 && !(q.cr && !q.nt) && !q.ct && !q.fall && q.x + q.w > p.x + 80).sort((a, b) => a.x - b.x)[0];
  if (!q) { p.y = H + 40; p.vy = 0; return; }
  if (started) { hp--; red = .3; shake = 6; snd(200, .3, 'sawtooth', .08, 60); if (hp <= 0) { die(); return; } }
  p.x = max(p.x, q.x + min(26, q.w / 2)); p.y = q.y - 80; p.vy = 0; p.st = 'air'; p.j = 1; p.inv = 2; p.spin = 0; p.sl = 0; puff(p.x, p.y - 14, 14, ['#fff', '#8ff2dc'], 90, 0, .5);
};
const kill = e => { if (e.k == 'g') { e.dead = .01; e.vx = 260; e.vy = -230; score += 10; snd(900, .25, 'sawtooth', .04, 250); parts.push({ x: e.x, y: e.y - 30, vx: rnd(40, 140), vy: -rnd(220, 320), g: 800, l: 1, m: 1, col: '#5c6e3a', s: 6 }); if (e.v == 3) puff(e.x - 14, e.y - 6, 8, ['#b8a070', '#7a6844'], 150, 500, .6, 5); } else { e.d = 1; score += e.k == 'd' ? 10 : 3; bang(e.x, e.y); } puff(e.x, e.y - 14, 8, ['#fff', '#ffd23c'], 120, 100, .35); };
const smash = k => {
  k.d = 1; score += 5;
  if (k.b) { bang(k.x, k.y - 9, 1); pops.push({ s: 'BOOM!', x: k.x, y: k.y - 30, t: 0 }); for (const e of ens) if (!e.dead && !e.d && (e.k == 'g' || e.k == 'd') && abs(e.x - k.x) < 70) kill(e); }
  else { puff(k.x, k.y - 8, 16, ['#c98a4a', '#f0c078', '#7a4a24'], 170, 420, .6, 3); shake = max(shake, 3.5); boom(.12, .12); }
};
const shoot = sp => {
  const so = p.sl > 0 ? 8 : p.veh ? 26 : 19, y0 = p.y - so, x0 = p.x + 10; let tg = null, bd = 320, a = 0;
  for (const e of ens) if ((e.k == 'g' || e.k == 'd' || e.k == 'r') && !e.dead && !e.d) { const d = e.x - x0; if (d > 8 && d < bd && abs(e.y - y0) < d + 30) { bd = d; tg = e; } }
  if (tg) a = Math.atan2(tg.y - (tg.k == 'g' ? 16 : 0) - y0, tg.x - x0); else if (heli && !heli.d) a = Math.atan2(heli.y + 4 - y0, cam + heli.x - x0);
  p.aim = a; p.so = so; p.cd = .15; p.sh = .22; hb.push({ x: x0, y: y0, vx: sp + C(a) * 480, vy: S(a) * 480, a, l: .8 });
  parts.push({ x: x0 - 4, y: y0 - 2, vx: sp - rnd(40, 90), vy: -rnd(120, 190), g: 700, l: .5, m: .5, col: '#ffd23c', s: 2 }); lights.push({ x: x0 + 10, y: y0, r: 28, c: '255,220,140', l: .06, m: .06 }); snd(900, .07, 'square', .04, 200); boom(.06, .08);
};
function update(dt) {
  t += dt;
  while (gx < cam + W + 300) chunk();
  const auto = !started, alive = !over, sp0 = spd(p.x), sp = sp0 * (p.veh ? 1.45 : 1), ox = p.x, hh = p.sl > 0 ? 12 : 28;
  if (auto) { if (p.st == 'run' && !plats.some(q => !q.fall && abs(q.y - p.y) < 1 && p.x + 22 > q.x && p.x + 22 < q.x + q.w)) p.buf = .1; for (const e of ens) { const d = e.x - p.x; if (e.k == 's' && d > 18 && d < 44 && p.st == 'run') p.buf = .1; if (e.k == 'b' && d > 0 && d < 70) p.dn = .1; } }
  if (started && alive) { beat -= dt; if (beat <= 0) { beat += .125; const s = step++; snd(BASS[s % 16], .12, 'triangle', .045); if (s % 4 == 2) boom(.04, .03); if (bar > 8 && s % 2) snd(BASS[s % 16] * 4, .06, 'square', .012); } }
  p.buf -= dt; p.dn -= dt; p.punch -= dt; p.inv -= dt; p.cd -= dt; p.sh -= dt; p.sl -= dt; p.zc -= dt; comboT -= dt; if (comboT < 0) combo = 0;
  if (p.spin > 0) { p.spin += dt * 2.6; if (p.spin >= 1) p.spin = 0; }
  for (const g of trigs) if (!g.d && p.x > g.x) { g.d = 1; g.f(); }
  trigs = trigs.filter(g => !g.d);
  if (over) { over += dt; p.vy += G * dt; p.y = min(H + 60, p.y + p.vy * dt); }
  else {
    if (p.buf > 0) {
      const h = (p.st == 'air' || p.st == 'run') && !p.veh && hooks.find(hkOK);
      if (h) grab(h);
      else if (p.st == 'run' || (p.st == 'air' && p.coy > 0 && !p.j)) { p.vy = p.veh ? -330 : -345; sq = -.18; p.st = 'air'; p.j = 1; p.coy = 0; p.buf = 0; p.sl = 0; puff(p.x, p.y, 5, '#f3d6a4', 50, 0, .3); snd(330, .15, 'square', .05, 660); }
      else if (p.st == 'air' && p.j < 2 && !p.veh) { p.vy = -315; p.j = 2; p.spin = .01; p.buf = 0; puff(p.x, p.y - 14, 12, ['#fff', '#ff9cc0', '#ffd23c'], 110, 0, .4); snd(440, .2, 'square', .05, 990); }
      else if (p.st == 'climb') { p.boost = .22; p.buf = 0; snd(520, .12, 'square', .05, 1040); }
      else if (p.st == 'zip') { p.st = 'air'; p.zc = .35; p.vy = -300; p.j = 1; p.spin = .01; p.buf = 0; snd(440, .2, 'square', .05, 990); }
      else if (p.st == 'hook') { const h = p.hk; p.st = 'air'; p.vy = cl(-h.o * h.L * S(h.a) - 160, -400, -160); p.j = 1; p.spin = .01; p.buf = 0; snd(440, .2, 'square', .05, 990); }
    }
    if (p.dn > 0 || down) {
      if (p.st == 'run' && !p.veh) { if (p.sl <= 0) snd(180, .25, 'sawtooth', .04, 90); p.sl = max(p.sl, p.dn > 0 ? .55 : .12); p.dn = 0; }
      else if (p.st == 'air' && p.dn > 0) { p.vy = max(p.vy, 380); p.dn = .2; }
    }
    if ((fire || (auto && (heli || ens.some(e => (e.k == 'g' || e.k == 'd') && !e.dead && e.x > p.x && e.x < p.x + 250)))) && p.cd <= 0 && p.st != 'mantle' && p.st != 'climb') shoot(sp);
    if (p.st == 'run' || p.st == 'air') {
      p.x += sp * dt;
      for (const q of plats) if (!q.fall && ox + HW <= q.x && p.x + HW > q.x && p.y > q.y + .5 && p.y - PH < q.y + q.h) {
        if (p.veh) unveh();
        p.x = q.x - HW; p.st = 'climb'; p.wall = q; p.vy = 0; p.boost = 0; p.spin = 0; p.sl = 0; puff(p.x + 5, p.y - 20, 4, '#f3d6a4', 40, 0, .3); snd(200, .06, 'square', .05); break;
      }
    }
    if (p.st == 'run') {
      const g = plats.find(q => onTop(q) && abs(p.y - q.y) < 1);
      if (g) { p.coy = .1; p.j = 0; p.an += dt * sp * .085; if (g.cr && !g.nt && !g.ct) g.ct = .2; dustT -= dt; if (dustT < 0) { dustT = p.sl > 0 || p.veh ? .03 : .1; puff(p.x - 6, p.y - 1, 1, p.sl > 0 ? '#fff6c0' : '#e8c8a0', p.sl > 0 ? 50 : 20, -40, .35); } }
      else { p.st = 'air'; p.sl = 0; p.vy = p.veh ? -300 : 0; if (p.veh) { p.j = 1; p.coy = 0; } }
    }
    if (p.st == 'air') {
      p.coy -= dt; p.vy = min(p.vy + G * dt, 560); const ny = p.y + p.vy * dt;
      const g = p.vy >= 0 && plats.find(q => onTop(q) && p.y <= q.y + 1 && ny >= q.y);
      if (g) { p.y = g.y; p.st = 'run'; p.vy = 0; p.spin = 0; land(); if (p.veh) shake = max(shake, 3); } else p.y = ny;
      const h = p.st == 'air' && p.vy > -80 && !p.veh && hooks.find(hkOK); if (h) grab(h);
      if (p.y > H + 40) fell();
    }
    if (p.st == 'climb') {
      const q = p.wall, cs2 = (p.boost -= dt) > 0 ? 380 : 150; p.y -= cs2 * dt; p.an += dt * cs2 * .09;
      if (p.boost > 0) puff(p.x, p.y - 10, 1, ['#fff', '#ffd23c'], 40, 100, .3);
      if (q.fall) p.st = 'air';
      else if (p.y <= q.y + 20) { p.st = 'mantle'; p.mt = 0; p.mx = p.x; p.my = p.y; snd(392, .18, 'square', .05, 784); }
    }
    if (p.st == 'mantle') {
      p.mt += dt * 4.5; const k = min(1, p.mt), q = p.wall; p.x = p.mx + (q.x + 8 - p.mx) * k; p.y = p.my + (q.y - p.my) * k - S(k * PI) * 14;
      if (k >= 1) { p.st = 'run'; p.y = q.y; land(); puff(p.x, p.y - 16, 10, ['#fff', '#ffd23c', '#ff9cc0'], 120, 0, .45); }
    }
    if (p.st == 'run' || p.st == 'air') for (const z of zips) { if (p.zc > 0 || p.veh || p.x < z.x0 - 4 || p.x > z.x1 - 30 || (p.st != 'run' && p.st != 'air')) continue; const ly = z.y0 + (z.y1 - z.y0) * (p.x - z.x0) / (z.x1 - z.x0), hy2 = p.y - 32; if (hy2 < ly - 18 || hy2 > ly + 24) continue; p.st = 'zip'; p.zip = z; p.zv = max(190, sp * .9); p.spin = 0; p.sl = 0; snd(880, .5, 'sawtooth', .04, 440); pops.push({ s: 'ZOOM!', x: p.x, y: p.y - 50, t: 0 }); break; }
    if (p.st == 'zip') {
      const z = p.zip; p.zv = min(360, p.zv + 220 * dt); p.x += p.zv * dt; p.y = z.y0 + (z.y1 - z.y0) * (p.x - z.x0) / (z.x1 - z.x0) + 32;
      puff(p.x + 2, p.y - 33, 1, ['#fff', '#ffd23c'], 60, 200, .3, 1);
      if (p.x >= z.x1 - 8) { p.st = 'air'; p.vy = -220; p.j = 1; }
    }
    if (p.st == 'hook') { const h = p.hk; h.L += (70 - h.L) * min(1, dt * 2.2); h.o -= G / h.L * S(h.a) * dt; h.a += h.o * dt; p.x = h.x + S(h.a) * h.L; p.y = h.y + C(h.a) * h.L + 30; if (h.a > .85 || (h.o < 0 && h.a > 0)) { p.st = 'air'; p.vy = cl(-h.o * h.L * S(h.a) - 160, -400, -160); p.j = 1; p.spin = .01; } }
  }
  for (const q of plats) { if (q.ct) { q.ct -= dt; if (q.ct <= 0 && !q.fall) { q.fall = .01; q.fv = 0; shake = max(shake, 2.5); puff(q.x + 14, q.y + 4, 6, [TH[q.th].b, TH[q.th].ol], 70, 300, .6, 3); snd(90, .15, 'sawtooth', .05, 45); } } if (q.fall) { q.fv += 700 * dt; q.fall += q.fv * dt; } }
  for (const k of crates) if (alive && !k.d && k.x > ox - 9 && k.x < p.x + 17 && p.y > k.y - 18 && p.y - PH < k.y && p.st != 'climb') { p.punch = .18; stop = .05; smash(k); }
  for (const g of gems) if (alive && !g.d && abs(g.x - p.x) < 17 && abs(g.y - (p.y - 16)) < 21) { g.d = 1; score++; gc++; combo++; comboT = 1; puff(g.x, g.y, 6, ['#fff', '#7ff', '#ff9cc0'], 80, 0, .35); snd(700 + min(combo, 14) * 70, .1, 'square', .04); }
  const gAt = x => { const q = plats.find(q => !q.fall && x > q.x && x < q.x + q.w); return q ? q.y : H + 10; };
  if (strike > 0) { strike -= dt; shake = max(shake, 1.5); bombT -= dt; if (bombT <= 0 && alive) { const hd = ++bombN % 3 == 0, T0 = hd ? 1 : .6; bombT = .3; let bx = p.x + sp * T0 + (hd ? sp * rnd(.5, .8) : -rnd(60, 120)); const q = plats.find(q => !q.fall && bx > q.x && bx < q.x + q.w), ty = q ? q.y : H + 10; if (hd && q && q.cr) bx = q.x + q.w / 2; ens.push({ k: 'm', x: bx, y: -12, vy: 40, g: 2 * (ty + 12 - 40 * T0) / T0 / T0, ty, T: T0, tt: 0, hd }); if (hd) snd(1600, 1, 'sine', .03, 260); } }
  if (qk > 0) { qk -= dt; shake = max(shake, 2.2); rockT -= dt; if (rockT <= 0 && alive) { rockT = rnd(.45, .8); const T0 = .95, rx = p.x + sp * T0 + rnd(-20, 50), sz = R() < .3 ? 10 : 7, ty = gAt(rx); ens.push({ k: 'r', x: rx, y: -20, vy: (ty - sz + 20 - 210 * T0 * T0) / T0, ty, sz, T: T0, tt: 0 }); boom(.3, .08); }
    for (const q of plats) if (q.qk && !q.ct && !q.fall && q.x > p.x + 60 && q.x < p.x + 220 && R() < dt * .5) { q.ct = .7; puff(q.x + 19, q.y, 5, [TH[q.th].top, TH[q.th].ol], 50, 200, .5, 2); } }
  for (const e of ens) {
    const d = e.x - p.x, on = e.x < cam + W + 10, tx = e.x > ox - 10 && e.x < p.x + 12;
    if (e.dead) { e.dead += dt; e.x += e.vx * dt; e.vy += G * dt; e.y += e.vy * dt; if (e.y > H + 40) e.d = 1; continue; }
    if (e.k == 'g') {
      e.fl -= dt; if (on) e.ft -= dt; e.pn = alive && e.v != 1 && d < 80 && d > -30;
      if (e.v == 1 && on && alive && d > 20 && e.x > e.mn) { e.x -= 85 * dt; e.an = (e.an || 0) + dt * 15; }
      if (e.v > 1 && e.ft <= 0 && d > 80 && d < 340 && alive) {
        if (e.v == 3) { e.n = (e.n || 0) + 1; e.ft = e.n % 3 ? .13 : 2.3; e.fl = .08; eb.push({ x: e.x - 28, y: e.y - 14, vx: -(120 + min(70, e.x / 400)), vy: 0 }); snd(300, .05, 'square', .03, 140); }
        else if (d > 180) { e.ft = 2.8; e.fl = .15; eb.push({ x: e.x - 16, y: e.y - 20, vx: -50, vy: -190, g: 380, rk: 1 }); boom(.15, .1); }
      } else
      if (!e.v && e.ft <= 0 && d > 80 && d < 340 && alive) { e.ft = max(1.1, 2.4 - e.x / 15000); eb.push({ x: e.x - 12, y: e.y - 20, vx: -(90 + min(70, e.x / 400)), vy: 0 }); e.fl = .1; snd(240, .06, 'square', .03, 120); }
      if (alive && tx && p.y > e.y - 30 && p.y - hh < e.y + 4) { p.punch = .18; stop = .04; kill(e); }
    }
    else if (e.k == 'd') { if(on)e.phase+=dt;
      if(e.bot==1){e.y=e.by+17-abs(S(e.phase*4))*33;if(on)e.x-=dt*24;}
      else if(e.bot==2){let q=cl((200-d)/115,0,1);e.y=e.by-28+q*32+S(t*6)*4;if(on)e.x-=(28+q*58)*dt;}
      else {if(on)e.x-=45*dt;e.y=e.by+S(t*5+e.by)*7;} if (alive && tx && e.y > p.y - hh - 5 && e.y < p.y + 5) { kill(e); hurt(); } }
    else if (e.k == 's') { if (alive && tx && p.y > e.y - 7 && p.y < e.y + 3) { if (p.veh) { e.d = 1; puff(e.x, e.y - 4, 8, '#d8dce8', 120, 300, .4); } else hurt(); } }
    else if (e.k == 'b') { if (alive && tx && p.y - hh < e.y - 15 && p.y > e.y - 92) { if (p.veh) { e.d = 1; puff(e.x, e.y - 45, 18, ['#7a4a2a', '#a86a3a'], 200, 400, .6, 3); boom(.15, .12); } else hurt(); } }
    else if (e.k == 'h') { if (alive && abs(d) < 16 && abs(e.y - p.y + 16) < 28) { e.d = 1; hp = min(5, hp + 1); snd(660, .3, 'square', .05, 1320); puff(e.x, e.y, 12, ['#fff', '#ff5a8a'], 100, 0, .5); } }
    else if (e.k == 'r') {
      const rs = e.sz || 7;
      if (e.gr) { e.x -= 55 * dt; e.an = (e.an || 0) - dt * 8; if (e.gr.fall || e.x < e.gr.x) { e.gr = 0; e.vy = 0; } else e.y = e.gr.y - rs; }
      else { e.vy += 420 * dt; e.y += e.vy * dt; e.tt += dt; const q = e.vy > 0 && plats.find(q => !q.fall && e.x > q.x && e.x < q.x + q.w && e.y + rs > q.y && e.y + rs < q.y + 30); if (q) { e.gr = q; e.y = q.y - rs; shake = max(shake, 4); puff(e.x, q.y, 10, ['#8a7a7a', '#5a4a50', '#e8c8a0'], 110, 300, .45, 3); boom(.2, .12); } else if (e.y > H + 20) e.d = 1; }
      if (alive && abs(d) < rs + 5 && e.y + rs > p.y - hh && e.y - rs < p.y) { e.d = 1; bang(e.x, e.y); hurt(); }
    }
    else if (e.k == 'm') { e.vy += e.g * dt; e.y += e.vy * dt; e.tt += dt; if (e.y >= e.ty) { e.d = 1; const by = min(e.y, e.ty); bang(e.x, by, e.hd ? 2 : 0); puff(e.x, by, 10, ['#5a4a40', '#8a6a50'], 200, 600, .8, 4); if (alive && abs(d) < 24 && abs(p.y - 12 - by) < 34) hurt(); for (const q of plats) if (q.cr && !q.ct && !q.fall && abs(q.x + q.w / 2 - e.x) < (e.hd ? 21 : 30)) q.ct = e.hd ? .06 : .15; } }
    else if (e.k == 'j') { if (alive && d < 6 && (p.st == 'run' || p.st == 'air')) { e.d = 1; p.veh = 1; p.sl = 0; cine('JEEP CHASE!'); chaser = { k: 't', x: cam - 60, y: e.y, ft: 1 }; snd(80, .5, 'sawtooth', .08, 240); } }
  }
  for (const b of eb) {
    if (b.g) { b.vy += b.g * dt; if (R() < dt * 40) parts.push({ x: b.x, y: b.y, vx: 0, vy: -10, g: -30, l: .4, m: .4, col: '#c8c8d0', s: 3 }); if (plats.some(q => !q.fall && b.x > q.x && b.x < q.x + q.w && b.y > q.y && b.y < q.y + 24)) { b.d = 1; bang(b.x, b.y); } }
    b.x += b.vx * dt; b.y += b.vy * dt;
    if (alive && !b.d && abs(b.x - p.x) < (b.rk ? 12 : 7) && b.y > p.y - hh && b.y < p.y + 1) { b.d = 1; if (b.rk) bang(b.x, b.y); hurt(); }
  }
  for (const b of hb) {
    const bx0 = b.x; b.l -= dt; b.x += b.vx * dt; b.y += b.vy * dt;
    for (const e of ens) if (!e.dead && !e.d && (e.k == 'g' || e.k == 'd' || e.k == 'r') && e.x > bx0 - 11 && e.x < b.x + 11 && b.y > e.y - (e.k == 'g' ? 30 : 12) && b.y < e.y + (e.k == 'g' ? 0 : 12)) { kill(e); b.l = 0; break; }
    for (const k of crates) if (!k.d && b.l > 0 && k.x > bx0 - 9 && k.x < b.x + 9 && b.y > k.y - 18 && b.y < k.y) { smash(k); b.l = 0; }
    if (heli && !heli.d && b.l > 0 && abs(b.x - cam - heli.x - 8) < 36 && abs(b.y - heli.y - 2) < 16) { b.l = 0; heli.hp--; heli.hit = .08; puff(b.x, b.y, 5, ['#fff', '#ffd23c'], 120, 200, .3); snd(1200, .05, 'square', .04, 600); if (heli.hp <= 0) { heli.d = .01; heli.vy = -40; score += 50; stop = .12; slo = .7; pops.push({ s: 'BOOM!', x: b.x, y: b.y - 20, t: 0 }); ens.push({ k: 'h', x: p.x + 320, y: p.y - 44 }); } }
  }
  if (heli) {
    const h = heli, wx = cam + h.x; h.t += dt; h.hit -= dt;
    if (h.d) { h.d += dt; h.vy += 300 * dt; h.y += h.vy * dt; h.x -= 30 * dt; if (R() < dt * 10) bang(wx + rnd(-25, 25), h.y + rnd(-10, 10)); if (h.y > H + 30) { bang(wx, H - 20, 1); heli = null; } }
    else {
      if (h.hp < 5 && R() < dt * 12) parts.push({ x: wx + 30, y: h.y - 4, vx: sp - 50, vy: -20, g: -40, l: .6, m: .6, col: '#3a3038', s: 5 });
      const away = h.t > 14; h.x += ((away ? W + 170 : 372 + S(h.t * .9) * 46) - h.x) * dt * 1.6; h.y += ((away ? -70 : 44 + S(h.t * 1.7) * 14) - h.y) * dt * 2;
      if (away && h.x > W + 110) heli = null;
      else if (!away && h.t > 2 && alive) { h.ft -= dt; if (h.ft <= 0) { const x0 = wx - 22, y0 = h.y + 13, dx = p.x - x0, dy = p.y - 20 - y0, d = hyp(dx, dy); eb.push({ x: x0, y: y0, vx: sp + dx / d * 220, vy: dy / d * 220 }); h.ft = ++h.n % 3 ? .1 : max(1.3, 2.6 - p.x / 20000); snd(160, .06, 'square', .05, 80); lights.push({ x: x0, y: y0, r: 24, c: '255,200,120', l: .06, m: .06 }); } }
    }
  }
  if (chaser) {
    const b = chaser, q = plats.find(q => !q.fall && b.x >= q.x && b.x <= q.x + q.w);
    if (b.k == 'b') {
      b.x = max(b.x + sp0 * .97 * dt, cam - 34); b.an += dt * sp0 / 24; shake = max(shake, 1.3);
      if (q) { const ty = q.y - 24; if (b.y > ty) { b.y += (ty - b.y) * min(1, dt * 14); b.vy = 0; } else { b.vy += G * dt; b.y += b.vy * dt; if (b.y >= ty) { b.y = ty; if (b.vy > 250) { shake = max(shake, 5); boom(.15, .12); puff(b.x, b.y + 24, 10, '#e8c8a0', 120, 0, .4, 3); } b.vy = 0; } } }
      if (alive && abs(p.x - b.x) < 30 && abs(p.y - 14 - b.y) < 42) { hurt(); b.x -= 120; }
    } else {
      b.x = cam + 42 + S(t * 1.7) * 12; if (q) b.y += (q.y - b.y) * min(1, dt * 10); b.ft -= dt; if (R() < dt * 20) parts.push({ x: b.x - 36, y: b.y - 21, vx: sp - 60, vy: -30, g: -60, l: .7, m: .7, col: '#4a4048', s: 5 });
      if (b.ft <= 0) { b.ft = .28; parts.push({ x: b.x + 44, y: b.y - 30, vx: sp + 520, vy: rnd(-50, 10), g: 0, l: .5, m: .5, col: '#ffe890', s: 3 }); lights.push({ x: b.x + 46, y: b.y - 30, r: 28, c: '255,200,120', l: .06, m: .06 }); snd(200, .05, 'square', .03, 90); }
      if (!p.veh) { bang(b.x, b.y - 10, 1); chaser = null; }
    }
  }
  for (const a of parts) { a.l -= dt; a.vy += a.g * dt; a.x += a.vx * dt; a.y += a.vy * dt; }
  for (const o of pops) o.t += dt;
  for (const l of lights) l.l -= dt;
  for (const b of booms) b.t += dt; booms = booms.filter(b => b.t < .5);
  parts = parts.filter(a => a.l > 0).slice(-400); pops = pops.filter(o => o.t < .8); lights = lights.filter(l => l.l > 0);
  hb = hb.filter(b => b.l > 0 && b.x < cam + W + 30); eb = eb.filter(b => !b.d && b.x > cam - 20 && b.x < cam + W + 60 && b.y < H);
  plats = plats.filter(q => q.x + q.w > cam - 80 && !(q.fall > 400)); gems = gems.filter(g => !g.d && g.x > cam - 20); crates = crates.filter(k => !k.d && k.x > cam - 20); zips = zips.filter(z => z.x1 > cam - 20);
  hooks = hooks.filter(h => h.x > cam - 200); ens = ens.filter(e => !e.d && e.x > cam - 80);
  co += ((chaser ? 205 : heli ? 125 : 150) - co) * min(1, dt * 2);
  if (!over) cam += (p.x - co - cam) * min(1, dt * 10);
  bar += ((sequence || cn > 0 || heli || chaser || qk > 0 || p.veh || strike > 0 ? 14 : 0) - bar) * min(1, dt * 6);
  sq *= max(0, 1 - dt * 11); shake = max(0, shake - dt * 20); flash -= dt; red -= dt; cn -= dt; tf -= dt * .22; if (tf <= 0 && cv.dataset.th != th) cv.dataset.th = th;
}
const flame = (x, y, s, i) => { for (let j = 0; j < 3; j++) { const h = s * (1.5 - j * .4) * (.8 + S(t * 11 + i * 1.7 + j) * .2), w = s * (1 - j * .28); for (let q = 0; q < h; q += 2) { const k = q / h; B(x - w * (1 - k * k) / 2 + S(t * 8 + q * .5 + i) * k * 2, y - q - 2, w * (1 - k * k) + 1, 2, ['#d8401c', '#ff8a2c', '#ffe27a'][j]); } } };
const ship = (x, y, i) => {
  y += rd(S(t * 1.1 + i) * 1.5); const D = '#33263a', L = '#a8684a', SL = '#f4dcb4', SD = '#c9a08e';
  B(x - 36, y, 74, 2, 'rgba(40,30,70,.45)'); B(x - 26, y + 4, 52, 1, 'rgba(40,30,70,.3)');
  for (let j = 0; j < 16; j++) B(x - 40 + j * .7, y - 16 + j, 84 - j * 1.9, 1, j == 3 || j == 4 ? L : D);
  B(x - 44, y - 28, 20, 13, D); B(x - 44, y - 28, 20, 1, L); B(x + 30, y - 21, 14, 6, D); B(x - 40, y - 23, 3, 4, '#ffd870'); B(x - 34, y - 23, 3, 4, '#ffd870');
  for (let j = 0; j < 5; j++) B(x - 22 + j * 11, y - 9, 3, 3, '#170f1e');
  seg(x + 40, y - 18, x + 62, y - 30, 2, D);
  [[-22, 62], [2, 78], [24, 58]].forEach((m, q) => {
    const mx = x + m[0], top = y - 16 - m[1], sh = rd(m[1] * .34), bl = rd(1.5 + S(t * 1.6 + i + q) * 1.5);
    B(mx, top, 2, m[1], D); seg(mx, top + 4, mx - 16, y - 17, 1, D); seg(mx + 1, top + 4, mx + 17, y - 17, 1, D);
    for (let s = 0; s < 2; s++) { const sy = top + 6 + s * (sh + 5), sw = 22 + s * 8; B(mx - sw / 2, sy - 1, sw + 2, 1, D); B(mx - sw / 2 + 1, sy, sw, sh, SL); B(mx + sw / 2 + 1, sy + 2, bl, sh - 4, SL); B(mx - sw / 2 + 1, sy + sh - 4, sw, 4, SD); B(mx - sw / 2 + 1, sy, 2, sh, SD); }
  });
  for (let j = 0; j < 10; j++) B(x + 4 + j, y - 96 + rd(S(t * 5 + j * .6) * 1.2), 1, 6, '#1d1226'); B(x + 7, y - 94, 2, 2, '#fff');
  B(x - 42 + S(t * 2 + i) * 2, y - 1, 9, 1, '#fff4dc'); B(x + 24 - S(t * 2 + i) * 2, y - 1, 12, 1, '#fff4dc');
};
const chateau = (x, i, r, r2, smoke) => {
  const h = rd(64 + r2 * 40), y = 252 - h, D = '#261732', L = '#8a3c40', FL = '255,120,50';
  const wn = (wx, wy, q) => { const on = hash(i * 3.7 + q) > .35, f = on ? '#ff9a3c' : '#120a1a'; B(wx, wy, 7, 12, f); B(wx + 1, wy - 2, 5, 2, f); if (on) { B(wx + 1, wy + 4, 5, 8, '#ffe27a'); flame(wx + 3, wy, 6, i + q); GL.push([wx + 3, wy + 4, 26, FL, .25]); } };
  B(x - 30, y + 24, 200, h, D); B(x - 30, y + 24, 200, 1, L); for (let j = -30; j < 170; j += 11) B(x + j, y + 19, 6, 5, D);
  if (r < .6) {
    B(x + 16, y - 26, 36, h + 50, D); B(x + 49, y - 26, 3, h + 50, L); B(x + 12, y - 31, 44, 5, D); B(x + 12, y - 31, 44, 1, L);
    for (let j = 0; j < 30; j++) { B(x + 34 - j * .7, y - 61 + j, j * 1.4 + 1, 1, D); B(x + 34 + j * .4, y - 61 + j, j * .3 + 1, 1, L); }
    B(x + 34, y - 72, 1, 11, D); B(x + 35, y - 72 + rd(S(t * 5 + i)), 7, 4, '#c02c38');
    wn(x + 30, y - 14, 1); wn(x + 30, y + 12, 2);
    if (r < .3) { flame(x + 34, y - 52, 14, i); smoke(x + 34, y - 72, 9, i); GL.push([x + 34, y - 56, 60, FL, .3]); }
  } else {
    B(x + 6, y - 6, 104, h + 30, D); B(x + 107, y - 6, 3, h + 30, L); for (let j = 0; j < 22; j++) B(x + 28 - j, y - 28 + j, 60 + j * 2, 1, j < 2 ? L : D);
    B(x + 32, y - 40, 6, 13, D); B(x + 78, y - 38, 6, 11, D);
    for (let q = 0; q < 4; q++) wn(x + 18 + q * 24, y + 6, q + 4);
    if (r > .78) { flame(x + 58, y - 24, 16, i); smoke(x + 58, y - 46, 10, i); GL.push([x + 58, y - 30, 70, FL, .3]); }
  }
};
function hills(par, base, amp, col, cap, k, sd) {
  
  for (let x = 0; x < W; x += 2) {
    const wx = (x + cam * par) / 80 + sd; let n = nz(wx) * .6 + nz(wx * 2.9 + 7) * .4;
    if (!k) { n = (n - .45) * 2.2; if (n <= 0) continue; n += nz(wx * 9) * .08; }
    else if (k == 1) n += abs(S(wx * 19)) * .05 + nz(wx * 13) * .06;
    else if (k == 2) n = n * .7 + hash(Math.floor(wx * 20)) * .06; else n = n * n * 1.3 + abs(wx * 1.3 % 1 - .5) * .4;
    const y = rd(base - n * amp); B(x, y, 2, (k ? H : base) - y, col); B(x, y, 2, 2 + n * 4, cap);
  }
}
function props(T, par, sp, base, sd) {
  const off = cam * par, col = T.near[0], lit = T.near[1];
  for (let i = Math.floor(off / sp) - 1; i < off / sp + W / sp + 2; i++) {
    const r = hash(i + sd), r2 = hash(i * 3.3 + sd), x = rd(i * sp - off + r2 * 30), h = rd(50 + r2 * 70), y = base - h;
    if (T.k == 0) {
      if (r < .45) { B(x, y, 14, h, col); B(x + 10, y, 3, h, lit); B(x - 3, y, 20, 5, col); B(x - 3, y, 20, 1, lit); if (r < .25) { B(x + 44, y + 12, 14, h, col); B(x + 54, y + 12, 3, h, lit); B(x - 3, y - 8, 54, 9, col); B(x - 3, y - 8, 54, 1, lit); } }
      else if (r < .75) { for (let j = 0; j < 9; j++) B(x + S(j * .35) * 8, y + j * h / 9, 5, h / 9 + 1, col); for (let j = 0; j < 7; j++) { const a = j * .9 + S(t + i) * .1; seg(x + 6, y, x + 6 + C(a) * 20, y + S(a) * 9 + abs(C(a)) * 6, 2, j % 2 ? lit : col); } }
      else for (let j = 0; j < h; j++) B(x + 4 - j * .12, y + j, 6 + j * .24, 1, j < 4 ? lit : col);
    } else if (T.k == 1) {
      if (r < .7) { B(x, y - 30, 9, h + 30, col); B(x + 7, y - 30, 2, h + 30, lit); for (let j = 0; j < 6; j++) disc(x + 4 + C(j * 1.05) * 20, y - 34 + S(j * 1.05) * 10, 15, col); for (let j = 0; j < 4; j++) disc(x + 14 - j * 9, y - 44 + (j % 2) * 5, 6, lit); for (let j = 0; j < 3; j++) for (let q = 0; q < 6 + j * 2; q++) B(x - 16 + j * 17 + S(t * 1.3 + q * .5 + i) * q * .3, y - 22 + q * 5, 1, 5, col); }
      else { for (let j = 0; j < 4; j++) { const ww = 80 - j * 18; B(x - ww / 2, base - 18 * (j + 1), ww, 18, col); B(x - ww / 2, base - 18 * (j + 1), ww, 2, lit); } B(x - 5, base - 86, 10, 14, col); B(x - 3, base - 82, 6, 10, '#ffd870'); }
    } else {
      if (r < .75) { if (r < .35) { flame(x, y + 8, 10, i); GL.push([x, y, 44, '255,120,50', .22]); } B(x - 2, y, 4, h, col); for (let j = 0; j < h - 8; j++) { const tr = j % 16, ww = 2 + tr * .7 + j * .1; B(x - ww, y + j, ww * 2, 1, tr < 3 ? lit : col); } }
      else { B(x - 18, base - 60, 36, 60, col); for (let j = 0; j < 14; j++) B(x - 4 - j * 1.4, base - 74 + j, 8 + j * 2.8, 1, j < 3 ? lit : col); B(x - 5, base - 52, 8, 7, '#ffd870'); B(x + 9, base - 82, 5, 12, col); for (let q = 0; q < 5; q++) { const u = q + t * .7 % 1; disc(x + 11 + u * 3, base - 86 - u * 9, 2 + u, 'rgba(220,235,255,' + (.4 - u * .07) + ')'); } }
    }
  }
}
function war(T) {
  const off = cam * .2, col = T.mid[0], lit = T.mid[1], dk = T.near[0];
  const smoke = (sx, sy, n, i) => { for (let q = 0; q < n; q++) { const u = q + t * .6 % 1; disc(sx + S(u * .9 + i) * 5 + u * 4, sy - u * 13, 3 + u * 1.5, 'rgba(24,18,30,' + (.55 - u * .5 / n) + ')'); } };
  for (let i = Math.floor(off / 150) - 1; i < off / 150 + 4.3; i++) {
    const r = hash(i * 1.7 + 11), r2 = hash(i * 2.9 + 5), x = rd(i * 150 - off + r2 * 40);
    if (!T.k) { if (i & 1) ship(x, 204 + rd(r2 * 8), i); continue; }
    if (T.k == 2) { chateau(x, i, r, r2, smoke); continue; }
    if (r < .32) {
      const h = rd(80 + r2 * 60), y = 250 - h;
      B(x, y, 48, h, dk); for (let j = 0; j < 6; j++) B(x + j * 8, y - hash(i * 7 + j) * 18, 8, 18, dk); B(x + 45, y, 3, h, col);
      for (let j = 0; j < 4; j++) for (let q = 0; q < 6; q++) { const w = hash(i * 13 + j * 5 + q * 1.3); if (w > .35) B(x + 5 + j * 10, y + 8 + q * 13, 6, 8, w > .92 ? '#ffd870' : col); }
      seg(x + 10, y - 8, x + 6, y - 26, 1, dk); seg(x + 30, y - 6, x + 37, y - 24, 1, dk);
    } else if (r < .5) {
      const y = 190 + rd(r2 * 16); disc(x + 20, y + 62, 64, dk);
      B(x, y - 14, 42, 13, dk); B(x, y - 14, 42, 1, col); B(x + 10, y - 24, 20, 10, dk); B(x + 10, y - 24, 20, 1, col); seg(x + 28, y - 20, x + 50, y - 12, 3, dk);
      B(x + 16, y - 29 - (t * 9 % 2 | 0), 5, 6, '#ff8a3c'); B(x + 17, y - 31 - (t * 13 % 3 | 0), 3, 5, '#ffe070'); GL.push([x + 18, y - 26, 34, '255,140,60', .3]); smoke(x + 18, y - 34, 8, i);
    } else if (r < .7) {
      B(x, 146, 3, 110, dk); B(x - 10, 152, 23, 2, dk); B(x - 10, 149, 2, 4, lit); B(x + 11, 149, 2, 4, lit);
      for (let q = 0; q < 150; q += 3) B(x + q, 153 + S(q / 150 * PI) * 16, 3, 1, dk);
    } else if (r < .86) {
      seg(x, 252, x + 6, 172, 2, dk); seg(x + 30, 252, x + 24, 172, 2, dk);
      for (let j = 0; j < 4; j++) { seg(x + 1 + j * 1.5, 244 - j * 19, x + 28 - j * 1.5, 226 - j * 19, 1, dk); seg(x + 29 - j * 1.5, 244 - j * 19, x + 2 + j * 1.5, 226 - j * 19, 1, dk); }
      B(x - 3, 154, 36, 18, dk); B(x - 7, 148, 44, 5, dk); B(x - 7, 148, 44, 1, lit); B(x + 3, 158, 24, 6, col); B(x + 30, 130, 1, 18, dk); B(x + 31, 130 + rd(S(t * 6 + i)), 9, 6, '#c02c38');
      const a = -2 + S(t * .7 + i) * .5; c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,250,200,.03)'; c.beginPath(); c.moveTo(x + 14, 160); c.lineTo(x + 14 + C(a - .1) * 240, 160 + S(a - .1) * 240); c.lineTo(x + 14 + C(a + .1) * 240, 160 + S(a + .1) * 240); c.fill(); c.globalCompositeOperation = 'source-over';
    } else {
      seg(x, 252, x + 34, 176, 12, dk); seg(x - 5, 246, x + 28, 172, 1, col); seg(x + 34, 178, x + 52, 154, 5, dk); seg(x + 16, 206, x + 56, 200, 4, dk); disc(x + 22, 212, 3, lit); smoke(x + 36, 168, 7, i);
    }
  }
}
function frost(){
  const {poly,star}=arcade(c,t,cam);
  for(let i=0;i<90;i++){let x=hash(i)*480,y=hash(i+7)*125;if((i+t*1.2)%13<1)star(x,y,2);else B(x,y,1,1,'#d1eaff')}
  for(let i=0;i<10;i++){
    let x=((i*114-cam*.05)%1140+1140)%1140-150,y=68+hash(i+4)*50;
    poly('#5559b5',x-80,180,x,y,x+98,184);poly('#343d86',x+4,y+5,x+97,184,x+16,169,x-10,y+24);
    poly('#bdc9ff',x-30,y+43,x,y,x+29,y+34,x+6,y+19,x+3,y+35,x-5,y+21,x-15,y+34,x-15,y+26);poly('#fff4fa',x-21,y+30,x,y,x+8,y+11,x,y+8,x-12,y+20)
  }
  for(let j=0;j<2;j++)for(let i=0;i<19;i++){
    let x=rd(((i*34-cam*(.11+j*.09))%646+646)%646)-50,y=rd(103+hash(i+j*4)*49+j*27),f=j?'#22235a':'#47438c';
    B(x,y,36,H,f);B(x+6,y-7,19,8,f);B(x,y,36,2,'#999ede');B(x+3,y+3,2,95,'#66539b');
    for(let a=0;a<5;a++)for(let b=0;b<9;b++)if(hash(a+b*12+i*4)>.35)B(x+7+a*5,y+6+b*7,3,4,(a+i)%3?'#ffbd77':'#6ccfe3');
    if(i%3==1){B(x+12,y-34,2,28,f);B(x+11,y-34,4,3,t%1>.4?'#ff446b':'#ffd477')}
  }
  B(0,171,480,10,'#151942');B(0,172,480,2,'#929cec');
  for(let i=0;i<8;i++){let x=rd(((i*70-cam*.31-t*68)%790+790)%790)-80;B(x,152,69,18,'#421c50');B(x+1,150,67,2,'#ffdfec');B(x+1,153,67,12,'#d65269');B(x+1,164,67,2,'#ffb177');for(let j=0;j<8;j++){B(x+j*8+4,155,6,7,'#522552');B(x+j*8+4,155,5,5,'#ffdc94');B(x+j*8+4,155,5,2,'#fff9c8')}}
  for(let i=0;i<5;i++){let x=((i*142-cam*.47)%710+710)%710-100;B(x,89,4,181,'#282047');B(x-11,96,26,3,'#1f1935');for(let j=0;j<142;j++)B(x+j,95+13*S(j*PI/142),1,1,'#20173c');B(x+5,99,9,12,'#36173a');B(x+6,101,7,8,'#ff7b43');B(x+8,101,3,8,'#ffe387');glow(x+9,105,22,'255,110,65',.5)}
}
function bg(T, a) {
  c.globalAlpha = a; c.drawImage(T.cv, 0, 0);
  if(T.k===3){frost();return}
  if(!T.k){const art=arcade(c,t,cam);art.coast();for(let i=0;i<3;i++){let x=((i*297-cam*.23)%891+891)%891-300;ship(x,185+hash(i)*11,i);if(i!=1)art.palm(x+123,231,1.13+hash(i)*.44,i?-1:1)}return}
  for (let i = 0; i < 5; i++) { const x = ((i * 140 - cam * .03 - t * 3) % 700 + 700) % 700 - 110, y = 24 + hash(i + 3) * 60 | 0; for (let j = 0; j < 6; j++) { const r = 5 + hash(i * 9 + j) * 6 | 0, cx = x + j * 11; disc(cx, y - r + 4, r, T.cl[0]); disc(cx + LD * 2, y - r + 2, r - 2, T.cl[1]); } B(x - 10, y + 4, 76, 3, T.cl[2]); B(x - 3, y + 7, 58, 1, T.cl[2]); }
  for (let i = 0; i < 3; i++) { const x = ((t * 16 + i * 230 - cam * .02) % 720 + 720) % 720 - 60, y = 36 + i * 16; B(x, y, 18, 3, T.far[0]); B(x + 14, y - 1, 5, 1, T.far[0]); B(x + 5, y + 2, 9, 2, T.far[0]); B(x - 2, y - 4, 4, 5, T.far[0]); }
  
  hills(.05, T.k ? 208 : 174, T.k ? 95 : 44, T.far[0], T.far[1], T.k == 1 ? 3 : T.k, 3);
  if (!T.k) for (let i = 0; i < 12; i++) { const w = 6 + S(t * 1.8 + i * 1.7) * 4; B(330 + S(i * 2.3) * (8 + i * 4) - w / 2, 180 + i * 6, w, 1, '#fff6d0'); }
  c.fillStyle = T.hz; c.fillRect(0, 80, W, H);
  hills(.13, T.k ? 246 : 196, T.k ? 80 : 110, T.mid[0], T.mid[1], T.k, 41);
  c.fillStyle = T.hz; c.fillRect(0, 80, W, H);
  war(T); props(T, .32, 104, 264, 7);
  if(T.k===1){for(let i=0;i<34;i++){
    let x=((i*23-cam*.48)%782+782)%782-34,y=hash(i)*21-6;
    if(i%8==1)for(let j=0;j<16;j++){let a=x+S(t+j*.5)*j*.4;B(a,y+j*4,2,5,'#164340');if(j%3==0){B(a-3,y+j*4,5,3,'#288550');B(a-3,y+j*4,2,1,'#83c947')}}
    for(let j=0;j<6;j++){let a=x+S(i*j)*12,b=y+S(j+i)*6;disc(a,b,9,'#135345');disc(a,b-3,8,j%2?'#087664':'#19975a');B(a-4,b-5,5,2,'#82d93e')}
  }}else if(T.k===2){for(let i=0;i<13;i++){let x=((i*71-t*39-cam*.12)%600+600)%600-20,y=30+hash(i)*76+S(t*2+i)*9;for(let j=-6;j<7;j++)B(x+j,y-abs(j)*S(t*11+i)*.77,1,1+(6-abs(j))%4,'#2b143d')}}
  c.fillStyle = 'rgba(' + T.fog + ',.08)'; c.fillRect(0, 0, W, H);
  c.globalAlpha = 1;
}
function fg(T) {
  const off = cam * 1.5;
  for (let i = Math.floor(off / 170) - 1; i < off / 170 + 4; i++) {
    const r = hash(i + 3), x = rd(i * 170 - off + r * 60); if (r < .25) continue;
    disc(x, H + 8, 16 + r * 10, T.fg);
    if (T.k == 1) { for (let j = 0; j < 5; j++) seg(x, H - 6, x + (j - 2) * 11 + S(t * 2 + j) * 2, H - 26 - hash(i + j) * 16, 3, T.fg); if (r > .6) for (let j = 0; j < 9; j++) B(x + 50 + S(t * 1.5 + j * .4) * j * .4, j * 5, 3, 5, T.fg); }
    else if (T.k == 0) for (let j = 0; j < 5; j++) seg(x + j * 4 - 8, H - 12, x + j * 6 - 14, H - 24 - hash(i + j) * 10, 1, T.fg);
    else { seg(x, H, x, H - 42, 3, T.fg); for (let j = 0; j < 4; j++) { seg(x, H - 12 - j * 9, x - 13 + j * 2, H - 5 - j * 9, 2, T.fg); seg(x, H - 12 - j * 9, x + 13 - j * 2, H - 5 - j * 9, 2, T.fg); } }
  }
  for (let i = 0; i < 20; i++) { const h2 = hash(i + 5), x = ((hash(i) * 700 - t * T.wx * (.5 + h2) - cam * .7) % 520 + 520) % 520 - 20, y = ((hash(i + 2) * 300 + t * T.wy * (.5 + h2) + (T.k == 1 ? S(t + i) * 12 : 0)) % 290 + 290) % 290 - 10, s = i % 3 ? 1 : 2; B(x, y, s, s, T.w[i % 2]); }
}
function drawPlat(q) {
  const T = TH[q.th], x = rd(q.x - cam), w = rd(q.w), k = q.id; let y = rd(q.y + (q.fall || 0));
  if (x > W + 10 || x + w < -30 || y > H) return;
  if (!q.fall && (q.ct > 0 || (q.qk && qk > 0))) y += rd(S(t * 50 + k) * (q.ct > 0 ? 2 : 1.2));
  if(T.k===3&&q.deck==null){
    let z=q.h<20?q.h:H-y;B(x,y,w,z,T.ol);B(x+2,y+4,w-4,z-6,T.bd);
    for(let i=1;i<w-6;i+=8){B(x+i,y+5,7,3,T.b);B(x+i,y,9,3+hash(k+i)*4,T.top);B(x+i,y,9,2,'#fff');if(z>24){B(x+i,y+10,5,3,'#ffa337');B(x+i+2,y+10,2,2,'#ffffa1');B(x+i,y+15,1,8,T.b);if(i%32==1){B(x+i,y+16,6,z-16,T.b);B(x+i,y+16,2,z-16,T.bl);B(x+i,y+19,6,3,T.ol)}}}return
  }
  if(q.deck!=null){let id=q.deck,a=['#a35332','#4c8271','#804039','#be3941'][id];B(x,y,w+1,13,T.ol);B(x,y+2,w-2,8,a);B(x,y,w,2,id===3?'#e7faff':'#ffd96c');for(let i=2;i<w-2;i+=8){B(x+i,y+3,2,6,T.bd);B(x+i+1,y+3,1,1,'#ffde87')}if(id===3){B(x,y+11,w,34,a);B(x,y+16,w,17,T.ol);for(let i=2;i<w-8;i+=13){B(x+i,y+18,10,12,'#ffbb6a');B(x+i,y+18,10,3,'#fffad3')}B(x,y+37,w,3,'#ffcb58');disc(x+12,y+45,6,T.ol)}else{seg(x,y+12,x+w/2,y+32,4,T.bd);seg(x+w,y+12,x+w/2,y+32,4,T.bd);B(x+w/2-3,y+30,6,85,T.ol)}return}
  if (q.h < 20) {
    if (q.pil) { const px = x + (w >> 1) - 7; B(px, y + 8, 14, H, T.bd); B(px, y + 8, 3, H, T.b); B(px + 11, y + 8, 3, H, T.ol); B(px - 4, y + 8, 22, 5, T.bd); }
    B(x, y, w, q.h, q.cr ? T.bd : T.b); B(x, y, w, 2, T.top); B(x, y + q.h - 3, w, 3, T.ol);
    for (let i = 5; i < w - 3; i += 9) B(x + i, y + 3 + (hash(k + i) * 3 | 0), 3, 1, T.ol);
    seg(x + w, y + 4, x + w + 5, y + 7 + hash(k) * 4, 1, T.ol); seg(x, y + 5, x - 4, y + 9, 1, T.ol);
    return;
  }
  if(!T.k){
    B(x,y,w,H-y,'#431f37');
    for(let j=0;j<9;j++){let yy=y+9+j*12;if(yy>H)break;B(x+1,yy,w-2,10,j%2?'#b25436':'#9d4433');B(x+1,yy,w-2,2,'#e87f46');B(x+1,yy+8,w-2,2,'#773037');for(let i=4;i<w-18;i+=21){let a=hash(i+j*55);B(x+i,yy+4+a*3,13*a+2,1,'#6e3333');B(x+i,yy+3,9*a,1,'#fb9752')}}
    for(let i=6;i<w-9;i+=61){B(x+i,y+6,10,H,'#281e32');B(x+i+2,y+7,6,H,'#51516a');B(x+i+2,y+7,1,H,'#958597');for(let j=15;j+y<H;j+=24){B(x+i+4,y+j,3,3,'#25192d');B(x+i+4,y+j,2,1,'#fff3bb')}}
    B(x-1,y,w+2,9,'#542333');B(x,y,w,6,'#ed903b');B(x,y,w,2,'#fff593');for(let i=8;i<w;i+=15){B(x+i,y+1,1,5,'#a24c32');B(x+i-3,y+3,2,1,'#76382c')}
    return;
  }
  B(x, y, w, H - y, T.b);
  const i0 = max(0, Math.floor(-x / 18) - 1);
  for (let j = 0, yy = y + 8; yy < H; yy += 11, j++) {
    B(x, yy + 10, w, 1, T.bd); c.globalAlpha = .5; B(x, yy, w, 1, T.bl); c.globalAlpha = 1;
    for (let i = i0; i * 18 < w - 4 && x + i * 18 < W; i++) { const xx = x + i * 18 + (j % 2) * 9, r = hash(k * 7.1 + i * 13.3 + j * 3.7), bw = min(17, x + w - xx - 1); if (bw < 2) continue; B(xx, yy, 1, 10, T.bd); if (r > .8) B(xx + 1, yy, bw, 2, T.bl); else if (r < .13) B(xx + 1, yy, bw, 10, T.bd); else if (r > .44 && r < .5 && bw > 12) { seg(xx + 4, yy + 2, xx + 8, yy + 7, 1, T.ol); B(xx + 8, yy + 7, 3, 1, T.ol); } else if (r > .5 && r < .54 && bw > 12) { B(xx + 6, yy + 3, 3, 3, T.ol); B(xx + 6, yy + 6, 3, 1, T.bl); } }
  }
  if (hash(k * 2.3) > .4) { const py = y + 26 + (hash(k) * 30 | 0); B(x, py, w, 5, '#6e4634'); B(x, py, w, 1, '#a8704c'); B(x, py + 4, w, 1, '#3a2018'); for (let i = 14; i < w; i += 44) { B(x + i, py - 1, 4, 7, '#4a2c22'); B(x + i + 1, py + 6, 1, 4 + hash(k + i) * 10, 'rgba(20,10,10,.4)'); } }
  c.fillStyle = shadeG; c.fillRect(x, y, w, H - y);
  if (!q.cr) {
    B(x, y, 6, H - y, T.bd); B(x + 6, y, 1, H - y, T.bl); if (LD > 0) { c.fillStyle = 'rgba(255,214,150,.2)'; c.fillRect(x + w - 8, y + 7, 8, H - y); c.fillRect(x + w - 2, y + 7, 2, H - y); } else { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x + w - 10, y, 10, H - y); }
    for (let yy = y + 10; yy < H; yy += 10) { B(x, yy, 5, 3, '#ffd23c'); B(x, yy + 3, 5, 1, '#b8860b'); }
  }
  B(x - 2, y, w + 4, 5, T.top); B(x - 2, y, w + 4, 1, T.th); B(x - 2, y + 5, w + 4, 2, T.ol); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x, y + 7, w, 4); for (let i = max(0, -x) & ~1; i < w && x + i < W; i += 2) B(x + i, y + 4, 1, 1, T.b);
  for (let i = 3; i < w - 3; i += 11) {
    const r = hash(k + i * .37), X = x + i; if (X < -12 || X > W) continue; B(X + 4, y + 2, 2, 1, T.th); B(X + 8, y + 3, 1, 1, T.b);
    if(T.k==1||T.k==2){for(let j=0;j<5;j++){const u=hash(i+j+k);B(X+j*2,y-2*u,2,6+u*7,T.k==1?'#19864a':'#8b234b');B(X+j*2,y-u*3,2,3+u*4,T.k==1?'#77ce25':'#e04b37');B(X+j*2,y-u*3,2,2,T.th)}if(r>.72){B(X+1,y-7,1,6,'#238147');disc(X+2,y-7,2,T.k==1?'#ff5190':'#f87526');B(X+2,y-7,1,1,'#ffef8c')}}
    if (T.k == 1) { B(X, y - 2 - (r * 3 | 0), 2, 3, r > .5 ? T.th : T.top); if (r > .62) B(X + 3, y + 5, 2, 5 + r * 20, '#2f8a3c'); }
    else if (T.k == 2) { B(X, y + 5, 3, 1 + r * 3, T.top); if (r > .66) B(X + 3, y + 5, 2, 4 + r * 16, '#7a2434'); }
    else { B(X, y + 1, 1, 4, T.bd); if (r > .55) B(X, y + 5, 4, 1 + r * 4, T.top); }
  }
  if (!q.cr) for (let i = 26; i < w - 30; i += 52) {
    const r = hash(k * 3.1 + i * .77), X = x + i; if (X < -40 || X > W + 4) continue;
    if (r < .13) sbag(X, y);
    else if (r < .25) for (let j = 0; j < (r < .19 ? 1 : 2); j++) { const bx = X + j * 11; B(bx, y - 15, 9, 15, j ? '#7a4630' : '#4a6658'); B(bx + 1, y - 15, 2, 15, j ? '#a8684a' : '#7a9a88'); B(bx + 7, y - 15, 2, 15, '#2a2028'); B(bx, y - 11, 9, 1, '#2a2028'); B(bx, y - 5, 9, 1, '#2a2028'); B(bx, y - 16, 9, 1, '#9aa8a0'); }
    else if (r < .35) { B(X, y - 11, 2, 11, '#5a4030'); B(X + 26, y - 11, 2, 11, '#5a4030'); for (let j = 0; j < 26; j++) { B(X + 1 + j, y - 9 + rd(S(j * 1.3) * 1.5), 1, 1, '#a8a8b8'); B(X + 1 + j, y - 4 + rd(C(j * 1.3) * 1.5), 1, 1, '#787888'); } }
    else if (r < .44) { B(X + 6, y - 16, 2, 16, '#5a3a20'); B(X, y - 26, 15, 10, '#b89458'); B(X, y - 26, 15, 1, '#e0c080'); B(X, y - 17, 15, 1, '#6a4a24'); B(X + 5, y - 24, 5, 4, '#3a2030'); B(X + 6, y - 20, 3, 2, '#3a2030'); B(X + 6, y - 23, 1, 1, '#b89458'); B(X + 8, y - 23, 1, 1, '#b89458'); }
    else if (r < .54) { const hh2 = 16 + rd(r * 600) % 14; B(X, y - hh2, 22, hh2, T.bd); B(X, y - hh2, 2, hh2, T.bl); for (let j = 0; j < 3; j++) B(X + j * 8, y - hh2 - 3 - hash(k + j + i) * 6, 6, 9, T.bd); for (let j = 4; j < hh2; j += 5) B(X + 2, y - j, 20, 1, T.ol); B(X + 9, y - hh2 + 5, 7, 7, T.ol); }
    else if (r < .62) { B(X, y - 36, 2, 36, '#6a6a78'); B(X - 1, y - 37, 4, 2, '#d8b040'); for (let j = 0; j < 14; j++) B(X + 2 + j, y - 35 + rd(S(t * 7 + j * .55) * 1.6), 1, j > 10 ? 5 : 9, j % 5 < 1 ? '#7a1420' : '#c02c38'); }
    else if (r < .7) { B(X, y - 9, 16, 9, '#56683a'); B(X, y - 9, 16, 1, '#8a9c5c'); B(X, y - 1, 16, 1, '#2e3a20'); B(X + 3, y - 6, 6, 2, '#d8c040'); B(X + 4, y - 16, 11, 7, '#4a5a30'); B(X + 4, y - 16, 11, 1, '#7a8c50'); }
    else if (r < .76) { B(X, y - 44, 2, 44, T.ol); B(X, y - 44, 11, 2, T.ol); B(X + 8, y - 42, 5, 3, '#fff6c0'); GL.push([X + 10, y - 38, 30, '255,220,150', .32]); }
  }
  if (hash(k * 1.9) > .45 && w > 120) {
    const ax = x + rd(w * .3);
    if (T.k == 0) { B(ax, y - 30, 9, 30, T.bl); B(ax + 6, y - 30, 3, 30, T.b); B(ax - 2, y - 32, 13, 4, T.top); B(ax + 2, y - 26, 1, 24, T.bd); }
    else { B(ax + 2, y - 20, 3, 20, '#5a3a20'); B(ax, y - 23, 7, 4, '#3a2414'); B(ax + 1, y - 28 - (t * 9 % 2 | 0), 5, 6, '#ff8a3c'); B(ax + 2, y - 30 - (t * 13 % 3 | 0), 3, 5, '#ffe070'); GL.push([ax + 3, y - 26, 34, '255,160,60', .3 + S(t * 17) * .06]); }
    
  }
}
function pose() {
  const s = S(p.an), co2 = C(p.an), P = { t, fl: 1, dr: 0, lean: .25, bob: 0 }, set = (l1, b1, l2, b2, a1, e1, a2, e2) => Object.assign(P, { l1, b1, l2, b2, a1, e1, a2, e2 });
  if (p.veh) { set(1.35, 1.1, 1.2, 1.1, 1.3, .4, 1.2, .4); P.lean = .05; }
  else if (p.st == 'mantle' || p.spin > 0 || p.st == 'dead') set(1.4, 2.2, 1.2, 2.2, 1.2, 1.5, 1, 1.5);
  else if (p.sl > 0 && p.st == 'run') { set(1.5, .1, 1.25, .6, -.6, -.5, .9, .8); P.lean = -1; P.bob = -12; P.nh = 4; }
  else if (p.st == 'run') { set(s, .2 + max(0, co2) * 1.55, -s, .2 + max(0, -co2) * 1.55, -s * 1.2, 1.25 - s * .35, s * 1.2, 1.25 + s * .35); P.bob = abs(s) * 2; P.lean = .3 + co2 * .05; P.hb = S(p.an * 2 - .9) * .7; }
  else if (p.st == 'air') { const k = cl(p.vy / 300, -1, 1); set(1 - k * .4, 1.4 - k * .6, -.5 + k * .3, .5 + k * .5, 2.4 - k * .6, .3, -1.2 - k * .6, -.3); P.dr = -k * .8; }
  else if (p.st == 'climb') { set(.9 + s * .5, 1.5 + s * .5, .9 - s * .5, 1.5 - s * .5, 2.6 + s * .4, .4 - s * .3, 2.6 - s * .4, .4 + s * .3); P.lean = .05; P.fl = .25; P.dr = 1.2; }
  else { set(.9, .3, .5, .9, 3, .1, 3.2, -.1); P.lean = -.1; }
  if (p.punch > 0) { P.a1 = 1.57; P.e1 = 0; }
  else if (p.sh > 0 && p.st != 'climb') { P.a1 = PI / 2 - p.aim; P.e1 = 0; P.gun = 1; if (p.sh > .16) { P.kx = -2; P.lean -= .07; } }
  P.mo = p.st == 'air' || p.inv > 1;
  return P;
}
function draw() {
  if (!started) { arcade(c,rt).title(num,txt,best,mute,touch || navigator.maxTouchPoints > 0); return; }
  const T = TH[th], T0 = TH[pth], fd = tf > 0 ? tf * tf * (3 - 2 * tf) : 0; GL = []; LD = T.ld; LG = T.lg;
  bg(T, 1); if (fd) { const m = c; c = FC; bg(T0, 1); c = m; c.globalAlpha = fd; c.drawImage(FB, 0, 0); c.globalAlpha = 1; }
  if(sequence)spectacle();
  if (strike > 0) for (let i = 0; i < 3; i++) { const bx = rd((t * 120 + i * 230) % 700 - 110), b2 = rd(76 + i * 9 + S(t * 2 + i) * 2); litA(bx + 28, b2 + 4, () => plane(bx, b2)); }
  c.save(); c.translate(rd(rnd(-shake, shake)), rd(rnd(-shake, shake)));
  const px = rd(p.x - cam);
  for (const z of zips) { const x0 = z.x0 - cam, x1 = z.x1 - cam; B(x0 - 1, z.y0 - 5, 3, 39, T.ol); B(x0 - 3, z.y0 - 6, 7, 3, '#ffd23c'); B(x1 - 1, z.y1 - 5, 3, 55, T.ol); B(x1 - 3, z.y1 - 6, 7, 3, '#ffd23c'); seg(x0, z.y0, x1, z.y1, 1, '#1a0f24'); }
  for (const h of hooks) { const x = rd(h.x - cam); B(x - 7, 0, 14, h.y - 22, T.bd); B(x - 7, 0, 3, h.y - 22, T.b); B(x - 4, h.y - 22, 8, 10, T.bd); B(x - 1, h.y - 12, 2, 8, T.ol); outlined(() => { disc(x, h.y, 5, '#ffd23c'); disc(x, h.y, 2, '#3a2030'); }); GL.push([x, h.y, 18, '255,210,60', .45 + S(t * 6) * .2]); if (p.st == 'hook' && p.hk == h) seg(x, h.y, px + 3, p.y - 31, 1, '#fff6c0'); else if (!h.u && !p.veh && hkOK(h)) { for (let i = 0; i < 10; i++) { const a = i * PI / 5 + t * 4; B(x + C(a) * 10 - 1, h.y + S(a) * 10 - 1, 2, 2, '#fff'); } txt('GRAB!', x, h.y - 16, 10, t * 8 % 2 < 1 ? '#ffd23c' : '#fff', 'center'); } }
  for (const q of plats) drawPlat(q);
  for (const k of crates) { const x = rd(k.x - cam), y = k.y; if (x < -20 || x > W + 20) continue; shd(x, rd(y), 10); litA(x, y - 8, k.b
    ? () => { B(x - 6, y - 18, 12, 18, '#d8323c'); B(x - 6, y - 18, 3, 18, '#ff7a70'); B(x + 3, y - 18, 3, 18, '#8a1a2c'); B(x - 7, y - 14, 14, 2, '#3a2030'); B(x - 7, y - 6, 14, 2, '#3a2030'); B(x - 1, y - 11, 3, 4, '#ffd23c'); }
    : () => { B(x - 8, y - 16, 16, 16, '#c98a4a'); B(x - 8, y - 16, 16, 2, '#f0c078'); B(x - 8, y - 16, 2, 16, '#e0a860'); B(x - 8, y - 2, 16, 2, '#7a4a24'); B(x + 6, y - 16, 2, 16, '#7a4a24'); seg(x - 5, y - 13, x + 5, y - 4, 2, '#8a5a2c'); }); }
  gems.forEach((g, i) => { const x = rd(g.x - cam), y = rd(g.y + S(t * 5 + g.x * .05) * 2); if (x > -10 && x < W + 10) outlined(() => i % 2 ? gem(x, y, '#ff5a9c', '#ffb0d0') : gem(x, y, '#2ed8f0', '#a8f8ff')); if (x > -10 && x < W + 10 && (t * 2.5 + g.x * .017) % 1 < .14) { B(x + 2, y - 7, 1, 5, '#fff'); B(x, y - 5, 5, 1, '#fff'); } });
  for (const e of ens) {
    const x = rd(e.x - cam), y = rd(e.y); if (x < -50 || x > W + 50) continue;
    if (e.k == 'g') { if (!e.dead) shd(x, y, 9); lit(x, y - 14, () => trooper(0, 14, e), e.dead ? e.dead * 9 : 0); if (e.fl > 0 && !e.dead) { const fx = x - (e.v == 3 ? 30 : 22), fy = y - (e.v == 3 ? 14 : 20); B(fx - 3, fy - 2, 6, 5, '#fff'); B(fx - 7, fy - 1, 5, 3, '#ffd23c'); GL.push([fx, fy, 22, '255,200,120', .7]); } }
    else if(e.k=='d'&&e.bot){litA(x,y,()=>{
      const spring=e.bot===1,shade=spring?'#aa2345':'#b05119',paint=spring?'#ff5255':'#ffd234',ink='#20182f';
      if(spring){let f=rd(abs(C(e.phase*4))*3);for(let a of [-1,1]){B(x+a*5-1,y+4,3,5-f,'#7787af');B(x+a*6-3,y+8-f,6,2,shade);B(x+a*6-2,y+7-f,4,1,paint);B(x+a*5-1,y-12,3,7,shade);B(x+a*5,y-11,1,4,'#ffd4a8')}}
      else {for(let i=0;i<2;i++){let z=rd(S(t*36+i)*5);seg(x+i*3,y-4,x+6+i*5,y-10+z,4,'#8ddfff');seg(x+i*3,y-5,x+5+i*5,y-11+z,2,'#fff')}B(x+7,y,7,2,'#f88132');B(x+9,y-2,2,6,ink);B(x+12,y,4,1,'#fff');}
      disc(x,y,8,shade);disc(x,y-2,6,paint);B(x-8,y-3,13,6,ink);B(x-6,y-2,7,3,'#18bfff');B(x-6,y-2,5,1,'#ecffff');B(x-4,y-7,6,1,'#fff5ad');B(x+5,y-3,3,5,ink);B(x+6,y-2,2,3,paint);B(x-4,y+4,6,1,ink);B(x-3,y+5,4,1,'#fff');
    });if(e.h)txt('SHOOT!',x,y-19,9,'#fff','center')}
    else if (e.k == 'd') { litA(x, y, () => { disc(x, y, 5, '#5a5a6e'); B(x - 4, y - 4, 5, 2, '#9a9ab0'); B(x - 1, y - 8, 2, 4, '#2a2a34'); B(x - 4, y - 1, 4, 3, '#ff3c3c'); }); B(x - 10 * abs(C(t * 30)) - 1, y - 9, 20 * abs(C(t * 30)) + 2, 1, '#e8e8f0'); GL.push([x - 2, y, 12, '255,60,60', .5]); }
    else if (e.k == 's') outlined(() => { B(x - 10, y - 2, 20, 2, '#4a4a5a'); for (let i = -1; i <= 1; i++) for (let j = 0; j < 8; j++) B(x + i * 6 - j / 2.5, y - 9 + j, j / 1.25 + 1, 1, j < 3 ? '#fff' : '#b8c0d0'); });
    else if (e.k == 'b') { B(x - 17, y - 104, 4, 104, T.ol); B(x + 13, y - 104, 4, 104, T.ol); B(x - 20, y - 106, 40, 5, T.ol); B(x - 1, y - 101, 2, 12, '#8a8a98'); outlined(() => { B(x - 8, y - 90, 16, 70, '#7a4a2a'); B(x - 8, y - 90, 4, 70, '#a86a3a'); B(x + 4, y - 90, 4, 70, '#4a2a18'); B(x - 9, y - 80, 18, 3, '#3a2030'); B(x - 9, y - 30, 18, 4, '#ffd23c'); for (let i = 0; i < 4; i++) B(x - 8 + i * 4, y - 20, 3, 4, '#d8dce8'); }); }
    else if (e.k == 'h') { const yy = y + rd(S(t * 4) * 2); outlined(() => heart(x, yy, '#ff4a6a')); GL.push([x, yy + 2, 18, '255,80,120', .45]); }
    else if (e.k == 'r') { const rs = e.sz || 7, a = e.an || 0; if (!e.gr) { const sy = rd(e.ty), sw = rd(rs * (.4 + min(1, e.tt / e.T) * .8)); c.fillStyle = 'rgba(14,4,30,.55)'; c.fillRect(x - sw, sy - 1, sw * 2, 2); if (y < 8 && t * 12 % 2 < 1) txt('!', x, 22, 14, '#ff4a3c', 'center'); for (let i = 1; i < 4; i++) B(x - 1 + S(i + t * 9) * 2, y - rs - i * 6, 3, 3, 'rgba(170,150,140,' + (.5 - i * .12) + ')'); } else shd(x, rd(e.y + rs), rs); outlined(() => { disc(x, y, rs, '#7a6a6a'); disc(x - 2, y - 2, rs - 3, '#a89890'); for (let i = 0; i < 3; i++) { const q = a + i * 2.1; B(x + C(q) * rs * .55 - 1, y + S(q) * rs * .55 - 1, 3, 2, '#4a3a40'); } B(x - rs * .5, y - rs * .6, 3, 2, '#e0d0c8'); }); }
    else if (e.k == 'm') { const k2 = min(1, e.tt / e.T), ry = rd(e.ty), rr = rd(4 + (1 - k2) * 12); if (e.hd && t * 14 % 2 < 1.4) { for (let i = y + 8; i < ry - 6; i += 6) B(x, i, 1, 3, 'rgba(255,90,70,.55)'); c.fillStyle = 'rgba(255,40,40,.9)'; for (let i = 0; i < 16; i++) { const a = i * PI / 8; c.fillRect(rd(x + C(a) * rr), rd(ry - 2 + S(a) * rr * .4), 2, 1); } B(x - 1, ry - 4, 2, 4, '#ff3c3c'); } for (let i = 1; i < 5; i++) B(x - 1, y - 10 - i * 5, 2, 3, 'rgba(255,255,255,' + (.5 - i * .1) + ')'); outlined(() => { B(x - 3, y - 7, 7, 11, '#3a4a3a'); B(x - 3, y - 7, 2, 11, '#7a8a7a'); B(x + 2, y - 7, 2, 11, '#22301f'); B(x - 2, y + 4, 5, 2, '#5a6a5a'); B(x - 1, y + 6, 3, 2, '#c02c38'); B(x - 5, y - 11, 11, 2, '#2a2a34'); B(x - 1, y - 11, 2, 4, '#2a2a34'); B(x - 3, y - 3, 7, 1, '#ffd23c'); }); }
    else if (e.k == 'j') outlined(() => car(x, y, 0, '#d8a038', '#8a5a1c', '#ffd878'));
    if (e.h && (e.k == 's' || e.k == 'b' || e.k == 'g')) txt(e.k == 's' ? '▲ JUMP' : e.k == 'b' ? '▼ SLIDE' : 'SHOOT!', x, y - (e.k == 'b' ? 112 : 46), 10, t * 6 % 2 < 1 ? '#ffd23c' : '#fff', 'center');
  }
  if (chaser) {
    const b = chaser, x = rd(b.x - cam), y = rd(b.y);
    if (b.k == 'b') { litA(x, y, () => { disc(x, y, 24, '#8a6a60'); disc(x - 5, y - 6, 16, '#b08a78'); for (let i = 0; i < 5; i++) { const a = b.an + i * 1.26; B(x + C(a) * 15 - 2, y + S(a) * 15 - 2, 5, 4, '#4a3438'); } }, 1); }
    else lit(x, y, () => tank(0, 0, t * 40, b.ft > .2 ? 3 : 0), 0, 0, 0, 1);
  }
  const P = pose(), spn = over ? over * 1.6 : p.st == 'mantle' ? min(1, p.mt) : p.spin, gq = plats.filter(q => onTop(q) && q.y >= p.y - 1).sort((a, b) => a.y - b.y)[0];
  if (gq && !over) { const sw = max(3, (p.veh ? 22 : 11) - (gq.y - p.y) / 9); shd(px, rd(gq.y), rd(sw)); }
  if (p.inv <= 0 || t * 20 % 2 < 1 || over) {
    c.save(); c.translate(px, rd(p.y) - 16);
    if (p.veh) lit(0, 0, () => { rig(-5, 10, P); car(0, 16, p.x / 6, '#d8a038', '#8a5a1c', '#ffd878'); }, cl(p.vy / 1200, -.3, .3), 0, 0, 1);
    else lit(0, 0, () => rig(0, 16, P), spn > 0 ? spn * PI * 2 : 0, spn > 0 || abs(sq) < .03 ? 0 : sq, p.inv > 1.45 && p.inv < 1.61 ? .75 : 0);
    c.restore();
  }
  if (p.punch > 0) for (let i = 0; i < 6; i++) seg(px + 14, p.y - 14, px + 14 + C(i * 1.05) * 9, p.y - 14 + S(i * 1.05) * 9, 2, i % 2 ? '#fff' : '#ffd23c');
  if (p.sh > .15) { const ca = C(p.aim), sa = S(p.aim), mx = px + 10 + ca * 15, my = p.y - p.so - 1 + sa * 15; disc(mx, my, 5, '#ff8a2c'); seg(mx, my, mx + ca * 11, my + sa * 11, 3, '#ffd23c'); B(mx - 1, my - 8, 2, 16, '#ffd23c'); B(mx - 7, my - 1, 14, 2, '#ffd23c'); disc(mx, my, 3, '#fff6c0'); seg(mx, my, mx + ca * 7, my + sa * 7, 1, '#fff'); }
  for (const b of hb) { const x = b.x - cam; seg(x, b.y, x - C(b.a) * 10, b.y - S(b.a) * 10, 2, '#ffe890'); B(x - 1, b.y - 1, 3, 3, '#fff'); GL.push([x, b.y, 10, '255,210,120', .55]); }
  for (const b of eb) { const x = b.x - cam; if (b.rk) { const a = Math.atan2(b.vy, b.vx); seg(x, b.y, x - C(a) * 7, b.y - S(a) * 7, 3, '#d8d8e0'); B(x - 2, b.y - 2, 4, 4, '#c02c38'); GL.push([x - C(a) * 9, b.y - S(a) * 9, 12, '255,170,60', .7]); } else { disc(x, b.y, 3, '#ff4a3c'); disc(x, b.y, 1, '#fff'); GL.push([x, b.y, 11, '255,70,50', .6]); } }
  if (heli) {
    const h = heli, x = rd(h.x), y = rd(h.y);
    c.save(); c.translate(x, y); c.rotate(h.d ? h.d * 2.5 : -.12 + S(h.t * 2) * .04); if (h.d) outlined(() => heliD(0, 0)); else lit(0, 0, () => heliD(0, 0), 0, 0, 0, 1); B(-48, -19, 106, 1, 'rgba(255,255,255,.3)'); if (h.hit > 0) { c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-16, -14, 50, 30); c.globalCompositeOperation = 'source-over'; } c.restore();
    if (!h.d && h.t > 2 && h.t < 14 && h.ft < .7 && h.n % 3 == 0 && t * 16 % 2 < 1) { c.strokeStyle = 'rgba(255,60,60,.75)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 22, y + 14); c.lineTo(px, p.y - 20); c.stroke(); }
    if (!h.d) for (let i = 0; i < h.hp; i++) B(x - 16 + i * 3, y - 28, 2, 3, '#ff4a3c');
  }
  for (const b of booms) { const k = b.t / .5, x = b.x - cam, r = b.r; if (k < .12) disc(x, b.y, r * (.5 + k * 5), '#fff'); else { for (let i = 0; i < 6; i++) { const a = i * 1.05 + b.x, d = r * (.3 + k * .7); disc(x + C(a) * d, b.y + S(a) * d * .7 - k * 14, r * (1 - k) * .75 + 1, k < .35 ? '#ffd23c' : k < .6 ? '#ff6a2c' : '#4a3640'); } if (k < .5) disc(x, b.y - k * 8, r * (.9 - k * 1.4), k < .3 ? '#fff6c0' : '#ffd23c'); } if (r > 20 && k < .6) for (let i = 0; i < 20; i++) { const a = i * PI / 10, d = r * (.6 + k * 2.4); B(x + C(a) * d, b.y + S(a) * d * .45, 2, 2, k < .3 ? '#fff6c0' : '#ffb04a'); } }
  for(const o of booms){const k=o.t*2;for(let i=0;i<9;i++){const a=i*2.4+o.x,r=o.r*(.3+k*1.1),x=o.x-cam+C(a)*r,y=o.y+S(a)*r*.8-k*16,z=rd(o.r*(1-k)*.55);if(z<1)continue;disc(x,y,z+1,'#692338');disc(x,y,z,k<.65?'#ff541a':'#995348');disc(x-1,y-1,z*.72,k<.55?'#ffcd24':'#d0825a');if(k<.38)disc(x-2,y-2,z*.52,'#fffbd8');seg(x,y,x+C(a)*z*1.9,y+S(a)*z*1.9,1,'#ffed6e')}}
  for (const a of parts) { const s = max(1, rd(a.s * a.l / a.m + .5)); B(a.x - cam, a.y, s, s, a.col); }
  for (const o of pops) txt(o.s, o.x - cam, o.y - o.t * 30, 12, o.t * 12 % 2 < 1 ? '#ffd23c' : '#fff', 'center');
  for (const l of lights) glow(l.x - cam, l.y, l.r, l.c, l.l / l.m * .75);
  for (const g of GL) glow(g[0], g[1], g[2], g[3], g[4]);
  c.restore();
  
  c.globalAlpha = 1 - fd; c.fillStyle = T.ab; c.fillRect(0, 205, W, 65);
  fg(T); if (fd) { c.globalAlpha = fd; c.fillStyle = T0.ab; c.fillRect(0, 205, W, 65); fg(T0); } c.globalAlpha = 1;
  if (p.st == 'zip' || p.boost > 0 || p.veh) for (let i = 0; i < 7; i++) B(rnd(0, W), rnd(0, H), rnd(20, 70), 1, 'rgba(255,255,255,.22)');
  c.drawImage(vig, 0, 0);
  if (started && !over && hp == 1) { c.fillStyle = 'rgba(255,0,40,' + (.04 + S(rt * 3) * .02) + ')'; c.fillRect(0, 0, W, H); }
  if (red > 0) { c.fillStyle = 'rgba(255,0,40,' + min(.5, red * 1.5) + ')'; c.fillRect(0, 0, W, H); }
  if (flash > 0) { c.fillStyle = 'rgba(255,240,200,' + min(.3, flash * 3) + ')'; c.fillRect(0, 0, W, H); }
  if (bar > .5) { c.fillStyle = '#05030a'; c.fillRect(0, 0, W, bar); c.fillRect(0, H - bar, W, bar); }
  if (cn > 0 && started) txt(cs, W / 2 + (cn > 2.1 ? (cn - 2.1) * 1500 : 0), 78, 26, t * 10 % 2 < 1 ? '#ff5a4a' : '#ffd23c', 'center');
  if (started) {
    const hy = rd(bar), ts = '' + total(), rw = max(70, ts.length * 12 + 14);
    for(const [x,w,h] of [[4,max(60,6+hp*16),combo>4?55:40],[W-rw-5,rw,43]]){B(x-2,hy+4,w+4,h-2,'#16132c');B(x,hy+2,w,h+2,'#16132c');B(x,hy+3,w,h-2,'#31294c');B(x,hy+3,w,1,'#756199');B(x+2,hy+4,8,1,'#b794b8');B(x,hy+h-1,w,2,'#211d39')}
    if(!over&&tf>0&&tf<.65&&cn<=0){c.globalAlpha=min(1,tf*8,(.65-tf)*10);txt(['PIRATE COVE','EMERALD JUNGLE','BURNING CHATEAU','FROSTLINE STATION'][th],240,60,16,'#ffda46','center');c.globalAlpha=1}
    for (let i = 0; i < hp; i++) outlined(() => heart(13 + i * 16, 11 + hy, '#ff4a6a'));
    outlined(() => gem(13, 30 + hy, '#2ed8f0', '#a8f8ff')); num('' + gc, 23, 36 + hy, 16, '#fff'); num(ts, W - 8, 19 + hy, 16, '#ffe890', 'right'); num('BEST ' + best, W - 8, 30 + hy, 8, '#ff9cc0', 'right'); num((max(0, p.x) / 20 | 0) + 'm', W - 8, 40 + hy, 8, '#c8b8e0', 'right'); if (combo > 4) num('x' + combo + '!', 23, 51 + hy, 12, '#ff9cc0');
    if (!over && !paused) outlined(() => { B(W / 2 - 9, 4 + hy, 18, 16, '#3a2a48'); B(W / 2 - 9, 4 + hy, 18, 2, '#6a5a80'); B(W / 2 - 4, 8 + hy, 3, 9, '#fff'); B(W / 2 + 2, 8 + hy, 3, 9, '#fff'); });
    if (touch && !over) { c.globalAlpha = .45; txt('FIRE', 50, 80, 12, '#fff', 'center'); txt('▼ SLIDE', 50, 235, 12, '#fff', 'center'); txt('JUMP ▲', W - 60, 235, 12, '#fff', 'center'); c.globalAlpha = 1; }
    if (over) { c.fillStyle = 'rgba(10,4,20,.55)'; c.fillRect(0, 0, W, H); txt('GAME OVER', W / 2, 105, 36, '#ff5a6a', 'center'); num('SCORE ' + total(), W / 2, 135, 16, '#fff', 'center'); num('BEST ' + best, W / 2, 155, 12, '#ffd23c', 'center'); if (over > 1 && t * 2 % 2 < 1.3) txt('TAP  or  SPACE  to  TRY  AGAIN', W / 2, 200, 12, '#fff', 'center'); }
  }
  if (!started || over) { c.fillStyle = 'rgba(10,4,20,.6)'; c.fillRect(4, H - 26, 62, 22); txt('MENU', 35, H - 10, 12, '#fff', 'center'); }
}
const KJ = ['Space', 'ArrowUp', 'KeyW', 'Enter'], KS = ['ArrowDown', 'KeyS'], KF = ['KeyX', 'KeyJ', 'KeyK', 'KeyZ', 'ControlLeft', 'ShiftLeft'], ptr = {};
addEventListener('keydown', e => {
  const k = e.code; if (KJ.includes(k) || KS.includes(k) || KF.includes(k)) e.preventDefault(); if (e.repeat) return;
  if (KJ.includes(k)) press(); else if (KS.includes(k)) { down = true; p.dn = .15; } else if (KF.includes(k)) { wake(); fire = true; }
  else if (k == 'KeyM') mute = !mute; else if (k == 'KeyP' || k == 'Escape') Dash.toggle(); else if (k == 'KeyF') { if (document.fullscreenElement) document.exitFullscreen(); else if (cv.requestFullscreen) cv.requestFullscreen(); }
});
addEventListener('keyup', e => { if (KS.includes(e.code)) down = false; if (KF.includes(e.code)) fire = false; });
cv.addEventListener('contextmenu', e => e.preventDefault());
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); const r = cv.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height; if (e.pointerType == 'touch') touch = true;
  if (!started && v*H < 36 && u*W > 412) { if (u*W < 446) mute=!mute; else if(document.fullscreenElement) document.exitFullscreen(); else if(cv.requestFullscreen) cv.requestFullscreen(); return; }
  if (over && u * W < 70 && v * H > H - 30) { started=false; reset(); return; }
  if (Dash.isOpen()) { if(v*H>168&&v*H<210&&abs(u-.5)<.14){paused=started=false;reset();return} Dash.resume(); wake(); return; }
  if (started && !over && abs(u - .5) < .05 && v < .16) { Dash.pause(); return; }
  if (started && !over && (e.button == 2 || (touch && u < .4 && v < .5))) { ptr[e.pointerId] = 1; fire = true; wake(); }
  else if (started && !over && touch && u < .4) { ptr[e.pointerId] = 2; down = true; p.dn = .15; }
  else press();
});
const up = e => { const k = ptr[e.pointerId]; delete ptr[e.pointerId]; if (k == 1) fire = false; if (k == 2) down = false; };
cv.addEventListener('pointerup', up);
cv.addEventListener('pointercancel', up);
let last = 0;
const autoPause = () => { if (started && !over) Dash.pause(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) autoPause(); });
addEventListener('blur', autoPause);
function frame(ts) { rt = ts / 1000; const dt = min(.033, (ts - last) / 1000 || 0); last = ts; if (started && !paused) { if (stop > 0) stop -= dt; else update(dt * (slo > 0 ? .35 : 1)); slo -= dt; } draw(); if(paused){B(0,0,W,H,'#100925b8');txt('PAUSED',240,113,38,'#ffe257','center');num('TAP OR SPACE TO RESUME',240,151,10,'#fff','center');num('MENU',240,194,16,'#ff85b0','center')} requestAnimationFrame(frame); }
reset();
Dash.init({
  id: 'rosie', name: 'Rosie Run',
  pause: () => { paused = true; fire = down = false; },
  resume: () => { paused = false; wake(); },
  playing: () => started && !over && !paused,
  save: () => best > 0 ? { best } : null,
  load: d => {
    const b = max(0, min(1e9, Math.floor(+d.best) || 0));
    if (b > best) { best = b; try { localStorage.setItem('rosieBest', best); } catch (e) {} }
    return true;
  }
});
requestAnimationFrame(frame);
