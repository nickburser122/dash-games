(() => {
  const $ = id => document.getElementById(id);
  const canvas = $('stage'), c = canvas.getContext('2d');
  const fx = W.fx, sfx = n => W.audio.play(n);
  const GRAV = 2700, JUMP = 980, HEARTS = 15;
  const POWERS = {
    torch: { time: 8, word: 'TOASTED!', color: '#ff8a3c', sound: 'torch' },
    hammer: { time: 8.5, word: 'BONKED!', color: '#ffc93c', sound: 'hammer' },
    squeeze: { time: 9, word: 'SQUEEZED!', color: '#5fe0cf', sound: 'squeeze' },
    balloon: { time: 7, word: 'PUFFED UP!', color: '#ff9fb8', sound: 'balloon' },
    zap: { time: 8, word: 'ZAPPED!', color: '#fff06a', sound: 'zap' }
  };

  const g = {
    vw: 1100, vh: 640, sc: 1, dpr: 1, inset: 0, insetY: 0, time: 0, rdt: 0.016, mode: 'title', paused: false,
    cam: { x: 0, y: 0, zoom: 1.25, shake: 0, punch: 0 }, hints: {}, shots: [], bolts: [], iris: 1, irisTo: 1, bars: 0, rush: 0, lids: 0,
    meters: () => Math.floor(g.dist / 50)
  };
  let rig = new W.Rig();
  let best = 0;
  try { best = Number(localStorage.getItem('wanda.best')) || 0; } catch (e) { best = 0; }

  const freshPlayer = () => ({
    x: 0, y: 0, vy: 0, sp: 0, ph: 0, state: 'title', mood: 'ok', power: null, powT: 0, powMax: 1, hearts: HEARTS, coffee: 62,
    sq: 1, wb: 0, drawSide: 1, side: 1, flip: 1, wall: null, cx: 0, slide: 0, slideQ: false, coyote: 0, buffer: 0, held: false, dbl: false,
    ifr: 0, hurtT: 0, gag: 0, gulp: 0, frenzy: 0, pfft: 0, wheel: 0, cliffT: 0, dive: false, introT: 0, endT: 0, nod: 0,
    spinT: 0, spinD: 1, spinN: 1, butt: 0, fireCd: 0, zapCd: 0, slow: 0, stepT: 0, rescueT: 0, ref: 0
  });

  const reset = () => {
    g.world = new W.World();
    g.p = freshPlayer();
    g.dist = 0;
    g.cups = 0;
    g.shots = [];
    g.bolts = [];
    g.slowmo = 0;
    g.stop = 0;
    g.cam.x = 0;
    g.cam.y = -g.vh * 0.2;
    fx.clear();
  };

  const resize = () => {
    const w = innerWidth, h = innerHeight;
    g.dpr = Math.min(devicePixelRatio || 1, 2);
    g.sc = Math.min(w / 800, h / 640);
    g.vw = w / g.sc;
    g.vh = h / g.sc;
    const portrait = h > w;
    g.insetY = portrait ? 74 / g.sc * 0.8 : 0;
    g.inset = !portrait && navigator.maxTouchPoints > 0 && h < 500 ? 40 : 0;
    canvas.width = Math.round(w * g.dpr);
    canvas.height = Math.round(h * g.dpr);
  };

  const shake = n => { g.cam.shake = Math.max(g.cam.shake, W.calm ? n * 0.2 : n); };
  const spin = (d, n) => { const p = g.p; p.spinT = p.spinD = d; p.spinN = n; };
  const mid = () => (g.p.state === 'wall' ? [g.p.cx, g.p.y] : [g.p.x, g.p.y - (g.p.power === 'hammer' || g.p.slide > 0 ? 28 : 54)]);

  const start = () => {
    W.audio.init();
    reset();
    g.mode = 'intro';
    g.p.state = 'intro';
    g.iris = g.fromOver ? 0 : 1;
    g.irisTo = 1;
    g.fromOver = false;
    ['title', 'over'].forEach(i => { $(i).hidden = true; });
    $('btn-pause').hidden = false;
    $('btn-slide').hidden = false;
    W.audio.mood('ok');
    if (document.activeElement) document.activeElement.blur();
  };

  const finish = how => {
    const p = g.p;
    if (g.mode === 'end') return;
    g.mode = 'end';
    p.state = how;
    p.endT = 0;
    p.power = null;
    p.frenzy = p.pfft = p.slide = 0;
    p.spinT = 0;
    p.wall = null;
    g.how = how;
    W.audio.music(false);
    sfx('sleep');
    fx.word(how === 'sleep' ? 'ZZZZ…' : 'DIZZY!', '#a9c4ff', 66, 40, -190, 1.3);
    $('btn-pause').hidden = true;
    $('btn-slide').hidden = true;
  };

  const showOver = () => {
    const m = g.meters();
    const record = m > best;
    if (record) {
      best = m;
      try { localStorage.setItem('wanda.best', String(best)); } catch (e) { best = m; }
    }
    $('over-title').textContent = record ? 'New best run!' : g.how === 'sleep' ? 'Nap time!' : 'Bonked out!';
    $('r-dist').textContent = m + ' m';
    $('r-cups').textContent = g.cups;
    $('r-best').textContent = best + ' m';
    $('over').hidden = false;
    g.mode = 'over';
    g.fromOver = true;
  };

  const setPause = on => {
    g.paused = on;
    W.audio.suspend(on);
  };

  const pause = on => {
    if (on && !['play', 'intro'].includes(g.mode)) return;
    if (window.Dash) { on ? Dash.pause() : Dash.resume(); return; }
    setPause(on);
  };

  const jump = () => {
    const p = g.p;
    if (g.mode !== 'play') return;
    const boost = p.mood === 'wired' ? 1.06 : p.mood === 'frenzy' ? 1.1 : 1;
    if (p.state === 'run' || (p.state === 'air' && p.coyote > 0)) {
      p.state = 'air';
      p.vy = -JUMP * boost;
      p.coyote = p.buffer = p.slide = 0;
      p.dbl = false;
      p.sq = 1.5;
      p.sqV = 0;
      if (Math.random() < 0.3) spin(0.6, 1);
      fx.puff(p.x - 10, p.y - 4, 5, 150);
      sfx(p.power === 'squeeze' ? 'boing' : 'jump');
    } else if (p.state === 'air' && !p.dive && p.pfft <= 0) {
      if (p.power === 'balloon') {
        p.vy = -430;
        p.sq = 0.72;
        fx.puff(p.x, p.y, 3, 90);
        sfx('pop');
      } else if (p.power === 'squeeze' && !p.dbl) {
        p.dbl = true;
        p.vy = -930;
        p.sq = 1.8;
        p.sqV = -8;
        spin(0.5, W.pick([1, -1]));
        fx.ring(p.x, p.y, 90);
        fx.word('BOING!', '#5fe0cf', 50);
        sfx('boing');
      } else p.buffer = 0.17;
    } else if (p.state === 'wall') {
      const s = p.wall.shaft;
      if (s && p.flip >= 1 && p.y < s.bot - 25) {
        p.from = p.side;
        p.side = -p.side;
        p.flip = 0;
        p.buffer = 0;
        p.sq = 1.4;
        spin(0.27, -1);
        fx.puff(p.x, p.y, 5, 130);
        g.hints.flip = (g.hints.flip || 0) + 1;
        sfx('flip');
      } else p.buffer = 0.17;
    }
  };

  const slide = () => {
    const p = g.p;
    if (g.mode !== 'play') return;
    if (p.state === 'run') {
      if (p.slide <= 0) sfx('slide');
      p.slide = 0.62;
      p.sq = 0.7;
    } else if (p.state === 'air' && !p.dive) {
      p.vy = Math.max(p.vy, 950);
      p.slideQ = true;
    }
  };

  const release = () => {
    const p = g.p;
    p.held = false;
    if (p.state === 'air' && p.vy < -560 && p.butt <= 0 && !p.dbl && !p.dive) p.vy = -560;
  };

  const drink = n => {
    const p = g.p;
    p.coffee = Math.min(100, p.coffee + n);
    p.nod = 0;
    p.gulp = 0.28;
    p.sq = 0.78;
    rig.eye = 1.6;
    g.cups++;
    g.sip = true;
    if (p.coffee >= 96 && p.frenzy <= 0) {
      p.frenzy = 5.5;
      p.ifr = 0;
      rig.eye = 2.4;
      g.slowmo = 0.45;
      fx.word('COFFEE FRENZY!', '#ffc93c', 70, 80, -200, 1.4);
      sfx('frenzy');
      shake(12);
    }
  };

  const smash = (e, word = true) => {
    if (e.dead) return;
    const [mx, my] = e.side ? [e.x - e.side * e.h / 2, e.y] : [e.x, e.y - e.off - e.h / 2];
    e.dead = true;
    e.dvx = g.p.sp * 0.8 + W.rand(200, 480);
    e.dvy = -W.rand(520, 900);
    e.dvr = W.rand(8, 16) * W.pick([1, -1]);
    fx.boom(mx, my, 76, '#ff8a3c');
    fx.stars(mx, my, 6);
    fx.puff(mx, my, 6, 220);
    if (word) fx.word(W.pick(['POW!', 'BAM!', 'WHAM!', 'BOP!']), '#fff3d6', 48, 110, -130, 0.6);
    shake(6);
    sfx('bonk');
  };

  const hurt = () => {
    const p = g.p;
    p.hearts--;
    p.ifr = 1.7;
    p.slow = 0.35;
    p.frenzy = 0;
    shake(16);
    if (p.hearts <= 0) {
      finish('ko');
      return false;
    }
    return true;
  };

  const deflate = () => {
    const p = g.p;
    p.power = null;
    p.pfft = 1.25;
    if (p.state === 'run') p.state = 'air';
    p.slide = 0;
    p.vy = -300;
    fx.word('PFFFFT!', '#ff9fb8', 58);
    sfx('pfft');
  };

  const crash = e => {
    const p = g.p;
    if (p.frenzy > 0 || p.pfft > 0) return smash(e);
    if (p.power === 'hammer' && e.k !== 'spikes' && e.k !== 'piano') return smash(e);
    if (p.ifr > 0) return;
    const [x, y] = mid();
    const wasBalloon = p.power === 'balloon';
    e.used = true;
    if (e.k === 'rake') {
      e.whack = 0.01;
      sfx('clang');
    }
    if (!hurt()) return;
    fx.boom(x + (p.state === 'wall' ? 0 : 26), y - 10, 100);
    fx.stars(x, y, 8);
    const kind = W.ENEMIES[e.k];
    if (kind) {
      const P = POWERS[kind];
      p.power = kind;
      p.powT = p.powMax = P.time;
      p.gag = 0.85;
      p.ifr = 2.2;
      p.slide = 0;
      p.slow = 0;
      p.sq = kind === 'hammer' ? 0.25 : kind === 'squeeze' ? 1.9 : kind === 'balloon' ? 0.6 : 1.3;
      p.sqV = 0;
      rig.eye = 2.3;
      e.act = 1;
      g.slowmo = 0.85;
      g.cam.punch = 0.22;
      fx.word(P.word, P.color, 78, 50, -205, 1.35);
      if (kind === 'torch') for (let i = 0; i < 16; i++) fx.add('flame', x, y, { vx: W.rand(-260, 260), vy: W.rand(-420, 40), r: W.rand(14, 30), life: 0.6 });
      sfx(P.sound);
      return;
    }
    g.stop = 0.09;
    g.cam.punch = 0.09;
    p.hurtT = 0.75;
    p.sq = 0.45;
    rig.eye = 1.8;
    if (p.state !== 'wall') spin(0.55, e.k === 'rake' ? -1 : 1);
    fx.word(W.pick(['OUCH!', 'BONK!', 'YOWCH!', 'OOF!']), '#ff8a3c', 58);
    sfx(e.k === 'anvil' || e.k === 'piano' ? 'clang' : 'hit');
    if (wasBalloon) deflate();
  };

  const land = seg => {
    const p = g.p;
    p.y = seg.y;
    if (seg.soup) {
      fx.drops(p.x, p.y, 14, '#f0482e', 520);
      sfx('splash');
      p.vy = -1280;
      p.butt = 1.1;
      p.sq = 1.7;
      p.dbl = false;
      p.slideQ = false;
      rig.eye = 2.2;
      spin(0.7, 2);
      if (p.ifr <= 0 && p.frenzy <= 0 && p.pfft <= 0) {
        if (!hurt()) return;
        g.stop = 0.07;
        fx.word('HOT! HOT! HOT!', '#ff8a3c', 58);
        if (p.power === 'balloon') deflate();
      }
      return;
    }
    const hard = p.dive;
    p.sq = hard ? 0.2 : W.clamp(1 - p.vy / 2100, 0.5, 0.85);
    p.sqV = 0;
    p.state = 'run';
    p.dive = p.dbl = false;
    p.butt = 0;
    p.spinT = 0;
    if (hard) {
      fx.word('SPLAT!', '#ffc93c', 72);
      fx.puff(p.x, p.y - 6, 16, 460, '#fff3d6', 26);
      fx.ring(p.x, p.y, 170);
      shake(24);
      g.stop = 0.12;
      p.ifr = Math.max(p.ifr, 0.8);
      sfx('splat');
    } else fx.puff(p.x, p.y - 3, 4, 170, '#fff3d6', 11);
    p.vy = 0;
    if (p.slideQ) {
      p.slideQ = false;
      slide();
    }
    if (p.buffer > 0) jump();
  };

  const mount = seg => {
    const p = g.p;
    p.state = 'wall';
    p.wall = { x: seg.x0, top: seg.y, shaft: seg.shaft };
    p.side = p.from = 1;
    p.flip = 1;
    p.slide = 0;
    p.spinT = 0;
    p.vy = 0;
    p.dive = p.slideQ = false;
    p.dbl = false;
    p.sq = 0.7;
    fx.puff(seg.x0 - 5, p.y, 7, 190);
    shake(4);
    if (seg.shaft) {
      fx.word('UP! UP! UP!', '#5fe0cf', 58, -30, -170);
      sfx('mega');
    }
  };

  const leaveWall = () => {
    const p = g.p;
    const left = p.side < 0 || p.flip < 1;
    p.state = 'air';
    p.vy = left ? -1040 : -620;
    p.y = p.wall.top;
    p.x = left ? p.cx : p.wall.x + 4;
    p.ref = p.wall.top;
    p.wall = null;
    p.flip = 1;
    p.sq = 1.6;
    p.coyote = 0;
    p.dbl = false;
    spin(0.55, 1);
    fx.puff(p.x, p.y, 8, 240);
    sfx('jump');
  };

  const cliff = seg => {
    const p = g.p;
    seg.gag = true;
    p.state = 'cliff';
    p.cliffT = 0;
    p.vy = 0;
    p.spinT = 0;
    p.slide = p.coyote = p.butt = 0;
    p.pfft = 0;
    if (p.power === 'balloon') {
      p.power = null;
      fx.puff(p.x, p.y - 40, 8, 220, '#ff7f9f');
      sfx('pop');
    }
  };

  const step = dt => {
    const p = g.p, w = g.world;
    ['ifr', 'hurtT', 'gulp', 'slow', 'coyote', 'buffer', 'butt', 'spinT'].forEach(k => { p[k] = Math.max(0, p[k] - dt); });
    W.spring(p, 'sq', 1, 330, 15, dt);

    if (g.mode === 'play') {
      if (p.frenzy > 0) {
        p.frenzy -= dt;
        p.coffee = 56 + 44 * Math.max(0, p.frenzy / 5.5);
      } else if (p.state !== 'cliff') p.coffee = Math.max(0, p.coffee - W.drainAt(p.x) * (p.mood === 'wired' ? 1.25 : 1) * dt);
      const mood = p.frenzy > 0 ? 'frenzy' : p.coffee < 22 ? 'sleepy' : p.coffee > 76 ? 'wired' : 'ok';
      if (mood !== p.mood) {
        if (mood === 'sleepy') { fx.word('YAAAWN…', '#a9c4ff', 56); sfx('yawn'); }
        if (mood === 'wired') { fx.word('WIRED!', '#ff8a3c', 60); rig.eye = 2; sfx('mega'); }
        p.mood = mood;
        W.audio.mood(mood);
      }
      p.rescueT -= dt;
      if (p.coffee < 17 && p.rescueT <= 0) {
        w.owed += 20;
        p.rescueT = 7;
      }
      if (p.coffee <= 0) {
        p.nod += dt;
        if (p.nod > 3.2 && p.state === 'run') return finish('sleep');
      }
      if (p.power && p.gag <= 0) {
        p.powT -= dt;
        if (p.powT <= 0) {
          if (p.power === 'balloon') deflate();
          else {
            p.power = null;
            fx.puff(...mid(), 9, 230);
            sfx('pop');
          }
        }
      }
    }

    const target = W.speedAt(p.x) * (p.frenzy > 0 ? 1.34 : p.mood === 'sleepy' ? 0.84 : p.mood === 'wired' ? 1.12 : 1) * (p.power === 'zap' ? 1.06 : 1) * (p.pfft > 0 ? 1.25 : 1) * (p.slow > 0 ? 0.7 : 1);
    p.sp = W.damp(p.sp, g.mode === 'play' ? target : 0, g.mode === 'end' ? 3 : 7, dt);
    p.ph += Math.min(23, p.sp / 29) * dt * (p.state === 'air' ? 0.5 : 1);
    p.wheel = W.damp(p.wheel, (p.state === 'intro' && p.introT > 0.95) || p.state === 'cliff' && p.cliffT < 0.38 ? 1 : p.state === 'run' && p.slide <= 0 && p.power !== 'hammer' ? (p.mood === 'frenzy' ? 1 : p.mood === 'wired' ? 0.6 : 0) : 0, 14, dt);
    p.wb = W.damp(p.wb, p.state === 'wall' ? 1 : 0, 20, dt);

    if (p.state === 'intro') return;

    if (p.state === 'cliff') {
      p.cliffT += dt;
      p.x += 75 * dt;
      if (p.cliffT > 0.82) {
        p.state = 'air';
        p.dive = true;
        p.vy = 320;
        p.sq = 1.8;
        fx.puff(p.x, p.y - 20, 7, 130);
        fx.word('UH OH!', '#ffc93c', 58, 0, -190, 0.7);
        sfx('dive');
      }
      return;
    }

    if (p.state === 'wall') {
      const s = p.wall.shaft;
      const v = p.sp * 0.98;
      p.y -= v * dt;
      g.dist += v * dt;
      p.flip = Math.min(1, p.flip + dt / 0.27);
      const at = side => (side > 0 ? p.wall.x - 50 : (s ? s.xl : p.wall.x - 214) + 50);
      p.cx = W.lerp(at(p.from), at(p.side), W.smooth(p.flip));
      p.drawSide = p.flip < 0.5 ? p.from : p.side;
      p.x = p.cx + p.drawSide * 50;
      if (p.flip >= 1) {
        p.from = p.side;
        if (p.buffer > 0) jump();
      }
      if (p.y <= p.wall.top) leaveWall();
      return;
    }

    const fallen = g.mode === 'end';
    const vx = p.dive ? 165 : p.sp;
    p.x += vx * dt;
    if (!fallen) g.dist += vx * dt;
    if (p.slide > 0) p.slide = p.downHeld ? Math.max(0.1, p.slide - dt) : p.slide - dt;

    const ahead = w.at(p.x + 15);
    if (ahead.y < p.y - 5 && ahead.x0 > p.x - 30) {
      if (p.y - ahead.y < 30) {
        p.y = ahead.y;
        if (p.state === 'air' && p.vy > 0) land(ahead);
        return;
      }
      if (!fallen) return mount(ahead);
      p.x = ahead.x0 - 16;
    }
    let seg = w.at(p.x);
    const behind = w.at(p.x - 17);
    if (behind !== seg && behind.y < seg.y && p.y <= behind.y + 12) seg = behind;

    if (p.state === 'run' || fallen) {
      if (seg.y > p.y + 3) {
        if (fallen) {
          p.vy += GRAV * dt;
          p.y = Math.min(seg.y, p.y + p.vy * dt);
          return;
        }
        if (!seg.soup && seg.y - p.y > 300) return cliff(seg);
        p.state = 'air';
        p.vy = 0;
        p.coyote = 0.13;
      } else {
        p.y = seg.y;
        p.vy = 0;
        p.ref = seg.y;
        p.stepT -= dt * p.sp;
        if (p.stepT < 0) {
          p.stepT = 92;
          if (p.slide <= 0) sfx('step');
          fx.add('puff', p.x - 18, p.y - 4, { vx: -80, vy: -45, r: p.slide > 0 ? 13 : 8, life: 0.35 });
        }
      }
    }

    if (p.state === 'air') {
      if (p.pfft > 0) {
        p.pfft -= dt;
        const under = Math.min(w.at(p.x).y - (w.at(p.x).soup ? 170 : 0), w.at(p.x + 90).y - (w.at(p.x + 90).soup ? 170 : 0));
        const y = under - 125 - Math.sin(g.time * 13) * 65;
        p.y = W.damp(p.y, Math.max(y, p.y - 400), 7, dt);
        p.vy = 0;
        if (Math.random() < 0.5) fx.add('puff', p.x - 24, p.y - 40, { vx: -260, r: 13, life: 0.4 });
        return;
      }
      const float = p.power === 'balloon' ? 0.36 : p.mood === 'sleepy' && p.vy > 0 ? 0.62 : 1;
      p.vy = Math.min(p.vy + GRAV * float * dt, p.power === 'balloon' ? 330 : p.dive ? 1250 : 1150);
      p.y += p.vy * dt;
      if (p.power === 'balloon' && p.y < p.ref - 290) p.vy = Math.max(p.vy, 40);
      const s = w.shaftNear(p.x);
      if (s && p.x > s.xl - 145 && p.x < s.xl + 20 && p.y > s.bot && p.y - 112 < s.bot) {
        p.y = s.bot + 112;
        p.vy = Math.max(p.vy, 0);
      }
      if (!s && !seg.soup && seg.y - p.y > 300 && seg.y - p.ref > 300 && !seg.gag && p.vy >= 0) return cliff(seg);
      if (p.vy >= 0 && p.y >= seg.y) land(seg);
      if (p.butt > 0 && Math.random() < 0.6) fx.add(Math.random() < 0.5 ? 'flame' : 'puff', p.x - 12, p.y - 26, { vx: -90, vy: 40, r: 13, life: 0.4, color: '#8d8790' });
    }
  };

  const actors = dt => {
    const p = g.p, w = g.world;
    const [mx, my] = mid();
    const wall = p.state === 'wall';
    const low = p.power === 'hammer' || p.slide > 0;
    const box = wall ? [p.cx - 34, p.y - 22, p.cx + 34, p.y + 22] : [p.x - 19, p.y - (low ? 46 : p.power === 'balloon' ? 104 : 94), p.x + 19, p.y - 3];
    const pull = p.power === 'zap' ? 430 : p.mood === 'wired' || p.mood === 'frenzy' ? 210 : p.dive ? 230 : 0;

    for (const e of w.ents) {
      e.t += dt;
      if (W.PICKUPS[e.k]) {
        const dx = mx - e.x, dy = my - e.y, d = Math.hypot(dx, dy);
        if (d < pull) {
          e.x += (dx / d) * Math.min(d, 1250 * dt);
          e.y += (dy / d) * Math.min(d, 1250 * dt);
        }
        if (d < 64) {
          e.gone = true;
          if (e.k === 'donut') {
            p.hearts = Math.min(HEARTS, p.hearts + 2);
            p.gulp = 0.3;
            fx.word('YUM!', '#ff9fb8', 54);
            sfx('heart');
          } else {
            fx.drops(e.x, e.y, 7, '#9a5529', 330);
            sfx(e.k === 'mega' ? 'mega' : 'sip');
            fx.word(e.k === 'mega' ? 'GLUG GLUG!' : W.pick(['SLURP!', 'GULP!', 'AHH!']), '#fff3d6', e.k === 'mega' ? 60 : 38, 60, -150, 0.6);
            drink(e.k === 'mega' ? 32 : 10);
          }
        }
        continue;
      }
      if (e.dead) {
        e.dvy += 1500 * dt;
        e.x += e.dvx * dt;
        e.lift = (e.lift || 0) - e.dvy * dt;
        e.rot += e.dvr * dt;
        if (e.lift < -1200) e.gone = true;
        continue;
      }
      e.near = wall ? p.y - e.y : e.x - p.x;
      const near = e.side ? (wall ? p.y - e.y : 9999) : wall ? 9999 : e.x - p.x;
      if (W.ENEMIES[e.k]) e.act = near < 230 && near > -90 ? Math.min(1, e.act + dt * 2.7) : Math.max(0, e.act - dt * 2);
      if (e.whack) e.whack += dt * 6;
      if (e.k === 'anvil') {
        if (!e.warn && near < p.sp * 1.55) {
          e.warn = true;
          sfx('whistle');
        }
        if (!e.drop && near < p.sp * 1.12) {
          e.drop = true;
          e.fv = 500;
        }
        if (e.drop && e.fall > 0) {
          e.fv += 3400 * dt;
          e.fall -= e.fv * dt;
          if (e.fall <= 0) {
            e.fall = 0;
            e.sq = 0.55;
            shake(13);
            sfx('clang');
            fx.puff(e.x, e.y - 5, 10, 330);
            fx.ring(e.x, e.y, 110);
          }
        }
        if (e.sq) W.spring(e, 'sq', 1, 380, 14, dt);
      }
      if (e.k === 'roller' && near < 820 && g.mode === 'play') {
        e.x -= 155 * dt;
        e.spin = (e.spin || 0) - (155 / 28) * dt;
      }
      if (g.mode !== 'play' || e.used || p.state === 'cliff') continue;
      if (e.k === 'anvil' && e.fall > 40) continue;
      const b = w.box(e);
      if (box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]) {
        if (W.ENEMIES[e.k] && p.state === 'air' && p.vy > 60 && p.y < b[1] + e.h * 0.55) {
          smash(e);
          e.dvy = 200;
          p.vy = -860;
          p.sq = 1.5;
          p.dbl = false;
          p.dive = false;
        } else crash(e);
        if (g.mode !== 'play') break;
      }
    }

    const targets = range => {
      let hit = null, bestD = range;
      for (const e of w.ents) {
        if (W.PICKUPS[e.k] || e.dead || e.used || e.aim || !!e.side !== (p.state === 'wall')) continue;
        if (e.k === 'anvil' && e.fall > 200) continue;
        const d = e.side ? p.y - e.y : e.x - p.x;
        if (d > 20 && d < bestD) { bestD = d; hit = e; }
      }
      return hit;
    };
    if (g.mode === 'play' && p.gag <= 0) {
      p.fireCd -= dt;
      if (p.power === 'torch' && p.fireCd <= 0) {
        const e = targets(560);
        if (e) {
          e.aim = true;
          g.shots.push({ x: mx + 30, y: my - 16, e, t: 0 });
          p.fireCd = 0.38;
          p.sq = 0.8;
          sfx('fire');
        }
      }
      p.zapCd -= dt;
      if (p.power === 'zap' && p.zapCd <= 0) {
        const e = targets(370);
        if (e && e.k !== 'spikes') {
          g.bolts.push({ x: e.side ? e.x - e.side * 25 : e.x, y: e.side ? e.y : e.y - e.off - e.h / 2, t: 0 });
          smash(e, false);
          fx.word('BZZT!', '#fff06a', 50, 110, -130, 0.6);
          sfx('zap');
          p.zapCd = 0.9;
        }
      }
    }
    g.shots = g.shots.filter(s => {
      s.t += dt / 0.24;
      const tx = s.e.side ? s.e.x - s.e.side * 22 : s.e.x, ty = s.e.side ? s.e.y : s.e.y - s.e.off - s.e.h / 2;
      s.px = W.lerp(s.x, tx, s.t);
      s.py = W.lerp(s.y, ty, s.t) - Math.sin(Math.min(1, s.t) * Math.PI) * 24;
      fx.add('flame', s.px, s.py, { r: 21, life: 0.3, vy: -40 });
      if (s.t >= 1) {
        for (let i = 0; i < 10; i++) fx.add('flame', tx, ty, { vx: W.rand(-260, 260), vy: W.rand(-330, 60), r: W.rand(10, 24), life: 0.5 });
        smash(s.e);
        return false;
      }
      return true;
    });
    g.bolts = g.bolts.filter(b => (b.t += dt) < 0.22);
  };

  const camera = rdt => {
    const p = g.p, cam = g.cam;
    let x = p.x + g.vw * 0.23, y = W.lerp(p.ref, p.y, 0.4) - g.vh * 0.17, z = 1, k = 7, ky = 5;
    if (g.mode === 'title' || p.state === 'intro') { x = p.x; y = p.y - g.vh * 0.2 / 1.2; z = 1.2; k = 4; }
    if (p.state === 'wall' && (p.wall.shaft || p.wall.top < p.y - 200)) { x = p.wall.x - 107 + g.vw * 0.04; y = p.y - g.vh * 0.17; z = 1.04; ky = 9; k = 5; }
    if (p.state === 'cliff') { x = p.x + 40; y = p.y - 40; z = 1.32; }
    if (p.dive) { x = p.x + 70; y = p.y + g.vh * 0.14; z = 0.94; ky = 12; }
    if (g.mode === 'end' || g.mode === 'over') { x = p.x + 20; y = p.y - 60; z = 1.45; k = 3; ky = 3; }
    if (p.mood === 'frenzy' && p.state !== 'cliff') z *= 0.9;
    if (p.gag > 0) { z = 1.4; x = p.x + 60; y = (p.state === 'wall' ? p.y : p.y - 70); }
    const follow = g.mode === 'play' && p.gag <= 0 ? k : k + 3;
    cam.x = W.damp(cam.x, x, follow, rdt);
    cam.y = W.damp(cam.y, y, ky, rdt);
    cam.zoom = W.damp(cam.zoom, z, p.gag > 0 ? 10 : 4.5, rdt);
    cam.punch = W.damp(cam.punch, 0, 9, rdt);
    cam.shake = W.damp(cam.shake, 0, 7, rdt);
  };

  const update = rdt => {
    const p = g.p;
    let ts = 1;
    if (g.stop > 0) { g.stop -= rdt; ts = 0.04; }
    else if (g.slowmo > 0) { g.slowmo -= rdt; ts = 0.14; }
    p.gag = Math.max(0, p.gag - rdt);
    g.time += rdt;
    const dt = rdt * ts;

    if (p.state === 'intro') {
      const was = p.introT;
      p.introT += rdt;
      if (was < 0.4 && p.introT >= 0.4) {
        sfx('sip');
        rig.eye = 2.4;
        p.sq = 1.7;
        fx.drops(15, -100, 10, '#9a5529', 380);
        fx.word('WIDE AWAKE!', '#ffc93c', 74, 0, -210, 1.1);
        shake(8);
      }
      if (was < 0.95 && p.introT >= 0.95) { sfx('frenzy'); p.sq = 0.7; }
      if (p.introT > 0.95) fx.puff(p.x - 26, p.y - 5, 1, 190, '#fff3d6', 18);
      if (p.introT > 1.5) {
        p.state = 'run';
        g.mode = 'play';
        p.sp = 640;
        p.sq = 1.4;
        fx.puff(p.x, p.y - 20, 14, 380, '#fff3d6', 27);
        sfx('flip');
        W.audio.music(true);
      }
    }
    if (g.mode === 'end') {
      const was = p.endT;
      p.endT += rdt;
      if (was < 0.75 && p.endT >= 0.75) {
        p.sq = 0.35;
        sfx('splat');
        shake(8);
        fx.puff(p.x + 20, p.y - 5, 8, 220);
      }
      if (p.endT > 1.5) g.irisTo = 0.12;
      if (p.endT > 2.7) showOver();
    }
    if (['end', 'over', 'title'].includes(g.mode) && (g.mode === 'title' || p.endT > 0.9)) {
      g.zT = (g.zT || 0) - rdt;
      if (g.zT < 0) {
        g.zT = 0.8;
        if (p.state !== 'ko') fx.add('zzz', p.x + 60, p.y - (g.mode === 'title' ? 130 : 60), { vx: 24, vy: -46, r: 40, life: 2 });
      }
    }

    const n = Math.max(1, Math.ceil(dt / 0.009));
    for (let i = 0; i < n; i++) {
      step(dt / n);
      actors(dt / n);
    }
    rig.update(p, p.gag > 0 ? rdt : Math.max(dt, rdt * 0.2));
    fx.update(g.slowmo > 0 ? rdt * 0.45 : dt);
    fx.updateWords(rdt);
    camera(rdt);

    if (g.mode === 'play') {
      while (g.world.x < p.x + g.vw + 1500) g.world.next();
      g.world.trim(p.x - g.vw - 300);
      if (p.mood === 'frenzy' || p.mood === 'wired') {
        const [mx, my] = mid();
        if (Math.random() < 0.6 && p.state !== 'wall') fx.add('streak', mx - 30, my + W.rand(-55, 45), { r: W.rand(50, 130), life: 0.25, color: p.mood === 'frenzy' ? '#ffc93c' : '#fff3d6' });
      }
    }
    const nap = g.mode === 'play' ? W.clamp((22 - p.coffee) / 22, 0, 1) * (0.13 + Math.sin(g.time * 2.4) * 0.04) + (p.nod / 3.2) * 0.32 : 0;
    g.lids = W.damp(g.lids, nap, 5, rdt);
    g.rush = W.damp(g.rush, g.mode !== 'play' ? 0 : p.mood === 'frenzy' || p.dive || p.gag > 0 ? 1 : 0, 9, rdt);
    g.bars = W.damp(g.bars, p.gag > 0 || p.state === 'cliff' || p.dive || p.state === 'intro' || g.mode === 'end' ? 1 : 0, 9, rdt);
    const dI = g.irisTo - g.iris;
    g.iris += Math.sign(dI) * Math.min(Math.abs(dI), rdt * 1.3);
  };

  const hint = (sx, sy) => {
    const p = g.p;
    if (g.mode !== 'play' || p.gag > 0) return;
    if (p.state === 'wall') {
      if (!p.wall.shaft || (g.hints.flip || 0) >= 5 || p.flip < 1) return;
      const danger = g.world.ents.some(e => e.side === p.side && !e.dead && !e.used && p.y - e.y > 20 && p.y - e.y < 300);
      if (danger) W.hud.bubble(c, sx + (p.side > 0 ? -150 : 150), sy - 60, p.side > 0 ? 'left' : 'right', g.time);
      return;
    }
    if (p.state !== 'run' || p.slide > 0 || p.power === 'hammer') return;
    let found = null, d0 = p.sp * 0.62;
    for (const e of g.world.ents) {
      if (W.PICKUPS[e.k] || e.side || e.dead || e.used) continue;
      const d = e.x - p.x;
      if (d > 20 && d < d0) { d0 = d; found = e; }
    }
    const seg = g.world.at(p.x + p.sp * 0.4);
    const key = found ? (found.k === 'piano' ? 'down' : 'up') : seg.soup ? 'up' : null;
    if (!key) return;
    const id = found || seg;
    if (!id.hinted) {
      if ((g.hints[key] || 0) >= 5) return;
      id.hinted = true;
      g.hints[key] = (g.hints[key] || 0) + 1;
    }
    W.hud.bubble(c, sx + 46, sy - 185, key, g.time);
  };

  const render = () => {
    const p = g.p, cam = g.cam, k = g.sc * g.dpr;
    c.setTransform(k, 0, 0, k, 0, 0);
    c.lineCap = c.lineJoin = 'round';
    W.scenery.back(c, g);
    const z = cam.zoom + (W.calm ? 0 : cam.punch);
    const shx = Math.sin(g.time * 71) * cam.shake, shy = Math.cos(g.time * 83) * cam.shake;
    c.save();
    c.translate(g.vw / 2 + shx, g.vh / 2 + shy);
    c.scale(z, z);
    c.translate(-cam.x, -cam.y);
    const hw = g.vw / 2 / z + 40, hh = g.vh / 2 / z + 40;
    W.scenery.ground(c, g, cam.x - hw, cam.x + hw, cam.y - hh, cam.y + hh);

    if (p.frenzy > 0) {
      const [mx, my] = mid();
      W.starPath(c, mx, my, 104 + Math.sin(g.time * 24) * 10, 74, 12, g.time * 3);
      c.globalAlpha = 0.62;
      W.paint(c, '#ffc93c', 0);
      c.globalAlpha = 1;
    }
    const visible = e => e.x > cam.x - hw - 150 && e.x < cam.x + hw + 150 && e.y > cam.y - hh - 250 && e.y < cam.y + hh + 900;
    const list = g.world.ents.filter(visible);
    list.filter(e => !e.dead).forEach(e => W.actors.render(c, e, rig, g.time));

    if (p.state === 'intro' && p.introT < 0.42) W.drawMug(c, 14, W.lerp(-520, -112, Math.pow(p.introT / 0.42, 2)), 1.2, 'ok', p.introT * 9, g.time);
    if (p.state === 'air' || p.state === 'cliff') {
      const s = g.world.at(p.x);
      if (!s.soup) {
        const r = Math.max(8, 32 - (s.y - p.y) * 0.05);
        c.globalAlpha = 0.28;
        W.ell(c, p.x, s.y + 3, r, r * 0.2, W.INK, 0);
        c.globalAlpha = 1;
      }
    }
    const blink = p.ifr > 0 && p.gag <= 0 && p.hurtT <= 0 && Math.floor(g.time * 9) % 2 === 0;
    c.globalAlpha = blink ? 0.5 : 1;
    rig.draw(c, p);
    c.globalAlpha = 1;

    if (p.power === 'zap') {
      const [mx, my] = mid();
      for (let i = 0; i < 3; i++) {
        const a = Math.floor(g.time * 13) * 2.4 + i * 2.1;
        const pts = [];
        for (let j = 0; j < 4; j++) pts.push(mx + Math.cos(a) * (42 + j * 13) + W.rand(-7, 7), my + Math.sin(a) * (42 + j * 13) + W.rand(-7, 7));
        W.wire(c, pts, 7, W.INK);
        W.wire(c, pts, 3.5, '#fff06a');
      }
      for (const b of g.bolts) {
        const pts = [mx, my];
        for (let j = 1; j < 7; j++) pts.push(W.lerp(mx, b.x, j / 7) + W.rand(-19, 19), W.lerp(my, b.y, j / 7) + W.rand(-19, 19));
        pts.push(b.x, b.y);
        W.wire(c, pts, 15, W.INK);
        W.wire(c, pts, 8, '#fff06a');
      }
    }
    list.filter(e => e.dead).forEach(e => W.actors.render(c, e, rig, g.time));
    fx.draw(c);
    c.restore();

    if (g.mode === 'play') W.scenery.front(c, g);
    const sx = (p.x - cam.x) * z + g.vw / 2, sy = (p.y - cam.y) * z + g.vh / 2;
    W.hud.rush(c, g, g.rush);
    W.hud.lids(c, g, g.lids);
    W.hud.bars(c, g, g.bars);
    hint(sx, sy);
    fx.drawWords(c, sx, sy, g.vw);
    if (g.mode === 'play') W.hud.draw(c, g);
    W.hud.iris(c, g, W.clamp(sx + 20, 0, g.vw), W.clamp(sy - 50, 0, g.vh), g.iris);
  };

  let last = performance.now();
  const loop = now => {
    const rdt = Math.min(0.034, Math.max(0.001, (now - last) / 1000));
    last = now;
    g.rdt = rdt;
    if (!g.paused) {
      update(rdt);
      render();
    }
    requestAnimationFrame(loop);
  };

  const pressJump = () => {
    if (g.paused) return;
    g.p.held = true;
    jump();
  };

  const swipes = new Map();
  canvas.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (g.mode === 'title') return start();
    swipes.set(e.pointerId, e.clientY);
    pressJump();
  });
  canvas.addEventListener('pointermove', e => {
    if (!swipes.has(e.pointerId)) return;
    if (e.clientY - swipes.get(e.pointerId) > 34) {
      swipes.delete(e.pointerId);
      slide();
    }
  });
  const lift = e => {
    if (swipes.delete(e.pointerId)) release();
  };
  addEventListener('pointerup', lift);
  addEventListener('pointercancel', lift);
  canvas.addEventListener('contextmenu', e => e.preventDefault());

  const downButton = $('btn-slide');
  downButton.addEventListener('pointerdown', e => {
    e.preventDefault();
    g.p.downHeld = true;
    slide();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => downButton.addEventListener(n, () => { g.p.downHeld = false; }));

  const UP = ['Space', 'ArrowUp', 'KeyW', 'Enter'], DOWN = ['ArrowDown', 'KeyS'];
  const panelOpen = () => window.Dash && Dash.isOpen();
  addEventListener('keydown', e => {
    const onButton = document.activeElement && document.activeElement.tagName === 'BUTTON';
    if (UP.includes(e.code)) {
      if (onButton && (e.code === 'Space' || e.code === 'Enter')) return;
      e.preventDefault();
      if (e.repeat) return;
      if (panelOpen()) { Dash.resume(); return; }
      if (g.mode === 'title' || g.mode === 'over') start();
      else if (g.paused) pause(false);
      else pressJump();
    } else if (DOWN.includes(e.code)) {
      e.preventDefault();
      if (e.repeat || g.paused) return;
      g.p.downHeld = true;
      slide();
    } else if (e.code === 'KeyP' || e.code === 'Escape') pause(!g.paused);
    else if (e.code === 'KeyM' && !e.repeat) toggleSound();
  });
  addEventListener('keyup', e => {
    if (UP.includes(e.code)) release();
    if (DOWN.includes(e.code)) g.p.downHeld = false;
  });

  const paintSound = () => {
    $('btn-sound').classList.toggle('muted', W.audio.muted);
    $('btn-sound').setAttribute('aria-label', W.audio.muted ? 'Turn sound on' : 'Turn sound off');
  };
  const toggleSound = () => {
    W.audio.toggle();
    paintSound();
  };
  $('btn-sound').addEventListener('click', e => { toggleSound(); e.currentTarget.blur(); });
  $('btn-pause').addEventListener('click', e => { e.currentTarget.blur(); pause(!g.paused); });
  $('btn-start').addEventListener('click', start);
  $('btn-again').addEventListener('click', start);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });
  addEventListener('blur', () => pause(true));
  addEventListener('resize', () => { resize(); render(); });

  resize();
  reset();
  paintSound();
  requestAnimationFrame(loop);

  Dash.init({
    id: 'coffee',
    name: 'Coffee Dash',
    pause: () => setPause(true),
    resume: () => setPause(false),
    playing: () => ['play', 'intro'].includes(g.mode) && !g.paused,
    save: () => best > 0 ? { best: Math.floor(best) } : null,
    load(d) {
      if (!d || typeof d !== 'object') return false;
      const b = Math.max(best, Math.floor(+d.best) || 0);
      if (b > best) {
        best = b;
        try { localStorage.setItem('wanda.best', String(best)); } catch (e) {}
      }
      return true;
    }
  });
})();
