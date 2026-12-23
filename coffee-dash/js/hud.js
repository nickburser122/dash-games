W.hud = (() => {
  const POWER = {
    torch: ['#f0482e', 'torch'], hammer: ['#ffc93c', 'hammer'], squeeze: ['#17a398', 'squeeze'], balloon: ['#ff7f9f', 'balloon'], zap: ['#7fa6e8', 'zap'],
    flat: ['#e3a857', 'flat'], ice: ['#5fb8e0', 'ice'], egg: ['#f0725c', 'egg']
  };
  const BOOST = { magnet: '#ff7f9f', giant: '#ffc93c', crew: '#5fe0cf' };
  let shown = 60, bump = 1;

  const heart = (c, x, y, s, fill) => {
    c.beginPath();
    c.moveTo(x, y + 8 * s);
    c.bezierCurveTo(x - 15 * s, y - 2 * s, x - 9 * s, y - 13 * s, x, y - 5 * s);
    c.bezierCurveTo(x + 9 * s, y - 13 * s, x + 15 * s, y - 2 * s, x, y + 8 * s);
    c.closePath();
    W.paint(c, fill, 3);
  };

  const icon = (c, k, t) => {
    if (k === 'torch') {
      W.poly(c, [-11, 13, -14, -3, -6, 2, -1, -17, 7, -3, 12, -8, 12, 13], '#ffb02e', 3.5);
      W.ell(c, 0, 8, 6, 6, '#fff0a0', 0);
    } else if (k === 'hammer') {
      c.save();
      c.rotate(0.6 + Math.sin(t * 9) * 0.3);
      W.rect(c, -4, -6, 8, 24, 3, '#a8745a', 3.5);
      W.rect(c, -15, -17, 30, 15, 4, '#f0482e', 3.5);
      c.restore();
    } else if (k === 'squeeze') {
      const s = 1 + Math.sin(t * 10) * 0.15;
      const pts = [];
      for (let i = 0; i < 8; i++) pts.push(i % 2 ? 11 : -11, (15 - i * 4.4) * s);
      W.wire(c, pts, 8, W.INK);
      W.wire(c, pts, 3.5, '#fff3d6');
    } else if (k === 'balloon') {
      W.wire(c, [0, 9, 3, 19], 3, W.INK);
      W.ell(c, 0, -4, 12, 14, '#fff3d6', 3.5);
    } else if (k === 'flat') {
      for (let i = 0; i < 3; i++) W.ell(c, 0, 9 - i * 8, 18, 7, i % 2 ? '#fff0a8' : '#f2bd76', 3.5);
      W.rect(c, -6, -14, 12, 8, 2, '#fff', 3);
    } else if (k === 'ice') {
      W.rect(c, -14, -14, 28, 28, 5, '#dff6ff', 3.5);
      W.wire(c, [-8, 4, -8, -8, 4, -8], 4, '#fff');
    } else if (k === 'egg') {
      W.ell(c, 0, 1, 13, 16, '#fff', 3.5);
      W.wire(c, [-10, 2, -4, -4, 1, 3, 6, -4, 10, 1], 3, W.INK);
    } else if (k === 'magnet') {
      c.beginPath();
      c.moveTo(-10, 14);
      c.lineTo(-10, -3);
      c.arc(0, -3, 10, Math.PI, 0);
      c.lineTo(10, 14);
      c.strokeStyle = W.INK;
      c.lineWidth = 14;
      c.stroke();
      c.strokeStyle = '#f0482e';
      c.lineWidth = 7;
      c.stroke();
      W.wire(c, [-10, 14, -10, 11], 7, '#fff');
      W.wire(c, [10, 14, 10, 11], 7, '#fff');
    } else if (k === 'giant') W.poly(c, [0, -19, 17, -1, 8, -1, 8, 16, -8, 16, -8, -1, -17, -1], '#f0482e', 3.5);
    else if (k === 'crew') [[-11, 5], [11, 5], [0, -4]].forEach(([x, y]) => {
      W.ell(c, x, y, 9, 9, '#ffcfa3', 3.5);
      W.ell(c, x - 2, y - 6, 9, 5, '#f26a21', 3);
    });
    else W.poly(c, [4, -19, -11, 3, -1, 3, -5, 19, 12, -5, 2, -5], '#ffd83d', 3.5);
  };

  const draw = (c, g) => {
    const p = g.p, t = g.time;
    shown = W.damp(shown, p.coffee, 9, g.rdt);
    bump = W.damp(bump, 1, 8, g.rdt);
    if (g.sip) { bump = 1.35; g.sip = false; }
    const low = p.coffee < 22, high = p.coffee > 76;
    const shake = low ? Math.sin(t * 22) * 2.5 : p.mood === 'frenzy' ? Math.sin(t * 60) * 3 : 0;
    const w = Math.min(300, g.vw * 0.36), x = 74, y = 24, h = 34;
    c.save();
    c.translate(g.inset + shake, g.insetY);
    c.lineCap = c.lineJoin = 'round';
    W.rect(c, x, y, w, h, 17, '#4b2b2a', 5);
    c.save();
    W.rect(c, x + 3, y + 3, w - 6, h - 6, 14, null, 0);
    c.clip();
    c.fillStyle = '#5b6b9b';
    c.fillRect(x, y, w * 0.22, h);
    c.fillStyle = '#7b3b35';
    c.fillRect(x + w * 0.76, y, w * 0.24, h);
    const fill = low ? '#8fa8e0' : p.mood === 'frenzy' ? (Math.sin(t * 14) > 0 ? '#ffc93c' : '#ff8a3c') : high ? '#ff8a3c' : '#d18a4a';
    const lx = x + (w * shown) / 100;
    c.beginPath();
    c.moveTo(x, y + h);
    c.lineTo(x, y);
    for (let i = 0; i <= 6; i++) c.lineTo(lx + Math.sin(t * 9 + i) * 3.5, y + (i * h) / 6);
    c.closePath();
    W.paint(c, fill, 0);
    c.globalAlpha = 0.5;
    W.wire(c, [x + 16, y + 10, Math.max(x + 16, lx - 14), y + 10], 5, '#fff3d6');
    c.globalAlpha = 1;
    c.restore();
    W.wire(c, [x + w * 0.22, y + 4, x + w * 0.22, y + h - 4], 3, W.INK);
    W.wire(c, [x + w * 0.76, y + 4, x + w * 0.76, y + h - 4], 3, W.INK);
    W.rect(c, x, y, w, h, 17, null, 5);
    W.drawMug(c, 42, 44, 1.12 * bump, low ? 'sleepy' : high || p.mood === 'frenzy' ? 'wired' : 'ok', Math.sin(t * (high ? 24 : 3)) * 0.1, t);

    const step = Math.min(21, w / 14.4);
    for (let i = 0; i < 15; i++) {
      const alive = i < p.hearts;
      const pulse = p.hearts <= 4 && alive ? 1 + Math.sin(t * 9 + i) * 0.15 : 1;
      heart(c, x + 11 + i * step, y + 53, (step / 21) * pulse, alive ? '#f0482e' : '#6b4a52');
    }

    g.beanHit = W.damp(g.beanHit || 0, 0, 7, g.rdt);
    const bw = step * 11;
    W.rect(c, x + 14, y + 73, bw, 14, 7, '#4b2b2a', 4);
    if (p.beans) W.rect(c, x + 16, y + 75, Math.max(9, (bw - 4) * p.beans / 25), 10, 5, '#5fe0cf', 0);
    c.save();
    c.translate(x + 9, y + 80);
    c.rotate(0.5);
    c.scale(1 + g.beanHit * 0.4, 1 + g.beanHit * 0.4);
    W.ell(c, 0, 0, 9, 12, '#8a4b2c', 3.5);
    W.wire(c, [1, -8, -2, 0, 1, 8], 2.5, W.INK);
    c.restore();
    W.rect(c, x + 14 + bw + 8, y + 69, 21, 19, 4, p.beans > 18 && Math.sin(t * 14) > 0 ? '#ffc93c' : '#17a398', 3.5);
    W.wire(c, [x + 24.5 + bw + 8, y + 70, x + 24.5 + bw + 8, y + 87], 4, '#ffc93c');

    if (p.boost) {
      const blink = p.boostT < 2 && Math.sin(t * 16) > 0;
      c.save();
      c.translate(44, p.power ? 206 : 134);
      W.ell(c, 0, 0, 29, 29, blink ? '#fff3d6' : BOOST[p.boost], 4.5);
      icon(c, p.boost, t);
      c.beginPath();
      c.arc(0, 0, 36, -Math.PI / 2, -Math.PI / 2 + (W.TAU * p.boostT) / p.boostMax);
      c.strokeStyle = '#fff3d6';
      c.lineWidth = 7;
      c.stroke();
      c.restore();
    }
    if (p.power) {
      const [col, k] = POWER[p.power];
      const blink = p.powT < 2 && Math.sin(t * 16) > 0;
      c.save();
      c.translate(44, 134);
      W.ell(c, 0, 0, 29, 29, blink ? '#fff3d6' : col, 4.5);
      icon(c, k, t);
      c.beginPath();
      c.arc(0, 0, 36, -Math.PI / 2, -Math.PI / 2 + (W.TAU * p.powT) / p.powMax);
      c.strokeStyle = '#fff3d6';
      c.lineWidth = 7;
      c.stroke();
      c.restore();
    }
    c.restore();
    const narrow = g.vw < 900;
    W.text(c, `${g.meters()} m`, narrow ? g.vw / 2 + 120 : g.vw / 2 + 60, 42 + g.insetY, 36, '#fff3d6');
  };

  const banner = (c, g) => {
    const b = g.banner;
    if (!b) return;
    const u = b.t, inn = W.out(Math.min(1, u / 0.35)), out = Math.pow(W.clamp((u - 2) / 0.4, 0, 1), 2);
    const size = Math.min(70, g.vw / 11);
    c.save();
    c.translate(g.vw / 2 + (1 - inn) * g.vw - out * g.vw * 1.2, g.vh * 0.32);
    c.rotate(-0.05 + Math.sin(u * 5) * 0.015);
    c.font = `${size}px ${W.FONT}`;
    const w = c.measureText(b.text).width + 90, h = size * 1.5;
    W.poly(c, [-w / 2 - 34, -h * 0.3, -w / 2 + 30, -h * 0.3, -w / 2 + 30, h * 0.7, -w / 2 - 34, h * 0.7, -w / 2 - 10, h * 0.2], '#c93423', 5);
    W.poly(c, [w / 2 + 34, -h * 0.3, w / 2 - 30, -h * 0.3, w / 2 - 30, h * 0.7, w / 2 + 34, h * 0.7, w / 2 + 10, h * 0.2], '#c93423', 5);
    W.rect(c, -w / 2, -h / 2, w, h, 14, '#f0482e', 6);
    [...b.text].reduce((x, ch, i) => {
      const cw = c.measureText(ch).width;
      c.save();
      c.translate(x + cw / 2, size * 0.06 - Math.abs(Math.sin(u * 7 - i * 0.45)) * 9);
      W.text(c, ch, 0, 0, size, i % 2 ? '#ffc93c' : '#fff3d6');
      c.restore();
      c.font = `${size}px ${W.FONT}`;
      return x + cw;
    }, -(w - 90) / 2);
    c.restore();
  };

  const bubble = (c, x, y, dir, t) => {
    const k = Math.sin(t * 14) * 6;
    c.save();
    c.translate(x, y);
    W.ell(c, 0, 0, 37, 34, '#fff3d6', 4.5);
    W.poly(c, [-15, 26, 5, 31, -24, 50], '#fff3d6', 4.5);
    W.ell(c, -4, 21, 17, 9, '#fff3d6', 0);
    c.rotate({ up: 0, down: Math.PI, left: -Math.PI / 2, right: Math.PI / 2 }[dir]);
    c.translate(0, k * 0.6);
    W.poly(c, [0, -22, 19, 0, 8, 0, 8, 18, -8, 18, -8, 0, -19, 0], '#f0482e', 4);
    c.restore();
  };

  const lids = (c, g, amount) => {
    if (amount < 0.01) return;
    const h = g.vh * amount;
    c.fillStyle = '#1c0f18';
    c.globalAlpha = 0.93;
    c.beginPath();
    c.moveTo(0, -5);
    c.lineTo(g.vw, -5);
    c.lineTo(g.vw, h * 0.7);
    c.quadraticCurveTo(g.vw / 2, h * 0.7 + h * 0.6, 0, h * 0.7);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(0, g.vh + 5);
    c.lineTo(g.vw, g.vh + 5);
    c.lineTo(g.vw, g.vh - h * 0.5);
    c.quadraticCurveTo(g.vw / 2, g.vh - h * 0.9, 0, g.vh - h * 0.5);
    c.closePath();
    c.fill();
    c.globalAlpha = 1;
  };

  const rush = (c, g, power) => {
    if (power < 0.02) return;
    c.save();
    c.globalAlpha = power * 0.6;
    c.fillStyle = '#fff3d6';
    const r = Math.hypot(g.vw, g.vh) / 2;
    c.translate(g.vw / 2, g.vh / 2);
    const seed = Math.floor(g.time * 14);
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * W.TAU + W.hash(i + seed) * 0.2;
      const s = r * (0.68 + W.hash(i * 3 + seed) * 0.24);
      const e = 0.016 + W.hash(i * 7 + seed) * 0.02;
      c.beginPath();
      c.moveTo(Math.cos(a) * s, Math.sin(a) * s);
      c.lineTo(Math.cos(a - e) * r * 1.2, Math.sin(a - e) * r * 1.2);
      c.lineTo(Math.cos(a + e) * r * 1.2, Math.sin(a + e) * r * 1.2);
      c.fill();
    }
    c.restore();
  };

  const bars = (c, g, k) => {
    if (k < 0.01) return;
    c.fillStyle = '#1c0f18';
    const h = g.vh * 0.09 * k;
    c.fillRect(0, 0, g.vw, h);
    c.fillRect(0, g.vh - h, g.vw, h + 2);
  };

  const iris = (c, g, x, y, r) => {
    const max = Math.hypot(g.vw, g.vh);
    if (r >= 1) return;
    c.beginPath();
    c.rect(-5, -5, g.vw + 10, g.vh + 10);
    c.arc(x, y, Math.max(0, r * max), 0, W.TAU, true);
    c.fillStyle = '#1c0f18';
    c.fill('evenodd');
    if (r > 0) {
      c.beginPath();
      c.arc(x, y, r * max, 0, W.TAU);
      c.strokeStyle = '#f0482e';
      c.lineWidth = 12;
      c.stroke();
    }
  };

  return { draw, banner, bubble, lids, rush, bars, iris };
})();
