import { crearAuth } from '../../../core/auth/crearAuth'
import { negocioConfig } from '../config/negocio.config'
import { desuscribirAlCerrarSesion } from '../lib/notificacionesPush'
import { PERMISOS_EMPLEADO } from '../lib/seccionesAdmin'
import { supabase } from '../lib/supabaseClient'

// Login de este negocio (número + contraseña). La lógica es común y vive en core/auth.
export const { AuthProvider, useAuth } = crearAuth({
  supabase,
  negocioId: negocioConfig.negocioId,
  permisos: PERMISOS_EMPLEADO,
  // Antes del signOut: borrar la fila de suscripciones_push necesita la sesión (RLS).
  alCerrarSesion: desuscribirAlCerrarSesion,
})
