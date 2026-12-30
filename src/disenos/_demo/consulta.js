// Consultas sobre los datos de la demostración, con los mismos métodos encadenados del cliente
// de Supabase que usan los hooks de un negocio.

const nuevoId = () => crypto.randomUUID()

// Valores por defecto que en la base real pone la tabla.
const PREDETERMINADOS = {
  productos: { disponible: true, visible_domicilios: true, visible_carta_fisica: true, destacado: false, cantidad_sabores: 0 },
  categorias: { activo: true, visible_domicilios: true, visible_carta_fisica: true, en_inicio: false },
  adiciones: { disponible: true, visible_domicilios: true, visible_carta_fisica: true },
  variantes_producto: { disponible: true, cantidad_sabores: 0 },
  sabores: { disponible: true, orden: 0 },
  ofertas: { activa: false, en_inicio: false },
  pedidos: { pago_verificado: false },
}

// Filas que dependen de otra y se borran con ella (on delete cascade / set null).
const DEPENDIENTES = {
  productos: [['productos_categorias', 'producto_id'], ['variantes_producto', 'producto_id']],
  categorias: [['productos_categorias', 'categoria_id']],
}

// Los productos se leen con sus categorías, variantes y sabor (SELECT_PRODUCTO_COMPLETO).
function conRelaciones(datos, tabla, fila) {
  if (tabla !== 'productos') return fila
  return {
    ...fila,
    productos_categorias: datos.productos_categorias
      .filter((enlace) => enlace.producto_id === fila.id)
      .map((enlace) => ({ categoria: datos.categorias.find((categoria) => categoria.id === enlace.categoria_id) })),
    variantes_producto: datos.variantes_producto.filter((variante) => variante.producto_id === fila.id),
    sabor: datos.sabores.find((sabor) => sabor.id === fila.sabor_id) ?? null,
  }
}

const comparar = (a, b) => {
  if (typeof a === 'string' && typeof b === 'string') return a.localeCompare(b, 'es')
  return Number(a ?? 0) - Number(b ?? 0)
}

export function crearConsulta(base, tabla) {
  const filtros = []
  const ordenes = []
  let accion = { tipo: 'select' }
  let opciones = {}
  let unica = null

  const ejecutar = () => {
    const datos = base.leer()
    datos[tabla] ??= []
    const cumple = (fila) => filtros.every((filtro) => filtro(fila))
    let filas = datos[tabla].filter(cumple)
    const cambios = []

    if (accion.tipo === 'insert' || accion.tipo === 'upsert') {
      const llaves = accion.onConflict?.split(',') ?? []
      filas = [accion.filas].flat().map((fila) => {
        const existente = llaves.length && datos[tabla].find((otra) => llaves.every((llave) => otra[llave] === fila[llave]))
        if (existente) return accion.ignorar ? existente : Object.assign(existente, fila)
        const nueva = { id: nuevoId(), creado_en: new Date().toISOString(), ...PREDETERMINADOS[tabla], ...fila }
        datos[tabla].push(nueva)
        cambios.push({ eventType: 'INSERT', table: tabla, new: nueva })
        return nueva
      })
    } else if (accion.tipo === 'update') {
      for (const fila of filas) {
        Object.assign(fila, accion.cambios)
        cambios.push({ eventType: 'UPDATE', table: tabla, new: fila })
      }
    } else if (accion.tipo === 'delete') {
      const quitadas = new Set(filas)
      datos[tabla] = datos[tabla].filter((fila) => !quitadas.has(fila))
      for (const [otra, columna] of DEPENDIENTES[tabla] ?? []) {
        datos[otra] = datos[otra].filter((fila) => !filas.some((quitada) => quitada.id === fila[columna]))
      }
      filas.forEach((fila) => cambios.push({ eventType: 'DELETE', table: tabla, old: fila }))
    }

    if (accion.tipo !== 'select') {
      const error = base.guardar(datos)
      if (error) return { data: null, error }
      cambios.forEach(base.publicar)
    }

    filas = filas
      .map((fila) => conRelaciones(datos, tabla, fila))
      .sort((a, b) => {
        for (const { columna, ascendente } of ordenes) {
          const orden = comparar(a[columna], b[columna]) * (ascendente ? 1 : -1)
          if (orden) return orden
        }
        return 0
      })
    if (unica) {
      const error = unica === 'single' && !filas.length ? { code: 'PGRST116', message: 'No se encontró la fila.' } : null
      return { data: filas[0] ?? null, error }
    }
    return { data: opciones.head ? null : filas, count: opciones.count ? filas.length : null, error: null }
  }

  const hacer = (nueva) => {
    accion = nueva
    return consulta
  }
  const filtrar = (filtro) => {
    filtros.push(filtro)
    return consulta
  }

  const consulta = {
    select(_columnas, extra = {}) {
      opciones = extra
      return consulta
    },
    insert: (filas) => hacer({ tipo: 'insert', filas }),
    upsert: (filas, extra = {}) =>
      hacer({ tipo: 'upsert', filas, onConflict: extra.onConflict, ignorar: extra.ignoreDuplicates }),
    update: (cambios) => hacer({ tipo: 'update', cambios }),
    delete: () => hacer({ tipo: 'delete' }),
    eq: (columna, valor) => filtrar((fila) => fila[columna] === valor),
    neq: (columna, valor) => filtrar((fila) => fila[columna] !== valor),
    in: (columna, valores) => filtrar((fila) => valores.includes(fila[columna])),
    ilike: (columna, valor) => filtrar((fila) => String(fila[columna]).toLowerCase() === valor.toLowerCase()),
    order(columna, { ascending = true } = {}) {
      ordenes.push({ columna, ascendente: ascending })
      return consulta
    },
    single() {
      unica = 'single'
      return consulta
    },
    maybeSingle() {
      unica = 'maybeSingle'
      return consulta
    },
    // Como en Supabase, la consulta se ejecuta al esperarla con await o .then().
    then: (alCumplir, alFallar) => Promise.resolve().then(ejecutar).then(alCumplir, alFallar),
  }
  return consulta
}

// Funciones de la base de datos que llama el panel.
export function crearRpc(base) {
  const funciones = {
    reemplazar_categorias_productos(datos, { p_productos, p_categorias }) {
      datos.productos_categorias = [
        ...datos.productos_categorias.filter((enlace) => !p_productos.includes(enlace.producto_id)),
        ...p_productos.flatMap((producto_id) => p_categorias.map((categoria_id) => ({ producto_id, categoria_id }))),
      ]
    },
    poner_oferta_en_inicio(datos, { p_oferta }) {
      for (const oferta of datos.ofertas) {
        oferta.en_inicio = oferta.id === p_oferta
        if (oferta.en_inicio) oferta.activa = true
      }
    },
  }
  return async (nombre, parametros) => {
    const datos = base.leer()
    funciones[nombre](datos, parametros)
    return { data: null, error: base.guardar(datos) }
  }
}
