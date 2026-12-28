import { generateSW } from 'workbox-build'
import { RAIZ, seccionDeArchivo, secciones } from './secciones.js'

// Service worker de cada panel de negocio (dist/<slug>/sw.js, scope /<slug>/admin): lo hace
// instalable y permite las notificaciones push. Los sitios públicos no registran ninguno.
//
// Cada uno guarda en caché solo los archivos de SU negocio, y su caché lleva su scope en el
// nombre, así que los paneles instalados en un mismo celular no se mezclan.
export function panelInstalable() {
  const archivosPorSlug = new Map()
  let dist

  return {
    name: 'gaman:panel-instalable',
    apply: 'build',
    configResolved(config) {
      dist = `${RAIZ}/${config.build.outDir}`
    },

    writeBundle(_opciones, paquete) {
      const trozos = Object.values(paquete).filter((archivo) => archivo.type === 'chunk')
      const porNombre = new Map(trozos.map((trozo) => [trozo.fileName, trozo]))

      const seccionesDe = (trozo) => new Set(trozo.moduleIds.map(seccionDeArchivo).filter(Boolean).map((s) => s.slug))

      for (const { slug, esNegocio } of secciones) {
        if (!esNegocio) continue
        const archivos = new Set()
        const agregar = (trozo) => {
          if (!trozo || archivos.has(trozo.fileName)) return
          archivos.add(trozo.fileName)
          trozo.viteMetadata?.importedCss.forEach((css) => archivos.add(css))
          trozo.viteMetadata?.importedAssets.forEach((recurso) => archivos.add(recurso))
          trozo.imports.forEach((nombre) => agregar(porNombre.get(nombre)))
        }
        // El código del negocio y la entrada común, con todo lo que importan. Las importaciones
        // diferidas de la entrada común no se siguen: son las demás secciones.
        for (const trozo of trozos) {
          const usadas = seccionesDe(trozo)
          if (usadas.has(slug) || trozo.moduleIds.some((id) => id.replaceAll('\\', '/') === `${RAIZ}/src/main.jsx`)) agregar(trozo)
        }
        archivosPorSlug.set(slug, archivos)
      }
    },

    async closeBundle() {
      await Promise.all(
        [...archivosPorSlug].map(async ([slug, archivos]) => {
          const { warnings } = await generateSW({
            swDest: `${dist}/${slug}/sw.js`,
            globDirectory: dist,
            globPatterns: [...archivos, `${slug}/admin/index.html`, `${slug}/*.{svg,webp,png,webmanifest}`],
            // sw.js vive en /<slug>/, así que las direcciones deben ir desde la raíz.
            modifyURLPrefix: { '': '/' },
            // Se instala y toma el control solo, para que un despliegue nuevo llegue al
            // administrador sin pasos extra (basta cerrar y volver a abrir la app).
            skipWaiting: true,
            clientsClaim: true,
            cleanupOutdatedCaches: true,
            // Solo el HTML del panel sirve de respaldo de navegación, y solo bajo /<slug>/admin.
            navigateFallback: `/${slug}/admin/index.html`,
            navigateFallbackAllowlist: [new RegExp(`^/${slug}/admin(/|$)`)],
            // Notificaciones push de pedidos nuevos (eventos push y notificationclick).
            importScripts: [`/${slug}/push-handler.js`],
            inlineWorkboxRuntime: true,
            sourcemap: false,
            // No se define runtimeCaching: las llamadas a Supabase (API, Auth, Realtime y
            // Storage) siempre van a la red, nunca a la caché.
          })
          warnings.forEach((aviso) => this.warn(`[${slug}] ${aviso}`))
        })
      )
    },
  }
}
