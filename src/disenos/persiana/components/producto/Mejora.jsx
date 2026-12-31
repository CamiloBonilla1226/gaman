import { enPesos } from '../../lib/precios'

// Propone la opción que sigue en precio diciendo solo lo que cuesta de más: "por $7.000 más,
// llévala en combo". Aparece después de elegir, para no estorbar la primera decisión.
export function Mejora({ mejora, onAceptar }) {
  if (!mejora) return null
  const { variante, diferencia } = mejora
  return (
    <button type="button" className="p-mejora" onClick={onAceptar}>
      <span className="p-mejora__textos">
        <strong>
          Por {enPesos(diferencia)} más: {variante.nombre}
        </strong>
        {variante.descripcion && <small>{variante.descripcion}</small>}
      </span>
      <span className="p-mejora__accion">Cambiar</span>
    </button>
  )
}
