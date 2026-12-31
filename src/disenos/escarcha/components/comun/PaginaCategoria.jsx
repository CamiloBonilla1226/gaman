import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { BarraPagina } from './BarraPagina'
import { Icono } from './Icono'
import { useSwipeNavegacion } from '../../hooks/useSwipeNavegacion'
import { useVolver } from '../../hooks/useVolver'
import { HIELO, tono } from '../../lib/color'

// Página de una categoría, igual en el menú y en la carta: barra y título del color de la
// categoría, sus productos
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
    selectorIgnorar: '.e-pestanas',
  })

  // El dueño la ocultó o le cambió el nombre después de compartir el enlace.
  if (indice === -1) return <Navigate to={inicio} replace />

  const seccion = secciones[indice]
  const siguiente = secciones[indice + 1]
  return (
    <div className="e-pagina-categoria" style={tono(seccion.color ?? HIELO)} onTouchStart={swipe.onTouchStart} onTouchEnd={swipe.onTouchEnd}>
      <BarraPagina secciones={secciones} activa={seccion} inicio={inicio} raiz={raiz} buscar={buscar} />
      <header className="e-pagina__titulo">
        <h1 className="e-ancho">{seccion.nombre}</h1>
      </header>
      <main key={seccion.id} className="e-ancho e-pagina">
        {children(seccion)}
        {siguiente && (
          <Link to={`${raiz}/${siguiente.ruta}`} replace state={state} className="e-siguiente" style={tono(siguiente.color ?? HIELO)}>
            <small>Sigue</small>
            <strong>{siguiente.nombre}</strong>
            <Icono nombre="adelante" tamano={24} />
          </Link>
        )}
      </main>
    </div>
  )
}
