import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { crearRutas } from './core/router'

const raiz = document.getElementById('root')
// La pantalla de carga que trae el HTML de la sección (ej. el logo de ZÉRO) se conserva hasta
// que su código termina de bajar: React reemplaza el contenido de #root al montar.
const Rutas = crearRutas(<div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: raiz.innerHTML }} />)

createRoot(raiz).render(
  <StrictMode>
    <Rutas />
  </StrictMode>,
)
