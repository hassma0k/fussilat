// The website used to install the whole app in the browser. This replaces that worker: it clears the old copy,
// removes itself and reloads the open pages from the network.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.includes('/fussilat/') || k.startsWith('fussilat-')) await caches.delete(k)
      await self.registration.unregister()
      for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url)
    })(),
  )
})
