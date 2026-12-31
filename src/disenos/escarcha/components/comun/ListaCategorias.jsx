import { Link } from 'react-router-dom'
import { Vaso } from './Vaso'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { tono } from '../../lib/color'
import { cuantos } from '../../lib/secciones'

const cantidadDe = ({ cantidad, adiciones }) => (adiciones ? cuantos(cantidad, 'adición', 'adiciones') : cuantos(cantidad))

// Categorías como las repisas de detrás de una barra: el nombre a un lado y, de pie sobre la línea,
// algunas de sus bebidas. La comida no lleva dibujo. Las `principales` (las que el dueño ancló al
// inicio) van primero. `forma`: "repisas" (menú digital) o "completa" (carta del local, que llena la
// pantalla).
export function ListaCategorias({ secciones, principales = [], raiz, forma = 'repisas' }) {
  const esPrincipal = ({ id }) => principales.some((categoria) => categoria.id === id)
  const orden = [...secciones].sort((a, b) => esPrincipal(b) - esPrincipal(a))
  return (
    <nav className={`e-repisas e-repisas--${forma}`} aria-label="Categorías">
      <ul>
        {orden.map((seccion) => {
          const bebidas = seccion.productos.filter(({ vaso }) => vaso).slice(0, 3)
          return (
            <li key={seccion.id} className="e-repisa" style={seccion.color ? tono(seccion.color) : undefined}>
              <Link to={`${raiz}/${seccion.ruta}`} state={DESDE_ADENTRO}>
                <span className="e-repisa__textos">
                  <strong>{seccion.nombre}</strong>
                  <span>{cantidadDe(seccion)}</span>
                </span>
                {bebidas.length > 0 && (
                  <span className="e-repisa__bebidas">
                    {bebidas.map(({ id, vaso }) => (
                      <Vaso key={id} forma={vaso.forma} colores={vaso.colores} />
                    ))}
                  </span>
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
