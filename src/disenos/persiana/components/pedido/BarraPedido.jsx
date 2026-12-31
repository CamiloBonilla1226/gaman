import { Icono } from '../comun/Icono'
import { enPesos } from '../../lib/precios'
import { evaluarOfertas } from '../../lib/tiposOferta'

// El pedido, siempre abajo desde que tiene algo. La franja de arriba avanza hasta completar la compra
// mínima de la oferta activa.
export function BarraPedido({ cantidad, total, ofertas, onAbrir }) {
  if (cantidad === 0) return null
  const meta = evaluarOfertas(ofertas, total).find((estado) => estado.meta > 0)
  return (
    <div className="p-barra-pedido">
      <button type="button" className="p-ancho" onClick={onAbrir}>
        {meta && <span className="p-barra-pedido__nivel" style={{ '--avance': Math.min(1, total / meta.meta) }} aria-hidden="true" />}
        <span key={cantidad} className="p-barra-pedido__cantidad">
          {cantidad}
          <span className="p-oculto"> {cantidad === 1 ? 'producto' : 'productos'}</span>
        </span>
        <span className="p-barra-pedido__textos">
          <strong>Ver pedido</strong>
          {meta && <small role="status">{meta.mensajeCorto}</small>}
        </span>
        <strong className="p-barra-pedido__total">{enPesos(total)}</strong>
        <Icono nombre="adelante" />
      </button>
    </div>
  )
}
