W.sets = (() => {
  const S = Math.sin, C = Math.cos;

  const rocket = (c, t, power) => {
    const f = power * (0.8 + S(t * 47) * 0.2);
    [['#f0482e', 1], ['#ffb02e', 0.68], ['#fff0a0', 0.36]].forEach(([col, k], i) => {
      W.poly(c, [-64, -22 * k, -78 - 56 * f * k, -12 * k + S(t * 31) * 6, -72 - 86 * f * k, S(t * 39 + i) * 6, -78 - 52 * f * k, 13 * k + S(t * 27) * 6, -64, 20 * k], col, i ? 0 : 4);
    });
    W.poly(c, [-54, -20, -80, -50, -34, -26], '#17a398', 4.5);
    W.poly(c, [-54, 18, -80, 46, -30, 24], '#17a398', 4.5);
    W.rect(c, -70, -21, 14, 42, 4, '#5b6b7d', 4.5);
    c.beginPath();
    c.moveTo(-60, -24);
    c.lineTo(44, -28);
    c.lineTo(44, 28);
    c.lineTo(-60, 24);
    c.closePath();
    W.paint(c, '#cfe0e4', 5);
    W.wire(c, [-50, -14, 32, -17], 6, '#fff');
    W.rect(c, -20, -28, 13, 56, 3, '#f0482e', 4);
    c.beginPath();
    c.moveTo(44, -28);
    c.quadraticCurveTo(92, -18, 94, 0);
    c.quadraticCurveTo(92, 18, 44, 28);
    c.closePath();
    W.paint(c, '#f0482e', 5);
    W.ell(c, 97, 0, 8, 8, '#ffc93c', 4);
    W.actors.eyes(c, 24, -4, 8, t, -0.2, 3);
    c.beginPath();
    c.arc(25, 10, 9, 0.1, Math.PI - 0.1);
    c.closePath();
    W.paint(c, '#7c1c33', 3.5);
  };

  const board = (c, t) => {
    c.save();
    c.translate(0, 4);
    c.rotate(S(t * 5) * 0.05);
    c.beginPath();
    c.moveTo(-68, -8);
    c.quadraticCurveTo(-72, 14, -40, 14);
    c.lineTo(50, 14);
    c.quadraticCurveTo(84, 10, 82, -14);
    c.quadraticCurveTo(66, -2, 48, -3);
    c.lineTo(-54, -3);
    c.closePath();
    W.paint(c, '#e3a857', 5);
    for (let i = 0; i < 4; i++) W.wire(c, [-44 + i * 28, 9, -32 + i * 28, 0], 5, '#fbe0b2');
    c.restore();
  };

  const chaser = (c, k, t) => {
    const slip = k.slip || 0;
    const a = k.t * 11, hop = slip ? 0 : Math.abs(S(a)) * 26;
    c.save();
    c.translate(k.x, k.y);
    if (slip) {
      const u = Math.min(1, slip / 0.8);
      c.translate(slip * 90, -S(Math.min(1, slip / 0.8) * Math.PI) * 190);
      c.translate(0, -120);
      c.rotate(-W.out(u) * Math.PI * 1.5);
      c.translate(0, 120);
      if (u >= 1) c.scale(1 + S(slip * 30) * 0.03, 1);
    }
    [0, Math.PI].forEach((o, i) => {
      const x = (i ? 42 : -42) + C(a + o) * 46, y = Math.min(0, S(a + o)) * 44;
      W.hose(c, i ? 36 : -36, -66 - hop, x * 1.2, -44, x, y - 12, 15, '#ffc93c');
      W.ell(c, x + 12, y - 9, 34, 17, '#f0482e', 5);
    });
    c.translate(0, -hop);
    c.rotate(0.08 + S(a) * 0.06);
    const z = S(t * 60) * 4;
    [-1, 1].forEach(s => {
      W.hose(c, s * 90, -140, s * 140, -170 + S(a + s) * 34, s * 126 + 20, -224 + S(a + s) * 46, 13, '#ffc93c');
      W.ell(c, s * 126 + 20, -230 + S(a + s) * 46, 21, 20, '#fff', 5);
      c.save();
      c.translate(s * 56 + z, -246);
      c.rotate(s * 0.45);
      c.beginPath();
      c.arc(0, 0, 41, Math.PI, 0);
      c.closePath();
      W.paint(c, '#ffc93c', 6);
      W.ell(c, 0, -43, 8, 8, '#f0482e', 5);
      c.restore();
    });
    W.wire(c, [0, -236, z * 5, -292], 15, W.INK);
    W.wire(c, [0, -236, z * 5, -292], 6, '#cfe0e4');
    W.ell(c, z * 5, -296, 16, 13, '#f0482e', 5);
    W.ell(c, 0, -140, 106, 106, '#f0482e', 7);
    W.ell(c, 0, -140, 84, 84, '#fff3d6', 5);
    for (let i = 0; i < 12; i++) {
      const q = (i / 12) * W.TAU;
      W.wire(c, [C(q) * 70, -140 + S(q) * 70, C(q) * 78, -140 + S(q) * 78], 5, W.INK);
    }
    if (slip) {
      [-28, 34].forEach(x => {
        c.beginPath();
        for (let q = 0; q < 14; q += 0.4) c.lineTo(x + C(q + t * 9) * q * 1.5, -168 + S(q + t * 9) * q * 1.5);
        c.strokeStyle = W.INK;
        c.lineWidth = 4;
        c.stroke();
      });
    } else W.actors.eyes(c, 8, -168, 21, t, 0.5, 7);
    const m = 20 + Math.abs(S(a)) * 13;
    W.ell(c, 6, -108, 45, m, '#7c1c33', 5);
    for (let i = 0; i < 5; i++) W.poly(c, [-24 + i * 13, -108 - m * 0.8, -18 + i * 13, -108 - m * 0.2, -12 + i * 13, -108 - m * 0.8], '#fff', 3);
    c.restore();
  };

  const bubble = (c, x, y, t) => {
    const b = S(t * 5) * 4;
    c.globalAlpha = 0.3;
    W.ell(c, x, y, 76 + b, 76 - b, '#9ff0ff', 0);
    c.globalAlpha = 0.95;
    W.ell(c, x, y, 76 + b, 76 - b, null, 7);
    c.beginPath();
    c.ellipse(x, y, 75 + b, 75 - b, 0, 0, W.TAU);
    c.strokeStyle = '#bff6ff';
    c.lineWidth = 3.5;
    c.stroke();
    c.beginPath();
    c.arc(x, y, 60, -2.7, -1.9);
    c.strokeStyle = '#fff';
    c.lineWidth = 8;
    c.stroke();
    c.globalAlpha = 1;
  };

  const ice = (c, x, y, t) => {
    c.save();
    c.translate(x, y);
    c.rotate(S(t * 17) * 0.03);
    c.globalAlpha = 0.45;
    W.rect(c, -46, -122, 92, 122, 12, '#9fe4ff', 0);
    c.globalAlpha = 1;
    W.rect(c, -46, -122, 92, 122, 12, null, 5);
    W.wire(c, [-33, -106, -33, -62], 7, '#fff');
    W.wire(c, [-33, -48, -33, -38], 7, '#fff');
    W.wire(c, [22, -112, 34, -100], 6, '#fff');
    W.poly(c, [-48, -4, -34, -4, -40, 9], '#dff6ff', 3.5);
    W.poly(c, [20, -4, 38, -4, 30, 11], '#dff6ff', 3.5);
    c.restore();
  };

  const magnet = (c, x, y, t) => {
    for (let i = 0; i < 3; i++) {
      const u = (t * 1.5 + i / 3) % 1;
      c.globalAlpha = u * 0.5;
      c.beginPath();
      c.arc(x, y, 150 * (1 - u) + 20, 0, W.TAU);
      c.strokeStyle = '#ff7f9f';
      c.lineWidth = 6;
      c.stroke();
    }
    c.globalAlpha = 1;
  };

  return { rocket, board, chaser, bubble, ice, magnet };
})();
