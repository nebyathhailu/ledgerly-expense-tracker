// Ledgerly service worker — plain runtime caching (no build step required).
//
// Strategy:
//   - Navigations (HTML pages):     network-first, cache fallback, then /offline
//   - Static assets (_next, icons): cache-first (they're content-hashed by Next.js)
//   - Everything cross-origin (Supabase, fonts CDN, etc.): left alone entirely
//
// This gives "opens instead of erroring" offline support for pages you've
// already visited. It does not queue writes made while offline — that would
// need IndexedDB + Background Sync, which is a good next step but out of
// scope here.

const CACHE_VERSION = "v2";
const SHELL_CACHE = `ledgerly-shell-${CACHE_VERSION}`;
const ASSET_CACHE = `ledgerly-assets-${CACHE_VERSION}`;
const OFFLINE_URL = "/offline";

// Dev servers (localhost / LAN IP) serve assets at URLs that aren't
// content-hashed like production's, so cache-first caching serves stale CSS/JS
// that survives hard refreshes. This worker must never run there.
function isDevHost() {
  const h = self.location.hostname;
  return (
    h === "localhost" ||
    h === "127.0.0.1" ||
    /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll([OFFLINE_URL])).catch(() => {}),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      if (isDevHost()) {
        // Purge every cache and remove this worker so the dev server is hit
        // directly, then reload open tabs to drop the stale controller.
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
        await self.registration.unregister();
        const clients = await self.clients.matchAll({ type: "window" });
        clients.forEach((client) => client.navigate(client.url));
        return;
      }

      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key !== SHELL_CACHE && key !== ASSET_CACHE)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

function isStaticAsset(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/") ||
    /\.(?:png|jpg|jpeg|svg|webp|ico|woff2?)$/.test(url.pathname)
  );
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Never intercept anything on a dev host — serve straight from the network.
  if (isDevHost()) return;

  // Only handle same-origin GET requests — never intercept Supabase, POSTs,
  // or anything cross-origin.
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  const isNavigation = request.mode === "navigate";

  if (isNavigation) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          return cached || (await caches.match(OFFLINE_URL));
        }),
    );
    return;
  }

  if (isStaticAsset(url)) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            const copy = response.clone();
            caches.open(ASSET_CACHE).then((cache) => cache.put(request, copy));
            return response;
          }),
      ),
    );
  }
});
