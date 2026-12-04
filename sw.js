// PoseBuddy service worker: app shell works offline after the first visit.
const V = 'pb-v6';
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'frames/frame-1.jpg',
  'frames/frame-2.jpg',
  'frames/frame-3.jpg',
  'frames/frame-4.jpg',
  'frames/frame-5.jpg',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== V && k !== 'pb-fonts').map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);

  if (/(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname)) {
    e.respondWith(
      caches.open('pb-fonts').then(c =>
        c.match(r).then(hit => {
          const net = fetch(r).then(x => {
            if (x && (x.ok || x.type === 'opaque')) c.put(r, x.clone());
            return x;
          }).catch(() => hit);
          return hit || net;
        })
      )
    );
    return;
  }

  if (u.origin !== location.origin) return;

  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r)
        .then(x => {
          if (x && x.ok) {
            const cl = x.clone();
            caches.open(V).then(c => c.put('index.html', cl));
          }
          return x;
        })
        .catch(() => caches.match('index.html', { ignoreSearch: true }))
    );
    return;
  }

  e.respondWith(
    caches.match(r).then(
      hit => hit || fetch(r).then(x => {
        if (x && x.ok) {
          const cl = x.clone();
          caches.open(V).then(c => c.put(r, cl));
        }
        return x;
      })
    )
  );
});
