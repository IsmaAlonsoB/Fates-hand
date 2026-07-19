const CACHE_NAME = "harrow-randomizer-v1";

const IMAGE_FILES = ["avalanche.jpg", "bear.jpg", "beating.jpg", "betrayal.jpg", "bigsky.jpg", "brassdwarf.jpg", "carnival.jpg", "courtesan.jpg", "cricket.jpg", "crows.jpg", "cyclone.jpg", "dance.jpg", "demonslantern.jpg", "desert.jpg", "eclipse.jpg", "emptythrone.jpg", "fiend.jpg", "foreigntrader.jpg", "forge.jpg", "hiddentruth.jpg", "idiot.jpg", "inquisitor.jpg", "joke.jpg", "juggler.jpg", "keep.jpg", "liar.jpg", "locksmith.jpg", "lost.jpg", "marriage.jpg", "midwife.jpg", "mountainman.jpg", "mutehag.jpg", "owl.jpg", "paladin.jpg", "peacock.jpg", "publican.jpg", "queenmother.jpg", "rabbitprince.jpg", "rakshasa.jpg", "sickness.jpg", "snakebite.jpg", "survivor.jpg", "tangledbriar.jpg", "teamster.jpg", "theater.jpg", "trumpet.jpg", "twin.jpg", "tyrant.jpg", "unicorn.jpg", "uprising.jpg", "vision.jpg", "wanderer.jpg", "waxworks.jpg", "wingedserpent.jpg"];

const ASSETS = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "data.js",
  "manifest.json",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  ...IMAGE_FILES.map((f) => `images/${f}`),
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
