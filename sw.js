const PREFIX='anime-multiverse-pwa-'+self.registration.scope+'-';
const CACHE=PREFIX+'multiverso-40-universe-dna-v1';
const urls=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./artes-itens-lote18.js','./artes-inimigos-v26.js?v=27-final','./artes-supremos-v27.js?v=27-final','./bosses-v27.js?v=27-final',...['naruto','db','bleach','op','jjk','hxh','ds','jojo'].map(w=>'./assets-v27/itens/dna-v40/'+w+'.webp')];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);const old='./bosses-v27.js?v=27-final';await c.addAll(urls.filter(url=>url!==old).map(url=>new Request(url,{cache:'reload'})));const fresh=await fetch(new Request('./bosses-v27.js?v=40-universe-dna-v1',{cache:'reload'}));if(!fresh.ok)throw Error('V40 indisponível');await c.put(old,fresh);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
if(r.mode==='navigate'||u.pathname===new URL('./index.html',self.registration.scope).pathname){event.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(r,{cache:'no-store'});if(res.ok){await c.put('./index.html',res.clone());return res}}catch{}return (await c.match('./index.html'))||Response.error()})());return;}
const image=u.pathname.startsWith(new URL('./assets-v27/',self.registration.scope).pathname);
if(image||urls.some(path=>new URL(path,self.registration.scope).href===u.href))event.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok&&image){try{await c.put(r,res.clone())}catch{}}return res})());});

