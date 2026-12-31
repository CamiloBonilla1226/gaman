import { AccionProducto } from './AccionProducto'
import { Carga } from '../comun/Carga'
import { Precio } from '../comun/Precio'
import { Retrato } from '../comun/Retrato'
import { enPesos, precioTarjeta } from '../../lib/precios'
import { variantesDisponibles } from '../../lib/variantes'
import { tamanosDirectos } from '../../lib/ventas'

// Etiqueta que el dueño le pone al producto (columna productos.etiqueta).
const ETIQUETAS = { mas_vendido: 'El más pedido', nuevo: 'Nuevo' }

// En oferta se dice cuánto se ahorra en pesos, que se entiende más rápido que un porcentaje.
export function Etiqueta({ producto, enLocal = false }) {
  const { actual, anterior } = precioTarjeta(producto, { enLocal })
  const texto = anterior ? `Ahorras ${enPesos(anterior - actual)}` : ETIQUETAS[producto.etiqueta]
  return texto ? <span className="p-etiqueta">{texto}</span> : null
}

// Los tamaños de una bebida, listos para tocar: cada toque suma uno sin abrir nada.
export function Tamanos({ producto, cantidadDe, onAgregarTamano }) {
  return (
    <div className="p-directos">
      {variantesDisponibles(producto).map((variante) => {
        const cantidad = cantidadDe(`${producto.id}:${variante.id}`)
        return (
          <button
            key={variante.id}
            type="button"
            className={cantidad > 0 ? 'p-directo p-directo--con' : 'p-directo'}
            onClick={() => onAgregarTamano(producto, variante)}
            aria-label={`Agregar ${producto.nombre}, ${variante.nombre}, ${enPesos(variante.precio)}${cantidad > 0 ? `. Llevas ${cantidad}` : ''}`}
          >
            <span>
              {variante.nombre}
              {cantidad > 0 && <b key={cantidad}>x{cantidad}</b>}
            </span>
            <strong>{enPesos(variante.precio)}</strong>
          </button>
        )
      })}
    </div>
  )
}

// Producto del menú, en un renglón a todo lo ancho. Toda la ficha abre el detalle, menos sus
// botones. Si solo hay que elegir el tamaño, los tamaños están ahí mismo.
export function TarjetaProducto({ producto, cantidadDe, conRetrato = true, prioridad = false, onAbrir, onAgregar, onAgregarTamano, onQuitar }) {
  const directos = tamanosDirectos(producto)
  return (
    <article className="p-producto">
      <div className="p-producto__textos">
        <Etiqueta producto={producto} />
        <h3>
          <button type="button" className="p-producto__abrir" onClick={() => onAbrir(producto)}>
            {producto.nombre}
          </button>
        </h3>
        {producto.descripcion && <p>{producto.descripcion}</p>}
        <Carga nivel={producto.nivel} />
      </div>
      {conRetrato && (
        <span className="p-producto__retrato">
          <Retrato producto={producto} prioridad={prioridad} />
        </span>
      )}
      {directos ? (
        <Tamanos producto={producto} cantidadDe={cantidadDe} onAgregarTamano={onAgregarTamano} />
      ) : (
        <div className="p-producto__compra">
          <Precio producto={producto} />
          <AccionProducto producto={producto} cantidad={cantidadDe(producto.id)} onAgregar={onAgregar} onQuitar={onQuitar} />
        </div>
      )}
    </article>
  )
}
