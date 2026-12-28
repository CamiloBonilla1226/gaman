import { crearClienteSupabase } from '../../core/supabase'

// Misma base de datos que los negocios, con la anon key pública. Lo que este panel puede ver no
// lo decide este código sino Supabase: las funciones sa_* y las políticas "Superadmin ..."
// exigen rol superadmin en app_metadata.
export const supabase = crearClienteSupabase('panel-maestro-sesion')
