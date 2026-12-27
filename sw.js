const C='daju-v5';
const F=['./','index.html','css/style.css','js/i18n.js','js/health.js','js/daju.js','js/voice.js','js/camera.js','js/weather.js','js/app.js','assets/icon.svg','assets/camera-sample.jpg','assets/compost-heap.jpg','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
// network first, cache only when offline; never cache API calls
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/api/'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));}return r;}).catch(()=>caches.match(e.request)));});
