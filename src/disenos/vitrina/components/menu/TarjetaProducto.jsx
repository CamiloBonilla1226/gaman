import { Foto } from '../comun/Foto'
import { Icono } from '../comun/Icono'
import { Precio } from '../comun/Precio'
import { precioTarjeta } from '../../lib/precios'

// Etiqueta que el dueño le pone al producto (columna productos.etiqueta). Si no tiene, y está en
// oferta, se muestra el descuento.
const ETIQUETAS = { mas_vendido: 'Más pedido', nuevo: 'Nuevo' }

function Etiqueta({ producto }) {
  const { descuento } = precioTarjeta(producto)
  const propia = ETIQUETAS[producto.etiqueta]
  const texto = propia ?? (descuento ? `−${descuento} %` : null)
  return texto && <span className={`v-etiqueta${propia ? '' : ' v-etiqueta--oferta'}`}>{texto}</span>
}

// Producto del menú. Toda la tarjeta abre el detalle; el botón redondo agrega directo, o abre el
// detalle si hay algo obligatorio por elegir (ver agregarRapido en Menu.jsx), y muestra cuántos
// hay ya en el pedido. `forma`: "tarjeta" (foto arriba) o "fila" (para secciones sin fotos).
export function TarjetaProducto({ producto, enPedido = 0, forma = 'tarjeta', prioridad = false, onAbrir, onAgregar }) {
  const fila = forma === 'fila'
  return (
    <article className={`v-producto v-producto--${forma}`}>
      {!fila && (
        <span className="v-producto__foto">
          <Foto src={producto.imagen_url} nombre={producto.nombre} prioridad={prioridad} />
          <Etiqueta producto={producto} />
        </span>
      )}
      <div className="v-producto__textos">
        <h3>
          <button type="button" className="v-producto__abrir" onClick={() => onAbrir(producto)}>
            {producto.nombre}
          </button>
        </h3>
        {fila && <Etiqueta producto={producto} />}
        {producto.descripcion && <p>{producto.descripcion}</p>}
        <Precio producto={producto} />
      </div>
      <BotonAgregar nombre={producto.nombre} cantidad={enPedido} onClick={() => onAgregar(producto)} />
    </article>
  )
}

// La `key` con la cantidad reinicia la animación cada vez que sube.
export function BotonAgregar({ nombre, cantidad, onClick }) {
  return (
    <button
      type="button"
      className={`v-agregar${cantidad > 0 ? ' v-agregar--con' : ''}`}
      onClick={onClick}
      aria-label={cantidad > 0 ? `Agregar otro ${nombre}, ya tienes ${cantidad}` : `Agregar ${nombre}`}
    >
      {cantidad > 0 ? <span key={cantidad}>{cantidad}</span> : <Icono nombre="mas" />}
    </button>
  )
}
