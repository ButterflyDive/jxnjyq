// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// Retire the pre-NSH shell without touching other origin caches.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) {
    if (/^(anser|finance)-shell-/.test(name)) await caches.delete(name);
  }
  await self.registration.unregister();
})()));
