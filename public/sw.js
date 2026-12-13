// Legacy PWA cache cleanup for returning visitors from the previous GitProfile build.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) =>
        Promise.allSettled(
          clients.map((client) =>
            'navigate' in client
              ? client.navigate(client.url)
              : Promise.resolve(),
          ),
        ),
      ),
  );
});
