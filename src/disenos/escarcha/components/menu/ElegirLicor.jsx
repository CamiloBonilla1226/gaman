import { Link } from 'react-router-dom'
import { DESDE_ADENTRO } from '../../hooks/useVolver'
import { licoresDe } from '../../lib/licores'

// Para quien ya sabe qué toma: cada licor del menú lleva a todo lo que lo tiene, sea granizado,
// coctel o shot. Con uno solo no hay nada que elegir y no se muestra.
export function ElegirLicor({ productos }) {
  const licores = licoresDe(productos)
  if (licores.length < 2) return null
  return (
    <section className="e-ancho" aria-labelledby="titulo-licores">
      <h2 id="titulo-licores">¿Qué tomas hoy?</h2>
      <ul className="e-licores">
        {licores.map(({ nombre, cantidad }) => (
          <li key={nombre}>
            <Link to={`/buscar?q=${encodeURIComponent(nombre.toLowerCase())}`} state={DESDE_ADENTRO}>
              <strong>{nombre}</strong>
              <span aria-label={`${cantidad} ${cantidad === 1 ? 'producto' : 'productos'}`}>{cantidad}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
