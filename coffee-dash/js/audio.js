W.audio = (() => {
  let ac = null, master, music, noiseBuf, timer, nextT = 0, step = 0;
  let muted = false;
  let mood = 'ok';
  let key = 0;
  let playing = false;
  let motif = [0, 2, 1, 3, 2, 1, 0, -1];

  try { muted = localStorage.getItem('wanda.muted') === '1'; } catch (e) { muted = false; }

  const init = () => {
    if (ac) {
      if (ac.state === 'suspended') ac.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC();
    const comp = ac.createDynamicsCompressor();
    master = ac.createGain();
    master.gain.value = muted ? 0 : 0.7;
    master.connect(comp);
    comp.connect(ac.destination);
    music = ac.createGain();
    music.gain.value = 0.5;
    music.connect(master);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    timer = setInterval(schedule, 50);
  };

  const env = (g, t, dur, vol) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  };

  const tone = (f0, f1, dur, type = 'triangle', vol = 0.25, delay = 0, out = master, at = null) => {
    if (!ac) return;
    const t = (at === null ? ac.currentTime : at) + delay;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    env(g, t, dur, vol);
    o.connect(g);
    g.connect(out);
    o.start(t);
    o.stop(t + dur + 0.03);
  };

  const noise = (dur, freq, vol = 0.25, type = 'lowpass', delay = 0, sweep = freq) => {
    if (!ac) return;
    const t = ac.currentTime + delay;
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf;
    s.loop = true;
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, sweep), t + dur);
    env(g, t, dur, vol);
    s.connect(f);
    f.connect(g);
    g.connect(master);
    s.start(t);
    s.stop(t + dur + 0.03);
  };

  const wobble = (base, depth, rate, dur, vol = 0.22) => {
    if (!ac) return;
    const t = ac.currentTime;
    const o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(base, t);
    o.frequency.exponentialRampToValueAtTime(base * 1.8, t + dur);
    l.frequency.value = rate;
    lg.gain.value = depth;
    l.connect(lg);
    lg.connect(o.frequency);
    env(g, t, dur, vol);
    o.connect(g);
    g.connect(master);
    o.start(t);
    l.start(t);
    o.stop(t + dur);
    l.stop(t + dur);
  };

  const sfx = {
    jump: () => tone(300, 820, 0.22, 'sine', 0.24),
    boing: () => wobble(150, 70, 19, 0.55, 0.3),
    flip: () => { tone(520, 1200, 0.16, 'sine', 0.18); noise(0.14, 900, 0.1, 'bandpass', 0, 2600); },
    slide: () => noise(0.35, 1800, 0.14, 'bandpass', 0, 500),
    step: () => tone(W.pick([880, 988, 1175, 1319]), 700, 0.05, 'sine', 0.035),
    sip: () => { noise(0.18, 700, 0.18, 'bandpass', 0, 2600); tone(660, 880, 0.1, 'triangle', 0.2, 0.13); tone(990, 1320, 0.16, 'triangle', 0.2, 0.2); },
    mega: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f * 1.02, 0.2, 'triangle', 0.22, i * 0.07)),
    heart: () => [784, 988, 1175].forEach((f, i) => tone(f, f, 0.22, 'sine', 0.22, i * 0.09)),
    hit: () => { noise(0.18, 900, 0.4, 'lowpass', 0, 120); tone(240, 70, 0.22, 'square', 0.16); tone(900, 420, 0.3, 'sine', 0.12, 0.08); },
    clang: () => { [523, 1187, 1741].forEach(f => tone(f, f * 0.99, 0.6, 'square', 0.06)); noise(0.1, 3000, 0.2); },
    whistle: () => tone(1500, 380, 0.55, 'sine', 0.13),
    dive: () => tone(1300, 190, 1.05, 'sine', 0.18),
    splat: () => { noise(0.25, 500, 0.5, 'lowpass', 0, 80); wobble(90, 40, 14, 0.5, 0.3); },
    splash: () => { noise(0.4, 1500, 0.3, 'bandpass', 0, 300); tone(300, 1700, 0.5, 'sawtooth', 0.09, 0.1); },
    torch: () => { noise(0.6, 300, 0.4, 'bandpass', 0, 2200); tone(180, 600, 0.4, 'sawtooth', 0.08); },
    fire: () => { noise(0.22, 1700, 0.2, 'bandpass', 0, 500); tone(620, 170, 0.2, 'square', 0.06); },
    hammer: () => { noise(0.2, 400, 0.6, 'lowpass', 0, 60); tone(130, 45, 0.35, 'sine', 0.4); [1500, 1800, 2100].forEach((f, i) => tone(f, f * 1.2, 0.1, 'sine', 0.07, 0.25 + i * 0.12)); },
    squeeze: () => { tone(900, 170, 0.32, 'sawtooth', 0.08); wobble(240, 90, 22, 0.7, 0.25); },
    balloon: () => { tone(170, 760, 0.65, 'sawtooth', 0.08); noise(0.6, 600, 0.12, 'bandpass', 0, 2200); },
    pfft: () => { tone(620, 110, 1, 'sawtooth', 0.12); noise(1, 1500, 0.2, 'bandpass', 0, 280); },
    zap: () => { for (let i = 0; i < 6; i++) tone(W.rand(500, 1900), W.rand(70, 400), 0.08, 'sawtooth', 0.08, i * 0.07); },
    bean: () => tone(W.pick([1319, 1568, 1760]), 2093, 0.07, 'sine', 0.09),
    honk: () => { tone(330, 250, 0.13, 'sawtooth', 0.09); tone(300, 215, 0.2, 'sawtooth', 0.1, 0.15); },
    cluck: () => { tone(620, 940, 0.06, 'square', 0.06); tone(880, 520, 0.09, 'square', 0.06, 0.07); },
    flat: () => { noise(0.2, 380, 0.5, 'lowpass', 0, 70); wobble(420, 160, 9, 0.7, 0.2); },
    ice: () => { [2093, 2637, 3136, 2349].forEach((f, i) => tone(f, f * 0.98, 0.16, 'sine', 0.09, i * 0.05)); noise(0.25, 5200, 0.12, 'highpass'); },
    steal: () => { tone(500, 1500, 0.2, 'triangle', 0.16); [900, 1100, 900, 1100].forEach((f, i) => tone(f, f * 0.8, 0.08, 'square', 0.05, 0.2 + i * 0.09)); },
    rocket: () => { noise(1.1, 250, 0.45, 'lowpass', 0, 2600); tone(110, 760, 0.9, 'sawtooth', 0.09); },
    alarm: () => { for (let i = 0; i < 12; i++) tone(i % 2 ? 1568 : 1244, i % 2 ? 1568 : 1244, 0.06, 'square', 0.08, i * 0.065); },
    stomp: () => { noise(0.12, 200, 0.4, 'lowpass', 0, 50); tone(85, 42, 0.16, 'sine', 0.3); },
    slip: () => { tone(400, 1900, 0.32, 'sine', 0.2); tone(1700, 180, 0.8, 'sine', 0.18, 0.32); noise(0.35, 400, 0.6, 'lowpass', 1.1, 60); },
    pop: () => { tone(420, 1300, 0.08, 'square', 0.12); noise(0.08, 2600, 0.2); },
    bonk: () => tone(720, 230, 0.16, 'square', 0.12),
    yawn: () => { tone(330, 520, 0.35, 'triangle', 0.15); tone(520, 170, 0.75, 'triangle', 0.15, 0.33); },
    frenzy: () => { for (let i = 0; i < 9; i++) tone(260 * Math.pow(1.122, i * 1.6), 300 * Math.pow(1.122, i * 1.6), 0.12, 'square', 0.08, i * 0.05); },
    sleep: () => [523, 466, 415, 349, 262].forEach((f, i) => tone(f, f * 0.97, 0.4, 'triangle', 0.2, i * 0.24))
  };

  const chords = [[48, 0], [45, 1], [50, 1], [43, 1], [48, 0], [48, 1], [53, 0], [43, 1]];
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);

  const schedule = () => {
    if (!ac || ac.state !== 'running') return;
    if (!playing) {
      nextT = ac.currentTime + 0.05;
      return;
    }
    if (nextT < ac.currentTime) nextT = ac.currentTime + 0.02;
    const bpm = { sleepy: 116, ok: 178, wired: 212, frenzy: 250, chase: 236 }[mood] || 170;
    const len = 30 / bpm;
    while (nextT < ac.currentTime + 0.14) {
      const [root, dom] = chords[Math.floor(step / 8) % 8];
      const third = root === 45 || root === 50 || root === 43 || root === 48 || root === 53 ? 4 : 3;
      const tones = [0, third, 7, dom ? 10 : 9];
      const beat = step % 8;
      const shift = key + (mood === 'frenzy' ? 2 : mood === 'sleepy' ? -3 : mood === 'chase' ? -5 : 0);
      if (beat % 2 === 0) {
        const n = root - 12 + (beat % 4 ? 7 : 0) + shift;
        tone(hz(n), hz(n), len * 1.5, 'triangle', 0.32, 0, music, nextT);
      } else if (mood !== 'sleepy') {
        tones.slice(1).forEach(i => tone(hz(root + 12 + i + shift), hz(root + 12 + i + shift), 0.07, 'square', 0.035, 0, music, nextT));
      }
      if (step % 32 === 0) motif = motif.map(() => (Math.random() < 0.2 ? -1 : W.ri(0, 5)));
      const m = motif[beat];
      if (m >= 0) {
        const n = root + 24 + tones[m % 4] + (m > 3 ? 12 : 0) + shift;
        const swing = beat % 2 ? len * 0.16 : 0;
        tone(hz(n) * (Math.random() < 0.15 ? 0.944 : 1), hz(n), len * 0.8, mood === 'sleepy' ? 'sine' : 'triangle', 0.13, swing, music, nextT);
      }
      nextT += len;
      step++;
    }
  };

  return {
    init,
    play: name => { if (ac && sfx[name]) sfx[name](); },
    mood: m => { mood = m; },
    zone: i => { key = [0, -2, 2, 4, -3, 5, 3][i] || 0; },
    music: on => { playing = on; },
    suspend: on => { if (ac) on ? ac.suspend() : ac.resume(); },
    get muted() { return muted; },
    toggle() {
      muted = !muted;
      if (ac) master.gain.setTargetAtTime(muted ? 0 : 0.7, ac.currentTime, 0.02);
      try { localStorage.setItem('wanda.muted', muted ? '1' : '0'); } catch (e) { return muted; }
      return muted;
    }
  };
})();
