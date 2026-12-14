// Sebat Arena servis çalışanı: yalnızca kurulabilirlik için. Önbellek tutmaz,
// her istek doğrudan ağa gider; böylece yeni sürümler hemen görünür.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
