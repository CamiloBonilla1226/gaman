import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname } from 'node:path'
import { RAIZ, paginaDeRuta, paginas, secciones } from './secciones.js'

const TIPOS = {
  '.webmanifest': 'application/manifest+json',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain',
}
// En estos archivos de publico/ se reemplazan %SLUG%, %NOMBRE% y %CARPETA% (la carpeta de la
// sección, ej. src/negocios/zero), igual que en los HTML.
const CON_SLUG = new Set(['.webmanifest', '.js'])

const conSlug = (texto, { slug, nombre, carpeta }) =>
  texto.replaceAll('%SLUG%', slug).replaceAll('%NOMBRE%', nombre).replaceAll('%CARPETA%', carpeta)

function leerHtml({ origen, seccion }) {
  // data-seccion activa los estilos de la sección (ver vite/estilosAislados.js).
  return conSlug(readFileSync(`${RAIZ}/${origen}`, 'utf8'), seccion).replace(/<html\b/, `<html data-seccion="${seccion.slug}"`)
}

function leerPublico(seccion, archivo) {
  const ruta = `${RAIZ}/${seccion.carpeta}/publico/${archivo}`
  return CON_SLUG.has(extname(archivo)) ? conSlug(readFileSync(ruta, 'utf8'), seccion) : readFileSync(ruta)
}

function archivosPublicos(seccion) {
  const carpeta = `${RAIZ}/${seccion.carpeta}/publico`
  if (!existsSync(carpeta)) return []
  return readdirSync(carpeta, { recursive: true })
    .map((archivo) => archivo.replaceAll('\\', '/'))
    .filter((archivo) => statSync(`${carpeta}/${archivo}`).isFile())
}

// Un HTML por sección (título, ícono, vista previa de WhatsApp y app instalable propios) y los
// archivos de <sección>/publico/ servidos en /<slug>/. Así cada negocio guarda todo en su
// carpeta y no hay archivos sueltos en la raíz del proyecto.
export function paginasPorSeccion() {
  const virtuales = new Map(paginas.map((pagina) => [`${RAIZ}/${pagina.salida}`, pagina]))

  return {
    name: 'gaman:paginas',
    enforce: 'pre',

    config: () => ({
      appType: 'custom',
      publicDir: false,
      build: { rolldownOptions: { input: [...virtuales.keys()] } },
      optimizeDeps: { entries: ['src/main.jsx', ...secciones.map((s) => `${s.carpeta}/**/*.jsx`)] },
      server: { watch: { ignored: ['Zero', 'parchaos', 'Parchaos', 'panel-maestro'].map((c) => `${RAIZ}/${c}/**`) } },
    }),

    // Los HTML de salida (zero/index.html...) no existen en disco: se leen de cada sección.
    resolveId: (id) => (virtuales.has(id.replaceAll('\\', '/')) ? id.replaceAll('\\', '/') : null),
    load(id) {
      const pagina = virtuales.get(id)
      if (!pagina) return null
      this.addWatchFile(`${RAIZ}/${pagina.origen}`)
      return leerHtml(pagina)
    },

    generateBundle() {
      for (const seccion of secciones) {
        for (const archivo of archivosPublicos(seccion)) {
          this.emitFile({ type: 'asset', fileName: `${seccion.slug}/${archivo}`, source: leerPublico(seccion, archivo) })
        }
      }
    },

    configureServer(servidor) {
      servidor.middlewares.use((req, res, next) => {
        const ruta = decodeURIComponent(req.url.split('?')[0])
        const [, slug, ...resto] = ruta.split('/')
        const seccion = secciones.find((s) => s.slug === slug)
        const archivo = resto.join('/')
        if (!seccion || !archivosPublicos(seccion).includes(archivo)) return next()
        res.setHeader('Content-Type', TIPOS[extname(archivo)] ?? 'application/octet-stream')
        res.setHeader('Cache-Control', 'no-cache')
        res.end(leerPublico(seccion, archivo))
      })
      servidor.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET' || !req.headers.accept?.includes('text/html')) return next()
        try {
          const pagina = paginaDeRuta(req.url.split('?')[0])
          res.statusCode = pagina.salida === '404.html' ? 404 : 200
          res.setHeader('Content-Type', 'text/html')
          res.end(await servidor.transformIndexHtml(`/${pagina.salida}`, leerHtml(pagina)))
        } catch (error) {
          next(error)
        }
      })
    },

    // `npm run preview`: las mismas reescrituras que hace Vercel con vercel.json.
    configurePreviewServer(servidor) {
      const dist = `${RAIZ}/${servidor.config.build.outDir}`
      servidor.middlewares.use((req, res, next) => {
        const ruta = decodeURIComponent(req.url.split('?')[0])
        if (ruta === '/maestro/sw.js') res.setHeader('Service-Worker-Allowed', '/maestro')
        const esArchivo = existsSync(dist + ruta) && statSync(dist + ruta).isFile()
        if (esArchivo || req.method !== 'GET') return next()
        const pagina = paginaDeRuta(ruta)
        res.statusCode = pagina.salida === '404.html' ? 404 : 200
        res.setHeader('Content-Type', 'text/html')
        res.end(readFileSync(`${dist}/${pagina.salida}`))
      })
    },
  }
}
