// При изменении файлов игры увеличьте номер версии.
const SHELL = "birdid-shell-v23";
const DATA = "birdid-photos";
// Фото лежат на двух адресах Викисклада, голоса — на upload.wikimedia.org.
const MEDIA = ["upload.wikimedia.org", "thumb.wikimedia.org"];
const FILES = ["./", "index.html", "app.css", "app.js", "game.js","fx.js", "i18n.js", "facts.js", "texts_kk.js", "texts_ru.js", "texts_en.js", "birds.js", "photos.js", "sounds.js", "kzstatus.js", "filter.js", "nests.js", "nestfacts.js", "kzmoves.js", "manifest.webmanifest",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", (event) => {
  // "reload": берём файлы с сервера, а не из обычного кэша браузера, где может лежать старая версия.
  event.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("birdid-shell-") && k !== SHELL).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (MEDIA.includes(url.hostname)) {
    // Показанные фото и прослушанные голоса остаются доступными без интернета.
    event.respondWith(caches.open(DATA).then(async (cache) => {
      const hit = await cache.match(event.request);
      if (hit) return hit;
      const response = await fetch(event.request);
      if (response.ok) cache.put(event.request, response.clone());
      return response;
    }));
  } else if (url.origin === self.location.origin) {
    event.respondWith(caches.match(event.request, { ignoreSearch: true }).then((hit) => hit || fetch(event.request)));
  }
});
