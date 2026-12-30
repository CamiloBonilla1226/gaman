// Horario del negocio (negocio_config.horario, ver useNegocioConfig.js). Cada día es
// { abre: 'HH:mm', cierra: 'HH:mm' }, o null si no atiende.
const DIAS = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado']

function minutosDesdeMedianoche(horaTexto) {
  const [horas, minutos] = horaTexto.split(':').map(Number)
  return horas * 60 + minutos
}

const DIA_EN_MINUTOS = 24 * 60

// Turno en el que se está atendiendo: { turno, faltan } (minutos para cerrar), o null. Un turno que
// cierra a la misma hora o antes de la que abre termina al día siguiente (6:00pm a 2:00am), así
// que también se mira el de ayer: a la 1:00am del domingo todavía se atiende el del sábado.
function turnoActual(horario, ahora) {
  const minutosAhora = ahora.getHours() * 60 + ahora.getMinutes()
  for (const diasAtras of [0, 1]) {
    const turno = horario[DIAS[(ahora.getDay() + 7 - diasAtras) % 7]]
    if (!turno?.abre || !turno?.cierra) continue
    const abre = minutosDesdeMedianoche(turno.abre)
    const cierra = minutosDesdeMedianoche(turno.cierra)
    const fin = cierra <= abre ? cierra + DIA_EN_MINUTOS : cierra
    const minutos = minutosAhora + diasAtras * DIA_EN_MINUTOS
    if (minutos >= abre && minutos < fin) return { turno, faltan: fin - minutos }
  }
  return null
}

// Orden de despliegue (lunes a domingo) y nombres, compartidos entre el formulario admin
// (FormularioNegocio.jsx) y la vista pública (SobreNosotros.jsx) para que ambos hablen de los
// mismos días con el mismo texto.
export const DIAS_ORDEN_SEMANA = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo']

export const ETIQUETA_DIA = {
  lunes: 'Lunes',
  martes: 'Martes',
  miercoles: 'Miércoles',
  jueves: 'Jueves',
  viernes: 'Viernes',
  sabado: 'Sábado',
  domingo: 'Domingo',
}

function formatearHora12(horaTexto) {
  const [horas, minutos] = horaTexto.split(':').map(Number)
  const periodo = horas >= 12 ? 'pm' : 'am'
  const hora12 = horas % 12 || 12
  return `${hora12}:${String(minutos).padStart(2, '0')}${periodo}`
}

// Agrupa los días que comparten exactamente el mismo horario (o los mismos días cerrados)
// en una sola línea, sin importar si son consecutivos — ej. lunes y miércoles con el mismo
// horario se juntan aunque martes tenga uno distinto en el medio: "Lunes, Miércoles ·
// 5:00pm - 1:00am" / "Martes, Jueves · Cerrado", en vez de una fila idéntica por cada día.
// Cada grupo aparece en el orden en que su horario se ve por primera vez en la semana
// (Map conserva el orden de inserción de sus claves), y dentro del grupo los días quedan en
// orden natural (DIAS_ORDEN_SEMANA), no en el orden en que se repite el horario.
export function agruparHorario(horario) {
  if (!horario) return []

  const diasPorClave = new Map()
  for (const dia of DIAS_ORDEN_SEMANA) {
    const valor = horario[dia]
    const clave = valor?.abre && valor?.cierra ? `${valor.abre}-${valor.cierra}` : 'cerrado'

    if (!diasPorClave.has(clave)) diasPorClave.set(clave, [])
    diasPorClave.get(clave).push(dia)
  }

  return Array.from(diasPorClave.entries()).map(([clave, dias]) => {
    const primerDia = horario[dias[0]]
    return {
      claves: dias,
      etiquetaDias: dias.map((dia) => ETIQUETA_DIA[dia]).join(', '),
      texto: clave === 'cerrado' ? 'Cerrado' : `${formatearHora12(primerDia.abre)} - ${formatearHora12(primerDia.cierra)}`,
    }
  })
}

const AVISO_CIERRE_MIN = 45

// "las 5:00pm", "la 1:00am".
const conArticulo = (horaTexto) => {
  const hora = formatearHora12(horaTexto)
  return `${hora.startsWith('1:') ? 'la' : 'las'} ${hora}`
}

// Estado que acompaña al nombre del negocio: { estado: 'abierto' | 'cerrado', texto, porCerrar }.
// Dice hasta qué hora se atiende, cuántos minutos quedan si falta poco, o cuándo vuelve a abrir.
// Devuelve null sin horario configurado.
export function detalleEstado(horario, ahora = new Date()) {
  if (!horario || Object.keys(horario).length === 0) return null

  const actual = turnoActual(horario, ahora)
  if (actual) {
    const porCerrar = actual.faltan <= AVISO_CIERRE_MIN
    const texto = porCerrar ? `Cerramos en ${actual.faltan} min` : `Hasta ${conArticulo(actual.turno.cierra)}`
    return { estado: 'abierto', texto, porCerrar }
  }

  const indiceHoy = ahora.getDay()
  const hoy = horario[DIAS[indiceHoy]]
  const minutosAhora = ahora.getHours() * 60 + ahora.getMinutes()
  if (hoy?.abre && hoy?.cierra && minutosAhora < minutosDesdeMedianoche(hoy.abre)) {
    return { estado: 'cerrado', texto: `Abrimos hoy a ${conArticulo(hoy.abre)}` }
  }

  for (let dias = 1; dias <= 7; dias++) {
    const clave = DIAS[(indiceHoy + dias) % 7]
    const siguiente = horario[clave]
    if (!siguiente?.abre || !siguiente?.cierra) continue
    const cuando = dias === 1 ? 'mañana' : `el ${ETIQUETA_DIA[clave].toLowerCase()}`
    return { estado: 'cerrado', texto: `Abrimos ${cuando} a ${conArticulo(siguiente.abre)}` }
  }
  return { estado: 'cerrado', texto: 'Por ahora no recibimos pedidos' }
}

export { DIAS }
