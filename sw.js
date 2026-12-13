const CACHE_NAME = "buku-catatan-shell-v2";
const APP_SHELL = [
  "./", "./index.html", "./login.html", "./admin.html", "./catatan.html", "./editor.html",
  "./manifest.json", "./css/style.css",
  "./js/firebase-config.js", "./js/firebase.js", "./js/login.js", "./js/home.js",
  "./js/admin.js", "./js/catatan.js", "./js/editor.js", "./assets/icon.svg"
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
  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok && response.type === "basic") {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match("./login.html")))
  );
});
