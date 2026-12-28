import { existsSync } from 'node:fs'
import { loadEnv } from 'vite'
import { RAIZ } from './secciones.js'

// Corre las funciones de /api dentro de `npm run dev`, con la misma forma (req, res) que usa
// Vercel, para probar "crear dueño" y "restablecer contraseña" sin instalar nada más. En
// producción las publica Vercel y este archivo no interviene.
export function apiLocal() {
  return {
    name: 'gaman:api-local',
    apply: 'serve',
    configureServer(servidor) {
      // Sin prefijo: la service_role solo entra a este proceso de Node, nunca al navegador.
      const entorno = loadEnv(servidor.config.mode, RAIZ, '')
      for (const clave of ['VITE_SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY']) process.env[clave] ??= entorno[clave]

      servidor.middlewares.use('/api', async (req, res) => {
        res.status = (codigo) => Object.assign(res, { statusCode: codigo })
        res.json = (datos) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(datos))
        }
        const nombre = req.url.split('?')[0].slice(1)
        if (!/^[a-z-]+$/.test(nombre) || !existsSync(`${RAIZ}/api/${nombre}.js`)) {
          return res.status(404).json({ error: 'Esa función no existe.' })
        }
        try {
          let cuerpo = ''
          for await (const parte of req) cuerpo += parte
          req.body = cuerpo ? JSON.parse(cuerpo) : {}
          const { default: funcion } = await servidor.ssrLoadModule(`/api/${nombre}.js`)
          await funcion(req, res)
        } catch (error) {
          res.status(500).json({ error: error.message })
        }
      })
    },
  }
}
