import { enPesos } from '../../lib/precios'
import { evaluarOfertas } from '../../lib/tiposOferta'

// Barra que aparece abajo con el primer producto: cuántos van, el total y, si la oferta activa
// pide una compra mínima, cuánto falta. Abre el pedido.
export function BarraPedido({ cantidad, total, ofertas, onAbrir }) {
  if (cantidad === 0) return null
  const meta = evaluarOfertas(ofertas, total).find((estado) => estado.meta > 0)

  return (
    <div className="v-barra-pedido">
      <button type="button" className="v-barra-pedido__boton" onClick={onAbrir}>
        <span key={cantidad} className="v-barra-pedido__cantidad">
          {cantidad}
        </span>
        <span className="v-barra-pedido__textos">
          <strong>Ver pedido</strong>
          {meta && <small>{meta.mensajeCorto}</small>}
        </span>
        <strong>{enPesos(total)}</strong>
        {meta && (
          <span className="v-barra-pedido__avance" style={{ '--avance': Math.min(1, total / meta.meta) }} aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
