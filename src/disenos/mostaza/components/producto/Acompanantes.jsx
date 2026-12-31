import { Foto } from '../comun/Foto'
import { Icono } from '../comun/Icono'
import { enPesos, precioTarjeta } from '../../lib/precios'

// Papas, bebida o postre para sumar en el mismo paso. Se marcan con un toque y entran al pedido
// junto con el producto, cada uno en su línea.
export function Acompanantes({ productos, elegidos, onCambiar }) {
  if (productos.length === 0) return null
  return (
    // El gesto de deslizar la fila no debe cerrar la hoja.
    <fieldset className="m-grupo" onTouchStart={(evento) => evento.stopPropagation()}>
      <legend>
        ¿Con qué lo acompañas? <span className="m-grupo__nota">Opcional</span>
      </legend>
      <div className="m-acompanantes">
        {productos.map((producto) => {
          const elegido = elegidos.has(producto.id)
          return (
            <button key={producto.id} type="button" className="m-acompanante" aria-pressed={elegido} onClick={() => onCambiar(producto.id)}>
              <Foto src={producto.imagen_url} nombre={producto.nombre} />
              <span className="m-acompanante__marca">
                <Icono nombre={elegido ? 'listo' : 'mas'} tamano={18} />
              </span>
              <span className="m-acompanante__nombre">{producto.nombre}</span>
              <strong>+ {enPesos(precioTarjeta(producto).actual)}</strong>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
