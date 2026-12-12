(function () {
  const K = window.Kids, { el, g, path, circ, oval, rect, stroke, r2, clamp, TAU } = K;
  const $ = (id) => document.getElementById(id);
  const stage = $('stage'), svg = $('game'), heartsEl = $('hearts'), scoreEl = $('score'), muteBtn = $('mute');
  const pickEl = $('pick'), actBtn = $('act'), jumpBtn = $('jump'), playBtn = $('play'), bestEl = $('bestline');
  const AUTO = !!window.AUTOPLAY, INK = '#2a1a16', TW = 1600, IDS = K.ids();
  const FL = IDS.indexOf('flutter'), MI = IDS.indexOf('mighty'), ZI = IDS.indexOf('zippy');
  const T = (n, s) => { if (n._t !== s) { n._t = s; n.setAttribute('transform', s); } };
  const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const DUST = '#f6ead8', SPARK = 'M0 -5Q0.8 -0.8 5 0Q0.8 0.8 0 5Q-0.8 0.8 -5 0Q-0.8 -0.8 0 -5Z', grit = $('grit');
  const flash = (n, kf, ms) => { if (n.animate) n.animate(kf, { duration: ms, easing: 'ease-out' }); };
  const speedAt = (x) => 520 + 185 * (1 - Math.exp(-x / 16500));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  const HEART = 'M0 9C-16 -1 -12 -13 -5.5 -13C-2 -13 0 -10.5 0 -8.5C0 -10.5 2 -13 5.5 -13C12 -13 16 -1 0 9Z';
  const STAR = K.starPath(5, 6, 2.6);
  const ICON = {
    jump: 'M0 -9L9 1H3.5V9H-3.5V1H-9Z',
    slide: 'M0 9L9 -1H3.5V-9H-3.5V-1H-9Z',
    play: 'M-5 -8.5L8.5 0L-5 8.5Z',
    hover: 'M0 1C-3 -6 -9 -7 -10 -3C-10.5 1 -6 3 0 1ZM0 1C3 -6 9 -7 10 -3C10.5 1 6 3 0 1ZM0 1C-3 2 -6 5 -4 7.5C-2 9 0 5 0 1ZM0 1C3 2 6 5 4 7.5C2 9 0 5 0 1Z',
    smash: K.starPath(8, 10.5, 5.2),
    rock: 'M-8.5 3L-6.5 -5L0 -8.5L6.5 -6L9 0L7 6.5L0 8.5L-6.5 6.5Z'
  };
  const icon = (d) => `<svg viewBox="-12 -12 24 24"><path d="${d}"/></svg>`;
  const COIN = `<svg viewBox="-13 -13 26 26"><circle r="10.5" fill="#ffd23f" stroke="${INK}" stroke-width="2.5"/><path d="${STAR}" fill="#fff6c8"/></svg>`;

  const waits = new Map();
  let wk = null, wid = 0, checkpoint = null, lastSeed = null, sdp = null;
  function loadSD() {
    return sdp || (sdp = new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = 'js/worker.js';
      s.onload = () => ok(window.SD);
      s.onerror = no;
      document.head.appendChild(s);
    }));
  }
  function local(m) {
    return loadSD().then((SD) => {
      if (m.t === 'scene') return SD.scene(m.seed);
      return new SD.Gen(m.seed, m.state).more(m.until);
    });
  }
  function fail() {
    if (!wk) return;
    try { wk.terminate(); } catch (e) {}
    wk = null;
    const list = [...waits.values()];
    waits.clear();
    for (const w of list) {
      clearTimeout(w.timer);
      local(w.m).then(w.ok);
    }
  }
  try {
    wk = new Worker('js/worker.js');
    wk.onmessage = (e) => {
      const w = waits.get(e.data.id);
      if (w) { clearTimeout(w.timer); waits.delete(e.data.id); w.ok(e.data.data); }
    };
    wk.onerror = wk.onmessageerror = fail;
  } catch (e) { wk = null; }
  function ask(m) {
    if (m.t === 'reset') { lastSeed = m.seed; checkpoint = null; return; }
    if (m.t === 'more') { m.seed = lastSeed; m.state = checkpoint; }
    if (!wk) return local(m);
    return new Promise((ok) => {
      m.id = ++wid;
      const timer = setTimeout(fail, m.t === 'scene' ? 2500 : 1100);
      waits.set(m.id, { m, ok, timer });
      try { wk.postMessage(m); } catch (e) { fail(); }
    });
  }

  const A = { ac: null, on: store.get('sd-snd') !== '0', step: 0, next: 0 };
  const BASS = [110, 110, 0, 110, 87, 87, 0, 87, 131, 131, 0, 131, 98, 98, 0, 123];
  const LEAD = [659, 0, 784, 659, 587, 0, 523, 0, 587, 659, 0, 523, 440, 0, 0, 0, 659, 0, 784, 880, 784, 0, 659, 0, 587, 523, 587, 659, 440, 0, 0, 0];
  function wake() {
    if (!A.ac) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (C) A.ac = new C();
    }
    if (A.ac && A.ac.state === 'suspended') A.ac.resume();
  }
  function tone(f, d, o) {
    if (!A.ac || !A.on || A.ac.state !== 'running') return;
    o = o || {};
    const t = A.ac.currentTime + (o.at || 0), os = A.ac.createOscillator(), ga = A.ac.createGain();
    os.type = o.type || 'square';
    os.frequency.setValueAtTime(f, t);
    if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + d);
    ga.gain.setValueAtTime(o.v || 0.04, t);
    ga.gain.exponentialRampToValueAtTime(0.0001, t + d);
    os.connect(ga);
    ga.connect(A.ac.destination);
    os.start(t);
    os.stop(t + d + 0.02);
  }
  function music(v) {
    if (!A.on || !A.ac || A.ac.state !== 'running') return;
    const now = A.ac.currentTime, step = turbo > 0 || chase > 0 ? .085 : .098;
    if (A.next < now) A.next = now + 0.03;
    while (A.next < now + 0.2) {
      const i = A.step++;
      if (mode === 'play') {
        const at = A.next - now, j = i%16, bar = Math.floor(i/16), root = [110,87.31,130.81,98,110,87.31,146.83,164.81][bar%8];
        if (!(j%4) || j===14) tone(174,.19,{type:'sine',to:41,v:.24,at});
        if (j%8===4 || (bar%4===3 && j>12)) {tone(260,.12,{type:'triangle',to:110,v:.14,at});tone(3600,.08,{to:460,type:'sawtooth',at,v:.028});}
        if (j%2 || turbo>0) tone(7100,.038,{to:4400,at,v:j%4===2?.018:.009});
        if ([0,2,3,6,8,10,11,14].includes(j)) tone(root*(j===3||j===11?2:1),.22,{at,type:'triangle',v:.16});
        const note = [[0,-1,7,12,-1,7,3,-1,5,7,-1,3,0,-1,7,-1],[12,-1,10,7,5,-1,3,0,-1,3,5,-1,7,-1,10,12],[7,3,0,-1,12,-1,7,3,-1,12,10,7,-1,5,7,-1]][(Math.floor(px/7600)+bar%2)%3][j];
        if(note>=0){const f=root*4*2**(note/12); tone(f,.16,{at,type:cur===MI?'sawtooth':'square',v:.025});tone(f*2,.13,{at:at+step*1.5,type:'triangle',v:.022});}
      }
      A.next += step;
    }
  }
  const sfx = {
    jump: (n) => tone(n > 1 ? 520 : 380, 0.16, { to: n > 1 ? 960 : 720 }),
    coin: () => { tone(1180, 0.06, { v: 0.03 }); tone(1570, 0.12, { v: 0.03, at: 0.06 }); },
    heart: () => [660, 880, 1320].forEach((f, i) => tone(f, 0.14, { type: 'triangle', v: 0.1, at: i * 0.08 })),
    hurt: () => tone(220, 0.35, { type: 'sawtooth', to: 60, v: 0.07 }),
    smash: () => { tone(150, 0.25, { type: 'sawtooth', to: 40, v: 0.09 }); tone(900, 0.08, { to: 200, v: 0.03 }); },
    swing: () => tone(300, 0.12, { type: 'triangle', to: 140, v: 0.07 }),
    pick: () => tone(620, 0.09, { type: 'triangle', to: 930, v: 0.09 }),
    fall: () => tone(500, 0.4, { type: 'triangle', to: 90, v: 0.09 }),
    go: () => [392, 523, 659, 784].forEach((f, i) => tone(f, 0.12, { at: i * 0.07 })),
    over: () => [523, 392, 330, 262].forEach((f, i) => tone(f, 0.22, { type: 'triangle', v: 0.1, at: 0.25 + i * 0.16 })),
    warn: () => [0, 0.16].forEach((at) => tone(1400, 0.09, { v: 0.05, at })),
    rocket: () => tone(700, 0.45, { type: 'sawtooth', to: 180, v: 0.04 }),
    thud: () => tone(110, 0.22, { type: 'sine', to: 40, v: 0.22 }),
    turbo: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.1, { at: i * 0.05 }))
  };

  const defs = el('defs'), bgRoot = document.createElement('div'), back = g(), actors = g(), front = g(), motes = g(), fore = g(null, { opacity: 0.62, class: 'lyr' });
  const lines = g(Array.from({ length: 9 }, () => rect(0, 0, 110, 3, '#fff', { rx: 1.5, opacity: 0.55 })), { display: 'none' });
  const warn = g([path('M0 -30L28 20H-28Z', '#ff5a4f', { stroke: '#fff', 'stroke-width': 5, 'stroke-linejoin': 'round' }), rect(-3.5, -12, 7, 17, '#fff', { rx: 3 }), circ(0, 12, 4, '#fff')], { display: 'none' });
  const glow = document.createElement('div');
  glow.id = 'glow';
  stage.insertBefore(glow, $('grit'));
  bgRoot.id = 'scenery';
  bgRoot.setAttribute('aria-hidden','true');
  const viewport=document.createElement('div');
  viewport.id='viewport';
  svg.before(viewport);
  viewport.append(bgRoot,svg);
  svg.append(defs, back, actors, front, motes, lines, fore, warn);
  const coinSpin = g([circ(0, 0, 11, '#ffd23f', { stroke: '#c9860f', 'stroke-width': 2.5 }), circ(0, 0, 7.6, 'none', { stroke: '#fff3b0', 'stroke-width': 1.2, opacity: 0.75 }), path(STAR, '#fff6c8'), circ(-4.6, -5.4, 1.9, '#fff', { opacity: 0.9 })]);
  const heartBeat = g([path(HEART, '#ff4d6d', { stroke: '#fff', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), circ(-6, -7, 2.2, '#fff', { opacity: 0.8 })]);
  const starSpin = g([circ(0, 0, 25, '#fff6c8', { opacity: 0.35 }), path(K.starPath(5, 19, 9), '#ffd23f', { stroke: '#fff', 'stroke-width': 3, 'stroke-linejoin': 'round' }), circ(-4, -6, 2.6, '#fff')]);
  defs.append(g([coinSpin], { id: 'coin' }), g([heartBeat], { id: 'hrt' }), g([starSpin], { id: 'str' }));
  const moteN = Array.from({ length: 14 }, (_, i) => el('circle', { r: 1.3 + (i % 4) * 0.7 }));
  moteN.forEach((n) => motes.appendChild(n));

  let scene = null, bio = null, old = null, fade = 1, blend = 1, lit = -1, W = 1000, H = 640, TOP = -448, PX = 220;
  let mode = 'title', scroll = 0, px = 0, time = 0, last = 0, cur = FL, score = 0, hearts = 3, invuln = 0;
  let best = +store.get('sd-best') || 0, fall = null, epoch = 0, genEnd = 0, asking = false, nearRock = null, pool = null;
  let shot = null, hintEl = null, actKey = '', pend = null, aiHold = false, items = [], live = [], parts = [], gpuT = 0, bestShown = -1;
  const biomeCache = [];
  let pre = null;
  let turbo = 0, ko = 0, pace = 1, paused = false, shake = 0, freeze = 0, alarm = false, hole = null, dustT = 0, wheelT = 0, combo = 0, comboT = 0, pitT = 0;
  const teach = { barrel: 2, bot: 2, rock: 2, wall: 2, pipe: 2, pit: 2, pool: 2, drop: 2, rocket: 2, spike: 2, bed: 2, tire: 2, drone: 2 };
  const PICK = { coin: 1, heart: 1, star: 1 };
  const SHADE = { barrel: 24, bot: 27, rock: 25, wall: 30 };
  const ink = { stroke: INK, 'stroke-width': 2.5, 'stroke-linejoin': 'round' };
  const NEED = { wall: MI, rock: MI, pipe: ZI, pool: ZI, pit: FL, bed: FL };
  const AN = { spike: MI, bed: MI, tire: MI, drone: MI, bot: MI };
  const STOMP = { barrel: 1, bot: 1, rock: 1, drop: 1, rocket: 1, tire: 1, drone: 1 };
  const HZ = { barrel: [18, 27], bot: [20, 33], rock: [18, 14], wall: [30, 1e4], drop: [20, 38], rocket: [25, 30], tire: [19, 38], drone: [19, 74, 42], spike: [20, 17], bed: [20, 17] };
  const BONUS = { wall: 3, bot: 5, barrel: 1, rock: 1, drop: 2, rocket: 5, pipe: 2, tire: 3, drone: 4, spike: 2, bed: 4 };
  const DEBRIS = { wall: '#d98a48', bot: '#8f6bd6', barrel: '#f2a33a', rock: '#8e949c', drop: '#e0b23c', rocket: '#ff5a4f', pipe: '#3fae8f', tire: '#6d6474', drone: '#e2574c', spike: '#dfe5ea', bed: '#dfe5ea' };
  const P = IDS.map((id) => new K.Player(K.create(id)));
  const ax = [0, 0, 0];
  const echo = [0.32, 0.16].map((o) => el('use', { opacity: o, display: 'none' }));
  echo.forEach((u) => actors.appendChild(u));
  P.forEach((p, i) => {
    p.rig.el.id = 'kid' + i;
    actors.appendChild(p.rig.el);
    p.rig.on = onRig;
  });

  heartsEl.innerHTML = `<svg viewBox="-15 -16 30 28"><path d="${HEART}" fill="#ff4d6d" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/></svg>`.repeat(3);
  const heartEls = [...heartsEl.children];
  scoreEl.innerHTML = COIN + '<span>0</span>';
  const num = scoreEl.querySelector('span');
  jumpBtn.innerHTML = icon(ICON.jump);
  playBtn.innerHTML = '<svg viewBox="0 0 30 32"><path d="M5 4Q5 0 9 2L28 14Q31 16 28 18L9 30Q5 32 5 28Z" fill="currentColor"/></svg>Play';
  jumpBtn.dataset.key = 'SPACE';
  actBtn.dataset.key = 'S';
  $('help').onclick = () => $('guide').showModal();
  $('audio').onclick = toggleSound;
  muteBtn.classList.toggle('off', !A.on); $('audio').classList.toggle('off', !A.on);
  const picks = IDS.map((id, i) => {
    const b = document.createElement('button'), r = K.create(id), d = r.d;
    r.still = true;
    r.set('idle');
    r.snap();
    const c = r.el.cloneNode(true);
    c.querySelector('.shadow').remove();
    b.appendChild(el('svg', { viewBox: `-29 ${r2(-(d.hip + d.torso + 19) - 31)} 62 62` }, [c]));
    b.style.setProperty('--c', K.defs[id].accent);
    b.setAttribute('aria-label', K.defs[id].name);
    b.dataset.key = i + 1;
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      choose(i);
    });
    pickEl.appendChild(b);
    return b;
  });

  const ROCK = 'M-13 4L-11 -7L-3 -12L7 -10L13 -2L11 8L1 11L-9 9Z';
  const MAKE = {
    coin: (o) => el('use', { href: '#coin', x: o.x, y: -o.y }),
    heart: (o) => el('use', { href: '#hrt', x: o.x, y: -o.y }),
    barrel: () => g([
      rect(-17, -40, 34, 40, '#f2a33a', { rx: 6 }), rect(-17, -40, 11, 40, '#000', { rx: 6, opacity: 0.16 }),
      rect(-19, -32, 38, 5, '#5b3a2e', { rx: 2.5 }), rect(-19, -13, 38, 5, '#5b3a2e', { rx: 2.5 }),
      oval(0, -40, 15, 4.5, '#9be564'), path('M-9 -39q2 12 5 0ZM4 -39q2.5 8 5 0Z', '#9be564'),
      path('M2 -27l5 8h-10Z', INK)
    ]),
    bot: (o) => g([
      circ(-10, -8, 8, INK), circ(10, -8, 8, INK), circ(-10, -8, 3, '#b9c0c8'), circ(10, -8, 3, '#b9c0c8'),
      stroke('M0 -44V-55', INK, 2.6), (o.lamp = circ(0, -57, 4, '#ff5a4f')),
      rect(-20, -46, 40, 34, '#8f6bd6', { rx: 10 }), rect(-20, -46, 13, 34, '#000', { rx: 10, opacity: 0.16 }),
      rect(-15, -39, 28, 14, '#1d1039', { rx: 7 }), circ(-8, -32, 3.6, '#ffd23f'), circ(4, -32, 3.6, '#ffd23f'),
      stroke('M-13 -38.5l8 3M10 -38.5l-8 3', '#1d1039', 3), stroke('M-9 -19h3l2 -3l3 6l2 -3h4', '#1d1039', 2)
    ]),
    rock: () => g([
      path('M-20 0L-17 -14L-6 -24L9 -21L20 -9L18 0Z', '#8e949c'), path('M-17 -14L-6 -24L9 -21L2 -11Z', '#b0b6bd'),
      path('M20 -9L18 0L3 0L2 -11L9 -21Z', '#757b84'), stroke('M-9 -6l5 3l-1 3', '#6a7078', 1.4)
    ]),
    wall: () => g([
      ...[0, 1, 2].flatMap((i) => {
        const y = -50 * (i + 1);
        return [
          rect(-21, y, 42, 50, i % 2 ? '#c56f3c' : '#d98a48', { rx: 4 }),
          stroke(`M-15 ${y + 7}L15 ${y + 43}M15 ${y + 7}L-15 ${y + 43}`, '#8a4526', 3.5),
          el('rect', { x: -18, y: y + 3, width: 36, height: 44, rx: 3, fill: 'none', stroke: '#8a4526', 'stroke-width': 3.5 }),
          rect(-21, y, 9, 50, '#000', { rx: 4, opacity: 0.14 })
        ];
      }),
      stroke('M-4 -150l6 14l-9 12l8 13l-5 10', '#4a2214', 2.2)
    ]),
    star: (o) => el('use', { href: '#str', x: o.x, y: -o.y }),
    drop: (o) => {
      o.fy = Math.min(80 - TOP, 420);
      o.c = g([
        rect(-23, -44, 46, 44, '#e0b23c', Object.assign({ rx: 5 }, ink)),
        path('M-21 -30L-9 -42H5L-21 -16ZM-21 -3L18 -42H21V-34L-11 -2H-21ZM3 -2L21 -20V-7L16 -2Z', INK, { opacity: 0.85 }),
        rect(-22, -43, 10, 42, '#000', { rx: 4, opacity: 0.16 }), rect(-17, -41, 34, 4, '#fff', { rx: 2, opacity: 0.45 })
      ], { transform: `translate(0 ${r2(-o.fy)})` });
      return g([oval(0, 3, 27, 5.5, '#000', { opacity: 0.3 }), o.c]);
    },
    rocket: (o) => {
      o.fl = path('M0 -9Q26 -6 46 0Q26 6 0 9Q8 0 0 -9Z', '#ffd23f');
      return g([
        oval(0, 24, 30, 4, '#000', { opacity: 0.22 }),
        g([o.fl, path('M0 -5Q14 -3 24 0Q14 3 0 5Z', '#fff')], { transform: 'translate(24 0)' }),
        path('M22 -13L38 -23L32 -8ZM22 13L38 23L32 8Z', '#b3261e', ink),
        path('M-34 0Q-22 -15 -4 -14H26V14H-4Q-22 15 -34 0Z', '#ff5a4f', ink),
        path('M-28 5Q-18 13 -4 13H25V6Z', '#000', { opacity: 0.2 }),
        rect(8, -13, 7, 26, '#fff6e6'), stroke('M-22 -8Q-12 -11 2 -11', '#fff', 2, { opacity: 0.6 }),
        circ(-12, -1, 6, '#1d1039'), circ(-13.6, -2.6, 2.2, '#ffd23f'),
        stroke('M-21 -9l13 4', INK, 2.8), stroke('M-27 6q5 3 10 0', INK, 2)
      ]);
    },
    spike: (o) => {
      const n = Math.max(3, Math.round(o.w / 17)), s = o.w / n;
      let d = '';
      for (let i = 0; i < n; i++) d += `M${r2(-o.w / 2 + i * s)} -3l${r2(s / 2)} ${-17 - (i % 2) * 7}l${r2(s / 2)} ${17 + (i % 2) * 7}Z`;
      return g([path(d, '#dfe5ea', ink), rect(-o.w / 2 - 5, -6, o.w + 10, 9, '#b3261e', Object.assign({ rx: 4 }, ink)), stroke(`M${r2(-o.w / 2 + 2)} -1.5h${r2(o.w - 4)}`, '#ffd23f', 2.5, { 'stroke-dasharray': '7 7' })]);
    },
    tire: (o) => g([
      oval(0, 3, 22, 5, '#000', { opacity: 0.28 }),
      (o.c = g([
        circ(0, -20, 19, '#3a3140', ink), stroke('M0 -39v7M0 -8v7M-19 -20h7M12 -20h7M-13.5 -33.5l5 5M8.5 -11.5l5 5M13.5 -33.5l-5 5M-8.5 -11.5l-5 5', '#6d6474', 3),
        circ(0, -20, 9.5, '#c9d2da'), circ(0, -20, 4, '#3a3140'), circ(-4, -24, 2, '#fff', { opacity: 0.7 })
      ]))
    ]),
    drone: (o) => g([
      oval(0, 3, 18, 4.5, '#000', { opacity: 0.22 }),
      (o.c = g([
        stroke('M0 -9v-9', INK, 2.6), g([(o.pr = rect(-17, -2, 34, 4, '#dfe6ee', { rx: 2 }))], { transform: 'translate(0 -18)' }),
        path('M-8 11l8 10l8 -10Z', '#ffd23f', ink),
        rect(-19, -10, 38, 22, '#e2574c', Object.assign({ rx: 9 }, ink)), rect(-18, -9, 12, 20, '#000', { rx: 8, opacity: 0.16 }),
        rect(-13, -5, 25, 11, '#1d1039', { rx: 5.5 }), circ(-6, 1, 3.2, '#6fe3ff'), circ(5, 1, 3.2, '#6fe3ff'),
        stroke('M-11 -4.5l8 3M10 -4.5l-8 3', '#1d1039', 2.8)
      ]))
    ]),
    spring: () => g([
      rect(-21, -6, 42, 8, '#5b3a2e', Object.assign({ rx: 3 }, ink)), stroke('M-12 -7l24 -5l-24 -5l24 -5', '#c9d2da', 3.5),
      rect(-23, -31, 46, 10, '#9be564', Object.assign({ rx: 4 }, ink)), rect(-18, -29, 36, 3, '#fff', { rx: 1.5, opacity: 0.55 }),
      path('M0 -52l9 9h-5.5v7h-7v-7H-9Z', '#fff', { opacity: 0.85 })
    ]),
    pipe: (o) => g([
      stroke(`M14 -72V-2600M${o.w - 14} -72V-2600`, INK, 4, { 'stroke-dasharray': '1 9' }),
      rect(0, -70, o.w, 40, '#3fae8f', { rx: 10 }), rect(4, -66, o.w - 8, 9, '#8fe6cc', { rx: 4.5 }),
      rect(4, -41, o.w - 8, 8, '#2b7f6b', { rx: 4 }),
      rect(8, -74, 12, 48, '#2b7f6b', { rx: 3 }), rect(o.w - 20, -74, 12, 48, '#2b7f6b', { rx: 3 })
    ]),
    pit: (o) => g([
      rect(0, 0, o.w, 1500, '#140a12'), rect(0, 0, 9, 1500, '#fff', { opacity: 0.08 }), rect(o.w - 9, 0, 9, 1500, '#000', { opacity: 0.35 }),
      path(`M-22 0l9 -16l9 16ZM${o.w + 4} 0l9 -16l9 16Z`, '#ffd23f', { stroke: INK, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }),
      stroke(`M-13 -10v4M${o.w + 13} -10v4`, INK, 2.2)
    ]),
    pool: (o) => g([
      rect(0, -6, o.w, 62, '#1f8fd0', { rx: 6 }), rect(0, -6, o.w, 13, '#6fd3f2', { rx: 6 }),
      rect(-8, -12, 10, 24, '#6b7480', { rx: 3 }), rect(o.w - 2, -12, 10, 24, '#6b7480', { rx: 3 })
    ])
  };
  MAKE.bed = MAKE.spike;
  const water = (o) => g([
    rect(0, -8, o.w, 28, '#4cc3f0', { rx: 5, opacity: 0.5 }),
    stroke('M4 -8q5 -4 10 0' + 't10 0'.repeat(Math.max(0, Math.floor((o.w - 18) / 10))), '#e6fbff', 2.4, { opacity: 0.9 })
  ]);

  function grads() {
    const stop = (o, c, a) => el('stop', Object.assign({ offset: o, 'stop-color': c }, a == null ? null : { 'stop-opacity': a }));
    scene.biomes.forEach((b, i) => {
      const k = b.sky;
      b.gs = el('linearGradient', { id: 'sk' + i, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: TOP, y2: 0 }, [stop(0, k[0]), stop(0.42, mix(k[0], k[1], 0.55)), stop(0.7, k[1]), stop(0.9, mix(k[1], k[2], 0.8)), stop(1, mix(k[2], '#ffffff', 0.3))]);
      defs.append(
        b.gs,
        ...b.layers.map((L, j) => el('linearGradient', { id: `ly${i}_${j}`, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: -340, y2: 20 }, [stop(0, mix(L.c, b.sun.g, 0.45)), stop(0.62, L.c), stop(1, mix(L.c, b.ground[2], 0.4))])),
        el('linearGradient', { id: 'gd' + i, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: 0, y2: 320 }, [stop(0, b.ground[1]), stop(1, b.ground[2])]),
        el('radialGradient', { id: 'gl' + i }, [stop(0.3, b.sun.g, 0.6), stop(1, b.sun.g, 0)]),
        el('linearGradient', { id: 'hz' + i, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: -380, y2: 0 }, [stop(0, b.sky[2], 0), stop(1, b.sky[2], 0.3)])
      );
    });
  }

  function buildBiome(i) {
    const b = scene.biomes[i], s = b.sun;
    const twin = (make) => {
      const a = make(), c = make();
      T(c, `translate(${TW} 0)`);
      return [a, c];
    };
    const layers = b.layers.map((L, j) => ({
      f: L.f,
      n: ((a) => (j ? g([rect(0, -380, TW * 2, 440, `url(#hz${i})`), a]) : a))(g([
        j ? g(twin(() => path(L.d, mix(L.c, s.c, 0.62))), { transform: `translate(0 ${r2(-1 - j * 0.8)})`, opacity: 0.9 }) : null,
        ...twin(() => g([path(L.d, j ? `url(#ly${i}_${j})` : L.c), L.d2 ? path(L.d2, L.c2) : null]))
      ], L.o ? { opacity: L.o } : null))
    }));
    const spots = s.moon ? [[-0.3, -0.25, 0.22], [0.28, 0.3, 0.16], [0.36, -0.42, 0.1]].map((m) => circ(s.r * m[0], s.r * m[1], s.r * m[2], s.g, { opacity: 0.3 })) : [];
    const rays = g(Array.from({ length: 7 }, (_, k) => path('M0 0L1100 -70L1100 70Z', s.g, { opacity: 0.09, transform: `rotate(${k * 51 + 14})` })));
    const shine = oval(0, 5, 340, 20, s.c, { opacity: 0.2 });
    const sun = g([rays, circ(0, 0, s.r * 2.6, `url(#gl${i})`), circ(0, 0, s.r * 1.75, s.c, { opacity: 0.1 }), circ(0, 0, s.r * 1.32, s.c, { opacity: 0.2 }), circ(0, 0, s.r, s.c), circ(-s.r * 0.2, -s.r * 0.2, s.r * 0.62, '#fff', { opacity: 0.3 }), ...spots]);
    const bloom = oval(0, -20, 640, 210, `url(#gl${i})`, { opacity: 0.6 });
    const floor = rect(0, 0, TW * 2, Math.max(340, Math.ceil(H + TOP + 60)), `url(#gd${i})`);
    const ground = g([
      floor,
      ...twin(() => path(scene.ground.det, b.ground[2], { opacity: 0.4 })),
      ...twin(() => g([path(scene.ground.tuft, b.ground[0], { transform: 'translate(0 11) scale(1 -1)' })])),
      rect(0, 0, TW * 2, 9, b.ground[0]), rect(0, 0, TW * 2, 3, '#fff', { opacity: 0.35 }), rect(0, 9, TW * 2, 8, '#000', { opacity: 0.2 })
    ]);
    const node = document.createElement('div'), sheets = [];
    const sheet = (...children) => {
      const n = el('svg',{preserveAspectRatio:'none'},children);
      sheets.push(n);
      node.appendChild(n);
      return n;
    };
    const sky=rect(0,TOP,W,Math.max(2,1-TOP),`url(#sk${i})`);
    sheet(sky);
    const beams=sheet(rays);
    sheet(sun);
    layers.forEach((l,j)=>{
      l.sheet = sheet(l.n);
      if(j===1) sheet(bloom);
    });
    const road = sheet(ground);
    sheet(shine);
    const halo = document.createElement('div');
    halo.style.setProperty('--sc',s.g);
    halo.style.setProperty('--sx',100*s.x+'%');
    return { i, node, layers, road, sheets, halo, sky, floor, sun, rays:beams, shine, bloom, s, amb: b.amb };
  }

  function place(B) {
    const view = `0 ${r2(TOP)} ${r2(W)} ${r2(H)}`;
    if(B.view===view) return;
    B.view=view;
    B.sky.setAttribute('width',W+1);
    B.sky.setAttribute('y',TOP-1);
    B.sky.setAttribute('height',Math.max(2,2-TOP));
    for(const n of B.sheets) n.setAttribute('viewBox',view);
    B.halo.style.setProperty('--sy',100*(Math.max(B.s.y,TOP+B.s.r*1.7)-TOP)/H+'%');
    B.floor.setAttribute('height', Math.max(340, Math.ceil(H + TOP + 60)));
    const x = r2(B.s.x * W);
    B.rays.style.transformOrigin='0 0';
    B.rays.style.left=100*B.s.x+'%';
    B.rays.style.top=B.halo.style.getPropertyValue('--sy');
    B.rays.setAttribute('viewBox',`0 0 ${r2(W)} ${r2(H)}`);
    T(B.sun, `translate(${x} ${r2(Math.max(B.s.y, TOP + B.s.r * 1.7))})`);
    T(B.shine, `translate(${x} 0)`);
    T(B.bloom, `translate(${x} 0)`);
  }

  function light() {
    if (!bio) return;
    const a = old || bio, t = old ? blend : 1;
    const rim = mix(mix(a.s.c, bio.s.c, t), '#ffffff', 0.35);
    actors.style.setProperty('--rim',rim);
    back.style.setProperty('--rim',rim);
    motes.setAttribute('fill', mix(a.amb, bio.amb, t));
  }

  function setBiome(i) {
    if (bio && bio.i === i) return;
    if (old) {
      old.node.remove(); old.halo.remove();
      bio.node.style.opacity = bio.halo.style.opacity = 1;
    }
    old = bio;
    bio = biomeCache[i] || (biomeCache[i] = buildBiome(i));
    if (pre && pre !== bio) {pre.node.remove();pre.halo.remove();}
    pre = null;
    if (old) old.node.removeAttribute('class');
    if (old && i===2) announce('Ember Caldera!');
    fade = blend = old ? 0 : 1;
    lit = -1;
    bio.node.style.opacity = bio.halo.style.opacity = fade;
    if(!bio.halo.parentNode) glow.appendChild(bio.halo);
    if (old) bio.node.setAttribute('class', 'warm');
    if (bio.node.parentNode !== bgRoot || bio.node.nextSibling) bgRoot.appendChild(bio.node);
    place(bio);
    light();
  }

  let pendingBiome = -1;
  function warm(i) {
    if (old || fade < 1 || !bio || bio.i === i || (pre && pre.i === i)) return;
    if (pre) {pre.node.remove();pre.halo.remove();}
    pre = biomeCache[i] || (biomeCache[i] = buildBiome(i));
    pre.node.style.opacity = pre.halo.style.opacity = '.004';
    glow.appendChild(pre.halo);
    pre.node.setAttribute('class', 'warm');
    bgRoot.appendChild(pre.node);
    place(pre);
    drawBg(pre);
  }

  function drawBg(B) {
    const offset = f => `translate3d(${-100*((scroll*f)%TW)/W}%,0,0)`;
    for(const l of B.layers) l.sheet.style.transform = offset(l.f);
    B.road.style.transform = offset(1);
  }

  function layout() {
    const a = Math.max(0.2, innerWidth / Math.max(1, innerHeight));
    W = mode === 'title' ? clamp(640 * a, 480, 1320) : clamp(480 * a, 650, 1200);
    H = W / a;
    TOP = mode === 'title' ? -H * .73 : -(H - clamp(H * 0.26, 110, 400));
    PX = Math.max(110, W * 0.2);
    T(warn, `translate(${r2(W - 48)} -46)`);
    svg.setAttribute('viewBox', `0 ${r2(TOP)} ${r2(W)} ${r2(H)}`);
    svg.classList.remove('gpu');
    clearTimeout(gpuT);
    gpuT = setTimeout(() => svg.classList.add('gpu'), 150);
    if (!scene) return;
    for (const b of scene.biomes) b.gs.setAttribute('y1', r2(TOP));
    for (const B of [bio, old, pre]) if (B) place(B);
    light();
  }

  function hud() {
    saveBest();
    num.textContent = score;
    heartEls.forEach((h, i) => h.classList.toggle('off', i >= hearts));
    if (best !== bestShown) {
      bestShown = best;
      bestEl.textContent = best;
    }
  }

  function setAct() {
    const pl = P[cur], name = cur === MI ? (pl.carry || nearRock ? 'rock' : 'smash') : cur === FL ? 'hover' : 'slide';
    if (cur + name === actKey) return;
    actKey = cur + name;
    actBtn.innerHTML = icon(ICON[name]);
    actBtn.style.setProperty('--c', K.defs[IDS[cur]].accent);
  }

  function setHint(n) {
    if (n === hintEl) return;
    if (hintEl) hintEl.classList.remove('hint');
    hintEl = n;
    if (n) n.classList.add('hint');
  }

  const recycled = [[], [], []];
  function burst(x, y, col, n, sp, dv) {
    const soft = col === DUST;
    for (let i = 0; i < n && parts.length < 90; i++) {
      const a = Math.random() * TAU, s = sp * (0.4 + Math.random() * 0.8);
      const bin = soft ? 0 : i % 3 === 1 ? 1 : 2;
      const nd = recycled[bin].pop() || (soft ? circ(0, 0, 4.5, col) : bin === 1 ? path(SPARK, '#fff') : rect(-3, -3, 6, 6, col, { rx: 1.5 }));
      if (bin === 2) nd.setAttribute('fill', col);
      front.appendChild(nd);
      parts.push({ n: nd, x, y, soft, bin, k: 0.7 + Math.random() * 0.8, vx: Math.cos(a) * s + (dv == null ? 220 : dv), vy: soft ? -Math.abs(Math.sin(a)) * s * 0.5 - 12 : -Math.abs(Math.sin(a)) * s - 80, t: 0, life: 0.45 + Math.random() * 0.35, r: Math.random() * 360 });
    }
  }

  function ring(x, y, col, R, vx, flat) {
    const nd = el('circle', { r: 1, fill: 'none', stroke: col });
    front.appendChild(nd);
    parts.push({ n: nd, x, y, vx: vx || 0, t: 0, life: flat ? 0.42 : 0.34, ring: R, flat });
  }

  function pop(x, y, s, col) {
    const nd = el('text', { class: 'pop', fill: col });
    nd.textContent = s;
    front.appendChild(nd);
    parts.push({ n: nd, x, y, vx: speedAt(px) * 0.85 * pace, vy: -170, t: 0, life: 0.85, txt: 1 });
  }

  function drawParts(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.t += dt;
      if (p.t >= p.life) {
        p.n.remove();
        if (p.bin != null && recycled[p.bin].length < 48) recycled[p.bin].push(p.n);
        parts[i] = parts[parts.length - 1];
        parts.pop();
        continue;
      }
      const u = p.t / p.life;
      p.x += p.vx * dt;
      if (p.ring) {
        p.n.setAttribute('r', r2(p.ring * (1 - (1 - u) * (1 - u))));
        p.n.setAttribute('stroke-width', r2(8 * (1 - u)));
        T(p.n, `translate(${r2(p.x)} ${r2(p.y)})` + (p.flat ? ' scale(1 0.28)' : ''));
        continue;
      }
      p.vy += (p.txt ? 160 : p.soft ? -40 : 900) * dt;
      p.y += p.vy * dt;
      const s = p.txt ? (p.t < 0.12 ? 0.5 + 6.6 * p.t : Math.max(1, 1.3 - (p.t - 0.12) * 3)) : p.soft ? p.k * (0.5 + 1.7 * u) : p.k * (1 - 0.7 * u);
      T(p.n, `translate(${r2(p.x)} ${r2(p.y)}) scale(${r2(s)})` + (p.txt || p.soft ? '' : ` rotate(${r2(p.r + p.t * 500)})`));
      p.n.setAttribute('opacity', r2(p.soft ? 0.6 * (1 - u) : p.txt ? Math.min(1, 3 * (1 - u)) : 1 - u * u));
    }
  }

  function chomper(color) {
    const edge = {stroke:'#301732','stroke-width':3,'stroke-linejoin':'round'};
    const eyes = [-10,9].map((x,i)=>g([circ(x,-31,10,'#fff9dc',edge),circ(x+3,-30,4,'#321632'),circ(x+4,-32,1.6,'white')]));
    const jaw = g([rect(-21,-12,43,11,color,{rx:5,...edge}),path('M-17 -12l4 -6 4 6 6 -6 4 6 6 -6 4 6 5 -6 3 6','#fff')]);
    const body = g([path('M-22 -20L-30 -30L-19 -28L-21 -40L-10 -29L0 -46L5 -27L18 -40L16 -29L28 -26L21 -15Z','#ff9841',edge),rect(-23,-32,46,29,color,{rx:9,...edge}),rect(-19,-22,39,18,'#351735',{rx:5}),path('M-16 -22l5 7 4 -7 6 6 4 -6 5 8 5 -8','#fff8eb'),oval(5,-9,9,4,'#fa5283'),jaw,...eyes]);
    return {body,jaw};
  }
  const hunters=[chomper('#ff554f'),chomper('#9946e8'),chomper('#21cbb7')];
  const names=['Scrapzilla','Nightwing','Turbo Rex'];
  const fins=g([path('M-10 -21Q-30 -64 -58 -56Q-44 -47 -51 -26Q-33 -35 -30 -11Z','#b240eb',outlineSafe()),path('M-19 -25L-50 -49L-36 -34L-44 -31Z','#ff90dc')]);
  function outlineSafe(){return {stroke:'#301732','stroke-width':3,'stroke-linejoin':'round'}}
  hunters[1].body.prepend(fins);
  const cog=g([path(K.starPath(13,34,28),'#ffd144',outlineSafe()),circ(0,0,25,'#28506c',outlineSafe()),circ(0,0,21,'#57fff6')]);
  hunters[2].body.prepend(cog);
  hunters.forEach(h=>{actors.insertBefore(h.body,actors.firstChild);K.vis(h.body,false);});
  const meter=document.createElement('div');
  meter.id='pursuit';meter.hidden=true;
  meter.innerHTML='<span></span><b></b><div><i></i></div>';
  stage.appendChild(meter);
  const [label,clock,track]=meter.children;
  let chase=0,rush=0,nextEvent=3100,clean=true,pulse=0,trail=0,message=0,hunter=0,round=0,lead=0,bonus=0,exit=0,caught=false;
  function gain(n){if(chase>0 && lead>0)lead=Math.min(100,lead+n);}
  function pursue(dt,pl){
    if(px>nextEvent && turbo<=0 && ko<=0 && !fall && !chase && !exit && rush<=0){
      const turn=round++%4;
      if(turn===3){rush=5;announce('Gold rush!');sfx.go();}
      else{
        hunter=turn;chase=7;lead=81;clean=true;caught=false;bonus=.38;
        label.textContent=names[hunter];meter.hidden=false;
        announce('Grab coins to escape!');sfx.warn();
      }
      nextEvent=px+7550+Math.random()*550;
    }
    if(!chase && !exit)return;
    const boss=hunters[hunter],age=7-chase;
    if(chase){
      const dive=hunter===1 && age%2.1>1.55;
      const rate=hunter===0?16:hunter===1?(dive?36:12):10+age*2.5;
      lead=Math.max(0,lead-rate*dt*(turbo>0?.48:1));
      chase=Math.max(0,chase-dt);
      if((bonus-=dt)<=0 && chase>1){
        const high=hunter===1 || (hunter===2 && age<3);
        const at=px+Math.min(W-PX-30,610);
        for(let j=0;j<3;j++)spawn({k:'coin',x:at+j*42,y:high?90:23});
        bonus=1.68;
      }
      track.firstChild.style.transform=`scaleX(${lead/100})`;
      track.firstChild.style.background=lead<30?'#ff4266':dive?'#ffb724':'#68ffbf';
      clock.textContent=Math.ceil(chase)+'s';
      if(!lead || !chase){
        caught=!lead;chase=0;exit=.55;meter.hidden=true;
        if(caught){
          saveBest();score=combo=comboT=0;invuln=2.4;K.op(pl.rig.el,1);pl.rig.set('hit');knock();shake=13;
          announce('Caught! Streak lost');
        }else{
          const reward=clean?60:25;score+=reward;hud();sfx.turbo();announce('Escaped! +'+reward);
        }
      }
    }
    const scale=Math.min(2.65,PX/64),bob=Math.abs(Math.sin(time*8));
    const retreat=exit?1-exit/.55:Math.max(0,1-age*2);
    const gap=lead*.0044*PX+19+retreat*PX-(caught?26:0);
    const y=hunter===1?-24-26*Math.cos(age*3):hunter===2?-14:-9-16*bob;
    K.vis(boss.body,true);
    T(boss.body,`translate(${r2(PX-gap-22*scale)} ${r2(y)}) scale(${scale})`);
    T(boss.jaw,`translate(0 ${8*bob})`);
    if(hunter===1)T(fins,`rotate(${30*Math.sin(time*14)} -10 -20)`);
    if(hunter===2)T(cog,`translate(-4 -22) rotate(${time*420})`);
    if(exit){exit=Math.max(0,exit-dt);if(!exit)K.vis(boss.body,false);}
  }
  const banner = $('event'), starNames=['Fairy vortex!','Quake queen!','Lightning rush!'];
  function announce(text){banner.textContent=text;message=1.25;flash(banner,[{scale:'.5'},{scale:'1.12'},{scale:'1'}],260);}
  const wings = g([path('M0 0Q-65 -92 -89 -61Q-102 -30 -45 -19Q-94 -20 -78 9Q-63 34 0 0Z','#ff83c6',{stroke:'#fff5e3','stroke-width':4}),path('M-12 -4L-79 -54L-54 -23L-71 1Z','#ffe2f6')]);
  const sunburst=g([path(K.starPath(12,79,51),'#ffb318',{stroke:'#fff9a0','stroke-width':4}),circ(0,0,46,'#ff6b25')],{opacity:.75});
  const comet=g([path('M39 0Q44 -62 -41 -48L-156 -39L-113 -24L-209 -13L-110 5L-165 28L-31 39Q26 46 39 0','#35cffe',{stroke:'#d9ffff','stroke-width':4}),path('M33 0L-106 -32L-71 -10L-143 -8L-35 30Z','#fff')],{opacity:.86});
  const powers=[wings,sunburst,comet];
  powers.forEach(n=>{actors.insertBefore(n,echo[0]);K.vis(n,false);});
  function spectacle(dt,pl){
    powers.forEach((n,i)=>K.vis(n,turbo>0 && i===cur));
    if(turbo>0) T(powers[cur],`translate(${PX-8} ${-pl.alt-40}) `+[`rotate(${16*Math.sin(time*23)})`,`rotate(${time*165})`,`scale(${1+.13*Math.sin(time*38)} 1)`][cur]);
    if(message>0 && (message-=dt)<=0) banner.textContent='';
    pursue(dt,pl);
    if(rush>0){rush-=dt;if((pulse-=dt)<=0){pulse=.28;const x=px+Math.min(W-PX,580);for(let i=0;i<3;i++)spawn({k:'coin',x:x+i*41,y:58+47*Math.sin(time*5+i*.36)});}}
    if(turbo>0 && cur===MI && (pulse-=dt)<=0){pulse=.58;quake(-30,405);shake=5;freeze=.018;}
    if((trail-=dt)>0)return;
    trail=.052;
    const y=-pl.alt-38;
    if(cur===FL && (!pl.grounded || turbo>0)){
      const a=time*16;for(const d of [-1,1])burst(px-22+Math.sin(a)*d*22,y+Math.cos(a)*d*28,d>0?'#ff80cd':'#fffab2',1,44,0);
      if(turbo>0)ring(px,y,'#ff97da',102,speedAt(px));
    }else if(cur===ZI && (turbo>0||pl.tackle||pl.rig.state==='slide')){
      const n=path('M0 0l-42 -7 10 8 -77 -5 56 14 -4 -7Z',Math.random()<.5?'#60efff':'white');
      front.appendChild(n);parts.push({n,x:px,y:y+Math.random()*38,vx:0,vy:0,t:0,life:.15,txt:1});
    }else if(cur===MI && (pl.pound||pl.rig.state==='smash'||turbo>0))burst(px+5,y,'#ffad19',3,130,0);
  }

  function winterBot(o) {
    const owl = o.frost === 'owl', edge = {stroke:'#271636','stroke-width':2.8,'stroke-linejoin':'round'};
    const limbs = [-1,1].map(side => {
      const wing = owl ? [
        path('M0 0Q10 -12 25 -10Q24 -3 18 -1L22 1Q19 7 13 6Q10 13 0 8Z','#8e74ea',edge),
        path('M4 1Q13 -6 21 -7L13 -1L16 0L7 4Z','#baf6ff')
      ] : [
        stroke('M-2 4L8 1L10 -6','#271636',6),
        path('M3 -4Q-1 -13 8 -17L9 -10L16 -15Q23 -4 12 0Q6 2 3 -4Z','#ff525e',edge),
        path('M5 -6L5 -11L8 -5Z','#ffe2a6')
      ];
      return g([g(wing,{transform:`scale(${side} 1)`})]);
    });
    o.limbs = limbs;
    const eyes = [-9,9].map(x => g([
      circ(x,-19,8.5,'#fff9e9',edge),circ(x-2,-18,4.6,'#2a133d'),circ(x-3,-20,1.7,'white'),
      stroke(`M${x*1.7} -28L${x*.35} -23`,'#291535',3.5)
    ]));
    const shell = owl ? [
      path('M-19 -35L-7 -30Q0 -33 7 -30L19 -35L16 -23C29 4 -27 6 -16 -23Z','#8962df',edge),
      oval(0,-12,13,9,'#e1faff'),path('M-6 -8l3 2 3 -2 3 2 3 -2 -3 4 -3 -2 -3 2Z','#66cbee'),
      path('M0 -38L5 -32L0 -26L-5 -32Z','#58faff',edge),...eyes,
      path('M-5 -15L0 -18L5 -15L0 -9Z','#ffba30',edge)
    ] : [
      stroke('M-17 -9L-22 -3H-9M8 -9L5 -3H19','#271636',6),
      stroke('M-22 -3H-9M5 -3H19','#baffff',2.5),
      path('M-21 -12L-16 -25L-11 -33L-5 -28L3 -39L9 -28L16 -33L22 -13L14 -5H-15Z','#22d8e8',edge),
      path('M-7 -24L3 -35L1 -25L12 -22Z','#edffff'),
      ...eyes,rect(-8,-11,16,5,'#2a133d',{rx:2}),path('M-6 -11l3 4 2 -4h2l3 4 2 -4Z','#fff')
    ];
    o.c = g([...limbs,...shell]);
    return g([o.c]);
  }

  const outline={stroke:'#301732','stroke-width':2.8,'stroke-linejoin':'round'};
  function wild(o){
    const bat=o.beast==='flare', wheel=o.beast==='roller';
    const ink='#301732',cream='#fff4cf';
    o.fin=g([]);
    if(bat){
      for(const side of [-1,1])o.fin.appendChild(path('M0 -18Q16 -43 39 -36Q29 -28 34 -17Q22 -22 21 -10Q14 -15 9 -5Z','#ef5bba',{...outline,transform:`scale(${side} 1)`}));
    }else if(wheel){
      o.fin.append(path(K.starPath(10,25,18),'#ffba2e',outline),circ(0,0,17,'#23cac5',outline),circ(0,0,13,'#197889'));
    }else{
      o.fin.append(path('M-17 -10V-1H-8L-5 -10M6 -10L10 -1H19L16 -11',ink));
    }
    o.c=g([o.fin,wheel?null:path(bat?'M-15 -20L-19 -40L-5 -30H6L18 -40L14 -17Q19 0 0 0Q-19 0 -15 -20Z':'M-22 -10Q-26 -33 -7 -32L3 -41L6 -32L19 -35L16 -27Q31 -6 11 -5H-14Z',bat?'#8046bc':'#fa5337',outline),
      ...[-8,5].map(x=>g([oval(x,-19,7,8,cream,outline),circ(x-2,-18,3.8,ink),circ(x-3,-20,1.3,'white')])),
      path('M-17 -30L0 -25L13 -31L9 -26L0 -22L-13 -26Z',ink),
      bat?path('M-8 -11H8L4 -3L0 -8L-4 -3Z',cream):wheel?path('M-9 -9L-3 -12L1 -8L6 -12L9 -8Z',cream):g([rect(-27,-16,19,12,'#ff9877',{...outline,rx:5}),circ(-22,-10,2,ink),circ(-15,-10,2,ink),path('M-8 -7Q2 -8 2 -18Q9 -5 -5 -4Z',cream,outline)])]);
    return g([o.c]);
  }

  function spawn(o) {
    o.n = o.beast ? wild(o) : o.frost ? winterBot(o) : o.goof ? g([(o.face = chomper(o.goof===2?'#90df4f':'#b18aff')).body]) : MAKE[o.k](o);
    if (HZ[o.k]) {
      (o.c || o.n).setAttribute('class', 'ob');
      if (!o.c) o.n = g([o.n]);
    }
    if (!PICK[o.k]) T(o.n, `translate(${o.x} 0)`);
    if (o.k === 'bot') {
      o.vx = 80;
      if (o.frost) o.phase = 0;
    }
    if (o.k === 'drone') o.vx = 140;
    if (o.k === 'tire') {
      o.vx = 110;
      o.t = (o.x % 90) / 30;
    }
    if (o.w && HZ[o.k]) o.hw = o.w / 2 - 5;
    if (SHADE[o.k]) o.n.insertBefore(oval(0, 3, SHADE[o.k], 5.5, '#000', { opacity: 0.28 }), o.n.firstChild);
    if (o.k === 'pit' || o.k === 'pool') back.insertBefore(o.n, back.firstChild);
    else back.appendChild(o.n);
    if (o.k === 'pool') {
      o.f = water(o);
      T(o.f, `translate(${o.x} 0)`);
      front.appendChild(o.f);
    }
    live.push(o);
  }

  function feed() {
    if (!asking && genEnd < px + 2600) {
      asking = true;
      const ep = epoch;
      ask({ t: 'more', until: px + 5200 }).then((d) => {
        if (ep !== epoch) return;
        asking = false;
        checkpoint = d.state;
        genEnd = d.end;
        for (const it of d.items) items.push(it);
      });
    }
    const lim = px - PX + W + 160, cut = px - PX - 220;
    while (items.length && items[0].x < (items[0].k === 'rocket' ? Math.max(lim, px + 1140) : lim)) spawn(items.shift());
    for (let i = live.length - 1; i >= 0; i--) {
      const o = live[i];
      if (o.x + (o.w || 0) < cut) {
        o.n.remove();
        if (o.f) o.f.remove();
        if (teach[o.k] > 0 && !o.hurt) teach[o.k]--;
        live.splice(i, 1);
      }
    }
  }

  function nextHazard() {
    let b = null;
    for (const o of live) if (teach[o.k] != null && !o.gone && !o.done && o.x + (o.w || 0) + 26 > px && (!b || o.x < b.x)) b = o;
    return b;
  }

  function nextBreak(from) {
    let b = null;
    for (const o of live) if (BONUS[o.k] && o.k !== 'rock' && !o.gone && o.x > from && (!b || o.x < b.x)) b = o;
    return b;
  }

  function take(o) {
    if (o.k === 'coin') {
      gain(4);
      score += turbo>0 && cur===ZI ? 2 : 1;
      sfx.coin();
      burst(o.x, -o.y, '#ffe98a', 3, 90);
      ring(o.x, -o.y, '#fff6c8', 24);
    } else if (o.k === 'star') {
      turbo = 4; pulse=0;announce(starNames[cur]);
      shake = 7;
      sfx.turbo();
      burst(o.x, -o.y, '#ffd23f', 12, 260);
      ring(o.x, -o.y, '#fff', 150);
      ring(o.x, -o.y, '#ffd23f', 90);
      flash(glow, [{ opacity: 1 }, { opacity: 0.55 }], 700);
      pop(o.x, -o.y - 34, K.defs[IDS[cur]].name+'!', '#ffd23f');
    } else {
      hearts = Math.min(3, hearts + 1);
      sfx.heart();
      burst(o.x, -o.y, '#ff7d95', 8, 150);
      ring(o.x, -o.y, '#ff9db0', 54);
    }
    hud();
  }

  function smash(o) {
    o.gone = true;
    o.n.remove();
    combo = comboT > 0 ? combo + 1 : 1;
    comboT = 1.8;
    const pts = BONUS[o.k] + Math.min(combo - 1, 5);
    gain(hunter===2?18:11);
    score += pts;
    const n = o.k === 'wall' ? 3 : 1;
    for (let i = 0; i < n; i++) burst(o.x, -22 - i * 50 - (o.k === 'drone' ? 36 : o.lo || 0), o.frost === 'crab' ? '#67faff' : DEBRIS[o.k], 7, 260);
    burst(o.x, -40, '#fff6c8', 4, 200);
    ring(o.x, -40, '#fff', 80);
    ring(o.x, -40, DEBRIS[o.k], 50);
    pop(o.x, -78 - (combo % 3) * 18, combo > 1 ? 'x' + combo + ' +' + pts : '+' + pts, combo > 1 ? '#ffd23f' : '#fff');
    shake = Math.max(shake, 6);
    freeze = 0.05;
    sfx.smash();
    tone(420 + 80 * Math.min(combo, 8), 0.1, { type: 'triangle', v: 0.06, at: 0.04 });
    hud();
  }

  function hurt(o) {
    o.done = true;
    if (o.k === 'rocket') {
      o.gone = true;
      o.n.remove();
      burst(o.x, -24, '#ff8a3a', 9, 260);
    } else if (HZ[o.k] || o.k === 'pipe') o.n.setAttribute('opacity', 0.5);
    if (invuln > 0 || turbo > 0) return;
    o.hurt = 1; clean=false;
    if(chase)lead=Math.max(0,lead-40);
    combo = 0;
    teach[o.k] = 2;
    saveBest();
    score = comboT = 0;
    hearts--;
    invuln = 1.4;
    sfx.hurt();
    hud();
    const pl = P[cur];
    pl.rig.set('hit');
    burst(px, -55 - pl.alt, '#fff', 8, 200);
    ring(px, -45 - pl.alt, '#ff5a4f', 84, speedAt(px) * pace);
    flash(grit, [{ backgroundColor: 'rgba(255,40,60,0.55)' }, { backgroundColor: 'rgba(255,40,60,0)' }], 420);
    shake = 10;
    freeze = 0.08;
    if (hearts <= 0) { hearts = 3; invuln = 2.2; hud(); pop(px,-125,'RECHARGED!', '#ff9dbc'); }
  }

  function quake(lo, hi, big) {
    for (const o of live) if ((HZ[o.k] || o.k === 'pipe') && !o.gone && o.x + (o.w || 0) - px > lo && o.x - (o.hw || 0) - px < hi) smash(o);
    for (let i = 0; i < 4; i++) burst(px + 40 + i * 62, -4, i % 2 ? '#ffd23f' : DUST, 3, 260, 0);
    ring(px + 26, -3, '#fff', big ? 320 : 220, 0, 1);
    ring(px + 26, -3, '#ffd23f', big ? 200 : 140, 0, 1);
    if (big) {
      ring(px, -30, '#fff', 150);
      pop(px + 30, -104, 'BOOM!', '#ffd23f');
    }
    shake = big ? 18 : 12;
    freeze = 0.07;
    sfx.thud();
    flash(grit, [{ backgroundColor: 'rgba(255,230,150,0.4)' }, { backgroundColor: 'rgba(255,230,150,0)' }], 260);
  }

  function onRig(name, rig) {
    if (mode !== 'play' || rig !== P[cur].rig) return;
    if (name === 'impact') quake(-40, 300);
    else if (name === 'quake') quake(-230, 320, 1);
    else if (name === 'hop') sfx.jump(1);
    else if (name === 'twirl') {
      const y = -40 - P[cur].alt, sv = speedAt(px) * pace;
      for (const o of live) if (STOMP[o.k] && !o.gone && Math.abs(o.x - px) < 125) smash(o);
      ring(px, y, '#ffd0e6', 125, sv);
      ring(px, y, '#fff', 70, sv);
      burst(px, y, '#ffe08a', 8, 240);
    } else if (name === 'release') {
      if (shot) shot.n.remove();
      shot = { x: px + 22, t: 0, n: path(ROCK, '#8e949c', { stroke: '#6a7078', 'stroke-width': 1.5 }) };
      front.appendChild(shot.n);
    }
  }

  function collide(pl, r) {
    const low = r.state === 'slide' || r.state === 'swim', cy = pl.alt + (low ? 12 : 38);
    const bash = cur === MI && (r.state === 'smash' || pl.pound), tk = cur === ZI && pl.tackle, fly = cur === FL && !pl.grounded;
    let pit = null;
    pool = null;
    nearRock = null;
    for (let i = live.length - 1; i >= 0; i--) {
      const o = live[i], dx = o.x - px;
      if (PICK[o.k]) {
        if(o.k==='coin' && cur===FL && turbo>0 && dx<430 && dx>0){
          o.x-=dx*.18;o.y+=(cy-o.y)*.2;T(o.n,`translate(${o.x-Number(o.n.getAttribute('x'))} ${-o.y-Number(o.n.getAttribute('y'))})`);
        }
        if (Math.abs(dx) < (turbo > 0 ? 90 : fly ? 66 : 36) && Math.abs(o.y - cy) < (turbo > 0 ? 130 : fly ? 84 : 42)) {
          take(o);
          o.n.remove();
          live.splice(i, 1);
        }
        continue;
      }
      if (o.gone) continue;
      if (o.k === 'spring') {
        if (!o.done && Math.abs(dx) < 28 && pl.alt < 24) {
          o.done = 1;
          pl.pound = false;
          pl.buf = 0;
          pl.alt = Math.max(pl.alt, 1);
          pl.vy = 640;
          pl.jumps = 1;
          if (!pl.carry) r.set('jump');
          sfx.jump(2);
          sfx.pick();
          burst(o.x, -24, '#9be564', 8, 230);
          ring(o.x, -24, '#fff', 74);
          pop(o.x, -84, 'BOING!', '#9be564');
        }
        continue;
      }
      if (o.k === 'pit') {
        if (dx < -16 && dx + o.w > 22) pit = o;
        continue;
      }
      if (o.k === 'pool') {
        if (dx < -12 && dx + o.w > 16) pool = o;
        continue;
      }
      if (o.k === 'rock' && dx > -14 && dx < 130) nearRock = o;
      if (o.done) continue;
      if (o.k === 'pipe') {
        if (dx < 6 && dx + o.w > -6 && pl.alt < 62 && (!low || pl.alt > 6)) turbo > 0 || bash ? smash(o) : hurt(o);
      } else {
        const z = HZ[o.k], hw = o.hw || z[0], top = o.hi != null ? o.hi : z[1], lo = o.lo != null ? o.lo : z[2] || 0;
        if ((bash || turbo > 0 || (tk && STOMP[o.k] && o.k !== 'drone')) && dx > -hw - 6 && dx < hw + 34) smash(o);
        else if (Math.abs(dx) < hw && pl.alt < top && pl.alt + (low ? 24 : 46) > lo) {
          if (STOMP[o.k] && pl.vy < -40 && pl.alt > Math.max(12, top * 0.4)) {
            smash(o);
            pl.vy = 380;
            pl.jumps = 1;
            ring(px, -pl.alt, '#fff', 46, speedAt(px) * pace);
          } else hurt(o);
        }
      }
      if (mode !== 'play') return;
    }
    K.vis(r.n.shadow, !pit);
    hole = pit || (cur !== ZI ? pool : null);
    if (fall) return;
    const over = pit && !pit.done && turbo <= 0 && pl.alt <= 0 && pl.vy <= 0;
    if (!over) pitT = 0;
    else if (!pitT) pitT = time;
    if (over && time - pitT > 0.08) {
      pitT = 0;
      pl.pound = false;
      pl.buf = 0;
      fall = { o: pit, d: 0, vy: -60 };
      pl.hold = {};
      pl.carry = false;
      sfx.fall();
    } else if (pool && !pool.done && turbo <= 0 && cur !== ZI && pl.alt <= 0) {
      burst(px, -6, '#bfefff', 10, 220);
      hurt(pool);
    }
  }

  function hint(h, v, pl) {
    let tg = null;
    if (!AUTO && h && turbo<=0 && (teach[h.k] > 0 || NEED[h.k]!=null)) {
      const k = h.beast==='flare'||h.frost==='owl'?'pipe':h.k, d = h.x - (h.hw || 0) - px, t = d / (v + (h.vx || 0)), need = NEED[k];
      if (t < 1.6) {
        if (need != null && need !== cur) tg = k === 'rock' && t < 0.45 ? (pl.grounded ? jumpBtn : null) : picks[need];
        else if (k === 'wall') tg = (d - 32) / v < 0.5 ? actBtn : null;
        else if (k === 'pipe') tg = t < 0.45 ? actBtn : null;
        else if (k === 'pit' || k === 'bed') tg = pl.grounded ? (t < 0.3 ? jumpBtn : null) : d < 60 ? (pl.jumps < 3 ? jumpBtn : actBtn) : null;
        else if (k === 'drone' || k === 'tire') tg = t < 0.45 ? (cur === FL ? jumpBtn : actBtn) : null;
        else if (k === 'rock') tg = d < 125 ? actBtn : null;
        else if (k !== 'pool') tg = t < (h.hw ? 0.3 : 0.5) && pl.grounded ? jumpBtn : null;
      }
    }
    if (!AUTO && cur === MI && pl.carry) {
      const b = nextBreak(px);
      if (b && b.x - px < v * 0.9) tg = actBtn;
    }
    setHint(tg);
  }

  function auto(h, v, pl) {
    let hold = false;
    if (fall) return;
    if (cur === MI && pl.carry) {
      const b = nextBreak(px);
      if (b && b.x - px < v * 0.75) actDown();
    }
    if (h) {
      const k = h.beast==='flare'||h.frost==='owl'?'pipe':h.k, d = h.x - (h.hw || 0) - px, t = d / (v + (h.vx || 0)), need = AN[k] != null ? AN[k] : NEED[k];
      if (need != null && need !== cur) {
        if (t < 1.1) choose(need);
      } else if (k === 'wall' || AN[k] != null) {
        if (!pl.carry && !pl.pound && (d - 32) / (v + (h.vx || 0)) < 0.4 && pl.rig.state !== 'smash') actDown();
      } else if (k === 'pipe') hold = d < v * 0.12 + 20;
      else if (k === 'pit') {
        if (pl.grounded) {
          if (d < 28 && d > -8) jump();
        } else if (pl.jumps < 3) {
          if (pl.vy < 30) jump();
        } else hold = true;
      } else if (k === 'rock' && !pl.carry) {
        if (d < 70 && pl.grounded) actDown();
      } else if (k !== 'pool' && pl.grounded && t < 0.31 && t > 0) jump();
    }
    if (hold !== aiHold) {
      aiHold = hold;
      if (hold) actDown();
      else actUp();
    }
  }

  function jump() {
    if (mode !== 'play' || fall || paused || ko > 0) return;
    const n = P[cur].jump();
    if (n) {sfx.jump(n);ring(px,-P[cur].alt-4,K.defs[IDS[cur]].accent,n>1?80:55,0,1);burst(px,-P[cur].alt-6,'#fff8ce',6,130);}
  }

  function actDown() {
    if (mode !== 'play' || fall || paused || ko > 0) return;
    const pl = P[cur], r = pl.rig;
    if (cur === MI) {
      if (pl.carry) {
        pl.act('a', true);
        sfx.swing();
      } else if (nearRock && pl.grounded) {
        nearRock.gone = true;
        nearRock.n.remove();
        nearRock = null;
        pl.act('b', true);
        sfx.pick();
      } else if (!(r.state === 'smash' && r.st < 0.3)) {
        pl.act('a', true);
        sfx.swing();
      }
    } else {
      const was = pl.grounded;
      pl.act('a', true);
      if (cur === FL && was) sfx.jump(1);
    }
  }

  function actUp() {
    P[cur].hold = {};
  }

  function choose(i) {
    if (i === cur || mode !== 'play' || fall || paused || ko > 0 || !P[i]) return;
    const a = P[cur], b = P[i];
    a.hold = {};
    a.carry = a.pound = a.tackle = b.pound = b.tackle = false;
    b.buf = 0;
    a.rig.el.setAttribute('display', 'none');
    b.alt = a.alt;
    b.vy = a.vy;
    b.jumps = a.alt > 0 ? 1 : 0;
    b.fuel = 2.4;
    b.hold = {};
    b.carry = false;
    b.pin = null;
    b.wet = false;
    b.rig.set(b.alt > 0 ? (b.vy > 0 ? 'jump' : 'fall') : 'run');
    b.rig.el.setAttribute('display', 'inline');
    ax[i] = ax[cur];
    cur = i;
    if(turbo>0)announce(starNames[cur]);
    aiHold = false;
    actBtn.classList.remove('down');
    picks.forEach((p, j) => p.classList.toggle('on', j === cur));
    setAct();
    burst(px, -45 - b.alt, K.defs[IDS[i]].accent, 10, 210);
    ring(px, -45 - b.alt, K.defs[IDS[i]].accent, 66, speedAt(px) * pace);
    ring(px, -45 - b.alt, '#fff', 40, speedAt(px) * pace);
    sfx.pick();
  }

  function start() {
    if (!scene || mode === 'play') return;
    epoch++;
    live.forEach((o) => {
      o.n.remove();
      if (o.f) o.f.remove();
    });
    parts.forEach((p) => p.n.remove());
    if (shot) shot.n.remove();
    live = [];
    items = [];
    parts = [];
    shot = fall = pend = nearRock = pool = null;
    px = genEnd = score = invuln = turbo = ko = shake = freeze = combo = comboT = pitT = 0;
    pace = 1;
    hearts = 3;
    asking = aiHold = paused = false;
    ask({ t: 'reset', seed: (Math.random() * 1e9) | 0 });
    P.forEach((p, i) => {
      p.alt = p.vy = p.jumps = 0;
      p.fuel = 2.4;
      p.hold = {};
      p.carry = p.wet = p.boost = p.pound = p.tackle = false;
      p.buf = 0;
      p.zip = 1;
      p.pin = null;
      p.rig.set('run');
      p.rig.el.setAttribute('display', i === cur ? 'inline' : 'none');
      K.vis(p.rig.n.shadow, true);
    });
    mode = 'play';
    stage.className = 'play';
    layout(); ax[cur] = PX;
    picks.forEach((p, j) => p.classList.toggle('on', j === cur));
    actKey = '';
    setAct();
    setHint(null);
    hud();
    setBiome(0);
    sfx.go();
  }

  function knock() {
    const pl = P[cur], lost = Math.min(score, 10);
    saveBest();
    ko = 1.5;
    turbo = 0;
    score -= lost;
    fall = null;
    pl.hold = {};
    pl.carry = false;
    if (shot) {
      shot.n.remove();
      shot = null;
    }
    pend = { t: 0.65, s: 'idle' };
    if (lost) pop(px, -110, '-' + lost, '#ff8a8a');
    burst(px, -50, '#ffd23f', lost, 300);
    hud();
    setHint(null);
    actBtn.classList.remove('down');
    K.vis(pl.rig.n.shadow, true);
    sfx.over();
  }

  function revive() {
    const pl = P[cur];
    hearts = 3;
    invuln = 2.4;
    pend = null;
    pl.free();
    for (const o of live) {
      if (o.gone || o.x < px - 80 || o.x > px + 560) continue;
      if (HZ[o.k] || o.k === 'pipe') {
        o.gone = true;
        o.n.remove();
        burst(o.x, -30, '#fff6c8', 4, 220);
      } else if (!PICK[o.k]) o.done = true;
    }
    burst(px, -50, '#ff7d95', 14, 280);
    pop(px, -120, 'GO!', '#9be564');
    sfx.heart();
    hud();
  }

  function saveBest() {
    if (score > best) best = score;
  }

  function pause(on) {
    if (mode !== 'play' || on === paused) return;
    paused = on;
    stage.classList.toggle('resting', on);
    if (!on) { last = performance.now(); schedule(); return; }
    saveBest();
    P[cur].hold = {};
    actBtn.classList.remove('down');
    setHint(null);
  }

  function inPit() {
    for (const o of live) if (o.k === 'pit' && o.x - px < -8 && o.x + o.w - px > -40) return true;
    return false;
  }

  function move(dt) {
    let far = false;
    for (const o of live) {
      if (o.gone) continue;
      const dx = o.x - px;
      if(o.beast){
        const bat=o.beast==='flare', wheel=o.beast==='roller';
        const beat=Math.sin(time*21);
        o.vx=dx>550?0:bat?72:wheel?150:dx<310?194:30;
        o.x-=o.vx*dt;
        o.lo=bat?36+62*clamp((dx-135)/300,0,1)+beat*3:0;
        o.hi=o.lo+(wheel?41:34);
        T(o.n,`translate(${r2(o.x)} 0)`);
        T(o.c,`translate(0 ${r2(-o.lo-(wheel?3:bat?0:Math.abs(beat)*3))})`);
        T(o.fin,bat?`translate(0 -18) scale(1 ${r2(.5+beat*.85)}) translate(0 18)`:wheel?`translate(0 -19) rotate(${r2(-time*425)})`:`translate(${r2(beat*5)} 0)`);
      } else if (o.frost) {
        const owl = o.frost === 'owl';
        o.phase += dt;
        const beat = Math.sin(o.phase * (owl ? 16 : 10));
        o.vx = owl ? 94 : 42 + 104 * clamp(1 - dx / 360, 0, 1);
        o.x -= o.vx * dt;
        o.lo = owl ? 36 + 6 * Math.sin(o.phase * 4) : 0;
        o.hi = o.lo + 34;
        T(o.n, `translate(${r2(o.x)} 0)`);
        T(o.c, `translate(0 ${r2(-o.lo)}) rotate(${r2(beat * 4)} 0 -15)`);
        for (let i = 0; i < 2; i++) {
          const side = i * 2 - 1;
          T(o.limbs[i], `translate(${side * 16} -15) rotate(${r2(owl ? side * beat * 37 : beat * 18)})`);
        }
      } else if (o.k === 'bot') {
        o.x -= o.vx * dt;
        T(o.n, `translate(${r2(o.x)} 0) rotate(${r2(5 * Math.sin(time * 15))})`);
        if(o.face){
          o.lo=(o.goof===2?85:5)*Math.abs(Math.sin(time*4+o.x*.007));o.hi=o.lo+35;
          T(o.face.body,`translate(0 ${-o.lo}) scale(-1 1)`);T(o.face.jaw,`translate(0 ${4*Math.abs(Math.sin(time*12))})`);
        }else o.lamp.setAttribute('r', r2(3.6 + 2.2 * Math.abs(Math.sin(time * 9))));
      } else if (o.k === 'rocket') {
        if (!o.vx && dx < 620) {
          o.vx = 420;
          sfx.rocket();
        }
        if (o.vx) {
          o.x -= o.vx * dt;
          if (Math.random() < 0.6) burst(o.x + 50, -22, '#ffe2b8', 1, 40, 0);
        }
        if (dx > W - PX - 30) far = true;
        T(o.n, `translate(${r2(o.x)} ${r2(-22 + 3 * Math.sin(time * 20))})`);
        T(o.fl, `scale(${r2(0.7 + 0.6 * Math.random())} 1)`);
      } else if (o.k === 'tire') {
        o.x -= o.vx * dt;
        o.t += dt;
        o.lo = 84 * Math.abs(Math.sin(o.t * 3.3));
        o.hi = o.lo + 38;
        T(o.n, `translate(${r2(o.x)} 0)`);
        T(o.c, `translate(0 ${r2(-o.lo)}) rotate(${r2(-o.t * 330)} 0 -20)`);
      } else if (o.k === 'drone') {
        o.x -= o.vx * dt;
        T(o.n, `translate(${r2(o.x)} 0)`);
        T(o.c, `translate(0 ${r2(-58 + 5 * Math.sin(time * 6 + o.x * 0.02))}) rotate(${r2(4 * Math.sin(time * 9))})`);
        T(o.pr, `scale(${r2(Math.cos(time * 45))} 1)`);
      } else if (o.k === 'drop' && o.fy > 0 && (o.vy || dx < 560)) {
        o.vy = (o.vy || 0) + 2400 * dt;
        o.fy -= o.vy * dt;
        if (o.fy <= 0) {
          o.fy = 0;
          shake = Math.max(shake, 7);
          sfx.thud();
          burst(o.x, -4, DUST, 8, 200, 0);
          ring(o.x, -6, '#fff', 62);
        }
        T(o.c, `translate(0 ${r2(-o.fy)})`);
      }
    }
    if (far && !alarm) sfx.warn();
    alarm = far;
  }

  function play(v, dt) {
    const pl = P[cur], r = pl.rig, air = !pl.grounded;
    px += v * dt;
    feed();
    move(dt);
    pl.speed = clamp(v / 380, 0.3, 1.75);
    pl.boost = turbo > 0;
    spectacle(dt,pl);
    if (ko > 0) {
      ko -= dt;
      if (pend && (pend.t -= dt) <= 0) {
        pl.preview(pend.s);
        pend = null;
      }
      pl.step(dt);
      if (ko <= 0) revive();
      return;
    }
    if (turbo > 0) {
      turbo -= dt;
      if (turbo <= 0) {
        if (hole) turbo = 0.05;
        else invuln = 1.2;
      }
      burst(px - 16, -34 - pl.alt, ['#ff5a8a', '#ffd23f', '#6fd3f2'][((time * 30) | 0) % 3], 1, 70, 0);
    }
    if (comboT > 0) comboT -= dt;
    const h = nextHazard();
    if (AUTO) auto(h, v, pl);
    if (invuln > 0) invuln -= dt;
    if (fall) {
      fall.vy -= 1500 * dt;
      fall.d -= fall.vy * dt;
      r.set('fall');
      r.update(dt, { alt: -fall.d, vy: fall.vy, speed: pl.speed });
      K.op(r.el, r2(clamp(1.25 - fall.d / 110, 0, 1)));
      if (fall.d > 130) {
        const o = fall.o;
        fall = null;
        pl.alt = 1;
        pl.vy = 480;
        pl.jumps = 1;
        hurt(o);
      }
    } else {
      pl.wet = cur === ZI && !!pool;
      pl.step(dt);
      if (pl.grounded && !pool && !hole) {
        if (air) burst(px, -3, DUST, 5, 110, 60);
        else if ((dustT -= dt) < 0) {
          dustT = 0.07;
          burst(px - 12, -3, DUST, 1, 50, 40);
        }
      }
      if (invuln > 0 && r.state !== 'hit') K.op(r.el, Math.sin(time * 40) > 0 ? 0.5 : 1);
    }
    if (mode !== 'play') return;
    collide(pl, r);
    if (mode !== 'play') return;
    if (shot) {
      shot.t += dt;
      shot.x += (v + 470) * dt;
      T(shot.n, `translate(${r2(shot.x)} ${r2(-44 - 26 * Math.sin(Math.min(1, shot.t / 0.7) * Math.PI))}) rotate(${r2(shot.t * 700)})`);
      let hit = null;
      for (const o of live) if (BONUS[o.k] && o.k !== 'rock' && !o.gone && o.x > px && o.x - shot.x < 18 && (!hit || o.x < hit.x)) hit = o;
      if (hit) smash(hit);
      if (shot.t > 1.1) {
        shot.n.remove();
        shot = null;
      }
    }
    hint(h, v, pl);
    setAct();
    const bn = scene.biomes.length, bi = Math.floor(px / 7600);
    setBiome(bi % bn);
    const next = (bi + 1) % bn;
    if (px - bi * 7600 > 3000 && !biomeCache[next] && pendingBiome !== next) {
      pendingBiome = next;
      const prepare = () => {
        if (!biomeCache[next]) biomeCache[next] = buildBiome(next);
        pendingBiome = -1;
      };
      if (window.requestIdleCallback) window.requestIdleCallback(prepare, { timeout: 800 });
      else setTimeout(prepare, 20);
    }
    if (px - bi * 7600 > 5950) warm(next);
  }

  let frame = 0;
  function schedule() {
    if (!frame && !paused && !document.hidden && scene) frame = requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
    else { last = performance.now(); schedule(); }
  });
  function tick(now) {
    frame = 0;
    if (paused || document.hidden) return;
    schedule();
    let dt = clamp((now - last) / 1000, 0, .05);
    last = now;
    if (freeze > 0) {
      freeze -= dt;
      dt *= 0.06;
    }
    time += dt;
    const k = 1 - Math.exp(-dt * 7);
    let v;
    if (mode === 'play') {
      pace += ((ko > 0 && !inPit() ? 0 : 1) - pace) * (1 - Math.exp(-dt * 5));
      v = speedAt(px) * (turbo > 0 ? [1.22,1.18,1.68][cur] : P[cur].tackle ? 1.28 : chase>0 ? 1.17+.1*(1-chase/7) : 1) * pace;
      play(v, dt);
      ax[cur] += (PX - ax[cur]) * k;
      P[cur].rig.place(ax[cur], 0);
      const st = P[cur].rig.state, fast = !fall && ko <= 0 && (turbo > 0 || st === 'twirl' || st === 'smash' || st === 'pound' || st === 'dash' || P[cur].tackle);
      echo.forEach((u, j) => {
        K.vis(u, fast);
        if (!fast) return;
        if (u._h !== cur) {
          u._h = cur;
          u.setAttribute('href', '#kid' + cur);
        }
        T(u, `translate(${-(j + 1) * 17} ${r2(P[cur].vy * 0.03 * (j + 1))})`);
      });
    } else if (mode === 'title') {
      v = 225;
      if((dustT-=dt)<=0){dustT=.08;for (let i=0;i<3;i++)burst(ax[i]-PX-25,-4,'#ffe7a7',2,84,0);}
      P.forEach((p, i) => {
        p.speed = 1.05;
        p.step(dt);
        const size = Math.min(H * .00252, W / 318);
        ax[i] = W / 2 + (i - 1) * 101 * size;
        p.rig.place(ax[i], 0, size * [1,1.13,1.18][i]);
      });
    }
    scroll += v * dt;
    const w = `translate(${r2(PX - px)} 0)`;
    T(back, w);
    T(front, w);
    drawBg(bio);
    if (old) drawBg(old);

    if (fade < 1) {
      fade = Math.min(1, fade + dt / 1.15);
      blend = fade * fade * (3 - 2 * fade);
      bio.node.style.opacity = bio.halo.style.opacity = blend;
      old.halo.style.opacity = 1-blend;
      if (fade >= 1) {
        bio.node.removeAttribute('class');
        if (old) {
          old.node.remove(); old.halo.remove();
          old = null;
        }
      }
      const q = Math.round(blend * 32);
      if (q !== lit) {
        lit = q;
        light();
      }
    }
    if (mode === 'play') {
    T(coinSpin, `scale(${r2(Math.cos(time * 5))} 1)`);
    T(heartBeat, `scale(${r2(1.5 + 0.14 * Math.sin(time * 8))})`);
    T(starSpin, `rotate(${r2(14 * Math.sin(time * 6))}) scale(${r2(1 + 0.12 * Math.sin(time * 9))})`);
    }
    bio.rays.style.transform=`rotate(${time*3}deg)`;
    if(old)old.rays.style.transform=bio.rays.style.transform;
    T(fore, `translate(${r2(-((scroll * 1.6) % TW))} ${r2(H + TOP + 16)})`);
    K.vis(lines, turbo > 0);
    if (turbo > 0) lines.childNodes.forEach((n, i) => T(n, `translate(${r2(W + 120 - ((time * 2200 + i * 233) % (W + 260)))} ${r2(TOP + 30 + ((i * 97) % (H * 0.62)))})`));
    K.vis(warn, alarm && mode === 'play');
    if (alarm) K.op(warn, Math.sin(time * 22) > 0 ? 1 : 0.25);
    if (shake > 0.3) {
      shake *= Math.exp(-dt * 9);
      viewport.style.transform = `translate(${r2((Math.random() - 0.5) * shake)}px, ${r2((Math.random() - 0.5) * shake)}px)`;
    } else if (shake) {
      shake = 0;
      viewport.style.transform = '';
    }
    drawParts(dt);
    moteN.forEach((n, i) => {
      n.setAttribute('cx', r2(W + 30 - ((scroll * 0.9 + i * 173) % (W + 60))));
      n.setAttribute('cy', r2(-40 - ((i * 67) % 260) + 16 * Math.sin(time * 1.3 + i)));
      n.setAttribute('opacity', r2(0.35 + 0.3 * Math.sin(time * 2.2 + i * 1.7)));
    });
    music(v);
  }

  function pad(b, down, up) {
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      try { b.setPointerCapture(e.pointerId); } catch (x) {}
      b.classList.add('down');
      down();
    });
    const end = () => {
      if (!b.classList.contains('down')) return;
      b.classList.remove('down');
      if (up) up();
    };
    b.addEventListener('pointerup', end);
    b.addEventListener('pointercancel', end);
    b.addEventListener('lostpointercapture', end);
  }

  function toggleSound() {
    A.on = !A.on;
    muteBtn.classList.toggle('off', !A.on); $('audio').classList.toggle('off', !A.on);
  }

  const ACT = { ArrowDown: 1, KeyS: 1, KeyX: 1, ShiftLeft: 1, ShiftRight: 1 };
  const PICKS = { Digit1: 0, Digit2: 1, Digit3: 2, Numpad1: 0, Numpad2: 1, Numpad3: 2, KeyJ: 0, KeyK: 1, KeyL: 2 };
  addEventListener('pointerdown', wake, true);
  addEventListener('keydown', wake, true);
  addEventListener('keydown', () => document.documentElement.classList.add('keys'), { once: true });
  addEventListener('contextmenu', (e) => e.preventDefault());
  addEventListener('resize', layout);
  pad(jumpBtn, jump);
  pad(actBtn, actDown, actUp);
  playBtn.addEventListener('click', () => (paused ? Dash.resume() : start()));
  $('pause').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (mode === 'play') Dash.toggle();
  });
  addEventListener('pagehide', saveBest);
  addEventListener('pointerup', (e) => {
    if (e.button !== 2) return;
    actBtn.classList.remove('down');
    actUp();
  });
  addEventListener('wheel', (e) => {
    if (performance.now() < wheelT) return;
    wheelT = performance.now() + 180;
    choose((cur + (e.deltaY > 0 ? 1 : P.length - 1)) % P.length);
  }, { passive: true });
  muteBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSound();
  });
  svg.addEventListener('pointerdown', (e) => {
    if (Dash.isOpen()) return;
    if (e.button !== 2) return jump();
    actBtn.classList.add('down');
    actDown();
  });
  addEventListener('keydown', (e) => {
    const c = e.code;
    if ($('guide').open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (mode === 'title' && ['help','audio'].includes(e.target.id) && ['Space','Enter'].includes(c)) return;
    if (Dash.isOpen()) {
      if (c === 'Space' || c === 'Enter' || c === 'KeyP' || c === 'Escape') {
        e.preventDefault();
        if (!e.repeat) Dash.resume();
      }
      return;
    }
    if (c === 'Space' || c === 'ArrowUp' || c === 'KeyW' || ACT[c]) e.preventDefault();
    if (e.repeat) return;
    if (c === 'KeyP' || c === 'Escape') {
      if (mode === 'play') Dash.toggle();
      return;
    }
    if (paused) {
      if (c === 'Space' || c === 'Enter') Dash.resume();
      return;
    }
    if (c === 'Space' || c === 'ArrowUp' || c === 'KeyW') {
      if (mode === 'play') jump();
      else start();
    } else if (c === 'Enter') start();
    else if (ACT[c]) {
      actBtn.classList.add('down');
      actDown();
    } else if (c === 'ArrowRight' || c === 'KeyD') choose((cur + 1) % P.length);
    else if (c === 'ArrowLeft' || c === 'KeyA') choose((cur + P.length - 1) % P.length);
    else if (c in PICKS) choose(PICKS[c]);
    else if (c === 'KeyM') toggleSound();
  });
  addEventListener('keyup', (e) => {
    if (!ACT[e.code]) return;
    actBtn.classList.remove('down');
    actUp();
  });
  addEventListener('blur', () => {
    actBtn.classList.remove('down');
    actUp();
    if (mode === 'play' && !paused && !document.hidden) Dash.pause();
  });

  let adopted = false;
  Dash.init({
    id: 'sister',
    name: 'Sister Dash',
    fresh: true,
    pause: () => pause(true),
    resume: () => pause(false),
    playing: () => mode === 'play' && !paused,
    save: () => ({ best, snd: A.on ? 1 : 0 }),
    load: (d) => {
      adopted = true;
      best = Math.max(best, Math.max(0, Math.floor(+d.best) || 0));
      if (d.snd === 0 || d.snd === 1) {
        A.on = d.snd === 1;
        muteBtn.classList.toggle('off', !A.on); $('audio').classList.toggle('off', !A.on);
      }
      hud();
    }
  });
  if (adopted || Dash.save()) {
    store.del('sd-best');
    store.del('sd-snd');
  }

  layout();
  ask({ t: 'scene', seed: 7 }).then((sc) => {
    if (scene) return;
    scene = sc;
    grads();
    layout();
    fore.append(path(sc.fore, '#0d0710'), path(sc.fore, '#0d0710', { transform: `translate(${TW} 0)` }));
    setBiome(0);

    P.forEach((p, i) => (ax[i] = W / 2 + (i - 1) * 92));
    setAct();
    hud();
    if (AUTO) start();
    last = performance.now();
    schedule();
  });
})();
