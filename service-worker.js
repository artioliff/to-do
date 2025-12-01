/* ===========================================================
   SERVICE WORKER
   Cache offline + estratégia Network First
=========================================================== */

const CACHE_NAME = "artioli-tasks-v1";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",

  // CSS
  "./css/styles-dark.css",
  "./css/styles-light.css",
  "./css/styles-creative.css",

  // JS modules
  "./js/app.js",
  "./js/storage.js",
  "./js/tasks.js",
  "./js/filters.js",
  "./js/ui.js",
  "./js/edit.js",
  "./js/animate.js",
  "./js/modal.js",
  "./js/sync.js",
  "./js/pwa.js",

  // icons
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  console.log("[SW] Install");

  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log("[SW] Caching app files");
      return cache.addAll(FILES_TO_CACHE);
    })
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("[SW] Activate");

  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return (
        cached ||
        fetch(event.request).catch(() => {
          // Se offline e requisição não está no cache
          return caches.match("./index.html");
        })
      );
    })
  );
});
