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
// scope evita que toque los sitios y paneles de los negocios, que viven en el mismo dominio.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/maestro/sw.js', { scope: '/maestro' }).catch(() => {})
}
