import { Link } from 'react-router-dom'
import { Icono } from './Icono'
import { Pintado } from './Pintado'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { cuantos } from '../../lib/secciones'

const cantidadDe = ({ cantidad, adiciones }) => (adiciones ? cuantos(cantidad, 'adición', 'adiciones') : cuantos(cantidad))

// Cada categoría es una cortina con su nombre pintado de lado a lado. Al tocarla se levanta y deja
// ver la luz de adentro. Las `principales` (las que el dueño ancló al inicio) van primero. Con
// `completa` llenan la pantalla (carta del local).
export function ListaCategorias({ secciones, principales = [], raiz, completa = false }) {
  const esPrincipal = ({ id }) => principales.some((categoria) => categoria.id === id)
  const orden = [...secciones].sort((a, b) => esPrincipal(b) - esPrincipal(a))
  return (
    <nav className={`p-cortinas${completa ? ' p-cortinas--completa' : ''}`} aria-label="Categorías">
      <ul>
        {orden.map((seccion) => (
          <li key={seccion.id}>
            <Link to={`${raiz}/${seccion.ruta}`} state={DESDE_ADENTRO} className="p-cortina">
              <span className="p-cortina__lamas">
                <strong>
                  <Pintado>{seccion.nombre}</Pintado>
                </strong>
                <span className="p-cortina__pie">
                  {cantidadDe(seccion)} <Icono nombre="adelante" tamano={18} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
