// Service worker minimal : nécessaire pour que Chrome propose « Installer l'application » et le partage.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request).catch(() => new Response('Hors connexion', { status: 503 }))); });
