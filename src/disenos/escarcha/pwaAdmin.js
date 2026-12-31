import { negocioConfig } from './config/negocio.config'

// Registro del service worker del panel admin (PWA). Solo lo carga html/admin.html, así que la
// carta y los domicilios de los clientes nunca registran service worker. El scope limita
// además lo que controla al panel de este negocio.
const { base } = negocioConfig

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${base}/sw.js`, { scope: `${base}/admin` }).catch((error) => {
      console.warn('No se pudo registrar el service worker del panel:', error)
    })
  })
}
