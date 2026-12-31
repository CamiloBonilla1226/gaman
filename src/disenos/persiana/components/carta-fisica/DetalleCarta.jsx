import { Carga } from '../comun/Carga'
import { Hoja } from '../comun/Hoja'
import { Muestras } from '../comun/Muestras'
import { Precio } from '../comun/Precio'
import { Retrato, tieneRetrato } from '../comun/Retrato'
import { cantidadAdiciones, admiteAdiciones } from '../../lib/adiciones'
import { enPesos } from '../../lib/precios'
import { varianteCartaFisica } from '../../lib/preciosCartaFisica'
import { cuantos } from '../../lib/secciones'
import { variantesDisponibles } from '../../lib/variantes'

function Lista({ titulo, nota, filas }) {
  if (filas.length === 0) return null
  return (
    <section className="p-grupo">
      <h3>
        {titulo} <span className="p-grupo__nota">{nota}</span>
      </h3>
      <ul className="p-carta-detalle">
        {filas.map(({ id, nombre, detalle, precio }) => (
          <li key={id}>
            <span className="p-opcion__textos">
              <span>{nombre}</span>
              {detalle && <small>{detalle}</small>}
            </span>
            {precio && <span className="p-opcion__precio">{precio}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

// Detalle de un producto en la carta del local: solo para leer, porque se pide en la mesa.
export function DetalleCarta({ abierta, producto, adiciones, sabores, onCerrar }) {
  const variantes = variantesDisponibles(producto).map(varianteCartaFisica)
  const llevaSabores = (variantes.length > 0 ? variantes : [producto]).some((opcion) => opcion.cantidad_sabores > 0)
  const admite = (variantes.length > 0 ? variantes : [null]).some((variante) => admiteAdiciones(cantidadAdiciones(producto, variante)))

  return (
    <Hoja abierta={abierta} titulo={producto.nombre} onCerrar={onCerrar}>
      <div className="p-detalle">
        {tieneRetrato(producto) && (
          <div className={`p-detalle__retrato${producto.imagen_url ? ' p-detalle__retrato--foto' : ''}`}>
            <Retrato producto={producto} prioridad />
          </div>
        )}
        <div className="p-detalle__contenido">
          <div className="p-detalle__intro">
            <h2>{producto.nombre}</h2>
            {producto.descripcion && <p>{producto.descripcion}</p>}
            <div className="p-detalle__precio">
              <Precio producto={producto} enLocal />
              <Carga nivel={producto.nivel} />
            </div>
          </div>
          <Lista
            titulo="Opciones"
            nota="Precio final"
            filas={variantes.map((variante) => ({
              id: variante.id,
              nombre: variante.nombre,
              detalle: [variante.descripcion, variante.cantidad_sabores > 0 && !/sabor/i.test(variante.descripcion ?? '') && cuantos(variante.cantidad_sabores, 'sabor', 'sabores')].filter(Boolean).join(', '),
              precio: enPesos(variante.precio),
            }))}
          />
          {llevaSabores && (
            <section className="p-grupo">
              <h3>
                Sabores <span className="p-grupo__nota">{variantes.length === 0 ? `Elige ${producto.cantidad_sabores}` : 'Los de hoy'}</span>
              </h3>
              <Muestras sabores={sabores} />
            </section>
          )}
          {admite && (
            <Lista
              titulo="Adiciones"
              nota="Se suman al precio"
              filas={adiciones.map(({ id, nombre, precio }) => ({ id, nombre, precio: precio > 0 ? `+ ${enPesos(precio)}` : 'Sin costo' }))}
            />
          )}
        </div>
      </div>
    </Hoja>
  )
}
