import { Link } from 'react-router-dom'
import { TarjetaProducto } from './TarjetaProducto'
import { Icono } from '../comun/Icono'
import { DESDE_ADENTRO } from '../../hooks/useVolver'

// Fila de productos del inicio que se desliza hacia un lado: combos, descuentos y destacados.
// `tono="acento"` la pone sobre la franja de color. `verTodo`: página con la lista completa.
export function FranjaProductos({ id, titulo, productos, forma, tono = 'claro', verTodo, cantidadDe, onAbrir, onAgregar, onQuitar }) {
  if (productos.length === 0) return null
  return (
    <section className={`b-franja b-franja--${tono}`} aria-labelledby={`titulo-${id}`}>
      <div className="b-ancho">
        <header className="b-franja__titulo">
          <h2 id={`titulo-${id}`}>{titulo}</h2>
          {verTodo && (
            <Link to={verTodo} state={DESDE_ADENTRO} className="b-enlace">
              Ver todos <Icono nombre="adelante" tamano={18} />
            </Link>
          )}
        </header>
        <div className={`b-franja__fila b-franja__fila--${forma}`}>
          {productos.map((producto) => (
            <TarjetaProducto
              key={producto.id}
              producto={producto}
              forma={forma}
              cantidad={cantidadDe(producto.id)}
              onAbrir={onAbrir}
              onAgregar={onAgregar}
              onQuitar={onQuitar}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
