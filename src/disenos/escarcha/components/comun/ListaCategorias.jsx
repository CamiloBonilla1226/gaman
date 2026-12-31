import { Link } from 'react-router-dom'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { HIELO, tono } from '../../lib/color'
import { cuantos } from '../../lib/secciones'

// Las que no son bebidas (papas, adiciones) alternan dos tonos de hielo, para que no se junten.
const NEUTROS = [HIELO, '#c3d8e2']

const cantidadDe = ({ cantidad, adiciones }) => (adiciones ? cuantos(cantidad, 'adición', 'adiciones') : cuantos(cantidad))

// Entradas a las categorías, apiladas como las capas de un granizado: cada una con el color de su
// sabor. Las `principales` (las que el dueño ancló al inicio) son más altas. `forma`: "capas" (menú
// digital) o "completa" (carta del local, que llena la pantalla).
export function ListaCategorias({ secciones, principales = [], raiz, forma = 'capas' }) {
  const esPrincipal = ({ id }) => principales.some((categoria) => categoria.id === id)
  const orden = [...secciones].sort((a, b) => esPrincipal(b) - esPrincipal(a))
  return (
    <nav className={`e-capas e-capas--${forma}`} aria-label="Categorías">
      <ul>
        {orden.map((seccion, indice) => (
          <li key={seccion.id} className={esPrincipal(seccion) ? 'e-capa e-capa--principal' : 'e-capa'} style={tono(seccion.color ?? NEUTROS[indice % 2])}>
            <Link to={`${raiz}/${seccion.ruta}`} state={DESDE_ADENTRO}>
              <strong>{seccion.nombre}</strong>
              <span>{cantidadDe(seccion)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
