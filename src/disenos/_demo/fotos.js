const archivos = import.meta.glob('./fotos/*.webp', { eager: true, query: '?url', import: 'default' })

// Nombre corto ("foto:burger") ↔ dirección del archivo. Se guarda el nombre porque la dirección
// cambia con cada compilación y los productos ya guardados se quedarían sin foto.
const porNombre = Object.fromEntries(
  Object.entries(archivos).map(([ruta, url]) => [`foto:${ruta.match(/([\w-]+)\.webp$/)[1]}`, url])
)
const porUrl = Object.fromEntries(Object.entries(porNombre).map(([nombre, url]) => [url, nombre]))

const cambiarFotos = (datos, tabla) =>
  Object.fromEntries(
    Object.entries(datos).map(([nombre, filas]) => [
      nombre,
      filas.map((fila) => (fila.imagen_url in tabla ? { ...fila, imagen_url: tabla[fila.imagen_url] } : fila)),
    ])
  )

export const conFotos = (datos) => cambiarFotos(datos, porNombre)
export const sinFotos = (datos) => cambiarFotos(datos, porUrl)
