const C='corvara-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','maps/overview.jpg','maps/dec28.jpg','maps/dec29.jpg','maps/dec30.jpg','maps/dec31.jpg','maps/jan01.jpg','maps/jan02.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Network first (so edits show up), cache as fallback for the mountain.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
