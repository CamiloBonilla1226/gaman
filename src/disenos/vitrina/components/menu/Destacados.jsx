import { TarjetaProducto } from './TarjetaProducto'

// Los productos que el dueño marcó como destacados (máximo 5), en una fila que se desliza.
export function Destacados({ productos, cantidadDe, onAbrir, onAgregar }) {
  if (productos.length === 0) return null
  return (
    <section className="v-destacados" aria-labelledby="titulo-destacados">
      <h2 id="titulo-destacados">Lo más pedido</h2>
      <div className="v-destacados__fila">
        {productos.map((producto, indice) => (
          <TarjetaProducto
            key={producto.id}
            producto={producto}
            enPedido={cantidadDe(producto.id)}
            prioridad={indice < 2}
            onAbrir={onAbrir}
            onAgregar={onAgregar}
          />
        ))}
      </div>
    </section>
  )
}
