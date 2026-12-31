import { Link } from 'react-router-dom'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { cuantos } from '../../lib/secciones'

const cantidadDe = ({ cantidad, adiciones }) => (adiciones ? cuantos(cantidad, 'adición', 'adiciones') : cuantos(cantidad))

// Las categorías, un renglón cada una: el nombre y cuánto hay adentro. Las `principales` (las que el
// dueño ancló al inicio) van primero. Con `completa` llenan la pantalla (carta del local).
export function ListaCategorias({ secciones, principales = [], raiz, completa = false }) {
  const esPrincipal = ({ id }) => principales.some((categoria) => categoria.id === id)
  const orden = [...secciones].sort((a, b) => esPrincipal(b) - esPrincipal(a))
  return (
    <nav className={`p-categorias${completa ? ' p-categorias--completa' : ''}`} aria-label="Categorías">
      <ul>
        {orden.map((seccion) => (
          <li key={seccion.id}>
            <Link to={`${raiz}/${seccion.ruta}`} state={DESDE_ADENTRO} className="p-categoria">
              <strong>{seccion.nombre}</strong>
              <span>{cantidadDe(seccion)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
