import { almendro } from './almendro'
import { armarDatos } from './armar'

// Negocio de ejemplo de cada muestra, por la ruta del diseño.
const NEGOCIOS = { 'diseno-vitrina': almendro }

export function crearDatos(slug) {
  const negocio = NEGOCIOS[slug]
  if (!negocio) throw new Error(`Falta el negocio de ejemplo de "${slug}" en src/disenos/_demo/datos/index.js.`)
  return armarDatos(negocio)
}
