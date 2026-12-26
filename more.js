// Orders, cancellation, search, menu and page extras
Object.assign(WORDS, {'Order Cancellation':'অর্ডার বাতিল','Cancel Order':'অর্ডার বাতিল করুন','Cancellation requested':'বাতিলের অনুরোধ পাঠানো হয়েছে','Enter your password':'আপনার পাসওয়ার্ড দিন','Confirm':'নিশ্চিত করুন','Delivery details':'ডেলিভারির তথ্য','No orders here.':'এখানে কোনো অর্ডার নেই।'});
const byProduct = l => [...l.reduce((m, o) => m.set(o.pid + o.price + !!o.cancelRequest, [...(m.get(o.pid + o.price + !!o.cancelRequest) || []), o]), new Map()).values()];
const orderLine = (g, extra = '') => `<div class="box row">${thumb(g[0].pid)}<div translate="no"><a href="#product/${g[0].pid}">${esc(g[0].name)}</a>${g.length > 1 ? ` <b>×${g.length}</b>` : ''}<br><b>৳${g[0].price * g.length}</b></div>${extra}</div>`;
pages.orders = tab => {
  if (!need()) return '';
  const all = db.orders.filter(o => o.email === me().email);
  const open = all.filter(o => !o.done), late = o => Date.now() - o.at >= 120000, done = all.filter(o => o.done);
  const lists = {
    pending: byProduct(open.filter(o => !late(o))).map(g => orderLine(g)),
    toship: byProduct(open.filter(late)).map(g => orderLine(g)),
    recent: done.slice().sort((a, b) => b.at - a.at).map(o => orderLine([o])),
    cancel: byProduct(open).map(g => orderLine(g, g[0].cancelRequest ? '<small>Cancellation requested</small>' : `<button data-cancel onclick="askCancel('${g.map(o => o.id)}')">Cancel Order</button>`))
  };
  return `<h2>Orders</h2><p><span>Ordered</span>: ${all.length}, <span>Pending</span>: ${open.length}, <span>Delivered</span>: ${done.length}</p>
<a class="btn" href="#orders/pending">Pendings</a> <a class="btn" href="#orders/toship">To Ship</a> <a class="btn" href="#orders/recent">Recent Orders</a> <a class="btn" href="#orders/cancel">Order Cancellation</a>
${tab ? lists[tab]?.join('') || '<p>No orders here.</p>' : ''}`;
};
function askCancel(ids) {
  const box = document.createElement('dialog');
  box.innerHTML = '<h2>Cancel Order</h2><input type="password" placeholder="Enter your password"><button>Confirm</button> <button>Cancel</button>';
  const [yes, no] = box.querySelectorAll('button');
  no.onclick = () => box.remove();
  yes.onclick = async () => {
    try {
      const user = auth.currentUser;
      await user.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(user.email, box.querySelector('input').value));
    } catch { return alert(t('Wrong password')); }
    try {
      const batch = fs.batch();
      ids.split(',').forEach(id => batch.update(fs.doc('orders/' + id), {cancelRequest: true}));
      await batch.commit();
      box.remove(); db = await load(); show(); toast(t('Cancellation requested'));
    } catch (e) { alert(e.message); }
  };
  document.body.append(box); box.showModal();
}

// Big total on check out, delivery details after confirming
let lastOrder;
const baseOrder = order, baseCheckout = pages.checkout, baseDone = pages.done, baseHome = pages.home;
order = fee => { lastOrder = {u: me(), list: grouped(items()), fee}; baseOrder(fee); };
pages.checkout = () => baseCheckout().replace('<br><b><span>Total</span>', '<br><b class="total"><span>Total</span>');
pages.done = () => {
  const head = baseDone();
  if (!lastOrder) return head;
  const {u, list, fee} = lastOrder, sum = list.reduce((a, [p, n]) => a + price(p) * n, 0);
  return `${head}<h2>Delivery details</h2><div class="box" translate="no">${esc(u.name)}<br>${esc(u.phone)}<br>${esc(u.address)}, ${esc(u.area)}, ${esc(u.city)}</div>
<div class="box">${list.map(([p, n]) => `<span translate="no">${esc(p.name)} ×${n}</span>`).join('<br>')}<br><span>Delivery</span> ৳${fee} (${fee === 80 ? '1–3' : '2–5'} <span>days</span>)<b class="total"><span>Total</span> ৳${sum + fee}</b></div>`;
};
// Tap a cart product to see its details
app.addEventListener('click', e => {
  const row = e.target.closest('.box.row');
  if (!row || location.hash !== '#cart' || e.target.closest('button')) return;
  const id = row.querySelector('button')?.getAttribute('onclick').match(/'(.+)'/)?.[1];
  if (id) location.hash = 'product/' + id;
});

// Search: partial matches, history and remove buttons
const past = () => { try { return JSON.parse(localStorage.searches) || []; } catch { return []; } };
function matches(q) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const score = p => { const name = p.name.toLowerCase(), parts = name.split(/\W+/); return words.filter(w => name.includes(w) || (w.length > 3 && parts.some(x => x.startsWith(w.slice(0, 3))))).length; };
  return db.products.map(p => [p, score(p)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
}
function search(q) {
  q = q.trim();
  if (!q) return;
  localStorage.searches = JSON.stringify([q, ...past().filter(x => x !== q)].slice(0, 8));
  location.hash = 'search/' + encodeURIComponent(q);
}
function suggest() {
  const q = document.getElementById('q').value.trim(), list = q ? matches(q).slice(0, 6).map(p => p.name) : past();
  document.getElementById('sug').innerHTML = list.map(x => `<div translate="no"><span data-q="${esc(x)}" onclick="search(this.dataset.q)">${esc(x)}</span>${q ? '' : `<button data-forget="${esc(x)}" aria-label="Remove"></button>`}</div>`).join('');
}
document.addEventListener('click', e => {
  const forget = e.target.closest('[data-forget]');
  if (forget) { localStorage.searches = JSON.stringify(past().filter(x => x !== forget.dataset.forget)); suggest(); }
  else if (!e.target.closest('.searchbox')) document.getElementById('sug')?.replaceChildren();
});
pages.home = () => baseHome().replace(/<input type="search"[\s\S]*?<\/datalist>/, `<div class="searchbox"><input type="search" id="q" placeholder="Search products" autocomplete="off" onfocus="suggest()" oninput="suggest()" onkeydown="if(event.key==='Enter')search(this.value)"><div id="sug"></div></div>`);
pages.search = q => `<h2>Results</h2>${grid(matches(decodeURIComponent(q)))}<h2>Recently uploaded</h2>${grid(recent())}`;

// Menu closes on an outside tap or the Back button
const closeMenu = () => menu.classList.remove('open');
new MutationObserver(() => { if (menu.classList.contains('open') && !history.state?.menu) history.pushState({menu: 1}, ''); })
  .observe(menu, {attributes: true, attributeFilter: ['class']});
addEventListener('popstate', closeMenu);
document.addEventListener('click', e => {
  if (!menu.classList.contains('open')) return;
  const a = e.target.closest('.menu a');
  if (a) { e.preventDefault(); closeMenu(); location.replace(a.getAttribute('href')); }
  else if (!e.target.closest('.menu, header button')) { e.preventDefault(); e.stopPropagation(); closeMenu(); history.back(); }
  else if (e.target.closest('.menu button:not(#langBtn)')) history.back();
}, true);

ICONS.x = 'M6 6l12 12M18 6L6 18';
WHERE.x = '[data-cancel],[data-forget]';
WHERE.box += ',[href="#orders/cancel"]';
