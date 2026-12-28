// Roles que viajan en app_metadata.rol del token (los escribe solo el servidor, nunca el
// usuario). La columna usuarios_admin.rol usa los mismos valores 'dueño' y 'empleado'.
export const ROL_DUENO = 'dueño'
export const ROL_EMPLEADO = 'empleado'
// Dueño de la plataforma (Gaman): solo entra al panel maestro.
export const ROL_SUPERADMIN = 'superadmin'

// Siempre app_metadata y nunca user_metadata: ese último lo puede reescribir el propio
// usuario desde el navegador.
export function rolDeSesion(session) {
  return session?.user?.app_metadata?.rol ?? null
}
