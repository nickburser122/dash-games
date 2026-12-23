W.ENEMIES = {
  torch: 'torch', bonk: 'hammer', crab: 'squeeze', puffer: 'balloon', cloud: 'zap',
  pin: 'flat', penguin: 'ice', toaster: 'torch', bat: 'steal', sheep: 'steal', chicken: 'egg'
};
W.THIEVES = { bat: 1, sheep: 1 };
W.SIZE = {
  spikes: [34, 38], torch: [44, 78], bonk: [62, 72], crab: [66, 58], puffer: [56, 54], cloud: [68, 60],
  piano: [118, 126], anvil: [64, 48], roller: [54, 54], rake: [46, 14],
  pin: [56, 84], penguin: [66, 46], toaster: [58, 56], bat: [58, 40], sheep: [72, 54], chicken: [54, 62], egg: [30, 36],
  goose: [78, 44], clock: [58, 58], shelf: [260, 30], sweeper: [66, 66], shark: [58, 46], crouton: [60, 44],
  pad: [84, 26], rocket: [120, 60], banana: [40, 20]
};
W.PICKUPS = { cup: 1, mega: 1, bean: 1, gift: 1 };
W.PROPS = { pad: 1, rocket: 1, banana: 1 };
W.ZONES = ['THE KITCHEN', 'COFFEE WORKS', 'SUNNY MESA', 'TEACUP TOWN', 'MIDNIGHT WOODS', 'PANCAKE PEAKS', 'SNOOZE CLOUDS'];
W.FOLK = [
  ['pin', 'toaster', 'crab', 'chicken'],
  ['bonk', 'toaster', 'cloud', 'bat'],
  ['torch', 'puffer', 'chicken', 'bonk'],
  ['crab', 'cloud', 'bat', 'pin'],
  ['bat', 'puffer', 'penguin', 'torch'],
  ['pin', 'chicken', 'penguin', 'toaster'],
  ['sheep', 'cloud', 'penguin', 'bat', 'sheep']
];
W.CLINGERS = ['torch', 'bonk', 'crab', 'puffer', 'cloud'];
W.CUP = 12;
W.MEGA = 28;
W.ZONE = 15000;
W.zoneAt = x => Math.floor(Math.max(0, x) / W.ZONE) % W.ZONES.length;
W.speedAt = d => W.lerp(455, 760, 1 - Math.exp(-Math.max(0, d) / 70000));
W.hardAt = d => 1 - Math.exp(-Math.max(0, d) / 52000);
W.drainAt = d => 2.7 + 2.1 * W.hardAt(d);
W.fallAt = d => W.lerp(560, 700, W.hardAt(d));

W.shuffle = list => {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = W.ri(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

W.World = class {
  constructor() {
    this.segs = [];
    this.ents = [];
    this.spots = [];
    this.chases = [];
    this.x = -1600;
    this.y = 0;
    this.home = 0;
    this.owed = 14;
    this.setT = 0;
    this.giftT = 0;
    this.climbed = false;
    this.cliffT = 0;
    this.chaseUntil = 0;
    this.last = '';
    this.script = ['spikes', 'cups', 'enemy', 'gap', 'flight', 'enemy', 'gift', 'spikes', 'plunge'];
    this.bag = [];
    this.bagZone = -1;
    this.sets = W.shuffle(['chase', 'surf', 'bounce', 'shaft']);
    this.flat(2350);
  }

  flat(len) {
    const s = this.segs[this.segs.length - 1];
    const zone = W.zoneAt(this.x);
    if (s && !s.soup && !s.surf && !s.sky && !s.plunge && s.y === this.y && s.zone === zone) s.x1 += len;
    else this.segs.push({ x0: this.x, x1: this.x + len, y: this.y, zone });
    this.x += len;
    return this.segs[this.segs.length - 1];
  }

  soup(len) {
    this.segs.push({ x0: this.x, x1: this.x + len, y: this.y + 170, zone: W.zoneAt(this.x), soup: true });
    this.x += len;
  }

  ent(k, x, y, o = {}) {
    const [w, h] = W.SIZE[k] || [40, 40];
    const off = k === 'piano' ? 66 : k === 'puffer' ? 26 : 0;
    const e = Object.assign({ k, x, y, w, h, off, side: 0, t: W.rand(0, 5), act: 0, rot: 0, near: 9999, zone: W.zoneAt(x) }, o);
    this.ents.push(e);
    return e;
  }

  spot(x, y) { this.spots.push([x, y]); }

  trail(x, len, h, n = 5, chance = 0.5) {
    if (Math.random() > chance) return;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      this.ent('bean', x + (u - 0.5) * len, this.y - 52 - Math.sin(u * Math.PI) * h);
    }
  }

  foe(simple) {
    const zone = W.zoneAt(this.x);
    if (zone !== this.bagZone) {
      this.bagZone = zone;
      this.bag = [];
    }
    let k;
    do {
      if (!this.bag.length) this.bag = W.shuffle(W.FOLK[zone]);
      k = this.bag.pop();
    } while (simple && k === 'chicken');
    return k;
  }

  nextSet() {
    if (!this.sets.length) this.sets = W.shuffle(['flight', 'plunge', 'chase', 'surf', 'bounce', 'shaft']);
    const k = this.sets.pop();
    if (k === 'shaft' && this.climbed) {
      this.sets.unshift(k);
      return 'cliff';
    }
    return k;
  }

  next() {
    const x0 = this.x, y0 = this.y;
    this.S = W.speedAt(this.x);
    this.d = W.hardAt(this.x);
    this.J = this.S * 0.7;
    this.rest = this.S * (W.lerp(0.95, 0.5, this.d) + W.rand(0, 0.28));
    let k, set = false;
    if (this.script.length) k = this.script.shift();
    else if (this.chaseUntil) k = this.x < this.chaseUntil ? W.pick(['spikes', 'gap', 'rake', 'roller', 'anvil']) : 'peel';
    else if (this.setT > 11) k = this.nextSet();
    else if (this.climbed && this.cliffT > 6) k = 'cliff';
    else if (this.giftT > 22) k = 'gift';
    else {
      const list = ['spikes', 'gap', 'enemy', 'enemy', 'enemy', 'cups', 'steps', 'rake', 'piano', 'anvil', 'roller'];
      if (this.d > 0.12) list.push('islands', 'gap', 'enemy');
      if (this.d > 0.25) list.push('combo', 'combo', 'islands');
      do k = W.pick(list); while (k === this.last);
    }
    set = ['flight', 'plunge', 'chase', 'surf', 'bounce', 'shaft', 'peel'].includes(k);
    this.last = k;
    this[k]();
    const rise = k === 'shaft' ? Math.abs(y0 - this.y) / this.S : k === 'plunge' ? Math.abs(y0 - this.y) / W.fallAt(this.x) : 0;
    const secs = (this.x - x0) / this.S + rise;
    this.owed = Math.min(38, this.owed + secs * W.drainAt(this.x) * W.lerp(1.3, 0.76, this.d));
    this.setT = set ? 0 : this.setT + secs;
    this.cliffT += secs;
    this.giftT += secs;
    this.serve();
  }

  serve() {
    const list = W.shuffle(this.spots);
    this.spots = [];
    while (list.length && this.owed >= W.CUP) {
      let [x, y] = list.pop();
      const ground = this.at(x);
      if (x < 13000 && !ground.soup && !ground.sky && !ground.plunge && y < ground.y - 120 && y > ground.y - 230 && !this.ents.some(e => !W.PICKUPS[e.k] && Math.abs(e.x - x) < 130)) y = ground.y - 60;
      const mega = this.owed > W.MEGA && Math.random() < 0.3;
      this.ent(mega ? 'mega' : 'cup', x, y);
      this.owed -= mega ? W.MEGA : W.CUP;
    }
  }

  spikes() {
    this.flat(this.rest);
    const n = this.d < 0.12 ? 1 : this.d < 0.4 ? W.ri(1, 2) : W.ri(1, 3);
    const w = n * 34;
    this.ent('spikes', this.x + w / 2, this.y, { w });
    this.trail(this.x + w / 2, this.S * 0.5, 120, 5, 0.4);
    this.spot(this.x + w / 2, this.y - 185);
    this.flat(w + this.S * 0.3);
  }

  gap() {
    this.flat(this.rest);
    const len = this.J * W.rand(0.55, 0.65 + this.d * 0.22);
    this.trail(this.x + len / 2, len * 1.1, 120, 5, 0.4);
    this.spot(this.x + len * 0.5, this.y - 185);
    this.soup(len);
    this.flat(this.S * 0.35);
  }

  islands() {
    this.flat(this.rest);
    const n = W.ri(1, 1 + Math.round(this.d * 1.4));
    const home = this.y;
    for (let i = 0; i <= n; i++) {
      this.y = home;
      const len = this.J * W.rand(0.52, 0.64);
      this.spot(this.x + len / 2, this.y - 170);
      this.soup(len);
      if (i < n) {
        this.y = home + W.ri(-1, 1) * 36;
        this.flat(this.J * W.lerp(0.9, 0.68, this.d));
      }
    }
    this.y = home;
    this.flat(this.S * 0.4);
  }

  enemy() {
    const k = this.foe();
    if (k === 'chicken') return this.chicken();
    this.flat(this.rest + (k === 'penguin' ? 260 : 0));
    this.ent(k, this.x + 40, this.y);
    this.spot(this.x + 40, this.y - (k === 'sheep' ? 55 : 195));
    this.flat(80 + this.S * 0.4);
  }

  chicken() {
    this.flat(this.rest);
    const x = this.x + 40;
    this.ent('chicken', x, this.y, { laid: 0, cd: 0.5, maxX: x + this.S * 4 });
    for (let i = 1; i < 4; i++) this.trail(x + this.S * i * 1.1, this.S * 0.4, 70, 4, 0.5);
    this.spot(x + this.S * 2.2, this.y - 180);
    this.flat(this.S * 5.2);
  }

  combo() {
    this.flat(this.rest);
    this.ent('spikes', this.x + 17, this.y);
    this.spot(this.x + 17, this.y - 185);
    this.flat(this.S * 0.92);
    if (Math.random() < 0.5) {
      const k = this.foe(true);
      this.ent(k, this.x, this.y);
      this.spot(this.x, this.y - (k === 'sheep' ? 55 : 195));
      this.flat(this.S * 0.45);
    } else {
      const len = this.J * 0.6;
      this.spot(this.x + len / 2, this.y - 185);
      this.soup(len);
      this.flat(this.S * 0.4);
    }
  }

  cups() {
    this.flat(this.S * 0.35);
    this.trail(this.x + 120, 320, 90, 7, 1);
    this.spot(this.x + 120, this.y - 200);
    this.flat(this.S * 0.7);
  }

  gift() {
    this.flat(this.rest);
    this.trail(this.x - 60, this.S * 0.4, 60, 4, 1);
    this.ent('gift', this.x + 60, this.y - 185);
    this.flat(60 + this.S * 0.55);
    this.giftT = 0;
  }

  steps() {
    this.flat(this.rest);
    const down = this.y < this.home - 260 && Math.random() < 0.6;
    for (let i = 0; i < 3; i++) {
      this.y += down ? Math.min(110, this.home - this.y) : -W.rand(70, 120);
      this.flat(this.S * 0.46);
      this.spot(this.x - this.S * 0.2, this.y - (i === 1 ? 170 : 90));
    }
  }

  rake() {
    this.flat(this.rest);
    this.ent('rake', this.x + 20, this.y);
    this.spot(this.x + 20, this.y - 180);
    this.flat(this.S * 0.42);
  }

  piano() {
    this.flat(this.rest);
    this.ent('piano', this.x + 60, this.y);
    this.spot(this.x + 60, this.y - 28);
    this.flat(120 + this.S * 0.4);
  }

  anvil() {
    this.flat(this.rest);
    this.ent('anvil', this.x + 30, this.y, { fall: 720 });
    this.spot(this.x + 30, this.y - 185);
    this.flat(70 + this.S * 0.42);
  }

  roller() {
    this.flat(this.rest + 260);
    this.ent('roller', this.x + 40, this.y);
    this.spot(this.x - 130, this.y - 185);
    this.flat(80 + this.S * 0.3);
  }

  flight() {
    this.flat(this.rest + this.S * 0.4);
    const base = this.y, x0 = this.x, S = this.S * 1.15, L = S * 9.5;
    this.ent('rocket', x0 - 30, base);
    this.segs.push({ x0, x1: x0 + L, y: base + 230, zone: W.zoneAt(x0), sky: { base } });
    let lane = 0;
    for (let x = x0 + S * 1.5; x < x0 + L - S * 1.3; x += S * W.lerp(1.02, 0.82, this.d)) {
      lane = lane ? 0 : 1;
      const y = base - (lane ? W.rand(250, 350) : W.rand(30, 90));
      const free = base - (lane ? 60 : 300);
      this.ent(Math.random() < 0.6 ? 'goose' : 'clock', x, y, { t: W.rand(0, 5) });
      if (this.d > 0.25 && Math.random() < 0.35) this.ent('goose', x + S * 0.45, base - 190);
      for (let i = 0; i < 4; i++) this.ent('bean', x - 75 + i * 50, free - 40 - Math.sin((i / 3) * Math.PI) * 26);
      this.spot(x + S * 0.42, y - 40);
    }
    this.x += L;
    this.flat(this.S * 1.5);
  }

  plunge() {
    this.flat(this.rest + this.S * 0.3);
    const V = W.fallAt(this.x), H = V * 9.5, base = this.y, x0 = this.x, cx = x0 + 320, end = base + H - 760;
    this.segs.push({ x0, x1: x0 + 640, y: base + H, zone: W.zoneAt(x0), plunge: { top: base, end, cx } });
    let side = W.pick([1, -1]);
    for (let y = base + 1000; y < end - 260; y += V * W.lerp(1.12, 0.9, this.d)) {
      const kind = Math.random();
      if (kind < 0.55) {
        side = -side;
        this.ent('shelf', cx + side * 172, y, { s: side, w: 256 });
        for (let i = 0; i < 4; i++) this.ent('bean', cx - side * 140, y - 110 + i * 55);
        this.spot(cx + side * 90, y - 190);
      } else if (kind < 0.8) {
        this.ent('shelf', cx - 205, y, { s: -1, w: 190 });
        this.ent('shelf', cx + 205, y, { s: 1, w: 190 });
        for (let i = 0; i < 3; i++) this.ent('bean', cx, y - 80 + i * 60);
        this.spot(cx + W.pick([-190, 190]), y - 190);
      } else {
        this.ent('sweeper', cx, y, { bx: cx });
        this.spot(cx + W.pick([-190, 190]), y + 60);
      }
    }
    this.x += 640;
    this.y = this.home = base + H;
    this.climbed = false;
    this.flat(this.S * 1.4);
  }

  chase() {
    this.flat(this.S * 1.1);
    this.plan = { x: this.x - this.S * 0.8, end: null };
    this.chases.push(this.plan);
    this.chaseUntil = this.x + this.S * 10;
  }

  peel() {
    this.flat(this.S * 0.5);
    this.ent('banana', this.x, this.y);
    this.plan.end = this.x;
    this.trail(this.x, this.S * 0.5, 110, 7, 1);
    this.chaseUntil = 0;
    this.flat(this.S * 1.3);
  }

  surf() {
    this.flat(this.rest);
    const S = this.S * 1.1, L = S * 8.5, x0 = this.x;
    this.segs.push({ x0, x1: x0 + L, y: this.y, zone: W.zoneAt(x0), surf: true });
    for (let x = x0 + S * 1.1; x < x0 + L - S * 0.6; x += S * W.lerp(1.15, 0.92, this.d)) {
      this.ent(Math.random() < 0.55 ? 'shark' : 'crouton', x, this.y);
      this.trail(x, S * 0.5, 120, 5, 0.6);
      this.spot(x + 20, this.y - 190);
    }
    this.x += L;
    this.flat(this.S * 0.6);
  }

  bounce() {
    for (let n = 0; n < 3; n++) {
      this.flat(this.S * 0.62);
      const x = this.x, S = this.S;
      this.ent('pad', x, this.y);
      for (let i = 1; i < 7; i++) {
        const t = i * 0.165;
        this.ent('bean', x + S * t, this.y - 50 - 1560 * t + 1350 * t * t);
      }
      if (n !== 1) this.spot(x + S * 0.58, this.y - 580);
      this.flat(60);
      this.soup(S * 0.78);
      this.flat(S * 0.62);
    }
  }

  shaft() {
    this.flat(this.rest);
    const H = W.rand(1080, 1300 + this.d * 450);
    const base = this.y;
    this.flat(420);
    const X = this.x, xl = X - 214;
    this.y -= H;
    const seg = this.flat(this.S * 0.95);
    seg.shaft = { xl, xr: X, bot: base - 300, top: this.y };
    const gap = this.S * W.lerp(1.02, 0.7, this.d);
    const first = base - 360 - this.S * 0.72;
    let side = 1, y = first;
    while (y > this.y + 190) {
      if (Math.random() < 0.72) side = -side;
      if (y === first) side = 1;
      const enemy = Math.random() < 0.22;
      this.ent(enemy ? W.pick(W.CLINGERS) : 'spikes', side > 0 ? X : xl, y, enemy ? { side } : { side, w: W.pick([34, 68]) });
      this.spot(side > 0 ? xl + 46 : X - 46, y);
      this.ent('bean', X - 107, y - gap / 2);
      this.ent('bean', X - 107, y - gap / 2 - 50);
      y -= gap;
    }
    this.climbed = true;
    this.cliffT = 0;
  }

  cliff() {
    this.flat(this.rest);
    const drop = this.home - this.y;
    this.climbed = false;
    if (drop < 420) return;
    for (let i = 1; i <= 3; i++) this.spot(this.x + 70 + i * 26, this.y + (drop * i) / 4);
    this.y = this.home;
    this.flat(this.S * 1.3);
  }

  at(x) {
    for (const s of this.segs) if (x < s.x1) return s;
    return this.segs[this.segs.length - 1];
  }

  shaftNear(x) {
    for (const s of this.segs) if (s.shaft && x > s.x0 - 420 && x < s.x0 + 30) return s.shaft;
    return null;
  }

  trim(x) {
    while (this.segs.length > 2 && this.segs[0].x1 < x) this.segs.shift();
    this.ents = this.ents.filter(e => !e.gone && e.x > x);
  }

  box(e) {
    const m = 5;
    if (e.side) {
      const a = e.off + m, b = e.off + e.h - m;
      return e.side > 0
        ? [e.x - b, e.y - e.w / 2 + m, e.x - a, e.y + e.w / 2 - m]
        : [e.x + a, e.y - e.w / 2 + m, e.x + b, e.y + e.w / 2 - m];
    }
    const lift = e.lift || 0;
    return [e.x - e.w / 2 + m, e.y - e.off - lift - e.h + m, e.x + e.w / 2 - m, e.y - e.off - lift];
  }
};
