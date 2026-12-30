import { conFotos } from './fotos'

// Negocio de ejemplo de las muestras: Almendro, un café de brunch. Cubre lo que se puede
// configurar en el panel (variantes, sabores, adiciones con máximo, ofertas, precio distinto en
// el local, productos sin foto, categorías ancladas) para ver cómo responde un diseño.
const NEGOCIO = 'demo-vitrina'

const CATEGORIAS = [
  ['desayunos', 'Desayunos', 'plato'],
  ['brunch', 'Para compartir', null],
  ['fuertes', 'Platos fuertes', 'hamburguesa'],
  ['cafe', 'Café', 'cafe'],
  ['frias', 'Bebidas frías', null],
  ['postres', 'Postres', 'postre'],
]

// variantes: [nombre, precio, descripción, extras]
const PRODUCTOS = [
  { id: 'pancakes', nombre: 'Pancakes de banano', descripcion: 'Torre de seis, con banano caramelizado, miel de abejas y menta.', precio: 24900, foto: 'pancakes', categorias: ['desayunos'], destacado: true, etiqueta: 'mas_vendido', cantidad_adiciones: 3 },
  { id: 'tostada', nombre: 'Tostada de aguacate', descripcion: 'Pan de centeno, aguacate hass y huevo a seis minutos.', precio: 19900, foto: 'tostada', categorias: ['desayunos'] },
  { id: 'huevos', nombre: 'Croque con huevo', descripcion: 'Pan de molde de la casa, queso madurado y huevo frito.', precio: 21900, precio_oferta: 17900, foto: 'huevos', categorias: ['desayunos'], destacado: true },
  { id: 'croissant', nombre: 'Croissant de mantequilla', descripcion: 'Horneado cada mañana.', precio: 8900, foto: 'croissant', categorias: ['desayunos', 'cafe'] },
  { id: 'sandwich', nombre: 'Sándwich prensado', descripcion: 'Pavo, queso y pesto en pan campesino, con tres salsas.', precio: 22900, foto: 'sandwich', categorias: ['desayunos', 'fuertes'] },
  { id: 'papas', nombre: 'Papas con parmesano', descripcion: 'Papas rústicas, parmesano rallado y perejil.', foto: 'papas', categorias: ['brunch'], variantes: [['Personal', 13900, 'Para una persona'], ['Para compartir', 22900, 'Para dos o tres']] },
  { id: 'tacos', nombre: 'Tacos de garbanzo', descripcion: 'Tres tortillas con garbanzo especiado, aguacate y limón.', precio: 25900, precio_carta_fisica: 23900, foto: 'tacos', categorias: ['brunch', 'fuertes'], etiqueta: 'nuevo' },
  { id: 'burger', nombre: 'Hamburguesa Almendro', descripcion: 'Doble carne smash, cheddar, cebolla morada y salsa de la casa en pan brioche.', foto: 'burger', categorias: ['fuertes'], destacado: true, etiqueta: 'mas_vendido', variantes: [['Sencilla', 26900, 'Una carne de 90 g', { cantidad_adiciones: 2 }], ['Doble', 32900, 'Dos carnes de 90 g', { cantidad_adiciones: 4 }], ['En combo', 39900, 'Doble, con papas y limonada', { cantidad_adiciones: 4 }]] },
  { id: 'bowl', nombre: 'Bowl de salmón', descripcion: 'Salmón marinado, edamame, maíz, repollo morado y huevo.', precio: 34900, precio_carta_fisica: 32900, foto: 'bowl', categorias: ['fuertes'], destacado: true },
  { id: 'ensalada', nombre: 'Ensalada de la huerta', descripcion: 'Garbanzo, aguacate, batata asada, rábano y tomate.', precio: 27900, foto: 'ensalada', categorias: ['fuertes'] },
  { id: 'espresso', nombre: 'Espresso', descripcion: 'Grano de Huila, tostión media.', precio: 5500, categorias: ['cafe'] },
  { id: 'capuchino', nombre: 'Capuchino', descripcion: 'Espresso doble con leche texturizada.', categorias: ['cafe'], variantes: [['Pequeño', 8900, '8 onzas'], ['Grande', 11900, '12 onzas']], cantidad_adiciones: 2 },
  { id: 'filtrado', nombre: 'Filtrado V60', descripcion: 'Pregunta por el origen de la semana.', precio: 10900, categorias: ['cafe'] },
  { id: 'frio', nombre: 'Café frío con leche', descripcion: 'Extracción de 16 horas sobre hielo.', precio: 12900, foto: 'frio', categorias: ['frias', 'cafe'] },
  { id: 'limonada', nombre: 'Limonada de hierbabuena', descripcion: 'Limón, hierbabuena y soda.', precio: 10900, foto: 'limonada', categorias: ['frias'] },
  { id: 'batido', nombre: 'Batido de la casa', descripcion: 'Con yogur natural y granola.', foto: 'smoothie', categorias: ['frias'], destacado: true, variantes: [['Un sabor', 14900, '12 onzas', { cantidad_sabores: 1 }], ['Tres sabores', 18900, '16 onzas, puedes repetir', { cantidad_sabores: 3 }]] },
  { id: 'brownie', nombre: 'Brownie tibio', descripcion: 'Chocolate al 70 % y sal marina.', precio: 13900, foto: 'brownie', categorias: ['postres'] },
  { id: 'cheesecake', nombre: 'Cheesecake de mora', descripcion: 'Horneado, con mora de Castilla.', precio: 16900, foto: 'cheesecake', categorias: ['postres'] },
  { id: 'galleta', nombre: 'Galleta con chispas', descripcion: 'Crujiente por fuera y suave por dentro.', precio: 7900, foto: 'galleta', categorias: ['postres'] },
]

const ADICIONES = [['Huevo frito', 3500], ['Aguacate', 4500], ['Tocineta', 5500], ['Queso cheddar', 3900], ['Leche de almendras', 2500], ['Salsa de la casa', 0]]
const SABORES = [['Banano', 'Con canela'], ['Fresa', null], ['Mango', null], ['Mora', 'Un poco ácida']]
const CLIENTES = [['Laura Medina', 'Calle 12 # 5-40, Centro'], ['Andrés Rojas', 'Carrera 9 # 21-14'], ['Paula Cárdenas', 'Calle 3 # 8-77, apto 402'], ['Julián Ortiz', 'Avenida 4 # 15-02'], ['Sara Quintero', 'Carrera 2 # 10-31']]

const minutos = (hora) => hora * 60_000

// Pedidos de los últimos dos meses, siempre iguales pero con fechas relativas a hoy, para que el
// inicio del panel tenga ventas y recomendaciones que mostrar.
function crearPedidos(ahora) {
  const conPrecio = PRODUCTOS.filter((producto) => producto.precio)
  return Array.from({ length: 48 }, (_, indice) => {
    const [cliente_nombre, direccion] = CLIENTES[(indice * 3) % CLIENTES.length]
    const lineas = Array.from({ length: 1 + (indice % 3) }, (_, linea) => {
      const producto = conPrecio[(indice * 5 + linea * 7) % conPrecio.length]
      const cantidad = 1 + ((indice + linea) % 2)
      const precio = producto.precio_oferta ?? producto.precio
      return { producto_id: producto.id, nombre: producto.nombre, variante_elegida: null, cantidad, precio_base: precio, opciones_elegidas: [], subtotal: precio * cantidad }
    })
    return {
      id: `pedido-${indice}`,
      negocio_id: NEGOCIO,
      cliente_nombre,
      cliente_telefono: '3000000000',
      direccion,
      productos_detalle: lineas,
      total: lineas.reduce((suma, linea) => suma + linea.subtotal, 0),
      metodo_pago: indice % 3 ? 'efectivo' : 'transferencia',
      pago_verificado: false,
      estado: indice < 2 ? 'nuevo' : 'entregado',
      creado_en: new Date(ahora - minutos(18 + indice * 60 * 29)).toISOString(),
    }
  })
}

export function crearDatos(ahora = Date.now()) {
  const creado_en = new Date(ahora - minutos(60 * 24 * 90)).toISOString()
  const comun = { negocio_id: NEGOCIO, creado_en }
  const visible = { visible_domicilios: true, visible_carta_fisica: true }
  const dia = { abre: '07:00', cierra: '22:00' }

  return conFotos({
    negocio_config: [
      {
        ...comun,
        id: 'config',
        descripcion: 'Desayunos largos y café de verdad',
        direccion: 'Calle 10 # 4-28, Centro',
        horario: { lunes: dia, martes: dia, miercoles: dia, jueves: dia, viernes: dia, sabado: dia, domingo: { abre: '08:00', cierra: '16:00' } },
        redes_sociales: { instagram: '@almendro.ejemplo', facebook: '', whatsapp: '' },
        adiciones_en_menu: true,
        datos_pago: {
          nequi: { activo: true, numero: '300 000 0000', titular: 'Almendro (ejemplo)', tipo_cuenta: 'Ahorros', qr_url: '' },
          breb: { activo: true, numero: '@almendro.ejemplo', titular: 'Almendro (ejemplo)', tipo_cuenta: 'Ahorros', qr_url: '' },
        },
      },
    ],
    categorias: CATEGORIAS.map(([id, nombre, icono]) => ({
      ...comun, ...visible, id, nombre, activo: true, en_inicio: Boolean(icono), emoji_inicio: icono,
    })),
    productos: PRODUCTOS.map(({ categorias: _c, variantes, foto, ...producto }) => ({
      ...comun, ...visible, disponible: true, destacado: false, etiqueta: null, cantidad_sabores: 0, cantidad_adiciones: null,
      precio: variantes ? variantes[0][1] : null, precio_oferta: null, precio_carta_fisica: null, precio_oferta_carta_fisica: null, sabor_id: null,
      ...producto,
      imagen_url: foto ? `foto:${foto}` : null,
    })),
    productos_categorias: PRODUCTOS.flatMap(({ id, categorias }) =>
      categorias.map((categoria_id) => ({ producto_id: id, categoria_id, negocio_id: NEGOCIO }))
    ),
    variantes_producto: PRODUCTOS.flatMap(({ id, variantes = [], cantidad_adiciones = null }) =>
      variantes.map(([nombre, precio, descripcion, extras], orden) => ({
        ...comun, id: `${id}-${orden}`, producto_id: id, nombre, precio, descripcion, orden, disponible: true,
        precio_carta_fisica: null, cantidad_sabores: 0, cantidad_adiciones, ...extras,
      }))
    ),
    adiciones: ADICIONES.map(([nombre, precio], indice) => ({
      ...comun, ...visible, id: `adicion-${indice}`, nombre, precio, disponible: true, imagen_url: null,
    })),
    sabores: SABORES.map(([nombre, descripcion], orden) => ({ ...comun, id: `sabor-${orden}`, nombre, descripcion, orden, disponible: true })),
    ofertas: [
      { ...comun, id: 'oferta-domicilio', tipo: 'domicilio_gratis', titulo: 'Domicilio gratis', subtitulo: 'Compras desde $70.000', configuracion: { monto_minimo: 70000 }, activa: true, en_inicio: true },
      { ...comun, id: 'oferta-cafe', tipo: 'informativa', titulo: 'Segundo café a mitad de precio', subtitulo: 'Lunes a jueves', configuracion: null, activa: false, en_inicio: false },
    ],
    usuarios_admin: [
      { ...comun, id: 'usuario-dueno', numero: '3000000000', nombre: 'Camila Ríos', rol: 'dueño', activo: true },
      { ...comun, id: 'usuario-empleado', numero: '3000000001', nombre: 'Mateo Peña', rol: 'empleado', activo: true, puede_pedidos: true, puede_productos: true },
    ],
    pedidos: crearPedidos(ahora),
    suscripciones_push: [],
  })
}
