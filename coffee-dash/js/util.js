const W = (window.WAW = {});

W.INK = '#2b1823';
W.TAU = Math.PI * 2;
W.FONT = '"Luckiest Guy", "Baloo 2", sans-serif';
W.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

W.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
W.lerp = (a, b, t) => a + (b - a) * t;
W.damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
W.rand = (a, b) => a + Math.random() * (b - a);
W.ri = (a, b) => Math.floor(W.rand(a, b + 1));
W.pick = list => list[Math.floor(Math.random() * list.length)];
W.smooth = t => t * t * (3 - 2 * t);
W.out = t => 1 - Math.pow(1 - t, 3);

W.hash = n => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};

W.spring = (o, key, target, k, c, dt) => {
  const vk = key + 'V';
  o[vk] = (o[vk] || 0) + ((target - o[key]) * k - (o[vk] || 0) * c) * dt;
  o[key] += o[vk] * dt;
};

W.rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));

W.mix = (a, b, t) => {
  if (t <= 0) return a;
  if (t >= 1) return b;
  const p = W.rgb(a), q = W.rgb(b);
  return '#' + p.map((v, i) => Math.round(W.lerp(v, q[i], t)).toString(16).padStart(2, '0')).join('');
};

W.paint = (c, fill, lw = 4) => {
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (lw) {
    c.strokeStyle = W.INK;
    c.lineWidth = lw;
    c.stroke();
  }
};

W.ell = (c, x, y, rx, ry, fill, lw = 4, rot = 0) => {
  c.beginPath();
  c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, W.TAU);
  W.paint(c, fill, lw);
};

W.poly = (c, pts, fill, lw = 4, closed = true) => {
  c.beginPath();
  for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  if (closed) c.closePath();
  W.paint(c, fill, lw);
};

W.rect = (c, x, y, w, h, r, fill, lw = 4) => {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
  W.paint(c, fill, lw);
};

W.wire = (c, pts, w, color) => {
  c.beginPath();
  for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.strokeStyle = color;
  c.lineWidth = w;
  c.stroke();
};

W.hose = (c, x1, y1, kx, ky, x2, y2, w, color) => {
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo(kx, ky, x2, y2);
  c.strokeStyle = W.INK;
  c.lineWidth = w + 7;
  c.stroke();
  c.strokeStyle = color;
  c.lineWidth = w;
  c.stroke();
};

W.starPath = (c, x, y, r1, r2, n, rot = 0) => {
  c.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? r2 : r1;
    const a = rot + (i * Math.PI) / n;
    c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  c.closePath();
};

W.text = (c, str, x, y, size, fill, line = size * 0.22) => {
  c.font = `${size}px ${W.FONT}`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.strokeStyle = W.INK;
  c.lineWidth = line;
  c.strokeText(str, x, y);
  c.fillStyle = fill;
  c.fillText(str, x, y);
};
