import { enPesos } from '../../lib/precios'

// Los tamaños uno al lado del otro. La franja de abajo crece con cada uno.
export function SelectorTamano({ variantes, elegida, onElegir }) {
  return (
    <div className="p-tamanos">
      {variantes.map((variante, indice) => (
        <label key={variante.id} className="p-tamano" style={{ '--nivel': (indice + 1) / variantes.length }}>
          <input type="radio" name="variante" className="p-oculto" checked={elegida?.id === variante.id} onChange={() => onElegir(variante)} />
          <strong>{variante.nombre}</strong>
          <span>{enPesos(variante.precio)}</span>
          {variante.descripcion && <small>{variante.descripcion}</small>}
        </label>
      ))}
    </div>
  )
}
