(function () {
  const K = window.Kids, TAU = K.TAU, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs;
  const pk = (v) => Math.pow(Math.max(0, v), 1.3);
  const sm = (v) => {
    v = K.clamp(v, 0, 1);
    return v * v * (3 - 2 * v);
  };
  const stride = (r) => 1 / r.def.style.freq;

  function legs(a, reach, kick, o) {
    const s = sin(a);
    o.hf = reach * s + 6;
    o.hb = -reach * s + 6;
    o.kf = 10 + kick * pk(cos(a + 0.7));
    o.kb = 10 + kick * pk(-cos(a + 0.7));
    o.af = -12 + 42 * pk(cos(a + 1.1));
    o.ab = -12 + 42 * pk(-cos(a + 1.1));
    return o;
  }

  const JUMPS = {
    leap: { torso: 4, head: -8, hf: 72, kf: 48, af: 30, hb: -52, kb: 12, ab: 35, sf: 115, ef: 8, sb: -75, eb: 8 },
    power: { torso: -4, head: -6, hf: 60, kf: 95, af: 20, hb: 15, kb: 80, ab: 20, sf: 172, ef: 6, sb: -25, eb: 95 },
    star: { torso: -2, head: -4, hf: 48, kf: 18, af: 15, hb: -48, kb: 22, ab: 15, sf: 142, ef: 4, sb: -142, eb: 4, eye: 1 }
  };

  K.moves.common = {
    run: {
      cycle: stride, rate: 30,
      pose(t, p, r) {
        const st = r.def.style, a = r.phase * TAU, s = sin(a);
        const o = legs(a, st.stride, st.kick, {
          y: st.bounce * (0.45 - abs(s)),
          sy: 1 + 0.035 * (abs(s) - 0.5),
          torso: st.lean + 2.5 * sin(2 * a),
          head: -st.lean * 0.55 - 2 * sin(2 * a + 0.6),
          wind: 1,
          skirt: 0.25 + 0.15 * sin(2 * a)
        });
        if (st.arms === 'back') {
          o.sf = -68 + 7 * sin(2 * a);
          o.ef = 6;
          o.sb = -56 + 7 * sin(2 * a + 1);
          o.eb = 6;
        } else {
          o.sf = -st.arm * s + 8;
          o.ef = st.elbow - 14 * s;
          o.sb = st.arm * s + 8;
          o.eb = st.elbow + 14 * s;
        }
        return o;
      }
    },
    idle: {
      cycle: 2, rate: 10,
      pose(t) {
        const b = sin(t * PI);
        return { g: 1, sy: 1 + 0.012 * b, torso: 1.5 * b, head: 2 * sin(t * PI + 1), sf: 6 + 3 * b, ef: 12, sb: -6 - 3 * b, eb: 12, hf: 5, hb: -5, kf: 3, kb: 3 };
      }
    },
    jump: {
      cycle: 0.5, rate: 22,
      pose(t, p, r) {
        const k = 1 - K.clamp(r.vy / 396, 0, 1), o = Object.assign({ sy: 1.05, mouth: 1, skirt: 0.2 }, JUMPS[r.def.style.jump]);
        o.kf += 20 * k;
        o.kb += 24 * k;
        o.torso += 5 * k;
        o.head -= 5 * (1 - k);
        return o;
      }
    },
    fall: {
      cycle: 0.39, rate: 14,
      pose(t) {
        const w = sin(t * 16);
        return { torso: 6, head: -4, hf: 28 + 4 * w, kf: 30, af: 10, hb: -14 - 4 * w, kb: 38, ab: 20, sf: 128 + 8 * w, ef: 25, sb: -118 - 8 * w, eb: 25, skirt: 0.9, mouth: 1 };
      }
    },
    land: {
      dur: 0.16, next: 'run', rate: 34,
      pose(t, p) {
        const q = 1 - p;
        return { g: 1, sx: 1 + 0.16 * q, sy: 1 - 0.2 * q, torso: 14, hf: 42, kf: 62 * q + 20, hb: -8, kb: 50 * q + 20, sf: -30, ef: 30, sb: 40, eb: 40, wind: 1 };
      }
    },
    hit: {
      dur: 0.7, next: 'run', rate: 26,
      pose(t, p) {
        const w = sin(t * 30), q = sin(PI * Math.min(1, p * 1.2));
        return { g: 1, rot: -16 * q, torso: -10 * q, head: 10 * q, hf: 46, kf: 8, af: -25, hb: 22, kb: 42, sf: 150 + 45 * w, ef: 20, sb: -150 + 45 * w, eb: 20, eye: 2, mouth: 2, stars: 1, flash: 1, skirt: 0.5 };
      }
    },
    cheer: {
      cycle: 0.5, rate: 20,
      pose(t) {
        const j = abs(sin(t * TAU)), w = sin(t * 4 * TAU);
        return { y: -9 * j, hf: 10, kf: 10 + 30 * j, hb: -10, kb: 10 + 30 * j, af: 25 * j, ab: 25 * j, sf: 150 + 14 * w, ef: 10, sb: -150 - 14 * w, eb: 10, head: -4, eye: 1, mouth: 1, skirt: 0.5 * j };
      }
    }
  };

  K.moves.flutter = {
    twirl: {
      dur: 0.5, next: 'fall', rate: 40,
      pose(t, p) {
        return { sx: cos(sm(p) * TAU), sy: 1.04, head: -6, hf: 4, kf: 0, af: 40, hb: 52, kb: 105, ab: 40, sf: 158, ef: 30, sb: 150, eb: 35, skirt: 1.1, eye: 1, burst: p, spark: 1 };
      }
    },
    hover: {
      cycle: 1, rate: 12,
      pose(t) {
        const b = sin(t * TAU);
        return { y: 3 * b, torso: -6 + 2 * b, head: -2, hf: 16 + 4 * b, kf: 26, af: 38, hb: -4 - 4 * b, kb: 40, ab: 38, sf: 62 + 6 * b, ef: 14, sb: -58 - 6 * b, eb: 14, skirt: 0.75 + 0.15 * b, wing: 1, spark: 1, wind: 0.5 };
      }
    }
  };

  K.moves.mighty = {
    smash: {
      dur: 0.5, next: 'run', rate: 60, at: { impact: 0.3 },
      pose(t, p) {
        const u = sm(p / 0.26), e = sm((p - 0.27) / 0.06), q = 1 - K.clamp((p - 0.33) / 0.5, 0, 1);
        const a = u * (1 - e), hit = e * q, hop = sin(PI * K.clamp(p / 0.33, 0, 1));
        return { g: e, y: -34 * hop, rot: -22 * a + 14 * hit, torso: -14 * a + 30 * hit, head: 10 * a - 14 * hit, sf: 50 + 135 * a - 10 * hit, ef: 6 + 26 * a, sb: 40 + 135 * a - 10 * hit, eb: 8 + 30 * a, hf: 30 + 30 * a + 22 * hit, kf: 20 + 85 * a + 20 * hit, af: -10 * hit, hb: -20 + 30 * a - 22 * hit, kb: 14 + 80 * a + 12 * hit, sx: 1 + 0.16 * hit, sy: 1 - 0.2 * hit, can: 1, burst: p > 0.3 ? (p - 0.3) / 0.5 : -1, eye: e > 0.5 ? 2 : 0, mouth: 1, wind: 1 };
      }
    },
    pound: {
      cycle: 0.3, rate: 50,
      pose(t) {
        const w = sin(t * 70);
        return { rot: 24, torso: 18, head: -22, sf: 14 + 5 * w, ef: 4, sb: 26 - 5 * w, eb: 4, hf: 78, kf: 118, af: 30, hb: 48, kb: 124, ab: 30, sy: 1.1, can: 1, eye: 2, mouth: 1, skirt: 1.1, wind: 0.4 };
      }
    },
    carry: {
      cycle: stride, rate: 22,
      pose(t, p, r) {
        const st = r.def.style, a = r.phase * TAU;
        return legs(a, st.stride * 0.7, st.kick * 0.7, { y: 1 + st.bounce * 1.2 * (0.45 - abs(sin(a))), torso: -9 + 2 * sin(2 * a), head: 4, sf: 78, ef: 28, sb: 70, eb: 30, load: 1, wind: 1 });
      }
    },
    throw: {
      dur: 0.45, next: 'run', rate: 36, at: { release: 0.25 },
      pose(t, p) {
        const w = Math.min(1, p / 0.25), f = Math.max(0, (p - 0.25) / 0.75);
        return { g: 1, torso: -16 + 40 * w, head: -6, sf: 78 + 50 * w, ef: 28 * (1 - w), sb: 70 + 50 * w, eb: 30 * (1 - w), hf: 36, kf: 22, hb: -30, kb: 10, load: 1, lx: f * 150, ly: -60 * f + 110 * f * f, lo: 1 - f * f, mouth: 1, wind: 1 };
      }
    }
  };

  K.moves.zippy = {
    dash: {
      cycle: 0.314, rate: 24,
      pose(t) {
        const w = sin(t * 40);
        return { y: 0.6 * w, torso: 34, head: -26, sf: -80 + 4 * w, ef: 4, sb: -66 - 4 * w, eb: 4, hf: 10, hb: -10, kf: 20, kb: 20, wheel: 1, streak: 1, wind: 1.8, mouth: 1, skirt: 0.5 };
      }
    },
    slide: {
      cycle: 0.4, rate: 20,
      pose(t, p, r) {
        const w = sin((t * TAU) / 0.4);
        return { y: r.d.hip - 8.5, rot: 84, torso: -10, head: -62, sf: 158, ef: 4, sb: 148, eb: 6, hf: -6, kf: 30 + 12 * w, af: 30, hb: 6, kb: 48 - 12 * w, ab: 30, dust: 1, streak: 0.6, wind: 1.4, eye: 1, mouth: 1, skirt: 0.3 };
      }
    },
    swim: {
      cycle: 0.6, rate: 18,
      pose(t, p, r) {
        const a = (t * TAU) / 0.6, k = sin(a * 2), turn = (360 * t) / 0.6;
        return { y: r.d.hip - 6 + 1.5 * sin(a), rot: 80, torso: -8, head: -58, sf: 180 + turn, ef: 12, sb: turn, eb: 12, hf: 14 * k, kf: 14, af: 35, hb: -14 * k, kb: 14, ab: 35, splash: 1, wind: 0.6, mouth: 1 };
      }
    }
  };
})();

