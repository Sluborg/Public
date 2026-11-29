/* Network first: always the newest version when online, cached copy when offline. */
const CACHE = 'stamovning-lite-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  e.respondWith((async () => {
    try{
      const res = await fetch(r);
      if (res && (res.ok || res.type === 'opaque')){ const c = await caches.open(CACHE); c.put(r, res.clone()).catch(() => {}); }
      return res;
    }catch(err){
      const hit = await caches.match(r, { ignoreSearch: true }); if (hit) return hit;
      throw err;
    }
  })());
});
