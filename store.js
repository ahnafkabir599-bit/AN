// All data is saved here. To add cloud storage later, change only this file.
const idb = () => new Promise((ok, no) => {
  const r = indexedDB.open('anstore', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('s');
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
async function load() {
  const d = await idb();
  return new Promise(ok => {
    const r = d.transaction('s').objectStore('s').get('db');
    r.onsuccess = () => ok({notices:[], ticker:[], cats:[], products:[], users:[], orders:[], contacts:[], ...r.result});
  });
}
async function save(db) {
  const d = await idb();
  d.transaction('s', 'readwrite').objectStore('s').put(db, 'db');
}
const readFile = f => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(f); });
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const media = s => s?.startsWith('data:video') ? `<video src="${s}" muted autoplay loop playsinline></video>` : `<img src="${s || ''}" alt="">`;
const price = p => Math.round(p.price * (1 - (p.offer || 0) / 100));
const uid = () => Date.now().toString(36);
