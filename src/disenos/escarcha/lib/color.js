import { normalizarTexto } from './texto'

// El color de cada bebida sale de su nombre: el dueño escribe "Maracuyá" en el panel y el menú ya
// sabe de qué color es. Son tonos profundos, como se ven a contraluz en una barra: ninguno es
// brillante. Para enseñarle uno nuevo, agrega una línea aquí. Los nombres compuestos van antes que
// los simples ("mora azul" antes que "mora").
const FRUTAS = [
  [/mora azul|arandano|blue ?berr|blue|curazao|curacao/, '#33548f'],
  [/frutos rojos|frutos del bosque|berries/, '#8a2340'],
  [/manzana verde/, '#6d8440'],
  [/mango/, '#b87026'],
  [/maracuya|parchita/, '#b08a2a'],
  [/mandarina|naranja|salpicon/, '#b0592a'],
  [/durazno|melocoton/, '#c98a5e'],
  [/pina|ananas/, '#b39c4c'],
  [/banano|platano/, '#c4ad66'],
  [/lulo|feijoa/, '#7f8638'],
  [/pepino/, '#7f9a63'],
  [/limon|lima|mojito|margarita|limonada/, '#868d52'],
  [/kiwi/, '#73923a'],
  [/hierbabuena|menta|pistacho/, '#5f9478'],
  [/sandia|patilla/, '#b5404a'],
  [/fresa|frutilla/, '#ad3140'],
  [/cereza|granadina|negroni|campari/, '#96202f'],
  [/tomate de arbol|corozo|jamaica|flor/, '#8c2233'],
  [/mora|zarzamora/, '#5c1f42'],
  [/uva|sangria|vino|tinto/, '#5a2442'],
  [/guayaba|lichi|rosa|chicle/, '#b8666f'],
  [/tamarindo/, '#83491f'],
  [/chocolate|brownie/, '#5e3a29'],
  [/cafe|capuchino|mocca|moka/, '#68432c'],
  [/arequipe|caramelo|panela/, '#a87038'],
  [/cola/, '#54291c'],
  [/vainilla|leche/, '#c7b68f'],
  [/coco|guanabana|yogur/, '#c9c3b2'],
  [/cerveza negra|stout|porter/, '#3f2417'],
  [/cerveza roja|\bale\b/, '#96451d'],
  [/cervezas?|michelad|chelad|barril/, '#bd8126'],
]

// El licor solo da el color cuando no hay fruta: en "Mora y vodka" manda la mora.
const LICORES = [
  [/whisk|bourbon|old fashioned|brandy/, '#a8622a'],
  [/ron\b/, '#94552a'],
  [/tequila|mezcal/, '#b89a5a'],
  [/aguardiente|guaro|vodka|ginebra|gin\b|agua\b/, '#8fa6a3'],
]

// Para nombres que no están en la lista ("Tropical", "El de la casa"): siempre el mismo color para
// el mismo nombre.
const RESERVA = ['#4f7f86', '#a34c55', '#b98330', '#5a8a70', '#6d5a8c', '#b0633a']

// Hielo sin pintar.
export const HIELO = '#64807c'

export const claveColor = (nombre) => normalizarTexto(nombre ?? '')

function buscarColores(texto, lista) {
  let resto = claveColor(texto)
  const hallados = []
  for (const [patron, color] of lista) {
    const global = new RegExp(`\\b(?:${patron.source})`, 'g')
    resto = resto.replace(global, (palabra, posicion) => {
      if (!hallados.some((otro) => otro.color === color)) hallados.push({ color, posicion })
      // Se tapa lo ya leído sin mover las posiciones de lo demás.
      return ' '.repeat(palabra.length)
    })
  }
  return hallados.sort((a, b) => a.posicion - b.posicion).map(({ color }) => color)
}

// Colores nombrados en un texto, en el orden en que aparecen: "Mora y maracuyá" → dos.
export function coloresEn(texto) {
  const frutas = buscarColores(texto, FRUTAS)
  return frutas.length > 0 ? frutas : buscarColores(texto, LICORES)
}

export function colorDe(nombre) {
  const [primero] = coloresEn(nombre)
  if (primero) return primero
  const suma = [...claveColor(nombre)].reduce((total, letra) => total + letra.charCodeAt(0), 0)
  return RESERVA[suma % RESERVA.length]
}

const canales = (hex) => [1, 3, 5].map((inicio) => parseInt(hex.slice(inicio, inicio + 2), 16))
const mezclar = (a, b, parte) =>
  `#${canales(a).map((canal, i) => Math.round(canal * parte + canales(b)[i] * (1 - parte)).toString(16).padStart(2, '0')).join('')}`

function luminancia(hex) {
  const [r, g, b] = canales(hex).map((canal) => {
    const valor = canal / 255
    return valor <= 0.04045 ? valor / 12.92 : ((valor + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const NOCHE = '#0c1513'
const LUZ = '#ece8dc'

// Variables CSS que le dan a una parte de la página el color de una bebida: el color pleno
// (`tono`), la letra que se lee encima (`sobre-tono`) y su brillo claro para detalles (`tono-luz`).
export function tono(color) {
  return {
    '--e-tono': color,
    '--e-sobre-tono': luminancia(color) > 0.18 ? NOCHE : '#ffffff',
    '--e-tono-luz': mezclar(color, LUZ, 0.45),
  }
}
