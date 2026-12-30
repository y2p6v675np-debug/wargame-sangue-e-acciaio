// La pagina si prende dalla rete se c'è; i dati (grandi) si scaricano una volta sola.
const C='wargame';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 if(/dati\d+\.bin$/.test(u.pathname))e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok){try{for(const k of await c.keys()){const v=new URL(k.url);if(v.pathname==u.pathname)await c.delete(k)}await c.put(e.request,r.clone())}catch(x){}}return r})());
 else e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone()).catch(()=>{});return r}catch(x){const h=await c.match(e.request);if(h)return h;throw x}})())});
