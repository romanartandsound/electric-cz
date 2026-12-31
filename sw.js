const CACHE = 'electric-cz-v0506';
const FILES = ['./','./index.html','./privacy.html','./style.css','./app.js','./analytics.js','./sync.js','./manifest.json','./icon-192.png','./icon-512.png','./favicon.ico'];
const ROOT = new URL('./', self.location.href);
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(url => new Request(url, {cache:'reload'}))))));
self.addEventListener('message', e => { if (e.data?.type === 'SKIP_WAITING') e.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith('electric-cz-') && k !== CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(e.request, {ignoreSearch: e.request.mode === 'navigate' && [ROOT.pathname, ROOT.pathname+'index.html', ROOT.pathname+'privacy.html'].includes(url.pathname)});
    if (cached) return cached;
    try { return await fetch(e.request); }
    catch { return new Response('Offline — resource unavailable', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}}); }
  })());
});
