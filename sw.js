const C='blf-4',F=['./','index.html','manifest.json','frame.png','k-180.png','k-192.png','k-512.png','k-mask.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(n=>Promise.all(n.filter(k=>k!=C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
// الإنترنت أولاً حتى تظهر التعديلات، والنسخة المخزنة عند انقطاعه
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
