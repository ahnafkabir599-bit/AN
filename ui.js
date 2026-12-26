// Icons, toast message and weather effects
const ICONS = {
  menu: 'M4 6h16M4 12h16M4 18h16', home: 'M3 11l9-8 9 8M5 10v10h14V10', cart: 'M3 4h2l3 12h10l2-8H6M9 20h.01M17 20h.01',
  bell: 'M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4', user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 15-5 16 0',
  box: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10', mail: 'M3 5h18v14H3zM3 7l9 7 9-7', globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c4 5 4 13 0 18-4-5-4-13 0-18',
  sun: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1', plus: 'M12 5v14M5 12h14',
  edit: 'M4 20h4L20 8l-4-4L4 16z', trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', check: 'M4 12l5 5L20 6', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', out: 'M10 4H5v16h5M14 8l4 4-4 4M18 12H9'
};
const WHERE = {
  menu: '[onclick^="menu."]', home: '[href="#home"]', cart: '[href="#cart"],[onclick^="add("],[href="#checkout"]', bell: '[href="#notifications"],[onclick="tab=\'t\';editing=null;show()"]',
  user: '[href="#profile"],[onclick="tab=\'a\';show()"]', box: '[href^="#orders"],[href="#products"],[onclick="tab=\'o\';show()"],[onclick="tab=\'p\';editing=null;show()"],[onclick="tab=\'c\';editing=null;show()"],[onclick^="otab="]',
  mail: '[href="#contact"],[onclick^="resetPassword"],[onclick="tab=\'k\';editing=null;show()"]', globe: '#langBtn', sun: '[onclick^="theme"],[onclick="tab=\'w\';show()"],[onclick^="setW("]',
  edit: '[href="#edit"],[onclick^="editing="],[onclick^="review("],[onclick="tab=\'r\';show()"],[onclick="tab=\'n\';editing=null;show()"]', trash: '[data-del],[onclick^="del("],[onclick^="remove"],[onclick^="me().cart"]',
  check: '[onclick^="order("],[onclick^="mark("],[onclick^="sendReview"],form button', copy: '[data-c]', out: '[onclick^="logout"]', plus: '[href="#register"]'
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

let weather = 'normal', drops = [], flash = 0, ctx, canvas, finger = null;
function setWeather(kind) {
  document.body.dataset.weather = kind; // picks the header banner
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || kind === weather) return;
  weather = kind;
  if (!canvas) {
    canvas = document.createElement('canvas'); canvas.className = 'sky'; canvas.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:8'; document.body.append(canvas); ctx = canvas.getContext('2d');
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    resize(); addEventListener('resize', resize);
    ['pointerdown', 'pointermove', 'touchmove'].forEach(n => addEventListener(n, e => { const p = e.touches?.[0] || e; finger = {x: p.clientX, y: p.clientY, at: Date.now()}; }, {passive: true}));
    draw();
  }
  const count = {winter: 70, rainy: 110, lightning: 130, desert: 120}[kind] || 0;
  drops = Array.from({length: count}, () => ({x: Math.random() * innerWidth, y: Math.random() * innerHeight, z: .3 + Math.random() * .7, vx: 0}));
}
function draw() {
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const rain = weather === 'rainy' || weather === 'lightning';
  if (weather === 'desert') { ctx.fillStyle = 'rgba(224,160,70,.09)'; ctx.fillRect(0, 0, w, h); }
  for (const d of drops) {
    if (finger && Date.now() - finger.at < 250) {
      const dx = d.x - finger.x, dy = d.y - finger.y, far = Math.hypot(dx, dy);
      if (far < 90 && far > 0) { d.vx += dx / far * 1.5; d.y += dy / far * 6; }
    }
    d.vx *= .92;
    if (weather === 'desert') { d.x += d.z * 5 + d.vx; d.y += Math.sin(d.x / 40) * .6; ctx.fillStyle = `rgba(190,130,50,${d.z})`; ctx.fillRect(d.x, d.y, d.z * 4, d.z * 2); }
    else if (rain) { d.x += d.vx - 1; d.y += d.z * 14; ctx.strokeStyle = `rgba(80,140,200,${d.z * .7})`; ctx.lineWidth = d.z * 1.6; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + 2, d.y - d.z * 16); ctx.stroke(); }
    else {
      d.x += Math.sin((d.y + d.z * 300) / 50) * d.z * .6 + d.vx; d.y += d.z * 1.4;
      const r = d.z * 6;
      ctx.strokeStyle = `rgba(110,170,225,${d.z})`; ctx.lineWidth = d.z * 1.5; ctx.beginPath();
      for (let a = 0; a < 3; a++) { const c = Math.cos(a * Math.PI / 3) * r, s = Math.sin(a * Math.PI / 3) * r; ctx.moveTo(d.x - c, d.y - s); ctx.lineTo(d.x + c, d.y + s); }
      ctx.stroke();
    }
    if (d.y > h + 20) d.y = -20;
    d.x = (d.x + w) % w;
  }
  if (weather === 'lightning') {
    if (!flash && Math.random() < .003) flash = 1;
    if (flash) { ctx.fillStyle = `rgba(150,170,255,${flash * .25})`; ctx.fillRect(0, 0, w, h); flash = Math.max(0, flash - .04); }
  }
  requestAnimationFrame(draw);
}
