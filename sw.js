const VERSION='1.1.0';
const PREFIX='orderflow-lab:'+self.registration.scope+':';
const CACHE=PREFIX+VERSION;
const root=new URL('./',self.registration.scope);
const files=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(files.map(f=>new Request(new URL(f,root),{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(new URL('./index.html',root))||fetch(req);})());return;}
 const key=files.map(f=>new URL(f,root).href).find(f=>f===u.href);if(key)event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(key)||fetch(req);})());
});
