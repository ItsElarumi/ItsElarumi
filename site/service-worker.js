/* Elarumi site-wide cache updater.
 * Network-first: always try the latest same-origin resource, then fall back offline.
 */
"use strict";

const BUILD_ID = new URL(self.location.href).searchParams.get("build") || "dev";
const CACHE_NAME = "elarumi-site-" + BUILD_ID;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch("./index.html", { cache: "no-store" });
      if (response.ok) await cache.put("./index.html", response);
    } catch (_) {
      // The first page load can still complete without a precache.
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("elarumi-site-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.includes("/.well-known/")) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const fresh = await fetch(request, { cache: "no-store" });
      if (fresh && fresh.ok && fresh.type === "basic") {
        await cache.put(request, fresh.clone());
      }
      return fresh;
    } catch (error) {
      const cached = await cache.match(request, { ignoreSearch: false });
      if (cached) return cached;
      if (request.mode === "navigate") {
        const fallback = await cache.match("./index.html");
        if (fallback) return fallback;
      }
      throw error;
    }
  })());
});
