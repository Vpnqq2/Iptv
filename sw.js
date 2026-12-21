const C='f2r-v8',key=u=>u.origin+u.pathname;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
const live=r.mode==='navigate'||/\.(json|txt|html)$|\/$/.test(u.pathname),k=key(u);
const grab=()=>fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(C).then(ch=>ch.put(k,c))}return x});
e.respondWith(live?grab().catch(()=>caches.match(k)):caches.match(k).then(m=>m||grab()))});
