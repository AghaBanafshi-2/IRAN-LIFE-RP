const CACHE='iran-life-shell-v1';
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(['./','./index.html','./manifest.webmanifest']);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 event.respondWith((async()=>{
  const cached=await caches.match(req);if(cached)return cached;
  try{
   const response=await fetch(req);
   if(response&&response.status===200&&(response.type==='basic'||response.type==='cors')){
    const cache=await caches.open(CACHE);cache.put(req,response.clone()).catch(()=>{});
   }
   return response;
  }catch(error){const fallback=await caches.match('./index.html');if(fallback&&req.mode==='navigate')return fallback;throw error}
 })())
});
