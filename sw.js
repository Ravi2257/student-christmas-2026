/* Keeps the program and lyrics working if the Wi-Fi drops.
   Always tries the network first, so edits appear straight away. */
const CACHE = "christmas-2026-v5";
const SHELL = ["./", "index.html", "css/base.css", "css/pages.css",
  "js/boot.js", "js/data.js", "js/icons.js", "js/snow.js", "js/motion.js", "js/pages.js", "js/lyrics-view.js", "js/form.js", "js/app.js",
  "content/event.js", "content/songs.js", "content/lyrics.js", "content/meanings.js", "content/schedule.js", "content/contact.js",
  "assets/nativity-sm.webp", "assets/pine-top.webp", "assets/pine-bottom.webp",
  "assets/westville-bible-chapel-logo.png", "assets/christ-ambassadors-emblem.png", "assets/garland.webp", "assets/head-star.webp", "assets/head-bethlehem.webp", "assets/head-stable.webp", "assets/chapel.webp", "assets/christ-ambassadors-instagram-qr.jpeg", "assets/favicon.svg", "assets/people/bill.webp", "assets/people/eduardo.webp", "assets/people/bill-face.webp", "assets/people/eduardo-face.webp"];

self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;                       // never touch form submissions
  const url = new URL(req.url);
  const ours = url.origin === location.origin;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!ours && !font) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(req, { ignoreSearch: ours });
    if (font && saved) return saved;
    const net = fetch(req, ours ? { cache: "no-cache" } : {}).then(r => { if (r.ok) cache.put(req, r.clone()); return r; });
    if (!saved) return net;
    const slow = new Promise(res => setTimeout(() => res(saved), 3500));
    return Promise.race([net.catch(() => saved), slow]);
  })());
});