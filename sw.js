// Ubaden servis çalışanı: yalnızca kurulabilirlik için. Önbellek tutmaz.
// Sayfa açılışlarında (index.html) tarayıcı önbelleği de atlanır ve sunucuya
// "değişti mi?" diye sorulur; böylece GitHub'a yüklenen yeni sürüm hemen gelir.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.mode === 'navigate' && r.method === 'GET') {
    e.respondWith(fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).catch(() => fetch(r)));
  } else {
    e.respondWith(fetch(r));
  }
});
