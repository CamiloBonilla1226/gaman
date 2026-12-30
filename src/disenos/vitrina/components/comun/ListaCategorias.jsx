import { Link } from 'react-router-dom'
import { Foto } from './Foto'
import { Icono } from './Icono'
import { IconoCategoria } from '../inicio/IconoCategoria'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { cuantos } from '../../lib/secciones'

const cantidadDe = ({ cantidad, adiciones }) => (adiciones ? cuantos(cantidad, 'adición', 'adiciones') : cuantos(cantidad))

// Entradas a las categorías; cada una abre su página. Las `principales` (las que el dueño ancló
// al inicio, 2 o 4) van en grande con su ícono y las demás en una lista debajo.
export function ListaCategorias({ secciones, principales = [], raiz }) {
  const enGrande = secciones.filter(({ id }) => principales.some((categoria) => categoria.id === id))
  const demas = secciones.filter((seccion) => !enGrande.includes(seccion))

  return (
    <nav aria-label="Categorías">
      {enGrande.length > 0 && (
        <ul className="v-categorias">
          {enGrande.map((seccion) => (
            <li key={seccion.id}>
              <Link to={`${raiz}/${seccion.ruta}`} state={DESDE_ADENTRO} className="v-categoria">
                <Foto src={seccion.foto} nombre={seccion.nombre} />
                <span className="v-categoria__icono">
                  <IconoCategoria clave={seccion.icono} tamano={22} />
                </span>
                <span className="v-categoria__textos">
                  <strong>{seccion.nombre}</strong>
                  <small>{cantidadDe(seccion)}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {demas.length > 0 && (
        <ul className="v-categorias-lista">
          {demas.map((seccion) => (
            <li key={seccion.id}>
              <Link to={`${raiz}/${seccion.ruta}`} state={DESDE_ADENTRO} className="v-categoria-fila">
                <Foto src={seccion.foto} nombre={seccion.nombre} />
                <span className="v-categoria__textos">
                  <strong>{seccion.nombre}</strong>
                  <small>{cantidadDe(seccion)}</small>
                </span>
                <Icono nombre="adelante" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
