import { Foto } from '../comun/Foto'
import { Precio } from '../comun/Precio'
import { Etiqueta } from '../menu/TarjetaProducto'
import { enPesos } from '../../lib/precios'
import { varianteCartaFisica } from '../../lib/preciosCartaFisica'
import { variantesDisponibles } from '../../lib/variantes'

// Producto en la carta del local, con los precios del local. Con variantes se ve de una vez el
// precio de cada una, para comparar sin tocar nada. Toda la fila abre el detalle.
export function FilaCarta({ producto, destacada = false, onAbrir }) {
  const variantes = variantesDisponibles(producto).map(varianteCartaFisica)

  return (
    <li className={`m-carta-fila${destacada ? ' m-carta-fila--destacada' : ''}`} data-producto={producto.id}>
      {producto.imagen_url && <Foto src={producto.imagen_url} nombre={producto.nombre} prioridad={destacada} />}
      <div className="m-carta-fila__textos">
        <Etiqueta producto={producto} enLocal />
        <h3>
          <button type="button" className="m-producto__abrir" onClick={() => onAbrir(producto)}>
            {producto.nombre}
          </button>
        </h3>
        {producto.descripcion && <p>{producto.descripcion}</p>}
        {variantes.length > 0 ? (
          <ul className="m-carta-precios">
            {variantes.map((variante) => (
              <li key={variante.id}>
                <span>{variante.nombre}</span>
                <strong>{enPesos(variante.precio)}</strong>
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
