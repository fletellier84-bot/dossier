/* Service worker : garde l'appli disponible et affiche les notifications. */
const CACHE = 'dossier-v3';
const BASE = ['./', './index.html', './config.js', './manifest.webmanifest', './icon-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
self.addEventListener('push', e => {
  let p = {};
  try { p = e.data.json(); } catch (x) { try { p = { body: e.data.text() }; } catch (y) {} }
  const d = p.data || p, n = p.notification || {};
  const titre = d.title || n.title || 'Nouvelle pièce au dossier';
  const b = Number(d.badge);
  e.waitUntil(Promise.all([
    self.registration.showNotification(titre, { body: d.body || n.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: (d.h || '') + (d.tag || 'dossier'), renotify: true, data: { h: d.h || '', fil: d.tag === 'fil' } }),
    b > 0 && self.navigator.setAppBadge ? self.navigator.setAppBadge(b).catch(() => {}) : Promise.resolve(),
    self.clients.matchAll({ type: 'window' }).then(l => l.forEach(c => c.postMessage({ type: 'maj', h: d.h || '', fil: d.tag === 'fil' })))
  ]));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    const x = e.notification.data || {};
    for (const c of l) if ('focus' in c) { c.postMessage({ type: 'clic', h: x.h, fil: !!x.fil }); return c.focus(); }
    return self.clients.openWindow('./' + (x.h ? '?h=' + encodeURIComponent(x.h) + (x.fil ? '&vue=fil' : '') : ''));
  }));
});
