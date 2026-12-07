(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const R = Math.PI / 180;
  const TAU = Math.PI * 2;
  let seq = 0;
  const r2 = (v) => Math.round(v * 100) / 100;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

  function el(tag, attrs, kids) {
    const n = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (kids) for (const c of kids) if (c) n.appendChild(c);
    return n;
  }
  const g = (kids, attrs) => el('g', attrs, kids);
  const path = (d, fill, extra) => el('path', Object.assign({ d, fill: fill || 'none' }, extra));
  const circ = (cx, cy, r, fill, extra) => el('circle', Object.assign({ cx, cy, r, fill }, extra));
  const oval = (cx, cy, rx, ry, fill, extra) => el('ellipse', Object.assign({ cx, cy, rx, ry, fill }, extra));
  const rect = (x, y, width, height, fill, extra) => el('rect', Object.assign({ x, y, width, height, fill }, extra));
  const stroke = (d, color, w, extra) =>
    el('path', Object.assign({ d, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, extra));
  const T = (node, s) => {
    if (node._t !== s) {
      node._t = s;
      node.setAttribute('transform', s);
    }
  };

  const REST = {
    y: 0, rot: 0, sx: 1, sy: 1, torso: 0, head: 0,
    sf: 6, ef: 12, sb: -6, eb: 12,
    hf: 4, kf: 4, af: 0, hb: -4, kb: 4, ab: 0,
    g: 0, skirt: 0, wind: 0,
    wing: 0, spark: 0, wheel: 0, streak: 0, dust: 0, splash: 0,
    eye: 0, mouth: 0, stars: 0, flash: 0, burst: -1,
    can: 0, load: 0, lx: 0, ly: 0, lo: 1
  };
  const RAW = { sx: 1, eye: 1, mouth: 1, stars: 1, flash: 1, burst: 1, can: 1, load: 1, lx: 1, ly: 1, lo: 1 };

  class Rig {
    constructor(def) {
      this.def = def;
      this.id = def.id;
      this.name = def.name;
      this.d = def.dims;
      this.states = Object.assign({}, K.moves.common, K.moves[def.id]);
      this.p = Object.assign({}, REST);
      this.n = {};
      this.x = {};
      this.locks = [];
      this.hair = { a: 0, v: 0 };
      this.time = 0;
      this.phase = 0;
      this.alt = 0;
      this.vy = 0;
      this.speed = 1;
      this.st = 0;
      this.pp = 0;
      this.blink = 2;
      this.still = false;
      this.on = null;
      this.state = 'run';
      this.build();
      this.snap();
    }

    lock(node, x, y, m, tip, ty) {
      this.locks.push({ n: node, x, y, m, tip, ty });
      return node;
    }

    build() {
      const d = this.d, c = this.def.col, n = this.n;
      const A = this.def.art(this);
      const part = (name, a) => (A[name] ? A[name](a) : []);
      const bone = (len, w, col) => el('line', { x1: 0, y1: 0, x2: 0, y2: len, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' });
      const leg = (back) => {
        const col = back ? c.skinB : c.skin;
        const foot = g(part('foot', back));
        const lower = g([bone(d.legL, d.legW - 0.6, col), foot]);
        const upper = g([bone(d.legU, d.legW, col), lower]);
        return { upper, lower, foot };
      };
      const arm = (back) => {
        const col = back ? c.skinB : c.skin;
        const lower = g([bone(d.armL, d.armW - 0.5, col), ...(back ? [] : part('held')), circ(0, d.armL + 0.6, d.armW * 0.62, col)]);
        const upper = g([bone(d.armU, d.armW, col), lower]);
        return { upper, lower };
      };
      n.legB = leg(true);
      n.legF = leg(false);
      n.armB = arm(true);
      n.armF = arm(false);
      n.hBack = g(part('headBack'));
      n.head = g(part('head'));
      n.stars = g([0, 1, 2].map(() => path(K.starPath(5, 3.4, 1.5), '#FFD23F')), { display: 'none' });
      n.head.appendChild(n.stars);
      n.skirt = g(part('skirt'));
      n.tBack = g([...part('back'), n.armB.upper, n.hBack]);
      n.legs = g([n.legB.upper, n.legF.upper]);
      n.tFront = g([...part('torso'), n.skirt, n.head, ...part('mid'), n.armF.upper, ...part('over')]);
      n.pelvis = g([n.tBack, n.legs, ...part('wheel'), n.tFront]);
      n.shadow = oval(0, 0, 15, 3.2, '#000', { class: 'shadow' });
      n.lift = g([...part('fxBack'), n.pelvis, ...part('fx')], { class: 'lift' });
      this.el = g([n.shadow, n.lift], { class: 'kid kid-' + this.id });
    }

    place(x, y, s, flip) {
      const k = (s || 1) * this.def.scale;
      T(this.el, `translate(${r2(x)} ${r2(y)}) scale(${r2(flip ? -k : k)} ${r2(k)})`);
      return this;
    }

    emit(name, extra) {
      if (this.on) this.on(name, this, extra);
    }

    set(s) {
      const S = this.states[s];
      if (!S || (s === this.state && !S.dur)) return this;
      this.state = s;
      this.st = 0;
      this.pp = 0;
      for (const k of ['sf', 'sb']) this.p[k] = ((((this.p[k] + 180) % 360) + 360) % 360) - 180;
      return this;
    }

    snap() {
      Object.assign(this.p, REST, this.states[this.state].pose(this.st, 0, this));
      this.draw();
      return this;
    }

    update(dt, env) {
      dt = clamp(dt, 0, 0.05);
      if (env) {
        if (env.alt != null) this.alt = env.alt;
        if (env.vy != null) this.vy = env.vy;
        if (env.speed != null) this.speed = env.speed;
      }
      const st = this.def.style, P = this.p;
      this.time += dt;
      this.st += dt;
      this.phase += dt * st.freq * this.speed;
      let S = this.states[this.state];
      if (S.dur) {
        const p1 = Math.min(1, this.st / S.dur);
        if (S.at) for (const k in S.at) if (this.pp < S.at[k] && p1 >= S.at[k]) this.emit(k);
        this.pp = p1;
        if (this.st >= S.dur) {
          const was = this.state;
          this.set(S.next);
          this.emit('end', was);
          S = this.states[this.state];
        }
      }
      const tgt = S.pose(this.st, S.dur ? Math.min(1, this.st / S.dur) : 0, this);
      const k = 1 - Math.exp(-dt * (S.rate || 20));
      for (const key in REST) {
        const v = key in tgt ? tgt[key] : REST[key];
        P[key] = RAW[key] ? v : P[key] + (v - P[key]) * k;
      }
      const h = this.hair;
      const aim = P.wind * st.trail * Math.min(1.6, this.speed) + clamp(-this.vy * 0.12, -25, 75) + P.wind * 5 * Math.sin(this.phase * TAU * 2);
      h.v += ((aim - h.a) * 140 - h.v * 11) * dt;
      h.a += h.v * dt;
      if (!this.still) {
        this.blink -= dt;
        if (this.blink < -0.11) this.blink = 1.4 + Math.random() * 3.6;
      }
      this.draw();
      return this;
    }

    draw() {
      const P = this.p, d = this.d, n = this.n, t = this.time;
      const ext = (h, k) => d.legU * Math.cos(h * R) + d.legL * Math.cos((h - k) * R);
      const drop = P.g * Math.max(0, d.legU + d.legL - Math.abs(P.sy) * Math.max(ext(P.hf, P.kf), ext(P.hb, P.kb)));
      T(n.lift, `translate(0 ${r2(-this.alt)})`);
      const sh = 1 - clamp(this.alt, 0, 130) / 190;
      T(n.shadow, `scale(${r2(sh)})`);
      K.op(n.shadow, r2(0.24 * sh));
      const vs = this.alt > 0 ? clamp(Math.abs(this.vy) / 400, 0, 1) : 0;
      T(n.pelvis, `translate(0 ${r2(P.y + drop - d.hip)}) rotate(${r2(P.rot)}) scale(${r2(P.sx * (1 - 0.05 * vs))} ${r2(P.sy * (1 + 0.08 * vs))})`);
      const tr = `rotate(${r2(P.torso)})`;
      T(n.tBack, tr);
      T(n.tFront, tr);
      const hr = `translate(0 ${-d.torso}) rotate(${r2(P.head)})`;
      T(n.hBack, hr);
      T(n.head, hr);
      const limb = (L, x, y, a, b, len) => {
        T(L.upper, `translate(${x} ${y}) rotate(${r2(a)})`);
        T(L.lower, `translate(0 ${len}) rotate(${r2(b)})`);
      };
      limb(n.armF, 1, -d.shY, -P.sf, -P.ef, d.armU);
      limb(n.armB, -1.5, -d.shY, -P.sb, -P.eb, d.armU);
      limb(n.legF, 1.6, 0, -P.hf, P.kf, d.legU);
      limb(n.legB, -1.6, 0, -P.hb, P.kb, d.legU);
      T(n.legF.foot, `translate(0 ${d.legL}) rotate(${r2(P.af)})`);
      T(n.legB.foot, `translate(0 ${d.legL}) rotate(${r2(P.ab)})`);
      const fl = clamp(P.skirt + clamp(-this.vy * 0.0025, -0.2, 0.7), 0, 1.3);
      T(n.skirt, `translate(0 ${-d.waist}) rotate(${r2(-P.torso * 0.6 + clamp(this.hair.a * 0.14, -8, 12))}) scale(${r2(1 + fl * 0.24)} ${r2(1 - fl * 0.1)})`);
      const loc = this.hair.a - (P.rot + P.torso + P.head);
      for (const L of this.locks) {
        T(L.n, `translate(${L.x} ${L.y}) rotate(${r2(clamp(loc * L.m, -120, 140))})`);
        if (L.tip) T(L.tip, `translate(0 ${L.ty}) rotate(${r2(clamp(loc * 0.25 + this.hair.v * 0.05, -40, 40))})`);
      }
      K.vis(n.eyeOpen, P.eye === 0);
      K.vis(n.eyeHappy, P.eye === 1);
      K.vis(n.eyeSquint, P.eye === 2);
      T(n.eyeOpen, `translate(0 -18) scale(1 ${this.blink < 0 ? 0.1 : 1})`);
      K.vis(n.mSmile, P.mouth === 0);
      K.vis(n.mOpen, P.mouth === 1);
      K.vis(n.mO, P.mouth === 2);
      K.vis(n.stars, P.stars > 0);
      if (P.stars > 0) {
        n.stars.childNodes.forEach((s, i) => T(s, `translate(${r2(2 + 14 * Math.cos(t * 9 + i * 2.1))} ${r2(-45 + 3 * Math.sin(t * 9 + i * 2.1))})`));
      }
      K.op(this.el, P.flash && Math.sin(t * 50) > 0 ? 0.45 : 1);
      if (this.def.animate) this.def.animate(this, P, t);
    }
  }

  const K = {
    NS, R, TAU, r2, clamp, el, g, path, circ, oval, rect, stroke, REST, Rig,
    defs: {},
    moves: {},
    uid: () => 'k' + ++seq,
    op(n, v) {
      if (n._o !== v) {
        n._o = v;
        n.setAttribute('opacity', v);
      }
    },
    vis(n, on) {
      if (n._v !== on) {
        n._v = on;
        n.setAttribute('display', on ? 'inline' : 'none');
      }
    },
    starPath(n, a, b) {
      let s = '';
      for (let i = 0; i < n * 2; i++) {
        const r = i % 2 ? b : a, an = (i * Math.PI) / n - Math.PI / 2;
        s += (i ? 'L' : 'M') + r2(Math.cos(an) * r) + ' ' + r2(Math.sin(an) * r);
      }
      return s + 'Z';
    },
    along(p, n) {
      const out = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n, u = 1 - t;
        out.push([
          r2(u * u * u * p[0] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t * t * t * p[6]),
          r2(u * u * u * p[1] + 3 * u * u * t * p[3] + 3 * u * t * t * p[5] + t * t * t * p[7])
        ]);
      }
      return out;
    },
    create: (id) => new Rig(K.defs[id]),
    ids: () => Object.keys(K.defs)
  };

  window.Kids = K;
})();

