import { categoriasDe, plantillaDe } from './plantillas'
import { normalizarTexto } from './texto'

// Qué tan cargada va una bebida, según lo que el dueño ya escribió en el nombre, la descripción o la
// categoría. No hay nada que configurar.
//   0  Sin licor: solo si lo dice ("sin licor", "sin alcohol") o su categoría lo dice.
//   1  Suave: un licor o una cerveza.
//   2  Cargado: dos licores, un shot, o si dice "doble" o "cargado".
// Si no se puede saber, queda sin nivel: nunca se promete que algo no tiene licor.
export const NIVELES = [
  { nivel: 0, ruta: 'sin-licor', nombre: 'Sin licor' },
  { nivel: 1, ruta: 'suave', nombre: 'Suave' },
  { nivel: 2, ruta: 'cargado', nombre: 'Cargado' },
]

const LICORES = [/\bron\b/, /\bvodka\b/, /\btequila\b/, /\b(aguardiente|guaro)\b/, /\bwhisk/, /\b(ginebra|gin)\b/, /\bmezcal\b/, /\b(vino|champana)\b/, /\bbrandy\b/, /\b(triple sec|vermut|campari|baileys)\b/]
const SIN_LICOR = /sin (licor|alcohol)|gaseosa|\bjugo|malteada|\bagua\b/
const CERVEZA = /cerveza|michelad|chelad/
const FUERTE = /\bdoble|cargad|\bfuerte/

function nivelDe(producto, categorias) {
  const suyas = categoriasDe(producto, categorias).map(({ nombre }) => normalizarTexto(nombre)).join(' ')
  const propio = normalizarTexto(`${producto.nombre} ${producto.descripcion ?? ''}`)
  if (SIN_LICOR.test(propio) || SIN_LICOR.test(suyas)) return 0
  const licores = LICORES.filter((patron) => patron.test(propio)).length
  if (/\bshots?\b/.test(`${propio} ${suyas}`) || licores >= 2 || (licores === 1 && FUERTE.test(propio))) return 2
  if (licores === 1 || CERVEZA.test(`${propio} ${suyas}`) || /coctel|con licor/.test(suyas)) return 1
  return null
}

// Agrega a cada producto su `plantilla` (dibujo, si no tiene foto) y su `nivel`. La comida no lleva
// ninguno: unas alitas a la cerveza no son un trago.
export const prepararProductos = (productos, categorias) =>
  productos.map((producto) => {
    const plantilla = plantillaDe(producto, categorias)
    return { ...producto, plantilla, nivel: plantilla ? nivelDe(producto, categorias) : null }
  })

// Los niveles que hoy tienen algo, con cuántos productos.
export const nivelesDe = (productos) =>
  NIVELES.map((nivel) => ({ ...nivel, cantidad: productos.filter((producto) => producto.nivel === nivel.nivel).length })).filter(({ cantidad }) => cantidad > 0)
