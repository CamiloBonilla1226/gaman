// Precio más bajo entre las variantes disponibles de un producto: se muestra como
// "Desde $X" antes de que el cliente elija una variante puntual.
export function precioMinimo(variantes) {
  return Math.min(...variantes.map((v) => v.precio))
}

// Variantes disponibles de un producto, en el orden que puso el dueño (useProductos.js las trae
// con cada producto). Con alguna, la tarjeta dice "Desde $X" y hay que elegir antes de agregar.
export function variantesDisponibles(producto) {
  return (producto.variantes_producto ?? []).filter((v) => v.disponible).sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0))
}
