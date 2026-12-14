const ROOT=new URL('./',self.location.href).href;
const PREFIX='qcm-rse-';const SUFFIX=':'+ROOT;const CACHE=PREFIX+'v1.2-pwa-1'+SUFFIX;
const ASSETS=['./','./index.html','./manifest.webmanifest','./pwa.js','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k.endsWith(SUFFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||!u.href.startsWith(ROOT))return;
if(r.mode==='navigate'){event.respondWith(caches.open(CACHE).then(async c=>await c.match('./index.html')||fetch(r)));return;}
if(ASSETS.some(p=>new URL(p,ROOT).href===u.href))event.respondWith(caches.open(CACHE).then(async c=>await c.match(r)||fetch(r)));});