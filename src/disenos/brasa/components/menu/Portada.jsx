import { AccionProducto } from './AccionProducto'
import { Etiqueta } from './TarjetaProducto'
import { Foto } from '../comun/Foto'
import { Precio } from '../comun/Precio'
import { negocioConfig } from '../../config/negocio.config'
import { useAhora } from '../../hooks/useAhora'
import { detalleEstado } from '../../lib/horario'

// Logo, nombre y si está atendiendo. Sin horario configurado no se muestra el estado.
function Encabezado({ horario }) {
  const estado = detalleEstado(horario, useAhora())
  return (
    <header className="b-encabezado">
      <img src={negocioConfig.logo} alt="" width="48" height="48" />
      <strong>{negocioConfig.nombre}</strong>
      {estado && (
        <span className={`b-estado${estado.porCerrar ? ' b-estado--por-cerrar' : ''}`}>
          <strong>{estado.estado === 'abierto' ? 'Abierto' : 'Cerrado'}</strong>
          <span>{estado.texto}</span>
        </span>
      )}
    </header>
  )
}

// Lo primero que se ve: la frase del negocio y el producto estrella, que ya se puede pedir sin
// bajar ni entrar a ninguna categoría.
export function Portada({ frase, horario, estrella, cantidad, onAbrir, onAgregar, onQuitar }) {
  return (
    <div className={`b-portada${estrella ? '' : ' b-portada--sola'}`}>
      <div className="b-ancho b-portada__contenido">
        <Encabezado horario={horario} />
        <h1>{frase}</h1>
        {estrella && (
          <article className="b-producto b-estrella">
            <span className="b-producto__foto">
              <Foto src={estrella.imagen_url} nombre={estrella.nombre} prioridad />
              <Etiqueta producto={estrella} />
            </span>
            <div className="b-producto__textos">
              <h2>
                <button type="button" className="b-producto__abrir" onClick={() => onAbrir(estrella)}>
                  {estrella.nombre}
                </button>
              </h2>
              {estrella.descripcion && <p>{estrella.descripcion}</p>}
            </div>
            <div className="b-estrella__pie">
              <Precio producto={estrella} />
              <AccionProducto producto={estrella} cantidad={cantidad} onAgregar={onAgregar} onQuitar={onQuitar} />
            </div>
          </article>
        )}
      </div>
    </div>
  )
}
