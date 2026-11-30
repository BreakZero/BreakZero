// Replace the Hexo worker even when its original script URL has a version query.
self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const { scope } = self.registration;
    await Promise.all([
      caches.delete(`sw-precache-v3--${scope}`),
      caches.delete(`$$$toolbox-cache$$$${scope}$$$`),
    ]);
    await self.clients.claim();
    await self.registration.unregister();
  })());
});
