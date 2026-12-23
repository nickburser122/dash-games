W.PAL = [
  { sky: '#ffe3a6', glow: '#fff1cc', orb: '#ffa53a', far: '#f0b184', mid: '#dd8468', near: '#ad5a5a', top: '#f4fbf4', soil: '#3aa497', deep: '#2c8b83', soup: '#f0482e', foam: '#ffab3d' },
  { sky: '#d3a77c', glow: '#e4bf95', orb: '#ffdf93', far: '#ad7853', mid: '#875640', near: '#5e3a36', top: '#ffc93c', soil: '#5d4a55', deep: '#483945', soup: '#7a3f1e', foam: '#e3b98a' },
  { sky: '#ffd58a', glow: '#ffe7b0', orb: '#ff7a4d', far: '#f2a071', mid: '#dd7257', near: '#b9524c', top: '#ffc46b', soil: '#a8453f', deep: '#8b3539', soup: '#f0482e', foam: '#ffab3d' },
  { sky: '#8fd8cf', glow: '#b9ebdc', orb: '#fff3d6', far: '#62b9b8', mid: '#3d929d', near: '#2b6f82', top: '#f6e3b5', soil: '#9b5158', deep: '#7d3f4c', soup: '#7a3f1e', foam: '#e3b98a' },
  { sky: '#2c4a7c', glow: '#3d6291', orb: '#fff0b8', far: '#2f6b86', mid: '#22566f', near: '#1b4259', top: '#8fce74', soil: '#3f6266', deep: '#2f4d55', soup: '#8c4fc0', foam: '#e0a8ff' },
  { sky: '#ffc7bd', glow: '#ffe0cf', orb: '#ffc93c', far: '#f7a08f', mid: '#e9826f', near: '#c0604f', top: '#fff0cd', soil: '#c97a41', deep: '#a95f31', soup: '#b8651f', foam: '#ffc96b' },
  { sky: '#4a3f8c', glow: '#5b4fa3', orb: '#fff6c9', far: '#6a5fb6', mid: '#857acd', near: '#5a4e9d', top: '#ffffff', soil: '#b5abea', deep: '#9e94da', soup: '#e07fc0', foam: '#ffd3f0' }
];

W.scenery = (() => {
  const palette = x => {
    const u = x / W.ZONE, i = W.zoneAt(x);
    const f = W.clamp((u - Math.floor(u) - 0.88) / 0.12, 0, 1);
    const a = W.PAL[i], b = W.PAL[(i + 1) % W.PAL.length], o = {};
    for (const k in a) o[k] = W.mix(a[k], b[k], f);
    o.zone = i;
    o.fade = f;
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

  const gear = (c, x, y, r, rot, col) => {
    sketch(c, col, () => {
      c.beginPath();
      for (let j = 0; j < 36; j++) {
        const a = rot + (j / 36) * W.TAU, q = Math.floor(j / 2) % 2 ? r : r * 0.8;
        c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
      }
      c.closePath();
    });
    c.globalAlpha = 0.35;
    W.ell(c, x, y, r * 0.34, r * 0.34, '#fff3d6', 3);
    c.globalAlpha = 1;
  };

  const props = [
    (c, x, y, h, r, col, i, t) => {
      const k = i % 4;
      if (k === 0) {
        const w = 74 + r * 24;
        h *= 1.25;
        sketch(c, col, () => {
          c.beginPath();
          c.moveTo(x - w, y + 900);
          c.lineTo(x - w, y - h + 26);
          c.quadraticCurveTo(x - w, y - h, x - w + 26, y - h);
          c.lineTo(x + w - 26, y - h);
          c.quadraticCurveTo(x + w, y - h, x + w, y - h + 26);
          c.lineTo(x + w, y + 900);
        });
        c.globalAlpha = 0.4;
        W.wire(c, [x - w + 8, y - h * 0.58, x + w - 8, y - h * 0.58], 5, W.INK);
        W.wire(c, [x - w + 24, y - h * 0.86, x - w + 24, y - h * 0.68], 9, '#fff3d6');
        W.wire(c, [x - w + 24, y - h * 0.46, x - w + 24, y - h * 0.16], 9, '#fff3d6');
        W.rect(c, x + 6, y - h * 0.86, 34, 26, 3, '#fff3d6', 0);
        c.globalAlpha = 1;
      } else if (k === 1) {
        const w = 78 + r * 40;
        c.fillStyle = col;
        c.fillRect(x - w * 1.3, y - 6, w * 2.6, 900);
        W.wire(c, [x + w * 0.7, y - h * 0.5, x + w * 1.25, y - h * 0.95], 26, col);
        c.beginPath();
        c.arc(x, y - h * 0.8, w * 0.74, Math.PI, 0);
        c.strokeStyle = col;
        c.lineWidth = 15;
        c.stroke();
        sketch(c, col, () => {
          c.beginPath();
          c.moveTo(x - w, y);
          c.quadraticCurveTo(x - w, y - h, x, y - h);
          c.quadraticCurveTo(x + w, y - h, x + w, y);
          c.closePath();
        });
        c.globalAlpha = 0.5;
        for (let j = 0; j < 3; j++) {
          const u = (t * 0.5 + j / 3 + r) % 1;
          W.ell(c, x + w * 1.3 + u * 34, y - h - u * 90, 8 + u * 20, 8 + u * 18, '#fff', 0);
        }
        c.globalAlpha = 1;
      } else if (k === 2) {
        const w = 104 + r * 40;
        c.fillStyle = col;
        c.fillRect(x - w, y - 8, w * 2, 900);
        for (let j = 0; j < 2; j++) {
          const sy = y - h * (0.5 + j * 0.56);
          sketch(c, col, () => { c.beginPath(); c.rect(x - w, sy, w * 2, 13); });
          for (let q = 0; q < 4; q++) {
            const v = W.hash(i * 7 + j * 4 + q), jx = x - w + 28 + q * w * 0.52, jh = 26 + v * 34;
            sketch(c, W.mix(col, v < 0.5 ? '#fff3d6' : '#f0482e', 0.28), () => { c.beginPath(); c.rect(jx - 15, sy - jh, 30, jh); });
          }
        }
      } else {
        const w = 60 + r * 30;
        sketch(c, col, () => {
          c.beginPath();
          c.moveTo(x - w, y + 900);
          c.lineTo(x - w * 0.8, y - h * 0.5);
          c.lineTo(x - w * 0.6, y - h * 0.5);
          c.lineTo(x - w * 0.8, y - h * 1.25);
          c.lineTo(x + w * 0.8, y - h * 1.25);
          c.lineTo(x + w * 0.6, y - h * 0.5);
          c.lineTo(x + w * 0.8, y - h * 0.5);
          c.lineTo(x + w, y + 900);
        });
        c.globalAlpha = 0.35;
        W.ell(c, x, y - h * 0.25, 18, 18, '#fff3d6', 3);
        W.wire(c, [x, y - h * 0.25, x + 9, y - h * 0.25 - 9], 4, W.INK);
        c.globalAlpha = 1;
      }
    },
    (c, x, y, h, r, col, i, t) => {
      const k = i % 3, w = 68 + r * 40;
      c.fillStyle = col;
      c.fillRect(x - w * 1.6, y - 5, w * 3.2, 900);
      if (k === 0) {
        h *= 1.2;
        W.wire(c, [x + w * 0.5, y - h * 0.35, x + w * 1.4, y - h * 0.35, x + w * 1.4, y + 200], 20, col);
        sketch(c, col, () => {
          c.beginPath();
          c.moveTo(x - w, y - h);
          c.lineTo(x + w, y - h);
          c.lineTo(x + w, y - h * 0.55);
          c.lineTo(x + w * 0.3, y - h * 0.2);
          c.lineTo(x + w * 0.3, y + 30);
          c.lineTo(x - w * 0.3, y + 30);
          c.lineTo(x - w * 0.3, y - h * 0.2);
          c.lineTo(x - w, y - h * 0.55);
          c.closePath();
        });
        c.globalAlpha = 0.35;
        W.ell(c, x, y - h * 0.76, 19, 24, '#fff3d6', 3, 0.5);
        c.globalAlpha = 1;
      } else if (k === 1) {
        gear(c, x, y - h * 0.45, h * 0.52, t * 0.7 * (i % 2 ? 1 : -1), col);
        gear(c, x + h * 0.72, y - h * 0.16, h * 0.32, -t * 1.1 * (i % 2 ? 1 : -1), col);
      } else {
        h *= 1.35;
        sketch(c, col, () => {
          c.beginPath();
          c.moveTo(x - w * 0.6, y + 900);
          c.lineTo(x - w * 0.36, y - h);
          c.lineTo(x + w * 0.36, y - h);
          c.lineTo(x + w * 0.6, y + 900);
        });
        c.globalAlpha = 0.45;
        W.wire(c, [x - w * 0.38, y - h + 24, x + w * 0.38, y - h + 24], 12, '#fff3d6');
        for (let j = 0; j < 4; j++) {
          const u = (t * 0.3 + j / 4 + r) % 1;
          W.ell(c, x + u * 50, y - h - 10 - u * 120, 12 + u * 30, 11 + u * 24, '#fff3d6', 0);
        }
        c.globalAlpha = 1;
      }
    },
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
    },
    (c, x, y, h, r, col, i, t) => {
      const w = 96 + r * 50, n = 2 + (i % 3), breathe = Math.sin(t * 1.4 + i) * 4;
      c.fillStyle = col;
      c.fillRect(x - w * 1.5, y - 5, w * 3, 900);
      let py = y + 8;
      for (let j = 0; j < n; j++) {
        const ph = Math.min(62, h / n), q = w * (1 - j * 0.13), o = (W.hash(i * 3 + j) - 0.5) * 24;
        const top = py - ph - (j === n - 1 ? breathe : 0);
        sketch(c, j % 2 ? W.mix(col, '#ff9fd0', 0.3) : W.mix(col, '#fff3d6', 0.22), () => {
          c.beginPath();
          c.moveTo(x + o - q, top);
          c.quadraticCurveTo(x + o, top - 15, x + o + q, top);
          c.quadraticCurveTo(x + o + q * 0.9, (top + py) / 2, x + o + q, py);
          c.quadraticCurveTo(x + o, py + 12, x + o - q, py);
          c.quadraticCurveTo(x + o - q * 0.9, (top + py) / 2, x + o - q, top);
        });
        py = top - 2;
      }
      c.beginPath();
      c.arc(x, py - 34, 26, 0.6, 4.6);
      c.quadraticCurveTo(x - 9, py - 32, x + 21, py - 19);
      c.closePath();
      W.paint(c, '#fff0a8', 3);
    }
  ];

  const stars = (c, g, a) => {
    for (let i = 0; i < 34; i++) {
      const x = (((W.hash(i) * 1700 - g.cam.x * 0.02) % (g.vw + 40)) + g.vw + 40) % (g.vw + 40) - 20;
      const y = W.hash(i + 60) * g.vh * 0.55, s = 3 + W.hash(i + 9) * 5 + Math.sin(g.time * 3 + i) * 1.6;
      c.globalAlpha = a * 0.85;
      W.starPath(c, x, y, s, s * 0.35, 4, 0);
      W.paint(c, '#fff6c9', 0);
    }
    c.globalAlpha = 1;
  };

  const decor = {
    0: (c, g, a, ox, oy) => {
      c.globalAlpha = a * 0.3;
      c.strokeStyle = '#e0a765';
      c.lineWidth = 3;
      c.beginPath();
      const off = (g.cam.x * 0.03) % 92;
      for (let x = -off; x < g.vw + 92; x += 92) { c.moveTo(x, 0); c.lineTo(x, g.vh * 0.75); }
      for (let y = 20; y < g.vh * 0.75; y += 92) { c.moveTo(0, y); c.lineTo(g.vw, y); }
      c.stroke();
      c.globalAlpha = a;
      W.rect(c, ox - 126, oy - 104, 252, 208, 12, null, 24);
      c.strokeStyle = '#fffaf0';
      c.lineWidth = 15;
      c.stroke();
      W.wire(c, [ox, oy - 104, ox, oy + 104], 9, '#fffaf0');
      W.wire(c, [ox - 126, oy, ox + 126, oy], 9, '#fffaf0');
      W.poly(c, [ox - 150, oy - 120, ox - 40, oy - 120, ox - 118, oy - 10 + Math.sin(g.time * 2) * 7, ox - 150, oy + 40], '#f0725c', 4);
      W.poly(c, [ox + 150, oy - 120, ox + 40, oy - 120, ox + 118, oy - 10 - Math.sin(g.time * 2) * 7, ox + 150, oy + 40], '#f0725c', 4);
      const span = 210, o2 = g.cam.x * 0.09;
      for (let i = Math.floor(o2 / span) - 1; i * span - o2 < g.vw + span; i++) {
        const x = i * span - o2, k = ((i % 3) + 3) % 3, len = 34 + W.hash(i) * 40;
        c.save();
        c.translate(x, -4);
        c.rotate(Math.sin(g.time * 1.8 + i) * 0.09);
        W.wire(c, [0, 0, 0, len + 30], 6, W.INK);
        if (k === 0) { W.ell(c, 0, len + 56, 34, 34, '#5b6b7d', 4); W.ell(c, 0, len + 56, 24, 24, '#7d8fa0', 0); }
        else if (k === 1) { W.rect(c, -15, len + 26, 30, 46, 7, '#cfe0e4', 4); W.wire(c, [-5, len + 34, -5, len + 60], 4, W.INK); W.wire(c, [5, len + 34, 5, len + 60], 4, W.INK); }
        else W.ell(c, 0, len + 50, 17, 25, '#e3a857', 4);
        c.restore();
      }
      c.globalAlpha = 1;
    },
    1: (c, g, a) => {
      const o = g.cam.x * 0.08;
      c.globalAlpha = a;
      for (let i = Math.floor(o / 300) - 1; i * 300 - o < g.vw + 300; i++) {
        const x = i * 300 - o;
        gear(c, x, g.vh * 0.17, 54 + W.hash(i) * 34, g.time * (i % 2 ? 0.8 : -0.8), '#b98659');
        c.globalAlpha = a;
      }
      W.wire(c, [-20, 13, g.vw + 20, 13], 30, W.INK);
      W.wire(c, [-20, 13, g.vw + 20, 13], 21, '#8d9aa3');
      const m = g.cam.x * 0.1 + g.time * 90;
      for (let i = Math.floor(m / 180); i * 180 - m < g.vw + 90; i++) {
        const x = i * 180 - m;
        W.wire(c, [x, 18, x, 52], 5, W.INK);
        W.drawMug(c, x, 74, 0.85, W.hash(i) < 0.5 ? 'ok' : 'wired', Math.sin(g.time * 4 + i) * 0.16, g.time);
      }
      c.globalAlpha = 1;
    },
    4: (c, g, a) => stars(c, g, a),
    6: (c, g, a, ox, oy) => {
      stars(c, g, a);
      c.globalAlpha = a;
      [-19, 19].forEach(x => {
        c.beginPath();
        c.arc(ox + x, oy - 4, 10, 0.2, Math.PI - 0.2);
        c.strokeStyle = W.INK;
        c.lineWidth = 4;
        c.stroke();
      });
      W.ell(c, ox, oy + 22, 7 + Math.sin(g.time * 1.6) * 3, 6 + Math.sin(g.time * 1.6) * 3, W.INK, 0);
      W.poly(c, [ox - 58, oy - 32, ox + 50, oy - 44, ox + 104, oy - 104 + Math.sin(g.time * 2) * 8], '#ff7f9f', 5);
      W.ell(c, ox + 106, oy - 106 + Math.sin(g.time * 2) * 8, 13, 13, '#fff', 4);
      c.globalAlpha = 1;
    }
  };

  const layer = (c, g, par, gap, base, hMin, hMax, key, pal, seed) => {
    const off = g.cam.x * par;
    const y = base - (g.cam.y - g.bgBase) * par * 0.55;
    const i0 = Math.floor((off - g.vw / 2) / gap) - 1, i1 = Math.ceil((off + g.vw / 2) / gap) + 1;
    c.fillStyle = pal[key];
    c.fillRect(0, y - 1, g.vw, g.vh + 900);
    for (let i = i0; i <= i1; i++) {
      const r = W.hash(i * 3.7 + seed);
      const x = i * gap + (r - 0.5) * gap * 0.5;
      const z = W.zoneAt(Math.max(0, x / par));
      props[z](c, x - off + g.vw / 2, y, W.lerp(hMin, hMax, W.hash(i * 5.1 + seed)), r, pal[key], i + 600, g.time);
    }
  };

  const back = (c, g) => {
    const pal = palette(Math.max(0, g.cam.x));
    g.pal = pal;
    const { vw, vh } = g;
    c.fillStyle = pal.sky;
    c.fillRect(0, 0, vw, vh);
    const ox = vw * 0.72, cy = g.cam.y - g.bgBase, oy = vh * 0.24 - cy * 0.02;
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
    const z1 = (pal.zone + 1) % W.PAL.length;
    if (decor[pal.zone] && pal.fade < 1) decor[pal.zone](c, g, 1 - pal.fade, ox, oy);
    if (decor[z1] && pal.fade > 0) decor[z1](c, g, pal.fade, ox, oy);
    const open = (pal.zone < 2 ? 1 - pal.fade : 0) + (z1 < 2 ? pal.fade : 0);

    for (let i = 0; i < 6 && open < 0.95; i++) {
      const span = vw + 460;
      const raw = i * 331 - g.cam.x * (0.03 + (i % 3) * 0.012) - g.time * 7;
      const x = ((raw % span) + span) % span - 230;
      const y = vh * (0.1 + W.hash(i + 2) * 0.32) - cy * 0.04;
      c.globalAlpha = 0.85 * (1 - open);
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

  const face = (c, s, x0, x1, y, bot, lines, top = -1e9) => {
    const pal = W.PAL[s.zone];
    c.fillStyle = pal.soil;
    c.fillRect(x0, y, x1 - x0, bot - y);
    c.fillStyle = pal.deep;
    const from = Math.max(y, top);
    if (s.zone === 0) {
      for (let i = Math.ceil(x0 / 58); i * 58 + 58 <= x1; i++) {
        for (let j = Math.floor((from + 34) / 58); j * 58 < bot; j++) if ((i + j) % 2 && j * 58 > y + 6) c.fillRect(i * 58, j * 58, 58, 58);
      }
    } else if (s.zone === 1) {
      for (let i = Math.ceil(x0 / 160); i * 160 + 150 <= x1; i++) {
        for (let j = Math.floor(from / 130); j * 130 < bot; j++) {
          const px = i * 160, py = j * 130 + 20;
          if (py < y + 30) continue;
          W.rect(c, px, py, 146, 112, 8, pal.deep, 0);
          [[12, 12], [134, 12], [12, 100], [134, 100]].forEach(([u, v]) => W.ell(c, px + u, py + v, 5, 5, '#8d7a82', 0));
        }
      }
    }
    const a = Math.floor(x0 / 150), b = Math.ceil(x1 / 150);
    for (let i = a; i <= b && s.zone > 1; i++) {
      for (let j = Math.floor((from - 150) / 170); j < bot / 170; j++) {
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

  const pipe = (c, g, s, left, right, top, bot) => {
    const P = s.plunge, pal = W.PAL[s.zone];
    const y0 = Math.max(P.top - 10, top - 20), y1 = Math.min(P.end, bot + 20);
    if (y1 <= y0) return;
    const a = s.x0, b = s.x1;
    c.fillStyle = '#3c2547';
    c.fillRect(a, y0, b - a, y1 - y0);
    c.fillStyle = '#4a2f57';
    for (let j = Math.floor(y0 / 120) - 1; j * 120 < y1; j++) {
      if (j % 2) continue;
      c.beginPath();
      const ya = j * 120;
      c.moveTo(a, W.clamp(ya, y0, y1));
      c.lineTo(P.cx, W.clamp(ya + 90, y0, y1));
      c.lineTo(b, W.clamp(ya, y0, y1));
      c.lineTo(b, W.clamp(ya + 120, y0, y1));
      c.lineTo(P.cx, W.clamp(ya + 210, y0, y1));
      c.lineTo(a, W.clamp(ya + 120, y0, y1));
      c.fill();
    }
    const drift = g.cam.y * 0.4;
    for (let j = Math.floor((y0 - drift) / 230) - 1; j * 230 + drift < y1 + 80; j++) {
      const h = W.hash(j * 1.7 + 3), x = a + 110 + h * 420, y = j * 230 + drift;
      if (y < P.top + 70 || y > P.end - 70) continue;
      c.globalAlpha = 0.55;
      if (h < 0.35) {
        W.ell(c, x, y, 38, 46, '#8a6a9c', 4);
        W.ell(c, x, y, 28, 35, '#cbb3d8', 3);
        W.wire(c, [x, y, x + Math.cos(g.time * 6) * 20, y + Math.sin(g.time * 6) * 20], 4, W.INK);
        W.wire(c, [x, y, x, y - 14], 4, W.INK);
      } else if (h < 0.7) W.drawMug(c, x, y, 1.1, 'sleepy', g.time * (h - 0.5) * 6, g.time);
      else {
        W.rect(c, x - 40, y - 30, 80, 60, 5, '#8a6a9c', 4);
        W.rect(c, x - 30, y - 20, 60, 40, 3, '#ffc93c', 3);
        W.ell(c, x, y + 2, 12, 12, '#ffcfa3', 3);
      }
      c.globalAlpha = 1;
    }
    for (let i = 0; i < 9; i++) {
      const x = a + 50 + W.hash(i) * 540, y = top + ((W.hash(i + 4) * 900 - g.time * 1100) % (bot - top) + (bot - top)) % (bot - top);
      if (y < P.top || y + 90 > P.end) continue;
      c.globalAlpha = 0.25;
      W.wire(c, [x, y, x, y + 90], 5, '#fff3d6');
      c.globalAlpha = 1;
    }
    const R = { zone: s.zone };
    face(c, R, b - 18, b + 1100, Math.max(P.top, y0), y1, false, y0);
    W.wire(c, [a + 6, y0, a + 6, y1], 25, W.INK);
    W.wire(c, [a + 6, y0, a + 6, y1], 15, pal.top);
    W.wire(c, [b - 6, y0, b - 6, y1], 25, W.INK);
    W.wire(c, [b - 6, y0, b - 6, y1], 15, pal.top);
    if (P.top > top - 30) W.rect(c, b - 24, P.top - 2, 1130, 19, 8, pal.top, 4.5);
    if (P.end < bot + 30) {
      W.wire(c, [b, P.end, b + 1100, P.end], 5, W.INK);
      W.rect(c, a - 16, P.end - 18, 46, 38, 12, pal.top, 5);
      W.rect(c, b - 30, P.end - 18, 46, 38, 12, pal.top, 5);
    }
  };

  const ground = (c, g, left, right, top, bot) => {
    for (const s of g.world.segs) {
      if (s.x1 < left - 40 || s.x0 > right + 40) continue;
      const x0 = Math.max(s.x0, left - 60), x1 = Math.min(s.x1, right + 60);
      const hue = W.PAL[s.zone];
      if (s.sky) {
        const list = [];
        for (let i = Math.floor(x0 / 86); i * 86 < x1 + 40; i++) {
          const x = i * 86, r = 44 + W.hash(i) * 26;
          if (x > s.x0 - 10 && x < s.x1 + 10) list.push([x, s.y + 22 + Math.sin(g.time * 1.6 + i) * 7, r]);
        }
        list.forEach(([x, y, r]) => W.ell(c, x, y, r + 5, r + 5, W.INK, 0));
        list.forEach(([x, y, r]) => W.ell(c, x, y, r, r, '#fff6e6', 0));
        c.fillStyle = '#fff6e6';
        c.fillRect(x0, s.y + 34, x1 - x0, bot - s.y);
        continue;
      }
      if (s.surf) {
        c.beginPath();
        c.moveTo(x0, bot);
        for (let x = x0; x <= x1 + 13; x += 14) c.lineTo(Math.min(x, x1), s.y + 6 + Math.sin(x * 0.022 + g.time * 5) * 7);
        c.lineTo(x1, bot);
        c.closePath();
        W.paint(c, '#7a3f1e', 5);
        for (let j = 0; j < 4; j++) {
          c.beginPath();
          for (let x = x0; x <= x1; x += 14) c.lineTo(x, s.y + 24 + j * 44 + Math.sin(x * 0.02 + j * 2 + g.time * (5 - j)) * 7);
          c.strokeStyle = j ? '#95522b' : '#e3b98a';
          c.lineWidth = j ? 8 : 11;
          c.stroke();
        }
        for (let i = Math.floor(x0 / 210); i * 210 < x1; i++) {
          const x = i * 210 + W.hash(i) * 90;
          if (x > s.x0 + 30 && x < s.x1 - 30) W.ell(c, x, s.y + 60 + W.hash(i + 5) * 90 + Math.sin(g.time * 3 + i) * 6, 17, 8, '#e3b98a', 0);
        }
        continue;
      }
      if (s.plunge) pipe(c, g, s, left, right, top, bot);
      if (s.soup) {
        c.beginPath();
        c.moveTo(s.x0, bot);
        for (let x = s.x0; x <= s.x1 + 11; x += 12) c.lineTo(Math.min(x, s.x1), s.y + Math.sin(x * 0.045 + g.time * 5) * 6);
        c.lineTo(s.x1, bot);
        c.closePath();
        W.paint(c, hue.soup, 5);
        c.beginPath();
        for (let x = s.x0 + 12; x <= s.x1 - 12; x += 12) c.lineTo(x, s.y + 18 + Math.sin(x * 0.045 + g.time * 5) * 6);
        c.strokeStyle = hue.foam;
        c.lineWidth = 9;
        c.stroke();
        for (let i = 0; i < 4; i++) {
          const u = (g.time * 0.9 + W.hash(i + s.x0)) % 1;
          const r = 5 + u * 13;
          if (u < 0.9) W.ell(c, W.lerp(s.x0 + 28, s.x1 - 28, W.hash(i * 7 + s.x0)), s.y + 8 - u * 14, r, r, hue.foam, 3.5);
        }
        continue;
      }
      if (s.y > bot) continue;
      face(c, s, x0, x1, s.y, bot, true, top);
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
      if (s.zone === 1) {
        W.rect(c, x0 - 5, s.y, x1 - x0 + 10, 25, 11, '#4b3f4a', 4.5);
        for (let x = Math.ceil((x0 + g.time * 130) / 62) * 62 - g.time * 130; x < x1 - 22; x += 62) if (x > x0 + 4) W.poly(c, [x + 18, s.y + 5, x + 4, s.y + 12, x + 18, s.y + 20], '#ffc93c', 0);
      } else W.paint(c, pal.top, 4.5);
      if (s.shaft) for (let y = s.y + 80; y < s.shaft.bot + 270; y += 72) W.wire(c, [s.x0 + 3, y, s.x0 + 18, y - 9], 5, pal.top);
      for (let i = i0; i < i1; i += 1) {
        const h = W.hash(i * 1.9 + 4);
        if (h < 0.86) continue;
        const x = i * 46;
        const sway = Math.sin(g.time * 3 + i) * 4;
        if (s.zone === 0) {
          if (i % 2) {
            W.rect(c, x - 11, s.y - 34, 22, 34, 6, '#ff8a6b', 4);
            W.rect(c, x - 9, s.y - 43, 18, 12, 5, '#dfe6e8', 4);
          } else {
            W.wire(c, [x, s.y, x, s.y - 18], 6, W.INK);
            W.ell(c, x + sway * 0.3, s.y - 34, 13, 18, null, 4);
            W.ell(c, x + sway * 0.3, s.y - 34, 5, 17, null, 3.5);
          }
        } else if (s.zone === 1) {
          W.rect(c, x - 8, s.y - 26, 16, 26, 3, '#8d9aa3', 4);
          c.save();
          c.translate(x, s.y - 30);
          c.rotate(g.time * 2 + i);
          W.ell(c, 0, 0, 14, 14, null, 5);
          W.wire(c, [-13, 0, 13, 0], 5, '#f0482e');
          W.wire(c, [0, -13, 0, 13], 5, '#f0482e');
          c.restore();
          const u = (g.time * 1.2 + h) % 1;
          c.globalAlpha = 0.6 * (1 - u);
          W.ell(c, x + u * 14, s.y - 46 - u * 60, 6 + u * 17, 6 + u * 15, '#fff', 0);
          c.globalAlpha = 1;
        } else if (s.zone === 6) {
          W.wire(c, [x, s.y, x, s.y - 34], 5, W.INK);
          W.starPath(c, x, s.y - 44, 17, 8, 5, sway * 0.06 - 0.3);
          W.paint(c, '#ffe27a', 4);
        } else if (s.zone === 2) {
          W.wire(c, [x, s.y, x + sway * 0.3, s.y - 34], 15, W.INK);
          W.wire(c, [x, s.y, x + sway * 0.3, s.y - 34], 8, '#5d9e6b');
        } else if (s.zone === 3) {
          W.rect(c, x - 9, s.y - 24, 18, 24, 3, '#c5656a', 4);
          W.rect(c, x - 13, s.y - 32, 26, 10, 3, '#f6e3b5', 4);
        } else if (s.zone === 4) {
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
      face(c, s, xl - w, xl, t, b, false, top);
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
