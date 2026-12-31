import { AccionDirecta } from './AccionProducto'
import { TarjetaProducto } from './TarjetaProducto'
import { tieneRetrato } from '../comun/Retrato'
import { enPesos } from '../../lib/precios'

// Productos de una categoría o de una búsqueda. Si ninguno tiene foto ni vaso se
// muestran como lista: una repisa vacía ocuparía mucho para decir poco.
export function ProductosMenu({ productos, cantidadDe, onAbrir, onAgregar, onQuitar }) {
  const forma = productos.some(tieneRetrato) ? 'repisa' : 'fila'
  return (
    <div className={`e-productos e-productos--${forma}`}>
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
