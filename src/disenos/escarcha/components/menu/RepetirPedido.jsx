import { Icono } from '../comun/Icono'
import { Retrato } from '../comun/Retrato'
import { enPesos } from '../../lib/precios'
import { vasoConSabores } from '../../lib/vasos'

// Para quien ya pidió desde este celular: su último pedido, a precio de hoy, con un toque.
export function RepetirPedido({ pedido, onRepetir }) {
  const resumen = pedido.lineas.map(({ cantidad, nombre }) => `${cantidad} ${nombre}`).join(', ')
  return (
    <section className="e-repetir" aria-labelledby="titulo-repetir">
      <div className="e-repetir__vasos" aria-hidden="true">
        {pedido.lineas
          .filter(({ producto }) => producto)
          .slice(0, 3)
          .map(({ producto, gustos }, indice) => (
            <Retrato key={indice} producto={producto} vaso={vasoConSabores(producto.vaso, gustos)} />
          ))}
      </div>
      <div className="e-repetir__textos">
        <h2 id="titulo-repetir">Pide lo de la última vez</h2>
        <p>{resumen}</p>
        {pedido.cambio && <p className="e-repetir__cambio">Algo de ese pedido ya no está disponible.</p>}
      </div>
      <button type="button" className="e-boton" onClick={onRepetir}>
        <Icono nombre="repetir" /> Repetir <span>{enPesos(pedido.total)}</span>
      </button>
    </section>
  )
}
