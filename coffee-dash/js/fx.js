W.fx = (() => {
  let bits = [];
  let words = [];

  const add = (k, x, y, o = {}) => {
    if (bits.length > 220) bits.shift();
    bits.push(Object.assign({ k, x, y, vx: 0, vy: 0, g: 0, life: 0.6, t: 0, r: 10, rot: W.rand(0, 6), vr: 0, color: '#fff3d6' }, o));
  };

  const puff = (x, y, n = 6, power = 160, color = '#fff3d6', r = 15) => {
    for (let i = 0; i < n; i++) {
      const a = W.rand(0, W.TAU);
      const s = W.rand(0.3, 1) * power;
      add('puff', x + Math.cos(a) * 8, y + Math.sin(a) * 8, { vx: Math.cos(a) * s, vy: Math.sin(a) * s - 30, r: W.rand(0.5, 1) * r, life: W.rand(0.35, 0.7), color });
    }
  };

  const stars = (x, y, n = 7, power = 420) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * W.TAU + W.rand(-0.2, 0.2);
      add('star', x, y, { vx: Math.cos(a) * power, vy: Math.sin(a) * power - 120, g: 900, r: W.rand(8, 15), vr: W.rand(-9, 9), life: 0.8, color: W.pick(['#ffc93c', '#fff3d6', '#ff8a5c']) });
    }
  };

  const drops = (x, y, n, color, power = 380) => {
    for (let i = 0; i < n; i++) {
      add('drop', x + W.rand(-14, 14), y, { vx: W.rand(-0.6, 0.6) * power, vy: -W.rand(0.4, 1.2) * power, g: 1300, r: W.rand(4, 9), life: 0.8, color });
    }
  };

  const boom = (x, y, r = 90, color = '#ffc93c') => add('boom', x, y, { r, life: 0.24, color });
  const ring = (x, y, r = 80) => add('ring', x, y, { r, life: 0.35 });

  const word = (text, color = '#ffc93c', size = 54, dx = 30, dy = -190, life = 0.95) => {
    if (words.length > 1) words.shift();
    words.push({ text, color, size, dx, dy, life, t: 0, s: 0.2, sV: 0, rot: W.rand(-0.16, 0.1) });
  };

  const update = dt => {
    bits = bits.filter(b => {
      b.t += dt;
      b.vy += b.g * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.rot += b.vr * dt;
      if (b.k === 'puff') {
        b.vx *= Math.exp(-4 * dt);
        b.vy *= Math.exp(-4 * dt);
      }
      return b.t < b.life;
    });
  };

  const updateWords = dt => {
    words = words.filter(w => {
      w.t += dt;
      W.spring(w, 's', w.t > w.life - 0.12 ? 0 : 1, 420, 17, Math.min(dt, 0.025));
      w.dy -= 22 * dt;
      return w.t < w.life;
    });
  };

  const draw = c => {
    for (const b of bits) {
      const u = b.t / b.life;
      if (b.k === 'puff') {
        const r = b.r * (u < 0.25 ? 0.6 + u * 2.4 : 1.2 * (1 - (u - 0.25) / 0.75));
        W.ell(c, b.x, b.y, r, r, b.color, 3);
      } else if (b.k === 'star') {
        W.starPath(c, b.x, b.y, b.r * (1 - u * u), b.r * 0.45 * (1 - u * u), 5, b.rot);
        W.paint(c, b.color, 3);
      } else if (b.k === 'drop') {
        W.ell(c, b.x, b.y, b.r * (1 - u * 0.6), b.r * 1.35 * (1 - u * 0.6), b.color, 3, Math.atan2(b.vy, b.vx) - 1.57);
      } else if (b.k === 'boom') {
        const r = b.r * W.out(Math.min(1, u * 2.4));
        W.starPath(c, b.x, b.y, r, r * 0.55, 9, b.rot);
        W.paint(c, b.color, 5);
        W.starPath(c, b.x, b.y, r * 0.6, r * 0.34, 9, b.rot + 0.3);
        W.paint(c, '#fff3d6', 0);
      } else if (b.k === 'ring') {
        c.globalAlpha = 1 - u;
        c.beginPath();
        c.ellipse(b.x, b.y, b.r * W.out(u) + 1, b.r * 0.3 * W.out(u) + 1, 0, 0, W.TAU);
        c.strokeStyle = '#fff3d6';
        c.lineWidth = 8 * (1 - u) + 1;
        c.stroke();
        c.globalAlpha = 1;
      } else if (b.k === 'zzz') {
        c.save();
        c.translate(b.x + Math.sin(b.t * 4) * 9, b.y);
        c.rotate(Math.sin(b.t * 3) * 0.3);
        c.globalAlpha = Math.min(1, (1 - u) * 3);
        W.text(c, 'Z', 0, 0, b.r * (0.5 + u), '#fff3d6');
        c.restore();
      } else if (b.k === 'flame') {
        const r = b.r * (1 - u);
        c.globalAlpha = 0.95;
        W.ell(c, b.x, b.y, r, r * 1.3, u < 0.3 ? '#fff0a0' : u < 0.6 ? '#ffb02e' : '#f0482e', 0);
        c.globalAlpha = 1;
      } else if (b.k === 'streak') {
        c.globalAlpha = 0.7 * (1 - u);
        W.wire(c, [b.x, b.y, b.x - b.r, b.y], 5, b.color);
        c.globalAlpha = 1;
      }
    }
  };

  const drawWords = (c, x, y, vw) => {
    for (const w of words) {
      c.save();
      c.font = `${w.size}px ${W.FONT}`;
      const half = c.measureText(w.text).width / 2 + 24;
      c.translate(W.clamp(x + w.dx, half, Math.max(half, vw - half)), Math.max(130, y + w.dy));
      c.rotate(w.rot + Math.sin(w.t * 26) * 0.03 * Math.max(0, 1 - w.t * 2));
      c.scale(Math.max(0.01, w.s), Math.max(0.01, w.s * (2 - Math.min(1.4, w.s))));
      W.text(c, w.text, 0, 0, w.size, w.color);
      c.restore();
    }
  };

  return { add, puff, stars, drops, boom, ring, word, update, updateWords, draw, drawWords, clear: () => { bits = []; words = []; } };
})();
