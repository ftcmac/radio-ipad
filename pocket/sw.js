// Cache only the public Pocket app shell; never cache authenticated or external requests.
const CACHE='dashboard-pocket-shell-v16';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dashboard-pocket-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('Authorization')||!ASSETS.some(x=>new URL(x,self.registration.scope).href===u.href))return;event.respondWith(fetch(r,r.mode==='navigate'?{cache:'no-cache'}:undefined).then(res=>{if(res.ok){const copy=res.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)).catch(()=>{}))}return res}).catch(()=>caches.match(r).then(res=>res||Response.error())))});
