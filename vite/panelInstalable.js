import { generateSW } from 'workbox-build'
import { RAIZ, secciones } from './secciones.js'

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

      for (const { slug, carpeta, esNegocio } of secciones) {
        if (!esNegocio) continue
        const archivos = new Set()
        const recorrer = (trozo, seguirDiferidos) => {
          if (!trozo || archivos.has(trozo.fileName)) return
          archivos.add(trozo.fileName)
          trozo.viteMetadata?.importedCss.forEach((css) => archivos.add(css))
          trozo.viteMetadata?.importedAssets.forEach((recurso) => archivos.add(recurso))
          trozo.imports.forEach((nombre) => recorrer(porNombre.get(nombre), seguirDiferidos))
          if (seguirDiferidos) trozo.dynamicImports.forEach((nombre) => recorrer(porNombre.get(nombre), true))
        }
        // Primero el negocio completo; de la entrada común solo lo que siempre carga (sus
        // importaciones diferidas son las demás secciones).
        recorrer(trozos.find((t) => t.facadeModuleId?.replaceAll('\\', '/') === `${RAIZ}/${carpeta}/index.jsx`), true)
        trozos.filter((t) => t.isEntry).forEach((t) => {
          const ajeno = secciones.some((s) => s.slug !== slug && t.moduleIds.some((id) => id.replaceAll('\\', '/').startsWith(`${RAIZ}/${s.carpeta}/pwa`)))
          if (!ajeno) recorrer(t, false)
        })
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
