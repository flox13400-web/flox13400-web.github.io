// Ancien service worker (versions installées avant le 26/11/2026).
// Il se retire et recharge l'appli, qui installe alors le service worker actuel (/OneSignalSDKWorker.js).
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  await self.registration.unregister()
  const clients = await self.clients.matchAll({ type: 'window' })
  clients.forEach((c) => c.navigate(c.url))
})()))
