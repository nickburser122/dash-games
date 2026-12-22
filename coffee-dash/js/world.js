W.ENEMIES = { torch: 'torch', bonk: 'hammer', crab: 'squeeze', puffer: 'balloon', cloud: 'zap' };
W.SIZE = {
  spikes: [34, 38], torch: [44, 78], bonk: [62, 72], crab: [66, 58], puffer: [56, 54], cloud: [68, 60],
  piano: [118, 126], anvil: [64, 48], roller: [54, 54], rake: [46, 14]
};
W.PICKUPS = { cup: 1, mega: 1, donut: 1 };
W.ZONE = 21000;
W.zoneAt = x => ((Math.floor(x / W.ZONE) % 4) + 4) % 4;
W.speedAt = d => W.lerp(410, 700, 1 - Math.exp(-Math.max(0, d) / 62000));
W.hardAt = d => 1 - Math.exp(-Math.max(0, d) / 48000);
W.drainAt = d => 3.3 + 1.5 * W.hardAt(d);

W.World = class {
  constructor() {
    this.segs = [];
    this.ents = [];
    this.spots = [];
    this.x = -1600;
    this.y = 0;
    this.owed = 4;
    this.shaftT = 0;
    this.climbed = false;
    this.cliffT = 0;
    this.heartT = 0;
    this.last = '';
    this.script = ['spikes', 'gap', 'enemy', 'cups', 'shaft'];
    this.bag = [];
    this.flat(2350);
  }

  flat(len) {
    const s = this.segs[this.segs.length - 1];
    const zone = W.zoneAt(this.x);
    if (s && !s.soup && s.y === this.y && s.zone === zone) s.x1 += len;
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
    const e = Object.assign({ k, x, y, w, h, off, side: 0, t: W.rand(0, 5), act: 0, rot: 0 }, o);
    this.ents.push(e);
    return e;
  }

  spot(x, y) { this.spots.push([x, y]); }

  enemyKind() {
    if (!this.bag.length) this.bag = Object.keys(W.ENEMIES).sort(() => Math.random() - 0.5);
    return this.bag.pop();
  }

  next() {
    const x0 = this.x, y0 = this.y;
    this.S = W.speedAt(this.x);
    this.d = W.hardAt(this.x);
    this.J = this.S * 0.7;
    this.rest = this.S * (W.lerp(1.05, 0.55, this.d) + W.rand(0, 0.3));
    let k;
    if (this.script.length) k = this.script.shift();
    else if (this.climbed && this.cliffT > 7) k = 'cliff';
    else if (!this.climbed && this.shaftT > 13) k = 'shaft';
    else {
      const list = ['spikes', 'gap', 'enemy', 'enemy', 'cups', 'steps', 'rake', 'piano', 'anvil', 'roller'];
      if (this.d > 0.12) list.push('islands', 'gap', 'enemy');
      if (this.d > 0.25) list.push('combo', 'combo', 'islands');
      do k = W.pick(list); while (k === this.last);
    }
    this.last = k;
    this[k]();
    const secs = (this.x - x0) / this.S + (k === 'shaft' ? (y0 - this.y) / this.S : 0);
    this.owed = Math.min(44, this.owed + secs * W.drainAt(this.x) * W.lerp(1.5, 1.18, this.d));
    this.shaftT += secs;
    this.cliffT += secs;
    this.heartT += secs;
    this.serve();
  }

  serve() {
    const list = this.spots.sort(() => Math.random() - 0.5);
    this.spots = [];
    if (this.heartT > 26 && list.length) {
      const [x, y] = list.pop();
      this.ent('donut', x, y);
      this.heartT = 0;
    }
    while (list.length && this.owed >= 10) {
      const [x, y] = list.pop();
      const mega = this.owed > 28 && Math.random() < 0.4;
      this.ent(mega ? 'mega' : 'cup', x, y);
      this.owed -= mega ? 28 : 10;
    }
  }

  spikes() {
    this.flat(this.rest);
    const n = this.d < 0.12 ? 1 : this.d < 0.4 ? W.ri(1, 2) : W.ri(1, 3);
    const w = n * 34;
    this.ent('spikes', this.x + w / 2, this.y, { w });
    this.spot(this.x + w / 2, this.y - 165);
    this.flat(w + this.S * 0.3);
    this.spot(this.x, this.y - 55);
  }

  gap() {
    this.flat(this.rest);
    const len = this.J * W.rand(0.55, 0.65 + this.d * 0.22);
    this.spot(this.x + len * 0.5, this.y - 165);
    this.soup(len);
    this.flat(this.S * 0.35);
    this.spot(this.x - 20, this.y - 55);
  }

  islands() {
    this.flat(this.rest);
    const n = W.ri(1, 1 + Math.round(this.d * 1.4));
    const home = this.y;
    for (let i = 0; i <= n; i++) {
      this.y = home;
      const len = this.J * W.rand(0.52, 0.64);
      this.spot(this.x + len / 2, this.y - 150);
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
    this.flat(this.rest);
    this.ent(this.enemyKind(), this.x + 40, this.y);
    this.spot(this.x + 40, this.y - 185);
    this.flat(80 + this.S * 0.4);
    this.spot(this.x, this.y - 55);
  }

  combo() {
    this.flat(this.rest);
    this.ent('spikes', this.x + 17, this.y);
    this.spot(this.x + 17, this.y - 165);
    this.flat(this.S * 0.92);
    if (Math.random() < 0.5) {
      this.ent(this.enemyKind(), this.x, this.y);
      this.spot(this.x, this.y - 185);
      this.flat(this.S * 0.45);
    } else {
      const len = this.J * 0.6;
      this.spot(this.x + len / 2, this.y - 165);
      this.soup(len);
      this.flat(this.S * 0.4);
    }
  }

  cups() {
    this.flat(this.S * 0.4);
    for (let i = 0; i < 3; i++) this.spot(this.x + i * 80, this.y - 55 - Math.sin((i / 2) * Math.PI) * 70);
    this.flat(this.S * 0.75);
  }

  steps() {
    this.flat(this.rest);
    const down = this.y < -260 && Math.random() < 0.6;
    for (let i = 0; i < 3; i++) {
      this.y += down ? Math.min(110, -this.y) : -W.rand(70, 120);
      this.flat(this.S * 0.46);
      this.spot(this.x - this.S * 0.2, this.y - (i === 1 ? 150 : 55));
    }
  }

  rake() {
    this.flat(this.rest);
    this.ent('rake', this.x + 20, this.y);
    this.spot(this.x + 20, this.y - 150);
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
    this.spot(this.x + 30, this.y - 165);
    this.flat(70 + this.S * 0.42);
  }

  roller() {
    this.flat(this.rest + 260);
    this.ent('roller', this.x + 40, this.y);
    this.spot(this.x - 130, this.y - 165);
    this.flat(80 + this.S * 0.3);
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
    this.spot(X - 40, base - 220);
    while (y > this.y + 190) {
      if (Math.random() < 0.72) side = -side;
      if (y === first) side = 1;
      const enemy = Math.random() < 0.18;
      this.ent(enemy ? this.enemyKind() : 'spikes', side > 0 ? X : xl, y, enemy ? { side } : { side, w: W.pick([34, 68]) });
      this.spot(side > 0 ? xl + 46 : X - 46, y);
      this.spot(X - 107, y - gap / 2);
      y -= gap;
    }
    this.climbed = true;
    this.cliffT = 0;
  }

  cliff() {
    this.flat(this.rest);
    const drop = -this.y;
    if (drop < 420) {
      this.climbed = false;
      this.shaftT = 6;
      return;
    }
    for (let i = 1; i <= 3; i++) this.spot(this.x + 70 + i * 26, this.y + (drop * i) / 4);
    this.y = 0;
    this.flat(this.S * 1.3);
    this.climbed = false;
    this.shaftT = 0;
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
