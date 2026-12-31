import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { BarraPagina } from './BarraPagina'
import { Icono } from './Icono'
import { Pintado } from './Pintado'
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
    selectorIgnorar: '.p-pestanas',
  })

  // El dueño la ocultó o le cambió el nombre después de compartir el enlace.
  if (indice === -1) return <Navigate to={inicio} replace />

  const seccion = secciones[indice]
  const siguiente = secciones[indice + 1]
  return (
    <div className="p-pagina-categoria" onTouchStart={swipe.onTouchStart} onTouchEnd={swipe.onTouchEnd}>
      <BarraPagina secciones={secciones} activa={seccion} inicio={inicio} raiz={raiz} buscar={buscar} />
      {/* La cortina que se levanta al entrar; con otra categoría, vuelve a empezar. */}
      <span key={`cortina-${seccion.id}`} className="p-subir" aria-hidden="true" />
      <header className="p-pagina__titulo">
        <h1 className="p-ancho">
          <Pintado>{seccion.nombre}</Pintado>
        </h1>
      </header>
      <main key={seccion.id} className="p-ancho p-pagina">
        {children(seccion)}
        {siguiente && (
          <Link to={`${raiz}/${siguiente.ruta}`} replace state={state} className="p-siguiente">
            <small>Sigue</small>
            <strong>{siguiente.nombre}</strong>
            <Icono nombre="adelante" tamano={24} />
          </Link>
        )}
      </main>
    </div>
  )
}
