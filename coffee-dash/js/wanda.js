W.Rig = class {
  constructor() {
    this.q = { hx: 0, hy: -42, lean: 0.1, hdx: 5, hdy: 0, hr: 0, ax: 20, ay: -60, bx: -20, by: -60, fx: 10, fy: 0, fr: 0, gx: -10, gy: 0, gr: 0 };
    this.hair = [Math.PI, Math.PI, Math.PI];
    this.hairV = [0, 0, 0];
    this.eye = 1;
    this.lag = 0;
    this.coil = 0;
    this.belly = 0;
    this.flat = 0;
    this.blink = 2;
    this.t = 0;
  }

  target(p) {
    const s = Math.sin, c = Math.cos, ph = p.ph, t = this.t;
    const foot = (a, r, l) => [c(a) * r, Math.min(0, s(a)) * l, -c(a) * 0.6];
    const q = { hx: 0, hy: -42 - Math.abs(c(ph)) * 8, lean: 0.2, hdx: 5, hdy: s(ph * 2) * 2.5, hr: s(ph) * 0.06 };
    const legs = (r, l, ox = 0, oy = 0) => {
      const a = foot(ph, r, l), b = foot(ph + Math.PI, r, l);
      q.fx = a[0] + ox; q.fy = a[1] + oy; q.fr = a[2];
      q.gx = b[0] + ox; q.gy = b[1] + oy; q.gr = b[2];
    };
    const hands = (ax, ay, bx, by) => { q.ax = ax; q.ay = ay; q.bx = bx; q.by = by; };
    legs(32, 28);
    const chestY = q.hy - 28;
    hands(-c(ph) * 30 + 8, chestY + 10 - Math.abs(s(ph)) * 14, c(ph) * 30 + 8, chestY + 10 - Math.abs(c(ph)) * 14);

    if (p.mood === 'sleepy') {
      q.lean = -0.06 + s(t * 2.4) * 0.16;
      q.hr = 0.3 + s(t * 2.4 + 0.6) * 0.22;
      q.hdy = 5;
      legs(26, 14);
      hands(42, chestY + s(t * 5) * 5, 36, chestY + 8 + c(t * 5) * 5);
    } else if (p.mood === 'wired') {
      q.lean = 0.36;
      hands(-36, chestY + 4 + s(t * 34) * 9, -32, chestY - 8 + c(t * 31) * 9);
    } else if (p.mood === 'frenzy') {
      q.lean = 0.62;
      q.hy = -38 + s(t * 50) * 2;
      hands(-46 + s(t * 44) * 5, chestY + s(t * 38) * 18, -42, chestY - 14 + c(t * 41) * 18);
      q.hr = -0.3;
    }

    if (p.state === 'air') {
      const up = p.vy < -120;
      if (up) {
        q.lean = 0.12;
        q.hy = -44;
        q.fx = 22; q.fy = -24; q.fr = -0.4;
        q.gx = -24; q.gy = -6; q.gr = 0.9;
        hands(30, -112, -22, -104);
        q.hr = -0.16;
      } else {
        q.lean = p.dive ? 0.9 : -0.06;
        q.hy = -48;
        const a = t * 22;
        q.fx = c(a) * 20 + 4; q.fy = -12 + s(a) * 12; q.fr = s(a) * 0.5;
        q.gx = -c(a) * 20 + 4; q.gy = -12 - s(a) * 12; q.gr = -s(a) * 0.5;
        hands(34, -92 + s(t * 32) * 26, -34, -92 + c(t * 32) * 26);
        q.hr = 0.14;
      }
      if (p.pfft > 0) {
        q.lean = 0.9 + s(t * 19) * 0.7;
        hands(s(t * 40) * 40, -100, c(t * 37) * 40, -40);
      }
    }

    if (p.state === 'wall') {
      q.lean = 0.42;
      hands(34 + c(ph) * 14, -74 + s(ph) * 14, 34 - c(ph) * 14, -66 - s(ph) * 14);
      if (p.flip < 1) {
        q.lean = 0.9;
        q.fx = 14; q.fy = -26; q.gx = 2; q.gy = -22;
        hands(18, -34, 12, -40);
      }
    }

    if (p.surf && (p.state === 'run' || p.state === 'air')) {
      const b = s(t * 5);
      q.hy = -36 + b * 3; q.lean = 0.12 + b * 0.16; q.hr = -b * 0.1;
      q.fx = 27; q.fy = -5; q.fr = 0; q.gx = -29; q.gy = -4; q.gr = 0;
      hands(48, -78 + b * 15, -48, -80 - b * 15);
    }

    if (p.slide > 0 && p.state === 'run') {
      const w = s(t * 30) * 2;
      q.hx = -6; q.hy = -17 + w; q.lean = -1.36; q.hdy = -4; q.hdx = 0; q.hr = 1.1;
      q.fx = 38; q.fy = -9 + w; q.fr = -0.8;
      q.gx = 30; q.gy = -3; q.gr = -0.5;
      hands(-34, -62 + s(t * 20) * 8, -58, -8);
    }

    if (p.power === 'hammer' && p.state !== 'wall' && !(p.state === 'air' && p.vy < -120)) {
      const g = ph * 1.15;
      q.hx = -26; q.hy = -30 + s(g * 2) * 5; q.lean = 1.42 + s(g) * 0.12;
      q.hdx = 4; q.hdy = -10 + c(g * 2) * 4; q.hr = -0.25;
      const h1 = foot(g, 24, 20), h2 = foot(g + 1, 24, 20), f1 = foot(g + Math.PI, 24, 20), f2 = foot(g + Math.PI + 1, 24, 20);
      hands(h1[0] + 14, h1[1] - 5, h2[0] + 14, h2[1] - 5);
      q.fx = f1[0] - 28; q.fy = f1[1]; q.fr = f1[2];
      q.gx = f2[0] - 28; q.gy = f2[1]; q.gr = f2[2];
    }

    if (p.power === 'egg' && (p.state === 'run' || p.state === 'air')) {
      const f = s(t * (p.state === 'air' ? 38 : 20)) * 22;
      hands(-34, chestY - 4 + f, -44, chestY + 6 + f);
      q.hdx = 9 + s(ph * 2) * 7;
    }

    if (p.power === 'ice' && p.state !== 'wall') {
      q.hy = -42; q.lean = 0.1; q.hr = -0.1; q.hdy = 0;
      q.fx = 20; q.fy = -8; q.fr = -0.4; q.gx = -20; q.gy = -4; q.gr = 0.5;
      hands(34, -92, -34, -76);
    }

    if (p.state === 'fly') {
      const b = s(t * 9);
      q.hx = -8; q.hy = -36 + b * 2; q.lean = p.held ? 0.34 : -0.08; q.hr = p.held ? -0.22 : 0.1;
      q.fx = 20; q.fy = 2 + b * 3; q.fr = -0.3; q.gx = -26; q.gy = 4; q.gr = 0.5;
      if (p.held) hands(38, -48, 30, -42);
      else hands(24, -118 + b * 9, -34, -112 - b * 9);
    }

    if (p.state === 'plunge') {
      const w = t * 15;
      q.hx = -4; q.hy = -58; q.lean = 0.95 + p.tilt * 0.8; q.hdy = -7; q.hr = -0.75;
      hands(48 + c(w) * 9, -100 + s(w) * 20, 34 + s(w) * 10, -14 + c(w) * 18);
      q.fx = -44 + s(w) * 9; q.fy = -76 + c(w) * 15; q.fr = 1.3;
      q.gx = -40 - s(w) * 9; q.gy = -44 - c(w) * 15; q.gr = 1.1;
    }

    if (p.state === 'cliff') {
      const a = t * 34;
      const stop = p.cliffT > 0.38;
      q.lean = stop ? 0 : 0.2;
      q.hy = -44;
      q.fx = stop ? 9 : c(a) * 30; q.fy = stop ? 0 : s(a) * 14 - 8; q.fr = 0;
      q.gx = stop ? -9 : -c(a) * 30; q.gy = stop ? 0 : -s(a) * 14 - 8; q.gr = 0;
      hands(stop ? 44 : 26, stop ? -96 : -66, stop ? -40 : -20, stop ? -96 : -66);
      q.hr = stop ? 0.18 : 0;
    }

    if (p.state === 'title') {
      const b = s(t * 1.6);
      q.hy = -40 + b * 1.6; q.lean = 0.1 + s(t * 0.8) * 0.13; q.hr = 0.42 + b * 0.07; q.hdy = 5 + b * 2; q.hdx = 9;
      q.fx = 11; q.fy = 0; q.fr = 0; q.gx = -11; q.gy = 0; q.gr = 0;
      hands(25, -46 + b * 2, -14, -34);
    }

    if (p.state === 'intro') {
      const go = p.introT > 0.95;
      q.hy = go ? -36 : -46; q.lean = go ? -0.28 : 0; q.hr = 0;
      q.fx = 12; q.fy = 0; q.fr = 0; q.gx = -12; q.gy = 0; q.gr = 0;
      if (p.introT < 0.4) { q.hy = -40; q.hr = 0.35; hands(24, -46, -14, -34); }
      else if (!go) hands(36 + s(t * 60) * 4, -112, -34 + c(t * 60) * 4, -112);
      else { legs(34, 28); hands(34, -70, -30, -84); }
    }

    if (p.state === 'sleep' || p.state === 'ko') {
      const b = s(t * 1.8);
      if (p.endT < 0.75) {
        q.lean = 0.3 + p.endT * 0.9 + s(t * 9) * 0.14; q.hr = 0.5; q.hy = -36;
        q.fx = 12; q.fy = 0; q.gx = -12; q.gy = 0; q.fr = q.gr = 0;
        hands(26, -34, 16, -30);
      } else {
        q.hx = -14; q.hy = -37 + b * 3; q.lean = 1.92; q.hdx = 2; q.hdy = -17 + b * 1.5; q.hr = 0.2;
        q.fx = -22; q.fy = 0; q.gx = -8; q.gy = 0; q.fr = q.gr = 0.1;
        hands(64, -5, -34, -5);
      }
    }

    if (p.gag > 0) {
      const z = s(t * 70) * 5;
      q.lean = 0; q.hr = z * 0.03; q.hy = -46;
      q.fx = 26 + z; q.fy = -8; q.fr = -0.4; q.gx = -26 + z; q.gy = -8; q.gr = 0.4;
      hands(50, -96 + z, -50, -96 - z);
      if (p.power === 'squeeze') { hands(12, -20, -12, -20); q.fx = 6; q.gx = -6; }
    }
    return q;
  }

  update(p, dt) {
    this.t += dt;
    const q = this.target(p);
    const k = p.state === 'run' || p.state === 'wall' ? 34 : p.state === 'sleep' ? 11 : 22;
    for (const key in q) this.q[key] = W.damp(this.q[key], q[key], k, dt);
    const lift = p.state === 'plunge' ? 1.25 : p.state === 'air' ? W.clamp(p.vy / 700, -1, 1.3) : 0;
    let base = Math.PI + 0.12 + lift;
    if (p.mood === 'sleepy' || p.state === 'title' || p.state === 'sleep') base = Math.PI / 2 + 0.5;
    if (p.state === 'cliff') base = Math.PI / 2 + 0.7;
    if (p.power === 'zap' || p.gag > 0) base = Math.PI * 1.36;
    const wild = p.mood === 'frenzy' ? 0.5 : p.mood === 'wired' ? 0.32 : 0.2;
    for (let i = 0; i < 3; i++) {
      const goal = (i ? this.hair[i - 1] : base) + Math.sin(this.t * (13 + i * 2) + i) * wild;
      this.hairV[i] += ((goal - this.hair[i]) * (190 - i * 45) - this.hairV[i] * 10) * dt;
      this.hair[i] += this.hairV[i] * dt;
    }
    W.spring(this, 'eye', 1, 300, 13, dt);
    W.spring(this, 'lag', W.clamp(-p.vy / 90, -9, 9) * (p.state === 'air' ? 1 : 0), 240, 11, dt);
    W.spring(this, 'coil', p.power === 'squeeze' ? 1 : 0, 170, 8, dt);
    W.spring(this, 'belly', p.power === 'balloon' ? 1 : 0, 190, 10, dt);
    W.spring(this, 'flat', p.power === 'flat' && p.gag < 0.4 ? 1 : 0, 260, 11, dt);
    this.blink -= dt;
    if (this.blink < -0.13) this.blink = W.rand(1.1, 3.2);
  }

  colors(p) {
    if (p.gag > 0 && p.power === 'zap' && Math.floor(this.t * 5) % 2 === 0) {
      const n = '#28304f';
      return { skin: n, hair: n, shirt: n, stripe: n, pants: n, boot: n, sock: n, glove: n, bones: true };
    }
    if (p.power === 'torch') return { skin: '#8a6a60', hair: '#f0482e', shirt: '#5b4b4c', stripe: '#46393c', pants: '#3b3135', boot: '#7a5a34', sock: '#c9bba6', glove: '#cbbfae' };
    if (p.power === 'ice') return { skin: '#b9dff2', hair: '#e58a63', shirt: '#4fb3c9', stripe: '#e8fbff', pants: '#4467ad', boot: '#d9dd9a', sock: '#e8fbff', glove: '#ffffff' };
    if (p.power === 'egg') return { skin: '#ffcfa3', hair: '#f26a21', shirt: '#ffffff', stripe: '#ffe9c4', pants: '#ffffff', boot: '#ff8a3c', sock: '#ffc93c', glove: '#ffffff' };
    if (p.power === 'flat') return { skin: '#ffd9a0', hair: '#f26a21', shirt: '#e3a857', stripe: '#fff0a8', pants: '#b97a38', boot: '#ffc93c', sock: '#fff3d6', glove: '#fff3d6' };
    if (p.power === 'balloon') return { skin: '#ffc4b0', hair: '#f26a21', shirt: '#ff7f9f', stripe: '#fff3d6', pants: '#274b8f', boot: '#ffc93c', sock: '#fff3d6', glove: '#ffffff' };
    return { skin: '#ffcfa3', hair: '#f26a21', shirt: '#17a398', stripe: '#fff3d6', pants: '#274b8f', boot: '#ffc93c', sock: '#fff3d6', glove: '#ffffff' };
  }

  face(p) {
    const t = this.t;
    const f = { open: 1, pr: 4.6, lx: 3, ly: 0, brow: 0, mouth: 'grin', x: false, by: 0 };
    if (p.state === 'title' || p.state === 'sleep') return Object.assign(f, { open: 0, mouth: p.state === 'title' ? 'snore' : 'drool' });
    if (p.state === 'ko' || p.hurtT > 0) return Object.assign(f, { x: true, mouth: 'wave', by: -4 });
    if (p.gag > 0) return Object.assign(f, { open: 1.35, pr: 2.6, lx: 0, mouth: p.power === 'balloon' ? 'puff' : 'yell', by: -9 });
    if (p.state === 'intro') {
      if (p.introT < 0.4) return Object.assign(f, { open: 0, mouth: 'snore' });
      return Object.assign(f, { open: 1.3, pr: 2.8, lx: 1, mouth: p.introT < 0.6 ? 'puff' : 'grin', by: -8 });
    }
    if (p.state === 'cliff') return p.cliffT < 0.38 ? f : Object.assign(f, { open: 1.35, pr: 2.8, lx: 1, ly: p.cliffT > 0.6 ? 6 : 0, mouth: 'wave', by: -8 });
    if (p.power === 'ice') return Object.assign(f, { open: 1.35, pr: 2.4, lx: Math.sin(t * 5) * 4, mouth: 'teeth', by: -7 });
    if (p.state === 'fly') return Object.assign(f, { open: 1.2, pr: 4, mouth: p.held ? 'grin' : 'yell', by: -6 });
    if (p.state === 'plunge') return Object.assign(f, { open: 1.35, pr: 2.8, ly: 4, lx: 2 + p.tilt * 6, mouth: 'yell', by: -8 });
    if (p.dive || p.pfft > 0) return Object.assign(f, { open: 1.35, pr: 2.8, ly: 3, mouth: 'yell', by: -8 });
    if (p.gulp > 0) return Object.assign(f, { open: 0.15, mouth: 'puff', by: -5 });
    if (p.power === 'balloon') return Object.assign(f, { pr: 3.6, mouth: 'puff' });
    if (p.mood === 'frenzy') return Object.assign(f, { open: 1.35, pr: 2 + Math.abs(Math.sin(t * 28)) * 2, lx: Math.sin(t * 43) * 3, ly: Math.cos(t * 37) * 3, brow: 0.3, mouth: 'teeth', by: -7 });
    if (p.mood === 'sleepy') return Object.assign(f, { open: 0.3 + Math.sin(t * 2.4) * 0.14, pr: 4.8, ly: 5, brow: -0.28, mouth: Math.sin(t * 1.3) > 0.45 ? 'yawn' : 'flat' });
    if (p.mood === 'wired') Object.assign(f, { open: 1.16, pr: 3 + Math.sin(t * 24) * 0.8, brow: 0.16, mouth: 'teeth', by: -4 });
    else if (p.state === 'air' && p.vy > 260) Object.assign(f, { open: 1.18, ly: 5, mouth: 'yell', by: -5 });
    if (this.blink < 0) f.open = 0.04;
    return f;
  }

  drawBoot(c, x, y, r, col) {
    c.save();
    c.translate(x, y);
    c.rotate(r);
    c.beginPath();
    c.moveTo(-9, -17);
    c.lineTo(6, -17);
    c.quadraticCurveTo(7, -10, 16, -10);
    c.quadraticCurveTo(26, -8, 24, 0);
    c.lineTo(-10, 0);
    c.quadraticCurveTo(-13, -9, -9, -17);
    c.closePath();
    W.paint(c, col.boot, 4);
    W.wire(c, [-9, -1, 23, -1], 5, W.INK);
    c.restore();
  }

  drawHand(c, x, y, a, col) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    W.ell(c, 5, -7, 4, 6, col.glove, 3.5, 0.5);
    W.ell(c, 5, 0, 10, 8.5, col.glove, 3.5);
    W.wire(c, [8, -3, 13, -3], 2, W.INK);
    W.wire(c, [8, 2, 13, 2], 2, W.INK);
    c.restore();
  }

  limb(c, x1, y1, x2, y2, bend, w, color) {
    const dx = x2 - x1, dy = y2 - y1;
    const d = Math.hypot(dx, dy) || 1;
    const slack = Math.max(0.15, 1 - d / 70) * bend * 2;
    W.hose(c, x1, y1, (x1 + x2) / 2 - (dy / d) * slack, (y1 + y2) / 2 + (dx / d) * slack, x2, y2, w, color);
  }

  drawTail(c, x, y, off, col, p) {
    const pts = [x, y];
    const len = p.power === 'zap' ? 21 : 18;
    for (let i = 0; i < 3; i++) {
      const a = this.hair[i] + off * (i + 1) * 0.4;
      x += Math.cos(a) * len;
      y += Math.sin(a) * len;
      pts.push(x, y);
    }
    const w = [24, 23, 15];
    for (let i = 0; i < 3; i++) W.wire(c, pts.slice(i * 2, i * 2 + 4), w[i] + 7, W.INK);
    for (let i = 0; i < 3; i++) W.wire(c, pts.slice(i * 2, i * 2 + 4), w[i], col.hair);
    W.ell(c, pts[0], pts[1], 7, 9, '#ffc93c', 3.5);
  }

  drawFlame(c, x, y, s) {
    const t = this.t;
    [['#f0482e', 1], ['#ffb02e', 0.68], ['#fff0a0', 0.36]].forEach(([col, k], i) => {
      c.beginPath();
      c.moveTo(x - 27 * s * k, y);
      for (let j = 0; j < 4; j++) {
        const px = x + (-20 + j * 13) * s * k;
        const h = (32 + Math.sin(t * 21 + j * 2.1 + i) * 14 + (j === 1 ? 17 : 0)) * s * k;
        c.quadraticCurveTo(px - 8 * s * k, y - h * 0.5, px - 12 * s * k, y - h);
        c.quadraticCurveTo(px + 5 * s * k, y - h * 0.5, px + 7 * s * k, y - 10 * s * k);
      }
      c.lineTo(x + 27 * s * k, y);
      c.closePath();
      W.paint(c, col, i ? 0 : 4);
    });
  }

  drawHead(c, x, y, r, col, p) {
    const f = this.face(p);
    c.save();
    c.translate(x, y);
    c.rotate(r);
    if (p.power === 'balloon') c.scale(1.08, 1);
    this.drawTail(c, 6, -26, 0.35, col, p);
    W.ell(c, 0, 0, 33, 31, col.skin, 4.5);
    c.beginPath();
    c.moveTo(29, -15);
    c.bezierCurveTo(24, -42, -22, -46, -34, -12);
    c.bezierCurveTo(-41, 6, -33, 22, -22, 24);
    c.quadraticCurveTo(-20, 8, -13, 0);
    c.quadraticCurveTo(-12, -12, -4, -18);
    c.quadraticCurveTo(2, -12, 6, -21);
    c.quadraticCurveTo(13, -14, 18, -22);
    c.quadraticCurveTo(24, -18, 29, -15);
    c.closePath();
    W.paint(c, col.hair, 4.5);
    c.beginPath();
    c.moveTo(-6, -34);
    c.quadraticCurveTo(-14, -56, 6 + Math.sin(this.t * 11) * 4, -53);
    c.quadraticCurveTo(-3, -46, 5, -35);
    W.paint(c, col.hair, 4);
    this.drawTail(c, -25, -14, -0.12, col, p);
    if (p.power === 'torch') this.drawFlame(c, -4, -24, 1);
    W.ell(c, -14, 7, 6, 7, col.skin, 3.5);

    if (!col.bones) {
      c.globalAlpha = 0.6;
      W.ell(c, 1, 14, 6, 4, '#ff7a5c', 0);
      W.ell(c, 28, 12, 4, 4, '#ff7a5c', 0);
      c.globalAlpha = 1;
      this.drawEyes(c, f);
      W.ell(c, 34, 6, 6, 5, p.power === 'torch' ? '#6f5049' : '#ff9d78', 3.5);
      this.drawMouth(c, f, p);
    } else {
      W.ell(c, 9, -2, 23, 20, '#fff', 0);
      W.rect(c, 2, 12, 20, 15, 4, '#fff', 0);
      W.ell(c, 4, -2, 7, 8, '#28304f', 0);
      W.ell(c, 21, -2, 6, 8, '#28304f', 0);
      W.wire(c, [8, 17, 8, 26], 2, '#28304f');
      W.wire(c, [15, 17, 15, 26], 2, '#28304f');
    }

    if (p.power === 'hammer') {
      const b = 1 + Math.sin(this.t * 12) * 0.14;
      W.ell(c, -2, -43, 12 * b, 17 * b, '#ff6b5e', 4);
      W.ell(c, -5, -49, 4, 5, '#ffb3a3', 0);
      c.save();
      c.translate(-1, -34);
      c.rotate(0.7);
      W.rect(c, -13, -4, 26, 8, 3, '#fff3d6', 3);
      c.rotate(-1.4);
      W.rect(c, -13, -4, 26, 8, 3, '#fff3d6', 3);
      c.restore();
    }
    if (p.power === 'egg') {
      const b = Math.sin(this.t * 16) * 3;
      W.wire(c, [-14, -32, -10, -52 + b, 1, -38, 8, -56 + b, 15, -36], 15, W.INK);
      W.wire(c, [-14, -32, -10, -52 + b, 1, -38, 8, -56 + b, 15, -36], 8, '#f0482e');
      W.poly(c, [30, -3, 58, 6 + b, 30, 14], '#ffc93c', 4);
    }
    if (p.power === 'flat') {
      W.rect(c, -13, -45, 26, 15, 4, '#fff0a8', 3.5);
      W.wire(c, [-20, -28, -4, -25, 12, -30], 7, '#b8651f');
    }
    if (p.state === 'title' || p.state === 'sleep') {
      const b = 0.5 + Math.sin(this.t * 1.8) * 0.5;
      c.globalAlpha = 0.85;
      W.ell(c, 43 + b * 9, 8 + b * 2, 5 + b * 13, 5 + b * 13, '#d9f3f2', 3);
      c.globalAlpha = 1;
      W.ell(c, 40 + b * 8, 3 - b * 3, 2 + b * 3, 2 + b * 2, '#fff', 0);
    }
    c.restore();
  }

  drawEyes(c, f) {
    const e = W.clamp(this.eye, 0.6, 2.4);
    [[21, -6, 9.5, 13], [6, -5, 11, 14.5]].forEach(([x, y, rx, ry], i) => {
      if (f.x) {
        c.beginPath();
        for (let a = 0; a < 13; a += 0.4) c.lineTo(x + Math.cos(a + this.t * 9) * a * 0.85, y + Math.sin(a + this.t * 9) * a * 0.85);
        W.ell(c, x, y, rx + 1, ry - 2, '#fff', 3.5);
        c.beginPath();
        for (let a = 0; a < 11; a += 0.4) c.lineTo(x + Math.cos(a + this.t * 9) * a * 0.8, y + Math.sin(a + this.t * 9) * a * 0.8);
        c.strokeStyle = W.INK;
        c.lineWidth = 2.4;
        c.stroke();
        return;
      }
      const h = ry * Math.min(1.5, f.open) * e;
      if (f.open < 0.1) {
        c.beginPath();
        c.arc(x, y - 1, rx * 0.8, 0.25, Math.PI - 0.25);
        c.strokeStyle = W.INK;
        c.lineWidth = 4;
        c.stroke();
        return;
      }
      if (f.open < 0.8) {
        W.ell(c, x, y, rx, ry, '#fff', 3.5);
        c.save();
        c.beginPath();
        c.ellipse(x, y, rx, ry, 0, 0, W.TAU);
        c.clip();
        W.ell(c, x + f.lx, y + f.ly, f.pr, f.pr * 1.3, W.INK, 0);
        c.fillStyle = '#e8a77d';
        c.fillRect(x - 15, y - 20, 30, 20 + ry - ry * 2 * f.open);
        c.restore();
        W.wire(c, [x - rx, y + ry - ry * 2 * f.open, x + rx, y + ry - ry * 2 * f.open], 3, W.INK);
        return;
      }
      const top = y - (h - ry) * 0.7;
      W.ell(c, x, top, rx * (1 + (e - 1) * 0.35), h, '#fff', 3.5);
      const pr = f.pr * (e > 1.25 ? 0.6 : 1);
      W.ell(c, x + f.lx, top + f.ly + 1, pr, pr * 1.35, W.INK, 0);
      W.ell(c, x + f.lx - pr * 0.3, top + f.ly - pr * 0.4, pr * 0.32, pr * 0.32, '#fff', 0);
      const sign = i ? 1 : -1;
      const by = top - h - 6 + f.by * 0.5;
      W.wire(c, [x - 8, by - f.brow * 12 * sign, x + 8, by + f.brow * 12 * sign], 5, W.INK);
    });
  }

  drawMouth(c, f, p) {
    const t = this.t;
    const x = 17, y = 14;
    if (f.mouth === 'grin') {
      c.beginPath();
      c.moveTo(x - 13, y);
      c.quadraticCurveTo(x, y + 4, x + 13, y - 2);
      c.quadraticCurveTo(x + 9, y + 18, x - 2, y + 15);
      c.quadraticCurveTo(x - 11, y + 12, x - 13, y);
      c.closePath();
      W.paint(c, '#8c1f2d', 3.5);
      W.ell(c, x + 1, y + 11, 6, 3.5, '#ff7f7f', 0);
      W.rect(c, x - 1, y + 1, 8, 6, 1, '#fff', 0);
    } else if (f.mouth === 'teeth') {
      const w = 13 + Math.sin(t * 30) * 1.4;
      W.rect(c, x - w, y - 1, w * 2, 12, 5, '#fff', 3.5);
      W.wire(c, [x - w, y + 5, x + w, y + 5], 2, W.INK);
      [-6, 0, 6].forEach(i => W.wire(c, [x + i, y, x + i, y + 10], 2, W.INK));
    } else if (f.mouth === 'yell' || f.mouth === 'yawn') {
      const h = f.mouth === 'yell' ? 14 + Math.sin(t * 36) * 2 : 12;
      W.ell(c, x, y + 8, f.mouth === 'yell' ? 10 : 8, h, '#8c1f2d', 3.5);
      W.ell(c, x, y + 8 + h * 0.5, 6, h * 0.36, '#ff7f7f', 0);
    } else if (f.mouth === 'puff') {
      W.ell(c, 7, 14, 13, 11, p.power === 'balloon' ? '#ffa99a' : '#ffb48f', 3.5);
      W.ell(c, 28, 15, 5, 4, '#8c1f2d', 3);
    } else if (f.mouth === 'wave') {
      const pts = [];
      for (let i = 0; i <= 8; i++) pts.push(x - 12 + i * 3, y + 7 + Math.sin(i * 1.6 + t * 18) * 3);
      W.wire(c, pts, 4, W.INK);
    } else if (f.mouth === 'flat') {
      W.wire(c, [x - 8, y + 8, x + 8, y + 6], 4, W.INK);
    } else {
      const b = Math.sin(t * 1.6) * 2;
      W.ell(c, x + 1, y + 8, 7 + b, 6 + b, '#8c1f2d', 3.5);
      if (f.mouth === 'drool') W.ell(c, x + 5, y + 16, 3, 6 + b, '#bfe9ee', 2.5);
    }
  }

  draw(c, p) {
    const q = this.q, col = this.colors(p);
    const coil = Math.max(0, this.coil), belly = Math.max(0, this.belly);
    c.save();
    c.translate(p.x, p.y);
    if (p.size && Math.abs(p.size - 1) > 0.01) c.scale(p.size, p.size);
    if (p.wb > 0.01) {
      c.rotate((-Math.PI / 2) * p.wb);
      if (p.state === 'wall' && p.drawSide < 0) c.scale(1, -1);
    }
    if (p.spinT > 0) {
      c.translate(0, -50);
      c.rotate(p.spinN * W.TAU * W.out(1 - p.spinT / p.spinD));
      c.translate(0, 50);
    }
    const sq = W.clamp(p.sq, 0.2, 1.9);
    c.scale(0.94 / Math.sqrt(sq) * (1 - coil * 0.16), 0.94 * sq);
    const flat = W.clamp(this.flat, 0, 1.15);
    if (flat > 0.02) {
      c.rotate(p.state === 'air' ? Math.sin(this.t * 9) * 0.22 * flat : 0);
      c.scale(1 + flat * 0.42, 1 - flat * 0.62);
    }
    c.lineCap = c.lineJoin = 'round';

    const rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
    const stretch = 28 + coil * (26 + Math.sin(this.t * 14) * 5) + belly * 12;
    const ch = rot(0, -stretch, q.lean);
    const cx = q.hx + ch[0], cy = q.hy + ch[1];
    const hd = rot(0, -33 - belly * 8, q.lean);
    const hx = cx + hd[0] + q.hdx, hy = cy + hd[1] + q.hdy + this.lag;
    const ha = [q.ax, q.ay - coil * 16], hb = [q.bx, q.by - coil * 16];

    const blur = p.wheel;
    if (blur > 0.05) {
      c.globalAlpha = blur * 0.55;
      for (let i = 0; i < 5; i++) {
        const a = this.t * 38 + (i * W.TAU) / 5;
        this.drawBoot(c, Math.cos(a) * 33, -18 + Math.sin(a) * 18, a * 0.2, col);
      }
      c.globalAlpha = blur * 0.8;
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.ellipse(0, -19, 40 - i * 9, 21 - i * 5, 0, this.t * 31 + i * 2, this.t * 31 + i * 2 + 3.6);
        c.strokeStyle = i % 2 ? '#fff3d6' : '#ffc93c';
        c.lineWidth = 5;
        c.stroke();
      }
      c.globalAlpha = 1;
    }

    this.limb(c, cx - 3, cy + 5, hb[0], hb[1], 15, 8, col.shirt);
    this.drawHand(c, hb[0], hb[1], Math.atan2(hb[1] - cy, hb[0] - cx), col);
    this.limb(c, q.hx - 5, q.hy + 3, q.gx, q.gy - 14, -17, 9, col.sock);
    this.drawBoot(c, q.gx, q.gy, q.gr, col);

    if (coil > 0.15) {
      const pts = [];
      for (let i = 0; i <= 12; i++) {
        const u = i / 12, side = i % 2 ? 15 : -15;
        const o = rot(side, 0, q.lean);
        pts.push(W.lerp(q.hx, cx, u) + o[0], W.lerp(q.hy, cy, u) + o[1]);
      }
      W.wire(c, pts, 15, W.INK);
      W.wire(c, pts, 8, col.shirt);
      W.ell(c, cx, cy, 17, 12, col.shirt, 4, q.lean);
    } else if (belly > 0.1) {
      const r = 20 + belly * 30;
      const mx = (q.hx + cx) / 2, my = (q.hy + cy) / 2 + 4;
      W.ell(c, mx, my, r, r * (0.94 + Math.sin(this.t * 9) * 0.05), col.shirt, 4.5);
      c.beginPath();
      c.ellipse(mx, my, r * 0.96, r * 0.3, 0, 0.15, Math.PI - 0.15);
      c.strokeStyle = col.stripe;
      c.lineWidth = 8;
      c.stroke();
      W.ell(c, mx - r * 0.4, my - r * 0.45, r * 0.13, r * 0.22, '#fff', 0, 0.6);
    } else {
      W.wire(c, [q.hx, q.hy, cx, cy + 2], 41, W.INK);
      W.wire(c, [q.hx, q.hy, cx, cy + 2], 33, col.shirt);
      const a = rot(-15, 0, q.lean), b = rot(15, 0, q.lean);
      const mx = W.lerp(q.hx, cx, 0.42), my = W.lerp(q.hy, cy, 0.42);
      W.wire(c, [mx + a[0], my + a[1], mx + b[0], my + b[1]], 8, col.stripe);
    }
    W.ell(c, q.hx, q.hy + 5, 18, 13, col.pants, 4, q.lean * 0.4);

    this.limb(c, q.hx + 5, q.hy + 5, q.fx, q.fy - 14, -17, 9, col.sock);
    this.drawBoot(c, q.fx, q.fy, q.fr, col);
    this.drawHead(c, hx, hy, q.lean * 0.35 * (p.power === 'hammer' ? 0.2 : 1) + q.hr, col, p);
    this.limb(c, cx + 2, cy + 6, ha[0], ha[1], 15, 8, col.shirt);
    this.drawHand(c, ha[0], ha[1], Math.atan2(ha[1] - cy, ha[0] - cx), col);

    if (p.state === 'title') W.drawMug(c, ha[0] + 14, ha[1] + 2, 0.55, 0, 0.5);
    if (col.bones) {
      W.wire(c, [q.hx, q.hy, cx, cy], 6, '#fff');
      [0.25, 0.55, 0.85].forEach(u => W.wire(c, [W.lerp(q.hx, cx, u) - 13, W.lerp(q.hy, cy, u), W.lerp(q.hx, cx, u) + 13, W.lerp(q.hy, cy, u)], 4, '#fff'));
      W.wire(c, [q.hx, q.hy, q.fx, q.fy - 6], 5, '#fff');
      W.wire(c, [q.hx, q.hy, q.gx, q.gy - 6], 5, '#fff');
      W.wire(c, [cx, cy, ha[0], ha[1]], 5, '#fff');
      W.wire(c, [cx, cy, hb[0], hb[1]], 5, '#fff');
    }
    if (p.hurtT > 0 || p.state === 'ko') {
      for (let i = 0; i < 4; i++) {
        const a = this.t * 6 + (i * W.TAU) / 4;
        W.starPath(c, hx + Math.cos(a) * 44, hy - 34 + Math.sin(a) * 11, 10, 4.5, 5, a);
        W.paint(c, '#ffc93c', 3);
      }
    }
    c.restore();
  }
};
