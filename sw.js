// Faz o app abrir sem internet. Com internet, busca sempre a versão mais nova.
const CACHE = 'agenda-luana';
const ARQUIVOS = ['./', 'index.html', 'cronograma.json', 'manifest.json', 'fontes/figtree.woff2', 'fontes/shrikhand.woff2', 'icones/icone-192.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(resp => {
        if (resp.ok) {
          const copia = resp.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia)));
        }
        return resp;
      })
      .catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error())
  );
});
