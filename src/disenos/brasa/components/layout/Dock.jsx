import { NavLink } from 'react-router-dom'
import { Icono } from '../comun/Icono'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { enPesos } from '../../lib/precios'
import { evaluarOfertas } from '../../lib/tiposOferta'

// Barra fija al alcance del pulgar: inicio, buscar y el pedido con su total. Está siempre en el
// mismo sitio, flotando sobre el menú, así el pedido nunca queda a más de un toque. Encima, cuánto falta para la oferta
// activa si pide una compra mínima.
export function Dock({ cantidad, total, ofertas, onAbrirPedido }) {
  const meta = cantidad > 0 ? evaluarOfertas(ofertas, total).find((estado) => estado.meta > 0) : null
  return (
    <div className="b-dock">
      {meta && (
        <div className={`b-dock__oferta${meta.completado ? ' b-dock__oferta--completa' : ''}`} role="status">
          <Icono nombre={meta.completado ? 'listo' : 'moto'} tamano={18} />
          <span>{meta.mensaje}</span>
          <span className="b-dock__avance" style={{ '--avance': Math.min(1, total / meta.meta) }} aria-hidden="true" />
        </div>
      )}
      <nav className="b-dock__contenido" aria-label="Navegación principal">
        <NavLink to="/" end className="b-dock__enlace">
          <Icono nombre="inicio" tamano={22} /> Inicio
        </NavLink>
        <NavLink to="/buscar" state={DESDE_ADENTRO} className="b-dock__enlace">
          <Icono nombre="buscar" tamano={22} /> Buscar
        </NavLink>
        <button type="button" className={`b-dock__pedido${cantidad > 0 ? ' b-dock__pedido--con' : ''}`} onClick={onAbrirPedido}>
          <Icono nombre="bolsa" />
          <span>{cantidad > 0 ? 'Ver pedido' : 'Tu pedido'}</span>
          {cantidad > 0 && (
            <>
              <span key={cantidad} className="b-dock__cantidad">
                {cantidad}
                <span className="b-oculto"> {cantidad === 1 ? 'producto' : 'productos'}</span>
              </span>
              <strong>{enPesos(total)}</strong>
            </>
          )}
        </button>
      </nav>
    </div>
  )
}
