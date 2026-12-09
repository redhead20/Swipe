(async()=>{
 const status=document.getElementById('offlineStatus');
 if(window.pdfjsLib)pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
 if(!('serviceWorker' in navigator)){status.textContent='Offline access requires HTTPS and service worker support.';return;}
 try{
 const reg=await navigator.serviceWorker.register('./sw.js');
 const check=async()=>{const cache=await caches.open('swipe-offline-v14');const ready=await cache.match(new URL('./offline-ready',location.href));status.textContent=ready&&navigator.serviceWorker.controller?'✓ Ready for offline use':'Preparing offline access — keep the app open online.';};
 navigator.serviceWorker.addEventListener('controllerchange',check);
 navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='offline-ready')check();});
 const worker=reg.installing||reg.waiting||reg.active;
 if(worker)worker.addEventListener('statechange',()=>{if(worker.state==='redundant')status.textContent='Offline setup failed. Reopen online to retry.';else check();});
 await check();
 }catch(e){status.textContent='Offline setup failed. Reopen online to retry.';console.error(e);}
})();
