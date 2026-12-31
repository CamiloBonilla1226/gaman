import { Foto } from './Foto'
import { Plantilla } from './Plantilla'

// Cómo se ve un producto: su foto, si el dueño la subió; si no, su plantilla. Lo que no tiene
// ninguna de las dos no muestra nada.
export function Retrato({ producto, prioridad = false }) {
  if (producto.imagen_url) return <Foto src={producto.imagen_url} nombre={producto.nombre} prioridad={prioridad} />
  return producto.plantilla ? <Plantilla figura={producto.plantilla} /> : null
}

// En una lista donde todo lleva la misma plantilla, repetirla no dice nada: se muestran solo si hay
// fotos o plantillas distintas.
export const valeMostrarlos = (productos) =>
  productos.length === 1 || productos.some(({ imagen_url: foto }) => foto) || new Set(productos.map(({ plantilla }) => plantilla)).size > 1

export const tieneRetrato = ({ imagen_url: foto, plantilla }) => Boolean(foto || plantilla)
