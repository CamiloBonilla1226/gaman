import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Icono } from './Icono'
import { negocioConfig } from '../../config/negocio.config'
import { DESDE_ADENTRO, useVolver } from '../../hooks/useVolver'

// Barra fija de las páginas de categoría: volver, las demás categorías y, en la carta, buscar (en
// el menú, buscar está en el dock). Pasar de una categoría a otra reemplaza la página en el
// historial, así "atrás" siempre lleva al inicio.
// `raiz` es donde empiezan las rutas de las categorías; `inicio`, la página a la que se vuelve.
export function BarraPagina({ secciones, activa, inicio, raiz, buscar }) {
  const volver = useVolver(inicio)
  const { state } = useLocation()
  const filaRef = useRef(null)
  const yaCentrada = useRef(false)

  // Centra la pestaña activa moviendo solo la fila: scrollIntoView también movería la página.
  useLayoutEffect(() => {
    const fila = filaRef.current
    const pestana = fila.querySelector('[aria-current]')
    if (!pestana) return
    const left = pestana.offsetLeft - (fila.clientWidth - pestana.offsetWidth) / 2
    fila.scrollTo({ left, behavior: yaCentrada.current ? 'smooth' : 'instant' })
    yaCentrada.current = true
  }, [activa.id])

  useEffect(() => {
    const anterior = document.title
    document.title = `${activa.nombre} — ${negocioConfig.nombre}`
    return () => {
      document.title = anterior
    }
  }, [activa.nombre])

  return (
    <div className="b-barra">
      <div className="b-ancho b-barra__contenido">
        <button type="button" className="b-boton-icono b-barra__volver" onClick={volver} aria-label="Volver">
          <Icono nombre="atras" tamano={22} />
        </button>
        <nav className="b-pestanas" aria-label="Categorías" ref={filaRef}>
          {secciones.map(({ id, nombre, ruta }) => (
            <Link key={id} to={`${raiz}/${ruta}`} replace state={state} className="b-pestana" aria-current={id === activa.id ? 'page' : undefined}>
              {nombre}
            </Link>
          ))}
        </nav>
        {buscar && (
          <Link to={buscar} state={DESDE_ADENTRO} className="b-boton-icono b-barra__buscar" aria-label="Buscar">
            <Icono nombre="buscar" />
          </Link>
        )}
      </div>
    </div>
  )
}
