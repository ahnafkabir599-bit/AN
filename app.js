let db, timer;
const me = () => db.users.find(u => u.email === localStorage.email);
const theme = () => localStorage.dark = document.body.classList.toggle('dark') ? 1 : '';
if (localStorage.dark) document.body.classList.add('dark');
const DIST = 'Bagerhat,Bandarban,Barguna,Barishal,Bhola,Bogura,Brahmanbaria,Chandpur,Chapainawabganj,Chattogram,Chuadanga,Cox\'s Bazar,Cumilla,Dhaka,Dinajpur,Faridpur,Feni,Gaibandha,Gazipur,Gopalganj,Habiganj,Jamalpur,Jashore,Jhalokati,Jhenaidah,Joypurhat,Khagrachhari,Khulna,Kishoreganj,Kurigram,Kushtia,Lakshmipur,Lalmonirhat,Madaripur,Magura,Manikganj,Meherpur,Moulvibazar,Munshiganj,Mymensingh,Naogaon,Narail,Narayanganj,Narsingdi,Natore,Netrokona,Nilphamari,Noakhali,Pabna,Panchagarh,Patuakhali,Pirojpur,Rajbari,Rajshahi,Rangamati,Rangpur,Satkhira,Shariatpur,Sherpur,Sirajganj,Sunamganj,Sylhet,Tangail,Thakurgaon'.split(',');

const card = p => `<div class="card"><a href="#product/${p.id}">${media(p.files[0])}<div translate="no">${esc(p.name)}</div></a>
<b>৳${price(p)}</b> ${p.offer ? `<s>৳${p.price}</s>` : ''}<br><button onclick="add('${p.id}')">Add to cart</button></div>`;
const thumb = id => `<span class="thumb">${media(db.products.find(p => p.id === id)?.files?.[0])}</span>`;
const grid = l => l.length ? `<div class="grid">${l.map(card).join('')}</div>` : '<p>No products yet.</p>';
const recent = () => db.products.slice(-20).reverse();
function marquee(html, n, cls = '') {
  if (!n) return '';
  const one = html.repeat(Math.ceil(8 / n));
  return `<div class="run ${cls}"><div class="track" style="animation-duration:${Math.max(n, 8) * 3}s">${one + one}</div></div>`;
}
function need() { if (me()) return true; location.hash = 'login'; return false; }
function add(id) {
  if (!need()) return;
  (me().cart ||= []).push(id); save(db); toast(t('Added to cart'));
}

const pages = {
  home: () => `<input type="search" placeholder="Search products" list="names" onchange="location.hash='search/'+encodeURIComponent(this.value)">
<datalist id="names">${db.products.map(p => `<option value="${esc(p.name)}">`).join('')}</datalist>
<div class="notice">${db.notices.map((n, i) => `<a class="${i ? '' : 'on'}" ${n.cat ? `href="#cat/${n.cat}"` : ''}>${media(n.file)}</a>`).join('')}</div>
${marquee(db.ticker.map(t => `<span>${esc(t.text)}</span>`).join(''), db.ticker.length, 'ticker')}
<h2>Recently uploaded</h2>${marquee(recent().map(card).join(''), recent().length)}
${db.cats.map(c => `<h2>${esc(c.name)}</h2><div class="cat"><a href="#cat/${c.id}">${media(c.img)}${esc(c.name)}</a>
<div class="slide">${db.products.filter(p => p.cat === c.id).map(card).join('')}</div></div>`).join('')}
<footer><b>AN STORE</b><p>Your everyday online shop in Bangladesh.</p><a class="btn" href="#about">About Us</a> <a class="btn" href="#contact">Contact Us</a></footer>`,
  products: () => `<h2>All products</h2>${grid(db.products)}`,
  cat: id => grid(db.products.filter(p => p.cat === id)),
  search: q => `<h2>Results</h2>${grid(db.products.filter(p => p.name.toLowerCase().includes(decodeURIComponent(q).toLowerCase())))}<h2>Recently uploaded</h2>${grid(recent())}`,
  product: id => {
    const p = db.products.find(x => x.id === id);
    return p ? `<div class="detail"><div class="slide">${p.files.map(f => `<div class="shot" onclick="zoom(this)">${media(f)}</div>`).join('')}</div>
<div class="info"><h2 translate="no">${esc(p.name)}</h2><p><b>৳${price(p)}</b> ${p.offer > 0 ? `<s>৳${p.price}</s>` : ''}</p><p>${esc(p.desc)}</p><button onclick="add('${p.id}')">Add to cart</button><h2>Reviews</h2>${reviews(p.id)}</div></div>` : 'Product not found';
  },
  login: () => `<h2>Log in</h2><form onsubmit="event.preventDefault();login(this)">
<input name="email" type="email" placeholder="Email" required><input name="password" type="password" placeholder="Password" required><button>Log in</button></form>
<p><a class="btn" href="#register">Create account</a> <a class="btn" href="#contact">Forgot password</a></p>`,
  notifications: () => {
    if (!need()) return '';
    const l = alerts();
    localStorage['seen' + me().email] = Date.now();
    return `<h2>Notifications</h2>${l.map(a => `<div class="box"><b>${a.text}</b><br><span translate="no">${esc(a.name)}</span><br><small>${new Date(a.at).toLocaleString(BN ? 'bn-BD' : 'en-GB')}</small></div>`).join('') || '<p>No notifications yet.</p>'}`;
  },
  about: () => `<h2>About Us</h2><p>AN STORE is your everyday online shop in Bangladesh. We deliver inside Dhaka in 1–3 days and outside Dhaka in 2–5 days.</p>`,
  contact: () => `<h2>Contact Us</h2><button onclick="resetPassword()">Send password reset email</button><p>Forgot your password? Send us a message with your registered email and phone number.</p>
${db.contacts.map(c => `<a class="btn" target="_blank" rel="noopener" href="${link(c)}">${esc(c.type)}</a> `).join('') || '<p>No contact options added yet.</p>'}`,
  register: () => form('Register', {email: sessionStorage.pending}),
  edit: () => need() ? form('Edit profile', me()) : '',
  profile: () => {
    if (!need()) return '';
    const u = me();
    return `<h2>Profile <a href="#edit" aria-label="Edit profile"></a></h2><div class="box" translate="no">${esc(u.name)}<br>${esc(u.phone)}<br>${esc(u.email)}<br>${esc(u.address)}, ${esc(u.area)}, ${esc(u.city)}</div><button onclick="logout()">Log out</button>`;
  },
  cart: () => {
    if (!need()) return '';
    const l = items();
    return `<h2>Cart</h2>${l.map((p, i) => `<div class="box row">${thumb(p.id)}<div translate="no">${esc(p.name)}<br><b>৳${price(p)}</b></div><button onclick="me().cart.splice(${i},1);save(db);show()">Remove</button></div>`).join('') || 'Your cart is empty.'}
${l.length ? '<a class="btn" href="#checkout">Check out</a>' : ''}`;
  },
  checkout: () => {
    if (!need() || !items().length) return 'Your cart is empty.';
    const u = me(), l = items(), sum = l.reduce((a, p) => a + price(p), 0), fee = u.city === 'Dhaka' ? 80 : 130;
    return `<h2>Check out</h2><div class="box" translate="no">${esc(u.name)}<br>${esc(u.phone)}<br>${esc(u.address)}, ${esc(u.area)}, ${esc(u.city)}</div>
${l.map(p => `<div class="box row">${thumb(p.id)}<div translate="no">${esc(p.name)}</div><b>৳${price(p)}</b></div>`).join('')}
<div class="box"><span>Products</span> ৳${sum} + <span>Delivery</span> ৳${fee} (${fee === 80 ? '1–3' : '2–5'} <span>days</span>)<br><b><span>Total</span> ৳${sum + fee}</b></div><button onclick="order(${fee})">Confirm order</button>`;
  },
  done: () => { setTimeout(() => location.hash = 'home', 5000); return '<h2>Order confirmed</h2>'; },
  orders: tab => {
    if (!need()) return '';
    const all = db.orders.filter(o => o.email === me().email);
    const late = o => Date.now() - o.at >= 120000;
    const tabs = {review: all.filter(o => o.done && !o.reviewed), pending: all.filter(o => !o.done && !late(o)), toship: all.filter(o => !o.done && late(o)), recent: all.filter(o => o.done)};
    return `<h2>Orders</h2><p><span>Ordered</span>: ${all.length}, <span>Pending</span>: ${all.filter(o => !o.done).length}, <span>Delivered</span>: ${tabs.recent.length}</p>
<a class="btn" href="#orders/pending">Pendings</a> <a class="btn" href="#orders/toship">To Ship</a> <a class="btn" href="#orders/review">To Review</a> <a class="btn" href="#orders/recent">Recent Orders</a>
${(tabs[tab] || []).map(o => `<div class="box row">${thumb(o.pid)}<div translate="no"><a href="#product/${o.pid}">${esc(o.name)}</a><br><b>৳${o.price}</b></div>${tab === 'review' ? ` <button onclick="review('${o.id}')">Write review</button>` : ''}</div>`).join('')}`;
  }
};
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
const reviews = pid => db.reviews.filter(r => r.pid === pid).map(r => `<div class="box"><b>${esc(r.name)}</b> ${stars(r.stars)}<br>${esc(r.text)}</div>`).join('') || '<p>No reviews yet.</p>';
let rating = 0;
function rate(n) { rating = n; document.querySelectorAll('.star').forEach((b, i) => b.textContent = i < n ? '★' : '☆'); }
function review(oid) {
  rating = 0;
  app.insertAdjacentHTML('beforeend', `<dialog><h2>Your review</h2>${[1, 2, 3, 4, 5].map(n => `<button class="star" onclick="rate(${n})" aria-label="${n} stars">☆</button>`).join('')}
<textarea placeholder="Write your review" required></textarea><button onclick="sendReview('${oid}')">Done</button> <button onclick="this.closest('dialog').remove()">Cancel</button></dialog>`);
  app.lastElementChild.showModal();
}
function sendReview(oid) {
  const text = app.querySelector('dialog textarea').value.trim(), o = db.orders.find(x => x.id === oid);
  if (!rating || !text) return alert(t('Choose stars and write a review'));
  db.reviews.push({id: oid, pid: o.pid, name: me().name, stars: rating, text});
  o.reviewed = true; save(db); show();
}
async function login(el) {
  try {
    await auth.signInWithEmailAndPassword(el.email.value.trim(), el.password.value);
    db = await load(); location.hash = 'home';
  } catch { alert(t('Wrong email or password. New here? Tap Create account.')); }
}
async function logout() { await auth.signOut(); localStorage.removeItem('email'); db = await load(); location.hash = 'login'; }
async function resetPassword() {
  const email = prompt(t('Email'));
  if (!email) return;
  try { await auth.sendPasswordResetEmail(email.trim()); alert(t('If this account exists, a reset email has been sent.')); }
  catch (e) { alert(e.message); }
}
function link(c) {
  const v = c.value.trim(), id = encodeURIComponent(v.replace(/^@/, ''));
  if (c.type === 'WhatsApp') return 'https://wa.me/' + v.replace(/\D/g, '').replace(/^0/, '880');
  if (c.type === 'Gmail') return 'mailto:' + encodeURIComponent(v).replace('%40', '@');
  return {Instagram: 'https://instagram.com/', Facebook: 'https://facebook.com/', Telegram: 'https://t.me/'}[c.type] + id;
}
function form(title, u) {
  const f = (n, label) => `<input name="${n}" placeholder="${label}" value="${esc(u[n])}" required>`;
  return `<h2>${title}</h2><form onsubmit="event.preventDefault();profileSave(this)">${f('name', 'Name')}${f('phone', 'Phone number')}${f('email', 'Email')}<input name="password" type="password" minlength="6" placeholder="${me() ? 'New password (optional)' : 'Password (at least 6 characters)'}" ${me() ? '' : 'required'}>
<select name="city" required><option value="">City (district)</option>${DIST.map(d => `<option ${d === u.city ? 'selected' : ''}>${d}</option>`).join('')}</select>${f('area', 'Area (thana / upazila)')}
<textarea name="address" placeholder="Full address" required oninput="const w=this.value.split(/\\s+/);if(w.length>100)this.value=w.slice(0,100).join(' ');this.style.height='auto';this.style.height=this.scrollHeight+'px'">${esc(u.address)}</textarea><button>Done</button></form>`;
}
async function profileSave(el) {
  const {password, email, ...data} = Object.fromEntries(new FormData(el));
  try {
    let user = auth.currentUser;
    if (!user) user = (await auth.createUserWithEmailAndPassword(email.trim(), password)).user;
    else if (password) await user.updatePassword(password);
    await fs.doc('users/' + user.uid).set({...data, email: user.email}, {merge: true});
    localStorage.email = user.email; db = await load(); location.hash = 'profile';
  } catch (e) { alert(e.message); }
}
const items = () => (me().cart || []).map(id => db.products.find(p => p.id === id)).filter(Boolean);
function order(fee) {
  items().forEach((p, i) => db.orders.push({id: uid() + i, email: me().email, pid: p.id, name: p.name, price: price(p), listPrice: p.price, offer: p.offer || 0, desc: p.desc, fee, at: Date.now()}));
  me().cart = []; save(db); location.hash = 'done';
}
// Order updates for the logged-in customer, newest first
function alerts() {
  const email = me()?.email;
  return db.orders.filter(o => o.email === email).flatMap(o => [
    {text: 'Order confirmed', name: o.name, at: o.at},
    {text: 'Ready to ship', name: o.name, at: o.at + 120000},
    ...(o.done ? [{text: 'Delivered', name: o.name, at: o.doneAt || o.at}] : [])
  ]).filter(a => a.at <= Date.now()).sort((a, b) => b.at - a.at);
}
function badge() {
  const seen = +localStorage['seen' + me()?.email] || 0;
  document.getElementById('badge').textContent = alerts().filter(a => a.at > seen).length || '';
}
function show() {
  const [page, arg] = location.hash.slice(1).split('/');
  clearInterval(timer);
  app.innerHTML = (pages[page] || pages.home)(arg);
  badge();
  // Ticker moves at a steady 30 pixels per second, however long the text is
  app.querySelectorAll('.ticker .track').forEach(r => r.style.animationDuration = r.scrollWidth / 60 + 's');
  setWeather(db.weather || 'winter');
  if (BN) document.getElementById('langBtn').textContent = 'English';
  let n = 0;
  timer = setInterval(() => {
    const s = app.querySelectorAll('.notice a');
    if (s.length) { s[n % s.length].classList.remove('on'); s[++n % s.length].classList.add('on'); }
    app.querySelectorAll('.cat .slide').forEach(r => {
      const end = r.scrollLeft + r.clientWidth >= r.scrollWidth - 5;
      r.scrollTo({left: end ? 0 : r.scrollLeft + 170, behavior: 'smooth'});
    });
  }, 3800);
}
const offline = () => { app.textContent = 'Cannot reach the store server. Please try again later.'; };
// Show saved data at once, then check for newer data in the background
async function sync(force) {
  const v = ver, old = JSON.stringify(db);
  let next;
  try { next = await load(); } catch (e) { console.error(e); if (!db) offline(); return; }
  if (v !== ver) return;
  db = next;
  if (force || (JSON.stringify(db) !== old && !/^#(login|register|edit|done|search)/.test(location.hash) && !app.querySelector('dialog'))) show();
}
onhashchange = () => { if (db) show(); sync(); };
document.addEventListener('visibilitychange', () => document.hidden || sync());
sync(true);
