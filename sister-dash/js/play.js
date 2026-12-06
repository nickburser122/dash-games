(function () {
  const K = window.Kids;
  const AIR = { jump: 1, fall: 1, twirl: 1, hover: 1 };
  const GRAVITY = 1296;

  class Player {
    constructor(rig) {
      this.rig = rig;
      this.alt = 0;
      this.vy = 0;
      this.jumps = 0;
      this.fuel = 2.4;
      this.hold = {};
      this.pin = null;
      this.wait = 0;
      this.carry = false;
      this.speed = 1;
      this.hang = 40;
      this.buf = 0;
      this.zip = 1;
      this.pound = false;
      this.tackle = false;
    }

    get grounded() {
      return this.alt <= 0 && this.vy <= 0;
    }

    preview(s) {
      this.pin = s;
      this.wait = 0;
      this.carry = false;
      this.hold = {};
      this.rig.set(s);
    }

    free() {
      if (!this.pin) return;
      this.pin = null;
      this.rig.set(this.alt > 0 ? 'fall' : 'run');
    }

    jump() {
      this.free();
      const r = this.rig;
      if (this.pound) return 0;
      if (this.grounded) {
        this.vy = 396;
        this.jumps = 1;
        if (!this.carry) r.set('jump');
        return 1;
      }
      if (r.id === 'flutter' && this.jumps < 3) {
        this.vy = 360;
        this.jumps++;
        r.set('twirl');
        r.emit('twirl');
        return 2;
      }
      this.buf = 0.16;
      return 0;
    }

    act(key, down) {
      if (down) this.free();
      this.hold[key] = down;
      if (!down) return;
      const r = this.rig;
      if (r.id === 'mighty') {
        if (this.carry) {
          this.carry = false;
          r.set('throw');
        } else if (key === 'a') {
          if (this.grounded) r.set('smash');
          else if (!this.pound) {
            this.pound = true;
            this.vy = -720;
            r.set('pound');
          }
        } else {
          this.carry = true;
          r.set('carry');
        }
      }
      if (r.id === 'flutter' && key === 'a' && this.grounded) this.jump();
    }

    step(dt) {
      const r = this.rig, id = r.id, env = { speed: this.speed, vy: 0 };
      if (this.buf > 0) this.buf -= dt;
      if (id === 'zippy') {
        const on = !!this.hold.a && !this.pin && this.grounded && !this.wet;
        this.zip = K.clamp(this.zip + (on ? -dt / 1.2 : dt / 0.8), 0, 1);
        this.tackle = on && this.zip > 0;
      }
      if (this.pin) {
        const tgt = AIR[this.pin] ? this.hang : 0;
        this.alt += (tgt - this.alt) * (1 - Math.exp(-dt * 9));
        this.vy = 0;
        env.vy = this.pin === 'fall' ? -260 : this.pin === 'jump' ? 200 : 0;
        if (r.state !== this.pin) {
          this.wait += dt;
          if (this.wait > 0.5) {
            this.wait = 0;
            r.set(this.pin);
          }
        }
      } else if (!this.grounded) {
        const hov = id === 'flutter' && this.hold.a && this.fuel > 0 && this.vy < 60;
        if (hov) {
          this.fuel -= dt;
          this.vy += (-14 - this.vy) * (1 - Math.exp(-dt * 12));
        } else this.vy -= GRAVITY * dt;
        this.alt += this.vy * dt;
        const one = r.states[r.state].dur;
        if (this.alt <= 0) {
          this.alt = 0;
          this.vy = 0;
          this.jumps = 0;
          this.fuel = 2.4;
          if (this.pound) {
            this.pound = false;
            r.set('land');
            r.emit('quake');
          } else if (!one && !this.carry) r.set('land');
          if (this.buf > 0) {
            this.buf = 0;
            this.jump();
            r.emit('hop');
          }
        } else if (this.pound) r.set('pound');
        else if (hov) r.set('hover');
        else if (!this.carry && (!one || r.state === 'land')) r.set(this.vy > 0 ? 'jump' : 'fall');
        env.vy = this.vy;
      } else {
        let want = 'run';
        if (id === 'zippy') want = this.wet ? 'swim' : this.hold.a ? 'slide' : this.hold.b || this.boost ? 'dash' : 'run';
        if (id === 'mighty' && this.carry) want = 'carry';
        if (!r.states[r.state].dur && r.state !== want) r.set(want);
      }
      env.alt = this.alt;
      r.update(dt, env);
    }
  }

  K.Player = Player;

  K.toSVG = function (rig, size) {
    const c = rig.el.cloneNode(true);
    c.setAttribute('transform', `scale(${rig.def.scale})`);
    const lift = c.querySelector('.lift'), shadow = c.querySelector('.shadow');
    if (lift) lift.removeAttribute('transform');
    if (shadow) shadow.remove();
    const body = new XMLSerializer().serializeToString(c);
    return `<svg xmlns="${K.NS}" viewBox="-100 -150 200 180" width="${size}" height="${Math.round(size * 0.9)}">${body}</svg>`;
  };

  K.sheet = async function (id, state, cell) {
    cell = cell || 256;
    const r = K.create(id);
    r.still = true;
    const S = r.states[state], one = !!S.dur;
    const len = one ? S.dur : typeof S.cycle === 'function' ? S.cycle(r) : S.cycle || 1;
    const n = one ? Math.max(6, Math.round(len * 24)) : 12;
    const env = { alt: 0, speed: 1, vy: state === 'fall' ? -260 : state === 'jump' ? 200 : 0 };
    for (let i = 0; i < 60; i++) r.update(1 / 60, { alt: 0, vy: 0, speed: 1 });
    r.set(state);
    if (!one) for (let i = 0; i < 120; i++) r.update(1 / 60, env);
    const frames = [];
    for (let i = 0; i < n; i++) {
      frames.push(K.toSVG(r, cell));
      for (let j = 0; j < 4; j++) r.update(len / n / 4, env);
    }
    const cols = Math.min(n, 6), rows = Math.ceil(n / cols), h = Math.round(cell * 0.9);
    const canvas = document.createElement('canvas');
    canvas.width = cols * cell;
    canvas.height = rows * h;
    const ctx = canvas.getContext('2d');
    for (let i = 0; i < n; i++) {
      const img = new Image();
      await new Promise((ok, no) => {
        img.onload = ok;
        img.onerror = no;
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(frames[i]);
      });
      ctx.drawImage(img, (i % cols) * cell, Math.floor(i / cols) * h, cell, h);
    }
    return { canvas, frames: n, cols, rows, w: cell, h, fps: Math.round(n / len) };
  };

  K.save = function (name, data, type) {
    const a = document.createElement('a');
    a.href = data instanceof Blob ? URL.createObjectURL(data) : 'data:' + type + ';charset=utf-8,' + encodeURIComponent(data);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  K.saveSheet = function (id, state) {
    return K.sheet(id, state).then(
      (o) => new Promise((ok) => o.canvas.toBlob((b) => {
        K.save(`${id}-${state}-${o.frames}f-${o.w}x${o.h}-${o.fps}fps.png`, b);
        ok(o);
      }))
    );
  };
})();

