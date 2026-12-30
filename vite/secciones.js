import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { disenos } from '../src/disenos/registro.js'
import { negocios } from '../src/negocios/registro.js'

export const RAIZ = resolve(import.meta.dirname, '..').replaceAll('\\', '/')

// Secciones del proyecto, armadas desde los registros de negocios y de diseños. `carpeta` es
// relativa a la raíz. La muestra de un diseño se compila igual que un negocio.
export const secciones = [
  { slug: 'gaman', nombre: 'Gaman', carpeta: 'src/gaman' },
  { slug: 'maestro', nombre: 'Panel maestro', carpeta: 'src/maestro' },
  ...negocios.map(({ slug, nombre }) => ({ slug, nombre, carpeta: `src/negocios/${slug}`, esNegocio: true })),
  ...disenos.map(({ slug, nombre, carpeta }) => ({ slug, nombre, carpeta: `src/disenos/${carpeta}`, esNegocio: true })),
].filter(({ slug, carpeta, esNegocio }) => {
  if (existsSync(`${RAIZ}/${carpeta}`)) return true
  if (esNegocio) throw new Error(`"${slug}" está en registro.js pero no existe la carpeta ${carpeta}.`)
  return false
})

// Página HTML → archivo de salida en dist/. La misma tabla la siguen las reescrituras de
// vercel.json: /<slug>/admin/* → /<slug>/admin/index.html y /<slug>/* → /<slug>/index.html.
export const paginas = secciones.flatMap((seccion) => {
  const html = `${seccion.carpeta}/html`
  if (seccion.slug === 'gaman') {
    return [
      { seccion, origen: `${html}/sitio.html`, salida: 'index.html' },
      // Vercel muestra 404.html en las rutas que no existen; el enrutador pinta el aviso.
      { seccion, origen: `${html}/sitio.html`, salida: '404.html' },
    ]
  }
  const lista = [{ seccion, origen: `${html}/sitio.html`, salida: `${seccion.slug}/index.html` }]
  if (seccion.esNegocio) lista.push({ seccion, origen: `${html}/admin.html`, salida: `${seccion.slug}/admin/index.html` })
  return lista
})

export function paginaDeRuta(ruta) {
  const [slug, sub] = ruta.split('/').filter(Boolean)
  if (!slug) return paginas.find((p) => p.salida === 'index.html')
  return (
    (sub === 'admin' && paginas.find((p) => p.salida === `${slug}/admin/index.html`)) ||
    paginas.find((p) => p.salida === `${slug}/index.html`) ||
    paginas.find((p) => p.salida === '404.html')
  )
}

// A qué sección pertenece un archivo del proyecto (null si es core, main, etc.).
export function seccionDeArchivo(archivo) {
  const ruta = archivo.replaceAll('\\', '/').split('?')[0]
  return secciones.find((s) => ruta.startsWith(`${RAIZ}/${s.carpeta}/`)) ?? null
}
