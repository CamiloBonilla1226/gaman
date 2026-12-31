import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Icono } from './Icono'
import { useVolver } from '../../hooks/useVolver'
import { empiezaPalabra, normalizarTexto } from '../../lib/texto'

// Página de búsqueda. `children(coincide, texto)` pinta los resultados; `coincide` es null
// mientras no se ha escrito nada. Busca también en la descripción, donde suele estar el licor. Con
// `?q=ron` en la dirección abre con esa búsqueda ya hecha.
export function PaginaBuscar({ inicio, placeholder, children }) {
  const volver = useVolver(inicio)
  const campoRef = useRef(null)
  const [parametros] = useSearchParams()
  const inicial = parametros.get('q') ?? ''
  const [busqueda, setBusqueda] = useState(inicial)
  const coincide = normalizarTexto(busqueda) ? (elemento) => empiezaPalabra(elemento, busqueda) : null

  return (
    <>
      <div className="e-barra">
        <div className="e-ancho e-barra__contenido">
          <button type="button" className="e-boton-icono e-barra__volver" onClick={volver} aria-label="Volver">
            <Icono nombre="atras" tamano={22} />
          </button>
          <label className="e-buscador">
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
              autoFocus={!inicial}
            />
            {busqueda && (
              <button
                type="button"
                className="e-boton-icono"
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
      <main className="e-ancho e-pagina">{children(coincide, busqueda.trim())}</main>
    </>
  )
}

export function SinResultados({ texto }) {
  return (
    <div className="e-vacio" role="status">
      <h2>No encontramos “{texto}”</h2>
      <p>Prueba con otra palabra o entra a una categoría.</p>
    </div>
  )
}
