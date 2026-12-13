// Onar servis çalışanı: uygulamanın telefona yüklenebilmesi ve internet
// gidip gelince açılabilmesi için. Yapay zeka adreslerine (/api) karışmaz.
const SURUM = 'onar-v1'
const KABUK = ['/', '/manifest.webmanifest', '/favicon.svg', '/icons/icon-192.png', '/icons/icon-512.png']

self.addEventListener('install', (olay) => {
  olay.waitUntil(caches.open(SURUM).then((c) => c.addAll(KABUK)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (olay) => {
  olay.waitUntil(
    caches.keys()
      .then((anahtarlar) => Promise.all(anahtarlar.filter((a) => a !== SURUM).map((a) => caches.delete(a))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (olay) => {
  const istek = olay.request
  if (istek.method !== 'GET') return
  const adres = new URL(istek.url)
  if (adres.origin !== self.location.origin || adres.pathname.startsWith('/api/')) return

  // Sayfalar: önce internet (her zaman en güncel sürüm), yoksa kayıtlı kopya
  if (istek.mode === 'navigate') {
    olay.respondWith(
      fetch(istek)
        .then((yanit) => {
          const kopya = yanit.clone()
          caches.open(SURUM).then((c) => c.put('/', kopya))
          return yanit
        })
        .catch(() => caches.match('/')),
    )
    return
  }

  // Derlenmiş dosyalar adlarında sürüm taşır: kayıttan ver, yoksa indirip kaydet
  if (adres.pathname.startsWith('/assets/') || adres.pathname.startsWith('/icons/')) {
    olay.respondWith(
      caches.match(istek).then(
        (kayitli) =>
          kayitli ||
          fetch(istek).then((yanit) => {
            if (yanit.ok) {
              const kopya = yanit.clone()
              caches.open(SURUM).then((c) => c.put(istek, kopya))
            }
            return yanit
          }),
      ),
    )
  }
})
