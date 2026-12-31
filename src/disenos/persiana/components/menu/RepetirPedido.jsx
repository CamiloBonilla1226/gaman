import { Icono } from '../comun/Icono'
import { enPesos } from '../../lib/precios'

// Para quien ya pidió desde este celular: su último pedido, a precio de hoy, con un toque.
export function RepetirPedido({ pedido, onRepetir }) {
  const resumen = pedido.lineas.map(({ cantidad, nombre }) => `${cantidad} ${nombre}`).join(', ')
  return (
    <section className="p-repetir" aria-labelledby="titulo-repetir">
      <div>
        <h2 id="titulo-repetir">Lo mismo de siempre</h2>
        <p>{resumen}</p>
        {pedido.cambio && <p>Algo de ese pedido ya no está disponible.</p>}
      </div>
      <button type="button" className="p-boton p-boton--suave" onClick={onRepetir}>
        <Icono nombre="repetir" /> Repetir <span>{enPesos(pedido.total)}</span>
      </button>
    </section>
  )
}
