import { pagosPosibles } from '../../lib/efectivo'
import { enPesos } from '../../lib/precios'

// Con cuánto va a pagar, para que el domiciliario lleve la devuelta. No es obligatorio.
export function PagoEfectivo({ total, billete, onCambiar }) {
  return (
    <div className="b-efectivo">
      <p id="titulo-billete">
        ¿Con cuánto pagas? <span className="b-suave">Así te llevamos la devuelta</span>
      </p>
      <div className="b-efectivo__opciones" role="group" aria-labelledby="titulo-billete">
        {[total, ...pagosPosibles(total)].map((monto) => (
          <button key={monto} type="button" aria-pressed={billete === monto} onClick={() => onCambiar(billete === monto ? null : monto)}>
            {monto === total ? 'Exacto' : enPesos(monto)}
          </button>
        ))}
      </div>
    </div>
  )
}
