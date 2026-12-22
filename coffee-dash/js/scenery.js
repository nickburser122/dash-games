W.PAL = [
  { sky: '#ffd58a', glow: '#ffe7b0', orb: '#ff7a4d', far: '#f2a071', mid: '#dd7257', near: '#b9524c', top: '#ffc46b', soil: '#a8453f', deep: '#8b3539' },
  { sky: '#8fd8cf', glow: '#b9ebdc', orb: '#fff3d6', far: '#62b9b8', mid: '#3d929d', near: '#2b6f82', top: '#f6e3b5', soil: '#9b5158', deep: '#7d3f4c' },
  { sky: '#2c4a7c', glow: '#3d6291', orb: '#fff0b8', far: '#2f6b86', mid: '#22566f', near: '#1b4259', top: '#8fce74', soil: '#3f6266', deep: '#2f4d55' },
  { sky: '#ffc7bd', glow: '#ffe0cf', orb: '#ffc93c', far: '#f7a08f', mid: '#e9826f', near: '#c0604f', top: '#fff0cd', soil: '#c97a41', deep: '#a95f31' }
];

W.scenery = (() => {
  const palette = x => {
    const u = x / W.ZONE, i = W.zoneAt(x);
    const f = W.clamp((u - Math.floor(u) - 0.88) / 0.12, 0, 1);
    const a = W.PAL[i], b = W.PAL[(i + 1) % 4], o = {};
    for (const k in a) o[k] = W.mix(a[k], b[k], f);
    return o;
  };

  const sketch = (c, fill, path, line = 3) => {
    path();
    c.fillStyle = fill;
    c.fill();
    c.save();
    c.translate(7, -5);
    path();
    c.globalAlpha = 0.42;
    c.strokeStyle = W.INK;
    c.lineWidth = line;
    c.stroke();
    c.restore();
  };

  const props = [
    (c, x, y, h, r, col, i) => {
      const w = 90 + r * 130;
      sketch(c, col, () => {
        c.beginPath();
        c.moveTo(x - w, y + 900);
        c.lineTo(x - w, y);
        c.quadraticCurveTo(x - w * 0.62, y - h * 0.2, x - w * 0.58, y - h);
        c.lineTo(x + w * 0.5, y - h * (0.93 + r * 0.14));
        c.quadraticCurveTo(x + w * 0.55, y - h * 0.2, x + w, y);
        c.lineTo(x + w, y + 900);
      });
      if (i % 2) {
        c.globalAlpha = 0.3;
        W.wire(c, [x - w * 0.5, y - h * 0.68, x + w * 0.45, y - h * 0.72], 9, '#fff3d6');
        c.globalAlpha = 1;
      }
    },
    (c, x, y, h, r, col, i) => {
      const w = 62 + r * 44, lean = (r - 0.5) * 34;
      h *= 1.25;
      sketch(c, col, () => {
        c.beginPath();
        c.moveTo(x - w, y + 900);
        c.lineTo(x - w, y);
        c.lineTo(x - w * 0.8 + lean, y - h);
        c.lineTo(x + lean, y - h - (i % 3 ? 0 : 46));
        c.lineTo(x + w * 0.9 + lean, y - h + 10);
        c.lineTo(x + w, y);
        c.lineTo(x + w, y + 900);
      });
      c.fillStyle = '#fff0a8';
      for (let a = 0; a < 3; a++) {
        for (let b = 0; b < 5; b++) {
          if (W.hash(i * 31 + a * 7 + b) < 0.42) continue;
          const py = y - h + 32 + b * 40;
          c.globalAlpha = 0.6;
          c.fillRect(x - w * 0.55 + a * w * 0.45 + lean * (1 - (b * 40) / h), py, 13, 21);
        }
      }
      c.globalAlpha = 1;
    },
    (c, x, y, h, r, col) => {
      const w = 74 + r * 46;
      h *= 1.3;
      sketch(c, col, () => {
        c.beginPath();
        c.moveTo(x - w * 1.5, y + 900);
        c.lineTo(x - w * 1.5, y + 10);
        c.quadraticCurveTo(x - w * 0.6, y - 8, x - w, y - h * 0.18);
        c.lineTo(x - w * 0.42, y - h * 0.44);
        c.lineTo(x - w * 0.7, y - h * 0.5);
        c.lineTo(x + (r - 0.5) * 22, y - h);
        c.lineTo(x + w * 0.7, y - h * 0.48);
        c.lineTo(x + w * 0.4, y - h * 0.44);
        c.lineTo(x + w, y - h * 0.18);
        c.quadraticCurveTo(x + w * 0.6, y - 8, x + w * 1.5, y + 10);
        c.lineTo(x + w * 1.5, y + 900);
      });
    },
    (c, x, y, h, r, col, i) => {
      const n = 3 + Math.floor(r * 4), w = 84 + r * 50, th = Math.min(34, h / n);
      c.fillStyle = col;
      c.fillRect(x - w * 1.5, y - 5, w * 3, 900);
      for (let j = 0; j < n; j++) {
        const o = (W.hash(i * 9 + j) - 0.5) * 20;
        sketch(c, j % 2 ? col : W.mix(col, '#fff3d6', 0.3), () => {
          c.beginPath();
          c.ellipse(x + o, y - j * th - th / 2, w, th * 0.68, 0, 0, W.TAU);
        });
      }
      const ty = y - n * th;
      W.poly(c, [x - 20, ty - 5, x + 15, ty - 9, x + 20, ty + 7, x - 15, ty + 11], '#ffe27a', 3);
    }
  ];

  const layer = (c, g, par, gap, base, hMin, hMax, key, pal, seed) => {
    const off = g.cam.x * par;
    const y = base - g.cam.y * par * 0.55;
    const i0 = Math.floor((off - g.vw / 2) / gap) - 1, i1 = Math.ceil((off + g.vw / 2) / gap) + 1;
    c.fillStyle = pal[key];
    c.fillRect(0, y - 1, g.vw, g.vh + 900);
    for (let i = i0; i <= i1; i++) {
      const r = W.hash(i * 3.7 + seed);
      const x = i * gap + (r - 0.5) * gap * 0.5;
      const z = W.zoneAt(Math.max(0, x / par));
      props[z](c, x - off + g.vw / 2, y, W.lerp(hMin, hMax, W.hash(i * 5.1 + seed)), r, pal[key], i + 400);
    }
  };

  const back = (c, g) => {
    const pal = palette(Math.max(0, g.cam.x));
    g.pal = pal;
    const { vw, vh } = g;
    c.fillStyle = pal.sky;
    c.fillRect(0, 0, vw, vh);
    const ox = vw * 0.72, oy = vh * 0.24 - g.cam.y * 0.02;
    c.save();
    c.translate(ox, oy);
    c.rotate(g.time * 0.05);
    for (let i = 0; i < 12; i++) {
      c.rotate(W.TAU / 12);
      W.poly(c, [0, 0, vw * 1.2, -vw * 0.14, vw * 1.2, vw * 0.14], pal.glow, 0);
    }
    c.restore();
    W.ell(c, ox, oy, 62, 62, pal.orb, 0);
    c.globalAlpha = 0.45;
    W.ell(c, ox + 6, oy - 5, 62, 62, null, 3);
    c.globalAlpha = 1;

    for (let i = 0; i < 6; i++) {
      const span = vw + 460;
      const raw = i * 331 - g.cam.x * (0.03 + (i % 3) * 0.012) - g.time * 7;
      const x = ((raw % span) + span) % span - 230;
      const y = vh * (0.1 + W.hash(i + 2) * 0.32) - g.cam.y * 0.04;
      c.globalAlpha = 0.85;
      sketch(c, '#fff6e0', () => {
        c.beginPath();
        c.moveTo(x - 82, y + 16);
        c.quadraticCurveTo(x - 80, y - 14, x - 40, y - 9);
        c.quadraticCurveTo(x - 20, y - 48, x + 16, y - 18);
        c.quadraticCurveTo(x + 62, y - 30, x + 84, y + 16);
        c.closePath();
      }, 2.5);
      c.globalAlpha = 1;
    }
    const b = vh * 0.62;
    layer(c, g, 0.07, 250, b - 20, 90, 230, 'far', pal, 1);
    layer(c, g, 0.2, 320, b + 55, 70, 190, 'mid', pal, 8);
    layer(c, g, 0.42, 520, b + 130, 60, 130, 'near', pal, 15);
  };

  const face = (c, s, x0, x1, y, bot, lines) => {
    const pal = W.PAL[s.zone];
    c.fillStyle = pal.soil;
    c.fillRect(x0, y, x1 - x0, bot - y);
    c.fillStyle = pal.deep;
    const a = Math.floor(x0 / 150), b = Math.ceil(x1 / 150);
    for (let i = a; i <= b; i++) {
      for (let j = Math.floor((y + 50) / 170); j < bot / 170; j++) {
        const h = W.hash(i * 13.3 + j * 71.9);
        const px = i * 150 + h * 60, py = j * 170 + h * 90;
        if (h < 0.35 || px < x0 + 16 || px + 64 > x1 - 12 || py < y + 34) continue;
        W.rect(c, px, py, 36 + h * 28, 13 + h * 11, 7, pal.deep, 0);
      }
    }
    if (lines) {
      c.beginPath();
      c.moveTo(x0, bot);
      c.lineTo(x0, y);
      c.lineTo(x1, y);
      c.lineTo(x1, bot);
      c.strokeStyle = W.INK;
      c.lineWidth = 5;
      c.stroke();
    }
  };

  const ground = (c, g, left, right, top, bot) => {
    for (const s of g.world.segs) {
      if (s.x1 < left - 40 || s.x0 > right + 40) continue;
      const x0 = Math.max(s.x0, left - 60), x1 = Math.min(s.x1, right + 60);
      if (s.soup) {
        c.beginPath();
        c.moveTo(s.x0, bot);
        for (let x = s.x0; x <= s.x1 + 11; x += 12) c.lineTo(Math.min(x, s.x1), s.y + Math.sin(x * 0.045 + g.time * 5) * 6);
        c.lineTo(s.x1, bot);
        c.closePath();
        W.paint(c, '#f0482e', 5);
        c.beginPath();
        for (let x = s.x0 + 12; x <= s.x1 - 12; x += 12) c.lineTo(x, s.y + 18 + Math.sin(x * 0.045 + g.time * 5) * 6);
        c.strokeStyle = '#ffab3d';
        c.lineWidth = 9;
        c.stroke();
        for (let i = 0; i < 4; i++) {
          const u = (g.time * 0.9 + W.hash(i + s.x0)) % 1;
          const r = 5 + u * 13;
          if (u < 0.9) W.ell(c, W.lerp(s.x0 + 28, s.x1 - 28, W.hash(i * 7 + s.x0)), s.y + 8 - u * 14, r, r, '#ff8a3c', 3.5);
        }
        continue;
      }
      if (s.y > bot) continue;
      face(c, s, x0, x1, s.y, bot, true);
      const pal = W.PAL[s.zone];
      c.beginPath();
      c.moveTo(x0 - 5, s.y);
      c.lineTo(x1 + 5, s.y);
      c.lineTo(x1 + 5, s.y + 13);
      const i1 = Math.floor(x1 / 46), i0 = Math.ceil(x0 / 46);
      for (let i = i1; i >= i0; i--) {
        const d = 14 + W.hash(i) * 15;
        c.quadraticCurveTo(i * 46 + 24, s.y + d + 7, i * 46, s.y + 12);
      }
      c.lineTo(x0 - 5, s.y + 13);
      c.closePath();
      W.paint(c, pal.top, 4.5);
      if (s.shaft) for (let y = s.y + 80; y < s.shaft.bot + 270; y += 72) W.wire(c, [s.x0 + 3, y, s.x0 + 18, y - 9], 5, pal.top);
      for (let i = i0; i < i1; i += 1) {
        const h = W.hash(i * 1.9 + 4);
        if (h < 0.86) continue;
        const x = i * 46;
        const sway = Math.sin(g.time * 3 + i) * 4;
        if (s.zone === 0) {
          W.wire(c, [x, s.y, x + sway * 0.3, s.y - 34], 15, W.INK);
          W.wire(c, [x, s.y, x + sway * 0.3, s.y - 34], 8, '#5d9e6b');
        } else if (s.zone === 1) {
          W.rect(c, x - 9, s.y - 24, 18, 24, 3, '#c5656a', 4);
          W.rect(c, x - 13, s.y - 32, 26, 10, 3, '#f6e3b5', 4);
        } else if (s.zone === 2) {
          W.wire(c, [x, s.y, x, s.y - 12], 11, W.INK);
          W.wire(c, [x, s.y, x, s.y - 12], 5, '#fff3d6');
          c.beginPath();
          c.arc(x + sway * 0.2, s.y - 11, 15, Math.PI, 0);
          c.closePath();
          W.paint(c, '#ff7f9f', 4);
        } else {
          W.wire(c, [x, s.y, x + sway * 0.4, s.y - 32], 5, W.INK);
          W.ell(c, x + sway * 0.4, s.y - 38, 13, 13, '#17a398', 4);
          W.ell(c, x + sway * 0.4, s.y - 38, 6, 6, '#fff3d6', 0);
        }
      }
    }
    for (const s of g.world.segs) {
      if (!s.shaft || s.shaft.xl - 160 > right || s.x0 < left - 100) continue;
      const { xl, bot: b, top: t } = s.shaft;
      const w = 112, pal = W.PAL[s.zone], bob = 0;
      const by = t - 150 + bob;
      W.wire(c, [xl - w + 12, t, xl - w / 2 - 18, by + 62], 4, W.INK);
      W.wire(c, [xl - 12, t, xl - w / 2 + 18, by + 62], 4, W.INK);
      c.beginPath();
      c.moveTo(xl - w / 2 - 19, by + 66);
      c.bezierCurveTo(xl - w / 2 - 118, by - 10, xl - w / 2 - 76, by - 116, xl - w / 2, by - 116);
      c.bezierCurveTo(xl - w / 2 + 76, by - 116, xl - w / 2 + 118, by - 10, xl - w / 2 + 19, by + 66);
      c.closePath();
      W.paint(c, '#f0482e', 5);
      c.beginPath();
      c.ellipse(xl - w / 2, by - 25, 28, 89, 0, 0, W.TAU);
      W.paint(c, '#ffc93c', 4);
      c.save();
      W.rect(c, xl - w, t, w, b - t, 22, pal.soil, 5);
      c.clip();
      face(c, s, xl - w, xl, t, b, false);
      c.restore();
      W.rect(c, xl - w, t, w, b - t, 22, null, 5);
      W.rect(c, xl - w - 6, t - 4, w + 12, 18, 8, pal.top, 4.5);
      for (let y = t + 80; y < b - 30; y += 72) W.wire(c, [xl - 3, y, xl - 18, y - 9], 5, pal.top);
    }
  };

  const front = (c, g) => {
    const off = g.cam.x * 1.45;
    const gap = 980;
    for (let i = Math.floor((off - g.vw) / gap); i <= Math.ceil((off + g.vw) / gap); i++) {
      const r = W.hash(i + 77);
      const x = i * gap + r * 400 - off + g.vw / 2;
      const y = g.vh + 28 - g.cam.y * 0;
      c.globalAlpha = 0.9;
      c.beginPath();
      c.moveTo(x - 170, y + 10);
      for (let j = 0; j < 7; j++) {
        c.quadraticCurveTo(x - 150 + j * 46, y - 74 - W.hash(i * 5 + j) * 46, x - 124 + j * 46, y - 40);
      }
      c.lineTo(x + 180, y + 10);
      c.closePath();
      c.fillStyle = W.INK;
      c.fill();
      c.globalAlpha = 1;
    }
  };

  return { back, ground, front };
})();
