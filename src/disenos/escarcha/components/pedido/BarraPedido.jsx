import { enPesos } from '../../lib/precios'
import { evaluarOfertas } from '../../lib/tiposOferta'

// El pedido, siempre abajo desde que tiene algo. Se llena con los colores de lo que lleva hasta
// completar la compra mínima de la oferta activa; sin una oferta así, está llena. `colores`: uno por
// cada sabor distinto del pedido.
export function BarraPedido({ cantidad, total, ofertas, colores, onAbrir }) {
  if (cantidad === 0) return null
  const meta = evaluarOfertas(ofertas, total).find((estado) => estado.meta > 0)
  const paradas = colores.length > 1 ? colores : [colores[0], colores[0]]
  return (
    <div className="e-barra-pedido">
      <button type="button" className="e-ancho" onClick={onAbrir}>
        <span
          className="e-barra-pedido__nivel"
          style={{ '--avance': meta ? Math.min(1, total / meta.meta) : 1, '--colores': paradas.join(', ') }}
          aria-hidden="true"
        />
        <span key={cantidad} className="e-barra-pedido__cantidad">
          {cantidad}
          <span className="e-oculto"> {cantidad === 1 ? 'producto' : 'productos'}</span>
        </span>
        <span className="e-barra-pedido__textos">
          <strong>Ver pedido</strong>
          {meta && <small role="status">{meta.mensajeCorto}</small>}
        </span>
        <strong className="e-barra-pedido__total">{enPesos(total)}</strong>
      </button>
    </div>
  )
}
