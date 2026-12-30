import { enPesos } from '../../lib/precios'
import { BotonAgregar, TarjetaProducto } from './TarjetaProducto'

// Productos de una categoría o de una búsqueda. Si ninguno tiene foto se muestran como lista:
// una cuadrícula de recuadros vacíos ocuparía mucho para decir poco.
export function ProductosMenu({ productos, cantidadDe, onAbrir, onAgregar }) {
  const conFotos = productos.some((producto) => producto.imagen_url)
  return (
    <div className={conFotos ? 'v-cuadricula' : 'v-filas'}>
      {productos.map((producto, indice) => (
        <TarjetaProducto
          key={producto.id}
          producto={producto}
          forma={conFotos ? 'tarjeta' : 'fila'}
          enPedido={cantidadDe(producto.id)}
          prioridad={indice < 4}
          onAbrir={onAbrir}
          onAgregar={onAgregar}
        />
      ))}
    </div>
  )
}

// Adiciones que se pueden pedir solas (si el dueño lo activa en Admin → Adiciones).
export function AdicionesMenu({ adiciones, cantidadDe, onAgregar }) {
  return (
    <div className="v-filas">
      {adiciones.map((adicion) => (
        <article key={adicion.id} className="v-producto v-producto--fila">
          <div className="v-producto__textos">
            <h3>{adicion.nombre}</h3>
            <span className="v-precio">{adicion.precio > 0 ? enPesos(adicion.precio) : 'Sin costo'}</span>
          </div>
          <BotonAgregar nombre={adicion.nombre} cantidad={cantidadDe(adicion.id)} onClick={() => onAgregar(adicion)} />
        </article>
      ))}
    </div>
  )
}
