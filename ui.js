// Icons, toast message and weather effects
const ICONS = {
  phone: 'M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2', camera: 'M4 4h16v16H4zM12 8a4 4 0 100 8 4 4 0 000-8zM17 7h.01',
  people: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM3 20c0-6 12-6 12 0M16 5a3 3 0 010 6M18 14c3 1 3 3 3 6', send: 'M21 3L3 10l7 3 3 7zM10 13l5-5',
  menu: 'M4 6h16M4 12h16M4 18h16', home: 'M3 11l9-8 9 8M5 10v10h14V10', cart: 'M3 4h2l3 12h10l2-8H6M9 20h.01M17 20h.01',
  bell: 'M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4', user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 15-5 16 0',
  box: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10', mail: 'M3 5h18v14H3zM3 7l9 7 9-7', globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c4 5 4 13 0 18-4-5-4-13 0-18',
  sun: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1', plus: 'M12 5v14M5 12h14',
  edit: 'M4 20h4L20 8l-4-4L4 16z', trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', check: 'M4 12l5 5L20 6', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', out: 'M10 4H5v16h5M14 8l4 4-4 4M18 12H9'
};
const WHERE = {
  phone: '[data-contact="WhatsApp"]', camera: '[data-contact="Instagram"]', people: '[data-contact="Facebook"]', send: '[data-contact="Telegram"],[data-reset]',
  menu: '[onclick^="menu."]', home: '[href="#home"]', cart: '[href="#cart"],[onclick^="add("],[href="#checkout"]', bell: '[href="#notifications"],[onclick="tab=\'t\';editing=null;show()"]',
  user: '[href="#profile"],[onclick="tab=\'a\';show()"]', box: '[href^="#orders"],[href="#products"],[onclick="tab=\'o\';show()"],[onclick="tab=\'p\';editing=null;show()"],[onclick="tab=\'c\';editing=null;show()"],[onclick^="otab="]',
  mail: '[data-contact="Gmail"],[href="#contact"],[onclick="tab=\'k\';editing=null;show()"]', globe: '#langBtn', sun: '[onclick^="theme"],[onclick="tab=\'w\';show()"],[onclick^="setW("]',
  edit: '[href="#edit"],[onclick^="editing="],[onclick^="review("],[onclick="tab=\'r\';show()"],[onclick="tab=\'n\';editing=null;show()"]', trash: '[data-del],[onclick^="del("],[onclick^="remove"],[onclick^="me().cart"]',
  check: '[onclick^="order("],[onclick*="mark("],[onclick^="sendReview"],form button', copy: '[data-c]', out: '[onclick^="logout"]', plus: '[href="#register"]'
};
function addIcons() {
  for (const [name, selector] of Object.entries(WHERE)) document.querySelectorAll(selector).forEach(el => {
    if (el.querySelector(':scope > .ic')) return;
    el.insertAdjacentHTML('afterbegin', `<svg class="ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`);
  });
}
new MutationObserver(addIcons).observe(document.body, {childList: true, subtree: true});
addIcons();

function toast(text) {
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = text;
  document.body.append(el);
  setTimeout(() => el.remove(), 1800);
}

// Tap a product picture to see it large; tap again to close
function zoom(el) {
  const big = el.querySelector('img,video').cloneNode();
  if (big.tagName === 'VIDEO') big.controls = true;
  const box = document.createElement('dialog');
  box.className = 'zoom';
  box.append(big);
  box.onclick = () => box.remove();
  addEventListener('hashchange', () => box.remove(), {once: true});
  document.body.append(box);
  box.showModal();
}

document.body.dataset.weather = localStorage.weather || 'normal';
let weather = 'normal', drops = [], flash = 0, ctx, canvas, finger = null;
function setWeather(kind) {
  document.body.dataset.weather = localStorage.weather = kind; // remembered for the next loading screen
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || kind === weather) return;
  weather = kind;
  if (!canvas) {
    canvas = document.createElement('canvas'); canvas.className = 'sky'; canvas.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:8'; document.body.append(canvas); ctx = canvas.getContext('2d');
    const resize = () => { const r = devicePixelRatio || 1; canvas.width = innerWidth * r; canvas.height = innerHeight * r; ctx.setTransform(r, 0, 0, r, 0, 0); };
    canvas.style.width = canvas.style.height = '100%';
    resize(); addEventListener('resize', resize);
    ['pointerdown', 'pointermove', 'touchmove'].forEach(n => addEventListener(n, e => { const p = e.touches?.[0] || e; finger = {x: p.clientX, y: p.clientY, at: Date.now()}; }, {passive: true}));
    requestAnimationFrame(draw);
  }
  const count = {winter: 70, rainy: 110, lightning: 130, desert: 120}[kind] || 0;
  drops = Array.from({length: count}, () => ({x: Math.random() * innerWidth, y: Math.random() * innerHeight, z: .3 + Math.random() * .7, vx: 0}));
}
// Same colours and pace as the header scene; movement is per second, so it stays smooth on any screen
let last = 0;
function draw(now) {
  const w = innerWidth, h = innerHeight, t = now / 1000, dt = Math.min((now - last) / 1000, .05);
  last = now;
  ctx.clearRect(0, 0, w, h);
  const rain = weather === 'rainy' || weather === 'lightning';
  if (weather === 'desert') { ctx.fillStyle = 'rgba(227,183,107,.08)'; ctx.fillRect(0, 0, w, h); }
  for (const d of drops) {
    if (finger && Date.now() - finger.at < 250) {
      const dx = d.x - finger.x, dy = d.y - finger.y, far = Math.hypot(dx, dy);
      if (far < 90 && far > 0) { d.vx += dx / far * 250 * dt; d.y += dy / far * 120 * dt; }
    }
    d.vx *= Math.pow(.03, dt);
    d.x += d.vx * dt * 60;
    if (weather === 'desert') {
      d.x += (18 + d.z * 18) * dt; d.y += Math.sin(t + d.x / 60) * 6 * dt;
      ctx.fillStyle = `rgba(168,116,47,${d.z * .7})`; ctx.beginPath(); ctx.arc(d.x, d.y, d.z * 1.8, 0, 7); ctx.fill();
    } else if (rain) {
      d.y += (90 + d.z * 70) * dt; d.x -= 25 * dt;
      ctx.strokeStyle = `rgba(110,150,200,${d.z * .55})`; ctx.lineWidth = d.z * 1.3; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + 2.5, d.y - 11); ctx.stroke();
    } else {
      d.x += Math.sin(t * .6 + d.z * 20) * 8 * dt; d.y += (7 + d.z * 14) * dt;
      ctx.fillStyle = `rgba(150,192,232,${d.z * .8})`; ctx.beginPath(); ctx.arc(d.x, d.y, 1 + d.z * 2.6, 0, 7); ctx.fill();
    }
    if (d.y > h + 20) d.y = -20;
    d.x = (d.x + w) % w;
  }
  if (weather === 'lightning' && t % 6 < .4) { ctx.fillStyle = `rgba(170,180,255,${Math.sin(t % 6 / .4 * Math.PI) * .16})`; ctx.fillRect(0, 0, w, h); }
  requestAnimationFrame(draw);
}

// Animated header and bottom bar scenes, drawn in code (no pictures needed)
const SKY = {winter: ['#a9cbe8', '#eef6fc'], rainy: ['#4d5a66', '#8c99a3'], lightning: ['#10132b', '#3a3f6b'], desert: ['#9ec9ee', '#fbe3b4'], normal: ['#f7efe2', '#efe3cc']};
function paint(c, kind, t, header) {
  const w = c.clientWidth, h = c.clientHeight, r = window.devicePixelRatio || 1, g = c.getContext('2d');
  if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); }
  g.setTransform(r, 0, 0, r, 0, 0);
  const sky = g.createLinearGradient(0, 0, 0, h);
  SKY[kind].forEach((color, i) => sky.addColorStop(i, color));
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const dot = (x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const line = (color, size, points) => { g.strokeStyle = color; g.lineWidth = size; g.beginPath(); points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const hill = (base, height, move, color) => { g.fillStyle = color; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 8; x += 8) g.lineTo(x, h * base + Math.sin(x / 55 + move) * height); g.lineTo(w, h); g.fill(); };
  const many = (n, fn) => { for (let i = 0; i < n; i++) fn(i, (i * 97.3) % w, (i * 53.7) % h); };
  const clouds = color => many(9, i => { const x = (i * w / 7 + t * 7) % (w + 80) - 40; dot(x, 4, 24, color); dot(x + 24, 10, 18, color); });
  if (kind === 'winter') {
    hill(.74, 5, 1, '#dcebf7'); hill(.84, 4, 3, '#fff');
    if (header) [.03, .09, .91, .97].forEach((p, i) => { const x = w * p, s = 14 + i % 2 * 6; for (let k = 0; k < 3; k++) { g.fillStyle = '#2f5a55'; g.beginPath(); g.moveTo(x, h * .8 - s * (2.4 - k * .6)); g.lineTo(x - s * (.5 + k * .2), h * .8 - s * (1.2 - k * .6)); g.lineTo(x + s * (.5 + k * .2), h * .8 - s * (1.2 - k * .6)); g.fill(); } });
    many(36, (i, x, y) => dot(x + Math.sin(t * .6 + i) * 8, (y + t * (7 + i % 3 * 4)) % h, 1 + i % 3 * .7, '#fff'));
  } else if (kind === 'desert') {
    const sun = g.createRadialGradient(w * .84, h * .2, 3, w * .84, h * .2, h * .6 + Math.sin(t) * 4);
    sun.addColorStop(0, '#fff'); sun.addColorStop(.25, '#ffe27a'); sun.addColorStop(1, '#ffe27a00');
    g.fillStyle = sun; g.fillRect(0, 0, w, h);
    hill(.66, 9, 2, '#e3b76b'); hill(.82, 6, 4.5, '#d29c4c');
    many(30, (i, x, y) => dot((x + t * (18 + i % 4 * 6)) % w, h * .6 + y * .4, .8, '#a8742f'));
  } else if (kind === 'normal') {
    many(10, (i, x, y) => dot((x + t * 6) % w, y + Math.sin(t * .7 + i) * 6, 4 + i % 4 * 3, '#c59a4522'));
  } else {
    clouds(kind === 'rainy' ? '#6c7883' : '#242849');
    hill(.86, 2, 0, kind === 'rainy' ? '#56626c' : '#171a2e');
    many(45, (i, x, y) => { const yy = (y + t * (70 + i % 3 * 15)) % h; line('#cfe4ff99', 1, [[x, yy], [x - 3, yy + 9]]); });
    many(5, i => { const s = (t * .7 + i / 5) % 1; g.strokeStyle = `rgba(220,235,255,${1 - s})`; g.beginPath(); g.ellipse(w * (.1 + i * .2), h * .93, s * 16, s * 4, 0, 0, 7); g.stroke(); });
    if (kind === 'lightning' && t % 6 < .4) {
      g.fillStyle = '#aab4ff30'; g.fillRect(0, 0, w, h);
      const x = w * (.2 + (Math.floor(t / 6) * .37) % .6);
      line('#eef0ff', 2.5, [[x, 0], [x - 9, h * .3], [x + 5, h * .4], [x - 8, h * .68], [x + 2, h * .9]]);
      line('#c9ceff', 1, [[x + 5, h * .4], [x + 22, h * .55], [x + 18, h * .7]]);
    }
  }
}
// Night version of every weather for the dark theme
const dayPaint = paint;
paint = (c, kind, t, header) => {
  dayPaint(c, kind, t, header);
  if (!document.body.classList.contains('dark')) return;
  const g = c.getContext('2d'), w = c.clientWidth, h = c.clientHeight;
  g.fillStyle = 'rgba(6,10,34,.6)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(255,255,255,${.4 + .4 * Math.sin(t + i)})`; g.fillRect((i * 97.3) % w, (i * 29.7) % (h * .6), 1.5, 1.5); }
  g.fillStyle = '#f4f0d8'; g.beginPath(); g.arc(w * .86, h * .28, h * .11, 0, 7); g.fill();
};
const scenes = [...document.querySelectorAll('header.logo, .bar')].map(host => {
  const c = document.createElement('canvas'); c.className = 'scene'; host.prepend(c); return c;
});
let painted = '';
function animateScenes(now) {
  const kind = document.body.dataset.weather || 'winter';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const key = kind + innerWidth;
  if (!still || key !== painted) scenes.forEach(c => paint(c, SKY[kind] ? kind : 'normal', still ? 1 : now / 1000, !c.parentElement.classList.contains('bar')));
  painted = key;
  requestAnimationFrame(animateScenes);
}
if (scenes.length) requestAnimationFrame(animateScenes);
