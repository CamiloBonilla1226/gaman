import { AccionDirecta } from './AccionProducto'
import { TarjetaProducto } from './TarjetaProducto'
import { enPesos } from '../../lib/precios'

// Productos de una categoría o de una búsqueda. Sin ninguna foto se muestran como lista: una
// cuadrícula de recuadros vacíos ocuparía mucho para decir poco.
export function ProductosMenu({ productos, cantidadDe, onAbrir, onAgregar, onQuitar }) {
  const forma = productos.some((producto) => producto.imagen_url) ? 'tarjeta' : 'fila'
  return (
    <div className={`m-productos m-productos--${forma}`}>
      {productos.map((producto, indice) => (
        <TarjetaProducto
          key={producto.id}
          producto={producto}
          forma={forma}
          cantidad={cantidadDe(producto.id)}
          prioridad={indice < 4}
          onAbrir={onAbrir}
          onAgregar={onAgregar}
          onQuitar={onQuitar}
        />
      ))}
    </div>
  )
}

// Adiciones que se pueden pedir solas (si el dueño lo activa en Admin → Adiciones).
export function AdicionesMenu({ adiciones, cantidadDe, onAgregar, onQuitar }) {
  return (
    <div className="m-productos m-productos--fila">
      {adiciones.map((adicion) => (
        <article key={adicion.id} className="m-producto m-producto--fila">
          <div className="m-producto__textos">
            <h3>{adicion.nombre}</h3>
            <span className="m-precio">{adicion.precio > 0 ? enPesos(adicion.precio) : 'Sin costo'}</span>
          </div>
          <AccionDirecta nombre={adicion.nombre} cantidad={cantidadDe(adicion.id)} onAgregar={() => onAgregar(adicion)} onQuitar={() => onQuitar(adicion)} />
        </article>
      ))}
    </div>
  )
}
