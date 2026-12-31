import { crearDatos } from './datos'
import { crearConsulta, crearRpc } from './consulta'
import { conFotos, sinFotos } from './fotos'

// Reemplazo de Supabase para las muestras de diseño (ver vite/datosDemo.js). Tiene la misma
// forma que el cliente real en lo que usan los negocios (consultas, login, imágenes, tiempo real
// y funciones), pero guarda todo en localStorage: cada visitante cambia productos o hace pedidos
// en su propia copia, y nada llega a la base de datos.
//
// Para volver a los datos de ejemplo se abre la muestra con ?reiniciar.
const VERSION = 1

export function crearClienteSupabase(claveSesion) {
  // La clave de sesión es "<slug>-sesion" (ver lib/supabaseClient.js de cada diseño).
  const slug = claveSesion.replace(/-sesion$/, '')
  const clave = `${claveSesion}-demo-v${VERSION}`
  const claveCerrada = `${clave}-cerrada`

  if (new URLSearchParams(window.location.search).has('reiniciar')) {
    localStorage.removeItem(clave)
    localStorage.removeItem(claveCerrada)
    window.history.replaceState(window.history.state, '', window.location.pathname)
  }

  // Se relee en cada consulta: el panel puede estar abierto en otra pestaña.
  const ejemplo = crearDatos(slug)
  const negocioDe = (datos) => datos.negocio_config[0]?.negocio_id
  let memoria = null
  const leer = () => {
    try {
      const guardado = JSON.parse(localStorage.getItem(clave))
      // Si la muestra cambió de negocio de ejemplo, lo guardado del anterior ya no sirve.
      if (guardado && negocioDe(guardado) === negocioDe(ejemplo)) return conFotos(guardado)
    } catch {
      // Sin localStorage, o con algo dañado: se sigue con lo que haya en memoria.
    }
    memoria ??= ejemplo
    return structuredClone(memoria)
  }
  const guardar = (datos) => {
    memoria = datos
    try {
      localStorage.setItem(clave, JSON.stringify(sinFotos(datos)))
      return null
    } catch {
      return new Error('La demostración se quedó sin espacio en este navegador. Prueba con menos fotos.')
    }
  }

  // Tiempo real: avisa a esta pestaña y, por BroadcastChannel, a las demás.
  const canales = new Set()
  const emisora = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(clave)
  const avisar = (cambio) => {
    for (const canal of canales) {
      for (const { filtro, alCambiar } of canal.oyentes) {
        if (filtro.table === cambio.table && (filtro.event === '*' || filtro.event === cambio.eventType)) alCambiar(cambio)
      }
    }
  }
  emisora?.addEventListener('message', ({ data }) => avisar(data))
  const publicar = (cambio) => {
    avisar(cambio)
    emisora?.postMessage(cambio)
  }

  const base = { leer, guardar, publicar }

  return {
    from: (tabla) => crearConsulta(base, tabla),
    rpc: crearRpc(base),
    auth: crearSesion(leer, claveCerrada),
    storage: { from: () => crearAlmacen() },
    functions: { invoke: (nombre, { body }) => invocarFuncion(base, nombre, body) },
    channel() {
      const canal = {
        oyentes: [],
        on(_tipo, filtro, alCambiar) {
          canal.oyentes.push({ filtro, alCambiar })
          return canal
        },
        subscribe(alConectar) {
          canales.add(canal)
          queueMicrotask(() => alConectar?.('SUBSCRIBED'))
          return canal
        },
      }
      return canal
    },
    removeChannel: async (canal) => void canales.delete(canal),
  }
}

// El panel de la muestra abre con la sesión del dueño ya iniciada. Si se cierra, vuelve a entrar
// con cualquier contraseña.
function crearSesion(leer, claveCerrada) {
  const oyentes = new Set()
  const dueno = () => {
    const { negocio_id, numero } = leer().usuarios_admin.find((usuario) => usuario.rol === 'dueño')
    return { id: 'demo-dueno', email: `${numero}.${negocio_id}@interno.local`, app_metadata: { rol: 'dueño', negocio_id } }
  }
  const sesion = () => (localStorage.getItem(claveCerrada) ? null : { user: dueno() })
  const avisar = (evento) => oyentes.forEach((alCambiar) => alCambiar(evento, sesion()))

  return {
    getSession: async () => ({ data: { session: sesion() }, error: null }),
    onAuthStateChange(alCambiar) {
      oyentes.add(alCambiar)
      return { data: { subscription: { unsubscribe: () => oyentes.delete(alCambiar) } } }
    },
    async signInWithPassword() {
      localStorage.removeItem(claveCerrada)
      avisar('SIGNED_IN')
      return { data: { user: dueno() }, error: null }
    },
    async signOut() {
      localStorage.setItem(claveCerrada, '1')
      avisar('SIGNED_OUT')
      return { error: null }
    },
    updateUser: async () => ({ data: {}, error: null }),
  }
}

// Las imágenes que se suben quedan como data URL dentro del propio producto.
const subidas = new Map()
function crearAlmacen() {
  return {
    upload: (ruta, archivo) =>
      new Promise((resolver) => {
        const lector = new FileReader()
        lector.onload = () => {
          subidas.set(ruta, lector.result)
          resolver({ data: { path: ruta }, error: null })
        }
        lector.onerror = () => resolver({ data: null, error: lector.error })
        lector.readAsDataURL(archivo)
      }),
    getPublicUrl: (ruta) => ({ data: { publicUrl: subidas.get(ruta) ?? '' } }),
    createSignedUrl: async () => ({ data: null, error: new Error('La demostración no guarda comprobantes.') }),
  }
}

async function invocarFuncion(base, nombre, cuerpo) {
  const usuarios = () => crearConsulta(base, 'usuarios_admin')
  if (nombre === 'crear-usuario-admin') {
    const { numero, nombre: nombreUsuario, rol } = cuerpo
    const datos = base.leer()
    if (datos.usuarios_admin.some((usuario) => usuario.numero === numero)) {
      return { data: { error: 'Ya existe un usuario con ese número en este negocio.' }, error: null }
    }
    const { error } = await usuarios().insert({
      numero,
      nombre: nombreUsuario,
      rol,
      activo: true,
      puede_pedidos: true,
      negocio_id: datos.usuarios_admin[0].negocio_id,
    })
    return { data: {}, error }
  }
  if (nombre === 'eliminar-usuario-admin') {
    const { error } = await usuarios().delete().eq('id', cuerpo.id)
    return { data: {}, error }
  }
  return { data: {}, error: null }
}
