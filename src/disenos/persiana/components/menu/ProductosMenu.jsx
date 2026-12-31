import { AccionDirecta } from './AccionProducto'
import { TarjetaProducto } from './TarjetaProducto'
import { valeMostrarlos } from '../comun/Retrato'
import { enPesos } from '../../lib/precios'

// Productos de una categoría, de un nivel o de una búsqueda. `acciones`: lo que hacen los botones.
export function ProductosMenu({ productos, ...acciones }) {
  const conRetrato = valeMostrarlos(productos)
  return (
    <div className="p-productos">
      {productos.map((producto, indice) => (
        <TarjetaProducto key={producto.id} producto={producto} conRetrato={conRetrato} prioridad={indice < 4} {...acciones} />
      ))}
    </div>
  )
}

// Adiciones que se pueden pedir solas (si el dueño lo activa en Admin → Adiciones).
export function AdicionesMenu({ adiciones, cantidadDe, onAgregar, onQuitar }) {
  return (
    <div className="p-productos">
      {adiciones.map((adicion) => (
        <article key={adicion.id} className="p-producto p-producto--adicion">
          <div className="p-producto__compra">
            <div>
              <h3>{adicion.nombre}</h3>
              <span className="p-precio">{adicion.precio > 0 ? enPesos(adicion.precio) : 'Sin costo'}</span>
            </div>
            <AccionDirecta nombre={adicion.nombre} cantidad={cantidadDe(adicion.id)} onAgregar={() => onAgregar(adicion)} onQuitar={() => onQuitar(adicion)} />
          </div>
        </article>
      ))}
    </div>
  )
}
