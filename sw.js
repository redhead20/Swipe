const CACHE='swipe-offline-v14';
const local=['./','./index.html','./style.css?v=14','./manifest.webmanifest?v=10','./apple-touch-icon.png?v=10','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./js/offline.js?v=14','./js/app.js?v=14','./js/storage.js','./js/annotations.js','./js/pdf-viewer.js','./js/zoom.js','./js/export.js','./js/library.js'];
const remote=['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(local.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})));
 for(const url of remote){const response=await fetch(url,{mode:'cors',cache:'reload'});if(!response.ok)throw new Error('Dependency unavailable: '+url);await cache.put(url,response);}
 await cache.put(new URL('./offline-ready',self.registration.scope),new Response('ready'));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 for(const client of await self.clients.matchAll())client.postMessage('offline-ready');
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);if(!url.href.startsWith(self.registration.scope)&&!remote.includes(url.href))return;
 event.respondWith((async()=>{
 const cache=await caches.open(CACHE);
 if(req.mode==='navigate'){return (await cache.match('./index.html'))||fetch(req);}
 const hit=await cache.match(req);if(hit)return hit;
 return fetch(req);
 })());
});
