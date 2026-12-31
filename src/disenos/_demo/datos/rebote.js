// Rebote, un local de granizados a pie de calle: abre de noche y cierra de madrugada. Las bebidas no
// tienen foto, porque el diseño Persiana les pone una plantilla.
const CATEGORIAS = [
  ['granizados', 'Granizados', 'vaso'],
  ['cervezas', 'Cervezas', 'jarra'],
  ['shots', 'Shots', 'shot'],
  ['combos', 'Para el parche', 'combo'],
  ['picar', 'Para picar', null],
  ['sin-licor', 'Sin licor', null],
]

const TAMANOS = [['12 oz', 12000, null], ['16 oz', 15000, null], ['22 oz', 20000, null]]
const DOBLES = [['12 oz', 15000, null], ['16 oz', 18000, null], ['22 oz', 24000, null]]

// variantes: [nombre, precio, descripción, extras]
const PRODUCTOS = [
  { id: 'apagon', nombre: 'Apagón', descripcion: 'Mora, vodka y limón.', categorias: ['granizados'], destacado: true, etiqueta: 'mas_vendido', variantes: TAMANOS },
  { id: 'arma', nombre: 'Arma el tuyo', descripcion: 'Tú eliges la fruta. Viene con vodka.', categorias: ['granizados'], destacado: true, variantes: [['12 oz', 13000, 'Una fruta', { cantidad_sabores: 1 }], ['16 oz', 16000, 'Dos frutas', { cantidad_sabores: 2 }], ['22 oz', 21000, 'Tres frutas', { cantidad_sabores: 3 }]] },
  { id: 'esquinazo', nombre: 'Esquinazo', descripcion: 'Maracuyá y ron.', categorias: ['granizados'], variantes: TAMANOS },
  { id: 'biche', nombre: 'Biche', descripcion: 'Mango biche, tequila y sal en el borde.', categorias: ['granizados'], destacado: true, variantes: TAMANOS },
  { id: 'vecina', nombre: 'La vecina', descripcion: 'Lulo y aguardiente sin azúcar.', categorias: ['granizados'], etiqueta: 'nuevo', variantes: TAMANOS },
  { id: 'guayabo', nombre: 'Guayabo', descripcion: 'Guayaba, ron y vodka. Con calma.', categorias: ['granizados'], variantes: DOBLES },
  { id: 'trasnocho', nombre: 'Trasnocho', descripcion: 'Café cargado, whisky y ron.', categorias: ['granizados'], variantes: DOBLES },
  { id: 'rubia', nombre: 'Rubia', descripcion: 'Bien fría, 330 ml.', precio: 7000, categorias: ['cervezas'] },
  { id: 'roja', nombre: 'Roja', descripcion: '330 ml.', precio: 8000, categorias: ['cervezas'] },
  { id: 'michelada', nombre: 'Michelada', descripcion: 'Limón, sal y la cerveza que quieras.', precio: 11000, categorias: ['cervezas'], destacado: true },
  { id: 'guaro', nombre: 'Aguardiente', descripcion: 'Helado.', precio: 5000, categorias: ['shots'] },
  { id: 'tequila', nombre: 'Tequila', descripcion: 'Con sal y limón.', precio: 8000, categorias: ['shots'] },
  { id: 'ronda', nombre: 'Ronda de seis', descripcion: 'Seis shots del que quieras.', precio: 39000, categorias: ['shots'] },
  { id: 'balde', nombre: 'Balde de seis cervezas', descripcion: 'Rubias, rojas o mitad y mitad.', precio: 42000, precio_oferta: 36000, categorias: ['combos'] },
  { id: 'jarra', nombre: 'Jarra de granizado', descripcion: 'Litro y medio de Apagón, con vodka, para cuatro.', precio: 55000, precio_carta_fisica: 52000, categorias: ['combos'] },
  { id: 'alitas', nombre: 'Alitas', descripcion: 'Ocho, en salsa de la casa.', precio: 22000, foto: 'alitas', categorias: ['picar'] },
  { id: 'papas', nombre: 'Papas con queso', descripcion: 'Para dos.', precio: 15000, foto: 'papas-queso', categorias: ['picar'] },
  { id: 'aros', nombre: 'Aros de cebolla', descripcion: 'Crocantes, con salsa ahumada.', precio: 12000, foto: 'aros', categorias: ['picar'] },
  { id: 'sano', nombre: 'El sano', descripcion: 'Granizado de fresa y limón.', categorias: ['sin-licor'], variantes: [['12 oz', 9000, null], ['16 oz', 11000, null], ['22 oz', 14000, null]] },
  { id: 'agua', nombre: 'Agua', descripcion: '600 ml.', precio: 4000, categorias: ['sin-licor'] },
]

const ADICIONES = [['Onza extra', 5000], ['Borde de sal', 0], ['Borde de chile', 1000], ['Gomitas ácidas', 2500]]
const SABORES = [['Mora', null], ['Maracuyá', null], ['Lulo', null], ['Fresa', null], ['Mango biche', null], ['Guayaba', null], ['Uva', null], ['Limón', null]]

const entreSemana = { abre: '17:00', cierra: '00:00' }
const finDeSemana = { abre: '17:00', cierra: '03:00' }

export const rebote = {
  negocioId: 'demo-persiana',
  categorias: CATEGORIAS,
  productos: PRODUCTOS,
  adiciones: ADICIONES,
  sabores: SABORES,
  config: {
    descripcion: 'Frío hasta tarde',
    direccion: 'Carrera 7 con calle 15, la esquina',
    horario: { lunes: null, martes: entreSemana, miercoles: entreSemana, jueves: finDeSemana, viernes: finDeSemana, sabado: finDeSemana, domingo: entreSemana },
    redes_sociales: { instagram: '@rebote.ejemplo', facebook: '', whatsapp: '' },
  },
  domicilioGratis: 50000,
  otraOferta: { titulo: 'Jueves de 2 x 1 en granizados', subtitulo: 'Hasta las 9:00 pm, solo en el local' },
}
