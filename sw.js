/* Lull offline service worker. Cache-first, falling back to the network. */
const CACHE = "lull-offline-v3";
const PRECACHE = [
  "./",
  "./index.html",
  "./404.html",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png",
  "./og.jpg",
  "./assets/index-BMa3BlQp.js",
  "./assets/routes-CKukuc-b.js",
  "./assets/styles-BPX3u2T7.css",
  "./assets/fonts/atkinson.css",
  "./assets/fonts/atkinson-400-latin.woff2",
  "./assets/fonts/atkinson-400-latin-ext.woff2",
  "./assets/fonts/atkinson-700-latin.woff2",
  "./assets/fonts/atkinson-700-latin-ext.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("lull-offline-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    if (req.mode === "navigate") {
      const shell = await cache.match("./index.html") || await cache.match("./");
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) return fresh;
      } catch (e) {}
      if (shell) return shell;
    }
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === "basic") cache.put(req, res.clone());
      return res;
    } catch (e) {
      if (req.mode === "navigate") {
        const shell = await cache.match("./index.html") || await cache.match("./");
        if (shell) return shell;
      }
      return Response.error();
    }
  })());
});
