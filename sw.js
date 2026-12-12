const C='cozy-farm-017a445191';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=='cozy-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin){if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open('cozy-fonts').then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{c.put(r,n.clone());return n}))));return}
 if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){e.respondWith(fetch(r,{cache:'no-store'}).then(n=>{const k=n.clone();caches.open(C).then(c=>c.put('./',k));return n}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r)))});
