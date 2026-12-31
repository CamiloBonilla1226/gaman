// Nieva, una granizadería: productos que se arman eligiendo sabores, tamaños que cambian cuántos
// caben, licores y casi ninguna foto, porque el diseño Escarcha dibuja los vasos.
const CATEGORIAS = [
  ['granizados', 'Granizados', 'vaso'],
  ['cremosos', 'Cremosos', 'vaso-pitillo'],
  ['licor', 'Con licor', 'coctel'],
  ['raspados', 'Raspados', 'helado'],
  ['picar', 'Para picar', null],
]

const TAMANOS = [['12 oz', 7900, 'Pequeño'], ['16 oz', 10900, 'Mediano'], ['22 oz', 13900, 'Grande']]
const CREMOSOS = [['12 oz', 9900, 'Pequeño'], ['16 oz', 12900, 'Mediano']]

// variantes: [nombre, precio, descripción, extras]
const PRODUCTOS = [
  { id: 'arma', nombre: 'Arma el tuyo', descripcion: 'Elige los sabores y mira cómo se pinta tu vaso.', categorias: ['granizados'], destacado: true, etiqueta: 'mas_vendido', variantes: [['12 oz', 8900, 'Un sabor', { cantidad_sabores: 1 }], ['16 oz', 11900, 'Dos sabores', { cantidad_sabores: 2 }], ['22 oz', 15900, 'Tres sabores', { cantidad_sabores: 3 }]] },
  { id: 'mango', nombre: 'Mango biche', descripcion: 'Con limón y borde de sal.', categorias: ['granizados'], destacado: true, variantes: TAMANOS },
  { id: 'mora', nombre: 'Mora y maracuyá', descripcion: 'Ácido arriba, dulce abajo.', categorias: ['granizados'], destacado: true, etiqueta: 'nuevo', variantes: TAMANOS },
  { id: 'limon', nombre: 'Limón y hierbabuena', descripcion: 'El de los días de calor.', categorias: ['granizados'], destacado: true, variantes: TAMANOS },
  { id: 'sandia', nombre: 'Sandía', descripcion: 'Fruta y hielo, sin azúcar añadida.', categorias: ['granizados'], precio: 10900, precio_oferta: 8900 },
  { id: 'lulo', nombre: 'Lulo', descripcion: 'Con pulpa y semillas.', categorias: ['granizados'], variantes: TAMANOS },
  { id: 'coco', nombre: 'Coco', descripcion: 'Crema de coco y ralladura tostada.', categorias: ['cremosos'], variantes: CREMOSOS },
  { id: 'cafe', nombre: 'Café y arequipe', descripcion: 'Café de Huila con arequipe.', categorias: ['cremosos'], variantes: CREMOSOS },
  { id: 'fresa', nombre: 'Fresa con crema', descripcion: 'Fresas maduras y crema de leche.', categorias: ['cremosos'], destacado: true, variantes: CREMOSOS },
  { id: 'chicle', nombre: 'Chicle', descripcion: 'El que siempre piden los niños.', precio: 9900, categorias: ['cremosos'] },
  { id: 'margarita', nombre: 'Margarita de mango', descripcion: 'Tequila, mango y limón. Solo para mayores de edad.', precio: 19900, precio_carta_fisica: 17900, categorias: ['licor'] },
  { id: 'mojito', nombre: 'Mojito', descripcion: 'Ron blanco, limón y hierbabuena. Solo para mayores de edad.', precio: 18900, categorias: ['licor'] },
  { id: 'tinto', nombre: 'Tinto de verano', descripcion: 'Vino, mora y naranja. Solo para mayores de edad.', precio: 18900, categorias: ['licor'], etiqueta: 'nuevo' },
  { id: 'tricolor', nombre: 'Tricolor', descripcion: 'Limón, fresa y mora azul, con leche condensada.', precio: 6900, categorias: ['raspados'], destacado: true },
  { id: 'tamarindo', nombre: 'Tamarindo', descripcion: 'Agridulce, con un toque de sal.', precio: 5900, categorias: ['raspados'] },
  { id: 'uva', nombre: 'Uva', descripcion: 'Con jarabe hecho en casa.', precio: 5900, categorias: ['raspados'] },
  { id: 'papas', nombre: 'Papas a la francesa', descripcion: 'Porción para uno.', precio: 6900, foto: 'papas-francesa', categorias: ['picar'] },
  { id: 'galleta', nombre: 'Galleta de chocolate', descripcion: 'Horneada hoy.', precio: 4900, foto: 'galleta', categorias: ['picar'] },
  { id: 'brownie', nombre: 'Brownie', descripcion: 'Con sal marina.', precio: 7900, foto: 'brownie', categorias: ['picar'] },
]

const ADICIONES = [['Leche condensada', 1500], ['Perlas explosivas', 2500], ['Gomitas', 2000], ['Fruta picada', 3000], ['Sal y limón', 0]]
const SABORES = [['Mango', null], ['Maracuyá', null], ['Mora', null], ['Limón', null], ['Sandía', null], ['Lulo', null], ['Mora azul', null], ['Piña', null]]

const entreSemana = { abre: '12:00', cierra: '21:00' }
const finDeSemana = { abre: '11:00', cierra: '23:00' }

export const nieva = {
  negocioId: 'demo-escarcha',
  categorias: CATEGORIAS,
  productos: PRODUCTOS,
  adiciones: ADICIONES,
  sabores: SABORES,
  config: {
    descripcion: 'Elige tu color',
    direccion: 'Calle 8 # 4-21, frente al parque',
    horario: { lunes: entreSemana, martes: entreSemana, miercoles: entreSemana, jueves: entreSemana, viernes: finDeSemana, sabado: finDeSemana, domingo: finDeSemana },
    redes_sociales: { instagram: '@nieva.ejemplo', facebook: '', whatsapp: '' },
  },
  domicilioGratis: 35000,
  otraOferta: { titulo: 'Jueves de 2 x 1 en 12 oz', subtitulo: 'Solo en el local' },
}
