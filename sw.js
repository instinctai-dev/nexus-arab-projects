const V = "nexus-v5";
const SHELL = ["/", "/index.html", "/css/app.css", "/js/app.js", "/js/data.js", "/img/hero.webp", "/manifest.webmanifest", "/icons/icon.svg", "/icons/icon-192.png",
  "/fonts/cairo-latin-wght-normal.woff2", "/fonts/cairo-arabic-wght-normal.woff2", "/fonts/el-messiri-arabic-wght-normal.woff2"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("message", e => { if (e.data === "skip") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return; const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === "navigate") { // network first, fall back to cached shell
    e.respondWith(fetch(r).then(res => { caches.open(V).then(c => c.put("/", res.clone())); return res; }).catch(() => caches.match("/")));
    return;
  }
  if (/\.(webp|png|jpg|svg|woff2)$/.test(u.pathname)) { // cache first (images/fonts)
    e.respondWith(caches.match(r).then(h => h || fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; })));
    return;
  }
  e.respondWith(caches.match(r).then(h => { const n = fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; }).catch(() => h); return h || n; })); // stale-while-revalidate
});
