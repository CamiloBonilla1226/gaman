import { Contador } from '../comun/Contador'
import { Icono } from '../comun/Icono'
import { esDirecto } from '../../lib/ventas'

// Botón de una tarjeta. Lo que no tiene nada por elegir se agrega con un toque y el botón se
// vuelve un contador, para cambiar la cantidad sin abrir el pedido. Lo demás abre el detalle.
export function AccionProducto({ producto, cantidad, onAgregar, onQuitar }) {
  const { nombre } = producto
  if (!esDirecto(producto)) {
    return (
      <button type="button" className={`b-accion${cantidad > 0 ? ' b-accion--con' : ''}`} onClick={() => onAgregar(producto)} aria-label={cantidad > 0 ? `Elegir otro ${nombre}, ya llevas ${cantidad}` : `Elegir ${nombre}`}>
        {cantidad > 0 ? `Llevas ${cantidad}` : 'Elegir'} <Icono nombre={cantidad > 0 ? 'mas' : 'adelante'} tamano={18} />
      </button>
    )
  }
  return <AccionDirecta nombre={nombre} cantidad={cantidad} onAgregar={() => onAgregar(producto)} onQuitar={() => onQuitar(producto)} />
}

export function AccionDirecta({ nombre, cantidad, onAgregar, onQuitar }) {
  if (cantidad > 0) {
    return (
      <span className="b-accion-contador">
        <Contador valor={cantidad} nombre={nombre} quitarEnUno onCambiar={(delta) => (delta > 0 ? onAgregar() : onQuitar())} />
      </span>
    )
  }
  return (
    <button type="button" className="b-accion" onClick={onAgregar} aria-label={`Agregar ${nombre}`}>
      Agregar <Icono nombre="mas" tamano={18} />
    </button>
  )
}
