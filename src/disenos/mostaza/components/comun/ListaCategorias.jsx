import { Link } from 'react-router-dom'
import { DibujoCategoria } from './DibujoCategoria'
import { DESDE_ADENTRO } from '../../hooks/useVolver'

// Entradas a las categorías, cada una con su dibujo. Las `principales` (las que el dueño ancló al
// inicio) van primero. Con `completa` llenan la pantalla (carta del local).
export function ListaCategorias({ secciones, principales = [], raiz, completa = false }) {
  const esPrincipal = ({ id }) => principales.some((categoria) => categoria.id === id)
  const orden = [...secciones].sort((a, b) => esPrincipal(b) - esPrincipal(a))
  return (
    <nav className={`m-categorias${completa ? ' m-categorias--completa' : ''}`} aria-label="Categorías">
      <ul>
        {orden.map((seccion) => (
          <li key={seccion.id}>
            <Link to={`${raiz}/${seccion.ruta}`} state={DESDE_ADENTRO} className="m-categoria">
              <DibujoCategoria nombre={seccion.nombre} icono={seccion.icono} />
              <span>{seccion.nombre}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
