import { almendro } from './almendro'
import { armarDatos } from './armar'
import { bis } from './bis'
import { chispa } from './chispa'
import { penumbra } from './penumbra'
import { rebote } from './rebote'

// Negocio de ejemplo de cada muestra, por la ruta del diseño.
const NEGOCIOS = { 'diseno-vitrina': almendro, 'diseno-brasa': chispa, 'diseno-escarcha': penumbra, 'diseno-persiana': rebote, 'diseno-mostaza': bis }

export function crearDatos(slug) {
  const negocio = NEGOCIOS[slug]
  if (!negocio) throw new Error(`Falta el negocio de ejemplo de "${slug}" en src/disenos/_demo/datos/index.js.`)
  return armarDatos(negocio)
}
