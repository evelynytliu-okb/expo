// 展覽手冊入口：先問網路、沒網路才用存的。各展手冊在自己的資料夾有自己的 sw.js，這裡不碰。版本 20261224-172814
const HOME = 'okb-expo-home', FILES = ['./', './index.html', './manifest.webmanifest'];
const base = self.registration.scope;
self.addEventListener('install', e => e.waitUntil(caches.open(HOME).then(c => Promise.all(FILES.map(u => fetch(new Request(u, {cache: 'reload'})).then(r => r.ok && c.put(u, r))))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { const u = e.request.url.split(/[?#]/)[0];
  if (e.request.method !== 'GET' || !FILES.some(f => new URL(f, base).href === u)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(HOME).then(c => c.put(u, k)); } return r; }).catch(() => caches.open(HOME).then(c => c.match(u)))); });
