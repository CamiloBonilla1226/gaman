import { useEffect, useState } from 'react'
import { supabaseAnonKey, supabaseUrl } from './supabase'

const ESPERA_MAXIMA_MS = 2500
const REVISION_MINIMA_MS = 60_000

// ¿El negocio está activo en Supabase (negocios.activo)? Ese interruptor lo mueve el panel
// maestro. Devuelve true, false, o null si no se pudo saber.
//
// Se pregunta SIN sesión a propósito: la política de lectura pública de `negocios` solo
// entrega los activos, así que "no llegó ninguna fila" significa desactivado. Con la sesión
// de un dueño la respuesta podría ser distinta.
export async function consultarNegocioActivo(negocioId) {
  try {
    const respuesta = await fetch(
      `${supabaseUrl}/rest/v1/negocios?select=id,activo&id=eq.${encodeURIComponent(negocioId)}`,
      { headers: { apikey: supabaseAnonKey }, cache: 'no-store' }
    )
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
    const filas = await respuesta.json()
    return filas.length > 0 && filas[0].activo !== false
  } catch (error) {
    console.warn('[core] No se pudo revisar si el negocio está activo:', error)
    return null
  }
}

// Estado para el enrutador: 'revisando' | 'activo' | 'inactivo'.
//
// Ante la duda se muestra el sitio: un error de red, o una respuesta que tarda más de
// ESPERA_MAXIMA_MS, no debe tumbar un negocio que sí está al día. Si la respuesta tardía dice
// que está desactivado, el aviso aparece en ese momento. Se vuelve a revisar al regresar a la
// pestaña, para que un panel que quedó abierto también se entere.
export function useNegocioActivo(negocioId) {
  const [estado, setEstado] = useState('revisando')

  useEffect(() => {
    let vigente = true
    let ultimaRevision = 0

    const revisar = async () => {
      ultimaRevision = Date.now()
      const activo = await consultarNegocioActivo(negocioId)
      if (!vigente) return
      setEstado((anterior) => {
        if (activo === null) return anterior === 'revisando' ? 'activo' : anterior
        return activo ? 'activo' : 'inactivo'
      })
    }
    const alVolver = () => {
      if (document.visibilityState === 'visible' && Date.now() - ultimaRevision > REVISION_MINIMA_MS) revisar()
    }

    revisar()
    const espera = setTimeout(() => setEstado((e) => (e === 'revisando' ? 'activo' : e)), ESPERA_MAXIMA_MS)
    document.addEventListener('visibilitychange', alVolver)
    return () => {
      vigente = false
      clearTimeout(espera)
      document.removeEventListener('visibilitychange', alVolver)
    }
  }, [negocioId])

  return estado
}
