import { normalizarTexto } from './texto'

// El color de cada sabor sale de su nombre: el dueño escribe "Maracuyá" en el panel y el menú ya
// sabe de qué color es. Para enseñarle uno nuevo, agrega una línea aquí. Los nombres compuestos van
// antes que los simples ("mora azul" antes que "mora").
const COLORES = [
  [/mora azul|arandano|blue ?berr|blue|curazao|curacao/, '#4a78dc'],
  [/frutos rojos|frutos del bosque|berries/, '#c02a55'],
  [/manzana verde/, '#9ccc45'],
  [/mango/, '#fba524'],
  [/maracuya|parchita/, '#f4bd1c'],
  [/mandarina|naranja|salpicon/, '#fa7f2c'],
  [/durazno|melocoton/, '#fca878'],
  [/pina|ananas/, '#f8d74e'],
  [/banano|platano/, '#f6dd80'],
  [/lulo|feijoa/, '#c3cf3f'],
  [/limon|lima|mojito|margarita/, '#cfe46a'],
  [/kiwi/, '#8fbe42'],
  [/hierbabuena|menta|pistacho/, '#86d6ae'],
  [/sandia|patilla/, '#f4566a'],
  [/fresa|frutilla/, '#ee4a62'],
  [/cereza|granadina/, '#c21f3c'],
  [/tomate de arbol|corozo|jamaica|flor/, '#b3243f'],
  [/mora|zarzamora/, '#8a2f66'],
  [/uva|vino|tinto|sangria/, '#6d3a86'],
  [/chicle|algodon|unicornio/, '#f79ac2'],
  [/guayaba|lichi|rosa/, '#f58c97'],
  [/tamarindo/, '#96552a'],
  [/chocolate|brownie/, '#6b4030'],
  [/cafe|capuchino|mocca|moka/, '#7a4e35'],
  [/galleta|oreo/, '#857a76'],
  [/arequipe|caramelo|panela|whisky|ron\b/, '#c98a45'],
  [/cola/, '#5a2f22'],
  [/cerveza|michelad/, '#e8b13c'],
  [/vainilla|milo|leche/, '#f3e2b8'],
  [/coco|guanabana|yogur/, '#f6f2e6'],
]

// Para nombres que no están en la lista ("Tropical", "El de la casa"): siempre el mismo color para
// el mismo nombre.
const RESERVA = ['#5fb7e5', '#f77f8b', '#f9b63f', '#7ecfb0', '#a58be0', '#f58d54']

export const HIELO = '#dcebf2'

export const claveColor = (nombre) => normalizarTexto(nombre ?? '')

// Colores nombrados en un texto, en el orden en que aparecen: "Mora y maracuyá" → dos.
export function coloresEn(texto) {
  let resto = claveColor(texto)
  const hallados = []
  for (const [patron, color] of COLORES) {
    const global = new RegExp(`\\b(?:${patron.source})`, 'g')
    resto = resto.replace(global, (palabra, posicion) => {
      if (!hallados.some((otro) => otro.color === color)) hallados.push({ color, posicion })
      // Se tapa lo ya leído sin mover las posiciones de lo demás.
      return ' '.repeat(palabra.length)
    })
  }
  return hallados.sort((a, b) => a.posicion - b.posicion).map(({ color }) => color)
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

const NOCHE = '#0f1e27'

// Variables CSS que pintan una parte de la página con un color: el color pleno (`tono`), la letra
// que se lee encima (`sobre-tono`) y su versión aguada, para fondos (`aguado`).
export function tono(color) {
  const oscuro = mezclar(color, NOCHE, 0.16)
  return {
    '--e-tono': color,
    '--e-tono-tinta': oscuro,
    '--e-sobre-tono': luminancia(color) > 0.23 ? oscuro : '#ffffff',
    '--e-aguado': mezclar(color, '#ffffff', 0.26),
  }
}
