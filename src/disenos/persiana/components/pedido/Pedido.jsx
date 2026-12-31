import { Contador } from '../comun/Contador'
import { Icono } from '../comun/Icono'
import { Retrato } from '../comun/Retrato'
import { enPesos, precioTarjeta } from '../../lib/precios'
import { evaluarOfertas } from '../../lib/tiposOferta'
import { textoAdiciones } from '../../lib/adiciones'
import { separarNota } from '../../lib/nota'
import { textoSabores } from '../../lib/sabores'

function AvanceOferta({ ofertas, total }) {
  const estado = evaluarOfertas(ofertas, total).find(({ meta }) => meta > 0)
  if (!estado) return null
  return (
    <div className={`p-avance${estado.completado ? ' p-avance--completo' : ''}`} role="status">
      <Icono nombre={estado.completado ? 'listo' : 'moto'} />
      <span>{estado.mensaje}</span>
      <span className="p-avance__pista" style={{ '--avance': Math.min(1, total / estado.meta) }} aria-hidden="true" />
    </div>
  )
}

function Linea({ item, plantilla, onEditar, onCambiarCantidad }) {
  const { adiciones: elegidas, nota } = separarNota(item.opcionesElegidas)
  const adiciones = textoAdiciones(elegidas)
  const detalles = [
    item.varianteNombre,
    item.saboresElegidos?.length > 0 && textoSabores(item.saboresElegidos.map((sabor) => sabor.nombre)),
    adiciones && `+ ${adiciones}`,
    nota && `“${nota}”`,
  ].filter(Boolean)

  return (
    <li className="p-linea">
      <span className="p-linea__retrato">
        <Retrato producto={{ imagen_url: item.imagenUrl, nombre: item.nombre, plantilla }} />
      </span>
      <div className="p-linea__textos">
        <strong>{item.nombre}</strong>
        {detalles.map((detalle) => (
          <small key={detalle}>{detalle}</small>
        ))}
        {onEditar && (
          <button type="button" className="p-enlace" onClick={onEditar} aria-label={`Modificar ${item.nombre}`}>
            Modificar
          </button>
        )}
      </div>
      <div className="p-linea__cantidad">
        <strong>{enPesos(item.subtotal)}</strong>
        <Contador valor={item.cantidad} nombre={item.nombre} quitarEnUno onCambiar={(delta) => onCambiarCantidad(item.itemId, item.cantidad + delta)} />
      </div>
    </li>
  )
}

// Contenido del pedido: el avance de la oferta, las líneas y sugerencias para completarlo.
// `puedeEditar(item)`: si el producto sigue en el menú (una adición suelta no tiene detalle).
export function Pedido({ items, total, ofertas, sugerencias, buscarProducto, puedeEditar, onEditar, onCambiarCantidad, onAbrir, onAgregar, onVerMenu }) {
  if (items.length === 0) {
    return (
      <div className="p-vacio">
        <h3>Tu pedido está vacío</h3>
        <p>Agrega algo del menú y aquí lo verás con su total.</p>
        <button type="button" className="p-boton" onClick={onVerMenu}>
          Ver el menú
        </button>
      </div>
    )
  }

  return (
    <>
      <AvanceOferta ofertas={ofertas} total={total} />
      <ul className="p-lineas">
        {items.map((item) => (
          <Linea
            key={item.itemId}
            item={item}
            plantilla={buscarProducto(item)?.plantilla}
            onEditar={puedeEditar(item) ? () => onEditar(item) : null}
            onCambiarCantidad={onCambiarCantidad}
          />
        ))}
      </ul>

      {sugerencias.length > 0 && (
        // El gesto de deslizar la fila no debe cerrar la hoja.
        <section className="p-sugeridos" onTouchStart={(evento) => evento.stopPropagation()}>
          <h3>¿Algo más?</h3>
          <div className="p-sugeridos__fila">
            {sugerencias.map(({ producto, completa }) => (
              <article key={producto.id} className={`p-sugerido${completa ? ' p-sugerido--completa' : ''}`}>
                <button type="button" className="p-sugerido__abrir" onClick={() => onAbrir(producto)}>
                  <span className="p-sugerido__retrato">
                    <Retrato producto={producto} />
                  </span>
                  <span>{producto.nombre}</span>
                  {completa && <small>Con esto el domicilio es gratis</small>}
                </button>
                <button type="button" className="p-sugerido__agregar" onClick={() => onAgregar(producto)} aria-label={`Agregar ${producto.nombre}`}>
                  {enPesos(precioTarjeta(producto).actual)} <Icono nombre="mas" tamano={18} />
                </button>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
