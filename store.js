// All data is saved on your own server. When the tunnel link changes, update this line only.
const STORAGE_URL = "https://companion-maintaining-notify-cite.trycloudflare.com";

let adminPassword = '', queue = Promise.resolve();
async function api(path, body) {
  const headers = {};
  if (adminPassword) headers['X-Admin-Password'] = encodeURIComponent(adminPassword);
  else if (localStorage.token) headers.Authorization = 'Bearer ' + localStorage.token;
  if (body) headers['Content-Type'] = 'application/json';
  const res = await fetch(`${STORAGE_URL}/${path}`, {headers, cache: 'no-store', method: body ? 'POST' : 'GET', body: body && JSON.stringify(body)});
  const text = await res.text();
  const data = JSON.parse(text, (k, v) => typeof v === 'string' && v.startsWith('media/') ? `${STORAGE_URL}/${v}` : v);
  if (!res.ok) throw new Error(data.error);
  return data;
}
async function load() {
  await queue;
  const d = await api('api/db');
  if (!adminPassword) {
    if (d.email) localStorage.email = d.email;
    else { localStorage.removeItem('email'); localStorage.removeItem('token'); }
  }
  return d;
}
// Admin sends only the list that changed. Customers send their cart, new orders and new reviews.
function save(db, key) {
  const body = adminPassword ? {key, value: db[key]}
    : {user: db.users.find(u => u.email === localStorage.email) || {}, orders: db.orders, reviews: db.reviews};
  const request = api('api/db', body);
  queue = queue.then(() => request).catch(e => alert('Not saved: ' + e.message));
  return queue;
}
const readFile = f => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(f); });
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
// Cloudinary links get automatic format and quality
const media = s => {
  const url = (s || '').replace(/(res\.cloudinary\.com\/[^/]+\/(image|video)\/upload\/)/, '$1f_auto,q_auto/');
  return /^data:video|\/video\/upload\/|\.(mp4|webm|mov)$/.test(url) ? `<video src="${url}" muted autoplay loop playsinline></video>` : `<img src="${url}" alt="">`;
};
const price = p => Math.round(p.price * (1 - (p.offer || 0) / 100));
const uid = () => Date.now().toString(36);
