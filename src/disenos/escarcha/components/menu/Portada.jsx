import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AccionProducto } from './AccionProducto'
import { Etiqueta } from './TarjetaProducto'
import { Icono } from '../comun/Icono'
import { Precio } from '../comun/Precio'
import { Retrato } from '../comun/Retrato'
import { negocioConfig } from '../../config/negocio.config'
import { useAhora } from '../../hooks/useAhora'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { colorDe, tono } from '../../lib/color'
import { detalleEstado } from '../../lib/horario'
import { colorPrincipal } from '../../lib/vasos'

// Logo, nombre, si está atendiendo y buscar. Sin horario configurado no se muestra el estado.
function Encabezado({ horario }) {
  const estado = detalleEstado(horario, useAhora())
  return (
    <header className="e-encabezado">
      <img src={negocioConfig.logo} alt="" width="36" height="36" />
      <div>
        <strong>{negocioConfig.nombre}</strong>
        {estado && (
          <span className={`e-estado e-estado--${estado.porCerrar ? 'por-cerrar' : estado.estado}`}>
            {estado.estado === 'abierto' ? 'Abierto' : 'Cerrado'}. {estado.texto}
          </span>
        )}
      </div>
      <Link to="/buscar" state={DESDE_ADENTRO} className="e-boton-icono" aria-label="Buscar">
        <Icono nombre="buscar" tamano={22} />
      </Link>
    </header>
  )
}

// Lo primero que se ve: los productos destacados, de pie sobre una misma línea. El que queda en el
// centro es el que recibe la luz y se puede pedir ahí mismo. En el celular se deslizan; en
// computador están todos a la vista y basta con pasar por encima.
export function Portada({ frase, horario, productos, cantidadDe, onAbrir, ...acciones }) {
  const [actual, setActual] = useState(0)
  const filaRef = useRef(null)
  const producto = productos[Math.min(actual, productos.length - 1)]

  const alDeslizar = ({ currentTarget: fila }) => {
    if (fila.scrollWidth <= fila.clientWidth + 1) return
    const centro = fila.scrollLeft + fila.clientWidth / 2
    const distancias = [...fila.children].map((vaso) => Math.abs(vaso.offsetLeft + vaso.offsetWidth / 2 - centro))
    setActual(distancias.indexOf(Math.min(...distancias)))
  }
  const centrar = (indice) => {
    const fila = filaRef.current
    const vaso = fila.children[indice]
    setActual(indice)
    fila.scrollTo({ left: vaso.offsetLeft - (fila.clientWidth - vaso.offsetWidth) / 2, behavior: 'smooth' })
  }

  return (
    <div className="e-portada" style={producto && tono(colorPrincipal(producto.vaso) ?? colorDe(producto.nombre))}>
      <div className="e-ancho e-portada__contenido">
        <Encabezado horario={horario} />
        <h1>{frase}</h1>
        {producto && (
          <>
            <div className="e-desfile" ref={filaRef} onScroll={alDeslizar}>
              {productos.map((otro, indice) => (
                <button
                  key={otro.id}
                  type="button"
                  className="e-desfile__vaso"
                  style={tono(colorPrincipal(otro.vaso) ?? colorDe(otro.nombre))}
                  aria-label={`Ver ${otro.nombre}`}
                  aria-current={otro === producto || undefined}
                  onPointerEnter={(evento) => evento.pointerType === 'mouse' && setActual(indice)}
                  onClick={() => (otro === producto ? onAbrir(otro) : centrar(indice))}
                >
                  <Retrato producto={otro} prioridad={indice < 2} />
                </button>
              ))}
            </div>
            <article key={producto.id} className="e-portada__producto">
              <Etiqueta producto={producto} />
              <h2>
                <button type="button" onClick={() => onAbrir(producto)}>
                  {producto.nombre}
                </button>
              </h2>
              {producto.descripcion && <p>{producto.descripcion}</p>}
              <div className="e-portada__compra">
                <Precio producto={producto} />
                <AccionProducto producto={producto} cantidad={cantidadDe(producto.id)} {...acciones} />
              </div>
            </article>
          </>
        )}
      </div>
    </div>
  )
}
