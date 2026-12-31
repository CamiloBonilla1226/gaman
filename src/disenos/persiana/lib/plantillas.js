import { pideSabores } from './sabores'
import { normalizarTexto } from './texto'
import { variantesDisponibles } from './variantes'

// Qué plantilla lleva cada producto que no tiene foto (los dibujos están en
// components/comun/Plantilla.jsx). Primero se mira su nombre ("Balde de 6
// cervezas") y después el nombre o el ícono de su categoría, que el dueño ya configura en el panel.
const POR_NOMBRE = [
  ['balde', /balde|cubeta|cubetazo/],
  ['botella', /botella|agua\b|soda/],
  ['pinta', /michelad|chelad|pinta|barril|jarra de cerveza/],
  ['shot', /\bshots?\b/],
  ['copa', /margarita|daiquiri|martini|cosmopolitan/],
  ['alto', /mojito|\bgin\b|tonic|cuba libre|limonada|paloma/],
  ['rocas', /old fashioned|negroni|en las rocas/],
  ['vaso', /granizado|jarra/],
]

// `null`: comida, que no lleva plantilla.
const POR_CATEGORIA = [
  [null, ['snack', 'plato', 'hamburguesa', 'pizza', 'postre'], /picar|comida|snack|mecato|papas|postre/],
  ['botella', ['jarra', 'botella'], /cerveza/],
  ['shot', ['shot'], /shot|trago/],
  ['copa', ['coctel', 'copa'], /coctel|licor|vino/],
  ['alto', ['vaso-pitillo'], /cremos|malteada|smoothie|frappe|sin (alcohol|licor)|jugo|bebida/],
  ['vaso', ['vaso', 'fruta', 'hielo', 'helado'], /granizad|slush|raspad|clasic/],
]

function formaDeCategoria({ nombre, emoji_inicio: icono }) {
  const texto = normalizarTexto(nombre)
  // El nombre manda sobre el ícono, que se elige entre pocos.
  const regla = POR_CATEGORIA.find(([, , patron]) => patron.test(texto)) ?? POR_CATEGORIA.find(([, iconos]) => iconos.includes(icono))
  return regla?.[0]
}

function formaDe({ nombre }, categorias, conSabores) {
  const formas = categorias.map(formaDeCategoria)
  // Unas alitas a la cerveza siguen siendo comida.
  if (formas.includes(null) && !formas.some(Boolean)) return null
  const texto = normalizarTexto(nombre)
  return POR_NOMBRE.find(([, patron]) => patron.test(texto))?.[0] ?? formas.find(Boolean) ?? (conSabores ? 'vaso' : null)
}

export const categoriasDe = (producto, categorias) =>
  (producto.categorias ?? []).map(({ id }) => categorias.find((categoria) => categoria.id === id)).filter(Boolean)

export const eligeSabores = (producto) => pideSabores(producto) || variantesDisponibles(producto).some((variante) => variante.cantidad_sabores > 0)

export function plantillaDe(producto, categorias) {
  return formaDe(producto, categoriasDe(producto, categorias), eligeSabores(producto))
}
