import { useRef, useState } from 'react'
import { Icono } from './Icono'
import { useVolver } from '../../hooks/useVolver'
import { normalizarTexto } from '../../lib/texto'

// Página de búsqueda. `children(coincide, texto)` pinta los resultados; `coincide` es null
// mientras no se ha escrito nada.
export function PaginaBuscar({ inicio, placeholder, children }) {
  const volver = useVolver(inicio)
  const campoRef = useRef(null)
  const [busqueda, setBusqueda] = useState('')
  const texto = normalizarTexto(busqueda)
  const coincide = texto ? ({ nombre }) => normalizarTexto(nombre).includes(texto) : null

  return (
    <>
      <div className="m-barra">
        <div className="m-ancho m-barra__contenido">
          <button type="button" className="m-boton-icono m-barra__volver" onClick={volver} aria-label="Volver">
            <Icono nombre="atras" tamano={22} />
          </button>
          <label className="m-buscador">
            <Icono nombre="buscar" />
            <input
              ref={campoRef}
              type="search"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
              placeholder={placeholder}
              aria-label={placeholder}
              enterKeyHint="search"
              onKeyDown={(evento) => evento.key === 'Enter' && evento.currentTarget.blur()}
              autoFocus
            />
            {busqueda && (
              <button
                type="button"
                className="m-boton-icono"
                aria-label="Borrar la búsqueda"
                onClick={() => {
                  setBusqueda('')
                  campoRef.current.focus()
                }}
              >
                <Icono nombre="cerrar" />
              </button>
            )}
          </label>
        </div>
      </div>
      <main className="m-ancho m-pagina">{children(coincide, busqueda.trim())}</main>
    </>
  )
}

export function SinResultados({ texto }) {
  return (
    <div className="m-vacio" role="status">
      <h2>No encontramos “{texto}”</h2>
      <p>Prueba con otra palabra o entra a una categoría.</p>
    </div>
  )
}
