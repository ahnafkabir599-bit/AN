// Data and login: Firebase. Images and videos: Cloudinary.
let isAdmin = false, queue = Promise.resolve(), known = new Set();
const isAdminPage = location.pathname.endsWith('admin.html');
// The admin page uses its own app so its login does not mix with the customer login
const fire = firebase.initializeApp(firebaseConfig, isAdminPage ? 'admin' : '[DEFAULT]');
const auth = fire.auth(), fs = fire.firestore();
const ready = new Promise(ok => { const stop = auth.onAuthStateChanged(() => { stop(); ok(); }); });
const CONTENT = ['notices', 'ticker', 'cats', 'products', 'contacts'];
const list = async q => (await q.get()).docs.map(d => ({...d.data(), id: d.id}));

async function load() {
  await queue;
  await ready;
  const db = {notices: [], ticker: [], cats: [], products: [], contacts: [], users: [], orders: []};
  (await fs.collection('store').get()).forEach(d => db[d.id] = d.data().items);
  db.reviews = await list(fs.collection('reviews'));
  const user = auth.currentUser;
  if (isAdmin) {
    db.users = await list(fs.collection('users'));
    db.orders = await list(fs.collection('orders'));
  } else if (user) {
    const doc = await fs.doc('users/' + user.uid).get();
    if (doc.exists) db.users = [doc.data()];
    db.orders = await list(fs.collection('orders').where('uid', '==', user.uid));
  }
  if (!isAdmin) user ? localStorage.email = user.email : localStorage.removeItem('email');
  db.orders.sort((a, b) => a.at - b.at);
  known = new Set([...db.orders, ...db.reviews].map(x => x.id));
  return db;
}

async function write(db, key) {
  if (isAdmin) {
    if (CONTENT.includes(key)) await fs.doc('store/' + key).set({items: JSON.parse(JSON.stringify(db[key]))});
    if (key === 'orders') for (const o of db.orders.filter(o => o.done)) await fs.doc('orders/' + o.id).update({done: true, doneAt: o.doneAt || Date.now()});
    if (key === 'reviews') for (const id of known) {
      if (!db.orders.some(o => o.id === id && !o.reviewed) && !db.reviews.some(r => r.id === id)) await fs.doc('reviews/' + id).delete();
    }
    return;
  }
  const user = auth.currentUser, me = db.users[0];
  if (!user || !me) return;
  const batch = fs.batch(), added = [];
  batch.update(fs.doc('users/' + user.uid), {cart: me.cart || []});
  for (const o of db.orders.filter(o => !known.has(o.id))) {
    const ref = fs.collection('orders').doc();
    o.id = ref.id; added.push(ref.id);
    batch.set(ref, {uid: user.uid, email: user.email, pid: o.pid, name: o.name, desc: o.desc || '', price: Number(o.price),
      listPrice: Number(o.listPrice), offer: Number(o.offer) || 0, fee: o.fee, at: o.at, done: false, reviewed: false});
  }
  for (const r of db.reviews.filter(r => !known.has(r.id))) {
    added.push(r.id);
    batch.set(fs.doc('reviews/' + r.id), {pid: r.pid, name: r.name, stars: r.stars, text: r.text});
    batch.update(fs.doc('orders/' + r.id), {reviewed: true});
  }
  await batch.commit();
  added.forEach(id => known.add(id));
}
function save(db, key) {
  queue = queue.then(() => write(db, key)).catch(e => alert('Not saved: ' + e.message));
  return queue;
}
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
// Cloudinary links get automatic format and quality
const media = s => {
  const url = (s || '').replace(/(res\.cloudinary\.com\/[^/]+\/(image|video)\/upload\/)/, '$1f_auto,q_auto/');
  return /\/video\/upload\//.test(url) ? `<video src="${esc(url)}" muted autoplay loop playsinline></video>` : `<img src="${esc(url)}" alt="">`;
};
const price = p => Math.round(p.price * (1 - (p.offer || 0) / 100));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
