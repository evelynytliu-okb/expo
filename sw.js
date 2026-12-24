// 展覽手冊入口：先問網路、沒網路才用存的。各展手冊在自己的資料夾有自己的 sw.js，這裡不碰。版本 20261224-170004
const HOME = 'okb-expo-home', FILES = ['./', './index.html', './manifest.webmanifest'];
const base = self.registration.scope;
self.addEventListener('install', e => e.waitUntil(caches.open(HOME).then(c => Promise.all(FILES.map(u => fetch(new Request(u, {cache: 'reload'})).then(r => r.ok && c.put(u, r))))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  // MEDICA 手冊 2026-12 從根目錄搬到 medica2026/：把手機裡存過的發音檔一起搬過去，舊首頁丟掉
  let moved = false;
  if (await caches.has('medica26')) { const c = await caches.open('medica26');
    for (const req of await c.keys()) { if (!req.url.startsWith(base)) continue; const rest = req.url.slice(base.length); if (rest.includes('/')) continue;
      if (/\.bin$/.test(rest)) { const r = await c.match(req); if (r) await c.put(base + 'medica2026/' + rest, r); }
      moved = true; await c.delete(req); } }
  await self.clients.claim();
  if (moved) for (const w of await self.clients.matchAll({type: 'window'})) if (FILES.some(f => new URL(f, base).href === w.url.split(/[?#]/)[0])) w.navigate(w.url).catch(() => {}); })()));
self.addEventListener('fetch', e => { const u = e.request.url.split(/[?#]/)[0];
  if (e.request.method !== 'GET' || !FILES.some(f => new URL(f, base).href === u)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(HOME).then(c => c.put(u, k)); } return r; }).catch(() => caches.open(HOME).then(c => c.match(u)))); });
