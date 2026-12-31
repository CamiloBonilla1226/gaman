import { normalizarTexto } from './texto'

export const NOTA_MAX = 80

// Indicación del cliente para un producto ("sin cebolla"). Viaja como una adición sin costo: así
// llega a la cocina en el mensaje de WhatsApp y en el panel, que ya saben mostrar adiciones, sin
// agregar columnas a la base. El id depende del texto para que dos notas distintas no se junten
// en la misma línea del pedido.
export function crearNota(texto) {
  const limpio = texto.trim().slice(0, NOTA_MAX)
  return limpio ? { id: `nota:${normalizarTexto(limpio)}`, nombre: `Nota: ${limpio}`, precio_extra: 0, nota: limpio } : null
}

// Lo elegido en una línea del pedido, con la nota aparte de las adiciones.
export function separarNota(opciones = []) {
  return {
    adiciones: opciones.filter(({ nota }) => !nota),
    nota: opciones.find(({ nota }) => nota)?.nota ?? '',
  }
}
