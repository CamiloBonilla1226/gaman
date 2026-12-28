import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

export default function Maestro() {
  return (
    <BrowserRouter basename="/maestro">
      <App />
    </BrowserRouter>
  )
}

// Service worker solo en producción: en desarrollo guardaría versiones viejas del código. El
// scope evita que toque los sitios y paneles de los negocios, que viven en el mismo dominio;
// para incluir "/maestro" (sin barra final) el servidor manda Service-Worker-Allowed (vercel.json).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/maestro/sw.js', { scope: '/maestro' }).catch((error) => {
    console.warn('No se pudo registrar el service worker del panel maestro:', error)
  })
}
