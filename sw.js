const CACHE_NAME = "harrow-randomizer-v2";

const IMAGE_FILES = ["avalanche.jpg", "bear.jpg", "beating.jpg", "betrayal.jpg", "bigsky.jpg", "brassdwarf.jpg", "carnival.jpg", "courtesan.jpg", "cricket.jpg", "crows.jpg", "cyclone.jpg", "dance.jpg", "demonslantern.jpg", "desert.jpg", "eclipse.jpg", "emptythrone.jpg", "fiend.jpg", "foreigntrader.jpg", "forge.jpg", "hiddentruth.jpg", "idiot.jpg", "inquisitor.jpg", "joke.jpg", "juggler.jpg", "keep.jpg", "liar.jpg", "locksmith.jpg", "lost.jpg", "marriage.jpg", "midwife.jpg", "mountainman.jpg", "mutehag.jpg", "owl.jpg", "paladin.jpg", "peacock.jpg", "publican.jpg", "queenmother.jpg", "rabbitprince.jpg", "rakshasa.jpg", "sickness.jpg", "snakebite.jpg", "survivor.jpg", "tangledbriar.jpg", "teamster.jpg", "theater.jpg", "trumpet.jpg", "twin.jpg", "tyrant.jpg", "unicorn.jpg", "uprising.jpg", "vision.jpg", "wanderer.jpg", "waxworks.jpg", "wingedserpent.jpg"];

// App shell: changes often, so it's fetched fresh from the network whenever
// possible and only falls back to cache when offline.
const SHELL_ASSETS = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "data.js",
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
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll([...SHELL_ASSETS, ...STATIC_ASSETS]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

function isShellRequest(url) {
  return url.origin === self.location.origin &&
    SHELL_ASSETS.some((asset) => url.pathname.endsWith(asset.replace("./", "/")) || url.pathname === "/");
}

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  if (event.request.mode === "navigate" || isShellRequest(url)) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
