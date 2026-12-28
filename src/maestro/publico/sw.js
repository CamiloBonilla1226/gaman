// Service worker del panel maestro.
// - Navegación: primero la red; si no hay señal, la última versión guardada.
// - /assets (archivos con hash de Vite) e íconos: primero la caché.
// - Al limpiar solo se borran cachés de este panel: los paneles de los negocios guardan las
//   suyas en el mismo dominio.
// - Supabase y /api NUNCA se guardan: los datos siempre son en vivo.
const PREFIJO = 'panel-maestro-'
const CACHE = `${PREFIJO}gaman-v1`
const BASICOS = ['/maestro', '/maestro/manifest.webmanifest', '/maestro/favicon.svg', '/maestro/iconos/icono-192.png']

self.addEventListener('install', (evento) => {
  evento.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASICOS)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k.startsWith(PREFIJO) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (evento) => {
  const { request } = evento
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return

  if (request.mode === 'navigate') {
    evento.respondWith(
      fetch(request)
        .then((respuesta) => {
          const copia = respuesta.clone()
          caches.open(CACHE).then((c) => c.put('/maestro', copia))
          return respuesta
        })
        .catch(() => caches.match('/maestro')),
    )
    return
  }

  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/maestro/iconos/')) {
    evento.respondWith(
      caches.match(request).then((guardada) => guardada || fetch(request).then((respuesta) => {
        if (respuesta.ok) {
          const copia = respuesta.clone()
          caches.open(CACHE).then((c) => c.put(request, copia))
        }
        return respuesta
      })),
    )
  }
})
