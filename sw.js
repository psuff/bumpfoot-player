// Keeps the app itself available offline. Always asks the server for the newest version first.
const C='bumpfoot-20261229-222006',F=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('bumpfoot-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.txt'))return;
const page=e.request.mode==='navigate';
e.respondWith(fetch(page?new Request(u.href,{cache:'no-cache'}):e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(page?'./':e.request,x))}return r}).catch(()=>caches.match(page?'./':e.request)))});
