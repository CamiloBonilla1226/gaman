// Bis, un local de comidas rápidas de barrio: hamburguesas en tres tamaños, perros, tacos, combos,
// salsas para elegir, productos con descuento y bebidas sin foto.
const CATEGORIAS = [
  ['hamburguesas', 'Hamburguesas', 'hamburguesa'],
  ['combos', 'Combos', 'combo'],
  ['perros', 'Perros', null],
  ['tacos', 'Tacos', null],
  ['pollo', 'Pollo', null],
  ['papas', 'Papas', null],
  ['bebidas', 'Bebidas', null],
  ['postres', 'Postres', null],
]

// variantes: [nombre, precio, descripción, extras]
const PRODUCTOS = [
  { id: 'bis', nombre: 'La Bis', descripcion: 'Carne a la plancha, queso fundido, lechuga, tomate y mostaza de la casa.', foto: 'queso', categorias: ['hamburguesas'], destacado: true, etiqueta: 'mas_vendido', variantes: [['Sencilla', 17900, 'Una carne', { cantidad_adiciones: 3 }], ['Doble', 23900, 'Dos carnes, doble queso', { cantidad_adiciones: 4 }], ['En combo', 31900, 'Doble, con papas y gaseosa', { cantidad_adiciones: 4 }]] },
  { id: 'clasica', nombre: 'De siempre', descripcion: 'Carne, queso, cebolla y pepinillos en pan con ajonjolí.', precio: 15900, foto: 'clasica', categorias: ['hamburguesas'], cantidad_adiciones: 4 },
  { id: 'desmechada', nombre: 'Desmechada', descripcion: 'Pollo desmechado, repollo y mayonesa de ajo.', precio: 18900, foto: 'crispy', categorias: ['hamburguesas'], etiqueta: 'nuevo', cantidad_adiciones: 4 },
  { id: 'smash', nombre: 'Doble smash', descripcion: 'Dos carnes delgadas y tostadas, cheddar y salsa rosada.', precio: 24900, precio_oferta: 20900, foto: 'burger', categorias: ['hamburguesas'], cantidad_adiciones: 4 },
  { id: 'combo-uno', nombre: 'Combo para uno', descripcion: 'Hamburguesa De siempre, papas y gaseosa.', precio: 24900, precio_oferta: 21900, foto: 'combo', categorias: ['combos'], cantidad_adiciones: 2 },
  { id: 'combo-dos', nombre: 'Combo para dos', descripcion: 'Dos hamburguesas, papas grandes y dos gaseosas.', precio: 45900, precio_carta_fisica: 43900, foto: 'combo-doble', categorias: ['combos'], cantidad_adiciones: 4 },
  { id: 'perro', nombre: 'Perro con todo', descripcion: 'Salchicha americana, tocineta, pico de gallo y tres salsas.', foto: 'perro', categorias: ['perros'], destacado: true, variantes: [['Normal', 12900, '20 cm'], ['Largo', 17900, '30 cm']] },
  { id: 'tacos', nombre: 'Tacos de la calle', descripcion: 'Tres tacos con carne, cebolla, cilantro y limón.', precio: 18900, foto: 'tacos', categorias: ['tacos'], destacado: true, cantidad_adiciones: 0 },
  { id: 'alitas', nombre: 'Alitas', descripcion: 'Bañadas en la salsa que elijas.', foto: 'alitas', categorias: ['pollo'], destacado: true, variantes: [['8 alitas', 21900, 'Una salsa', { cantidad_sabores: 1 }], ['16 alitas', 38900, 'Hasta dos salsas', { cantidad_sabores: 2 }]] },
  { id: 'deditos', nombre: 'Deditos de pollo', descripcion: 'Seis deditos apanados con salsa de ajo.', precio: 16900, foto: 'deditos', categorias: ['pollo'] },
  { id: 'papas-queso', nombre: 'Papas con queso', descripcion: 'Con parmesano y perejil.', precio: 11900, precio_oferta: 9900, foto: 'papas-queso', categorias: ['papas'] },
  { id: 'papas', nombre: 'Papas solas', descripcion: 'Porción para uno.', precio: 6900, foto: 'papas-francesa', categorias: ['papas'] },
  { id: 'aros', nombre: 'Aros de cebolla', descripcion: 'Ocho aros crocantes.', precio: 9900, foto: 'aros', categorias: ['papas'] },
  { id: 'gaseosa', nombre: 'Gaseosa', descripcion: '400 ml.', precio: 4500, categorias: ['bebidas'] },
  { id: 'te', nombre: 'Té frío', descripcion: 'De limón o durazno.', precio: 5500, categorias: ['bebidas'] },
  { id: 'agua', nombre: 'Agua', descripcion: '600 ml.', precio: 3500, categorias: ['bebidas'] },
  { id: 'malteada', nombre: 'Malteada de galleta', descripcion: 'Helado de vainilla y galleta de chocolate.', precio: 13900, foto: 'malteada', categorias: ['postres'] },
  { id: 'brownie', nombre: 'Brownie', descripcion: 'Tibio, con salsa de chocolate.', precio: 8900, foto: 'brownie', categorias: ['postres'] },
]

const ADICIONES = [['Tocineta', 4500], ['Queso', 3000], ['Otra carne', 7500], ['Huevo frito', 2500], ['Pepinillos', 0]]
const SABORES = [['BBQ', null], ['Picante', 'Pica de verdad'], ['Miel mostaza', null], ['Ajo parmesano', null]]

const entreSemana = { abre: '12:00', cierra: '22:30' }
const finDeSemana = { abre: '12:00', cierra: '01:00' }

export const bis = {
  negocioId: 'demo-mostaza',
  categorias: CATEGORIAS,
  productos: PRODUCTOS,
  adiciones: ADICIONES,
  sabores: SABORES,
  config: {
    descripcion: 'Una más y nos vamos',
    direccion: 'Calle 24 # 8-15',
    horario: { lunes: entreSemana, martes: entreSemana, miercoles: entreSemana, jueves: entreSemana, viernes: finDeSemana, sabado: finDeSemana, domingo: entreSemana },
    redes_sociales: { instagram: '@bis.ejemplo', facebook: '', whatsapp: '' },
  },
  domicilioGratis: 45000,
  otraOferta: { titulo: 'Miércoles de perros: 2 por $20.000', subtitulo: 'Solo en el local' },
}
