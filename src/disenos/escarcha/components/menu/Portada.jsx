import { useState } from 'react'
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
    <header className="e-encabezado">
      <img src={negocioConfig.logo} alt="" width="40" height="40" />
      <strong>{negocioConfig.nombre}</strong>
      {estado && (
        <span className={`e-estado e-estado--${estado.porCerrar ? 'por-cerrar' : estado.estado}`}>
          <strong>{estado.estado === 'abierto' ? 'Abierto' : 'Cerrado'}</strong>
          <span>{estado.texto}</span>
        </span>
      )}
    </header>
  )
}

function Estrella({ producto, cantidad, prioridad, onAbrir, onAgregar, onQuitar }) {
  return (
    <article className="e-producto e-estrella">
      <span className="e-producto__foto">
        <Foto src={producto.imagen_url} nombre={producto.nombre} prioridad={prioridad} />
        <Etiqueta producto={producto} />
        <span className="e-muesca">
          <AccionProducto producto={producto} cantidad={cantidad} conTexto onAgregar={onAgregar} onQuitar={onQuitar} />
        </span>
      </span>
      <div className="e-estrella__textos">
        <h2>
          <button type="button" className="e-producto__abrir" onClick={() => onAbrir(producto)}>
            {producto.nombre}
          </button>
        </h2>
        <Precio producto={producto} />
        {producto.descripcion && <p>{producto.descripcion}</p>}
      </div>
    </article>
  )
}

// Lo primero que se ve: la frase del negocio y hasta tres productos destacados, que ya se pueden
// pedir sin bajar ni entrar a ninguna categoría. En el celular se deslizan de lado.
export function Portada({ frase, horario, productos, cantidadDe, ...acciones }) {
  const [actual, setActual] = useState(0)
  const alDeslizar = ({ currentTarget: fila }) => {
    const recorrido = fila.scrollWidth - fila.clientWidth
    if (recorrido > 0) setActual(Math.round((fila.scrollLeft / recorrido) * (productos.length - 1)))
  }

  return (
    <div className="e-portada">
      <div className="e-ancho e-portada__contenido">
        <Encabezado horario={horario} />
        <h1>{frase}</h1>
        {productos.length > 0 && (
          <div>
            <div className={`e-estrellas${productos.length === 1 ? ' e-estrellas--una' : ''}`} onScroll={alDeslizar}>
              {productos.map((producto, indice) => (
                <Estrella key={producto.id} producto={producto} cantidad={cantidadDe(producto.id)} prioridad={indice === 0} {...acciones} />
              ))}
            </div>
            {productos.length > 1 && (
              <div className="e-estrellas__marcas" aria-hidden="true">
                {productos.map(({ id }, indice) => (
                  <span key={id} className={indice === actual ? 'e-estrellas__actual' : undefined} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
