import { Foto } from './Foto'
import { Vaso } from './Vaso'

// Cómo se ve un producto: su foto, si el dueño la subió; si no, su vaso dibujado. `vaso` permite
// pasar uno ya pintado con los sabores elegidos. Lo que no tiene ninguno no muestra nada.
export function Retrato({ producto, vaso = producto.vaso, prioridad = false, className = '' }) {
  if (producto.imagen_url) return <Foto src={producto.imagen_url} nombre={producto.nombre} prioridad={prioridad} className={className} />
  if (!vaso) return null
  return <Vaso forma={vaso.forma} colores={vaso.colores} adiciones={vaso.adiciones} className={className} />
}

export const tieneRetrato = ({ imagen_url: foto, vaso }) => Boolean(foto || vaso)
