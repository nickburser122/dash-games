W.drawMug = (c, x, y, s, face, rot = 0, t = 0) => {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(s, s);
  c.lineCap = c.lineJoin = 'round';
  c.beginPath();
  c.arc(22, 0, 13, -1.4, 1.4);
  c.strokeStyle = W.INK;
  c.lineWidth = 14;
  c.stroke();
  c.strokeStyle = '#fff3d6';
  c.lineWidth = 6;
  c.stroke();
  c.beginPath();
  c.moveTo(-23, -20);
  c.lineTo(23, -20);
  c.quadraticCurveTo(23, 22, 10, 22);
  c.lineTo(-10, 22);
  c.quadraticCurveTo(-23, 22, -23, -20);
  c.closePath();
  W.paint(c, '#fff3d6', 4);
  W.ell(c, 0, -20, 23, 8, '#7a3f1e', 4);
  W.ell(c, -5, -21, 8, 2.5, '#b8713c', 0);
  if (face) {
    const wild = face === 'wired', nap = face === 'sleepy';
    [-8, 8].forEach((ex, i) => {
      if (nap) W.wire(c, [ex - 5, 0, ex, 3, ex + 5, 0], 3.5, W.INK);
      else {
        W.ell(c, ex, -1, wild ? 7 : 4, wild ? 8 : 5.5, wild ? '#fff' : W.INK, wild ? 3 : 0);
        if (wild) W.ell(c, ex + Math.sin(t * 30 + i) * 2, -1, 2.4, 2.4, W.INK, 0);
      }
    });
    if (nap) W.ell(c, 0, 11, 4, 3, W.INK, 0);
    else {
      c.beginPath();
      c.arc(0, 6, wild ? 9 : 6, 0.1, Math.PI - 0.1);
      c.closePath();
      W.paint(c, '#f0482e', 3);
    }
  }
  c.restore();
};

W.drawDonut = (c, x, y, s) => {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  W.ell(c, 0, 2, 25, 24, '#d9924e', 4);
  W.ell(c, 0, -2, 22, 19, '#ff7f9f', 3);
  W.ell(c, 0, 0, 7, 7, '#fff3d6', 4);
  [[-14, -4, '#fff'], [-5, -14, '#ffc93c'], [9, -13, '#17a398'], [15, 0, '#fff'], [6, 11, '#ffc93c'], [-10, 9, '#17a398']].forEach(([a, b, k]) => W.wire(c, [a, b, a + 4, b + 2], 4, k));
  c.restore();
};

W.actors = (() => {
  const eyes = (c, x, y, r, t, mad = 0.25, look = -3) => {
    [[-r * 0.95, 1], [r * 0.95, -1]].forEach(([o, s]) => {
      W.ell(c, x + o, y, r, r * 1.25, '#fff', 3.5);
      W.ell(c, x + o + look, y + 1, r * 0.4, r * 0.5, W.INK, 0);
      W.wire(c, [x + o - r, y - r * 1.2 - mad * 14 * s, x + o + r, y - r * 1.2 + mad * 14 * s], 5, W.INK);
    });
  };

  const feet = (c, t, w, color, rate = 9) => {
    [0, Math.PI].forEach((o, i) => {
      const a = t * rate + o;
      const x = (i ? w : -w) + Math.cos(a) * 6, y = Math.min(0, Math.sin(a)) * 10;
      W.hose(c, i ? w : -w, -20, i ? w + 3 : -w - 3, -10, x, y - 6, 6, color);
      W.ell(c, x - 4, y - 5, 12, 6, color, 3.5);
    });
  };

  const draw = {
    spikes(c, e) {
      const n = Math.max(1, Math.round(e.w / 34));
      const a = Math.max(0, 1 - e.near / 260) * Math.sin(e.t * 34) * 2;
      for (let i = 0; i < n; i++) {
        const x = -e.w / 2 + 17 + i * 34 + a;
        W.poly(c, [x - 17, 3, x - 1, -44, x + 17, 3], '#e6e9ea', 4.5);
        W.poly(c, [x + 2, -1, x, -33, x + 12, -1], '#93a5ad', 0);
      }
      W.rect(c, -e.w / 2 - 5, -6, e.w + 10, 10, 4, '#f0482e', 4);
    },

    torch(c, e, r) {
      const lunge = e.act;
      const hop = Math.abs(Math.sin(e.t * 7)) * 9;
      c.translate(-lunge * 14, -hop);
      c.rotate(Math.sin(e.t * 7) * 0.08 - lunge * 0.35);
      feet(c, e.t, 7, '#8a4b2c', 14);
      W.rect(c, -12, -60, 24, 46, 8, '#f3cf8e', 4);
      W.hose(c, -11, -36, -28, -30 - lunge * 16, -30 - lunge * 14, -46 - lunge * 8, 5, '#f3cf8e');
      W.hose(c, 11, -36, 28, -26, 26, -48, 5, '#f3cf8e');
      r.drawFlame(c, 0, -52, 1 + lunge * 0.7);
      W.ell(c, 0, -57, 21, 18, '#f0482e', 4);
      eyes(c, -4, -60, 6.5, e.t);
      W.poly(c, [-12, -48, 6, -48, -3, -42 + lunge * 7], '#fff3d6', 3);
    },

    bonk(c, e) {
      const s = e.act;
      const wind = s < 0.5 ? -W.smooth(s * 2) * 0.9 : -0.9 + W.out((s - 0.5) * 2) * 2.5;
      const swing = s > 0 ? wind : Math.sin(e.t * 4) * 0.12;
      feet(c, e.t, 13, '#6a4a3f');
      c.scale(1 + Math.sin(e.t * 8) * 0.03, 1 - Math.sin(e.t * 8) * 0.03);
      W.ell(c, 0, -37, 31, 33, '#a8745a', 4.5);
      W.ell(c, -5, -28, 19, 20, '#e8bf98', 0);
      W.ell(c, 16, -66, 8, 8, '#a8745a', 4);
      W.ell(c, -18, -66, 8, 8, '#a8745a', 4);
      eyes(c, -8, -51, 7, e.t, 0.35);
      W.ell(c, -14, -39, 9, 6, '#f0482e', 3.5);
      W.rect(c, -14, -32, 7, 10, 2, '#fff', 3);
      W.rect(c, -7, -32, 7, 10, 2, '#fff', 3);
      c.save();
      c.translate(10, -40);
      c.rotate(-swing + 0.2);
      W.wire(c, [0, 0, 0, -56], 13, W.INK);
      W.wire(c, [0, 0, 0, -56], 6, '#d99a4e');
      W.rect(c, -27, -82, 54, 32, 6, '#ffc93c', 4.5);
      W.rect(c, -27, -82, 11, 32, 4, '#f0482e', 4);
      W.ell(c, 0, -4, 9, 9, '#a8745a', 4);
      c.restore();
    },

    crab(c, e) {
      const k = e.act;
      const gap = 1 - k + Math.sin(e.t * 9) * 0.08;
      feet(c, e.t, 21, '#c93b4a', 12);
      feet(c, e.t + 1, 11, '#c93b4a', 12);
      W.wire(c, [-10, -40, -14, -62], 5, W.INK);
      W.wire(c, [8, -40, 10, -62], 5, W.INK);
      W.ell(c, 0, -28, 35, 22, '#ff5f6d', 4.5);
      eyes(c, -2, -62, 9, e.t, 0.18);
      c.beginPath();
      c.arc(-4, -30, 11, 0.1, Math.PI - 0.1);
      c.closePath();
      W.paint(c, '#7c1c33', 3.5);
      [-1, 1].forEach(s => {
        const x = -6 + s * (18 + gap * 44), y = -72 - k * 10;
        W.hose(c, s * 28, -34, s * 56, -40, x, y + 14, 7, '#ff5f6d');
        c.save();
        c.translate(x, y);
        c.scale(-s, 1);
        W.rect(c, -4, -21, 13, 42, 6, '#fff3d6', 4);
        W.ell(c, -9, 0, 17, 22, '#ff5f6d', 4.5);
        W.ell(c, -14, -8, 4, 7, '#ffb0b0', 0, 0.4);
        c.restore();
      });
    },

    puffer(c, e) {
      const s = 0.82 + e.act * 0.5 + Math.sin(e.t * 6) * 0.04;
      c.translate(0, -54 + Math.sin(e.t * 4) * 9);
      c.rotate(Math.sin(e.t * 4) * 0.1);
      c.scale(s, s);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * W.TAU, r = 27 + e.act * 9;
        W.poly(c, [Math.cos(a - 0.17) * 24, Math.sin(a - 0.17) * 24, Math.cos(a) * (r + 9), Math.sin(a) * (r + 9), Math.cos(a + 0.17) * 24, Math.sin(a + 0.17) * 24], '#ffc93c', 3.5);
      }
      W.poly(c, [22, 0, 47, -15 + Math.sin(e.t * 16) * 7, 47, 15 + Math.sin(e.t * 16) * 7], '#ff8a3c', 4);
      W.ell(c, 0, 0, 29, 28, '#ffc93c', 4.5);
      W.ell(c, -3, 11, 20, 14, '#fff3d6', 0);
      eyes(c, -7, -7, 8.5, e.t, 0.2);
      W.ell(c, -13, 11, 6 + e.act * 3, 5 + e.act * 4, '#f0482e', 4);
    },

    cloud(c, e) {
      const y = -46 + Math.sin(e.t * 5) * 5;
      [[-14, 0], [12, 1.6]].forEach(([x, o]) => {
        const k = Math.sin(e.t * 10 + o) * 7;
        W.poly(c, [x - 5, y + 9, x + 9, y + 9, x + 3 + k, y + 24, x + 12 + k, y + 24, x - 4 + k * 1.4, 0, x - 1 + k, y + 30, x - 9 + k * 0.6, y + 30], '#ffd83d', 3.5);
      });
      c.fillStyle = W.INK;
      const parts = [[-22, 0, 17], [0, -12, 23], [22, 0, 17], [0, 5, 22]];
      parts.forEach(([x, dy, r]) => W.ell(c, x, y + dy, r + 4.5, r + 4.5, W.INK, 0));
      parts.forEach(([x, dy, r]) => W.ell(c, x, y + dy, r, r, e.act > 0.2 ? '#8996b8' : '#a9b6cf', 0));
      eyes(c, -6, y - 6, 8, e.t, 0.4);
      W.wire(c, [-16, y + 12, -10, y + 8, -4, y + 12, 2, y + 8], 4, W.INK);
    },

    piano(c, e) {
      c.translate(0, -e.off);
      const sw = Math.sin(e.t * 2.2) * 0.05;
      if (!e.dead) {
        c.translate(0, -900);
        c.rotate(sw * 0.2);
        W.wire(c, [0, -600, 0, 790], 11, W.INK);
        W.wire(c, [0, -600, 0, 790], 5, '#e3b36b');
        c.translate(0, 900);
        W.poly(c, [-50, -118, 0, -166, 50, -118], null, 5);
      }
      W.rect(c, -58, -122, 116, 78, 8, '#8c2f39', 4.5);
      W.rect(c, -48, -112, 96, 34, 5, '#b8434c', 3.5);
      W.rect(c, -64, -54, 128, 26, 6, '#8c2f39', 4.5);
      W.rect(c, -58, -46, 116, 14, 2, '#fff', 3);
      for (let i = 0; i < 10; i++) {
        const dip = Math.sin(e.t * 9 + i * 2) > 0.75 ? 3 : 0;
        W.rect(c, -52 + i * 11, -46 + dip, 6, 8, 1, W.INK, 0);
      }
      W.rect(c, -52, -28, 12, 26, 3, '#6d2430', 4);
      W.rect(c, 40, -28, 12, 26, 3, '#6d2430', 4);
    },

    anvil(c, e) {
      if (e.fall !== undefined && e.fall > 0) {
        const k = e.drop ? 1 - e.fall / 720 : 0;
        const r = 12 + k * 34 + (e.warn ? Math.sin(e.t * 24) * 4 : 0);
        c.globalAlpha = 0.5;
        W.ell(c, 0, -1, r, r * 0.22, W.INK, 0);
        c.globalAlpha = 1;
        if (!e.drop) return;
      }
      c.translate(0, -(e.fall || 0));
      const s = e.sq || 1;
      c.scale(1 / s, s);
      c.beginPath();
      c.moveTo(-40, -52);
      c.lineTo(34, -52);
      c.lineTo(34, -36);
      c.quadraticCurveTo(12, -32, 13, -15);
      c.lineTo(27, 0);
      c.lineTo(-25, 0);
      c.lineTo(-11, -15);
      c.quadraticCurveTo(-11, -34, -40, -52);
      c.closePath();
      W.paint(c, '#5b6b7d', 5);
      W.wire(c, [-22, -46, 27, -46], 5, '#a5b6c4');
    },

    roller(c, e) {
      c.translate(0, -28);
      c.rotate(e.spin || 0);
      W.ell(c, 0, 0, 28, 28, '#274b8f', 5);
      W.ell(c, -9, -9, 5, 5, W.INK, 0);
      W.ell(c, 5, -13, 5, 5, W.INK, 0);
      W.ell(c, 3, 1, 5, 5, W.INK, 0);
      c.beginPath();
      c.arc(0, 0, 21, 0.6, 1.7);
      c.strokeStyle = '#7fa6e8';
      c.lineWidth = 5;
      c.stroke();
    },

    rake(c, e) {
      const u = e.whack ? W.out(Math.min(1, e.whack)) : 0;
      c.translate(-18, -4);
      c.rotate(-u * 1.7);
      W.wire(c, [0, 0, 105, 0], 12, W.INK);
      W.wire(c, [0, 0, 105, 0], 5, '#e3a857');
      W.wire(c, [0, -20, 0, 6], 10, W.INK);
      for (let i = 0; i < 4; i++) W.wire(c, [-2, -18 + i * 8, -15, -22 + i * 8], 5, i % 2 ? '#93a5ad' : W.INK);
      W.wire(c, [0, -19, 0, 5], 4, '#f0482e');
    }
  };

  const render = (c, e, rig, time) => {
    c.save();
    c.lineCap = c.lineJoin = 'round';
    if (W.PICKUPS[e.k]) {
      const b = Math.sin(time * 4 + e.t) * 6;
      const s = (e.k === 'mega' ? 1.35 : 0.88) * (1 + Math.sin(time * 8 + e.t) * 0.05);
      c.translate(e.x, e.y + b);
      c.save();
      c.rotate(time * 0.8);
      W.starPath(c, 0, 0, 46 * s, 34 * s, 10);
      c.globalAlpha = 0.55;
      W.paint(c, e.k === 'donut' ? '#ffd0dc' : '#fff0a8', 0);
      c.restore();
      if (e.k === 'donut') W.drawDonut(c, 0, 0, 1);
      else {
        for (let i = -1; i < 2; i++) {
          c.beginPath();
          for (let j = 0; j < 7; j++) c.lineTo(i * 11 * s + Math.sin(time * 5 + j * 0.9 + i) * 4, (-29 - j * 5) * s);
          c.strokeStyle = '#fff';
          c.lineWidth = 4.5;
          c.globalAlpha = 0.8;
          c.stroke();
          c.globalAlpha = 1;
        }
        W.drawMug(c, 0, 0, s, e.k === 'mega' ? 'wired' : 'ok', Math.sin(time * 5 + e.t) * 0.12, time);
      }
      c.restore();
      return;
    }
    c.translate(e.x, e.y - (e.lift || 0));
    if (e.side) {
      c.rotate(-Math.PI / 2);
      if (e.side < 0) c.scale(1, -1);
    }
    if (e.dead) {
      c.translate(0, -e.h / 2);
      c.rotate(e.rot);
      c.translate(0, e.h / 2);
    }
    draw[e.k](c, e, rig);
    c.restore();
  };

  return { render };
})();
