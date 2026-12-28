import { createClient } from '@supabase/supabase-js'

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
export const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Todas las secciones (negocios y panel maestro) usan el MISMO proyecto de Supabase con la
// anon key pública: lo que cada quien puede ver lo decide la RLS, no este código.
//
// Cada sección crea su cliente con su propia `claveSesion`. Es obligatorio: ahora todas viven
// en el mismo dominio y comparten localStorage, así que con la clave por defecto entrar al
// panel de un negocio cerraría (o reemplazaría) la sesión abierta en el de otro.
export function crearClienteSupabase(claveSesion) {
  if (!claveSesion) throw new Error('crearClienteSupabase necesita una clave de sesión propia de la sección.')
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Faltan las variables de entorno VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY. Revisa tu archivo .env.local (o las variables de entorno en Vercel).'
    )
  }
  return createClient(supabaseUrl, supabaseAnonKey, { auth: { storageKey: claveSesion } })
}
