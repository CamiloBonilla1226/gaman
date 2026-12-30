import { RAIZ, seccionDeArchivo } from './secciones.js'

const corta = (archivo) => archivo.replaceAll('\\', '/').split('?')[0].replace(`${RAIZ}/`, '')

// Hace cumplir la independencia entre secciones: si un negocio importa algo de otro negocio o
// del panel maestro, el proyecto no compila y el error dice qué archivo fue.
// Lo permitido: lo propio, src/core/, src/negocios/registro.js, src/disenos/registro.js y las librerías. src/core/
// tampoco puede importar de una sección; solo el enrutador, que es quien las carga.
export function fronteras() {
  return {
    name: 'gaman:fronteras',
    enforce: 'pre',
    async resolveId(id, importador, opciones) {
      if (!importador || importador.includes('node_modules') || importador.endsWith('.html')) return null
      const destino = await this.resolve(id, importador, { ...opciones, skipSelf: true })
      if (!destino || destino.external || destino.id.includes('node_modules')) return null

      const hacia = seccionDeArchivo(destino.id)
      const desde = seccionDeArchivo(importador)
      const desdeCore = corta(importador).startsWith('src/core/') && corta(importador) !== 'src/core/router.jsx'
      if (hacia && hacia !== desde && (desde || desdeCore)) {
        this.error(
          `${corta(importador)} no puede importar ${corta(destino.id)}: cada sección es independiente (ver CONVENCIONES.md).`
        )
      }
      return destino
    },
  }
}
