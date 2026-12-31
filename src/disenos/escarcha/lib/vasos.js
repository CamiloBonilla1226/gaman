import { colorDe, coloresEn } from './color'
import { pideSabores } from './sabores'
import { normalizarTexto } from './texto'
import { variantesDisponibles } from './variantes'

// Qué recipiente dibuja cada producto que no tiene foto. Sale del nombre o del ícono de su
// categoría, que el dueño ya configura en el panel. Lo que no es bebida no lleva dibujo.
const FORMAS = [
  [null, ['combo', 'snack', 'plato', 'hamburguesa', 'pizza', 'postre'], /picar|comida|snack|mecato|papas|postre|combo/],
  ['copa', ['coctel', 'copa', 'shot'], /licor|coctel|margarita|adulto/],
  ['cono', ['hielo', 'helado'], /raspad|cholad|cono/],
  ['alto', ['vaso-pitillo'], /cremos|malteada|smoothie|frappe|batido|yogur/],
  ['vaso', ['vaso', 'fruta', 'jarra', 'cafe'], /granizad|slush|jugo|limonada|natural|bebida|clasic/],
]

function formaDe({ nombre, emoji_inicio: icono }) {
  const texto = normalizarTexto(nombre)
  // El nombre manda sobre el ícono, que se elige entre pocos.
  const regla = FORMAS.find(([, , patron]) => patron.test(texto)) ?? FORMAS.find(([, iconos]) => iconos.includes(icono))
  return regla?.[0]
}

// Con foto manda la foto: el dibujo es para lo que no la tiene.
function vasoDe(producto, categorias, sabores) {
  const suyas = (producto.categorias ?? []).map(({ id }) => categorias.find((categoria) => categoria.id === id)).filter(Boolean)
  const eligeSabores = pideSabores(producto) || variantesDisponibles(producto).some((variante) => variante.cantidad_sabores > 0)
  const formas = suyas.map(formaDe)
  const forma = formas.find(Boolean) ?? (eligeSabores && !formas.includes(null) ? 'vaso' : null)
  if (!forma) return null

  const propios = coloresEn(producto.nombre)
  // "Arma el tuyo" todavía no tiene color: se muestran tres de los sabores de hoy.
  if (propios.length === 0 && eligeSabores && sabores.length > 0) {
    return { forma, colores: sabores.slice(0, 3).map(({ nombre }) => colorDe(nombre)), porElegir: true }
  }
  const colores = propios.length > 0 ? propios : coloresEn(producto.descripcion ?? '')
  return { forma, colores: (colores.length > 0 ? colores : [colorDe(producto.nombre)]).slice(0, 3) }
}

export const conVasos = (productos, categorias, sabores) =>
  productos.map((producto) => ({ ...producto, vaso: vasoDe(producto, categorias, sabores) }))

// El vaso con los sabores que eligió el cliente; los que faltan se quedan en hielo.
export function vasoConSabores(vaso, elegidos, pedidos = elegidos.length) {
  if (!vaso || pedidos === 0) return vaso
  return { ...vaso, colores: Array.from({ length: pedidos }, (_, indice) => (elegidos[indice] ? colorDe(elegidos[indice].nombre) : null)) }
}

// El color con el que se pinta la página mientras se ve un producto.
export const colorPrincipal = (vaso) => vaso?.colores.findLast(Boolean) ?? null
