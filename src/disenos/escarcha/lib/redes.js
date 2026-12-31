// El dueño puede guardar en redes_sociales un enlace completo o solo el usuario o el número. Sin
// http se arma el enlace de cada red, para que nunca quede uno roto.
export function enlaceRed(clave, valor) {
  const texto = valor.trim()
  if (/^https?:\/\//i.test(texto)) return texto
  if (clave === 'whatsapp') {
    const digitos = texto.replace(/\D/g, '')
    return `https://wa.me/${digitos.length === 10 ? `57${digitos}` : digitos}`
  }
  const usuario = texto.replace(/^@/, '')
  return clave === 'instagram' ? `https://instagram.com/${usuario}` : `https://facebook.com/${usuario}`
}

export const enlaceMapa = (direccion) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion)}`
