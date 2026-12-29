// Offline-Speicher für den Segelflug-Theorie Trainer (automatisch erzeugt von App-bauen.py)
const CACHE='segelflug-3c038d5e85';
const DATEIEN=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(DATEIEN)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'){ // Seite: erst Internet (für Updates), sonst gespeicherte Fassung
    e.respondWith(fetch(r).then(a=>{const k=a.clone();caches.open(CACHE).then(c=>c.put('index.html',k));return a;}).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(g=>{ // Rest (Icons, Schriften): gespeichert, im Hintergrund auffrischen
    const neu=fetch(r).then(a=>{if(a&&(a.ok||a.type==='opaque')){const k=a.clone();caches.open(CACHE).then(c=>c.put(r,k));}return a;}).catch(()=>g);
    return g||neu;
  }));
});
