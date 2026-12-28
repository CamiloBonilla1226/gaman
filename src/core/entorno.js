// Variables de Supabase. Van aparte de supabase.js para que el enrutador (que está en todas las
// páginas) pueda usarlas sin descargar la librería completa de Supabase.
export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
export const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
