import { enPesos } from './precios'

const BILLETES = [10000, 20000, 50000, 100000]

// Con cuánto puede pagar alguien un total: lo que daría con billetes de cada valor. $43.000 →
// $50.000, $60.000, $100.000.
export const pagosPosibles = (total) =>
  [...new Set(BILLETES.map((billete) => Math.ceil(total / billete) * billete))]
    .filter((monto) => monto > total)
    .sort((a, b) => a - b)
    .slice(0, 3)

// Línea para WhatsApp, para que el domiciliario salga con la devuelta lista.
export const lineaEfectivo = (monto, total) =>
  monto > total ? `Paga con ${enPesos(monto)} (llevar ${enPesos(monto - total)} de devuelta)` : 'Paga con el valor exacto'
