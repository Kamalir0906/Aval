const C='aval-6903351f',LIB='https://www.gstatic.com/firebasejs/';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.addAll(["./", "index.html", "firebase-config.js", "cover.jpg", "manifest.json", "icon-192.png", "icon-512.png"]);await c.addAll(["https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js", "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js", "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js"]).catch(()=>{})}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('aval-')&&x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET')return;
if(u.startsWith(LIB))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
else if(u.startsWith(self.location.origin))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
