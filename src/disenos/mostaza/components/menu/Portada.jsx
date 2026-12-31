import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AccionProducto } from './AccionProducto'
import { Foto } from '../comun/Foto'
import { Hilo } from '../comun/Hilo'
import { Icono } from '../comun/Icono'
import { Precio } from '../comun/Precio'
import { negocioConfig } from '../../config/negocio.config'
import { useAhora } from '../../hooks/useAhora'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { detalleEstado } from '../../lib/horario'

// Logo, nombre y si está atendiendo. Sin horario configurado no se muestra el estado.
function Encabezado({ horario }) {
  const estado = detalleEstado(horario, useAhora())
  return (
    <header className="m-encabezado">
      <img src={negocioConfig.logo} alt="" width="36" height="36" />
      <div>
        <strong>{negocioConfig.nombre}</strong>
        {estado && (
          <span className={`m-estado m-estado--${estado.estado}`}>
            {estado.estado === 'abierto' ? 'Abierto' : 'Cerrado'}. {estado.texto}
          </span>
        )}
      </div>
      <Link to="/buscar" state={DESDE_ADENTRO} className="m-boton-icono" aria-label="Buscar">
        <Icono nombre="buscar" tamano={22} />
      </Link>
    </header>
  )
}

// Los destacados: sus nombres son un índice y la foto cambia al tocarlos o al deslizar. El hilo
// marca cuál se está viendo, y ese se puede pedir ahí mismo.
function Destacados({ productos, cantidadDe, onAbrir, onAgregar, onQuitar }) {
  const [actual, setActual] = useState(0)
  const tiraRef = useRef(null)
  const indiceRef = useRef(null)
  const producto = productos[Math.min(actual, productos.length - 1)]

  const ir = (indice) => tiraRef.current.scrollTo({ left: indice * tiraRef.current.clientWidth, behavior: 'smooth' })
  const alDeslizar = ({ currentTarget: tira }) => setActual(Math.round(tira.scrollLeft / tira.clientWidth))

  // Mueve solo la fila de nombres: scrollIntoView también movería la página.
  useEffect(() => {
    const fila = indiceRef.current
    const nombre = fila?.children[actual]
    if (nombre) fila.scrollTo({ left: nombre.offsetLeft - (fila.clientWidth - nombre.offsetWidth) / 2, behavior: 'smooth' })
  }, [actual])

  return (
    <>
      <div className="m-tira" ref={tiraRef} onScroll={alDeslizar}>
        {productos.map((uno, indice) => (
          <button key={uno.id} type="button" data-producto={uno.id} onClick={() => onAbrir(uno)} aria-label={`Ver ${uno.nombre}`} tabIndex={uno === producto ? undefined : -1}>
            <Foto src={uno.imagen_url} nombre={uno.nombre} prioridad={indice === 0} />
          </button>
        ))}
      </div>
      <div className="m-destacado">
        {productos.length > 1 ? (
          <div className="m-indice" ref={indiceRef} role="group" aria-label="Destacados">
            {productos.map((uno, indice) => (
              <button key={uno.id} type="button" aria-pressed={uno === producto} onClick={() => ir(indice)}>
                {uno.nombre}
                <Hilo />
              </button>
            ))}
          </div>
        ) : (
          <h2>{producto.nombre}</h2>
        )}
        <div key={producto.id} className="m-destacado__pedir" aria-live="polite">
          <p>{producto.descripcion}</p>
          <Precio producto={producto} />
          <AccionProducto producto={producto} cantidad={cantidadDe(producto.id)} conTexto onAgregar={onAgregar} onQuitar={onQuitar} />
        </div>
      </div>
    </>
  )
}

export function Portada({ frase, horario, productos, ...acciones }) {
  return (
    <div className={`m-portada${productos.length === 0 ? ' m-portada--sola' : ''}`}>
      <Encabezado horario={horario} />
      <h1>{frase}</h1>
      {productos.length > 0 && <Destacados productos={productos} {...acciones} />}
    </div>
  )
}
