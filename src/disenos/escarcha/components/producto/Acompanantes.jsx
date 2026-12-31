import { Retrato } from '../comun/Retrato'
import { Icono } from '../comun/Icono'
import { enPesos, precioTarjeta } from '../../lib/precios'

// Algo de picar, un shot o algo sin alcohol para sumar en el mismo paso. Se marcan con un toque y entran al pedido
// junto con el producto, cada uno en su línea.
export function Acompanantes({ productos, elegidos, onCambiar }) {
  if (productos.length === 0) return null
  return (
    // El gesto de deslizar la fila no debe cerrar la hoja.
    <fieldset className="e-grupo" onTouchStart={(evento) => evento.stopPropagation()}>
      <legend>
        ¿Con qué lo acompañas? <span className="e-grupo__nota">Opcional</span>
      </legend>
      <div className="e-acompanantes">
        {productos.map((producto) => {
          const elegido = elegidos.has(producto.id)
          return (
            <button key={producto.id} type="button" className="e-acompanante" aria-pressed={elegido} onClick={() => onCambiar(producto.id)}>
              <span className="e-acompanante__retrato">
                <Retrato producto={producto} />
              </span>
              <span className="e-acompanante__marca">
                <Icono nombre={elegido ? 'listo' : 'mas'} tamano={18} />
              </span>
              <span className="e-acompanante__nombre">{producto.nombre}</span>
              <strong>+ {enPesos(precioTarjeta(producto).actual)}</strong>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
