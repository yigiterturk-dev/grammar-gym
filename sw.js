const CACHE = "grammar-gym-v15";
const ASSETS = ["./", "./index.html", "./content.js", "./manifest.webmanifest", "./icon.svg", "./audio/manifest.json"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(ASSETS);
    try {
      const res = await fetch("audio/manifest.json", { cache: "no-store" });
      if (res.ok) {
        const list = await res.json();
        await c.addAll(list.map(h => "audio/" + h + ".mp3"));
      }
    } catch (err) {}
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(hit =>
      hit || fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match("./index.html"))
    )
  );
});
