import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { BarraPagina } from './BarraPagina'
import { Foto } from './Foto'
import { Icono } from './Icono'
import { useSwipeNavegacion } from '../../hooks/useSwipeNavegacion'
import { useVolver } from '../../hooks/useVolver'
import { cuantos } from '../../lib/secciones'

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
    selectorIgnorar: '.v-pestanas',
  })

  // El dueño la ocultó o le cambió el nombre después de compartir el enlace.
  if (indice === -1) return <Navigate to={inicio} replace />

  const seccion = secciones[indice]
  const siguiente = secciones[indice + 1]
  return (
    <div className="v-pagina-categoria" onTouchStart={swipe.onTouchStart} onTouchEnd={swipe.onTouchEnd}>
      <BarraPagina secciones={secciones} activa={seccion} inicio={inicio} raiz={raiz} buscar={buscar} />
      <main key={seccion.id} className="v-ancho v-pagina">
        <header className="v-pagina__titulo">
          <h1>{seccion.nombre}</h1>
          <p className="v-suave">{cuantos(seccion.cantidad, seccion.adiciones ? 'adición' : 'producto', seccion.adiciones ? 'adiciones' : 'productos')}</p>
        </header>
        {children(seccion)}
        {siguiente && (
          <Link to={`${raiz}/${siguiente.ruta}`} replace state={state} className="v-siguiente">
            <Foto src={siguiente.foto} nombre={siguiente.nombre} />
            <span className="v-siguiente__textos">
              <small>Sigue con</small>
              <strong>{siguiente.nombre}</strong>
            </span>
            <Icono nombre="adelante" />
          </Link>
        )}
      </main>
    </div>
  )
}
