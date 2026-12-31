import { Link } from 'react-router-dom'
import { Marcas } from '../comun/Carga'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { nivelesDe } from '../../lib/nivel'

// Para quien no sabe qué pedir pero sí qué tan cargado lo quiere. Cada nivel abre su página. Con uno
// solo no hay nada que elegir y no se muestra.
export function ElegirNivel({ productos }) {
  const niveles = nivelesDe(productos)
  if (niveles.length < 2) return null
  return (
    <section className="p-ancho" aria-labelledby="titulo-niveles">
      <h2 id="titulo-niveles">¿Qué tan cargado?</h2>
      <ul className="p-niveles">
        {niveles.map(({ nivel, ruta, nombre }) => (
          <li key={ruta}>
            <Link to={`/nivel/${ruta}`} state={DESDE_ADENTRO}>
              <Marcas nivel={nivel} />
              <strong>{nombre}</strong>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
