import { Hilo } from '../comun/Hilo'
import { enPesos } from '../../lib/precios'
import { cuantos } from '../../lib/secciones'
import { evaluarOfertas } from '../../lib/tiposOferta'

// El pedido, siempre abajo desde que tiene algo. Su borde de arriba es el hilo, que avanza hasta
// completar la compra mínima de la oferta activa.
export function BarraPedido({ cantidad, total, ofertas, onAbrir }) {
  if (cantidad === 0) return null
  const meta = evaluarOfertas(ofertas, total).find((estado) => estado.meta > 0)
  return (
    <div className="m-barra-pedido">
      <Hilo avance={meta ? total / meta.meta : 1} />
      <button type="button" className="m-ancho" onClick={onAbrir}>
        <span className="m-barra-pedido__textos" role="status">
          {meta ? meta.mensajeCorto : cuantos(cantidad)}
        </span>
        <span className="m-barra-pedido__ver">
          {meta && (
            <span key={cantidad} className="m-barra-pedido__cantidad">
              {cantidad}
              <span className="m-oculto"> {cantidad === 1 ? 'producto' : 'productos'}</span>
            </span>
          )}
          Ver pedido <strong>{enPesos(total)}</strong>
        </span>
      </button>
    </div>
  )
}
