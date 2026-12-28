const NECESARIAS = ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY', 'VITE_VAPID_PUBLIC_KEY']

// Vite copia las variables VITE_ dentro de los archivos al compilar. Si falta una, el proyecto
// compilaría igual y se publicaría roto; por eso aquí se detiene. Solo muestra nombres, nunca valores.
export function variables() {
  return {
    name: 'gaman:variables',
    apply: 'build',
    configResolved({ env }) {
      const faltan = NECESARIAS.filter((nombre) => !env[nombre]?.trim())
      if (!faltan.length) return
      const parecidas = Object.keys(process.env).filter((nombre) => /SUPABASE|VAPID/i.test(nombre))
      throw new Error(
        `Faltan variables de entorno: ${faltan.join(', ')}. Agrégalas en .env.local o en Vercel ` +
          `(entorno Production) y vuelve a compilar. Relacionadas que sí existen: ${parecidas.join(', ') || 'ninguna'}.`
      )
    },
  }
}
