import { Link } from 'react-router-dom'
import { AccionProducto } from './AccionProducto'
import { Etiqueta, Tamanos } from './TarjetaProducto'
import { Icono } from '../comun/Icono'
import { Pintado, renglones } from '../comun/Pintado'
import { Precio } from '../comun/Precio'
import { Retrato } from '../comun/Retrato'
import { negocioConfig } from '../../config/negocio.config'
import { useAhora } from '../../hooks/useAhora'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { detalleEstado } from '../../lib/horario'
import { tamanosDirectos } from '../../lib/ventas'

const LARGO_PINTADO = 40

// Lo primero que se ve es el local: la cortina con la frase pintada y, debajo, lo que se alcanza a
// ver adentro, que es el producto más pedido. Abierto, la cortina está arriba y la luz prendida;
// cerrado, la luz está apagada, pero igual se puede dejar el pedido.
export function Portada({ frase, horario, producto, cantidadDe, onAbrir, onAgregarTamano, ...acciones }) {
  const estado = detalleEstado(horario, useAhora())
  const cerrado = estado?.estado === 'cerrado'
  return (
    <div className={`p-portada${cerrado ? ' p-portada--cerrada' : ''}`}>
      <header className="p-ancho p-encabezado">
        <img src={negocioConfig.logo} alt="" width="36" height="36" />
        <div>
          <strong>{negocioConfig.nombre}</strong>
          {estado && (
            <span className="p-estado">
              <span className={`p-estado__punto p-estado__punto--${estado.estado}`} aria-hidden="true" />
              {cerrado ? 'Cerrado' : 'Abierto'}. {estado.texto}
            </span>
          )}
        </div>
        <Link to="/buscar" state={DESDE_ADENTRO} className="p-boton-icono" aria-label="Buscar">
          <Icono nombre="buscar" tamano={22} />
        </Link>
      </header>

      <div className="p-portada__cortina">
        <h1 className="p-ancho" aria-label={frase}>
          {frase.length <= LARGO_PINTADO ? renglones(frase).map((renglon, indice) => <Pintado key={indice}>{renglon}</Pintado>) : <span className="p-portada__frase">{frase}</span>}
        </h1>
      </div>

      {producto && (
        <article className="p-portada__local">
          <div className="p-ancho">
            <span className="p-portada__retrato">
              <Retrato producto={producto} prioridad />
            </span>
            <div className="p-portada__textos">
              <Etiqueta producto={producto} />
              <h2>
                <button type="button" onClick={() => onAbrir(producto)}>
                  {producto.nombre}
                </button>
              </h2>
              {producto.descripcion && <p>{producto.descripcion}</p>}
            </div>
            {tamanosDirectos(producto) ? (
              <Tamanos producto={producto} cantidadDe={cantidadDe} onAgregarTamano={onAgregarTamano} />
            ) : (
              <div className="p-producto__compra">
                <Precio producto={producto} />
                <AccionProducto producto={producto} cantidad={cantidadDe(producto.id)} {...acciones} />
              </div>
            )}
          </div>
        </article>
      )}
    </div>
  )
}
