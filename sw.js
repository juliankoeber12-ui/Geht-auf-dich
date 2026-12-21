// Service Worker für Offlinebetrieb (erzeugt von scripts/build-flat.mjs, nicht von Hand ändern)
// /api/* und /ws kommen NIE aus dem Cache.
const CACHE = "gad-1.2.0-flat-0113dc42";
const FILES = ["./","./app.css","./app.js","./barlow-condensed-latin-700-normal.woff2","./cards.json","./icon-180.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./icon.svg","./index.html","./inter-latin-wght-normal.woff2","./manifest.webmanifest"];
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("gad-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\/api\//.test(url.pathname) || /\/ws$/.test(url.pathname) || url.pathname.endsWith("/healthz")) return; // immer zum Server
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      if (req.mode === "navigate") return caches.match("./index.html").then((r) => r || fetch(req));
      return fetch(req);
    })
  );
});
