# AN Store API. Run: python server.py   (data.json and media/ are created next to this file)
import base64, getpass, hashlib, hmac, json, os, re, secrets, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote

BASE = os.path.dirname(os.path.abspath(__file__))
DATA, MEDIA = os.path.join(BASE, 'data.json'), os.path.join(BASE, 'media')
PUBLIC = ['notices', 'ticker', 'cats', 'products', 'reviews', 'contacts']
TYPES = {'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif',
         'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov'}
FIELDS = ['name', 'phone', 'email', 'password', 'city', 'area', 'address']
LOCK, FAILS = threading.Lock(), {}
ADMIN = os.environ.get('ADMIN_PASSWORD') or getpass.getpass('Set admin password: ')
if len(ADMIN) < 8:
    raise SystemExit('Admin password must be at least 8 characters')
os.makedirs(MEDIA, exist_ok=True)

def read():
    db = {k: [] for k in PUBLIC + ['users', 'orders']}
    db['tokens'] = {}
    if os.path.exists(DATA):
        with open(DATA, encoding='utf-8') as f:
            db.update(json.load(f))
    return db

def write(db):
    with open(DATA + '.tmp', 'w', encoding='utf-8') as f:
        json.dump(db, f, ensure_ascii=False)
    os.replace(DATA + '.tmp', DATA)

def new_id():
    return secrets.token_hex(8)

def store_media(v):
    """Turn uploaded data URLs into files, and full media URLs into relative paths."""
    if isinstance(v, list):
        return [store_media(x) for x in v]
    if isinstance(v, dict):
        return {k: store_media(x) for k, x in v.items()}
    if not isinstance(v, str):
        return v
    m = re.match(r'data:([\w/+.-]+);base64,', v)
    if m:
        if m[1] not in TYPES:
            raise ValueError('Unsupported file type')
        raw = base64.b64decode(v[m.end():])
        name = hashlib.sha256(raw).hexdigest()[:24] + '.' + TYPES[m[1]]
        with open(os.path.join(MEDIA, name), 'wb') as f:
            f.write(raw)
        return 'media/' + name
    m = re.match(r'https?://.+/(media/[\w.]+)$', v)
    return m[1] if m else v

class Handler(BaseHTTPRequestHandler):
    def reply(self, code, body=b'', kind='application/json'):
        if not isinstance(body, bytes):
            body = json.dumps(body).encode()
        self.send_response(code)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Admin-Password')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Content-Type', kind)
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.reply(204)

    def ip(self):
        return self.headers.get('CF-Connecting-IP') or self.client_address[0]

    def blocked(self):
        recent = [t for t in FAILS.get(self.ip(), []) if time.time() - t < 600]
        FAILS[self.ip()] = recent
        return len(recent) >= 10

    def fail(self, message):
        FAILS.setdefault(self.ip(), []).append(time.time())
        self.reply(401, {'error': message})

    def who(self, db):
        given = self.headers.get('X-Admin-Password')
        admin = bool(given) and hmac.compare_digest(unquote(given).encode(), ADMIN.encode())
        email = db['tokens'].get(self.headers.get('Authorization', '')[7:])
        return admin, next((u for u in db['users'] if u['email'] == email), None)

    def do_GET(self):
        m = re.fullmatch(r'/media/([a-f0-9]+\.(\w+))', self.path)
        if m and os.path.isfile(os.path.join(MEDIA, m[1])):
            kind = next(k for k, v in TYPES.items() if v == m[2])
            with open(os.path.join(MEDIA, m[1]), 'rb') as f:
                return self.reply(200, f.read(), kind)
        if self.path == '/test.json':
            return self.reply(200, {'ok': True})
        if self.path != '/api/db':
            return self.reply(404, {'error': 'Not found'})
        if self.blocked():
            return self.reply(429, {'error': 'Too many attempts. Try again in 10 minutes'})
        with LOCK:
            db = read()
        admin, user = self.who(db)
        if self.headers.get('X-Admin-Password') and not admin:
            return self.fail('Wrong password')
        out = {k: db[k] for k in PUBLIC}
        if admin:
            out.update(users=db['users'], orders=db['orders'])
        else:
            out.update(users=[user] if user else [], email=user['email'] if user else None,
                       orders=[o for o in db['orders'] if user and o['email'] == user['email']])
        self.reply(200, out)

    def do_POST(self):
        if self.blocked():
            return self.reply(429, {'error': 'Too many attempts. Try again in 10 minutes'})
        try:
            size = int(self.headers.get('Content-Length', 0))
            is_admin = self.who({'tokens': {}, 'users': []})[0]
            if size > (90_000_000 if is_admin else 200_000):
                return self.reply(413, {'error': 'Upload is too large'})
            body = json.loads(self.rfile.read(size))
            with LOCK:
                db = read()
                code, out = self.handle_post(db, body)
                if code == 200:
                    write(db)
            if code == 401:
                return self.fail(out['error'])
            self.reply(code, out)
        except (ValueError, KeyError, TypeError, AttributeError) as e:
            self.reply(400, {'error': str(e) or 'Bad request'})

    def handle_post(self, db, body):
        admin, user = self.who(db)
        if self.path == '/api/login':
            email = str(body['email']).strip().lower()
            found = next((u for u in db['users'] if u['email'] == email), None)
            if not found:
                return 200, {'new': True}
            if not hmac.compare_digest(found['password'].encode(), str(body['password']).encode()):
                return 401, {'error': 'Wrong password'}
            token = secrets.token_urlsafe(32)
            db['tokens'][token] = email
            return 200, {'token': token, 'email': email}
        if self.path == '/api/profile':
            data = {k: str(body[k]).strip()[:1000] for k in FIELDS}
            data['email'] = data['email'].lower()
            if not all(data.values()) or len(data['password']) < 6 or '@' not in data['email']:
                return 400, {'error': 'Please fill in all fields'}
            if any(u is not user and u['email'] == data['email'] for u in db['users']):
                return 400, {'error': 'This email is already registered'}
            if user:
                old = user['email']
                for o in db['orders']:
                    if o['email'] == old:
                        o['email'] = data['email']
                user.update(data)
                db['tokens'] = {t: data['email'] if e == old else e for t, e in db['tokens'].items()}
                token = self.headers['Authorization'][7:]
            else:
                db['users'].append({**data, 'cart': []})
                token = secrets.token_urlsafe(32)
                db['tokens'][token] = data['email']
            return 200, {'token': token, 'email': data['email']}
        if self.path != '/api/db':
            return 404, {'error': 'Not found'}
        if admin:
            key = body['key']
            if key == 'orders':
                done = {o['id'] for o in body['value'] if o.get('done')}
                for o in db['orders']:
                    if o['id'] in done and not o.get('done'):
                        o.update(done=True, doneAt=int(time.time() * 1000))
            elif key in PUBLIC:
                db[key] = store_media(body['value'])
            else:
                return 400, {'error': 'Bad request'}
            return 200, {}
        if not user:
            return 401, {'error': 'Please log in again'}
        products = {p['id']: p for p in db['products']}
        user['cart'] = [i for i in body['user'].get('cart', []) if i in products][:100]
        seen = {o.get('cid') for o in db['orders']} | {o['id'] for o in db['orders']}
        for o in body['orders'][-100:]:
            p = products.get(o.get('pid'))
            if o['id'] in seen or not p:
                continue
            offer = min(max(float(p.get('offer') or 0), 0), 100)
            db['orders'].append({
                'id': new_id(), 'cid': str(o['id'])[:40], 'email': user['email'], 'pid': p['id'],
                'name': p['name'], 'desc': p.get('desc', ''), 'listPrice': p['price'], 'offer': offer,
                'price': int(float(p['price']) * (1 - offer / 100) + .5),
                'fee': 80 if user['city'] == 'Dhaka' else 130, 'at': int(time.time() * 1000)})
        seen = {r.get('cid') for r in db['reviews']} | {r['id'] for r in db['reviews']}
        for r in body['reviews']:
            if r['id'] in seen:
                continue
            o = next((o for o in db['orders'] if o['email'] == user['email'] and o['pid'] == r['pid']
                      and o.get('done') and not o.get('reviewed')), None)
            if o:
                o['reviewed'] = True
                db['reviews'].append({'id': new_id(), 'cid': str(r['id'])[:40], 'pid': o['pid'], 'name': user['name'],
                                      'stars': min(max(int(r['stars']), 1), 5), 'text': str(r['text'])[:1000]})
        return 200, {}

print('AN Store API running on http://127.0.0.1:8080')
ThreadingHTTPServer(('127.0.0.1', 8080), Handler).serve_forever()
