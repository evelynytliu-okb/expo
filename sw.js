// 展覽手冊入口：先問網路、沒網路才用存的。各展手冊在自己的資料夾有自己的 sw.js，這裡不碰。版本 20261224-175442
const HOME = 'okb-expo-home', FILES = ["./", "./index.html", "./manifest.webmanifest", "./assets/booth-medica2026.webp", "./assets/booth-whx2027.webp", "./assets/c-factory.webp", "./assets/c-oem.webp", "./assets/han-400.woff2", "./assets/han-600.woff2", "./assets/latin.woff2", "./assets/okb-reverse.svg", "./assets/p-autocode.webp", "./assets/p-direct.webp", "./assets/p-everyday.webp", "./assets/p-match.webp", "./assets/p-nexus.webp", "./assets/p-okpro.webp", "./assets/p-optima.webp", "./assets/p-secure.webp"];
const base = self.registration.scope, bare = u => u.split(/[?#]/)[0], mine = new Set(FILES.map(f => bare(new URL(f, base).href)));
self.addEventListener('install', e => e.waitUntil(caches.open(HOME).then(c => Promise.all(FILES.map(u => fetch(new Request(u, {cache: 'reload'})).then(r => r.ok && c.put(bare(new URL(u, base).href), r))))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { const u = bare(e.request.url), yt = u.startsWith('https://i.ytimg.com/vi/');
  if (e.request.method !== 'GET' || !(yt || mine.has(u))) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(HOME).then(c => c.put(u, k)); } return r; }).catch(() => caches.open(HOME).then(c => c.match(u)).then(r => r || Response.error()))); });
