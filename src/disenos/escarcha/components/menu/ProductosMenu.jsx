import { AccionDirecta } from './AccionProducto'
import { TarjetaProducto } from './TarjetaProducto'
import { enPesos } from '../../lib/precios'

// Productos de una categoría o de una búsqueda. Sin ninguna foto se muestran como lista: una
// cuadrícula de recuadros vacíos ocuparía mucho para decir poco.
export function ProductosMenu({ productos, forma = 'tarjeta', cantidadDe, onAbrir, onAgregar, onQuitar }) {
  const formaFinal = productos.some((producto) => producto.imagen_url) ? forma : 'fila'
  return (
    <div className={`e-productos e-productos--${formaFinal}`}>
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
    <div className="e-productos e-productos--fila">
      {adiciones.map((adicion) => (
        <article key={adicion.id} className="e-producto e-producto--fila">
          <div className="e-producto__textos">
            <h3>{adicion.nombre}</h3>
            <span className="e-precio">{adicion.precio > 0 ? enPesos(adicion.precio) : 'Sin costo'}</span>
          </div>
          <AccionDirecta nombre={adicion.nombre} cantidad={cantidadDe(adicion.id)} onAgregar={() => onAgregar(adicion)} onQuitar={() => onQuitar(adicion)} />
        </article>
      ))}
    </div>
  )
}
