(() => {
const WK = typeof document === 'undefined';
const out = WK ? m => postMessage(m) : m => self.vdOut(m);
let cv, c, GRIT, fx, PD = 1, Q = 1, fq = .016, fn = 0, pst = -1, pz = null, sb = 0;
function mk(w, h) { if (WK) return new OffscreenCanvas(w, h); const e = document.createElement('canvas'); e.width = w; e.height = h; return e; }
const TAU = Math.PI * 2, PI = Math.PI;
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const mod = (a, n) => ((a % n) + n) % n;
const angTo = (a, b, t) => a + (((b - a) % TAU + TAU * 1.5) % TAU - PI) * t;
const RUN = 0, ROLL = 1, FALL = 2, RISE = 3, CHASE = 4, MIST = 5, NM = 6;
const DIR = [[-1, 0], [-1, 0], [0, -1], [0, 1], [-1, 0], [-1, 0]];
const SPD = [860, 960, 640, 500, 780, 700];
const NAME = ['RUN!', 'ROLL!', 'FALL!', 'FLY!', 'CHASE!', 'MIST!'];
const HINT = ['', '', '', '', 'DODGE! THEY GO BONK', 'TAP DOORS, NOT WEBS'];
const SKY = [
  [[26, 10, 58], [92, 26, 110], [224, 82, 128]],
  [[8, 20, 48], [30, 62, 104], [96, 150, 170]],
  [[30, 4, 20], [110, 14, 44], [236, 96, 60]],
  [[6, 8, 40], [34, 24, 110], [70, 190, 170]],
  [[20, 16, 44], [86, 58, 92], [232, 150, 92]],
  [[10, 8, 34], [44, 40, 104], [150, 150, 214]]
];
const STARS = Array.from({ length: 110 }, () => ({ x: Math.random(), y: Math.random(), s: rnd(.4, 1.6), p: rnd(0, 6) }));
const CLOUDS = Array.from({ length: 16 }, (_, i) => ({ x: Math.random(), y: Math.random(), s: rnd(.7, 1.6), l: i % 2 }));
const BLD = Array.from({ length: 9 }, (_, i) => ({ x: i * 100 + rnd(0, 30), w: rnd(46, 90), h: rnd(90, 300), r: Math.random() < .6 ? rnd(40, 110) : 0 }));
const LINES = Array.from({ length: 16 }, () => ({ x: Math.random(), y: Math.random(), l: rnd(60, 180) }));

let W, H, S, VW, VH, GY, L, R, CY, FY, DPR = 1;
let mode = CHASE, wt = [0, 0, 0, 0, 0, 0], sv = DIR[mode].slice(), modeT = 0, modeLen = 10, tr = 0, time = 0;
let ox = 0, oy = 0, score = 0, best = 0, streak = 0, ramp = 0, mult = 1, hudPop = 0;
let fire = 0, bolt = 0, inv = 0, shake = 0, flash = 0, banner = 0, started = false, nextSpawn = 500, spawnN = 0, bgFlash = 0, bgX = 0, last = 0;
let obs = [], picks = [], parts = [], junk = [], dash = -1, gap = 260, paused = false, pd = 0;
const mob = [{ k: 'zombie', v: 1, t: 1, d: 0 }, { k: 'wolf', v: 0, t: 3, d: 0 }, { k: 'zombie', v: 3, t: 5, d: 0 }];
const p = { x: 0, y: 0, vx: 0, vy: 0, rot: 0, g: 1, dir: 1, jumps: 0, ground: false, sq: 0, flap: 0 };
wt[mode] = 1;

function save() { const b = Math.floor(best); if (b !== sb) { sb = b; out(['b', b]); } }
function keep(a, f) { let n = 0; for (let i = 0; i < a.length; i++) { const e = a[i]; if (f(e)) a[n++] = e; } a.length = n; }
const here = e => !(e.dead || e.x < -260 || e.y < -300 || e.y > VH + 300);
const alive = e => e.l > 0;

function resize(w, h, d) {
  if (w) { W = w; H = h; PD = d || 1; }
  DPR = Math.min(PD, 2) * Q; fx = null;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  S = Math.min(H / 720, W / 420);
  VW = W / S; VH = H / S; GY = VH - 120; CY = 100; FY = VH - 100;
  const sw = Math.min(VW, 560);
  L = (VW - sw) / 2 + 36; R = (VW + sw) / 2 - 36;
}

let gemN = 0, gemT = 0, hs = 0, camY = 0, sdt = 1 / 60;
const sfx = {}, DEB = { door: '#c9793f', crate: '#e0a25a', beam: '#8a5632', sign: '#3fb6a8', tomb: '#b3abe0', ledge: '#9a90d4', zombie: '#a6e07e', pumpkin: '#ffb04a', wolf: '#b9a6d4', spider: '#8b5cf6', garlic: '#fffdf0', spire: '#7286d6', moon: '#ffd9a0', web: '#eef0ff', bat: '#5a2a8a' };
for (const k of ['jump', 'land', 'flip', 'side', 'flap', 'gem', 'smash', 'crash', 'fire', 'bolt', 'mode', 'dash', 'bonk']) sfx[k] = a => out(['s', k, a]);

function puff(x, y, n, col) {
  for (let i = 0; i < n; i++) { const s = i & 1 ? 1 : -1; parts.push({ x: x + s * rnd(4, 14), y: y - rnd(2, 8), vx: s * rnd(90, 300), vy: rnd(-70, -10), l: 1, d: rnd(2, 3), s: rnd(6, 11), col, k: 's', g: -160, t: 0 }); }
}

function boom(x, y, s, col) {
  if (col) burst(x, y, 5, col, 520, 'd');
  parts.push({ x, y, vx: 0, vy: -40, l: 1, d: 2.6, s, col: '', k: 'x', g: 0, t: 0 }, { x, y, vx: 0, vy: 0, l: 1, d: 3, s: s * 2.4, col: '#fff3c4', k: 'r', g: 0, t: 0 });
  for (let i = 0; i < 4; i++) { const a = rnd(0, TAU); parts.push({ x: x + Math.cos(a) * s * .55, y: y + Math.sin(a) * s * .55, vx: Math.cos(a) * 90, vy: Math.sin(a) * 90 - 80, l: 1 + i * .12, d: rnd(1.8, 2.6), s: s * rnd(.3, .5), col: '', k: 'x', g: 0, t: 0 }); }
  burst(x, y, 4, '#9a86a0', 240, 's'); burst(x, y, 6, ['#ff5c8a', '#ffe066', '#7dffb0', '#7fdcff'][Math.floor(rnd(0, 4))], 640, 'd');
}

function burst(x, y, n, col, sp, k) {
  for (let i = 0; i < n; i++) {
    const a = rnd(0, TAU), v = rnd(.3, 1) * (sp || 320);
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: rnd(1.2, 2.6), s: rnd(3, 8) * (k === 's' ? 2.5 : k === 'st' ? 2 : 1), col, k: k || 'c', g: k === 'd' || k === 'st' ? 1500 : k === 's' ? -260 : k ? 0 : 500, t: rnd(0, 6) });
  }
}

function press() {
  if (!started) { started = true; banner = 1.2; obs = []; picks = []; modeT = 0; nextSpawn = 500; }
  p.sq = 1;
  if (mode === RUN || mode === CHASE) {
    if (p.jumps < 2) {
      p.vy = p.jumps ? -1100 : -1250; p.jumps++; p.ground = false;
      burst(p.x, p.y + 40, 6, '#cdb7ff', 200); if (p.y > GY - 70) puff(p.x, GY, 4, '#cbb8d9'); else parts.push({ x: p.x, y: p.y + 34, vx: 0, vy: 0, l: 1, d: 4, s: 44, col: '#cdb7ff', k: 'r', g: 0, t: 0 }); sfx.jump(p.jumps > 1);
    }
  } else if (mode === ROLL) {
    p.g = -p.g; p.vy = p.g * 900; burst(p.x, p.y, 6, '#9be7ff', 220); sfx.flip();
  } else if (mode === FALL) {
    p.dir = -p.dir; p.vx = p.dir * 300; burst(p.x, p.y, 5, '#ffb199', 200); sfx.side();
  } else if (mode === MIST) doDash();
  else {
    p.vx = 620; p.flap = 1; burst(p.x - 20, p.y + 20, 5, '#a7ffd9', 200); sfx.flap();
  }
}

function switchMode() {
  let n = (mode + 1) % NM; if (started) do n = Math.floor(rnd(0, NM)); while (n === mode);
  obs.forEach(o => burst(o.x + o.w / 2, o.y + o.h / 2, 8, '#b48cff'));
  obs = []; picks = [];
  mode = n; modeT = 0; modeLen = rnd(9, 13); tr = 1; banner = 1.2; nextSpawn = started ? SPD[n] * .9 : 200;
  p.jumps = 1; p.ground = false; p.g = 1; p.dir = p.x < VW / 2 ? 1 : -1; p.sq = 1;
  if (n === RISE) p.vx = 500;
  if (n === RUN || n === CHASE) p.vy = -600;
  gap = 260; dash = -1; for (const m of mob) m.d = 0;
  if (n === ROLL) p.vy = -400;
  burst(p.x, p.y, 18, '#c084fc', 520, 'b'); flash = .35;
  for (let i = 0; i < 26; i++) parts.push({ x: rnd(0, VW), y: rnd(0, VH), vx: DIR[n][0] * rnd(500, 1100) + rnd(-90, 90), vy: DIR[n][1] * rnd(500, 1100) + rnd(-90, 90), l: 1, d: 1.1, s: 5, col: '#0d0518', k: 'b', g: 0, t: rnd(0, 6) });
  sfx.mode();
}

function crash() {
  const s = String(Math.floor(score));
  for (let i = 0; i < s.length; i++) parts.push({ x: VW / 2 + (i - s.length / 2) * 34 + 17, y: 62, vx: rnd(-220, 220), vy: rnd(-520, -200), l: 1, d: .7, s: 56, col: '#ff5a7a', k: 't', g: 1800, txt: s[i], t: rnd(-3, 3) });
  save(); score = 0; streak = 0; ramp = 0; inv = 1.6; shake = 1; flash = 1; bolt = 0;
  burst(p.x, p.y, 12, '#c084fc', 520, 'b'); boom(p.x, p.y, 80); hs = .12;
  if (mode === RUN || mode === CHASE) { p.vy = -700; p.ground = false; }
  if (mode === MIST) burst(p.x, p.y, 12, '#d9ccf5', 420, 's');
  sfx.crash();
}

function fling(o) {
  const x = o.x + o.w / 2, y = o.y + o.h / 2, up = mode === ROLL ? p.g : 1;
  o.dead = true; if (o.k === 'moon') { o.f = 1; o.dn = 0; }
  junk.push({ o, x, y, vx: DIR[mode][0] ? rnd(150, 900) : rnd(-600, 600), vy: -rnd(500, 1300) * up, r: 0, vr: rnd(-16, 16), l: 1.6 });
  if (junk.length > 30) junk.shift();
  boom(x, y, rnd(44, 60), DEB[o.k]); hs = .05;
  parts.push({ x, y: y - 20 * up, vx: rnd(-140, 140), vy: -380 * up, l: 1, d: 1.2, s: 46, col: '#ffe066', k: 't', g: 700 * up, txt: ['POW!', 'BAM!', 'BONK!', 'SPLAT!', 'WHAM!'][Math.floor(rnd(0, 5))], t: rnd(-.6, .6) });
  if (started) score += 25 * mult;
  shake = Math.max(shake, .4); hudPop = 1; sfx.smash();
}

function doDash() {
  if (dash > -.1) return;
  dash = .34; burst(p.x, p.y, 8, '#d9ccf5', 300, 's'); sfx.dash();
}

function bonk(o) {
  o.dead = true; boom(o.x + o.w / 2, o.y + o.h / 2, 50); gap -= 45; streak = 0; inv = .9; shake = Math.max(shake, .6); hs = .06; p.sq = -1; sfx.bonk();
  parts.push({ x: p.x, y: p.y - 70, vx: rnd(-80, 80), vy: -340, l: 1, d: 1.2, s: 44, col: '#ff8fb0', k: 't', g: 700, txt: 'OOF!', t: rnd(-.5, .5) });
  if (gap < 45) { crash(); gap = 260; for (const m of mob) m.d += 160; }
}

function mobHit(o) {
  const m = mob.shift();
  junk.push({ o: { k: m.k, x: 0, y: 0, w: 44, h: 100, t: m.t, v: m.v }, x: p.x - gap, y: GY - 60, vx: -rnd(150, 500), vy: -rnd(800, 1300), r: 0, vr: rnd(-16, 16), l: 1.6 });
  for (const q of mob) q.d += 46;
  m.d = 380; mob.push(m); fling(o); gap = Math.min(170, gap + 28);
}

function spawn(m) {
  spawnN++;
  const k0 = spawnN % 6 === 0 && fire <= 0 && bolt <= 0 ? (Math.random() < .5 ? 'fire' : 'bolt') : 'gem';
  const pk = (x, y, k) => picks.push({ x, y, k: k || 'gem', t: rnd(0, 6) });
  const t = rnd(0, 6);
  if (mode === RUN) {
    const x = VW + 80, lvl = Math.min(1, ramp / 40), r = started ? Math.random() : (spawnN % 5 + .5) / 5;
    const G = (kk, xx) => { const h = kk === 'tomb' ? 72 : 52; obs.push({ k: kk, x: xx, y: GY - h, w: 60, h, t: rnd(0, 6) }); };
    const Z = xx => obs.push({ k: 'zombie', x: xx, y: GY - 100, w: 44, h: 100, t: rnd(0, 6), v: Math.floor(rnd(0, 4)), vx: -70 });
    const B = (xx, yy, vx) => obs.push({ k: 'bat', x: xx, y: yy, y0: yy, w: 56, h: 34, t: rnd(0, 6), vx });
    let len = 60; const r2 = Math.random();
    if (r < .2) { len = 56 * (2 + Math.floor(rnd(0, 1.2 + lvl * 1.7))); for (let i = 0; i < len; i += 56) Z(x + i); }
    else if (r < .4) { len = rnd(150, 200 + lvl * 50); obs.push({ k: 'pit', x, y: GY, w: len, h: 100, t }); }
    else if (r < .6) { B(x + 200, GY - 86, -180); if (lvl > .4) B(x + 268, GY - 86, -180); }
    else if (r < .8) { G(Math.random() < .5 ? 'tomb' : 'pumpkin', x); for (let i = -1; i < 2; i++) B(x + i * 110, GY - 345, 0); }
    else if (r2 < .3) obs.push({ k: 'wolf', x: x + 160, y: GY - 92, w: 52, h: 92, t, vx: -230 });
    else if (r2 < .6) obs.push({ k: 'moon', x, y: -200, w: 96, h: 96, t, f: 0, fd: .55 * (x - p.x) / (m * SPD[0]) });
    else if (r2 < .76) Z(x); else G(Math.random() < .5 ? 'tomb' : 'pumpkin', x);
    pk(x + len / 2, GY - (r >= .6 && r < .8 ? 175 : 235), k0); pk(x - 80, GY - 110); pk(x + len + 80, GY - 110);
    nextSpawn = len + (rnd(640, 880) - lvl * 80) * m;
  } else if (mode === ROLL) {
    const top = Math.random() < .5, h = (FY - CY) * .5, x = VW + 80, ys = top ? FY - 44 : CY + 44;
    const crit = (xx, up) => {
      const kk = ['zombie', 'tomb', 'pumpkin', up ? 'spider' : 'zombie', 'wolf'][Math.floor(rnd(0, 5))], hh = kk === 'zombie' ? 100 : kk === 'tomb' ? 72 : kk === 'spider' ? 96 : kk === 'wolf' ? 92 : 52;
      obs.push({ k: kk, x: xx, y: up ? CY : FY - hh, w: kk === 'zombie' ? 44 : 60, h: hh, t: rnd(0, 6), v: Math.floor(rnd(0, 4)), fl: up && kk !== 'spider', sm: 1 });
    };
    if (Math.random() < .3) obs.push({ k: 'moon', x: x + 40, y: top ? CY + 4 : FY - 108, w: 104, h: 104, t, f: 1, vx: -140 });
    else obs.push({ k: top || Math.random() < .6 ? 'garlic' : 'spire', x, y: top ? CY : FY - h, w: 74, h, t, fl: top });
    for (let i = 0, n = 2 + Math.floor(rnd(0, 3)); i < n; i++) crit(x - 110 + i * 84 + rnd(-12, 12), !top);
    crit(x - rnd(280, 380), top); crit(x + rnd(260, 340), Math.random() < .5);
    pk(x + 35, ys, k0); pk(x - 90, ys); pk(x + 160, ys);
    nextSpawn = rnd(620, 880) * m;
  } else if (mode === FALL) {
    const left = Math.random() < .5, w = (R - L) * .56, y = VH + 80, xs = left ? R - 70 : L + 70;
    if (Math.random() < .25) obs.push({ k: 'wolf', x: left ? L : R - 92, y, w: 92, h: 56, left, t, rot: left ? 1 : -1 });
    else {
      const tg = { k: 'ledge', x: left ? L : R - w, y, w, h: 40, left, t }; obs.push(tg);
      if (Math.random() < .22) obs.push({ k: 'moon', x: left ? L + 8 : R - 112, y: -200, w: 104, h: 104, left, t, f: 1, dn: 300, tg });
    }
    pk(xs, y + 20, k0); pk(xs, y - 90); pk(xs, y + 130);
    nextSpawn = rnd(500, 700) * m;
  } else if (mode === RISE) {
    const gw = 240, gx = rnd(L + 10, R - gw - 10), y = -80;
    obs.push({ k: 'beam', x: L, y, w: gx - L, h: 36, t }, { k: 'beam', x: gx + gw, y, w: R - gx - gw, h: 36, t, rt: 1 });
    if (Math.random() < .35) obs.push({ k: 'bat', x: rnd(L + 20, R - 80), y: y - 200, y0: y - 200, w: 56, h: 34, t, vx: Math.random() < .5 ? 150 : -150, pt: 1 });
    pk(gx + gw / 2, y + 18, k0); pk(gx + gw / 2, y - 110); pk(gx + gw / 2, y + 150);
    nextSpawn = rnd(400, 520) * m;
  } else if (mode === CHASE) {
    const x = VW + 80, r = Math.random(), sg = r < .38, h = r < .7 ? 56 : 104, lo = sg ? 62 : 110;
    if (sg) obs.push({ k: 'sign', x, y: GY - 250, w: 96, h: 116, t });
    else obs.push({ k: 'crate', x, y: GY - h, w: 60, h, t });
    pk(x + 30, GY - (sg ? 62 : 235), k0); pk(x - 90, GY - lo); pk(x + 150, GY - lo);
    nextSpawn = rnd(560, 800) * m;
  } else {
    const x = VW + 80, r = Math.random();
    const D = xx => obs.push({ k: 'door', x: xx, y: GY - 216, w: 64, h: 216, t: rnd(0, 6) });
    const B = xx => obs.push({ k: 'web', x: xx, y: GY - 226, w: 90, h: 226, t: rnd(0, 6) });
    let len = 0;
    if (r < .3) D(x); else if (r < .55) B(x); else if (r < .78) { B(x); len = 540 * m; D(x + len); } else { D(x); len = 300 * m; B(x + len); }
    pk(x - 120, GY - 100, k0); pk(x + len + 200, GY - 100);
    nextSpawn = len + rnd(620, 820) * m;
  }
}

function updPlayer(dt) {
  const ax = Math.max(120, VW * .3), k = Math.min(1, dt * 6), lo = L + 24, hi = R - 24;
  let target = 0;
  if (mode === RUN || mode === CHASE) {
    p.x += ((mode === CHASE ? Math.max(150, VW * .4) : ax) - p.x) * k; p.vy += 4600 * dt; p.y += p.vy * dt;
    if (p.y >= GY - 52) {
      if (!p.ground) { p.sq = -1; sfx.land(); puff(p.x, GY, 6, '#cbb8d9'); }
      p.y = GY - 52; p.vy = 0; p.ground = true; p.jumps = 0;
    }
    target = p.ground ? .12 : clamp(p.vy / 2600, -.45, .5);
    p.rot = angTo(p.rot, target, Math.min(1, dt * 12));
  } else if (mode === ROLL) {
    p.x += (ax - p.x) * k; p.vy += p.g * 5200 * dt; p.y += p.vy * dt;
    if (p.y > FY - 30) { if (p.vy > 600) { p.sq = -1; burst(p.x, FY, 5, '#9bb8ff', 160); } p.y = FY - 30; p.vy = 0; }
    if (p.y < CY + 30) { if (p.vy < -600) { p.sq = -1; burst(p.x, CY, 5, '#9bb8ff', 160); } p.y = CY + 30; p.vy = 0; }
    p.rot += 13 * dt * p.g;
  } else if (mode === MIST) {
    p.x += (ax + (dash > 0 ? 90 : 0) - p.x) * Math.min(1, dt * (dash > 0 ? 14 : 5));
    p.y += (GY - 96 + Math.sin(time * 4) * 10 - p.y) * k; p.vy = 0; p.ground = false;
    p.rot = angTo(p.rot, dash > 0 ? .45 : .08, Math.min(1, dt * 10));
  } else {
    const fall = mode === FALL;
    p.y += ((fall ? VH * .3 : VH * .68) - p.y) * k;
    if (fall) p.vx += (p.dir * 950 - p.vx) * Math.min(1, dt * 10); else p.vx -= 1700 * dt;
    p.x += p.vx * dt;
    const tx = clamp(p.x, lo, hi);
    if (tx !== p.x) { p.x += (tx - p.x) * (tr > 0 && Math.abs(tx - p.x) > 24 ? Math.min(1, dt * 10) : 1); if (!fall) p.vx = Math.max(p.vx, 0); }
    target = fall ? PI + Math.sin(time * 7) * .45 - p.vx / 2400 : clamp(p.vx / 1400, -.5, .5);
    p.rot = angTo(p.rot, target, Math.min(1, dt * (fall ? 5 : 10)));
  }
}

function hitRect(o, r) {
  const cx = clamp(p.x, o.x, o.x + o.w), cy = clamp(p.y - 6, o.y, o.y + o.h);
  return (p.x - cx) ** 2 + (p.y - 6 - cy) ** 2 < r * r;
}

function update(dt) {
  time += dt;
  const v = SPD[mode] * (1 + Math.min(.6, ramp * .012)) * (fire > 0 ? 1.25 : 1) * (started ? 1 : .8) * (DIR[mode][0] ? clamp(VW / 1000, .6, 1) : 1) * (mode === MIST && dash > 0 ? 1.9 : 1);
  for (let i = 0; i < NM; i++) wt[i] += ((i === mode ? 1 : 0) - wt[i]) * Math.min(1, dt * 4);
  for (let i = 0; i < 2; i++) sv[i] += (DIR[mode][i] - sv[i]) * Math.min(1, dt * 3.5);
  ox += sv[0] * v * dt; oy += sv[1] * v * dt;
  p.sv = (p.sv || 0) + (-p.sq * 300 - p.sv * 14) * dt; p.sq += p.sv * dt; p.flap *= Math.exp(-dt * 6); hudPop *= Math.exp(-dt * 10);
  shake = Math.max(0, shake - dt * 2.5); flash = Math.max(0, flash - dt * 3); bgFlash = Math.max(0, bgFlash - dt * 4);
  fire -= dt; bolt -= dt; inv -= dt; tr -= dt; banner -= dt; dash -= dt;
  gap += (105 - gap) * Math.min(1, dt * .6); for (const m of mob) m.d *= Math.exp(-dt * 2.5);
  if (Math.random() < dt * (.3 * wt[1] + (bolt > 0 ? 1 : 0))) { bgFlash = 1; bgX = rnd(0, VW); }
  updPlayer(dt);
  if (!started) {
    const n = obs.find(o => !o.sm && o.x + o.w > p.x && o.x - p.x < (mode === ROLL ? 330 : 170)), b = obs.find(o => o.y > p.y);
    if (n && (mode === RUN || mode === CHASE) && p.ground && n.y > GY - 150) { p.vy = -1250; p.ground = false; p.jumps = 1; }
    if (n && mode === ROLL && (n.y < VH / 2 - 9) === (p.g < 0)) { p.g = -p.g; p.vy = p.g * 900; }
    if (b && mode === FALL && b.y - p.y < 380 && b.left !== (p.dir > 0)) p.dir = -p.dir;
    if (mode === RISE && p.x < VW / 2 - 30 && p.vx < 0) { p.vx = 620; p.flap = 1; }
    if (n && mode === MIST && n.k === 'door' && n.x - p.x < 110) doDash();
  }
  {
    modeT += dt; if (started) { ramp += dt; streak += dt; }
    mult = 1 + Math.min(4, Math.floor(streak / 8));
    if (started) score += dt * 15 * mult;
    if (modeT > (started ? modeLen : 5)) switchMode();
    nextSpawn -= v * dt;
    if (nextSpawn <= 0) spawn(v / SPD[mode]);
  }
  const dx = DIR[mode][0] * v * dt, dy = DIR[mode][1] * v * dt;
  for (const o of obs) {
    if (o.dead) continue;
    o.x += dx + (o.vx || 0) * dt; o.y += dy;
    if (o.k === 'bat') { o.y0 += dy; o.y = o.y0 + Math.sin(time * 6 + o.t) * 10; if (o.pt && (o.x < L || o.x + o.w > R)) o.vx = (o.x < L ? 1 : -1) * Math.abs(o.vx); }
    if (o.k === 'moon') {
      if (o.f < 1) { o.f += dt / o.fd; o.y = GY - o.h - (1 - Math.min(1, o.f) ** 2) * (GY + 110); if (o.f >= 1) { shake = Math.max(shake, .7); burst(o.x + o.w / 2, GY, 10, '#cbb8d9', 420, 's'); sfx.smash(); } }
      if (o.dn) { o.y += o.dn * dt - dy; const l = o.tg; if (l.y < o.y + o.h - 16) { if (!l.dead) fling(l); fling(o); } }
    }
    if (o.dead) continue;
    if (mode === CHASE && o.x < p.x - gap + 16 && mob[0].d < 40) { mobHit(o); continue; }
    if (o.k === 'pit' ? p.ground && fire <= 0 && p.x > o.x + 14 && p.x < o.x + o.w - 14 : hitRect(o, o.sm ? 30 : o.k === 'web' ? 4 : 20)) {
      if (fire > 0) {
        fling(o);
        hudPop = 1;
      } else if (o.sm || (o.k === 'door' && dash > 0)) { fling(o); dash = Math.min(dash, .05); }
      else if (o.k === 'web' && dash <= 0) {
        if (!o.ok && started) { o.ok = time; score += 15 * mult; hudPop = 1; sfx.gem(5); parts.push({ x: p.x, y: p.y - 70, vx: rnd(-60, 60), vy: -300, l: 1, d: 1.1, s: 40, col: '#bfe3ff', k: 't', g: 500, txt: 'SNEAKY!', t: rnd(-.4, .4) }); }
      } else if (inv <= 0 && started) { if (mode === CHASE) bonk(o); else crash(); }
    }
  }
  for (const q of picks) {
    q.x += dx; q.y += dy;
    const ex = p.x - q.x, ey = p.y - 10 - q.y, d = Math.hypot(ex, ey);
    if (bolt > 0 && d < 340 && d > 1) { q.x += ex / d * 950 * dt; q.y += ey / d * 950 * dt; }
    if (d < 48 && started) {
      q.dead = true; hudPop = 1;
      if (q.k === 'gem') { score += 10 * mult * (bolt > 0 ? 2 : 1); gemN = time - gemT < 1.2 ? Math.min(gemN + 1, 8) : 0; gemT = time; sfx.gem(gemN); burst(q.x, q.y, 5, ['#ff6b9a', '#ffe066', '#7dffb0', '#7fdcff'][gemN % 4], 380, 'st'); parts.push({ x: q.x, y: q.y, vx: 0, vy: 0, l: 1, d: 2.4, s: 12, col: '#ff3b6b', k: 'h', g: 0, t: 0 }); }
      else if (q.k === 'fire') { fire = 6; shake = .5; burst(q.x, q.y, 24, '#ff8a00', 520); sfx.fire(); }
      else { bolt = 7; flash = .7; bgFlash = 1; burst(q.x, q.y, 24, '#9be7ff', 520); sfx.bolt(); }
    }
  }
  keep(obs, here); keep(picks, here);
  if (score > best) best = score;
  const tc = fire > 0 ? (Math.random() < .5 ? '#ff8a00' : '#ffd24a') : bolt > 0 ? '#9be7ff' : Math.random() < .5 ? '#b388ff' : '#ff5c8a';
  for (let i = 0; i < (fire > 0 ? 3 : 1); i++) parts.push({ x: p.x + rnd(-14, 14), y: p.y + rnd(-20, 24), vx: sv[0] * v * .5 + rnd(-60, 60), vy: sv[1] * v * .5 + rnd(-60, 60) - (fire > 0 ? 120 : 0), l: 1, d: rnd(1.8, 3.2), s: fire > 0 ? rnd(8, 16) : rnd(3, 7), col: tc, k: 'c', g: 0, t: 0 });
  if (mode === CHASE && Math.random() < dt * 14) puff(p.x - gap - rnd(0, 90), GY, 1, '#8d86ad');
  if (mode === MIST && Math.random() < dt * (dash > 0 ? 70 : 14)) parts.push({ x: p.x - 18, y: p.y + rnd(-10, 44), vx: -v * .35, vy: rnd(-30, 30), l: 1, d: 2, s: rnd(5, 9), col: '#d9ccf5', k: 's', g: -80, t: 0 });
  if ((mode === RUN || mode === CHASE) && p.ground && Math.random() < dt * 30) parts.push({ x: p.x - 10, y: GY - 4, vx: -v * .4, vy: rnd(-120, -20), l: 1, d: 3, s: rnd(3, 6), col: '#8f6fd0', k: 'c', g: 0, t: 0 });
  for (const q of parts) { q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt * q.d; }
  keep(parts, alive);
  for (const j of junk) { j.vy += 2400 * dt; j.x += j.vx * dt; j.y += j.vy * dt; j.r += j.vr * dt; j.l -= dt; }
  keep(junk, alive);
  if (parts.length > 420) parts.splice(0, parts.length - 420);
}

let OL = 0;
const INK = '#1a0b22';
const LIVE = { zombie: [9, .05], pumpkin: [14, .08], tomb: [5, .04], garlic: [6, .025], spider: [5, .05], wolf: [11, .04], crate: [10, .04] };
const bang = (x, y) => { c.fillStyle = '#ffe066'; c.font = '60px Creepster, fantasy'; c.textAlign = 'center'; c.globalAlpha = .55 + .45 * Math.sin(time * 30); c.fillText('!', x, y); c.globalAlpha = 1; };
const gc = mk(128, 128);
{
  const g = gc.getContext('2d');
  for (let i = 0; i < 900; i++) { g.fillStyle = i % 3 ? 'rgba(0,0,0,' + rnd(.05, .22) + ')' : 'rgba(255,240,220,' + rnd(.04, .14) + ')'; g.fillRect(rnd(0, 128), rnd(0, 128), rnd(1, 3), rnd(1, 3)); }
  g.strokeStyle = 'rgba(0,0,0,.2)';
  for (let i = 0; i < 16; i++) { const x = rnd(0, 128), y = rnd(0, 128); g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd(-14, 14), y + rnd(4, 18)); g.stroke(); }
}
const grit = (x, y, w, h, sx, sy, a) => { c.save(); c.globalAlpha = a; c.translate(sx, sy); c.fillStyle = GRIT; c.fillRect(x - sx, y - sy, w, h); c.restore(); };
const fin = k => { c.fill(); if (OL && k && c.fillStyle[0] !== 'r') { const s = c.strokeStyle, w = c.lineWidth; c.strokeStyle = INK; c.lineWidth = OL; c.lineJoin = 'round'; c.stroke(); c.strokeStyle = s; c.lineWidth = w; } };
const star = (x, y, r) => poly(x, y - r, x + r * .3, y - r * .3, x + r, y, x + r * .3, y + r * .3, x, y + r, x - r * .3, y + r * .3, x - r, y, x - r * .3, y - r * .3);
const lg = (x0, y0, x1, y1, a, b) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
let LX = -.66, LY = -.75, JK = 0;
const lit = (r, sx, sy) => { const a = -2.29 - (r || 0); LX = Math.cos(a) * (sx || 1); LY = Math.sin(a) * (sy || 1); };
const look = x => 2 + clamp((p.x - x) / 120, -1, 1) * 3.5;
const shd = (x, y, rx, ry, rot) => {
  if (!OL || rx < 16 || ry < 12 || c.fillStyle[0] === 'r') return;
  const a = Math.atan2(-LY, -LX);
  c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(rx, ry);
  c.fillStyle = 'rgba(24,6,62,.3)'; c.beginPath(); c.arc(0, 0, .94, a - 1.75, a + 1.75); c.quadraticCurveTo(-LX * 1.2, -LY * 1.2, Math.cos(a - 1.75) * .94, Math.sin(a - 1.75) * .94); c.fill();
  c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(LX * .52, LY * .52, .3, .15, a + PI / 2, 0, TAU); c.fill();
  c.restore();
};
const rsh = (x, y, w, h) => {
  if (!OL || w < 20 || h < 20 || c.fillStyle[0] === 'r') return;
  const d = Math.min(w, h) * .2, f = c.fillStyle;
  c.fillStyle = 'rgba(24,6,62,.28)'; c.fillRect(LX > 0 ? x + 2 : x + w - d - 2, y + 2, d, h - 4); c.fillRect(x + 2, LY > 0 ? y + 2 : y + h - d - 2, w - 4, d);
  c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(x + 3, LY > 0 ? y + h - 6 : y + 3, w - 6, 3);
  c.fillStyle = f;
};
const shadow = (x, y, r, a) => { if (JK) return; a = a || 1; c.fillStyle = 'rgba(8,2,26,' + .2 * a + ')'; ell(x - LX * r * .7, y + 2, r * 1.4, r * .2); c.fillStyle = 'rgba(8,2,26,' + .36 * a + ')'; ell(x - LX * r * .15, y + 1, r * .95, r * .17); };
const circ = (x, y, r) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fin(r > 4.5); shd(x, y, r, r); };
const ell = (x, y, rx, ry, rot) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot || 0, 0, TAU); fin(rx > 5 && ry > 3); shd(x, y, rx, ry, rot); };
const line = (a, b, d, e) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); if (OL && c.lineWidth > 6) { const s = c.strokeStyle, w = c.lineWidth; c.strokeStyle = INK; c.lineWidth = w + OL * 1.6; c.stroke(); c.strokeStyle = s; c.lineWidth = w; } c.stroke(); };
const poly = (...q) => { let a = 1e9, b = -1e9, d = 1e9, e = -1e9; c.beginPath(); c.moveTo(q[0], q[1]); for (let i = 0; i < q.length; i += 2) { c.lineTo(q[i], q[i + 1]); a = Math.min(a, q[i]); b = Math.max(b, q[i]); d = Math.min(d, q[i + 1]); e = Math.max(e, q[i + 1]); } c.closePath(); fin(b - a > 11 && e - d > 11); };
const rr = (x, y, w, h, r) => { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); fin(1); rsh(x, y, w, h); };

function glow(x, y, r, rgb, a) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
  c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over';
}

function bat(x, y, s, f, col) {
  const w = Math.sin(f) * 9;
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; const ol = OL; OL = ol / s;
  poly(0, -3, -9, -6 + w * .4, -19, -9 + w, -14, 0 + w * .6, -8, 1, -4, 5, 0, 3, 4, 5, 8, 1, 14, 0 + w * .6, 19, -9 + w, 9, -6 + w * .4);
  poly(-4, -3, -3, -9, 0, -4, 3, -9, 4, -3); OL = ol;
  c.restore();
}

function heart(x, y, s) {
  c.beginPath(); c.moveTo(x, y + s);
  c.bezierCurveTo(x - s * 1.7, y - s * .2, x - s * .7, y - s * 1.4, x, y - s * .4);
  c.bezierCurveTo(x + s * .7, y - s * 1.4, x + s * 1.7, y - s * .2, x, y + s); fin(s > 5);
}

function skyline(par, col, sc, base, win, hz) {
  const per = 900 * sc, gr = lg(0, base - 300 * sc, 0, base + 40, col, hz);
  for (let x0 = mod(ox * par, per) - per; x0 < VW; x0 += per) for (const b of BLD) {
    const x = x0 + b.x * sc, w = b.w * sc, h = b.h * sc;
    c.fillStyle = gr; c.fillRect(x, base - h, w, h + 700); c.fillStyle = 'rgba(255,170,140,.14)'; c.fillRect(x, base - h, 6 * sc, h + 700); c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(x + w - 9 * sc, base - h, 9 * sc, h + 700); c.fillStyle = gr;
    if (b.r) { poly(x - 6, base - h, x + w / 2, base - h - b.r * sc, x + w + 6, base - h); c.fillStyle = 'rgba(255,170,140,.16)'; poly(x - 6, base - h, x + w / 2, base - h - b.r * sc, x + w / 2, base - h); }
    else for (let i = 0; i < 3; i++) c.fillRect(x + i * w * .4, base - h - 12, w * .2, 12);
    if (win) { c.fillStyle = 'rgba(255,214,107,' + (.6 + .3 * Math.sin(time * 3 + b.x)) + ')'; for (let i = 0; i < 3; i++) c.fillRect(x + w / 2 - 5, base - h + 24 + i * 52, 10, 18); }
  }
}

function wall(x0, w, e) {
  c.fillStyle = lg(x0, 0, x0 + w, 0, e > 0 ? '#0d0620' : '#2f1d5c', e > 0 ? '#2f1d5c' : '#0d0620'); c.fillRect(x0, -40, w, VH + 80);
  grit(x0, -40, w, VH + 80, 0, mod(oy, 128), 1);
  c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 3; c.beginPath();
  for (let y = mod(oy, 56) - 56; y < VH; y += 56) {
    const row = Math.round((y - oy) / 56);
    c.moveTo(x0, y); c.lineTo(x0 + w, y);
    for (let x = x0 + (row & 1 ? 40 : 0); x < x0 + w; x += 80) { c.moveTo(x, y); c.lineTo(x, y + 56); }
  }
  c.stroke();
  if (w > 110) for (let y = mod(oy, 56) - 56; y < VH; y += 56) {
    if (mod(Math.round((y - oy) / 56), 6)) continue;
    const wx = e > 0 ? x0 + w - 80 : x0 + 80;
    glow(wx, y + 30, 80, '255,190,80', .5);
    c.fillStyle = '#ffd978'; c.beginPath(); c.arc(wx, y + 20, 15, PI, 0); c.rect(wx - 15, y + 20, 30, 30); c.fill();
    c.fillStyle = '#2a1648'; c.fillRect(wx - 1.5, y + 6, 3, 44); c.fillRect(wx - 15, y + 26, 30, 3);
  }
  c.fillStyle = '#7d5ad6'; c.fillRect(e > 0 ? x0 + w - 5 : x0, -40, 5, VH + 80);
}

function fog(a, sp, y) {
  c.fillStyle = 'rgba(214,226,255,' + a + ')';
  for (let i = 0; i < 5; i++) ell(mod(i * 330 + ox * sp + time * 26, VW + 640) - 320, y - (i % 3) * 64, 270, 30 + (i % 2) * 16);
}

function street(w) {
  const gy = GY + (1 - w) * 320;
  for (let x = mod(ox * .3, 150) - 150; x < VW; x += 150) {
    const i = mod(Math.round((x - ox * .3) / 150), 7), h = 210 + (i * 5 % 4) * 34;
    c.fillStyle = i & 1 ? '#1d1533' : '#261b42'; c.fillRect(x, gy - h, 151, h + 10);
    c.fillStyle = '#120c24'; poly(x - 6, gy - h, x + 75, gy - h - 60, x + 156, gy - h);
    c.fillRect(x + 104, gy - h - 74, 22, 60); c.fillRect(x + 100, gy - h - 80, 30, 8);
    c.fillStyle = 'rgba(255,170,140,.12)'; c.fillRect(x, gy - h, 5, h); poly(x - 6, gy - h, x + 75, gy - h - 60, x + 75, gy - h); c.fillStyle = 'rgba(0,0,0,.26)'; c.fillRect(x + 142, gy - h, 9, h);
    c.fillStyle = 'rgba(255,205,120,' + (.55 + .25 * Math.sin(time * 2 + i * 2)) + ')';
    for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) if ((i + r * 2 + q) % 5) { const wx = x + 34 + q * 62, wy = gy - h + 34 + r * 62; c.beginPath(); c.arc(wx + 11, wy, 11, PI, 0); c.rect(wx, wy, 22, 26); c.fill(); }
  }
  fog(.05 + .08 * wt[5], .8, gy - 20);
  c.strokeStyle = '#0d0818'; c.lineWidth = 3; c.beginPath();
  for (let x = mod(ox * .6, 26) - 26; x < VW; x += 26) { c.moveTo(x, gy); c.lineTo(x, gy - 44); }
  c.moveTo(0, gy - 36); c.lineTo(VW, gy - 36); c.stroke();
  for (let x = mod(ox * .6, 380) - 380; x < VW + 60; x += 380) {
    const lx = x + 200;
    glow(lx, gy - 232, 150, '255,190,90', .45);
    c.fillStyle = '#0d0818'; c.fillRect(lx - 4, gy - 214, 8, 214); c.fillRect(lx - 11, gy - 14, 22, 14); c.fillRect(lx - 20, gy - 196, 40, 5);
    poly(lx - 15, gy - 214, lx - 10, gy - 250, lx + 10, gy - 250, lx + 15, gy - 214); poly(lx - 14, gy - 250, lx, gy - 266, lx + 14, gy - 250);
    c.fillStyle = '#ffe9a8'; poly(lx - 9, gy - 219, lx - 6, gy - 246, lx + 6, gy - 246, lx + 9, gy - 219);
  }
  c.fillStyle = lg(0, gy, 0, VH, '#55506e', '#15122a'); c.fillRect(-40, gy, VW + 80, VH - gy + 340);
  c.fillStyle = 'rgba(255,255,255,.07)';
  for (let r = 0; r < 3; r++) for (let x = mod(ox, 52) - 52 - (r & 1) * 26; x < VW; x += 52) rr(x, gy + 24 + r * 30, 46, 24, 9);
  grit(-40, gy, VW + 80, VH - gy + 340, mod(ox, 128), 0, 1);
  c.fillStyle = lg(0, gy, 0, gy + 16, '#b9b2d6', '#6f688f'); c.fillRect(-40, gy, VW + 80, 16);
  c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(-40, gy + 16, VW + 80, 6);
  const cg = lg(0, gy - 226, 0, gy + 24, 'rgba(255,200,120,.26)', 'rgba(255,200,120,0)'), rg = lg(0, gy + 18, 0, gy + 116, 'rgba(255,216,150,.3)', 'rgba(255,216,150,0)');
  for (let x = mod(ox * .6, 380) - 380; x < VW + 60; x += 380) {
    const lx = x + 200;
    c.fillStyle = cg; poly(lx - 9, gy - 226, lx + 9, gy - 226, lx + 96, gy + 24, lx - 96, gy + 24);
    c.save(); c.translate(lx, gy + 34); c.scale(1, .22); glow(0, 0, 180, '255,190,100', .5); c.restore();
    c.fillStyle = rg; c.fillRect(lx - 5, gy + 18, 10, 98);
  }
  c.fillStyle = INK; c.fillRect(-40, gy - 2, VW + 80, 4);
}

function drawBG() {
  const col = i => { let r = 0, g = 0, b = 0; for (let m = 0; m < NM; m++) { const s = SKY[m][i], w = wt[m]; r += s[0] * w; g += s[1] * w; b += s[2] * w; } return 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(b) + ')'; };
  const g = c.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, col(0)); g.addColorStop(.55, col(1)); g.addColorStop(1, col(2));
  c.fillStyle = g; c.fillRect(-40, -40, VW + 80, VH + 80);
  c.fillStyle = '#fff';
  for (const s of STARS) { c.globalAlpha = .35 + .65 * Math.abs(Math.sin(time * 2 + s.p)); c.fillRect(mod(s.x * VW + ox * .02 * s.s, VW), mod(s.y * VH + oy * .02 * s.s, VH), s.s * 1.7, s.s * 1.7); }
  c.globalAlpha = 1;
  const mx = Math.max(118, VW * .27) + sv[0] * 20, my = VH * .25 - sv[1] * 50;
  glow(mx, my, 330, '255,190,220', .38);
  c.fillStyle = 'rgba(255,200,225,.05)'; circ(mx, my, 152); circ(mx, my, 118);
  if (!obs.some(o => o.k === 'moon')) {
  c.fillStyle = 'rgb(255,' + (244 - 110 * wt[2] | 0) + ',' + (205 - 120 * wt[2] | 0) + ')'; circ(mx, my, 84);
  c.strokeStyle = INK; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(mx, my, 84, 0, TAU); c.stroke();
  c.fillStyle = 'rgba(120,70,140,.25)'; circ(mx - 50, my - 44, 12); circ(mx + 44, my - 46, 16); circ(mx + 4, my + 64, 9);
  c.fillStyle = INK; ell(mx - 26, my - 8, 7, mod(time, 4) < .15 ? 1.5 : 11); ell(mx + 26, my - 8, 7, mod(time, 4) < .15 ? 1.5 : 11);
  c.beginPath(); c.arc(mx, my + 8, 30, .15 * PI, .85 * PI); c.stroke();
  c.fillStyle = 'rgba(255,110,160,.5)'; circ(mx - 50, my + 16, 11); circ(mx + 50, my + 16, 11);
  }
  if (bgFlash > .05) {
    c.fillStyle = 'rgba(200,220,255,' + bgFlash * .22 + ')'; c.fillRect(-40, -40, VW + 80, VH + 80);
    c.strokeStyle = 'rgba(255,255,255,' + bgFlash + ')'; c.lineWidth = 4; c.beginPath();
    let x = bgX, y = 0; c.moveTo(x, y);
    while (y < VH * .6) { x += rnd(-45, 45); y += rnd(30, 70); c.lineTo(x, y); }
    c.stroke();
  }
  for (let i = 0; i < 5; i++) bat(mod(i * 397 + time * (60 + i * 22) + ox * .1, VW + 200) - 100, VH * (.1 + .08 * i) + Math.sin(time * 2 + i) * 20, 1 + i * .18, time * 14 + i, '#0d0518');
  for (const cl of CLOUDS) {
    const pr = cl.l ? .35 : .18, s = cl.s, X = mod(cl.x * (VW + 500) + ox * pr, VW + 500) - 250, Y = mod(cl.y * (VH + 300) + oy * pr, VH + 300) - 150;
    c.fillStyle = cl.l ? 'rgba(14,6,34,.55)' : 'rgba(80,40,110,.32)';
    ell(X, Y, 110 * s, 34 * s); ell(X - 60 * s, Y + 12 * s, 70 * s, 26 * s); ell(X + 64 * s, Y + 10 * s, 80 * s, 28 * s);
    c.strokeStyle = 'rgba(255,200,228,' + (cl.l ? .3 : .2) + ')'; c.lineWidth = 3 * s; c.beginPath(); c.ellipse(X, Y, 108 * s, 32 * s, 0, PI * 1.08, PI * 1.62); c.stroke(); c.beginPath(); c.ellipse(X - 60 * s, Y + 12 * s, 68 * s, 24 * s, 0, PI * .98, PI * 1.22); c.stroke();
  }
  const hw = wt[0] + wt[1], vw = wt[2] + wt[3];
  if (hw > .02) {
    skyline(.12, '#2a1552', .8, GY + 10 + (1 - hw) * 500 + wt[1] * 120, false, '#6b3c92');
    skyline(.28, '#150a30', 1.1, GY + 40 + (1 - hw) * 600 + wt[1] * 160, true, '#3b1f63');
  }
  if (wt[0] > .02) {
    const gy = GY + (1 - wt[0]) * 300; fog(.07 * wt[0], .45, gy - 26);
    c.strokeStyle = '#0d0518'; c.lineWidth = 4;
    for (let x = mod(ox * .7, 46) - 46; x < VW; x += 46) { line(x, gy, x, gy - 48); c.fillStyle = '#0d0518'; poly(x - 5, gy - 46, x, gy - 60, x + 5, gy - 46); }
    line(0, gy - 30, VW, gy - 30);
    c.fillStyle = lg(0, gy, 0, VH, '#6b3fa0', '#1a0b2e'); c.fillRect(-40, gy, VW + 80, VH - gy + 340);
    grit(-40, gy, VW + 80, VH - gy + 340, mod(ox, 128), 0, 1);
    c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(-40, gy + 16, VW + 80, 7);
    c.fillStyle = lg(0, gy, 0, gy + 16, '#c77dff', '#7b3fc4'); c.fillRect(-40, gy, VW + 80, 16);
    c.fillStyle = INK; c.fillRect(-40, gy - 2, VW + 80, 4);
    for (let x = mod(ox, 260) - 260; x < VW; x += 260) for (const [cl, cs, e] of [[INK, INK, 3], ['#efe6ff', '#8d5fd3', 0]]) {
      c.fillStyle = cl; rr(x + 30 - e, gy + 58 - e, 40 + e * 2, 9 + e * 2, 4); for (const bx of [30, 70]) for (const b2 of [57, 68]) circ(x + bx, gy + b2, 6 + e);
      c.fillStyle = cs; ell(x + 170, gy + 40, 24 + e, 12 + e); ell(x + 196, gy + 47, 12 + e, 8 + e);
    }
    for (let x = mod(ox, 150) - 150; x < VW; x += 150) {
      c.fillStyle = '#6a35a3'; poly(x, gy, x + 8, gy - 16, x + 14, gy, x + 22, gy - 11, x + 28, gy);
      c.fillStyle = 'rgba(0,0,0,.3)'; ell(x + 80, gy + 44, 26, 8);
    }
  }
  if (wt[4] + wt[5] > .02) street(wt[4] + wt[5]);
  if (wt[1] > .02) {
    const o = (1 - wt[1]) * 260;
    for (const [y, d] of [[CY - 50 - o, -1], [FY + 50 + o, 1]]) for (let ps = 0; ps < 2; ps++) {
      c.fillStyle = ps ? '#161d45' : 'rgba(150,180,255,.55)';
      for (let x = mod(ox, 110) - 110, i = 0; x < VW + 110; x += 110, i++) circ(x, y + (Math.round((x - ox) / 110) & 1 ? 8 : 0) * d, ps ? 62 : 67);
      if (ps) c.fillRect(-40, d < 0 ? -340 : y, VW + 80, d < 0 ? y + 340 : 400);
    }
  }
  if (vw > .02) { wall(-(1 - vw) * (L + 60), L, 1); wall(R + (1 - vw) * (VW - R + 60), VW - R + 1, -1); }
}

function zhead(x, y, r, t) {
  c.fillStyle = lg(x - r, y, x + r, y, '#b4ec7c', '#4f9a3a'); circ(x, y, r);
  c.fillStyle = '#2e5d27'; poly(x - r * .7, y - r * .7, x - r * .25, y - r * 1.3, x, y - r * .9, x + r * .3, y - r * 1.35, x + r * .7, y - r * .7);
  c.fillStyle = '#fff'; circ(x - r * .42, y - r * .1, r * .36); circ(x + r * .32, y - r * .05, r * .26);
  c.fillStyle = '#1a0b2e'; circ(x - r * .48 + Math.sin(t) * 2, y - r * .1, r * .15); circ(x + r * .28, y, r * .1);
  if (mod(t, 11) < .5) { c.fillStyle = '#6fb84e'; circ(x - r * .42, y - r * .1, r * .38); circ(x + r * .32, y - r * .05, r * .28); }
  c.strokeStyle = '#2e5d27'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - r * .5, y + r * .5);
  for (let i = 1; i < 6; i++) c.lineTo(x - r * .5 + i * r * .2, y + r * .5 + (i % 2 ? 5 : 0));
  c.stroke();
}

function drawObs(o) {
  const cx = o.x + o.w / 2, by = o.y + o.h;
  c.lineCap = 'round';
  if (o.k === 'tomb') {
    shadow(cx, by, 44);
    c.fillStyle = lg(o.x, 0, o.x + o.w, 0, '#b3abe0', '#463d78');
    c.beginPath(); c.moveTo(o.x, by); c.lineTo(o.x, o.y + o.w / 2); c.arc(cx, o.y + o.w / 2, o.w / 2, PI, 0); c.lineTo(o.x + o.w, by); c.closePath(); fin(1);
    c.fillStyle = '#2a2350'; c.font = '20px Creepster, fantasy'; c.textAlign = 'center'; c.fillText('RIP', cx, o.y + 36);
    c.fillStyle = '#fff'; circ(cx - 11, o.y + 52, 8); circ(cx + 11, o.y + 52, 8); c.fillStyle = INK; circ(cx - 13 + look(cx), o.y + 53, 3.5); circ(cx + 9 + look(cx), o.y + 53, 3.5);
    c.fillStyle = '#5fbf5a'; ell(o.x + 8, by, 13, 5); ell(o.x + o.w - 6, by, 10, 4);
  } else if (o.k === 'zombie') {
    const b = Math.sin(time * 9 + o.t) * 3, a = Math.sin(time * 7 + o.t) * 8;
    shadow(cx, by, 34);
    const w = Math.sin(time * 8 + o.t), l1 = Math.max(0, w) * 6, l2 = Math.max(0, -w) * 6;
    c.strokeStyle = '#4a3a7c'; c.lineWidth = 11; line(cx - 8, by - 24 + b, cx - 8 + w * 9, by - 7 - l1); line(cx + 8, by - 24 + b, cx + 8 - w * 9, by - 7 - l2);
    c.fillStyle = '#7a4a2a'; ell(cx - 12 + w * 9, by - 5 - l1, 11, 6); ell(cx + 4 - w * 9, by - 5 - l2, 11, 6);
    c.fillStyle = lg(cx - 20, 0, cx + 20, 0, ['#8a6ad6', '#ff6f9c', '#3fc1d6', '#ffa63e'][o.v || 0], '#3d2a73'); rr(cx - 20, by - 62 + b, 40, 44, 10);
    c.fillStyle = '#3d2a73'; poly(cx - 20, by - 26 + b, cx + 20, by - 26 + b, cx + 20, by - 13 + b, cx + 12, by - 20 + b, cx + 4, by - 12 + b, cx - 4, by - 20 + b, cx - 12, by - 12 + b, cx - 20, by - 20 + b);
    c.fillStyle = '#ffe066'; rr(cx + 2, by - 47 + b, 12, 11, 2);
    c.strokeStyle = '#8fd16a'; c.lineWidth = 9; line(cx - 12, by - 52 + b, cx - 44, by - 50 + b + a); line(cx - 4, by - 44 + b, cx - 40, by - 38 + b - a);
    c.fillStyle = '#a6e07e'; circ(cx - 46, by - 50 + b + a, 7); circ(cx - 42, by - 38 + b - a, 7);
    zhead(cx - 2, by - 78 + b, 24, time * 3 + o.t);
    const zx = cx - 2, zy = by - 78 + b;
    c.fillStyle = '#ff6b9a'; ell(zx - 3, zy + 17, 4, 6 + a * .3);
    if (o.v === 1) { c.fillStyle = '#ff5c8a'; poly(zx - 14, zy - 19, zx + 2, zy - 54, zx + 15, zy - 17); c.fillStyle = '#ffe066'; circ(zx + 2, zy - 54, 5); }
    else if (o.v === 2) { c.fillStyle = '#9aa3c7'; poly(zx - 21, zy - 12, zx - 15, zy - 42, zx + 15, zy - 42, zx + 21, zy - 12); c.fillStyle = '#5d6690'; c.fillRect(zx - 24, zy - 16, 48, 6); }
    else if (o.v === 3) {
      c.fillStyle = '#ff7ab8'; poly(zx, zy - 24, zx - 17, zy - 37, zx - 17, zy - 13); poly(zx, zy - 24, zx + 17, zy - 37, zx + 17, zy - 13); circ(zx, zy - 24, 5);
      poly(cx - 20, by - 28 + b, cx - 36, by - 12 + b, cx + 36, by - 12 + b, cx + 20, by - 28 + b);
    }
  } else if (o.k === 'pumpkin') {
    const cy = o.y + o.h / 2 - Math.abs(Math.sin(time * 7 + o.t)) * 10, h = o.h / 2;
    shadow(cx, by, 30);
    glow(cx, cy, 76, '255,140,0', .4);
    c.fillStyle = lg(cx - 30, 0, cx + 30, 0, '#ffb04a', '#c2470a'); ell(cx - 13, cy, 18, h); ell(cx + 13, cy, 18, h); ell(cx, cy, 16, h + 1);
    c.fillStyle = '#3f7d2c'; c.fillRect(cx - 3, cy - h - 8, 6, 10);
    c.fillStyle = '#fff3a0'; poly(cx - 17, cy - 4, cx - 8, cy - 15, cx - 4, cy - 2); poly(cx + 17, cy - 4, cx + 8, cy - 15, cx + 4, cy - 2);
    poly(cx - 17, cy + 5, cx - 8, cy + 11, cx - 3, cy + 6, cx + 3, cy + 11, cx + 8, cy + 6, cx + 17, cy + 5, cx + 9, cy + 18, cx - 9, cy + 18);
  } else if (o.k === 'spire') {
    c.fillStyle = lg(o.x, 0, o.x + o.w, 0, '#7286d6', '#151b40');
    poly(o.x - 8, by + 80, o.x + 10, o.y + 44, cx, o.y - 6, o.x + o.w - 10, o.y + 44, o.x + o.w + 8, by + 80);
    c.fillStyle = '#ffe27a'; for (let y = o.y + 70; y < by - 20; y += 64) c.fillRect(cx - 5, y, 10, 20);
    glow(cx, o.y - 4, 46, '140,200,255', .5 + .4 * Math.sin(time * 20 + o.t));
    c.fillStyle = '#e8f6ff'; circ(cx, o.y - 4, 6);
  } else if (o.k === 'spider') {
    const sy = by - 34 + Math.sin(time * 5 + o.t) * 8;
    c.strokeStyle = 'rgba(225,225,255,.75)'; c.lineWidth = 3;
    line(cx - 16, o.y - 80, cx - 5, sy); line(cx + 16, o.y - 80, cx + 5, sy);
    for (let y = o.y - 40; y < sy - 30; y += 34) line(cx - 13, y, cx + 13, y + 12);
    c.strokeStyle = '#12061f'; c.lineWidth = 5;
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(cx + s * 14, sy); c.quadraticCurveTo(cx + s * (36 + i * 6), sy - 30 + i * 12, cx + s * (42 + i * 4), sy + 4 + i * 9 + Math.sin(time * 12 + i + o.t) * 4); c.stroke(); }
    c.fillStyle = lg(cx - 28, 0, cx + 28, 0, '#3a1f66', '#12061f'); circ(cx, sy, 28);
    c.fillStyle = '#8b5cf6'; ell(cx, sy - 10, 13, 7);
    c.fillStyle = '#fff'; circ(cx - 11, sy + 8, 8); circ(cx + 11, sy + 8, 8);
    c.fillStyle = '#e11d48'; circ(cx - 11, sy + 10, 4); circ(cx + 11, sy + 10, 4);
    c.fillStyle = '#fff'; poly(cx - 6, sy + 20, cx - 2, sy + 20, cx - 4, sy + 27); poly(cx + 6, sy + 20, cx + 2, sy + 20, cx + 4, sy + 27);
  } else if (o.k === 'bat') {
    const y = o.y + o.h / 2, e = Math.sin(time * 5 + o.t) * 2;
    glow(cx, y, 64, '255,70,120', .5);
    bat(cx, y, 2.6, time * 18 + o.t, '#16072b');
    c.fillStyle = '#fff'; circ(cx - 8, y - 2, 8); circ(cx + 8, y - 2, 8);
    c.fillStyle = '#12061f'; circ(cx - 10 + e, y - 1, 3.5); circ(cx + 6 - e, y - 1, 3.5);
    c.fillStyle = '#fff'; poly(cx - 6, y + 7, cx - 1, y + 7, cx - 3.5, y + 15); poly(cx + 1, y + 7, cx + 6, y + 7, cx + 3.5, y + 15);
    if (o.x > VW) { c.fillStyle = '#ffe066'; c.font = '60px Creepster, fantasy'; c.textAlign = 'center'; c.globalAlpha = .55 + .45 * Math.sin(time * 30); c.fillText('!', VW - 30, y + 20); c.globalAlpha = 1; }
  } else if (o.k === 'pit') {
    const a = Math.sin(time * 9 + o.t) * 8;
    c.fillStyle = '#07020f'; c.fillRect(o.x, o.y - 2, o.w, VH - o.y + 60);
    glow(cx, o.y + 24, o.w * .7, '140,255,90', .4);
    zhead(cx + Math.sin(time * 2 + o.t) * o.w * .2, o.y + 20 + Math.sin(time * 4 + o.t) * 9, 19, time * 3 + o.t);
    c.fillStyle = lg(0, o.y + 20, 0, o.y + 130, '#a4ff5e', '#1c6a2b'); c.beginPath(); c.moveTo(o.x, VH + 60);
    for (let x = o.x; x < o.x + o.w + 12; x += 12) c.lineTo(Math.min(x, o.x + o.w), o.y + 26 + Math.sin(time * 5 + x * .07) * 5);
    c.lineTo(o.x + o.w, VH + 60); c.fill();
    c.fillStyle = '#d9ffb0'; for (let i = 0; i < 3; i++) circ(o.x + o.w * (.22 + .28 * i), o.y + 52 - mod(time * 30 + i * 13, 26), 4);
    c.strokeStyle = '#8fd16a'; c.lineWidth = 8;
    line(o.x + 26, o.y + 30, o.x + 22 + a, o.y - 12); line(o.x + o.w - 26, o.y + 30, o.x + o.w - 22 - a, o.y - 12);
    c.fillStyle = '#ff5c8a'; c.fillRect(o.x - 5, o.y - 2, 5, 14); c.fillRect(o.x + o.w, o.y - 2, 5, 14);
  } else if (o.k === 'garlic') {
    glow(cx, o.y + 30, 100, '190,255,120', .3 + .2 * Math.sin(time * 8 + o.t));
    for (let y = by - 26, i = 0; y > o.y + 70; y -= 50, i++) bulb(cx + (i & 1 ? 8 : -8), y, 32);
    bulb(cx, o.y + 38, 40, 1);
    c.strokeStyle = 'rgba(170,255,110,.7)'; c.lineWidth = 3;
    for (const s of [-1, 1]) { c.beginPath(); for (let i = 0; i < 5; i++) c.lineTo(cx + s * (54 + Math.sin(time * 6 + i * 1.3 + o.t) * 6), o.y + 8 + i * 12); c.stroke(); }
  } else if (o.k === 'wolf') {
    const B = o.y + o.h / 2 + 46, w = Math.sin(time * 14 + o.t), b = Math.abs(w) * 4, hx = cx - 12, hy = B - 68 - b;
    shadow(cx, B, 34);
    c.strokeStyle = '#5b4a6e'; c.lineWidth = 9; line(cx + 16, B - 34 - b, cx + 42, B - 54 + w * 7);
    c.lineWidth = 11; line(cx - 8, B - 26 - b, cx - 8 + w * 14, B - 6); line(cx + 9, B - 26 - b, cx + 9 - w * 14, B - 6);
    c.fillStyle = lg(cx - 24, 0, cx + 24, 0, '#a996c4', '#4a3a5e'); ell(cx, B - 42 - b, 23, 25);
    c.fillStyle = '#e3d8f0'; ell(cx - 7, B - 40 - b, 10, 14);
    c.fillStyle = '#3d7bd6'; poly(cx - 22, B - 34 - b, cx + 22, B - 34 - b, cx + 21, B - 18 - b, cx + 12, B - 25 - b, cx + 3, B - 17 - b, cx - 6, B - 25 - b, cx - 14, B - 17 - b, cx - 21, B - 24 - b);
    c.strokeStyle = '#7d6a96'; c.lineWidth = 9; line(cx - 12, B - 54 - b, cx - 38, B - 46 - b + w * 8); line(cx - 4, B - 48 - b, cx - 34, B - 30 - b - w * 8);
    c.fillStyle = '#c9b8e0'; circ(cx - 40, B - 46 - b + w * 8, 7); circ(cx - 36, B - 30 - b - w * 8, 7);
    c.fillStyle = '#4a3a5e'; poly(hx - 18, hy - 10, hx - 20, hy - 38, hx - 2, hy - 20); poly(hx + 4, hy - 20, hx + 20, hy - 38, hx + 19, hy - 8);
    c.fillStyle = lg(hx - 24, 0, hx + 24, 0, '#b9a6d4', '#5b4a6e'); circ(hx, hy, 23);
    c.fillStyle = '#e3d8f0'; ell(hx - 19, hy + 9, 15, 10);
    c.fillStyle = '#7a1030'; poly(hx - 31, hy + 12, hx - 5, hy + 11, hx - 17, hy + 24);
    c.fillStyle = '#fff'; poly(hx - 29, hy + 12, hx - 23, hy + 12, hx - 26, hy + 20); poly(hx - 14, hy + 12, hx - 8, hy + 12, hx - 11, hy + 20);
    c.fillStyle = INK; circ(hx - 32, hy + 3, 5);
    c.fillStyle = '#ffe066'; ell(hx - 11, hy - 5, 6, 7); ell(hx + 5, hy - 5, 5.5, 6.5);
    c.fillStyle = INK; circ(hx - 13, hy - 4, 2.5); circ(hx + 3, hy - 4, 2.5);
    c.strokeStyle = INK; c.lineWidth = 3; line(hx - 19, hy - 16, hx - 5, hy - 10); line(hx + 12, hy - 15, hx, hy - 10);
    if (o.vx && o.x > VW) bang(VW - 30, B - 30);
  } else if (o.k === 'moon') {
    const y = o.y + o.h / 2, r = o.w / 2 + 6, e = mod(time, 3) < .15 ? 2 : 12, ol = OL;
    if (o.f < 1) { c.fillStyle = 'rgba(0,0,0,' + (.15 + .3 * o.f) + ')'; ell(cx, GY + 4, 24 + 40 * o.f, 9); }
    if (o.dn && o.y < -40) bang(cx, 96);
    glow(cx, y, r * 2, '255,110,70', .4);
    c.save(); c.translate(cx, y); c.rotate(o.vx ? -time * 4 : Math.sin(time * 9 + o.t) * .07); c.scale(r / 84, r / 84); OL = ol * 84 / r; if (o.vx) lit(-time * 4);
    c.fillStyle = lg(-84, -84, 84, 84, '#fff0c0', '#ff9a6b'); circ(0, 0, 84);
    c.fillStyle = 'rgba(160,70,90,.3)'; circ(-50, -44, 12); circ(46, -50, 15); circ(8, 66, 9);
    c.fillStyle = '#fff'; ell(-28, -6, 15, e + 4); ell(28, -6, 15, e + 4);
    c.fillStyle = INK; ell(-25, -4, 7, Math.min(e, 9)); ell(31, -4, 7, Math.min(e, 9));
    c.strokeStyle = INK; c.lineWidth = 9; line(-50, -36, -12, -20); line(50, -36, 12, -20);
    c.fillStyle = '#4a0d24'; poly(-30, 30, 30, 30, 20, 56, -20, 56);
    c.fillStyle = '#fff'; poly(-24, 30, -8, 30, -16, 44); poly(8, 30, 24, 30, 16, 44);
    c.restore(); OL = ol;
  } else if (o.k === 'crate') {
    shadow(cx, by, 44);
    for (let y = by - 52; y > o.y - 8; y -= 48) {
      c.fillStyle = lg(o.x, 0, o.x + o.w, 0, '#e0a25a', '#8a4f22'); rr(o.x, y, o.w, 50, 5);
      c.strokeStyle = '#6b3a17'; c.lineWidth = 5; line(o.x + 8, y + 8, o.x + o.w - 8, y + 42); line(o.x + o.w - 8, y + 8, o.x + 8, y + 42);
      c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(o.x + 6, y + 6, o.w - 12, 38);
    }
    c.fillStyle = '#fff'; circ(cx - 10, o.y + 24, 8); circ(cx + 10, o.y + 24, 8);
    c.fillStyle = INK; circ(cx - 12 + look(cx), o.y + 25, 3.5); circ(cx + 8 + look(cx), o.y + 25, 3.5);
  } else if (o.k === 'sign') {
    const px = o.x + o.w + 14;
    c.strokeStyle = '#2a2140'; c.lineWidth = 9; line(px, o.y + 250, px, o.y - 44); line(px + 4, o.y - 22, o.x + 6, o.y - 22);
    c.save(); c.translate(cx, o.y - 22); c.rotate(Math.sin(time * 5 + o.t) * (.06 + clamp(1 - Math.abs(cx - p.x) / 220, 0, 1) * .16));
    c.strokeStyle = '#c9c2e6'; c.lineWidth = 3; line(-30, 0, -30, 24); line(30, 0, 30, 24);
    c.fillStyle = lg(0, 22, 0, o.h + 22, '#3fb6a8', '#17635f'); rr(-o.w / 2, 22, o.w, o.h, 10);
    c.fillStyle = '#ffe9a8'; c.font = '36px Creepster, fantasy'; c.textAlign = 'center'; c.fillText('TEA', 0, 72);
    c.fillStyle = '#fff'; rr(-14, 86, 28, 20, 6); c.fillStyle = '#ffe9a8'; rr(-20, 108, 40, 6, 3);
    c.restore();
  } else if (o.k === 'door') {
    shadow(cx, by, 50);
    c.fillStyle = lg(o.x, 0, o.x + o.w, 0, '#c9793f', '#6a3214'); rr(o.x, o.y, o.w, o.h, 8);
    c.strokeStyle = 'rgba(40,16,6,.55)'; c.lineWidth = 3; for (let x = o.x + 16; x < o.x + o.w - 6; x += 16) line(x, o.y + 6, x, by - 6);
    c.fillStyle = '#8d8aa8'; rr(o.x - 5, o.y + 26, o.w + 10, 16, 4); rr(o.x - 5, by - 44, o.w + 10, 16, 4);
    c.fillStyle = '#ffd24a'; circ(cx, o.y + 108, 16); c.fillStyle = INK; circ(cx - 6, o.y + 104, 2.8); circ(cx + 6, o.y + 104, 2.8);
    c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.arc(cx, o.y + 117, 7, 1.1 * PI, 1.9 * PI); c.stroke();
    bang(cx, o.y - 14);
  } else if (o.k === 'web') {
    const cy = o.y + o.h * .45, rx = o.w / 2 + 6, ry = o.h * .42;
    c.strokeStyle = '#2a2140'; c.lineWidth = 8; line(o.x - 8, by, o.x - 8, o.y); line(o.x + o.w + 8, by, o.x + o.w + 8, o.y);
    if (o.ok) { const e = time - o.ok, wv = Math.sin(e * 28) * Math.exp(-e * 4) * .14; c.translate(cx, cy); c.scale(1 + wv, 1 - wv); c.translate(-cx, -cy); }
    c.strokeStyle = 'rgba(235,238,255,' + (o.ok ? .4 : .85) + ')'; c.lineWidth = 2.5; c.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .39; c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * rx * 1.2, cy + Math.sin(a) * ry * 1.2); }
    for (let r = .3; r < 1.1; r += .3) for (let i = 0; i <= 8; i++) { const a = i * PI / 4 + .39, X = cx + Math.cos(a) * rx * r, Y = cy + Math.sin(a) * ry * r; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); }
    c.stroke();
    c.strokeStyle = INK; c.lineWidth = 3; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) line(cx + s * 12, cy - 5 + i * 5, cx + s * 26, cy - 10 + i * 9);
    c.fillStyle = '#5a3a96'; circ(cx, cy, 16);
    c.lineWidth = 2.5; c.beginPath(); c.arc(cx - 6, cy, 4, 0, PI); c.moveTo(cx + 10, cy); c.arc(cx + 6, cy, 4, 0, PI); c.stroke();
    c.fillStyle = '#bfe3ff'; c.font = '28px Creepster, fantasy'; c.textAlign = 'center';
    for (let i = 0; i < 3; i++) { const f = mod(time * .6 + i / 3, 1); c.globalAlpha = 1 - f; c.fillText('Z', cx + 24 + f * 30, cy - 18 - f * 54); }
    c.globalAlpha = 1;
  } else if (o.k === 'ledge') {
    const wx = o.left ? o.x : o.x + o.w, d = o.left ? 1 : -1;
    c.fillStyle = '#231b47'; poly(wx, by, wx, by + 56, wx + d * 80, by);
    c.fillStyle = lg(0, o.y, 0, by, '#9a90d4', '#30285c'); rr(o.x, o.y, o.w, o.h, 5);
    c.fillStyle = '#9a90d4'; for (let x = o.x + 6; x < o.x + o.w - 22; x += 44) rr(x, o.y - 14, 24, 20, 3);
    const zx = wx + d * (o.w - 46), a = Math.sin(time * 8 + o.t) * 6;
    c.strokeStyle = '#8fd16a'; c.lineWidth = 8; line(zx - 16, o.y - 6, zx - 26, o.y - 34 + a); line(zx + 16, o.y - 6, zx + 26, o.y - 34 - a);
    zhead(zx, o.y - 14, 20, time * 3 + o.t);
  } else {
    const ex = o.rt ? o.x : o.x + o.w;
    c.fillStyle = lg(0, o.y, 0, by, '#8a5632', '#2f1608'); rr(o.x, o.y, o.w, o.h, 4);
    c.fillStyle = 'rgba(0,0,0,.3)'; for (let x = o.x + 30; x < o.x + o.w; x += 60) c.fillRect(x, o.y, 6, o.h);
    c.fillStyle = '#ded9f7'; for (let x = o.x + 2; x < o.x + o.w - 16; x += 22) poly(x, by, x + 9, by + 16, x + 18, by);
    glow(ex, o.y + 18, 52, '120,255,170', .6);
    c.fillStyle = '#c9ffdc'; circ(ex, o.y + 16, 14); rr(ex - 8, o.y + 22, 16, 12, 3);
    c.fillStyle = '#12301f'; circ(ex - 5, o.y + 15, 3.5); circ(ex + 5, o.y + 15, 3.5);
  }
}

function bulb(x, y, r, face) {
  c.fillStyle = lg(x - r, 0, x + r, 0, '#fffdf0', '#b9a6dc'); circ(x, y, r);
  poly(x - r * .45, y - r * .75, x - r * .08, y - r * 1.5, x + r * .12, y - r * 1.5, x + r * .45, y - r * .75);
  c.strokeStyle = 'rgba(120,90,170,.45)'; c.lineWidth = 2;
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x, y - r * .9); c.quadraticCurveTo(x + s * r * .75, y, x + s * r * .15, y + r * .95); c.stroke(); }
  if (!face) return;
  c.fillStyle = '#fff'; circ(x - r * .36, y - r * .05, r * .25); circ(x + r * .36, y - r * .05, r * .25);
  c.fillStyle = '#1a0b2e'; circ(x - r * .28, y - r * .02, r * .11); circ(x + r * .28, y - r * .02, r * .11);
  c.strokeStyle = '#1a0b2e'; c.lineWidth = 4;
  line(x - r * .68, y - r * .52, x - r * .14, y - r * .26); line(x + r * .68, y - r * .52, x + r * .14, y - r * .26);
  c.beginPath(); c.arc(x, y + r * .68, r * .3, 1.15 * PI, 1.85 * PI); c.stroke();
  c.fillStyle = '#fff'; c.fillRect(x - 3, y + r * .4, 6, 7);
}

function drawO(o) { c.save(); lit(o.jr, o.mx ? -1 : 1, o.fl ? -1 : 1); if (o.fl) { c.translate(0, o.y * 2 + o.h); c.scale(1, -1); } const lv = LIVE[o.k]; if (lv) { const b = Math.sin(time * lv[0] + o.t) * lv[1], x = o.x + o.w / 2, y = o.y + (o.k === 'spider' ? 0 : o.h); const n = o.dead || o.mx ? 0 : clamp(1 - Math.abs(x - p.x) / 230, 0, 1) ** 2 * .07; c.translate(x, y); c.rotate(b * .6); c.scale(1 + b - n, 1 - b + n * 1.4); c.translate(-x, -y); } if (o.rot) { const x = o.x + o.w / 2, y = o.y + o.h / 2; c.translate(x, y); c.scale(o.rot, 1); c.rotate(PI / 2); c.translate(-x, -y); } drawObs(o); c.restore(); }

function drawJ(j) { const o = j.o; c.save(); c.translate(j.x, j.y); c.rotate(j.r); c.scale(1 + Math.max(0, j.l - 1.4) * 2.5, 1 + Math.max(0, j.l - 1.4) * 2.5); c.translate(-o.x - o.w / 2, -o.y - o.h / 2); o.jr = j.r; JK = 1; drawO(o); JK = 0; c.restore(); }

function drawPick(q) {
  const x = q.x, y = q.y + Math.sin(time * 6 + q.t) * 5;
  if (q.k === 'gem') {
    glow(x, y, 36, '255,40,90', .5);
    c.fillStyle = '#ff3b6b'; heart(x, y, 13);
    c.fillStyle = 'rgba(255,255,255,.8)'; ell(x - 6, y - 5, 4, 2.5, -.6);
    c.fillStyle = '#fff'; star(x + 11, y - 11, 1.5 + Math.max(0, Math.sin(time * 4 + q.t * 3)) * 3.8);
    return;
  }
  const f = q.k === 'fire', pu = 1 + Math.sin(time * 10) * .08;
  glow(x, y, 70, f ? '255,150,30' : '120,220,255', .7);
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 28 * pu, 0, TAU); c.stroke();
  if (f) {
    c.fillStyle = '#ff7a00'; c.beginPath(); c.moveTo(x, y - 20); c.quadraticCurveTo(x + 20, y + 2, x, y + 18); c.quadraticCurveTo(x - 20, y + 2, x, y - 20); c.fill();
    c.fillStyle = '#ffe066'; c.beginPath(); c.moveTo(x, y - 6); c.quadraticCurveTo(x + 10, y + 6, x, y + 15); c.quadraticCurveTo(x - 10, y + 6, x, y - 6); c.fill();
  } else { c.fillStyle = '#fff176'; poly(x + 5, y - 19, x - 11, y + 3, x - 1, y + 3, x - 6, y + 19, x + 11, y - 4, x + 1, y - 4); }
}

function vamp() {
  const t = time, run = wt[0] + wt[4], ms = wt[5], curl = wt[1], fall = wt[2], wing = wt[3], k = 1 - curl * .45, hy = -40 + curl * 12, pop = 1 + (tr > 0 ? Math.sin(tr * PI) * .3 : 0);
  c.save(); c.translate(p.x, p.y - (p.ground ? run * Math.abs(Math.sin(t * 24)) * 5 : 0)); c.rotate(p.rot); c.scale((1 - p.sq * .14) * pop, (1 + p.sq * .14) * pop);
  if (ms > .02) { const d = clamp(dash * 4, 0, 1) * ms; c.scale(1 + d * .45, 1 - d * .2); }
  c.lineCap = 'round'; c.lineJoin = 'round'; OL = 3; lit(p.rot);
  if (fire > 0) glow(0, -10, 110, '255,120,20', .6);
  if (bolt > 0) glow(0, -10, 100, '120,210,255', .45);
  if (inv > 0) { if (Math.sin(t * 45) > 0) c.globalAlpha = .35; } else if (ms > .5) c.globalAlpha = dash > 0 ? .45 : .75;
  if (wing > .02) for (const s of [-1, 1]) {
    c.save(); c.scale(s * wing, wing); c.rotate(-.25 + Math.sin(t * 20) * .35 - p.flap * .5);
    c.fillStyle = lg(0, -40, 90, 20, '#6a26a6', '#1b0833');
    c.beginPath(); c.moveTo(4, -22); c.quadraticCurveTo(50, -66, 98, -40); c.quadraticCurveTo(86, -22, 84, -4); c.quadraticCurveTo(66, -16, 58, 6); c.quadraticCurveTo(42, -8, 32, 14); c.quadraticCurveTo(20, 0, 6, 12); c.closePath(); fin(1);
    c.strokeStyle = '#e0408a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(6, -20); c.lineTo(84, -4); c.moveTo(6, -20); c.lineTo(58, 6); c.moveTo(6, -20); c.lineTo(32, 14); c.stroke();
    c.restore();
  }
  const cl = (1 - wing) * (80 - curl * 40);
  if (cl > 4) {
    const a = Math.atan2(fall + .12 * run, -(run + curl) - .01), dx = Math.cos(a), dy = Math.sin(a), A = [], B = [];
    for (let i = 0; i <= 5; i++) {
      const f = i / 5, w = 12 + f * 26 + curl * 8, wv = Math.sin(t * 16 - i * 1.1) * 10 * f, bx = dx * cl * f, by = -22 + dy * cl * f;
      A.push(bx - dy * (w + wv), by + dx * (w + wv)); B.unshift(bx + dy * (w - wv), by - dx * (w - wv));
    }
    c.fillStyle = lg(0, -22, dx * cl, -22 + dy * cl, '#4a1a7a', '#c2185b'); poly(...A, ...B);
    c.strokeStyle = '#12061f'; c.lineWidth = 3; c.stroke();
  }
  if (ms > .5) { c.fillStyle = '#e6dcff'; for (let i = 3; i >= 0; i--) circ(-6 - i * 12 - Math.sin(t * 9 + i) * 4, 24 + i * 8, 17 - i * 3.5); }
  else for (const s of [-1, 1]) {
    const a = run * Math.sin(t * 24 + (s > 0 ? PI : 0)) * (p.ground ? 1 : .35) + fall * Math.sin(t * 19 + s) * .8 + curl * s * 1.1 + wing * (s * .15 + Math.sin(t * 9 + s) * .1);
    const hx = s * 7, hy2 = 22 * k, ex = hx + Math.sin(a) * 24 * k, ey = hy2 + Math.cos(a) * 24 * k;
    c.strokeStyle = '#1a0b2e'; c.lineWidth = 9; line(hx, hy2, ex, ey);
    c.fillStyle = '#e0245e'; ell(ex + 5, ey + 2, 12, 7, -a); c.fillStyle = '#ffd24a'; circ(ex, ey - 4, 5);
  }
  const ha = Math.atan2(fall + wing + .3 * run, -(run + curl) - .01), hdx = Math.cos(ha), hdy = Math.sin(ha), HA = [], HB = [];
  for (let i = 0; i <= 5; i++) {
    const f = i / 5, w = 15 * (1 - f * .8), wv = Math.sin(t * 15 - i * 1.2) * 7 * f, bx = -6 + hdx * 58 * k * f, by = hy + 2 + hdy * 58 * k * f;
    HA.push(bx - hdy * (w + wv), by + hdx * (w + wv)); HB.unshift(bx + hdy * (w - wv), by - hdx * (w - wv));
  }
  c.fillStyle = lg(0, hy, hdx * 58, hy + hdy * 58, '#ffffff', '#a99be0'); poly(...HA, ...HB);
  c.strokeStyle = '#12061f'; c.lineWidth = 2.5; c.stroke();
  c.fillStyle = '#c2185b'; poly(-20, -20, -36, -58 + curl * 14, -4, -26); poly(20, -20, 36, -58 + curl * 14, 4, -26);
  c.fillStyle = lg(-18, 0, 18, 0, '#44207a', '#160726'); ell(0, 4 * k, 18, 24 * k);
  c.fillStyle = '#f4ecff'; poly(-8, -17 * k, 8, -17 * k, 0, 5 * k);
  c.fillStyle = '#d81b60'; poly(-6, -16 * k, 6, -16 * k, 0, -6 * k);
  c.fillStyle = '#ffd24a'; circ(0, 10 * k, 3); circ(-15, -14 * k, 5.5); circ(15, -14 * k, 5.5);
  for (const s of [-1, 1]) {
    const a = run * Math.sin(t * 24 + (s > 0 ? 0 : PI)) * .9 + fall * (PI - s * .6 + Math.sin(t * 21 + s * 2) * .5) + wing * s * 2 - curl * s * .5 + ms * (1.5 + Math.sin(t * 6 + s) * .25);
    const sx = s * 13, sy = -13 * k, ex = sx + Math.sin(a) * 21, ey = sy + Math.cos(a) * 21;
    c.strokeStyle = '#2b1050'; c.lineWidth = 8; line(sx, sy, ex, ey);
    c.fillStyle = '#efe6ff'; circ(ex, ey, 5);
    if (s > 0 && run > .5) {
      let wx = ex, wy = ey;
      c.strokeStyle = '#d9a441'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(ex, ey);
      for (let i = 1; i < 9; i++) { wx = ex + i * 9; wy = ey - i * 2 + Math.sin(t * 20 - i * .8) * i * 1.8; c.lineTo(wx, wy); }
      c.stroke(); c.fillStyle = '#ff5c8a'; heart(wx, wy, 6);
    }
  }
  c.fillStyle = '#d9ccf5'; poly(-21, hy - 4, -35, hy - 17, -19, hy + 9); poly(21, hy - 4, 35, hy - 17, 19, hy + 9);
  const hg = c.createRadialGradient(-6, hy - 8, 4, 0, hy, 27); hg.addColorStop(0, '#fbf6ff'); hg.addColorStop(1, '#bfaee6');
  c.fillStyle = hg; circ(0, hy, 25);
  c.fillStyle = lg(0, hy - 28, 0, hy - 6, '#ffffff', '#b6a8ea'); c.beginPath(); c.moveTo(-25.5, hy - 2); c.arc(0, hy - 2, 25.5, PI, 0); c.quadraticCurveTo(15, hy - 21, 1, hy - 9); c.quadraticCurveTo(-15, hy - 21, -25.5, hy - 2); c.fill(); c.strokeStyle = '#12061f'; c.lineWidth = 2.5; c.stroke();
  c.strokeStyle = '#8b5cf6'; c.lineWidth = 3; c.beginPath(); c.arc(0, hy - 2, 19, 3.7, 4.4); c.stroke();
  for (const s of [-1, 1]) {
    const ex = s * 10 + 2, ey = hy + 3;
    c.fillStyle = '#fff'; ell(ex, ey, 8, 9 + fall * 2);
    if (curl > .5) {
      c.strokeStyle = '#e11d48'; c.lineWidth = 2; c.beginPath();
      for (let a = 0; a < 10; a += .5) c.lineTo(ex + Math.cos(a + t * 10) * a * .7, ey + Math.sin(a + t * 10) * a * .7);
      c.stroke();
    } else {
      c.fillStyle = '#e11d48'; circ(ex + 2, ey + 1, 5 - fall * 1.5);
      c.fillStyle = '#12061f'; circ(ex + 2.5, ey + 1, 2.4);
      c.fillStyle = '#fff'; circ(ex + .5, ey - 2, 1.8);
    }
    c.strokeStyle = '#12061f'; c.lineWidth = 3; line(s * 5 + 2, hy - 8 - fall * 3, s * 17 + 2, hy - 12 - fall * 5);
    if (mod(t, 3.3) < .13 && curl < .5) { c.fillStyle = '#cdbdf0'; ell(ex, ey, 9, 10); }
    c.fillStyle = 'rgba(255,105,150,.45)'; ell(s * 16 + 2, hy + 12, 5, 3);
  }
  if (fall > .5 || inv > 0) { c.fillStyle = '#4a0d24'; ell(2, hy + 16, 7, 6); c.fillStyle = '#fff'; poly(-3, hy + 11, 0, hy + 11, -1.5, hy + 17); poly(4, hy + 11, 7, hy + 11, 5.5, hy + 17); }
  else {
    c.strokeStyle = '#4a0d24'; c.lineWidth = 2.5; c.beginPath(); c.arc(2, hy + 9, 9, .15 * PI, .85 * PI); c.stroke();
    c.fillStyle = '#fff'; poly(-5, hy + 15, -1, hy + 17, -3.5, hy + 23); poly(5, hy + 17, 9, hy + 15, 7.5, hy + 23);
  }
  if (bolt > 0) {
    c.strokeStyle = '#fff59d'; c.lineWidth = 2.5;
    for (let i = 0; i < 3; i++) { let a = rnd(0, TAU); c.beginPath(); for (let j = 0; j < 5; j++) { const r = rnd(38, 66); c.lineTo(Math.cos(a) * r, -10 + Math.sin(a) * r); a += rnd(.15, .4); } c.stroke(); }
  }
  c.restore();
  OL = 0;
}

function brawl() {
  const t = time, q = Math.floor(t * 14);
  c.save(); c.translate(p.x, p.y); c.globalAlpha = .75; c.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const a = q * 2.4 + i * 2.1, r = 62 + (q + i) % 3 * 9;
    c.strokeStyle = i ? '#1a0b2e' : '#8fd16a'; c.lineWidth = 8; line(Math.cos(a) * 26, Math.sin(a) * 26, Math.cos(a) * r, Math.sin(a) * r);
    c.fillStyle = i === 1 ? '#e0245e' : i ? '#efe6ff' : '#8fd16a'; circ(Math.cos(a) * r, Math.sin(a) * r, 8);
  }
  for (let i = 0; i < 8; i++) {
    const a = i * .8 + t * 9 * (i & 1 ? 1 : -.7), r = 44 + 8 * Math.sin(t * 13 + i * 2);
    c.fillStyle = i % 3 ? '#f3ecff' : '#cdb7ff'; circ(Math.cos(a) * r, Math.sin(a) * r, 14 + 4 * Math.sin(t * 17 + i));
  }
  c.globalAlpha = 1; c.fillStyle = '#ffe066';
  for (let i = 0; i < 4; i++) {
    const a = t * 6 + i * 1.6, r = 66 + 10 * Math.sin(t * 9 + i), x = Math.cos(a) * r, y = Math.sin(a) * r;
    poly(x, y - 9, x + 3, y - 3, x + 9, y, x + 3, y + 3, x, y + 9, x - 3, y + 3, x - 9, y, x - 3, y - 3);
  }
  c.restore();
}

function hud() {
  const s = Math.floor(score), f = 'px Creepster, fantasy';
  c.textAlign = 'center'; c.lineJoin = 'round'; c.font = (64 + hudPop * 14) + f;
  c.lineWidth = 8; c.strokeStyle = '#1a0522'; c.strokeText(s, VW / 2, 84);
  c.fillStyle = lg(0, 30, 0, 90, '#fff2b0', '#ff4d7d'); c.fillText(s, VW / 2, 84);
  if (mult > 1) { const w = c.measureText(s).width; c.font = 32 + f; c.fillStyle = '#7dffb0'; c.strokeText('x' + mult, VW / 2 + w / 2 + 34, 80); c.fillText('x' + mult, VW / 2 + w / 2 + 34, 80); }
  c.textAlign = 'left'; c.font = 26 + f; c.lineWidth = 6; c.fillStyle = '#ffd24a';
  c.strokeText('BEST ' + Math.floor(best), 16, 38); c.fillText('BEST ' + Math.floor(best), 16, 38);
  if (fire > 0) { c.fillStyle = 'rgba(0,0,0,.4)'; rr(VW / 2 - 82, 100, 164, 12, 6); c.fillStyle = '#ff8a00'; rr(VW / 2 - 80, 102, 160 * fire / 6, 8, 4); }
  if (bolt > 0) { c.fillStyle = 'rgba(0,0,0,.4)'; rr(VW / 2 - 82, 116, 164, 12, 6); c.fillStyle = '#7fdcff'; rr(VW / 2 - 80, 118, 160 * bolt / 7, 8, 4); }
  c.textAlign = 'center';
  if (started && banner > 0) {
    c.globalAlpha = Math.min(1, banner * 2); c.font = Math.min(110, VW * .2) * (1 + (1.2 - banner) * .3) + f;
    c.lineWidth = 10; c.strokeText(NAME[mode], VW / 2, VH * .42); c.fillStyle = '#fff'; c.fillText(NAME[mode], VW / 2, VH * .42);
    if (HINT[mode]) { c.font = 30 + f; c.lineWidth = 6; c.strokeText(HINT[mode], VW / 2, VH * .42 + 46); c.fillStyle = '#ffe066'; c.fillText(HINT[mode], VW / 2, VH * .42 + 46); }
    c.globalAlpha = 1;
  }
  if (!started) {
    const ts = Math.min(104, VW * .15); c.font = ts + f; const tw = c.measureText('VAMPY DASH').width; if (tw > VW - 56) c.font = ts * (VW - 56) / tw + f; c.lineWidth = 12;
    c.strokeText('VAMPY DASH', VW / 2, VH * .5); c.fillStyle = lg(0, VH * .4, 0, VH * .51, '#ffe7a0', '#ff3b6b'); c.fillText('VAMPY DASH', VW / 2, VH * .5);
    c.globalAlpha = .6 + .4 * Math.sin(time * 6); c.font = 38 + f; c.lineWidth = 7;
    c.strokeText('TAP  or  SPACE', VW / 2, VH * .5 + 62); c.fillStyle = '#fff'; c.fillText('TAP  or  SPACE', VW / 2, VH * .5 + 62); c.globalAlpha = 1;
  }
}

function overlay() {
  fx = mk(cv.width, cv.height); const o = c; c = fx.getContext('2d'); c.setTransform(S * DPR, 0, 0, S * DPR, 0, 0);
  c.fillStyle = lg(0, VH - 220, 0, VH, 'rgba(170,80,210,0)', 'rgba(170,80,210,.28)'); c.fillRect(0, VH - 220, VW, 220);
  grit(0, 0, VW, VH, 0, 0, .55);
  const vg = c.createRadialGradient(VW / 2, VH / 2, VH * .35, VW / 2, VH / 2, Math.max(VW, VH) * .75);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.62)');
  c.fillStyle = vg; c.fillRect(0, 0, VW, VH); c = o;
}

function drawMob() {
  for (let i = mob.length - 1; i >= 0; i--) {
    const m = mob[i], h = m.k === 'wolf' ? 92 : 100;
    c.save(); c.translate(p.x - gap - i * 46 - m.d - (1 - wt[4]) * 500, GY - Math.abs(Math.sin(time * 10 + i * 2)) * 6); c.scale(-1.3, 1.3);
    drawO({ k: m.k, x: -22, y: -h, w: 44, h, t: m.t, v: m.v, mx: 1 });
    c.restore();
  }
}

function pauseScreen() {
  c.fillStyle = 'rgba(10,4,22,.62)'; c.fillRect(0, 0, VW, VH);
  c.textAlign = 'center'; c.lineJoin = 'round'; c.strokeStyle = '#1a0522'; c.fillStyle = '#ffe066';
  c.font = Math.min(96, VW * .2) + 'px Creepster, fantasy'; c.lineWidth = 10; c.strokeText('PAUSED', VW / 2, VH * .46); c.fillText('PAUSED', VW / 2, VH * .46);
  c.font = '34px Creepster, fantasy'; c.lineWidth = 6; c.fillStyle = '#fff'; c.strokeText('TAP TO PLAY', VW / 2, VH * .46 + 56); c.fillText('TAP TO PLAY', VW / 2, VH * .46 + 56);
}

function render() {
  c.setTransform(S * DPR, 0, 0, S * DPR, 0, 0);
  c.save();
  camY += ((VH / 2 - p.y) * .07 * (wt[0] + wt[1] + wt[4]) - camY) * .1; c.translate(Math.sin(time * 67) * shake * shake * 16, camY + Math.cos(time * 53) * shake * shake * 16);
  if (tr > 0) { const z = 1 + Math.sin(tr * PI) * .07; c.translate(p.x, p.y); c.scale(z, z); c.translate(-p.x, -p.y); }
  drawBG();
  OL = 3.5; obs.forEach(drawO); if (wt[4] > .02) drawMob(); junk.forEach(drawJ); picks.forEach(drawPick); OL = 0;
  const gw = Math.min(1, wt[0] + wt[4] + wt[5]);
  if (gw > .3) { const f = clamp(1 - (GY - 52 - p.y) / 320, .25, 1); lit(); shadow(p.x, GY + 4, 34 * f, gw * (.35 + .65 * f)); }
  for (const q of parts) {
    c.globalAlpha = clamp(q.l, 0, 1);
    if (q.k === 'x') { const f = clamp(1 - q.l, 0, 1), r = q.s * (.4 + .7 * Math.sqrt(f)), i = Math.min(3, f * 4 | 0); c.globalAlpha = clamp(q.l * 3, 0, 1); c.fillStyle = INK; circ(q.x, q.y, r + 4); c.fillStyle = ['#ff8a2a', '#ff8a2a', '#e0245e', '#6b5570'][i]; circ(q.x, q.y, r); c.fillStyle = ['#fffbe0', '#ffe066', '#ff8a2a', '#9a86a0'][i]; circ(q.x - r * .12, q.y - r * .14, r * .62 * (1 - f * .4)); }
    else if (q.k === 's') { const r = q.s * (1.5 - q.l * .7); c.fillStyle = INK; circ(q.x, q.y, r + 3); c.fillStyle = q.col; circ(q.x, q.y, r); }
    else if (q.k === 'd') { c.save(); c.translate(q.x, q.y); c.rotate(q.t + time * 9); c.fillStyle = INK; c.fillRect(-q.s - 2.5, -q.s - 2.5, q.s * 2 + 5, q.s * 2 + 5); c.fillStyle = q.col; c.fillRect(-q.s, -q.s, q.s * 2, q.s * 2); c.restore(); }
    else if (q.k === 'st') { const r = q.s * (.4 + q.l * .6); c.fillStyle = INK; star(q.x, q.y, r + 4); c.fillStyle = q.col; star(q.x, q.y, r); }
    else if (q.k === 'r') { c.strokeStyle = q.col; c.lineWidth = 9 * q.l + 1; c.beginPath(); c.arc(q.x, q.y, q.s * (1 - q.l * q.l), 0, TAU); c.stroke(); }
    else if (q.k === 'c') { c.globalCompositeOperation = 'lighter'; c.fillStyle = q.col; circ(q.x, q.y, q.s * q.l); c.globalCompositeOperation = 'source-over'; }
    else if (q.k === 'h') { const f = 1 - q.l, e = f * f * (3 - 2 * f), X = q.x + (VW / 2 - q.x) * e, Y = q.y + (60 - camY - q.y) * e - Math.sin(f * PI) * 50; c.globalAlpha = 1; c.fillStyle = INK; heart(X, Y, 15 - f * 5); c.fillStyle = q.col; heart(X, Y, 12 - f * 5); }
    else if (q.k === 'b') bat(q.x, q.y, 1.3, time * 22 + q.t, q.col);
    else { c.save(); c.translate(q.x, q.y); c.rotate(q.t * (1 - q.l)); c.font = q.s + 'px Creepster, fantasy'; c.textAlign = 'center'; c.lineWidth = q.s * .2; c.lineJoin = 'round'; c.strokeStyle = INK; c.strokeText(q.txt, 0, 0); c.fillStyle = q.col; c.fillText(q.txt, 0, 0); c.restore(); }
  }
  c.globalAlpha = 1;
  vamp();
  if (wt[1] > .5) brawl();
  if (wt[5] > .02) fog(.12 * wt[5], 1.25, GY + 40);
  if (tr > 0) { c.strokeStyle = 'rgba(255,255,255,' + tr * .8 + ')'; c.lineWidth = 12 * tr; c.beginPath(); c.arc(p.x, p.y, (1 - tr) * 520 + 30, 0, TAU); c.stroke(); }
  const fg = wt[0] + wt[4] + wt[5];
  if (fg > .02) { const y = VH + 34 + (1 - fg) * 200; c.fillStyle = '#0a0416'; for (let x = mod(ox * 1.3, 520) - 520; x < VW + 40; x += 520) poly(x, y, x + 12, y - 50, x + 28, y - 16, x + 44, y - 70, x + 62, y - 20, x + 80, y - 44, x + 98, y); }
  for (let i = 0; i < 10; i++) { const s = STARS[i]; glow(mod(s.x * VW + ox * 1.15 + Math.sin(time * .7 + s.p) * 30, VW + 60) - 30, mod(s.y * VH + oy * 1.15 + Math.cos(time * .9 + s.p) * 24, VH + 60) - 30, 8 + s.s * 5, wt[0] > .5 ? '170,255,120' : '255,214,150', .22 + .2 * Math.sin(time * 3 + s.p)); }
  c.strokeStyle = 'rgba(255,255,255,.13)'; c.lineWidth = 2;
  for (const l of LINES) { const X = mod(l.x * VW + ox * 1.3, VW), Y = mod(l.y * VH + oy * 1.3, VH); line(X, Y, X - sv[0] * l.l, Y - sv[1] * l.l); }
  if (fire > 0) { c.fillStyle = 'rgba(255,90,0,.09)'; c.fillRect(-40, -40, VW + 80, VH + 80); }
  c.restore();
  if (!fx) overlay();
  c.drawImage(fx, 0, 0, VW, VH);
  if (flash > 0) { c.fillStyle = 'rgba(255,255,255,' + flash * .5 + ')'; c.fillRect(0, 0, VW, VH); }
  hud();
}

function frame(ts) {
  if (pz) { if (pz[1] !== W || pz[2] !== H || (pz[3] || 1) !== PD) resize(pz[1], pz[2], pz[3]); pz = null; pd = 0; }
  if (paused) { last = ts; if (!pd) { pd = 1; render(); pauseScreen(); } raf(frame); return; }
  pd = 0;
  const raw = (ts - last) / 1000 || 0; let dt = Math.min(.033, raw); last = ts;
  if (raw < .1) fq += (raw - fq) * .04;
  if (++fn > 120) { fn = 0; if (fq > .026 && Q > .72) { Q -= .15; resize(); } }
  if (pst !== (pst = mode + (fire > 0 ? 8 : 0))) out(['m', mode, fire > 0]);
  sdt += (dt - sdt) * .3; dt = sdt;
  if (hs > 0) { hs -= dt; dt *= .06; }
  if (tr > .88) dt *= .3;
  update(dt); render();
  raf(frame);
}

const raf = typeof requestAnimationFrame === 'function' ? f => requestAnimationFrame(f) : f => setTimeout(() => f(performance.now()), 16);

function start(w, h, d) {
  c = cv.getContext('2d', { alpha: false }); GRIT = c.createPattern(gc, 'repeat');
  resize(w, h, d); p.x = Math.max(120, VW * .3); p.y = VH * .5;
  setInterval(save, 3000); raf(frame);
}

function inp(m) {
  const k = m[0];
  if (k === 'p') press(); else if (k === 'q') paused = m[1]; else if (k === 'z') pz = m; else if (k === 'i' && !c) { cv = m[1]; best = m[5] || 0; sb = Math.floor(best); start(m[2], m[3], m[4]); }
}

if (WK) {
  self.onmessage = e => inp(e.data);
  fetch('fonts/creepster.woff2').then(r => r.arrayBuffer()).then(b => new FontFace('Creepster', b).load()).then(f => self.fonts.add(f)).catch(() => {});
} else self.vdIn = inp;
out(['ok']);
})();
