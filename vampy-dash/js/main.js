(() => {
const cv = document.getElementById('g'), src = new URL('worker.js', document.currentScript.src).href;
const pb = document.getElementById('pz'), pi = document.getElementById('pi');
const sb = document.getElementById('snd');
const rnd = (a, b) => a + Math.random() * (b - a);
const N = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880, 1047];
const MEL = [0, 2, 4, 5, 4, 2, 4, -1, 5, 7, 5, 4, 2, 4, 0, -1, 0, 2, 4, 5, 7, 8, 7, 5, 4, 5, 4, 2, 0, -1, 0, -1];
let ac, mg, nb, mT = 0, mS = 0, mode = 0, fire = 0, best = 0, wk = null, send, st = 0, paused = false, muted = false;
try { best = +localStorage.getItem('vampBest') || 0; } catch (e) {}
try { muted = localStorage.getItem('vd_mute') === '1'; } catch (e) {}

function audio() {
  if (ac) { if (ac.state === 'suspended' && !paused) ac.resume(); return; }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const cp = ac.createDynamicsCompressor(); mg = ac.createGain(); mg.gain.value = muted ? 0 : .85; mg.connect(cp); cp.connect(ac.destination);
    nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch (e) { ac = null; }
}

function noise(d, f, f2, v, at, type) {
  if (!ac) return;
  const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + (at || 0);
  s.buffer = nb; s.loop = true; fl.type = type || 'lowpass';
  fl.frequency.setValueAtTime(f, t); fl.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  s.connect(fl); fl.connect(g); g.connect(mg); s.start(t, Math.random()); s.stop(t + d + .02);
}

function beep(f, f2, d, type, v, at) {
  if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + (at || 0);
  o.type = type || 'triangle';
  o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v || .08, t + .006); g.gain.exponentialRampToValueAtTime(.001, t + d);
  o.connect(g); g.connect(mg); o.start(t); o.stop(t + d + .02);
}

const sfx = {
  jump: n => { beep(n ? 440 : 300, n ? 1100 : 760, .2, 'sine', .12); beep(n ? 880 : 600, n ? 2200 : 1520, .1, 'triangle', .03); noise(.1, 800, 3200, .03, 0, 'bandpass'); },
  land: () => { noise(.1, 420, 70, .1); beep(130, 55, .09, 'sine', .08); },
  flip: () => { beep(240, 760, .11, 'square', .04); noise(.14, 500, 2600, .05, 0, 'bandpass'); },
  side: () => { beep(640, 320, .11, 'sine', .07); noise(.15, 2600, 500, .05, 0, 'bandpass'); },
  flap: () => { beep(360, 660, .09, 'sine', .07); noise(.13, 500, 1900, .08, 0, 'bandpass'); },
  gem: n => { beep(N[n] * 2, N[n] * 2, .1, 'sine', .08); beep(N[n + 2] * 2, N[n + 2] * 2, .16, 'triangle', .05, .06); },
  smash: () => { const f = rnd(.8, 1.3); noise(.3, 2800, 110, .2); beep(180 * f, 40, .22, 'square', .08); beep(500 * f, 1200 * f, .13, 'sine', .07, .08); },
  crash: () => { noise(.5, 1800, 60, .22); [392, 370, 349, 330].forEach((f, i) => beep(f, i === 3 ? 200 : f * .96, i === 3 ? .7 : .2, 'sawtooth', .06, i * .2)); },
  fire: () => { noise(.6, 300, 4200, .1, 0, 'bandpass'); [0, 2, 4, 5, 7].forEach((n, i) => beep(N[n], N[n], .14, 'square', .045, i * .07)); },
  bolt: () => { noise(.35, 6000, 900, .1, 0, 'highpass'); [10, 8, 9, 7, 10].forEach((n, i) => beep(N[n], N[n], .1, 'triangle', .06, i * .06)); },
  mode: () => { noise(.5, 250, 5200, .09, 0, 'bandpass'); [3, 5, 7, 8].forEach((n, i) => beep(N[n], N[n], .18, 'square', .045, i * .08)); },
  dash: () => { noise(.3, 300, 5000, .12, 0, 'bandpass'); beep(200, 900, .2, 'sine', .06); },
  bonk: () => { beep(220, 70, .2, 'square', .09); noise(.16, 900, 200, .12); }
};

function music() {
  if (!ac || muted || document.hidden || paused) return;
  const now = ac.currentTime, tp = [1, 1.122, .891, 1.189, 1.26, .944][mode];
  if (mT < now - .3) mT = now + .05;
  while (mT < now + .12) {
    const i = mS % 16, at = Math.max(0, mT - now), root = [131, 131, 175, 196][(mS >> 4) % 4] * tp * (i % 4 ? 1.5 : 1), m = MEL[(mS >> 1) % 32];
    if (i % 4 === 0) beep(120, 45, .13, 'sine', .14, at);
    if (i % 8 === 4) noise(.1, 2200, 900, .06, at, 'bandpass');
    if (i % 2) noise(.03, 8000, 6000, .02, at, 'highpass');
    else { beep(root, root, .15, 'triangle', .07, at); if (m >= 0) beep(N[m] * tp, N[m] * tp, .14, 'square', .026, at); }
    mT += [.12, .105, .12, .135, .1, .13][mode] / (fire > 0 ? 1.15 : 1); mS++;
  }
}

const dims = () => [window.innerWidth, window.innerHeight, Math.min(window.devicePixelRatio || 1, 2)];
const tap = () => { audio(); if (paused) return setPause(false); if (ac && ac.state === 'suspended') ac.resume(); send(['p']); };

function setPause(v) {
  if (v === paused) return;
  paused = v; send(['q', v]);
  pi.setAttribute('d', v ? 'M8 5v14l11-7z' : 'M7 5h4v14H7zM13 5h4v14h-4z'); pb.setAttribute('aria-label', v ? 'Play' : 'Pause');
  if (ac) { if (v) ac.suspend(); else ac.resume(); }
}

function on(m) {
  const k = m[0];
  if (k === 's') { if (!muted) sfx[m[1]](m[2]); }
  else if (k === 'm') { mode = m[1]; fire = m[2] ? 1 : 0; cv.dataset.m = mode; }
  else if (k === 'b') { best = m[1]; try { localStorage.setItem('vampBest', best); } catch (e) {} }
  else if (k === 'ok') boot();
}

function boot() {
  if (st > 1) return; st = 2;
  if (wk) { const off = cv.transferControlToOffscreen(); wk.postMessage(['i', off, ...dims(), best], [off]); send = m => wk.postMessage(m); }
  else { send = self.vdIn; send(['i', cv, ...dims(), best]); }
  setInterval(music, 40);
  window.addEventListener('resize', () => send(['z', ...dims()]));
  window.addEventListener('keydown', e => { if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'Enter') { e.preventDefault(); if (!e.repeat) tap(); } else if ((e.code === 'KeyP' || e.code === 'Escape') && !e.repeat) { e.preventDefault(); Dash.toggle(); } });
  pb.addEventListener('click', () => { Dash.toggle(); });
  cv.addEventListener('pointerdown', e => { e.preventDefault(); tap(); });
  sb.addEventListener('pointerdown', e => {
    e.stopPropagation(); muted = !muted;
    try { localStorage.setItem('vd_mute', muted ? '1' : '0'); } catch (x) {}
    audio(); if (mg) mg.gain.value = muted ? 0 : .85; sb.classList.toggle('off', muted);
  });
}

function local() {
  if (st) return; st = 1;
  if (wk) { wk.terminate(); wk = null; }
  self.vdOut = on;
  const s = document.createElement('script'); s.src = src; document.head.appendChild(s);
}

try {
  if (!cv.transferControlToOffscreen || /[?&]nw\b/.test(location.search)) throw 0;
  wk = new Worker(src);
  wk.onerror = local;
  wk.onmessage = e => { if (wk) on(e.data); };
  setTimeout(local, 3000);
} catch (e) { local(); }
if (document.fonts && document.fonts.load) document.fonts.load('10px Creepster');
if (sb) sb.classList.toggle('off', muted);
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });

Dash.init({
  id: 'vampy', name: 'Vampy Dash', fresh: true,
  pause: () => setPause(true),
  resume: () => setPause(false),
  playing: () => st > 1 && !paused && !document.hidden,
  save: () => (best > 0 ? { best: Math.floor(best) } : null),
  load(d) {
    if (!d || typeof d !== 'object') return false;
    const b = Math.max(best, Math.floor(+d.best) || 0);
    if (b > best) {
      best = b;
      try { localStorage.setItem('vampBest', best); } catch (e) {}
    }
    return true;
  }
});
})();
