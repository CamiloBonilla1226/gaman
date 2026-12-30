import { crearClienteSupabase } from '../../../core/supabase'
import { negocioConfig } from '../config/negocio.config'

// Sesión propia de este negocio: entrar aquí no toca la sesión de los otros paneles.
export const supabase = crearClienteSupabase(`${negocioConfig.slug}-sesion`)
