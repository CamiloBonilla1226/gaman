// Penumbra, un bar de granizados con licor, cocteles y cervezas: abre de noche y cierra de
// madrugada. Casi no tiene fotos, porque el diseño Escarcha dibuja las bebidas.
const CATEGORIAS = [
  ['granizados', 'Granizados', 'vaso'],
  ['cocteles', 'Cocteles', 'coctel'],
  ['cervezas', 'Cervezas', 'jarra'],
  ['shots', 'Shots', 'shot'],
  ['compartir', 'Para compartir', null],
  ['picar', 'Para picar', null],
  ['sin-alcohol', 'Sin alcohol', null],
]

const TAMANOS = [['12 oz', 14900, 'Una onza de licor'], ['16 oz', 18900, 'Onza y media'], ['22 oz', 24900, 'Dos onzas']]

// variantes: [nombre, precio, descripción, extras]
const PRODUCTOS = [
  { id: 'mora', nombre: 'Mora y vodka', descripcion: 'Mora de Castilla, vodka y un toque de limón.', categorias: ['granizados'], destacado: true, etiqueta: 'mas_vendido', variantes: TAMANOS },
  { id: 'maracuya', nombre: 'Maracuyá y ron', descripcion: 'Ron añejo con la pulpa entera.', categorias: ['granizados'], destacado: true, variantes: TAMANOS },
  { id: 'arma', nombre: 'Arma el tuyo', descripcion: 'Elige la fruta. Viene con vodka.', categorias: ['granizados'], destacado: true, variantes: [['12 oz', 15900, 'Una fruta', { cantidad_sabores: 1 }], ['16 oz', 19900, 'Dos frutas', { cantidad_sabores: 2 }], ['22 oz', 26900, 'Tres frutas', { cantidad_sabores: 3 }]] },
  { id: 'mango', nombre: 'Mango biche y tequila', descripcion: 'Ácido, con sal en el borde.', categorias: ['granizados'], variantes: TAMANOS },
  { id: 'lulo', nombre: 'Lulo y aguardiente', descripcion: 'Aguardiente sin azúcar y lulo de verdad.', categorias: ['granizados'], etiqueta: 'nuevo', variantes: TAMANOS },
  { id: 'corozo', nombre: 'Corozo y ginebra', descripcion: 'Seco y muy frío.', categorias: ['granizados'], variantes: TAMANOS },
  { id: 'cafe', nombre: 'Café y whisky', descripcion: 'Café de Huila cargado, para la segunda mitad de la noche.', categorias: ['granizados'], variantes: TAMANOS },
  { id: 'margarita', nombre: 'Margarita de fresa', descripcion: 'Tequila, fresa y limón, con hielo molido.', precio: 24900, precio_carta_fisica: 22900, categorias: ['cocteles'], destacado: true },
  { id: 'negroni', nombre: 'Negroni', descripcion: 'Ginebra, vermut rojo y amargo de naranja.', precio: 26900, categorias: ['cocteles'] },
  { id: 'mojito', nombre: 'Mojito', descripcion: 'Ron blanco, limón y hierbabuena.', precio: 22900, categorias: ['cocteles'] },
  { id: 'fashioned', nombre: 'Old fashioned', descripcion: 'Whisky, azúcar y cáscara de naranja.', precio: 27900, categorias: ['cocteles'] },
  { id: 'rubia', nombre: 'Cerveza rubia', descripcion: 'Ligera, 330 ml.', precio: 9900, categorias: ['cervezas'], destacado: true },
  { id: 'roja', nombre: 'Cerveza roja', descripcion: 'Con cuerpo y algo de caramelo, 330 ml.', precio: 10900, categorias: ['cervezas'] },
  { id: 'negra', nombre: 'Cerveza negra', descripcion: 'Tostada, 330 ml.', precio: 11900, categorias: ['cervezas'] },
  { id: 'michelada', nombre: 'Michelada', descripcion: 'Rubia con limón y borde de sal.', precio: 13900, categorias: ['cervezas'] },
  { id: 'tequila', nombre: 'Tequila', descripcion: 'Con sal y limón.', precio: 9900, categorias: ['shots'] },
  { id: 'aguardiente', nombre: 'Aguardiente', descripcion: 'Helado, sin azúcar.', precio: 6900, categorias: ['shots'] },
  { id: 'ron', nombre: 'Ron añejo', descripcion: 'Ocho años en barrica.', precio: 8900, categorias: ['shots'] },
  { id: 'balde', nombre: 'Balde de 6 cervezas', descripcion: 'Rubias, rojas o mezcladas, con hielo.', precio: 59400, precio_oferta: 49900, categorias: ['compartir'] },
  { id: 'jarra', nombre: 'Jarra de maracuyá y ron', descripcion: 'Litro y medio de granizado, para cuatro.', precio: 69900, categorias: ['compartir'] },
  { id: 'alitas', nombre: 'Alitas', descripcion: 'Ocho, en salsa de la casa.', precio: 24900, foto: 'alitas', categorias: ['picar'] },
  { id: 'papas', nombre: 'Papas con queso', descripcion: 'Para dos.', precio: 16900, foto: 'papas-queso', categorias: ['picar'] },
  { id: 'aros', nombre: 'Aros de cebolla', descripcion: 'Crocantes, con salsa ahumada.', precio: 13900, foto: 'aros', categorias: ['picar'] },
  { id: 'limonada', nombre: 'Limonada de coco', descripcion: 'Cremosa y bien fría.', precio: 11900, categorias: ['sin-alcohol'] },
  { id: 'agua', nombre: 'Agua con gas', descripcion: '300 ml.', precio: 5900, categorias: ['sin-alcohol'] },
]

const ADICIONES = [['Onza extra de licor', 6000], ['Borde de sal y limón', 0], ['Borde de chile', 1000], ['Perlas de maracuyá', 3000]]
const SABORES = [['Mora', null], ['Maracuyá', null], ['Lulo', null], ['Fresa', null], ['Mango biche', null], ['Corozo', null], ['Coco', null], ['Tamarindo', null]]

const entreSemana = { abre: '17:00', cierra: '00:00' }
const finDeSemana = { abre: '17:00', cierra: '03:00' }

export const penumbra = {
  negocioId: 'demo-escarcha-bar',
  categorias: CATEGORIAS,
  productos: PRODUCTOS,
  adiciones: ADICIONES,
  sabores: SABORES,
  config: {
    descripcion: 'La noche se toma fría',
    direccion: 'Calle 8 # 4-21, segundo piso',
    horario: { lunes: null, martes: entreSemana, miercoles: entreSemana, jueves: finDeSemana, viernes: finDeSemana, sabado: finDeSemana, domingo: entreSemana },
    redes_sociales: { instagram: '@penumbra.ejemplo', facebook: '', whatsapp: '' },
  },
  domicilioGratis: 70000,
  otraOferta: { titulo: 'Jueves de 2 x 1 en cocteles', subtitulo: 'Hasta las 9:00 pm, solo en el local' },
}
