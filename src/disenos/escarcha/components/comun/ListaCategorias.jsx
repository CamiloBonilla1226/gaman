import { Link } from 'react-router-dom'
import { Foto } from './Foto'
import { Icono } from './Icono'
import { IconoCategoria } from '../inicio/IconoCategoria'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { cuantos } from '../../lib/secciones'

const cantidadDe = ({ cantidad, adiciones }) => (adiciones ? cuantos(cantidad, 'adición', 'adiciones') : cuantos(cantidad))

function Lista({ secciones, raiz, forma }) {
  if (secciones.length === 0) return null
  const grande = forma === 'grandes'
  return (
    <ul className={`e-categorias e-categorias--${forma}`}>
      {secciones.map((seccion) => (
        <li key={seccion.id}>
          <Link to={`${raiz}/${seccion.ruta}`} state={DESDE_ADENTRO} className="e-categoria">
            <Foto src={seccion.foto} nombre={seccion.nombre} />
            <span className="e-categoria__textos">
              <strong>
                {grande && <IconoCategoria clave={seccion.icono} tamano={20} />}
                {seccion.nombre}
              </strong>
              <small>{cantidadDe(seccion)}</small>
            </span>
            {!grande && <Icono nombre="adelante" />}
          </Link>
        </li>
      ))}
    </ul>
  )
}

// Entradas a las categorías; cada una abre su página. `forma`: "lista" (menú digital) o "tablero"
// (carta del local, renglones grandes). Las `principales` (las que el dueño ancló al inicio) van
// antes, con foto grande y su ícono.
export function ListaCategorias({ secciones, principales = [], raiz, forma = 'lista' }) {
  const esPrincipal = ({ id }) => principales.some((categoria) => categoria.id === id)
  return (
    <nav aria-label="Categorías">
      <Lista secciones={secciones.filter(esPrincipal)} raiz={raiz} forma="grandes" />
      <Lista secciones={secciones.filter((seccion) => !esPrincipal(seccion))} raiz={raiz} forma={forma} />
    </nav>
  )
}
