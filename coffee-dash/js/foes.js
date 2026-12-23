(() => {
  const { draw, eyes, feet } = W.actors;
  const old = { spikes: draw.spikes, piano: draw.piano, roller: draw.roller };
  const S = Math.sin, C = Math.cos;

  const wing = (c, x, y, s, flap, color) => {
    c.save();
    c.translate(x, y);
    c.scale(s, 1);
    c.rotate(flap);
    c.beginPath();
    c.moveTo(0, 6);
    c.quadraticCurveTo(14, -34, 52, -30);
    c.quadraticCurveTo(50, -16, 40, -14);
    c.quadraticCurveTo(40, -2, 27, -1);
    c.quadraticCurveTo(22, 12, 0, 12);
    c.closePath();
    W.paint(c, color, 4);
    c.restore();
  };

  Object.assign(draw, {
    bean(c, e, t) {
      c.rotate(0.6 + S(t * 6 + e.x * 0.03) * 0.35);
      W.ell(c, 0, 0, 11, 15, '#8a4b2c', 4);
      W.ell(c, -4, -5, 3, 5, '#c98552', 0);
      c.beginPath();
      c.moveTo(1, -13);
      c.bezierCurveTo(-6, -4, 7, 4, 0, 13);
      c.strokeStyle = W.INK;
      c.lineWidth = 3;
      c.stroke();
    },

    gift(c, e, t) {
      const b = 1 + S(t * 9) * 0.06;
      c.save();
      c.rotate(t);
      W.starPath(c, 0, 0, 62, 44, 10);
      c.globalAlpha = 0.6;
      W.paint(c, '#bff6ee', 0);
      c.restore();
      c.scale(b, 2 - b);
      c.rotate(S(t * 7) * 0.12);
      W.rect(c, -28, -18, 56, 42, 7, '#17a398', 4.5);
      W.rect(c, -33, -28, 66, 16, 6, '#5fe0cf', 4.5);
      W.rect(c, -7, -27, 14, 50, 2, '#ffc93c', 3.5);
      W.ell(c, -13, -36, 13, 8, '#ffc93c', 4, 0.5);
      W.ell(c, 13, -36, 13, 8, '#ffc93c', 4, -0.5);
      W.ell(c, 0, -31, 6, 6, '#f0482e', 3.5);
    },

    spikes(c, e) {
      if (e.zone !== 0) return old.spikes(c, e);
      const n = Math.max(1, Math.round(e.w / 34));
      const a = Math.max(0, 1 - Math.abs(e.near) / 260) * S(e.t * 34) * 2.5;
      for (let i = 0; i < n; i++) {
        const x = -e.w / 2 + 17 + i * 34 + a;
        W.wire(c, [x, 4, x, -20], 13, W.INK);
        W.wire(c, [x, 4, x, -20], 6, '#dfe6e8');
        W.wire(c, [x - 11, -42, x - 11, -22, x + 11, -22, x + 11, -42], 11, W.INK);
        W.wire(c, [x, -22, x, -45], 11, W.INK);
        W.wire(c, [x - 11, -42, x - 11, -22, x + 11, -22, x + 11, -42], 5, '#dfe6e8');
        W.wire(c, [x, -22, x, -45], 5, '#dfe6e8');
      }
      W.rect(c, -e.w / 2 - 6, -7, e.w + 12, 11, 4, '#ffc93c', 4);
    },

    piano(c, e) {
      if (e.zone === 1) {
        const far = W.clamp(Math.abs(e.near) / 360, 0, 1);
        const y = -e.off - Math.abs(S(e.t * 5)) * 90 * far;
        if (!e.dead) {
          W.rect(c, -20, y - 900, 40, 800, 4, '#8d9aa3', 5);
          for (let i = 0; i < 6; i++) W.wire(c, [-18, y - 170 - i * 60, 18, y - 185 - i * 60], 5, '#c7d1d6');
        }
        W.rect(c, -46, y - 126, 92, 34, 8, '#5b6b7d', 5);
        W.rect(c, -60, y - 98, 120, 98, 12, '#ff8a3c', 5);
        eyes(c, 0, y - 62, 14, e.t, 0.45);
        for (let i = 0; i < 6; i++) W.poly(c, [-56 + i * 19, y - 4, -46 + i * 19, y - 24, -36 + i * 19, y - 4], '#fff', 3.5);
        return;
      }
      if (e.zone === 0 || e.zone === 5) {
        c.translate(0, -e.off);
        c.save();
        c.translate(0, -300);
        c.rotate(S(e.t * 2.6) * 0.05);
        c.translate(0, 300);
        if (!e.dead) {
          W.wire(c, [0, -900, 0, -124], 11, W.INK);
          W.wire(c, [0, -900, 0, -124], 5, '#e3b36b');
        }
        W.wire(c, [-52, -92, -30, -128, 30, -128, 52, -92], 15, W.INK);
        W.wire(c, [-52, -92, -30, -128, 30, -128, 52, -92], 7, '#5b6b7d');
        c.beginPath();
        c.moveTo(-58, -92);
        c.lineTo(58, -92);
        c.quadraticCurveTo(60, 0, 30, 0);
        c.lineTo(-30, 0);
        c.quadraticCurveTo(-60, 0, -58, -92);
        c.closePath();
        W.paint(c, '#d6453a', 5);
        W.rect(c, -64, -102, 128, 17, 8, '#ff8a6b', 4.5);
        eyes(c, -4, -56, 12, e.t, 0.1);
        W.ell(c, -3, -22, 15, 9 + S(e.t * 9) * 3, '#7c1c33', 4);
        for (let i = 0; i < 3; i++) W.ell(c, -34 + i * 33, -112 - Math.abs(S(e.t * 5 + i * 1.7)) * 16, 9, 9, '#8fce74', 3.5);
        c.restore();
        return;
      }
      old.piano(c, e);
    },

    roller(c, e) {
      if (e.zone === 0) {
        c.translate(0, -28);
        c.rotate(e.spin || 0);
        W.ell(c, 0, 0, 29, 28, '#9c4a34', 5);
        [[-12, -8, 6], [8, -13, 5], [13, 8, 6], [-6, 12, 5], [0, -1, 4]].forEach(([x, y, r]) => W.ell(c, x, y, r, r * 0.8, '#c9694a', 0));
        W.wire(c, [-26, -4, -10, -18, 6, -10, 20, -20], 7, '#f0482e');
        return;
      }
      if (e.zone === 1) {
        c.translate(0, -28);
        c.rotate(e.spin || 0);
        W.ell(c, 0, 0, 28, 28, '#b9743e', 5);
        W.ell(c, 0, 0, 20, 20, '#d9985a', 4);
        W.wire(c, [-17, 0, 17, 0], 4, W.INK);
        W.wire(c, [0, -17, 0, 17], 4, W.INK);
        W.ell(c, 0, 0, 6, 8, '#6d3a1e', 3);
        return;
      }
      old.roller(c, e);
    },

    pin(c, e) {
      const s = e.act;
      const a = s < 0.55 ? -0.35 - W.smooth(s / 0.55) * 0.5 : -0.85 + W.out((s - 0.55) / 0.45) * 1.5;
      const b = S(e.t * 9);
      feet(c, e.t, 11, '#4a3a55', 12);
      c.scale(1 + b * 0.03, 1 - b * 0.03);
      W.ell(c, 0, -38, 28, 30, '#fff3d6', 4.5);
      W.wire(c, [-10, -26, -10, -20], 5, W.INK);
      W.wire(c, [-10, -40, -10, -36], 5, W.INK);
      W.ell(c, -3, -66, 22, 19, '#ffc7a0', 4.5);
      W.ell(c, -22, -64, 9, 7, '#ff8a6b', 4);
      eyes(c, -8, -74, 6.5, e.t, 0.4);
      c.beginPath();
      c.moveTo(-14, -58);
      c.quadraticCurveTo(-34, -48 + b * 3, -38, -62 + b * 4);
      c.quadraticCurveTo(-26, -52, -12, -56);
      c.quadraticCurveTo(4, -48, 14, -60 + b * 4);
      c.quadraticCurveTo(8, -44, -14, -52);
      c.closePath();
      W.paint(c, '#4b2b2a', 3.5);
      [[-14, -98, 13], [2, -104, 15], [16, -96, 12]].forEach(([x, y, r]) => W.ell(c, x, y + b * 2, r + 4, r + 4, W.INK, 0));
      [[-14, -98, 13], [2, -104, 15], [16, -96, 12]].forEach(([x, y, r]) => W.ell(c, x, y + b * 2, r, r, '#fff', 0));
      W.rect(c, -16, -96, 34, 15, 4, '#fff', 4);
      c.save();
      c.translate(4, -46);
      c.rotate(a);
      W.hose(c, 10, 6, 6, -34, -6, -58, 7, '#fff3d6');
      W.hose(c, -14, 6, -30, -30, -36, -52, 7, '#fff3d6');
      W.rect(c, -70, -74, 94, 11, 5, '#a8683c', 4);
      W.rect(c, -56, -82, 66, 27, 9, '#e3b071', 4.5);
      W.wire(c, [-46, -75, -2, -75], 4, '#f7d6a5');
      c.restore();
    },

    toaster(c, e) {
      const up = e.off / 130, sq = 1 + (up - 0.4) * 0.3;
      c.translate(0, -e.off);
      feet(c, e.t, 14, '#5b6b7d', 15);
      c.scale(1 / sq, sq);
      const pop = up * 28;
      W.rect(c, -20, -76 - pop, 17, 34, 5, '#e3a857', 4);
      W.rect(c, 2, -72 - pop * 1.3, 17, 34, 5, '#d98f42', 4);
      W.rect(c, -30, -57, 60, 46, 13, '#cfe0e4', 4.5);
      W.rect(c, -24, -52, 9, 32, 4, '#fff', 0);
      W.wire(c, [-22, -57, 22, -57], 7, W.INK);
      eyes(c, -4, -38, 8, e.t, 0.35);
      W.wire(c, [-16, -20, -10, -24, -4, -20, 2, -24, 8, -20], 4, W.INK);
      W.rect(c, 26, -42 + pop * 0.5, 11, 9, 3, '#f0482e', 3.5);
    },

    penguin(c, e) {
      const k = S(e.t * 13);
      c.translate(0, -3);
      c.rotate(k * 0.05);
      for (let i = 0; i < 3; i++) W.wire(c, [42 + i * 13, -6 - i * 9, 62 + i * 16 + k * 5, -6 - i * 9], 4, '#dff6ff');
      W.poly(c, [32, -20, 54, -34 + k * 7, 48, -12], '#ff8a3c', 4);
      W.poly(c, [30, -12, 55, -6 - k * 7, 42, 0], '#ff8a3c', 4);
      W.ell(c, 4, -22, 37, 22, '#35406b', 4.5);
      W.ell(c, 0, -13, 30, 12, '#fff', 0);
      W.ell(c, -25, -34, 19, 18, '#35406b', 4.5);
      W.ell(c, -30, -31, 12, 12, '#fff', 0);
      eyes(c, -29, -37, 6, e.t, 0.3);
      W.poly(c, [-38, -32, -60, -26, -38, -21], '#ffc93c', 4);
      W.wire(c, [-13, -46, -9, -18], 14, W.INK);
      W.wire(c, [-13, -46, -9, -18], 7, '#f0482e');
      W.poly(c, [-9, -44, 20, -54 + k * 8, 17, -40 + k * 8, -8, -34], '#f0482e', 4);
      W.hose(c, 6, -26, 20, -40 - k * 8, 34, -40 - k * 14, 9, '#35406b');
    },

    bat(c, e) {
      const f = S(e.t * 19);
      c.translate(0, -e.off - 20);
      c.rotate(S(e.t * 5) * 0.12);
      wing(c, 12, 0, 1, -0.3 + f * 0.6, '#7a5bb5');
      wing(c, -12, 0, -1, -0.3 + f * 0.6, '#7a5bb5');
      W.poly(c, [-17, -14, -20, -38, -4, -20], '#5f4496', 4);
      W.poly(c, [17, -14, 18, -38, 3, -20], '#5f4496', 4);
      W.ell(c, 0, 0, 21, 21, '#5f4496', 4.5);
      eyes(c, -3, -5, 8, e.t, 0.4);
      W.ell(c, -3, 10, 10, 6, '#2b1823', 3);
      W.poly(c, [-10, 6, -7, 15, -4, 6], '#fff', 0);
      W.poly(c, [0, 6, 3, 15, 6, 6], '#fff', 0);
      if (e.steal) W.drawMug(c, 0, 42, 0.72, 'sleepy', f * 0.2, e.t);
    },

    sheep(c, e) {
      const k = S(e.t * 6);
      c.translate(0, -e.off);
      c.rotate(-0.12 + e.off * 0.001 + k * 0.04);
      [[-22, 8], [-10, -4], [14, 6], [26, -6]].forEach(([x, o]) => W.hose(c, x, -20, x - 3 + o * k * 0.5, -8, x + o * 1.2, 0, 6, '#4b3f63'));
      const puff = [[-24, -30, 17], [-6, -42, 19], [16, -38, 18], [28, -26, 15], [2, -24, 21]];
      puff.forEach(([x, y, r]) => W.ell(c, x, y, r + 4.5, r + 4.5, W.INK, 0));
      puff.forEach(([x, y, r]) => W.ell(c, x, y, r, r, '#fff', 0));
      W.ell(c, -34, -36, 15, 17, '#4b3f63', 4.5);
      W.ell(c, -20, -44, 10, 5, '#4b3f63', 3.5, 0.5);
      [-40, -30].forEach(x => {
        c.beginPath();
        c.arc(x, -39, 4.5, 0.2, Math.PI - 0.2);
        c.strokeStyle = '#fff';
        c.lineWidth = 3;
        c.stroke();
      });
      W.poly(c, [-47, -48, -21, -54, -14 + k * 5, -76], '#5fe0cf', 4);
      W.ell(c, -14 + k * 5, -77, 6, 6, '#fff', 3.5);
      if (e.steal) W.drawMug(c, -8, -84, 0.72, 'sleepy', k * 0.2, e.t);
    },

    chicken(c, e) {
      const k = S(e.t * 22), run = e.run ? 1 : 0.3;
      feet(c, e.t, 9, '#ff8a3c', e.run ? 26 : 10);
      c.translate(0, -Math.abs(k) * 6 * run);
      W.poly(c, [-18, -50, -44, -62 + k * 6, -38, -44, -48, -34 + k * 5, -20, -32], '#ffe9c4', 4);
      W.ell(c, 0, -36, 27, 22, '#fff', 4.5);
      wing(c, 2, -34, -0.7, -0.2 + k * 0.5 * run, '#ffe9c4');
      W.wire(c, [16, -42, 22, -66], 27, W.INK);
      W.wire(c, [16, -42, 22, -66], 19, '#fff');
      W.ell(c, 23, -70, 14, 14, '#fff', 4);
      W.wire(c, [16, -83, 20, -93, 25, -84, 31, -92, 33, -80], 6, '#f0482e');
      eyes(c, 24, -73, 6, e.t, 0, 1);
      W.poly(c, [34, -73, 52, -67 + k * 2, 34, -62], '#ffc93c', 4);
      W.ell(c, 35, -56, 5, 8, '#f0482e', 3);
    },

    egg(c, e) {
      if (e.used) {
        W.ell(c, 0, -3, 38, 9, '#fff', 4);
        W.ell(c, 4, -8, 14, 9, '#ffc93c', 3.5);
        return;
      }
      c.rotate(S(e.t * 15) * 0.14);
      W.ell(c, 0, -20, 17, 21, '#fff6e0', 4.5);
      W.wire(c, [-14, -20, -6, -26, 0, -18, 7, -25, 14, -19], 3, W.INK);
      W.ell(c, -6, -31, 4, 5, '#fff', 0);
    },

    goose(c, e) {
      const f = S(e.t * 13);
      c.translate(0, -20);
      c.rotate(-0.05 + S(e.t * 3) * 0.08);
      wing(c, 2, -4, 1, 0.1 + f * 0.7, '#c4d3dc');
      W.poly(c, [28, -4, 52, -14, 47, 7], '#fff', 4);
      W.ell(c, 6, 0, 31, 17, '#fff', 4.5);
      W.wire(c, [-18, -4, -38, -14], 20, W.INK);
      W.wire(c, [-18, -4, -38, -14], 12, '#fff');
      W.ell(c, -42, -17, 14, 13, '#fff', 4);
      W.poly(c, [-51, -19, -76, -13 + f * 2, -51, -8], '#ff8a3c', 4);
      W.wire(c, [-54, -22, -28, -22], 8, '#8a4b2c');
      W.ell(c, -44, -22, 9, 8, '#bff6ee', 4);
      W.ell(c, -46, -21, 3, 4, W.INK, 0);
      W.poly(c, [-29, -14, -8, -34 - f * 6, 2, -26 - f * 6, -24, -6], '#f0482e', 4);
      wing(c, 4, 0, 0.9, -0.1 - f * 0.7, '#fff');
    },

    clock(c, e) {
      const f = S(e.t * 17), z = S(e.t * 40) * 2;
      c.translate(z, -29);
      wing(c, 22, -4, 0.8, f * 0.6, '#fff3d6');
      wing(c, -22, -4, -0.8, f * 0.6, '#fff3d6');
      W.ell(c, -15, -27, 12, 9, '#ffc93c', 4, -0.5);
      W.ell(c, 15, -27, 12, 9, '#ffc93c', 4, 0.5);
      W.ell(c, 0, 0, 28, 28, '#5fe0cf', 5);
      W.ell(c, 0, 0, 21, 21, '#fff', 3.5);
      eyes(c, 0, -5, 6.5, e.t, 0.4);
      W.ell(c, -1, 10, 8, 5 + Math.abs(f) * 3, '#f0482e', 3.5);
    },

    shelf(c, e) {
      const w = e.w, s = e.s;
      const wob = S(e.t * 3) * 1.5;
      W.poly(c, [s * (w / 2), 0, s * (w / 2), 46, s * (w / 2 - 54), 0], '#8a4b2c', 4.5);
      W.rect(c, -w / 2, -20 + wob, w, 21, 6, '#d98f42', 5);
      W.wire(c, [-w / 2 + 16, -10 + wob, w / 2 - 18, -10 + wob], 4, '#f2bd76');
      const cols = ['#f0482e', '#17a398', '#ffc93c', '#7a5bb5'];
      const n = Math.floor(w / 60);
      for (let i = 0; i < n; i++) {
        const x = -w / 2 + 34 + i * 58, k = W.hash(i + Math.floor(e.y));
        if (k < 0.45) W.drawMug(c, x, -36 + wob, 0.7, k < 0.2 ? 'sleepy' : 'ok', 0, e.t);
        else {
          W.rect(c, x - 12, -56 + wob, 12, 36, 2, cols[i % 4], 4);
          W.rect(c, x + 1, -50 + wob, 12, 30, 2, cols[(i + 1) % 4], 4);
        }
      }
    },

    sweeper(c, e) {
      const dx = (e.bx || e.x) - e.x;
      W.wire(c, [dx * 0.5, -520, 0, -60], 11, W.INK);
      W.wire(c, [dx * 0.5, -520, 0, -60], 5, '#e3b36b');
      c.translate(0, -33);
      c.rotate(-dx * 0.0018);
      W.ell(c, 0, 0, 35, 35, '#ffc93c', 5);
      W.ell(c, 0, 0, 26, 26, '#fff3d6', 4);
      eyes(c, 0, -4, 8, e.t, 0.3, dx > 0 ? 3 : -3);
      W.wire(c, [-10, 13, -4, 10, 3, 13, 10, 10], 4, W.INK);
    },

    shark(c, e) {
      const k = S(e.t * 7);
      const up = W.clamp(1 - Math.abs(e.near) / 520, 0, 1);
      c.translate(0, 6 - up * 4 + k * 3);
      c.rotate(-0.08 + k * 0.05);
      W.poly(c, [2, -28, 26, -62, 28, -22], '#6d8fb0', 4.5);
      c.beginPath();
      c.moveTo(38, 4);
      c.quadraticCurveTo(30, -36, -4, -38);
      c.quadraticCurveTo(-34, -36, -40, -14);
      c.quadraticCurveTo(-34, 4, -26, 4);
      c.closePath();
      W.paint(c, '#7fa6c8', 4.5);
      W.poly(c, [-37, -12, -8, -14, -14, 5, -30, 4], '#7c1c33', 3.5);
      for (let i = 0; i < 3; i++) W.poly(c, [-34 + i * 9, -13, -29 + i * 9, -4 - up * 2, -25 + i * 9, -14], '#fff', 2.5);
      eyes(c, -12, -27, 6.5, e.t, 0.45);
      W.ell(c, -34, 6, 14, 6, '#e3b98a', 0);
      W.ell(c, 24, 7, 20, 6, '#e3b98a', 0);
    },

    crouton(c, e) {
      const k = S(e.t * 3);
      c.translate(0, 8 + k * 4);
      c.rotate(k * 0.12);
      W.rect(c, -30, -46, 60, 48, 9, '#e3a857', 5);
      W.rect(c, -22, -38, 44, 32, 6, '#f7d6a5', 0);
      eyes(c, 0, -26, 7.5, e.t, -0.2);
      W.ell(c, 0, -10, 6, 4, '#7c1c33', 3);
      W.ell(c, 0, 5, 36, 6, '#e3b98a', 0);
    },

    pad(c, e) {
      const f = e.fire ? Math.max(0, 1 - e.fire * 1.4) * Math.abs(S(e.fire * 22)) : 0;
      const h = 15 + f * 58 + S(e.t * 6) * 2;
      const pts = [];
      for (let i = 0; i < 7; i++) pts.push(i % 2 ? 20 : -20, -5 - (h - 7) * (i / 6));
      W.rect(c, -40, -8, 80, 12, 5, '#5b6b7d', 4.5);
      W.wire(c, pts, 10, W.INK);
      W.wire(c, pts, 4.5, '#cfe0e4');
      W.rect(c, -44, -h - 13, 88, 17, 9, '#f0482e', 4.5);
      W.poly(c, [-9, -h - 1, 0, -h - 10, 9, -h - 1], '#fff3d6', 0);
      const y = -h - 40 - Math.abs(S(e.t * 5)) * 14;
      if (!e.fire) W.poly(c, [0, y - 20, 19, y, 8, y, 8, y + 16, -8, y + 16, -8, y, -19, y], '#ffc93c', 4);
    },

    banana(c, e) {
      W.wire(c, [-19, -3, 0, -13, 19, -3], 15, W.INK);
      W.wire(c, [-2, -4, 0, -14, 1, -26], 14, W.INK);
      W.wire(c, [-19, -3, 0, -13, 19, -3], 8, '#ffd83d');
      W.wire(c, [-2, -4, 0, -14, 1, -26], 7, '#ffd83d');
      W.ell(c, 1, -28, 3.5, 3.5, W.INK, 0);
    },

    rocket(c, e, r, t) {
      c.translate(0, -46 + S(t * 6) * 6);
      W.sets.rocket(c, t, 0.35);
      W.hud.bubble(c, 20, -110, 'up', t);
    }
  });
})();
