import { useRef, useState } from 'react'
import { Icono } from './Icono'
import { useVolver } from '../../hooks/useVolver'
import { empiezaPalabra, normalizarTexto } from '../../lib/texto'

// Página de búsqueda. `children(coincide, texto)` pinta los resultados; `coincide` es null
// mientras no se ha escrito nada. Busca también en la descripción, donde suele estar el licor.
export function PaginaBuscar({ inicio, placeholder, children }) {
  const volver = useVolver(inicio)
  const campoRef = useRef(null)
  const [busqueda, setBusqueda] = useState('')
  const coincide = normalizarTexto(busqueda) ? (elemento) => empiezaPalabra(elemento, busqueda) : null

  return (
    <>
      <div className="p-barra">
        <div className="p-ancho p-barra__contenido">
          <button type="button" className="p-boton-icono p-barra__volver" onClick={volver} aria-label="Volver">
            <Icono nombre="atras" tamano={22} />
          </button>
          <label className="p-buscador">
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
                className="p-boton-icono"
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
      <main className="p-ancho p-pagina">{children(coincide, busqueda.trim())}</main>
    </>
  )
}

export function SinResultados({ texto }) {
  return (
    <div className="p-vacio" role="status">
      <h2>No encontramos “{texto}”</h2>
      <p>Prueba con otra palabra o entra a una categoría.</p>
    </div>
  )
}
