import { lazy, Suspense } from 'react'
import { disenos } from '../disenos/registro'
import { negocios } from '../negocios/registro'
import { NoEncontrada, PanelSuspendido, SeccionConError, SitioNoDisponible } from '../gaman/Avisos'
import { LimiteErrores } from './LimiteErrores'
import { useNegocioActivo } from './useNegocioActivo'

// Decide qué sección mostrar según la primera parte de la ruta y descarga solo su código.
//
// Cada sección monta su propio <BrowserRouter basename="/<slug>">, así que por dentro sigue
// usando sus rutas de siempre ("/admin/pedidos") sin saber en qué carpeta vive. Pasar de una
// sección a otra es una carga de página normal: nada de una queda vivo en la otra.
const cargarNegocio = import.meta.glob('../negocios/*/index.jsx')
const cargarDiseno = import.meta.glob('../disenos/*/index.jsx')
const cargarMaestro = import.meta.glob('../maestro/index.jsx')['../maestro/index.jsx']

const Gaman = lazy(() => import('../gaman'))

function Seccion({ id, nombre, cargando, children }) {
  return (
    <LimiteErrores seccion={id} alternativa={<SeccionConError nombre={nombre} />}>
      <Suspense fallback={cargando}>{children}</Suspense>
    </LimiteErrores>
  )
}

function Negocio({ negocio, Contenido, cargando }) {
  const estado = useNegocioActivo(negocio.negocioId)

  if (estado === 'revisando') return cargando
  if (estado === 'inactivo') {
    const enPanel = /^\/[^/]+\/admin(\/|$)/.test(window.location.pathname)
    return enPanel ? <PanelSuspendido nombre={negocio.nombre} /> : <SitioNoDisponible nombre={negocio.nombre} />
  }
  return <Contenido />
}

// Muestra de un diseño (/diseno-vitrina): un negocio de ejemplo que no existe en Supabase, así
// que no hay que revisar si está activo.
function resolverDiseno({ slug, carpeta, nombre }, cargando) {
  const Contenido = lazy(cargarDiseno[`../disenos/${carpeta}/index.jsx`])
  return <Seccion id={slug} nombre={nombre} cargando={cargando}><Contenido /></Seccion>
}

function resolver(cargando) {
  const { pathname, search, hash } = window.location
  const primera = pathname.split('/')[1]

  if (!primera) return <Seccion id="gaman" nombre="Gaman" cargando={cargando}><Gaman /></Seccion>

  if (primera === 'maestro' && cargarMaestro) {
    const Maestro = lazy(cargarMaestro)
    return <Seccion id="maestro" nombre="el panel maestro" cargando={cargando}><Maestro /></Seccion>
  }

  const buscada = primera.toLowerCase()
  const diseno = disenos.find((d) => d.slug === buscada)
  if (diseno) return resolverDiseno(diseno, cargando)

  const negocio = negocios.find((n) => n.slug === buscada || n.alias?.includes(buscada))
  if (!negocio) return <NoEncontrada />

  // Alias o mayúsculas ("/Zero"): se corrige la dirección, porque el basename es exacto.
  if (primera !== negocio.slug) {
    window.location.replace(`/${negocio.slug}${pathname.slice(primera.length + 1)}${search}${hash}`)
    return cargando
  }

  const cargar = cargarNegocio[`../negocios/${negocio.slug}/index.jsx`]
  // Se pide ya, sin esperar la respuesta de si está activo, para no sumar los dos tiempos.
  // Si la descarga falla, el error lo recibe lazy() y lo muestra el Error Boundary.
  const descarga = cargar ? cargar() : Promise.reject(new Error(`Falta src/negocios/${negocio.slug}/index.jsx`))
  descarga.catch(() => {})
  const Contenido = lazy(() => descarga)
  return (
    <Seccion id={negocio.slug} nombre={negocio.nombre} cargando={cargando}>
      <Negocio negocio={negocio} Contenido={Contenido} cargando={cargando} />
    </Seccion>
  )
}

// `cargando`: lo que se ve mientras baja la sección (la pantalla de carga de su propio HTML).
// Se resuelve una sola vez por carga de página, fuera de React.
export function crearRutas(cargando) {
  const contenido = resolver(cargando)
  return function Rutas() {
    return contenido
  }
}
