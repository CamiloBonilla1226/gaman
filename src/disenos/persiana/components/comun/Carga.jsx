import { NIVELES } from '../../lib/nivel'

// Dos barras que se llenan según lo cargada que va la bebida. Vacías: sin licor.
export function Marcas({ nivel }) {
  return (
    <span className="p-marcas" aria-hidden="true">
      {[1, 2].map((marca) => (
        <span key={marca} className={marca <= nivel ? 'p-marcas__llena' : undefined} />
      ))}
    </span>
  )
}

export function Carga({ nivel }) {
  if (nivel == null) return null
  return (
    <span className="p-carga">
      <Marcas nivel={nivel} /> {NIVELES[nivel].nombre}
    </span>
  )
}
