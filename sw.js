// STOCKSCAN — Service Worker
// Permite que la app funcione offline y sea instalable

const CACHE = "stockscan-v1";
const ASSETS = [
  "./stockscan.html",
  "./manifest.json"
];

// Instalar: guarda archivos en caché
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activar: limpia cachés viejos
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: sirve desde caché, si no hay conexión
self.addEventListener("fetch", e => {
  // Las llamadas al Apps Script siempre van a la red
  if (e.request.url.includes("script.google.com")) return;

  e.respondWith(
    caches.match(e.request).then(cached => {
      return cached || fetch(e.request).catch(() => caches.match("./stockscan.html"));
    })
  );
});
