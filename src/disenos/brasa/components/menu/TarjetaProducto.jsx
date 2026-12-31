import { AccionProducto } from './AccionProducto'
import { Foto } from '../comun/Foto'
import { Precio } from '../comun/Precio'
import { enPesos, precioTarjeta } from '../../lib/precios'

// Etiqueta que el dueño le pone al producto (columna productos.etiqueta).
const ETIQUETAS = { mas_vendido: 'Más pedido', nuevo: 'Nuevo' }

// En oferta se dice cuánto se ahorra en pesos, que se entiende más rápido que un porcentaje.
export function Etiqueta({ producto, enLocal = false }) {
  const { actual, anterior } = precioTarjeta(producto, { enLocal })
  if (anterior) return <span className="b-etiqueta b-etiqueta--oferta">Ahorras {enPesos(anterior - actual)}</span>
  const texto = ETIQUETAS[producto.etiqueta]
  return texto ? <span className="b-etiqueta">{texto}</span> : null
}

// Producto del menú. Toda la tarjeta abre el detalle, menos su botón, que encaja en la muesca de la
// foto. `forma`: "tarjeta" (en
// cuadrícula), "ancha" (combos: foto grande) o "fila" (categorías sin ninguna foto).
export function TarjetaProducto({ producto, cantidad = 0, forma = 'tarjeta', prioridad = false, onAbrir, onAgregar, onQuitar }) {
  const fila = forma === 'fila'
  const accion = <AccionProducto producto={producto} cantidad={cantidad} onAgregar={onAgregar} onQuitar={onQuitar} />
  return (
    <article className={`b-producto b-producto--${forma}`}>
      {!fila && (
        <span className="b-producto__foto">
          <Foto src={producto.imagen_url} nombre={producto.nombre} prioridad={prioridad} />
          <Etiqueta producto={producto} />
          <span className="b-muesca">{accion}</span>
        </span>
      )}
      <div className="b-producto__textos">
        {fila && <Etiqueta producto={producto} />}
        <h3>
          <button type="button" className="b-producto__abrir" onClick={() => onAbrir(producto)}>
            {producto.nombre}
          </button>
        </h3>
        {producto.descripcion && <p>{producto.descripcion}</p>}
        <Precio producto={producto} />
      </div>
      {fila && accion}
    </article>
  )
}
