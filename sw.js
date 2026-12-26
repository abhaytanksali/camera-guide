// Saves the whole guide on the phone at the first open, then always opens the saved copy.
// The browser compares this file when online. A new VERSION fetches a fresh copy for the next open.
const VERSION="d0391a40df",NAME="camera-steps-"+VERSION,FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("camera-steps-")&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(NAME).then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==="navigate"?c.match("index.html"):null))).then(h=>h||fetch(r)))});
