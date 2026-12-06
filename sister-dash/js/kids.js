(function () {
  const K = window.Kids, { el, g, path, circ, oval, rect, stroke, r2 } = K;
  const dots = (list, fill, extra) => list.map((p) => circ(p[0], p[1], p[2], fill, extra));
  const SPARK = 'M0 -4Q0.7 -0.7 4 0Q0.7 0.7 0 4Q-0.7 0.7 -4 0Q-0.7 -0.7 0 -4Z';
  const neck = (c, y1, y2) => el('line', { x1: 0, y1, x2: 0, y2, stroke: c.skin, 'stroke-width': 5.6, 'stroke-linecap': 'round' });

  K.face = function (rig, o) {
    const n = rig.n, dk = o.eye;
    n.eyeOpen = g([
      oval(7, 0, 3.4, 4.5, dk), oval(17, 0, 2.7, 4.3, dk),
      circ(8.2, -1.7, 1.3, '#fff'), circ(17.8, -1.7, 1.05, '#fff'),
      circ(5.9, 1.9, 0.6, '#fff', { opacity: 0.8 }), circ(16.2, 1.9, 0.5, '#fff', { opacity: 0.8 }),
      stroke('M4.1 -2.6l-2.3 -1.4M4.9 -3.9l-1.6 -2.1M19.2 -2.8l1.7 -1.4', dk, 0.9)
    ], { transform: 'translate(0 -18)' });
    n.eyeHappy = stroke('M3.4 -16.6q3.6 -5 7.2 0M14.2 -16.6q2.8 -5 5.6 0', dk, 1.9);
    n.eyeSquint = stroke('M3.6 -21l6 2.8l-6 2.8M19.8 -21l-4.6 2.8l4.6 2.8', dk, 1.8);
    n.mSmile = stroke('M8.6 -9q4.2 4.2 8.6 0.2', '#B24A48', 1.5);
    n.mOpen = g([
      path('M8.2 -10Q12.8 -8.8 17.4 -10Q16.4 -4 12.6 -4.2Q8.8 -4.4 8.2 -10Z', '#8C2B3A'),
      path('M10.2 -5.6Q12.8 -7.2 15.2 -5.4Q13.8 -4.1 12.6 -4.2Q11.2 -4.2 10.2 -5.6Z', '#F58C96'),
      path('M9 -9.8Q12.8 -8.8 16.6 -9.8L16.2 -8.5Q12.8 -7.7 9.3 -8.5Z', '#fff')
    ]);
    n.mO = oval(12.8, -7.4, 2.4, 2.9, '#8C2B3A');
    return [
      oval(3.6, -11.2, 3.8, 2.3, '#FF7F8A', { opacity: 0.42 }), oval(17.6, -11.4, 2, 1.9, '#FF7F8A', { opacity: 0.42 }),
      n.eyeOpen, n.eyeHappy, n.eyeSquint,
      stroke('M3.2 -25.4q3.6 -2.4 7.4 -0.6M14.4 -26q2.6 -1.6 5.2 -0.2', o.brow, 1.2),
      stroke('M13.4 -13.8q1.7 1.5 0 2.4', o.shade, 1),
      n.mSmile, n.mOpen, n.mO
    ];
  };

  K.ear = (c, ring) => [
    oval(-9, -13.6, 3.3, 4.3, c.skin),
    stroke('M-10 -15q2.2 0.4 1.6 3.2', c.shade, 0.8),
    ring ? circ(-9, -8.6, 1.5, '#F4C542') : null,
    ring ? circ(-9.4, -9, 0.5, '#FFF3C4') : null
  ];

  K.defs.flutter = {
    id: 'flutter', name: 'Flutter', role: 'Double jump + hover', accent: '#F58FB6', scale: 1,
    dims: { legU: 20, legL: 20, legW: 6.4, armU: 13, armL: 12, armW: 5.2, torso: 24, shY: 20.5, waist: 9, hip: 42.6 },
    col: { skin: '#F7D3B9', skinB: '#E9BDA2', shade: '#DDA283', hair: '#2B1811', hairL: '#6A4130', eye: '#33201A' },
    style: { freq: 1.9, stride: 40, kick: 78, lean: 9, bounce: 4.5, arm: 44, elbow: 72, arms: 'pump', jump: 'leap', trail: 40 },
    moves: ['run', 'idle', 'jump', 'twirl', 'hover', 'fall', 'land', 'hit', 'cheer'],
    pads: { jump: 'Jump ×2', a: 'Hover (hold)', b: null },
    art(rig) {
      const c = this.col, H = c.hair, HL = c.hairL, x = rig.x;
      const SK = 'M-7 0Q0 -2 7 0C12 6 18 15 20 23Q15 26.5 10 24Q5 27.5 0 24.8Q-5 27.5 -10 24Q-15 26.5 -20 23C-18 15 -12 6 -7 0Z';
      const lock = (px, py, m) => {
        const tip = g([circ(-0.8, 5, 5.8, H), circ(0.6, 10.5, 4.4, H), stroke('M-3.4 5.5q3 -3.5 6 0', HL, 1.1, { opacity: 0.8 })]);
        return rig.lock(g([
          circ(0, 3, 7.5, H), circ(-1.6, 10.5, 7.6, H), circ(1, 17, 7, H),
          stroke('M-4 4q3.5 -4 7 0M-5.4 11.5q3.5 -4 7 0M-2.6 18q3.2 -3.6 6.4 0', HL, 1.1, { opacity: 0.8 }), tip
        ]), px, py, m, tip, 17);
      };
      const wing = (dk) => g([
        path('M0 0C-6 -24 -30 -34 -38 -20C-43 -9 -26 3 0 0Z', dk ? '#B93A86' : '#EE5BA8'),
        path('M0 0C-5 -15 -20 -22 -26 -14C-29 -7 -17 1 0 0Z', dk ? '#2C8FB5' : '#45C3E6'),
        path('M0 0C-17 1 -30 9 -27 19C-24 27 -8 18 0 0Z', dk ? '#7A3FA8' : '#9B5BD6'),
        path('M0 0C-11 2 -19 7 -18 13C-16 17 -6 12 0 0Z', dk ? '#C9812E' : '#FFB347'),
        stroke('M0 0L-30 -20M0 0L-20 -26M0 0L-22 14', '#4A1F6B', 0.9, { opacity: 0.55 }),
        circ(-33, -19, 1.6, '#fff'), circ(-29, -26, 1.2, '#fff'), circ(-24, 17, 1.3, '#fff')
      ]);
      return {
        foot: (b) => [
          path('M-3.4 -2Q-4 2.6 0 2.6L7.5 2.6Q10.4 2.4 9.4 0Q6.5 -1.6 3.2 -2.2Z', b ? '#D9558F' : '#F06FA6'),
          stroke('M-0.6 -2.2Q1.8 -0.4 3.8 -2', '#fff', 1)
        ],
        back: () => {
          x.wingB = wing(true);
          x.wingF = wing(false);
          x.wings = g([x.wingB, x.wingF], { transform: 'translate(-4 -17) scale(0)' });
          return [x.wings];
        },
        torso: () => [
          neck(c, -25, -19),
          path('M-6 -21.5Q0 -24 6.5 -21.5L7.2 -8.5Q0 -6.5 -7 -8.5Z', '#F2A9BF'),
          path('M-6 -21.5Q0 -24 6.5 -21.5L6.6 -19.4Q0 -21.6 -6.1 -19.4Z', '#F9CAD6'),
          ...dots([[-3, -18, 0.7], [2, -16, 0.7], [-1, -13, 0.7], [4, -12, 0.7], [-4, -11.4, 0.7], [1.4, -19.4, 0.6], [4.6, -17.6, 0.6]], '#fff', { opacity: 0.9 })
        ],
        skirt: () => [
          path(SK, '#E98FAB', { transform: 'scale(1.08 1.05)' }),
          path(SK, '#F9CAD6'),
          stroke('M-3 2L-9 23M0 2L0 24.6M3 2L9 23M-5 1.5L-15 23M5 1.5L15 23', '#fff', 0.8, { opacity: 0.45 }),
          ...dots([[-10, 14, 0.8], [-4, 9, 0.7], [3, 16, 0.8], [9, 11, 0.7], [13, 19, 0.8], [-14, 20, 0.7], [-1, 20, 0.7], [6, 6, 0.6]], '#FFF3C4'),
          stroke('M-7 0Q0 -2 7 0', '#FFF6E6', 1.9)
        ],
        headBack: () => [oval(-3, -20, 21.5, 20.5, H), lock(-15.5, -13, 1), lock(-9, -7, 0.85), lock(-2.5, -4, 0.7)],
        head: () => {
          const band = K.along([-8.5, -19, -9.5, -32, 2, -40.5, 16.5, -35], 9), f = band[2];
          return [
            oval(2, -19, 19.5, 18.6, c.skin),
            ...K.face(rig, { eye: c.eye, brow: H, shade: c.shade }),
            path('M-17.5 -8C-21 -24 -12 -41 4 -40.5C14 -40 21.5 -34 22 -25.5C17 -30.5 10 -32.5 3 -30.5C-2 -28.5 -4 -23 -4.5 -17C-5 -12 -6 -8 -9 -5C-12 -3 -16 -4 -17.5 -8Z', H),
            ...dots([[-17, -13, 5.5], [-19, -21, 5.5], [-17.5, -29, 5.5], [-12, -36, 5.5], [-4, -40, 5.4], [5, -40.5, 5.2], [13, -38, 5], [19, -33, 4.4], [21.6, -27.6, 3.2], [15, -30.6, 2.8], [9, -31.8, 3], [3, -30.4, 3.2], [-2, -26.6, 3.2], [-4.2, -21, 3]], H),
            stroke('M-14 -27q3.5 -4.5 7.5 -1M-6 -35q4 -4 8 -0.5M5 -36q3.5 -3 7 0M-15 -17q3 -4 6.5 -1M13 -33.5q3 -2 5.5 0.5', HL, 1.1, { opacity: 0.8 }),
            rig.lock(g([circ(0, 2, 4.6, H), circ(-1, 8, 4.2, H), circ(0.6, 13.6, 3.3, H), stroke('M-2.5 3q2.5 -3 5 0M-3.2 9q2.5 -3 5 0', HL, 1, { opacity: 0.8 })]), -6.5, -8, 0.55),
            stroke('M-8.5 -19C-9.5 -32 2 -40.5 16.5 -35', '#E9DCC3', 2.2),
            ...band.map((p, i) => circ(p[0], p[1], i % 3 === 1 ? 2 : 1.6, '#FFF9EE', { stroke: '#D8C6A2', 'stroke-width': 0.5 })),
            ...[0, 1, 2, 3, 4].map((i) => circ(r2(f[0] + 2.3 * Math.cos(i * 1.257)), r2(f[1] + 2.3 * Math.sin(i * 1.257)), 1.8, '#FFE3EC')),
            circ(f[0], f[1], 1.3, '#F4C542')
          ];
        },
        fx: () => {
          x.ring = el('ellipse', { cx: 0, cy: -26, rx: 10, ry: 4, fill: 'none', stroke: '#FFE08A', 'stroke-width': 2, opacity: 0 });
          x.sparks = [0, 1, 2, 3, 4, 5, 6].map((i) => path(SPARK, i % 2 ? '#FFE08A' : '#fff', { opacity: 0 }));
          return [x.ring, ...x.sparks];
        }
      };
    },
    animate(r, P, t) {
      const x = r.x, f = Math.abs(Math.cos(t * 13)), f2 = Math.abs(Math.cos(t * 13 + 0.7)), b = P.burst;
      x.wings.setAttribute('transform', `translate(-4 -17) scale(${r2(P.wing * 1.2)})`);
      x.wingF.setAttribute('transform', `rotate(${r2(8 - 10 * f)}) scale(${r2(0.28 + 0.72 * f)} 1)`);
      x.wingB.setAttribute('transform', `rotate(${r2(-10 - 10 * f2)}) scale(${r2(0.28 + 0.72 * f2)} 1)`);
      x.ring.setAttribute('opacity', b < 0 ? 0 : r2(1 - b));
      if (b >= 0) {
        x.ring.setAttribute('rx', r2(8 + 36 * b));
        x.ring.setAttribute('ry', r2(3 + 9 * b));
      }
      x.sparks.forEach((s, i) => {
        let X, Y, o, sc;
        if (b >= 0) {
          const an = i * 0.9 + b * 3;
          X = Math.cos(an) * (10 + 36 * b);
          Y = -28 + Math.sin(an) * (6 + 14 * b);
          o = 1 - b;
          sc = 0.6 + b;
        } else {
          const u = (t * 0.9 + i * 0.37) % 1;
          X = -16 + ((i * 53) % 34) + 4 * Math.sin(t * 5 + i);
          Y = -34 + u * 40;
          o = P.spark * Math.sin(Math.PI * u);
          sc = 0.5 + ((i * 7) % 3) / 4;
        }
        s.setAttribute('transform', `translate(${r2(X)} ${r2(Y)}) scale(${r2(sc)}) rotate(${r2(t * 200 + i * 40)})`);
        s.setAttribute('opacity', r2(o));
      });
    }
  };

  const RED = '#E23B2E', YEL = '#F6C42F', GRN = '#2E9E5B', BLU = '#2456B8';

  K.defs.mighty = {
    id: 'mighty', name: 'Mighty', role: 'Smash + carry + throw', accent: '#F6C42F', scale: 0.9,
    dims: { legU: 18.5, legL: 18.5, legW: 7.2, armU: 12.5, armL: 12, armW: 6.2, torso: 23, shY: 19.5, waist: 8.5, hip: 39.6 },
    col: { skin: '#F8D6BE', skinB: '#E9BFA4', shade: '#DBA487', hair: '#7A4A2C', hairL: '#B07A4A', eye: '#5E5138' },
    style: { freq: 1.75, stride: 36, kick: 62, lean: 15, bounce: 5.5, arm: 50, elbow: 95, arms: 'pump', jump: 'power', trail: 24 },
    moves: ['run', 'idle', 'jump', 'fall', 'land', 'smash', 'pound', 'carry', 'throw', 'hit', 'cheer'],
    pads: { jump: 'Jump', a: 'Smash', b: 'Grab / Throw' },
    art(rig) {
      const c = this.col, H = c.hair, HL = c.hairL, x = rig.x;
      const can = () => [
        path('M-6.5 0L-6.5 -14Q-6.5 -17 -4 -18.5L-4 -21L4 -21L4 -18.5Q6.5 -17 6.5 -14L6.5 0Q0 2 -6.5 0Z', '#C5CCD3'),
        path('M-6.5 0L-6.5 -14Q-6.5 -17 -4 -18.5L-4 -21L-1.5 -21L-1.5 -18Q-3.5 -16.5 -3.5 -14L-3.5 0.9Q-5.2 0.6 -6.5 0Z', '#98A2AC'),
        path('M2.6 -15L4.2 -15L4.2 -2L2.6 -1.6Z', '#EEF2F6'),
        oval(0, -21, 5, 1.5, '#DDE3E8'),
        stroke('M-6.5 -9.5Q0 -8 6.5 -9.5', '#8C96A0', 0.7),
        stroke('M6.5 -13q4 1 0 5', '#98A2AC', 1.6)
      ];
      const bob = (px, py, m) => rig.lock(g([
        path('M-5.5 -2Q-7 9 -3 14Q1 16.5 4.5 12Q6.5 5 5.5 -2Z', H),
        stroke('M-1 2Q-2 8 0 12', HL, 1, { opacity: 0.7 })
      ]), px, py, m);
      return {
        foot: (b) => [
          rect(-3.4, -5, 6.8, 4.6, '#fff', { rx: 1.2 }),
          path('M-3.6 -2.4Q-4.2 2.6 0 2.6L8 2.6Q10.8 2.4 9.8 -0.2Q6.5 -2 3.4 -2.6Z', b ? '#B92B22' : RED),
          path('M-3.9 1.2L10.2 1.2Q10.6 2.6 8 2.6L0 2.6Q-3.6 2.6 -3.9 1.2Z', '#fff'),
          stroke('M1 -2.2l2.4 1.6', '#fff', 0.9)
        ],
        back: () => {
          x.canBack = g(can(), { transform: 'translate(-11.5 -4) rotate(-10)' });
          return [x.canBack];
        },
        held: () => {
          x.canHand = g(can(), { transform: 'translate(0 38) scale(1.35)', display: 'none' });
          return [x.canHand];
        },
        torso: () => {
          const id = K.uid();
          return [
            neck(c, -24, -18),
            el('clipPath', { id }, [path('M-7 -20.5Q0 -23 7.4 -20.5L8.2 -8Q0 -6 -8 -8Z', '#000')]),
            g([
              rect(-9, -24, 18, 6.5, RED), rect(-9, -17.5, 18, 3, YEL), rect(-9, -14.5, 18, 3, GRN), rect(-9, -11.5, 18, 6, BLU),
              path('M-5 -20.4l1.4 -1.5l1.4 1.5l-1.4 1.5ZM-1 -20.4l1.4 -1.5l1.4 1.5l-1.4 1.5ZM3 -20.4l1.4 -1.5l1.4 1.5l-1.4 1.5Z', '#fff'),
              ...dots([[-5, -9.2, 1], [-1.5, -9.2, 1], [2, -9.2, 1], [5.5, -9.2, 1]], YEL)
            ], { 'clip-path': `url(#${id})` }),
            stroke('M5.6 -20.6L-6.8 -9', '#7A5236', 2)
          ];
        },
        skirt: () => {
          const id = K.uid();
          return [
            el('clipPath', { id }, [path('M-8 0Q0 -2 8.2 0L19.5 20.5Q0 26.5 -19.5 20.5Z', '#000')]),
            g([
              rect(-22, -3, 44, 32, '#FFF7EA'),
              stroke('M-18 6' + 'l3 -3l3 3'.repeat(6), BLU, 1.5),
              ...[-14, -7, 0, 7, 14].flatMap((px, i) => [circ(px, 11.4, 3, i % 2 ? YEL : RED), circ(px, 11.4, 1.2, BLU)]),
              rect(-22, 15.4, 44, 3, GRN),
              ...dots([[-15, 16.9, 0.8], [-10, 16.9, 0.8], [-5, 16.9, 0.8], [0, 16.9, 0.8], [5, 16.9, 0.8], [10, 16.9, 0.8], [15, 16.9, 0.8]], YEL),
              rect(-22, 18.4, 44, 10, RED),
              stroke('M-18 21.6' + 'q2 2 4 0'.repeat(9), '#fff', 0.9)
            ], { 'clip-path': `url(#${id})` })
          ];
        },
        headBack: () => [oval(-4, -17.5, 19.5, 19, H), bob(-17, -13, 0.9), bob(-13, -8, 1), bob(-7, -4, 0.8)],
        head: () => {
          x.hat = g([
            oval(2, -33.5, 26.5, 6, '#D6B07C'),
            stroke('M-23 -31.6Q2 -25.6 27 -31.6', '#B08A58', 1.1, { opacity: 0.7 }),
            path('M-13.5 -33.5C-14.2 -42.5 -12.5 -50 -7 -51Q1 -49 8 -51.5C15 -51 17.6 -43.5 17.5 -33.5Q2 -30.6 -13.5 -33.5Z', '#CFA772'),
            path('M-13.5 -33.5C-14.2 -42.5 -12.5 -50 -7 -51Q-4.6 -50.4 -2.4 -50C-6 -46 -7 -40 -6.5 -32.2Q-10 -32.6 -13.5 -33.5Z', '#B8905E'),
            stroke('M-10 -46.5L15.5 -46.5M-6 -49.4L10 -49.6M-12 -43L17 -43', '#A8814F', 0.6, { opacity: 0.6 }),
            path('M-13.9 -39.5Q2 -37 17.6 -39.5L17.5 -33.5Q2 -30.6 -13.5 -33.5Z', '#2A2522'),
            stroke('M-13.6 -38.4Q2 -36 17.5 -38.4', '#4A423C', 0.7)
          ]);
          return [
            oval(2, -19, 19.5, 18.6, c.skin),
            ...K.face(rig, { eye: c.eye, brow: H, shade: c.shade }),
            path('M-17 -6C-20 -22 -13 -38 3 -38.5C14 -38.5 21 -33 22 -25C18 -28 14 -29 9 -27.5C5 -23 -1 -20 -4 -19C-4.5 -13 -5 -8 -8 -4C-11 -1 -16 -2 -17 -6Z', H),
            path('M-4.6 -20Q-8 -10 -6 -3Q-3 -1 -1.6 -5Q-1 -12 -3 -20Z', H),
            stroke('M-12 -24Q-11 -14 -12.5 -7M4 -27.5Q9 -29.5 15 -28.6M-2 -24.5Q2 -27.5 7 -28', HL, 1, { opacity: 0.7 }),
            ...K.ear(c, false),
            x.hat
          ];
        },
        mid: () => {
          x.load = g([
            path('M-13 4L-11 -7L-3 -12L7 -10L13 -2L11 8L1 11L-9 9Z', '#8E949C'),
            path('M-11 -7L-3 -12L7 -10L1 -3Z', '#B0B6BD'),
            path('M13 -2L11 8L1 11L1 -3L7 -10Z', '#757B84'),
            stroke('M-6 1L-2 4L-3 8', '#6A7078', 0.9)
          ], { display: 'none' });
          return [x.load];
        },
        fx: () => {
          x.pow = g([
            path(K.starPath(9, 16, 7.5), '#FFD23F'),
            path(K.starPath(9, 9.5, 4.5), '#FFF6C8'),
            stroke('M-22 -10l-6 -3M-20 12l-6 4M20 -14l5 -5M23 8l6 3M0 -22l0 -7', '#fff', 1.8)
          ], { display: 'none' });
          return [x.pow];
        }
      };
    },
    animate(r, P) {
      const x = r.x, b = P.burst;
      K.vis(x.canBack, P.can < 0.5);
      K.vis(x.canHand, P.can >= 0.5);
      K.vis(x.load, P.load >= 0.5);
      if (P.load >= 0.5) {
        x.load.setAttribute('transform', `translate(${r2(19 + P.lx)} ${r2(-13 + P.ly)}) rotate(${r2(P.lx * 2.5)})`);
        x.load.setAttribute('opacity', r2(P.lo));
      }
      K.vis(x.pow, b >= 0);
      if (b >= 0) {
        x.pow.setAttribute('transform', `translate(46 -6) scale(${r2(0.9 + 2.1 * Math.min(1, b * 2.5))}) rotate(${r2(b * 30)})`);
        x.pow.setAttribute('opacity', r2(Math.max(0, 1 - b * b)));
      }
      x.hat.setAttribute('transform', `rotate(${r2(-9 + K.clamp(r.hair.v * 0.012, -4, 4))} 2 -33.5)`);
    }
  };

  K.defs.zippy = {
    id: 'zippy', name: 'Zippy', role: 'Dash + slide + swim', accent: '#6FD3F2', scale: 0.9,
    dims: { legU: 13.5, legL: 13.5, legW: 6.6, armU: 10.5, armL: 10, armW: 5.4, torso: 19, shY: 15.5, waist: 5.5, hip: 29.6 },
    col: { skin: '#F9D8C2', skinB: '#EBC2A8', shade: '#DDA88C', hair: '#6B4630', hairL: '#9A6E4E', eye: '#3B2A20' },
    style: { freq: 2.9, stride: 34, kick: 70, lean: 20, bounce: 3, arm: 40, elbow: 60, arms: 'back', jump: 'star', trail: 30 },
    moves: ['run', 'idle', 'jump', 'fall', 'land', 'dash', 'slide', 'swim', 'hit', 'cheer'],
    pads: { jump: 'Jump', a: 'Slide (hold)', b: 'Dash (hold)' },
    art(rig) {
      const c = this.col, H = c.hair, HL = c.hairL, x = rig.x;
      const FOOT = 'M-3.2 -1.6Q-3.8 2.6 0 2.6L6.4 2.6Q9 2.4 8 0.2Q5.2 -1.4 2.6 -2Z';
      const RUF = 'M-5.4 -17.6Q-7 -12.4 -3.6 -11.4Q-1.6 -9.4 0.6 -11Q3 -9.4 4.8 -11.6Q7.6 -13 5.6 -17.8Q0 -19.6 -5.4 -17.6Z';
      return {
        foot: (b) => [path(FOOT, b ? c.skinB : c.skin)],
        back: () => [path(RUF, '#E08FA8', { transform: 'translate(-2.5 0)' })],
        torso: () => [
          neck(c, -20, -15),
          path('M-6.5 -17Q0 -19.2 6.8 -17L7.6 -4.8Q0 -2.8 -7.4 -4.8Z', '#EE9FB6'),
          stroke('M-4.4 -17.6L-4.8 -4.4M-2.2 -18.2L-2.4 -3.8M0 -18.4L0 -3.6M2.2 -18.2L2.4 -3.8M4.4 -17.6L4.8 -4.4', '#DE85A0', 0.7),
          stroke('M-3 -18.4Q0 -16.6 3.4 -18.4', '#F9C6D4', 1.6),
          circ(1.8, -13, 0.8, '#F9C6D4'), circ(2, -9.6, 0.8, '#F9C6D4')
        ],
        skirt: () => [
          path('M-7.4 0Q0 -1.6 7.6 0L13 10.5Q9.6 13.2 6.5 11Q3.2 13.8 0 11.6Q-3.2 13.8 -6.5 11Q-9.6 13.2 -13 10.5Z', '#F6EBDA'),
          ...dots([[-6, 5.4, 1.4], [1, 7.4, 1.4], [7, 4.8, 1.4], [-1, 2.6, 1.2], [-9.6, 9, 1.2], [9.8, 9, 1.2]], '#E58FA0'),
          ...dots([[-4.4, 6.4, 0.8], [2.6, 8.2, 0.8], [8.4, 5.8, 0.8], [0.4, 3.6, 0.7]], '#8FB07C'),
          stroke('M-7.4 0Q0 -1.6 7.6 0', '#E6D6BE', 1.2)
        ],
        over: () => [path(RUF, '#F8BCCD'), stroke('M-3.8 -11.6q1 -2 0.4 -4M0.6 -11q0.6 -2.4 0 -4.8M4.8 -11.6q-0.4 -2 -0.2 -4', '#E899B1', 0.7)],
        wheel: () => {
          const arc = (a) => stroke('M11 0A11 11 0 0 1 0 11', c.skin, 5, { transform: `rotate(${a})`, opacity: 0.8 });
          const ft = (a) => path(FOOT, c.skin, { transform: `rotate(${a}) translate(0 11.5)` });
          x.spin = g([circ(0, 0, 13.5, c.skin, { opacity: 0.25 }), arc(0), arc(120), arc(240), ft(20), ft(140), ft(260)]);
          x.wheel = g([x.spin], { transform: 'translate(0 15.6)', opacity: 0 });
          return [x.wheel];
        },
        headBack: () => [
          oval(0.5, -20.5, 20.5, 19.6, H),
          ...dots([[-17, -12, 5], [-19.5, -19, 5.2], [-19, -27, 5.2], [-15, -34, 5.4], [-8.5, -39, 5.4], [0, -41, 5.4], [8.5, -40, 5.2], [15.5, -36.5, 5], [20.5, -31, 4.2]], H),
          rig.lock(g([circ(0, 2, 4.8, H), circ(-0.8, 7, 3.9, H), stroke('M-2.6 3q2.6 -3 5.2 0', HL, 1, { opacity: 0.8 })]), -13.5, -8, 0.8),
          rig.lock(g([circ(0, 2, 4.2, H), circ(0.6, 6.2, 3.3, H)]), -7.5, -4.5, 0.6)
        ],
        head: () => [
          oval(2, -19, 19.5, 18.6, c.skin),
          ...K.face(rig, { eye: c.eye, brow: H, shade: c.shade }),
          path('M-16 -10C-20 -24 -12 -39 3 -39C13 -39 20 -34 21.5 -27C16 -31 9 -33 3 -31C-3 -29 -6 -24 -6.5 -18C-7 -14 -9 -10 -12 -8.5C-14 -8 -15.5 -8.5 -16 -10Z', H),
          ...dots([[16, -31.6, 2.9], [10, -33, 3.1], [4, -32, 3.2], [-2, -29, 3.2], [-5.6, -23.6, 3], [-7.4, -18, 2.8], [-11.5, -11, 3.3]], H),
          stroke('M-12 -30q3 -4 6 -1q1 3 -2 3M-2 -36q3 -3 6 0q0 3 -3 2.5M8 -36.5q3 -2.5 5.5 0.5M-14.5 -20q2 -3.5 5 -1', HL, 1.1, { opacity: 0.85 }),
          stroke('M-15 -35q-6 -2 -5 -7q2 -3 4 0M-3 -41.5q-2 -6 3 -7q3 0 2 3M-20.5 -23q-5 0 -5 -4q1 -3 3 -1M12 -40q3 -5 7 -3M-17 -9q-5 2 -4 6', H, 1, { opacity: 0.9 }),
          ...K.ear(c, true)
        ],
        fxBack: () => {
          x.streaks = [-58, -38, -16].map((y, i) => el('line', { x1: -30, x2: -62 - i * 6, y1: y, y2: y, stroke: '#fff', 'stroke-width': 2.2 - i * 0.4, 'stroke-linecap': 'round', opacity: 0 }));
          x.puffs = [0, 1, 2].map(() => circ(0, 0, 4, '#EDE6DA', { opacity: 0 }));
          return [...x.streaks, ...x.puffs];
        },
        fx: () => {
          x.wave = stroke('M-64 -5q3 -4 6 0' + 't6 0'.repeat(20), '#BFEFFF', 2);
          x.drops = [0, 1, 2, 3].map(() => circ(0, 0, 1.8, '#BFEFFF'));
          x.water = g([rect(-52, -5, 104, 10, '#4CC3F0', { rx: 4, opacity: 0.38 }), x.wave, ...x.drops], { opacity: 0 });
          x.birdWing = path('M-2 0Q-5 -9 3 -6.5Q3.5 -2 -2 0Z', '#5E4530');
          x.bird = g([
            path('M-5 -1L-12 -3.5L-11 1Z', '#6B4E36'),
            oval(0, 0, 6.2, 4.6, '#8E6B4A'), oval(1.2, 1.6, 4.4, 2.8, '#E2D0B4'),
            circ(5.2, -3, 3.5, '#7B5A3D'), circ(5.9, -1.9, 1.7, '#EFE3CF'), circ(6.4, -3.7, 0.75, '#1E1410'),
            path('M8.2 -3.6L11 -2.7L8.2 -1.8Z', '#E3A22F'),
            path('M3.2 -5.6Q5.4 -7.4 7.8 -5.4Q5.4 -5.2 3.2 -5.6Z', '#5B3B26'),
            x.birdWing
          ]);
          return [x.water, x.bird];
        }
      };
    },
    animate(r, P, t) {
      const x = r.x, w = P.wheel;
      r.n.legs.setAttribute('opacity', r2(1 - w));
      x.wheel.setAttribute('opacity', r2(w));
      if (w > 0.01) x.spin.setAttribute('transform', `rotate(${r2((t * 1400) % 360)})`);
      x.streaks.forEach((s, i) => {
        const u = (t * 3.2 + i * 0.37) % 1;
        s.setAttribute('transform', `translate(${r2(-u * 46)} 0)`);
        s.setAttribute('opacity', r2(P.streak * Math.sin(Math.PI * u) * 0.8));
      });
      x.puffs.forEach((s, i) => {
        const u = (t * 2.4 + i / 3) % 1;
        s.setAttribute('transform', `translate(${r2(-22 - u * 34)} ${r2(-3 - u * 9)}) scale(${r2(0.5 + u * 1.3)})`);
        s.setAttribute('opacity', r2(P.dust * (1 - u) * 0.8));
      });
      x.water.setAttribute('opacity', r2(P.splash));
      if (P.splash > 0.01) {
        x.wave.setAttribute('transform', `translate(${r2((t * 40) % 12)} 0)`);
        x.drops.forEach((s, i) => {
          const u = (t * 2.2 + i / 4) % 1;
          s.setAttribute('transform', `translate(${r2(-26 - u * 16 - i * 2)} ${r2(-9 - 24 * Math.sin(Math.PI * u))})`);
        });
      }
      x.bird.setAttribute('transform', `translate(${r2(-36 + 3 * Math.sin(t * 2.3))} ${r2(-90 + 4 * Math.sin(t * 5))}) scale(1.3)`);
      x.birdWing.setAttribute('transform', `translate(-1 -1) scale(1 ${r2(Math.cos(t * 26))})`);
    }
  };
})();

