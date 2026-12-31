import { Vaso } from '../comun/Vaso'
import { enPesos } from '../../lib/precios'

// Tamaños de una bebida, uno al lado del otro: el vaso crece con cada uno, así se comparan sin leer
// las onzas.
export function SelectorTamano({ variantes, elegida, vaso, onElegir }) {
  return (
    <div className="e-tamanos">
      {variantes.map((variante, indice) => (
        <label key={variante.id} className="e-tamano">
          <input type="radio" name="variante" className="e-oculto" checked={elegida?.id === variante.id} onChange={() => onElegir(variante)} />
          <span className="e-tamano__vaso" style={{ '--escala': 1 - (variantes.length - 1 - indice) * 0.17 }}>
            <Vaso forma={vaso.forma} colores={vaso.colores} />
          </span>
          <strong>{variante.nombre}</strong>
          <span>{enPesos(variante.precio)}</span>
          {variante.descripcion && <small>{variante.descripcion}</small>}
        </label>
      ))}
    </div>
  )
}
