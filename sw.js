'use strict';
const cacheName='forma-static-c0009cf676c9e8a';
const files=["index.html","manifest.webmanifest","assets/depth/quick.f3","assets/depth/post.f2","assets/depth/ob.f2","assets/depth/lat.f2","assets/depth/ao.f2","assets/depth/ant.f2","assets/depth/body.f3","assets/practice/punch.gif","assets/practice/prone.gif","assets/practice/turn.gif","assets/practice/external.gif","assets/atlas.png","assets/plates/1111.jpg","assets/plates/1112.png","assets/plates/1118.jpg","assets/plates/1119.png","assets/plates/1120.png","assets/plates/1122.jpg","assets/plates/1123.jpg","assets/plates/gray.png","assets/plates/subscapularis.png","assets/plates/m0-0.png","assets/plates/m0-1.png","assets/plates/m0-2.png","assets/plates/m0-3.png","assets/plates/m0-4.png","assets/plates/m0-5.png","assets/plates/m1-0.png","assets/plates/m1-1.png","assets/plates/m1-2.png","assets/plates/m1-3.png","assets/plates/m4-0.png","assets/plates/m4-3.png","assets/plates/m4-5.png","assets/plates/m4-7.png","assets/plates/m2-5.png","assets/icon-180.png","assets/icon-192.png","assets/icon-512.png","style.css","mobile.css","diet.css","muscles.css","motionlab.css","dissection.css","volume.css","shoulder.css","shoulder.js","shoulderday.css","shoulderday.js","poselab.css","poselab.js","posebody.css","posebody.js","pose-export.js","posturecheck.css","posturecheck.js","anatomy.js","catalog.js","motions.js","science.js","core.js","schedule.js","plate-data.js","editor.js","library.js","records.js","session.js","backup.js","coach.js","food-data.js","food-guides.js","nutrients.js","diet.js","meals.js","body-links.js","shoulder-links.js","body-outlines.js","shoulder-outlines.js","depth-data.js","dissection.js","relief.js","tissue.js","kinetics.js","backlab.js","muscles.js","fibers.js","anatomy-notes.js","anatomy-webgl.js","volume.js","boot.js"];
const url=file=>new URL('./'+file,self.registration.scope).href;
const allowed=new Set(files.map(url));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const target=await caches.open(cacheName);
 // Only cache the neutral application. Never cache imported data, auth or queries.
 // Limit simultaneous downloads on phones without serializing every atlas image.
 const queue=files.values();
 async function cacheNext(){
  for(const file of queue){
   const response=await fetch(url(file),{cache:'reload',credentials:'same-origin'});
   if(!response.ok||response.redirected||file!=='index.html'&&response.headers.get('content-type')?.includes('text/html'))throw Error('Unavailable static asset '+file);
   if(file==='index.html'&&!(await response.clone().text()).includes('id="app"'))throw Error('Invalid start page');
   await target.put(url(file),response)
  }
 }
 await Promise.all(Array.from({length:4},cacheNext))
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const existing=await caches.keys();
 await Promise.all(existing.filter(k=>k.startsWith('forma-static-')&&k!==cacheName).map(k=>caches.delete(k)));
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const base=req.url.split('#')[0];
 const key=base===url('')?url('index.html'):base;
 if(!allowed.has(key))return;
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(key))||fetch(req)))
});
