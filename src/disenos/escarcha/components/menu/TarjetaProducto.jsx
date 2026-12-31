import { AccionProducto } from './AccionProducto'
import { Precio } from '../comun/Precio'
import { Retrato } from '../comun/Retrato'
import { colorDe, tono } from '../../lib/color'
import { enPesos, precioTarjeta } from '../../lib/precios'
import { colorPrincipal } from '../../lib/vasos'

// Etiqueta que el dueño le pone al producto (columna productos.etiqueta).
const ETIQUETAS = { mas_vendido: 'El más pedido', nuevo: 'Nuevo' }

// En oferta se dice cuánto se ahorra en pesos, que se entiende más rápido que un porcentaje.
export function Etiqueta({ producto, enLocal = false }) {
  const { actual, anterior } = precioTarjeta(producto, { enLocal })
  const texto = anterior ? `Ahorras ${enPesos(anterior - actual)}` : ETIQUETAS[producto.etiqueta]
  return texto ? <span className="e-etiqueta">{texto}</span> : null
}

// Producto del menú. Toda la tarjeta abre el detalle, menos su botón. `forma`: "repisa" (el vaso o
// la foto de pie sobre la línea) o "fila" (categorías sin nada que mostrar).
export function TarjetaProducto({ producto, cantidad = 0, forma = 'repisa', prioridad = false, onAbrir, onAgregar, onQuitar }) {
  return (
    <article className={`e-producto e-producto--${forma}`} style={tono(colorPrincipal(producto.vaso) ?? colorDe(producto.nombre))}>
      {forma === 'repisa' && (
        <span className="e-producto__retrato">
          <Retrato producto={producto} prioridad={prioridad} />
        </span>
      )}
      <div className="e-producto__textos">
        <Etiqueta producto={producto} />
        <h3>
          <button type="button" className="e-producto__abrir" onClick={() => onAbrir(producto)}>
            {producto.nombre}
          </button>
        </h3>
        {producto.descripcion && <p>{producto.descripcion}</p>}
        <Precio producto={producto} />
      </div>
      <AccionProducto producto={producto} cantidad={cantidad} onAgregar={onAgregar} onQuitar={onQuitar} />
    </article>
  )
}
