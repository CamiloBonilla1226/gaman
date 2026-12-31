// Chispa, un local de comidas rápidas que atiende hasta la madrugada: combos, hamburguesas con
// tamaños, adiciones con máximo, descuentos, bebidas sin foto y un horario que pasa de medianoche.
const CATEGORIAS = [
  ['combos', 'Combos', 'combo'],
  ['hamburguesas', 'Hamburguesas', 'hamburguesa'],
  ['perros', 'Perros calientes', null],
  ['pizzas', 'Pizzas', 'pizza'],
  ['pollo', 'Pollo', 'fuego'],
  ['papas', 'Papas y acompañantes', null],
  ['bebidas', 'Bebidas', null],
  ['postres', 'Postres', null],
]

// variantes: [nombre, precio, descripción, extras]
const PRODUCTOS = [
  { id: 'combo-chispa', nombre: 'Combo Chispa', descripcion: 'Hamburguesa sencilla, papas a la francesa y gaseosa de 400 ml.', precio: 28900, precio_oferta: 24900, foto: 'combo', categorias: ['combos'], cantidad_adiciones: 2 },
  { id: 'combo-doble', nombre: 'Combo Doble', descripcion: 'Doble carne, doble queso, papas grandes y gaseosa.', precio: 36900, foto: 'combo-doble', categorias: ['combos'], etiqueta: 'mas_vendido', cantidad_adiciones: 3 },
  { id: 'combo-pollo', nombre: 'Combo para dos', descripcion: 'Ocho presas de pollo frito, papas grandes y dos gaseosas.', precio: 54900, precio_carta_fisica: 51900, foto: 'pollo', categorias: ['combos'], cantidad_adiciones: 0 },
  { id: 'chispa', nombre: 'La Chispa', descripcion: 'Carne smash, cheddar fundido, pepinillos y salsa de la casa.', foto: 'burger', categorias: ['hamburguesas'], destacado: true, etiqueta: 'mas_vendido', variantes: [['Sencilla', 18900, 'Una carne de 90 g', { cantidad_adiciones: 3 }], ['Doble', 24900, 'Dos carnes de 90 g', { cantidad_adiciones: 4 }], ['En combo', 32900, 'Doble, con papas y gaseosa', { cantidad_adiciones: 4 }]] },
  { id: 'clasica', nombre: 'Clásica', descripcion: 'Carne a la parrilla, queso, lechuga, tomate y cebolla.', precio: 16900, foto: 'clasica', categorias: ['hamburguesas'], cantidad_adiciones: 4 },
  { id: 'queso', nombre: 'Triple queso', descripcion: 'Cheddar, mozzarella y salsa de queso sobre pan suave.', precio: 21900, precio_oferta: 17900, foto: 'queso', categorias: ['hamburguesas'], cantidad_adiciones: 4 },
  { id: 'crispy', nombre: 'Pollo crispy', descripcion: 'Pechuga apanada, ensalada de repollo y mayonesa picante.', precio: 20900, foto: 'crispy', categorias: ['hamburguesas', 'pollo'], etiqueta: 'nuevo', destacado: true, cantidad_adiciones: 4 },
  { id: 'perro', nombre: 'Perro con todo', descripcion: 'Salchicha americana, tocineta, pico de gallo y tres salsas.', foto: 'perro', categorias: ['perros'], destacado: true, variantes: [['Normal', 13900, '20 cm'], ['Súper', 18900, '30 cm, con doble queso']] },
  { id: 'perro-sencillo', nombre: 'Perro sencillo', descripcion: 'Salchicha, papa ripio, queso y salsas.', precio: 9900, categorias: ['perros'] },
  { id: 'pepperoni', nombre: 'Pizza de pepperoni', descripcion: 'Doble pepperoni y mozzarella.', foto: 'pepperoni', categorias: ['pizzas'], variantes: [['Personal', 17900, '4 porciones'], ['Mediana', 34900, '8 porciones'], ['Familiar', 48900, '12 porciones']] },
  { id: 'quesos', nombre: 'Pizza cuatro quesos', descripcion: 'Mozzarella, parmesano, azul y campesino.', foto: 'pizza-quesos', categorias: ['pizzas'], variantes: [['Personal', 18900, '4 porciones'], ['Mediana', 36900, '8 porciones'], ['Familiar', 51900, '12 porciones']] },
  { id: 'alitas', nombre: 'Alitas', descripcion: 'Con papas y una salsa aparte.', foto: 'alitas', categorias: ['pollo'], destacado: true, variantes: [['8 alitas', 22900, 'Un sabor', { cantidad_sabores: 1 }], ['16 alitas', 39900, 'Hasta dos sabores', { cantidad_sabores: 2 }]] },
  { id: 'deditos', nombre: 'Deditos de pollo', descripcion: 'Seis deditos apanados con salsa de ajo.', precio: 17900, foto: 'deditos', categorias: ['pollo'] },
  { id: 'papas-queso', nombre: 'Papas con queso', descripcion: 'Papas a la francesa, parmesano y perejil.', precio: 10900, foto: 'papas-queso', categorias: ['papas'], destacado: true },
  { id: 'papas', nombre: 'Papas a la francesa', descripcion: 'Porción para uno.', precio: 6900, foto: 'papas-francesa', categorias: ['papas'] },
  { id: 'aros', nombre: 'Aros de cebolla', descripcion: 'Ocho aros crocantes.', precio: 8900, foto: 'aros', categorias: ['papas'] },
  { id: 'gaseosa', nombre: 'Gaseosa', descripcion: '400 ml, bien fría.', precio: 4900, categorias: ['bebidas'] },
  { id: 'limonada', nombre: 'Limonada de hierbabuena', descripcion: 'Natural, 16 onzas.', precio: 7900, foto: 'limonada', categorias: ['bebidas'] },
  { id: 'malteada', nombre: 'Malteada de galleta', descripcion: 'Helado, leche y galleta de chocolate.', precio: 13900, foto: 'malteada', categorias: ['bebidas'] },
  { id: 'agua', nombre: 'Agua', descripcion: 'Con o sin gas, 600 ml.', precio: 3500, categorias: ['bebidas'] },
  { id: 'copa', nombre: 'Copa de brownie', descripcion: 'Brownie, crema y salsa de chocolate.', precio: 11900, foto: 'copa', categorias: ['postres'] },
  { id: 'brownie', nombre: 'Brownie tibio', descripcion: 'Con sal marina.', precio: 8900, foto: 'brownie', categorias: ['postres'] },
]

const ADICIONES = [['Tocineta', 4500], ['Queso cheddar', 3500], ['Carne extra', 7900], ['Huevo frito', 2900], ['Pepinillos', 0], ['Salsa de la casa', 0]]
const SABORES = [['BBQ', null], ['Búfalo', 'Pica'], ['Miel mostaza', null], ['Limón pimienta', 'Sin salsa']]

const entreSemana = { abre: '11:00', cierra: '23:00' }
const finDeSemana = { abre: '11:00', cierra: '02:00' }

export const chispa = {
  negocioId: 'demo-brasa',
  categorias: CATEGORIAS,
  productos: PRODUCTOS,
  adiciones: ADICIONES,
  sabores: SABORES,
  config: {
    descripcion: 'El hambre no espera',
    direccion: 'Avenida 5 # 12-30, local 2',
    horario: { lunes: entreSemana, martes: entreSemana, miercoles: entreSemana, jueves: entreSemana, viernes: finDeSemana, sabado: finDeSemana, domingo: entreSemana },
    redes_sociales: { instagram: '@chispa.ejemplo', facebook: '', whatsapp: '' },
  },
  domicilioGratis: 45000,
  otraOferta: { titulo: 'Martes de perros: 2 por $22.000', subtitulo: 'Solo en el local' },
}
