import { Contador } from '../comun/Contador'
import { Foto } from '../comun/Foto'
import { Icono } from '../comun/Icono'
import { enPesos, precioTarjeta } from '../../lib/precios'
import { evaluarOfertas } from '../../lib/tiposOferta'
import { textoAdiciones } from '../../lib/adiciones'
import { textoSabores } from '../../lib/sabores'

function AvanceOferta({ ofertas, total }) {
  const estado = evaluarOfertas(ofertas, total).find(({ meta }) => meta > 0)
  if (!estado) return null
  return (
    <div className={`v-avance${estado.completado ? ' v-avance--completo' : ''}`} role="status">
      <Icono nombre={estado.completado ? 'listo' : 'moto'} />
      <span>{estado.mensaje}</span>
      <span className="v-avance__pista" style={{ '--avance': Math.min(1, total / estado.meta) }} aria-hidden="true" />
    </div>
  )
}

function Linea({ item, onEditar, onCambiarCantidad }) {
  const adiciones = textoAdiciones(item.opcionesElegidas)
  const detalles = [
    item.varianteNombre,
    item.saboresElegidos?.length > 0 && textoSabores(item.saboresElegidos.map((sabor) => sabor.nombre)),
    adiciones && `+ ${adiciones}`,
  ].filter(Boolean)

  return (
    <li className="v-linea">
      <Foto src={item.imagenUrl} nombre={item.nombre} className="v-linea__foto" />
      <div className="v-linea__textos">
        <strong>{item.nombre}</strong>
        {detalles.map((detalle) => (
          <small key={detalle}>{detalle}</small>
        ))}
        {onEditar && (
          <button type="button" className="v-enlace" onClick={onEditar} aria-label={`Modificar ${item.nombre}`}>
            Modificar
          </button>
        )}
      </div>
      <div className="v-linea__cantidad">
        <strong>{enPesos(item.subtotal)}</strong>
        <Contador valor={item.cantidad} nombre={item.nombre} quitarEnUno onCambiar={(delta) => onCambiarCantidad(item.itemId, item.cantidad + delta)} />
      </div>
    </li>
  )
}

// Contenido del pedido: el avance de la oferta, las líneas y sugerencias para completarlo.
// `puedeEditar(item)`: si el producto sigue en el menú (una adición suelta no tiene detalle).
export function Pedido({ items, total, ofertas, recomendados, puedeEditar, onEditar, onCambiarCantidad, onAbrir, onAgregar, onVerMenu }) {
  if (items.length === 0) {
    return (
      <div className="v-vacio">
        <h3>Tu pedido está vacío</h3>
        <p>Agrega algo del menú y aquí lo verás con su total.</p>
        <button type="button" className="v-boton" onClick={onVerMenu}>
          Ver el menú
        </button>
      </div>
    )
  }

  return (
    <>
      <AvanceOferta ofertas={ofertas} total={total} />
      <ul className="v-lineas">
        {items.map((item) => (
          <Linea
            key={item.itemId}
            item={item}
            onEditar={puedeEditar(item) ? () => onEditar(item) : null}
            onCambiarCantidad={onCambiarCantidad}
          />
        ))}
      </ul>

      {recomendados.length > 0 && (
        // El gesto de deslizar la fila no debe cerrar la hoja.
        <section className="v-sugeridos" onTouchStart={(evento) => evento.stopPropagation()}>
          <h3>¿Algo más?</h3>
          <div className="v-sugeridos__fila">
            {recomendados.map((producto) => (
              <article key={producto.id} className="v-sugerido">
                <button type="button" className="v-sugerido__abrir" onClick={() => onAbrir(producto)}>
                  <Foto src={producto.imagen_url} nombre={producto.nombre} />
                  <span>{producto.nombre}</span>
                </button>
                <button type="button" className="v-sugerido__agregar" onClick={() => onAgregar(producto)} aria-label={`Agregar ${producto.nombre}`}>
                  {enPesos(precioTarjeta(producto).actual)} <Icono nombre="mas" tamano={16} />
                </button>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
