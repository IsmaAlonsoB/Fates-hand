const CACHE_NAME = "harrow-randomizer-v3";

const IMAGE_FILES = ["avalanche.jpg", "bear.jpg", "beating.jpg", "betrayal.jpg", "bigsky.jpg", "brassdwarf.jpg", "carnival.jpg", "courtesan.jpg", "cricket.jpg", "crows.jpg", "cyclone.jpg", "dance.jpg", "demonslantern.jpg", "desert.jpg", "eclipse.jpg", "emptythrone.jpg", "fiend.jpg", "foreigntrader.jpg", "forge.jpg", "hiddentruth.jpg", "idiot.jpg", "inquisitor.jpg", "joke.jpg", "juggler.jpg", "keep.jpg", "liar.jpg", "locksmith.jpg", "lost.jpg", "marriage.jpg", "midwife.jpg", "mountainman.jpg", "mutehag.jpg", "owl.jpg", "paladin.jpg", "peacock.jpg", "publican.jpg", "queenmother.jpg", "rabbitprince.jpg", "rakshasa.jpg", "sickness.jpg", "snakebite.jpg", "survivor.jpg", "tangledbriar.jpg", "teamster.jpg", "theater.jpg", "trumpet.jpg", "twin.jpg", "tyrant.jpg", "unicorn.jpg", "uprising.jpg", "vision.jpg", "wanderer.jpg", "waxworks.jpg", "wingedserpent.jpg"];

// App shell: changes often, so it's fetched fresh from the network whenever
// possible and only falls back to cache when offline.
const SHELL_ASSETS = [
  "./",
  "index.html",
  "style.css?v=3",
  "app.js?v=3",
  "data.js?v=3",
  "manifest.json",
];

// Static assets: never change once published, safe to serve from cache first.
const STATIC_ASSETS = [
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  ...IMAGE_FILES.map((f) => `images/${f}`),
];

self.addEventListener("install", (event) => {
  const shellRequests = SHELL_ASSETS.map((asset) =>
    new Request(new URL(asset, self.registration.scope), { cache: "reload" })
  );
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll([...shellRequests, ...STATIC_ASSETS]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.delete("harrow-randomizer-v2").then(() => self.clients.claim())
  );
});

function isShellRequest(url) {
  return SHELL_ASSETS.some((asset) => new URL(asset, self.registration.scope).href === url.href);
}

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  if (event.request.mode === "navigate" || isShellRequest(url)) {
    event.respondWith(
      fetch(event.request, { cache: "no-cache" })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          if (event.request.mode === "navigate") return cache.match("index.html");
          return cache.match(event.request);
        })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
