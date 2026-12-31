import { AccionProducto } from './AccionProducto'
import { Foto } from '../comun/Foto'
import { Precio } from '../comun/Precio'
import { enPesos, precioTarjeta } from '../../lib/precios'

// Etiqueta que el dueño le pone al producto (columna productos.etiqueta).
const ETIQUETAS = { mas_vendido: 'Más pedido', nuevo: 'Nuevo' }

// En oferta se dice cuánto se ahorra en pesos, que se entiende más rápido que un porcentaje.
export function Etiqueta({ producto, enLocal = false }) {
  const { actual, anterior } = precioTarjeta(producto, { enLocal })
  if (anterior) return <span className="m-etiqueta m-etiqueta--oferta">Ahorras {enPesos(anterior - actual)}</span>
  const texto = ETIQUETAS[producto.etiqueta]
  return texto ? <span className="m-etiqueta">{texto}</span> : null
}

// Producto del menú. Toda la tarjeta abre el detalle, menos su botón. `forma`: "tarjeta" (en
// cuadrícula, con foto) o "fila" (categorías sin ninguna foto).
export function TarjetaProducto({ producto, cantidad = 0, forma = 'tarjeta', prioridad = false, onAbrir, onAgregar, onQuitar }) {
  return (
    <article className={`m-producto m-producto--${forma}`} data-producto={producto.id}>
      {forma === 'tarjeta' && (
        <span className="m-producto__foto">
          <Foto src={producto.imagen_url} nombre={producto.nombre} prioridad={prioridad} />
          <Etiqueta producto={producto} />
        </span>
      )}
      <div className="m-producto__textos">
        {forma === 'fila' && <Etiqueta producto={producto} />}
        <h3>
          <button type="button" className="m-producto__abrir" onClick={() => onAbrir(producto)}>
            {producto.nombre}
          </button>
        </h3>
        {producto.descripcion && <p>{producto.descripcion}</p>}
      </div>
      <div className="m-producto__compra">
        <Precio producto={producto} />
        <AccionProducto producto={producto} cantidad={cantidad} onAgregar={onAgregar} onQuitar={onQuitar} />
      </div>
    </article>
  )
}
