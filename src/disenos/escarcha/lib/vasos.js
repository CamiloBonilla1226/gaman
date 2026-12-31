import { colorDe, coloresEn, HIELO } from './color'
import { pideSabores } from './sabores'
import { normalizarTexto } from './texto'
import { variantesDisponibles } from './variantes'

// En qué se sirve cada producto que no tiene foto. Primero se mira su nombre ("Balde de 6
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

// `null`: comida, que no lleva dibujo.
const POR_CATEGORIA = [
  [null, ['snack', 'plato', 'hamburguesa', 'pizza', 'postre'], /picar|comida|snack|mecato|papas|postre/],
  ['botella', ['jarra', 'botella'], /cerveza/],
  ['shot', ['shot'], /shot|trago/],
  ['copa', ['coctel', 'copa'], /coctel|licor|vino/],
  ['alto', ['vaso-pitillo'], /cremos|malteada|smoothie|frappe|sin alcohol|jugo|bebida/],
  ['vaso', ['vaso', 'fruta', 'hielo', 'helado'], /granizad|slush|raspad|clasic/],
]

function formaDeCategoria({ nombre, emoji_inicio: icono }) {
  const texto = normalizarTexto(nombre)
  // El nombre manda sobre el ícono, que se elige entre pocos.
  const regla = POR_CATEGORIA.find(([, , patron]) => patron.test(texto)) ?? POR_CATEGORIA.find(([, iconos]) => iconos.includes(icono))
  return regla?.[0]
}

function formaDe({ nombre }, categorias, eligeSabores) {
  const formas = categorias.map(formaDeCategoria)
  // Unas alitas a la cerveza siguen siendo comida.
  if (formas.includes(null) && !formas.some(Boolean)) return null
  const texto = normalizarTexto(nombre)
  return POR_NOMBRE.find(([, patron]) => patron.test(texto))?.[0] ?? formas.find(Boolean) ?? (eligeSabores ? 'vaso' : null)
}

// Con foto manda la foto: el dibujo es para lo que no la tiene.
function vasoDe(producto, categorias) {
  const suyas = (producto.categorias ?? []).map(({ id }) => categorias.find((categoria) => categoria.id === id)).filter(Boolean)
  const eligeSabores = pideSabores(producto) || variantesDisponibles(producto).some((variante) => variante.cantidad_sabores > 0)
  const forma = formaDe(producto, suyas, eligeSabores)
  if (!forma) return null

  const propios = coloresEn(producto.nombre)
  // "Arma el tuyo" es hielo sin pintar hasta que el cliente elige.
  if (propios.length === 0 && eligeSabores) return { forma, colores: [null], porElegir: true }
  const colores = propios.length > 0 ? propios : coloresEn(producto.descripcion ?? '')
  return { forma, colores: (colores.length > 0 ? colores : [colorDe(producto.nombre)]).slice(0, 3) }
}

export const conVasos = (productos, categorias) => productos.map((producto) => ({ ...producto, vaso: vasoDe(producto, categorias) }))

// El vaso con los sabores que eligió el cliente; los que faltan se quedan en hielo.
export function vasoConSabores(vaso, elegidos, pedidos = elegidos.length) {
  if (!vaso || pedidos === 0) return vaso
  return { ...vaso, colores: Array.from({ length: pedidos }, (_, indice) => (elegidos[indice] ? colorDe(elegidos[indice].nombre) : null)) }
}

// El color que da un producto a la luz que lo rodea.
export const colorPrincipal = (vaso) => (vaso ? (vaso.colores.findLast(Boolean) ?? HIELO) : null)
