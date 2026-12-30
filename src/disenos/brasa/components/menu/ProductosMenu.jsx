import { AccionDirecta } from './AccionProducto'
import { TarjetaProducto } from './TarjetaProducto'
import { enPesos } from '../../lib/precios'

// Productos de una categoría o de una búsqueda. Sin ninguna foto se muestran como lista: una
// cuadrícula de recuadros vacíos ocuparía mucho para decir poco.
export function ProductosMenu({ productos, forma = 'tarjeta', cantidadDe, onAbrir, onAgregar, onQuitar }) {
  const formaFinal = productos.some((producto) => producto.imagen_url) ? forma : 'fila'
  return (
    <div className={`b-productos b-productos--${formaFinal}`}>
      {productos.map((producto, indice) => (
        <TarjetaProducto
          key={producto.id}
          producto={producto}
          forma={formaFinal}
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
    <div className="b-productos b-productos--fila">
      {adiciones.map((adicion) => (
        <article key={adicion.id} className="b-producto b-producto--fila">
          <div className="b-producto__textos">
            <h3>{adicion.nombre}</h3>
          </div>
          <div className="b-producto__pie">
            <span className="b-precio">{adicion.precio > 0 ? enPesos(adicion.precio) : 'Sin costo'}</span>
            <AccionDirecta nombre={adicion.nombre} cantidad={cantidadDe(adicion.id)} onAgregar={() => onAgregar(adicion)} onQuitar={() => onQuitar(adicion)} />
          </div>
        </article>
      ))}
    </div>
  )
}
