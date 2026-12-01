self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  const saved = async () => {
    const cache = await caches.open('map');
    return (await cache.match(event.request, { ignoreVary: true }))
      || (event.request.mode === 'navigate' ? cache.match(self.registration.scope, { ignoreSearch: true }) : undefined);
  };
  event.respondWith(event.request.url.includes('data.bin')
    ? saved().then((hit) => hit || fetch(event.request))
    : fetch(event.request).catch(async () => (await saved()) || Response.error()));
});
