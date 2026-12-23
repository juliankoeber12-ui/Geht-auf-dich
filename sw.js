// Service Worker für Offlinebetrieb (erzeugt von scripts/build-flat.mjs, nicht von Hand ändern)
// /api/* und /ws kommen NIE aus dem Cache.
const CACHE = "gad-1.27.1-flat-5edd986d";
const FILES = ["./","./app.css","./app.js","./barlow-condensed-latin-700-normal.woff2","./cards.json","./favicon.ico","./icon-180.png","./icon-192.png","./icon.svg","./index.html","./inter-latin-wght-normal.woff2","./manifest.webmanifest","./three.min.js"];
// Neue Version: erst alles frisch vom Server laden (cache: "reload", nicht aus dem Browser-Cache),
// dann alle offenen Fenster fragen. Antwortet eines mit "hold" (Partie oder Raum läuft), wartet dieser
// Service Worker. Will ein Fenster ihn später freigeben ("activate", im Menü, siehe js/app/update.js), fragt er die
// übrigen Fenster erneut; erst wenn keines mehr festhält, übernimmt er. Antwortet keines, übernimmt er sofort.
// Gefragt wird jedes Mal neu, weil der Browser einen wartenden Service Worker zwischendurch beenden darf.
let round = 0;
const held = new Map(); // Fragerunde → hat jemand festgehalten?
function ask(except) {
  const id = Date.now() + "-" + ++round; // eindeutig, auch wenn der Browser den Service Worker neu gestartet hat
  held.set(id, false);
  return self.clients.matchAll({ type: "window", includeUncontrolled: true })
    .then((cs) => cs.filter((c) => c.id !== except))
    .then((cs) => {
      cs.forEach((c) => c.postMessage({ t: "sw-installed", round: id, cache: CACHE }));
      return new Promise((r) => setTimeout(r, cs.length ? 1500 : 0));
    })
    .then(() => { const h = held.get(id); held.delete(id); return h; });
}
self.addEventListener("message", (e) => {
  const d = e.data || {};
  if (d.t === "hold") {
    if (d.round == null) held.forEach((_, k) => held.set(k, true)); // Antwort ohne Runde (Version 1.10.0 vom ersten Stand)
    else if (held.has(d.round)) held.set(d.round, true);
  }
  if (d.t === "activate") e.waitUntil(ask(e.source && e.source.id).then((h) => (h ? null : self.skipWaiting())));
});
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))
      .then(() => (self.registration.active ? ask(null) : false))
      .then((h) => (h ? null : self.skipWaiting()))
  );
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
