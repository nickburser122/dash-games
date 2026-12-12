(function (root) {
  const TW = 1600;
  const r1 = (v) => Math.round(v * 10) / 10;
  const f = (s, ...v) => s.reduce((a, c, i) => a + c + (i < v.length ? (typeof v[i] === 'number' ? r1(v[i]) : v[i]) : ''), '');

  function rng(seed) {
    let a = seed >>> 0;
    const next = function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    next.state = () => a;
    return next;
  }

  const speedAt = (x) => 520 + 185 * (1 - Math.exp(-x / 16500));

  const P = {
    box: (x, y, w, h) => f`M${x} ${y}h${w}v${h}h${-w}Z`,
    circ: (x, y, r) => f`M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`,
    pill: (x, y, w, r) => f`M${x} ${y}h${w}a${r} ${r} 0 0 1 0 ${2 * r}h${-w}a${r} ${r} 0 0 1 0 ${-2 * r}Z`,
    ridge(r, base, amp, step, sharp) {
      const pts = [];
      for (let x = 0; x <= TW; x += step) pts.push([x, -(base + amp * r())]);
      pts[pts.length - 1][1] = pts[0][1];
      let d = f`M0 60L0 ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i - 1], q = pts[i];
        d += sharp ? f`L${q[0]} ${q[1]}` : f`Q${p[0]} ${p[1]} ${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2}`;
      }
      return d + f`L${TW} ${pts[0][1]}L${TW} 60Z`;
    },
    tree(r, x, h, s) {
      let d = P.box(x - 3 * s, -h, 6 * s, h + 30);
      for (let i = 0; i < 5; i++) d += P.circ(x + (r() - 0.5) * 46 * s, -h - r() * 26 * s, (15 + r() * 11) * s);
      return d;
    },
    palm(r, x, h, s) {
      const tx = x + (r() - 0.5) * 36 * s;
      let d = f`M${x - 4 * s} 30Q${x - 3 * s} ${-h / 2} ${tx - 2.5 * s} ${-h}L${tx + 2.5 * s} ${-h}Q${x + 5 * s} ${-h / 2} ${x + 5 * s} 30Z`;
      for (let i = 0; i < 7; i++) {
        const a = Math.PI * (1.04 + (i / 6) * 0.92), L = (44 + r() * 24) * s;
        const ux = Math.cos(a), uy = Math.sin(a), w = 7 * s;
        const ex = tx + ux * L, ey = -h + uy * L * 0.7 + Math.abs(ux) * L * 0.45;
        const mx = tx + ux * L * 0.5, my = -h + uy * L * 0.8 - 4 * s;
        d += f`M${tx} ${-h}Q${mx + uy * w} ${my - ux * w} ${ex} ${ey}Q${mx - uy * w} ${my + ux * w} ${tx} ${-h}Z`;
      }
      return d;
    },
    crane(r, x, h) {
      const arm = 70 + r() * 70, dir = r() < 0.5 ? -1 : 1, drop = 30 + r() * 60, hx = x + dir * (arm - 10);
      return P.box(x - 4, -h, 8, h + 30) + P.box(dir > 0 ? x - 26 : x - arm, -h - 8, arm + 26, 8) + f`M${x - 6} ${-h - 8}L${x} ${-h - 34}L${x + 6} ${-h - 8}Z` + P.box(hx - 1, -h, 2, drop) + P.box(hx - 8, -h + drop, 16, 11);
    },
    pile(r, x, w, h) {
      let d = f`M${x - w / 2} 30L${x - w / 2} 0`;
      for (let i = 1; i < 8; i++) {
        const t = i / 8;
        d += f`L${x - w / 2 + w * t + (r() - 0.5) * w * 0.07} ${-h * Math.sin(Math.PI * t) * (0.6 + 0.4 * r())}`;
      }
      return d + f`L${x + w / 2} 0L${x + w / 2} 30Z`;
    },
    tower(r, x, w, h, lit) {
      let d = P.box(x, -h, w, h + 30), e = '';
      if (r() < 0.5) d += P.box(x + w * 0.5 - 1.5, -h - 16 - r() * 26, 3, 30);
      else if (r() < 0.5) d += P.box(x + 4, -h - 9, w * 0.4, 12);
      for (let wy = -h + 9; wy < -16; wy += 15) for (let wx = x + 6; wx < x + w - 9; wx += 12) if (r() < lit) e += P.box(wx, wy, 6, 8);
      return [d, e];
    },
    mesa: (r, x, w, h) => f`M${x - w / 2 - h * 0.3} 30L${x - w / 2} ${-h}L${x - w * 0.08} ${-h}L${x + w * 0.02} ${-h * 0.82}L${x + w / 2} ${-h * 0.82}L${x + w / 2 + h * 0.28} 30Z`,
    cactus(r, x, h, s) {
      const w = 6 * s, ay = -h * (0.35 + r() * 0.2), by = -h * (0.45 + r() * 0.2), q = w * 0.6;
      return f`M${x - w} 30V${-h + w}a${w} ${w} 0 0 1 ${2 * w} 0V30Z` +
        f`M${x - w} ${ay}h${-2 * w}v${-2.4 * w}a${q} ${q} 0 0 1 ${2 * q} 0v${1.2 * w}h${0.8 * w}v${1.2 * w}Z` +
        f`M${x + w} ${by}v${-1.2 * w}h${0.8 * w}v${-1.2 * w}a${q} ${q} 0 0 1 ${2 * q} 0v${2.4 * w}Z`;
    },
    cloud: (x, y, s) => P.circ(x, y, 15 * s) + P.circ(x + 19 * s, y - 9 * s, 20 * s) + P.circ(x + 42 * s, y - s, 16 * s) + P.pill(x, y - s, 42 * s, 8 * s),
    reed: (x, h) => P.box(x - 1, -h, 2, h + 30) + P.box(x - 3, -h - 16, 6, 18),
    shroom: (x, h, s) => P.box(x - 3 * s, -h, 6 * s, h + 30) + f`M${x - 13 * s} ${-h}a${13 * s} ${11 * s} 0 0 1 ${26 * s} 0Z`,
    lamp: (x, h) => [P.box(x - 2, -h, 4, h + 30) + P.box(x - 2, -h, 24, 4), P.circ(x + 20, -h + 9, 6)]
  };

  function aurora(seed, stars) {
    const random = rng(seed ^ 3917);
    let peaks = '', snow = '', forest = '', ice = '', facets = '', frost = '';
    for (let i = 0; i < 8; i++) {
      const x = 100 + 200 * i, y = -155 - random() * 152;
      peaks += f`M${x-178} 5L${x-55} ${y+73}L${x} ${y}L${x+61} ${y+95}L${x+77} ${y+90}L${x+175} 5Z`;
      snow += f`M${x-54} ${y+72}L${x} ${y}l47 73 -32 -22 -9 20 -15 -31 -13 20 -5 -8Z`;
    }
    for (let i = 0; i < 40; i++) {
      const x = i*40+20, h = 58+random()*103;
      forest += f`M${x} ${-h}l-18 39 10 -4 -23 40 14 -5 -19 37 30 -7V12h12V${100-h}l30 7 -19 -37 14 5 -23 -40 10 4Z`;
      frost += f`M${x} ${-h}l-16 35 13 -11 5 6 3 -10 9 9Z`;
    }
    for (let i = 0; i < 7; i++) {
      const base = 95+i*229;
      for (let j = -1; j < 2; j++) {
        const x = base+j*28, tip = x+j*32, y = -(j ? 35 : 84)-random()*60;
        ice += f`M${x-18} 8L${tip-17} ${y+24}L${tip} ${y}L${tip+17} ${y+24}L${x+18} 8Z`;
        facets += f`M${x-15} -2L${tip-14} ${y+24}L${tip} ${y+4}L${tip-3} ${y+29}Z M${tip-2} ${y+6}l15 19 -14 -6Z`;
      }
    }
    const veil = 'M0 -346Q180 -225 400 -344T800 -347T1200 -330Q1400 -465 1600 -346V-312Q1400 -417 1200 -277T800 -306T400 -258Q180 -182 0 -312Z';
    return {
      sky:['#13134e','#406ac3','#8effef'], sun:{x:.32,y:-245,r:51,c:'#fffbdc',g:'#74ffed',moon:1}, ground:['#c4ffff','#3667a7','#192556'], amb:'#dbffff',
      layers:[
        {f:.016,c:'#faffff',d:stars,c2:'#75ffcf',d2:veil,o:.68},
        {f:.095,c:'#6367b9',d:peaks,c2:'#dfdfff',d2:snow},
        {f:.26,c:'#244e89',d:P.ridge(random,39,27,64)+forest,c2:'#7bbbea',d2:frost},
        {f:.56,c:'#172354',d:P.ridge(random,7,10,50)+ice,c2:'#5fe6fd',d2:facets}
      ]
    };
  }

  function caldera(seed,stars) {
    const r=rng(seed ^ 4352);
    let cones='',lava='',arches='',lights='',rocks='',cracks='';
    for(let x=160;x<TW;x+=320){
      const h=155+r()*150;
      cones+=f`M${x-190} 0l158 ${-h}h64l158 ${h}Z`;
      lava+=f`M${x-32} ${-h}h64l36 60-37-35 17 61-42-62-23 35 3-38-60 67Z`;
      for(let j=0;j<11;j++)lava+=P.circ(x+r()*92-46,-h-10-r()*91,1+r()*4);
    }
    for(let x=0;x<TW;x+=200){
      const h=90+r()*105;
      arches+=f`M${x} 10v${-h}h48l22 21h80l16-21h34v${h}h-40v${55-h}q-60-55-120 0v${h-55}Z`;
      lights+=f`M${x+51} ${-h+18}l19 3h80l-14 12h-20l-5 42-6-42H${x+72}Z`;
    }
    for(let x=0;x<TW;x+=40){
      const h=14+75*Math.pow(Math.cos(x*.012),4)+r()*27;
      rocks+=f`M${x} 20v${-h-20}l24-8 16 10V20Z`;
      cracks+=f`M${x} ${-h}l24-8 14 10-15-3-6 12-1-10Z`;
    }
    return {sky:['#220f4d','#b02462','#ff913d'],sun:{x:.64,y:-263,r:53,c:'#fff293',g:'#ff6023'},ground:['#ffaf27','#6a214e','#260f31'],amb:'#ffdf52',layers:[
      {f:.02,c:'#ffd391',d:stars},{f:.11,c:'#ad3654',d:cones,c2:'#ffc637',d2:lava},
      {f:.29,c:'#672450',d:arches,c2:'#ff7736',d2:lights},{f:.59,c:'#321434',d:rocks,c2:'#ff5038',d2:cracks}
    ]};
  }

  function scene(seed) {
    const r = rng(seed || 7), R = (a, b) => a + (b - a) * r();
    const each = (n, fn) => {
      let d = '';
      for (let i = 0; i < n; i++) d += fn(((i + 0.15 + 0.7 * r()) * TW) / n, i);
      return d;
    };
    const pair = (n, fn) => {
      const o = ['', ''];
      for (let i = 0; i < n; i++) {
        const p = fn(((i + 0.15 + 0.7 * r()) * TW) / n, i);
        o[0] += p[0];
        o[1] += p[1];
      }
      return o;
    };
    const t1 = pair(15, (x) => P.tower(r, x, R(50, 90), R(120, 300), 0.45));
    const t2 = pair(10, (x) => P.tower(r, x, R(60, 110), R(70, 190), 0.3));
    const lp = pair(6, (x) => P.lamp(x, R(110, 150)));
    let stars = '';
    for (let i = 0; i < 90; i++) stars += P.circ(R(0, TW), -R(90, 1100), R(0.8, 2.2));
    return {
      biomes: [
        {
          sky: ['#3a1a5e', '#e2526f', '#ffc46b'], sun: { x: 0.7, y: -105, r: 74, c: '#fff0a6', g: '#ff8f4f' }, ground: ['#f39237', '#6f2f36', '#4d1f2c'], amb: '#ffe08a',
          layers: [
            { f: 0.03, c: '#ffab8f', o: 0.6, d: each(7, (x) => P.pill(x, -R(230, 520), R(110, 260), R(7, 13))) },
            { f: 0.1, c: '#b04f76', d: P.ridge(r, 80, 120, 100) + each(3, (x) => P.crane(r, x, R(220, 300))) },
            { f: 0.27, c: '#77305f', d: P.ridge(r, 34, 46, 40, 1) + each(7, (x) => P.palm(r, x, R(110, 180), 1)) + each(4, (x) => P.pile(r, x, R(140, 240), R(60, 110))) },
            { f: 0.6, c: '#3c1b47', d: P.ridge(r, 5, 12, 50) + each(4, (x) => P.palm(r, x, R(180, 260), 1.6)) + each(4, (x) => P.pile(r, x, R(90, 170), R(36, 70)) + P.circ(x + 70, -15, 15)) }
          ]
        },
        {
          ...aurora(seed, stars)
        },
        caldera(seed,stars),
        {
          sky: ['#1f7f93', '#86e0c0', '#f4ffd4'], sun: { x: 0.3, y: -300, r: 46, c: '#ffffe6', g: '#eaffb0' }, ground: ['#93d653', '#2c6a47', '#1c4a37'], amb: '#f2ff8a',
          layers: [
            { f: 0.03, c: '#ffffff', o: 0.45, d: each(6, (x) => P.pill(x, -R(140, 420), R(180, 380), R(10, 18))) },
            { f: 0.1, c: '#62c4a6', d: P.ridge(r, 120, 40, 80) + each(26, (x) => P.circ(x, -R(130, 200), R(30, 55))) },
            { f: 0.27, c: '#389a80', d: P.ridge(r, 22, 22, 80) + each(11, (x) => P.tree(r, x, R(100, 180), 1.3)) },
            { f: 0.6, c: '#1b5d55', d: P.ridge(r, 4, 10, 50) + each(4, (x) => P.tree(r, x, R(200, 280), 2.1)) + each(16, (x) => P.reed(x, R(40, 80))) + each(6, (x) => P.shroom(x, R(18, 40), R(0.9, 1.6))) }
          ]
        },
        {
          sky: ['#0a0622', '#3a1566', '#ff4d8d'], sun: { x: 0.74, y: -330, r: 42, c: '#fff7d6', g: '#9a7bff', moon: 1 }, ground: ['#35e0ff', '#1d1039', '#120a27'], amb: '#ff86dc',
          layers: [
            { f: 0.01, c: '#ffffff', o: 0.9, d: stars },
            { f: 0.1, c: '#43217c', d: P.box(0, -44, TW, 80) + t1[0], c2: '#ffd166', d2: t1[1] },
            { f: 0.27, c: '#2a1356', d: P.box(0, -20, TW, 60) + t2[0] + each(3, (x) => P.crane(r, x, R(200, 280))), c2: '#4af2ff', d2: t2[1] },
            { f: 0.6, c: '#130a2e', d: P.ridge(r, 5, 10, 50) + each(5, (x) => P.pile(r, x, R(110, 200), R(40, 80))) + lp[0], c2: '#ff6bd6', d2: lp[1] }
          ]
        },
        {
          sky: ['#1b86dc', '#7ccfff', '#fff2c2'], sun: { x: 0.5, y: -340, r: 38, c: '#ffffff', g: '#fff3a0' }, ground: ['#ffd65c', '#cc7630', '#9c5025'], amb: '#ffffff',
          layers: [
            { f: 0.04, c: '#ffffff', o: 0.92, d: each(6, (x) => P.cloud(x, -R(200, 480), R(1, 2.2))) },
            { f: 0.1, c: '#f4b274', d: P.ridge(r, 30, 30, 200) + each(5, (x) => P.mesa(r, x, R(140, 260), R(110, 220))) },
            { f: 0.27, c: '#de8447', d: P.ridge(r, 26, 40, 100) + each(7, (x) => P.cactus(r, x, R(70, 120), 1)) + each(3, (x) => P.pile(r, x, R(140, 220), R(50, 90))) },
            { f: 0.6, c: '#a44e2d', d: P.ridge(r, 5, 10, 50) + each(4, (x) => P.cactus(r, x, R(130, 200), 2)) + each(4, (x) => P.pile(r, x, R(80, 150), R(30, 60)) + P.circ(x - 60, -14, 14)) }
          ]
        }
      ],
      ground: {
        tuft: each(50, (x) => f`M${x - 6} 2Q${x - 3} ${-R(4, 10)} ${x} 2Q${x + 3} ${-R(5, 12)} ${x + 6} 2Z`),
        det: each(34, (x) => P.pill(x, R(24, 330), R(12, 46), R(2.5, 5)))
      },
      fore: each(8, (x) => P.pile(r, x, R(150, 320), R(34, 78))) + each(30, (x) => f`M${x - 9} 30Q${x - 4} ${-R(30, 70)} ${x + R(-14, 14)} ${-R(50, 96)}Q${x + 3} ${-R(20, 50)} ${x + 9} 30Z`)
    };
  }

  const decks = [['wreck','parade','tunnel','rocket','launch','gang'],['glide','skate','skate','glide','launch','frost'],['flare','charge','switchback','launch','charge','flare'],['skyway','frog','pool','launch','tunnel','frog'],['tunnel','swarm','wreck','skyway','parade','rain'],['tires','frog','launch','parade','wreck','bed']];
  const TUT = ['duo','charge','parade','tunnel','flare','wreck','roller','spring'];
  const MIX = ['charge','flare','roller','switchback','barrel', 'bot', 'wall', 'pipe', 'pit', 'pool', 'twin', 'rock', 'coins', 'wall', 'pipe', 'pit', 'duo', 'drop', 'rocket', 'rocket', 'rain', 'spike', 'spike', 'bed', 'tire', 'tires', 'drone', 'swarm', 'gang', 'spring'];

  function Gen(seed, state) {
    if (state) {
      this.r = rng(state.a);
      this.x = state.x;
      this.n = state.n;
      this.prev = state.prev;
      this.heart = state.heart;
      this.star = state.star;
      this.iceIntro = state.iceIntro;
      return;
    }
    this.r = rng(seed);
    this.x = 800;
    this.n = 0;
    this.prev = '';
    this.heart = 12;
    this.star = 4;
  }

  Gen.prototype.more = function (until) {
    const out = [];
    while (this.x < until) this.step(out);
    out.sort((a, b) => a.x - b.x);
    const { x, n, prev, heart, star } = this;
    return { items: out, end: x, state: { x, n, prev, heart, star, iceIntro: this.iceIntro, a: this.r.state() } };
  };

  Gen.prototype.step = function (out) {
    const r = this.r, x = this.x, v = speedAt(x), hard = Math.min(1, this.n / 28);
    let k = this.n < TUT.length ? TUT[this.n] : MIX[(r() * MIX.length) | 0];
    if (this.n >= TUT.length && k === this.prev) k = MIX[(r() * MIX.length) | 0];
    if (this.n >= TUT.length && r()<.68) {
      const deck = decks[Math.floor(x/7600)%decks.length];
      k = deck[Math.floor(r()*deck.length)];
      if(k===this.prev) k = r()<.5?'twin':'duo';
    }
    if (x >= 7600 && x < 15200 && !this.iceIntro) {
      k = 'frost';
      this.iceIntro = true;
    }
    if(Math.floor(x/7600)%6===2 && x%7600<1500) k='switchback';
    this.prev = k;
    this.n++;
    const put = (kind, px, a) => out.push(Object.assign({ k: kind, x: Math.round(px) }, a));
    const arc = (ox) => {
      for (const t of [0.117, 0.208, 0.306, 0.4, 0.492]) put('coin', ox + (t - 0.306) * v, { y: Math.round(38 + 396 * t - 648 * t * t) });
    };
    const row = (from, to, y) => {
      for (let cx = from; cx <= to; cx += 38) put('coin', cx, { y });
    };
    let len = 0;
    if (--this.heart <= 0) {
      this.heart = 14 + ((r() * 10) | 0);
      put('heart', x - v * 0.3, { y: 92 });
    }
    if (--this.star <= 0) {
      this.star = 8 + ((r() * 4) | 0);
      put('star', x - v * 0.42, { y: 60 });
    }
    if(['charge','flare','roller','switchback'].includes(k)){
      const pack=k==='switchback'?['charge','flare','roller']:[k];
      pack.forEach((beast,i)=>{
        const at=x+i*v*1.04;
        put('bot',at+(beast==='charge'?75:beast==='flare'?47:92),{beast});
        if(beast==='flare')row(at-v*.23,at+v*.25,16);
        else arc(at);
      });
      len=v*(.36+(pack.length-1)*1.04);
    } else if (k === 'frost' || k === 'skate' || k === 'glide') {
      if (k !== 'glide') {
        put('bot', x + 86, { frost: 'crab' });
        arc(x);
        len = .55*v;
      }
      if (k !== 'skate') {
        const at = x + (k === 'frost' ? 1.4*v : 0);
        put('bot', at + 85, { frost: 'owl' });
        row(at - .26*v, at + .32*v, 15);
        len = at - x + .5*v;
      }
    } else if (k === 'launch') {
      put('spring',x);
      put('pit',x+.13*v,{w:Math.round(.65*v)});
      for(let i=1;i<11;i++){const t=i*.09;put('coin',x+v*t,{y:Math.round(38+640*t-648*t*t)});}
      put('barrel',x+v*1.46);arc(x+v*1.46);len=v*1.58;
    } else if(k==='tunnel') {
      const w=Math.round(.45*v);
      put('pipe',x,{w});row(x+22,x+w,14);
      put('spike',x+v*.93,{w:88});arc(x+v*.93);
      put('drone',x+1.94*v);row(x+1.5*v,x+1.92*v,14);len=2*v;
    } else if(k==='parade') {
      for(let i=0;i<4;i++)put('bot',x+120+i*88,{goof:1});
      for(let i=0;i<9;i++)put('coin',x+i*45,{y:Math.round(64+67*Math.sin(i*Math.PI/8))});
      len=470;
    } else if(k==='frog') {
      for(let i=0;i<3;i++)put('bot',x+120+i*v*.69,{goof:2});
      row(x,x+1.5*v,16);len=1.56*v;
    } else if(k==='skyway') {
      const w=Math.round(v*1.28);put('pool',x,{w});row(x+20,x+w,14);
      for(let i=0;i<12;i++)put('coin',x+i*w/12,{y:Math.round(93+62*Math.sin(i*Math.PI/12))});
      put('tire',x+w+v*.81);len=w+v*.86;
    } else if(k==='wreck') {
      put('rock',x);put('wall',x+v*.89);put('bot',x+v*1.43,{goof:1});put('wall',x+v*1.82);
      row(x+v*1.93,x+v*2.26,32);len=v*2.26;
    } else if (k === 'coins') {
      row(x, x + 228, 30);
      arc(x + 228 + v * 0.45);
      len = 228 + v * 0.75;
    } else if (k === 'barrel') {
      put('barrel', x);
      arc(x);
      len = 30;
    } else if (k === 'twin') {
      put('barrel', x);
      arc(x);
      put('barrel', x + v * 0.8);
      arc(x + v * 0.8);
      len = v * 0.8 + 30;
    } else if (k === 'bot') {
      put('bot', x + 80);
      len = 110;
    } else if (k === 'duo') {
      put('bot', x + 60);
      put('barrel', x + v * 0.9);
      arc(x + v * 0.9);
      len = v * 0.9 + 30;
    } else if (k === 'wall') {
      put('wall', x + 23);
      row(x + 90, x + 204, 30);
      len = 230;
    } else if (k === 'pipe') {
      const w = Math.round(90 + r() * (60 + 110 * hard));
      put('pipe', x, { w });
      row(x + 16, x + w - 10, 14);
      len = w;
    } else if (k === 'pit') {
      const w = Math.round(v * (0.8 + 0.2 * hard * r()));
      put('pit', x, { w });
      for (let i = 0; i < 6; i++) {
        const t = (i + 0.5) / 6;
        put('coin', x + w * t, { y: Math.round(72 + 44 * Math.sin(Math.PI * t)) });
      }
      len = w;
    } else if (k === 'pool') {
      const w = Math.round(v * (1.1 + 0.7 * r()));
      put('pool', x, { w });
      row(x + 40, x + w - 40, 12);
      len = w;
    } else if (k === 'drop') {
      put('drop', x);
      arc(x);
      len = 30;
    } else if (k === 'rain') {
      put('drop', x);
      arc(x);
      put('drop', x + v);
      arc(x + v);
      len = v + 30;
    } else if (k === 'spike') {
      const w = Math.round(60 + 46 * r());
      put('spike', x + w / 2, { w });
      arc(x + w / 2);
      len = w;
    } else if (k === 'bed') {
      const w = Math.round(v * (0.55 + 0.15 * r()));
      put('bed', x + w / 2, { w });
      for (let i = 0; i < 6; i++) put('coin', x + (w * (i + 0.5)) / 6, { y: Math.round(84 + 40 * Math.sin((Math.PI * (i + 0.5)) / 6)) });
      len = w;
    } else if (k === 'tire' || k === 'tires') {
      put('tire', x + 70);
      if (k === 'tires') put('tire', x + 70 + v * 0.75);
      len = k === 'tires' ? v * 0.75 + 100 : 100;
    } else if (k === 'drone' || k === 'swarm') {
      const n = k === 'swarm' ? 3 : 1;
      for (let i = 0; i < n; i++) put('drone', x + 130 + i * 95);
      row(x + 60, x + 60 + n * 76, 14);
      len = 140 + n * 95;
    } else if (k === 'gang') {
      for (let i = 0; i < 3; i++) put('bot', x + 70 + i * 78);
      len = 300;
    } else if (k === 'spring') {
      put('spring', x);
      for (const t of [0.2, 0.32, 0.44, 0.56, 0.68, 0.8]) put('coin', x + v * t, { y: Math.round(38 + 640 * t - 648 * t * t) });
      len = v * 0.95;
    } else if (k === 'rocket') {
      put('rocket', x + 350);
      len = 260;
    } else {
      put('rock', x);
      if (r() < 0.6) put('wall', x + v * 1.05 + 23);
      else put('bot', x + v * 1.3);
      len = v * 1.05 + 60;
    }
    this.x = x + len + v * (0.85 - 0.18 * hard) + r() * v * 0.13;
  };

  root.SD = { TW, rng, speedAt, scene, Gen };

  if (typeof document === 'undefined') {
    root.onmessage = function (e) {
      const m = e.data;
      if (m.t === 'scene') root.postMessage({ id: m.id, data: scene(m.seed) });
      else if (m.t === 'more') root.postMessage({ id: m.id, data: new Gen(m.seed, m.state).more(m.until) });
    };
  }
})(self);

