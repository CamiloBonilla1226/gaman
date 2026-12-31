import { conFotos } from '../fotos'

// Convierte la ficha corta de un negocio de ejemplo (almendro.js, chispa.js) en las tablas que
// tendría en Supabase.
const CLIENTES = [['Laura Medina', 'Calle 12 # 5-40, Centro'], ['Andrés Rojas', 'Carrera 9 # 21-14'], ['Paula Cárdenas', 'Calle 3 # 8-77, apto 402'], ['Julián Ortiz', 'Avenida 4 # 15-02'], ['Sara Quintero', 'Carrera 2 # 10-31']]

const minutos = (hora) => hora * 60_000

// Pedidos de los últimos dos meses, siempre iguales pero con fechas relativas a hoy, para que el
// inicio del panel tenga ventas y recomendaciones que mostrar.
function crearPedidos(negocioId, productos, ahora) {
  const conPrecio = productos.filter((producto) => producto.precio)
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
      negocio_id: negocioId,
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

export function armarDatos({ negocioId, categorias, productos, adiciones, sabores, config, domicilioGratis, otraOferta }, ahora = Date.now()) {
  const creado_en = new Date(ahora - minutos(60 * 24 * 90)).toISOString()
  const comun = { negocio_id: negocioId, creado_en }
  const visible = { visible_domicilios: true, visible_carta_fisica: true }

  return conFotos({
    negocio_config: [
      {
        ...comun,
        id: 'config',
        ...config,
        adiciones_en_menu: true,
        datos_pago: {
          nequi: { activo: true, numero: '300 000 0000', titular: 'Negocio de ejemplo', tipo_cuenta: 'Ahorros', qr_url: '' },
          breb: { activo: true, numero: '@negocio.ejemplo', titular: 'Negocio de ejemplo', tipo_cuenta: 'Ahorros', qr_url: '' },
        },
      },
    ],
    categorias: categorias.map(([id, nombre, icono]) => ({
      ...comun, ...visible, id, nombre, activo: true, en_inicio: Boolean(icono), emoji_inicio: icono,
    })),
    productos: productos.map(({ categorias: _c, variantes, foto, ...producto }) => ({
      ...comun, ...visible, disponible: true, destacado: false, etiqueta: null, cantidad_sabores: 0, cantidad_adiciones: null,
      precio: variantes ? variantes[0][1] : null, precio_oferta: null, precio_carta_fisica: null, precio_oferta_carta_fisica: null, sabor_id: null,
      ...producto,
      imagen_url: foto ? `foto:${foto}` : null,
    })),
    productos_categorias: productos.flatMap(({ id, categorias: suyas }) =>
      suyas.map((categoria_id) => ({ producto_id: id, categoria_id, negocio_id: negocioId }))
    ),
    variantes_producto: productos.flatMap(({ id, variantes = [], cantidad_adiciones = null }) =>
      variantes.map(([nombre, precio, descripcion, extras], orden) => ({
        ...comun, id: `${id}-${orden}`, producto_id: id, nombre, precio, descripcion, orden, disponible: true,
        precio_carta_fisica: null, cantidad_sabores: 0, cantidad_adiciones, ...extras,
      }))
    ),
    adiciones: adiciones.map(([nombre, precio], indice) => ({
      ...comun, ...visible, id: `adicion-${indice}`, nombre, precio, disponible: true, imagen_url: null,
    })),
    sabores: sabores.map(([nombre, descripcion], orden) => ({ ...comun, id: `sabor-${orden}`, nombre, descripcion, orden, disponible: true })),
    ofertas: [
      { ...comun, id: 'oferta-domicilio', tipo: 'domicilio_gratis', titulo: 'Domicilio gratis', subtitulo: `Compras desde $${domicilioGratis / 1000}.000`, configuracion: { monto_minimo: domicilioGratis }, activa: true, en_inicio: true },
      { ...comun, id: 'oferta-otra', tipo: 'informativa', ...otraOferta, configuracion: null, activa: false, en_inicio: false },
    ],
    usuarios_admin: [
      { ...comun, id: 'usuario-dueno', numero: '3000000000', nombre: 'Camila Ríos', rol: 'dueño', activo: true },
      { ...comun, id: 'usuario-empleado', numero: '3000000001', nombre: 'Mateo Peña', rol: 'empleado', activo: true, puede_pedidos: true, puede_productos: true },
    ],
    pedidos: crearPedidos(negocioId, productos, ahora),
    suscripciones_push: [],
  })
}
