// newest version first; the saved copy only when there is no internet. Touches only this app's own cache.
const K='jgis-assessment-1', F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(K).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k.startsWith('jgis-assessment-')&&k!==K).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin) return; const page=e.request.mode==='navigate'; e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); e.waitUntil(caches.open(K).then(x=>x.put(page?'./':e.request,c))); } return r; }).catch(()=>caches.match(page?'./':e.request).then(r=>r||Response.error()))); });
