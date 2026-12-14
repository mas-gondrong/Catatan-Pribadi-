const CACHE_NAME = "buku-catatan-shell-v14";
const APP_SHELL = [
  "./", "./index.html", "./login.html", "./admin.html", "./catatan.html", "./editor.html",
  "./manifest.json", "./style.css",
  "./firebase-config.js", "./firebase.js", "./login.js", "./home.js",
  "./admin.js", "./catatan.js", "./editor.js", "./icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  // Jangan pernah cache request Firebase atau data catatan pribadi.
  if (url.hostname.includes("firebaseio.com") || url.hostname.includes("googleapis.com") || url.hostname.includes("gstatic.com")) return;
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  // Network-first: selalu ambil versi terbaru dari server; cache hanya cadangan offline.
  event.respondWith(
    fetch(request).then(response => {
      if (response.ok && response.type === "basic") {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match(request).then(cached => cached || caches.match("./login.html")))
  );
});
