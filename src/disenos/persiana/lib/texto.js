// Normaliza para comparar texto de búsqueda sin sensibilidad a mayúsculas ni tildes (ej.
// "cerveza" debe encontrar "Cervéza" si alguien lo escribió así en el nombre del producto).
export function normalizarTexto(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
}

// Si el nombre o la descripción de un producto tienen una palabra que empieza así: "ron" encuentra
// "Ron añejo", no "Macarrones".
export function empiezaPalabra({ nombre, descripcion }, busqueda) {
  const texto = normalizarTexto(busqueda)
  return ` ${normalizarTexto(`${nombre} ${descripcion ?? ''}`).replace(/[^a-z0-9ñ%]+/g, ' ')}`.includes(` ${texto}`)
}
