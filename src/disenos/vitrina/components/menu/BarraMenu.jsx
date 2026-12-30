import { useEffect, useRef, useState } from 'react'
import { Icono } from '../comun/Icono'

// Barra que queda fija arriba al bajar: la lupa y una pestaña por sección. La pestaña marcada
// sigue lo que se está leyendo. Al tocar la lupa el buscador ocupa toda la barra.
export function BarraMenu({ secciones, activa, onIr, busqueda, onBuscar, onAbrirBusqueda }) {
  const [abierto, setAbierto] = useState(false)
  const filaRef = useRef(null)
  const lupaRef = useRef(null)
  const buscando = abierto || Boolean(busqueda)

  // Centra la pestaña activa moviendo solo la fila: scrollIntoView también movería la página.
  useEffect(() => {
    const fila = filaRef.current
    const pestana = fila?.querySelector('[aria-current]')
    if (!pestana) return
    fila.scrollTo({ left: pestana.offsetLeft - (fila.clientWidth - pestana.offsetWidth) / 2, behavior: 'smooth' })
  }, [activa, buscando])

  const cerrar = () => {
    onBuscar('')
    setAbierto(false)
    requestAnimationFrame(() => lupaRef.current?.focus())
  }

  const abrir = () => {
    setAbierto(true)
    onAbrirBusqueda()
  }

  return (
    <div className="v-barra">
      <div className="v-ancho v-barra__contenido">
        {buscando ? (
          <label className="v-buscador">
            <Icono nombre="buscar" />
            <input
              type="search"
              value={busqueda}
              onChange={(evento) => onBuscar(evento.target.value)}
              onKeyDown={(evento) => evento.key === 'Escape' && cerrar()}
              placeholder="Buscar en el menú"
              aria-label="Buscar en el menú"
              autoFocus
            />
            <button type="button" className="v-boton-icono" onClick={cerrar} aria-label="Cerrar la búsqueda">
              <Icono nombre="cerrar" />
            </button>
          </label>
        ) : (
          <>
            <button ref={lupaRef} type="button" className="v-boton-icono v-barra__lupa" onClick={abrir} aria-label="Buscar en el menú">
              <Icono nombre="buscar" />
            </button>
            <nav className="v-pestanas" aria-label="Secciones del menú" ref={filaRef}>
              {secciones.map(({ id, nombre }) => (
                <button key={id} type="button" className="v-pestana" aria-current={id === activa ? 'true' : undefined} onClick={() => onIr(id)}>
                  {nombre}
                </button>
              ))}
            </nav>
          </>
        )}
      </div>
    </div>
  )
}
