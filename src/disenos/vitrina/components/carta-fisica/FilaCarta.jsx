import { Foto } from '../comun/Foto'
import { Precio } from '../comun/Precio'
import { enPesos } from '../../lib/precios'
import { varianteCartaFisica } from '../../lib/preciosCartaFisica'
import { variantesDisponibles } from '../../lib/variantes'

// Producto en la carta del local. Con variantes se ve de una vez el precio de cada una, como en
// una carta impresa. Los precios son los del local. Toda la fila abre el detalle.
export function FilaCarta({ producto, destacada = false, onAbrir }) {
  const variantes = variantesDisponibles(producto).map(varianteCartaFisica)

  return (
    <li className={`v-carta-fila${destacada ? ' v-carta-fila--destacada' : ''}`}>
      {producto.imagen_url && <Foto src={producto.imagen_url} nombre={producto.nombre} />}
      <div className="v-carta-fila__textos">
        <h3>
          <button type="button" className="v-producto__abrir" onClick={() => onAbrir(producto)}>
            {producto.nombre}
          </button>
        </h3>
        {producto.descripcion && <p>{producto.descripcion}</p>}
        {variantes.length > 0 ? (
          <ul className="v-carta-precios">
            {variantes.map((variante) => (
              <li key={variante.id}>
                <span>{variante.nombre}</span>
                <span className="v-carta-precios__guia" aria-hidden="true" />
                <span>{enPesos(variante.precio)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <Precio producto={producto} enLocal />
        )}
      </div>
    </li>
  )
}
