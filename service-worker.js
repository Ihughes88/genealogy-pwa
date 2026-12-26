// Launcher cache v2: refresh online navigations and preserve an offline shell.
const CACHE_NAME = "genealogy-pwa-shell-v2";
const CACHE_PREFIX = "genealogy-pwa-shell-";
const SHELL_FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];
const SHELL_URLS = SHELL_FILES.map(path => new URL(path, self.registration.scope).href);
const HOME_URL = SHELL_URLS[0];
const INDEX_URL = SHELL_URLS[1];
const STATIC_URLS = new Set(SHELL_URLS.slice(2));

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL_URLS.map(url => new Request(url, {cache: "reload"}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request, cacheKey, fallbackKey) {
  const cache = await caches.open(CACHE_NAME).catch(() => null);
  try {
    const response = await fetch(request, {cache: "no-cache"});
    if (response.ok && cache) {
      try { await cache.put(cacheKey, response.clone()); }
      catch (err) { console.warn("Launcher cache write failed:", err); }
    }
    return response;
  } catch (err) {
    const cached = cache && (await cache.match(cacheKey) || (fallbackKey && await cache.match(fallbackKey)));
    if (cached) return cached;
    throw err;
  }
}

// Only the launcher HTML, icon and manifest are cached. The embedded Apps
// Script app, Google sign-in, source files and database responses remain live.
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate" &&
      (url.pathname === new URL(HOME_URL).pathname || url.pathname === new URL(INDEX_URL).pathname)) {
    // Canonicalize the local launcher cache key, not the actual network URL.
    const cacheKey = url.pathname === new URL(HOME_URL).pathname ? HOME_URL : INDEX_URL;
    const fallbackKey = cacheKey === HOME_URL ? INDEX_URL : HOME_URL;
    event.respondWith(networkFirst(request, cacheKey, fallbackKey));
    return;
  }
  if (STATIC_URLS.has(url.href)) {
    event.respondWith(networkFirst(request, url.href));
  }
});
