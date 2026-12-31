import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { BarraPagina } from './BarraPagina'
import { DibujoCategoria } from './DibujoCategoria'
import { Icono } from './Icono'
import { useSwipeNavegacion } from '../../hooks/useSwipeNavegacion'
import { useVolver } from '../../hooks/useVolver'

// Página de una categoría, igual en el menú y en la carta: barra, título, sus productos
// (`children(seccion)`) y la siguiente al final. Deslizar a los lados pasa de categoría; en la
// primera, hacia la derecha vuelve al inicio.
export function PaginaCategoria({ secciones, inicio, raiz, buscar, children }) {
  const { categoria } = useParams()
  const { state } = useLocation()
  const navegar = useNavigate()
  const volver = useVolver(inicio)
  const indice = secciones.findIndex(({ ruta }) => ruta === categoria)
  const abrir = (seccion) => navegar(`${raiz}/${seccion.ruta}`, { replace: true, state })
  const swipe = useSwipeNavegacion({
    onSwipeIzquierda: () => secciones[indice + 1] && abrir(secciones[indice + 1]),
    onSwipeDerecha: () => (indice > 0 ? abrir(secciones[indice - 1]) : volver()),
    selectorIgnorar: '.m-pestanas',
  })

  // El dueño la ocultó o le cambió el nombre después de compartir el enlace.
  if (indice === -1) return <Navigate to={inicio} replace />

  const seccion = secciones[indice]
  const siguiente = secciones[indice + 1]
  return (
    <div className="m-pagina-categoria" onTouchStart={swipe.onTouchStart} onTouchEnd={swipe.onTouchEnd}>
      <BarraPagina secciones={secciones} activa={seccion} inicio={inicio} raiz={raiz} buscar={buscar} />
      <main key={seccion.id} className="m-ancho m-pagina">
        <h1 className="m-pagina__titulo">
          {seccion.nombre}
          <span className="m-pagina__cantidad" aria-hidden="true">
            {seccion.cantidad}
          </span>
        </h1>
        {children(seccion)}
        {siguiente && (
          <Link to={`${raiz}/${siguiente.ruta}`} replace state={state} className="m-siguiente">
            <DibujoCategoria nombre={siguiente.nombre} icono={siguiente.icono} />
            <span className="m-siguiente__textos">
              <small>Sigue</small>
              <strong>{siguiente.nombre}</strong>
            </span>
            <Icono nombre="adelante" />
          </Link>
        )}
      </main>
    </div>
  )
}
