import { Link } from 'react-router-dom'
import { Foto } from './Foto'
import { Icono } from './Icono'
import { IconoCategoria } from '../inicio/IconoCategoria'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { cuantos } from '../../lib/secciones'

const cantidadDe = ({ cantidad, adiciones }) => (adiciones ? cuantos(cantidad, 'adición', 'adiciones') : cuantos(cantidad))

// Entradas a las categorías; cada una abre su página. `forma`: "mosaico" (menú digital, con el
// nombre sobre la foto) o "tablero" (carta del local, un renglón por categoría). En el mosaico,
// las `principales` (las que el dueño ancló al inicio) van en grande y con su ícono.
export function ListaCategorias({ secciones, principales = [], raiz, forma = 'mosaico' }) {
  const esPrincipal = ({ id }) => principales.some((categoria) => categoria.id === id)
  const orden = [...secciones.filter(esPrincipal), ...secciones.filter((seccion) => !esPrincipal(seccion))]
  const mosaico = forma === 'mosaico'

  return (
    <nav aria-label="Categorías">
      <ul className={`b-categorias b-categorias--${forma}`}>
        {(mosaico ? orden : secciones).map((seccion) => (
          <li key={seccion.id} className={mosaico && esPrincipal(seccion) ? 'b-categorias__principal' : undefined}>
            <Link to={`${raiz}/${seccion.ruta}`} state={DESDE_ADENTRO} className="b-categoria">
              <Foto src={seccion.foto} nombre={mosaico ? '' : seccion.nombre} />
              {mosaico && esPrincipal(seccion) && (
                <span className="b-categoria__icono">
                  <IconoCategoria clave={seccion.icono} tamano={24} />
                </span>
              )}
              <span className="b-categoria__textos">
                <strong>{seccion.nombre}</strong>
                <small>{cantidadDe(seccion)}</small>
              </span>
              {!mosaico && <Icono nombre="adelante" tamano={24} />}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
