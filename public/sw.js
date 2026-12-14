const cache='nikita-15';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./manifest.webmanifest','./app-icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('nikita-')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){let copy=r.clone();caches.open(cache).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))});
