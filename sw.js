const CACHE_NAME = "si-rtrw-pwa-v1";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

// Install: simpan kerangka aplikasi
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

// Activate: bersihkan cache lama jika ada update versi
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: utamakan jaringan agar data GAS selalu terbaru, gunakan cache untuk shell
self.addEventListener("fetch", (event) => {
  if (event.request.url.includes("script.google.com")) {
    return; // Jangan cache respon langsung dari Google Apps Script
  }
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
