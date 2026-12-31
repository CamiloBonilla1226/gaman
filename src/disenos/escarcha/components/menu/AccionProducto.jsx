import { Contador } from '../comun/Contador'
import { Icono } from '../comun/Icono'
import { esDirecto } from '../../lib/ventas'

// Botón de una tarjeta. Lo que no tiene nada por elegir se agrega con un toque y el botón se
// vuelve un contador, para cambiar la cantidad sin abrir el pedido. Lo demás abre el detalle.
// `conTexto` escribe la acción junto al ícono; sin él queda solo el "+".
export function AccionProducto({ producto, cantidad, conTexto = false, onAgregar, onQuitar }) {
  const { nombre } = producto
  if (!esDirecto(producto)) {
    return (
      <button type="button" className={`e-accion${cantidad > 0 ? ' e-accion--con' : ''}`} onClick={() => onAgregar(producto)} aria-label={cantidad > 0 ? `Elegir otro ${nombre}, ya llevas ${cantidad}` : `Elegir ${nombre}`}>
        {cantidad > 0 ? cantidad : conTexto && 'Elegir'} <Icono nombre="mas" />
      </button>
    )
  }
  return <AccionDirecta nombre={nombre} cantidad={cantidad} conTexto={conTexto} onAgregar={() => onAgregar(producto)} onQuitar={() => onQuitar(producto)} />
}

export function AccionDirecta({ nombre, cantidad, conTexto = false, onAgregar, onQuitar }) {
  if (cantidad > 0) {
    return (
      <span className="e-accion-contador">
        <Contador valor={cantidad} nombre={nombre} quitarEnUno onCambiar={(delta) => (delta > 0 ? onAgregar() : onQuitar())} />
      </span>
    )
  }
  return (
    <button type="button" className="e-accion" onClick={onAgregar} aria-label={`Agregar ${nombre}`}>
      {conTexto && 'Agregar'} <Icono nombre="mas" />
    </button>
  )
}
