const PREFIX='anime-multiverse-pwa-'+self.registration.scope+'-';
const CACHE=PREFIX+'manual-28-v1';
const urls=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./artes-itens-lote18.js','./elenco-v26.js','./editor-artes-v28.js'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(urls.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
if(r.mode==='navigate'||u.pathname===new URL('./index.html',self.registration.scope).pathname){event.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(r,{cache:'no-store'});if(res.ok){await c.put('./index.html',res.clone());return res}}catch{}return (await c.match('./index.html'))||Response.error()})());return;}
if(urls.some(path=>new URL(path,self.registration.scope).href===u.href))event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(r))||fetch(r)})());});