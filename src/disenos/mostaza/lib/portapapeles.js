// Copia con la API del portapapeles y, si no está (navegador viejo, http o sin permiso), con el
// método clásico de seleccionar un texto oculto. Devuelve si se pudo copiar. `contenedor`: el
// texto oculto va ahí, porque dentro de un <dialog> abierto solo se puede seleccionar lo suyo.
export async function copiarAlPortapapeles(texto, contenedor = document.body) {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = texto
    area.readOnly = true
    area.style.cssText = 'position:fixed;opacity:0'
    contenedor.appendChild(area)
    area.select()
    area.setSelectionRange(0, texto.length)
    let copiado = false
    try {
      copiado = document.execCommand('copy')
    } catch {
      copiado = false
    }
    area.remove()
    return copiado
  }
}
