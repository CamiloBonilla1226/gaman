import { RAIZ } from './secciones.js'

const REAL = `${RAIZ}/src/core/supabase.js`
const DEMO = `${RAIZ}/src/disenos/_demo/cliente.js`

// Dentro de src/disenos/, importar core/supabase.js entrega el cliente de demostración: los
// datos quedan en el navegador y nada llega a Supabase. Se hace aquí y no en el código del
// diseño para que, al copiarlo a src/negocios/<slug>, use Supabase sin cambiar ni una línea.
export function datosDemo() {
  return {
    name: 'gaman:datos-demo',
    enforce: 'pre',
    async resolveId(id, importador, opciones) {
      if (!id.endsWith('core/supabase') || !importador?.replaceAll('\\', '/').startsWith(`${RAIZ}/src/disenos/`)) return null
      const destino = await this.resolve(id, importador, { ...opciones, skipSelf: true })
      return destino?.id.replaceAll('\\', '/') === REAL ? DEMO : destino
    },
  }
}
