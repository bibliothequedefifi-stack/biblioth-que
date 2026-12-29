// Service worker minimal : permet l'installation et le partage, et force toujours la dernière version de la page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const nav = e.request.mode === 'navigate';
  e.respondWith(fetch(e.request, nav ? { cache: 'no-store' } : undefined).catch(() => new Response('Hors connexion', { status: 503 })));
});
