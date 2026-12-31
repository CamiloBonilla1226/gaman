import { Icono } from '../comun/Icono'
import { enPesos } from '../../lib/precios'

// Para quien ya pidió desde este celular: su último pedido, a precio de hoy, con un toque.
export function RepetirPedido({ pedido, onRepetir }) {
  const resumen = pedido.lineas.map(({ cantidad, nombre }) => `${cantidad} ${nombre}`).join(', ')
  return (
    <section className="m-repetir" aria-labelledby="titulo-repetir">
      <div className="m-repetir__textos">
        <h2 id="titulo-repetir">Pide lo de la última vez</h2>
        <p>{resumen}</p>
        {pedido.cambio && <p className="m-repetir__cambio">Algo de ese pedido ya no está disponible.</p>}
      </div>
      <button type="button" className="m-boton" onClick={onRepetir}>
        <Icono nombre="repetir" /> Repetir <span>{enPesos(pedido.total)}</span>
      </button>
    </section>
  )
}
