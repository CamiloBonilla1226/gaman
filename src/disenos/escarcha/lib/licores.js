import { empiezaPalabra } from './texto'

// Licores que se reconocen en el nombre o la descripción de los productos. El dueño no configura
// nada: si escribe "ron" en un producto, ese producto sale al elegir Ron. Para sumar otro, agrega
// una línea.
const LICORES = ['Ron', 'Vodka', 'Tequila', 'Aguardiente', 'Whisky', 'Ginebra', 'Mezcal', 'Vino', 'Champaña', 'Brandy']

// Los que tiene hoy el menú, con cuántos productos: [{ nombre, cantidad }].
export const licoresDe = (productos) =>
  LICORES.map((nombre) => ({ nombre, cantidad: productos.filter((producto) => empiezaPalabra(producto, nombre)).length })).filter(({ cantidad }) => cantidad > 0)
