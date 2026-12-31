import { AvisoLegal } from '../comun/AvisoLegal'
import { Icono } from '../comun/Icono'
import { negocioConfig } from '../../config/negocio.config'
import { agruparHorario, DIAS } from '../../lib/horario'
import { enlaceMapa, enlaceRed } from '../../lib/redes'

const REDES = [['instagram', 'Instagram'], ['facebook', 'Facebook'], ['whatsapp', 'WhatsApp']]

// Dónde queda, a qué hora y las redes, todo de Admin → Negocio. Lo que el dueño no llenó no se
// muestra. Las formas de pago salen al pagar.
export function PieNegocio({ config }) {
  const { direccion, horario, redes_sociales: redes } = config ?? {}
  const horarios = agruparHorario(horario)
  const hoy = DIAS[new Date().getDay()]
  const enlaces = REDES.filter(([clave]) => redes?.[clave]?.trim()).map(([clave, nombre]) => ({ clave, nombre, url: enlaceRed(clave, redes[clave]) }))
  if (negocioConfig.whatsappContacto && !enlaces.some(({ clave }) => clave === 'whatsapp')) {
    enlaces.push({ clave: 'whatsapp', nombre: 'WhatsApp', url: `https://wa.me/${negocioConfig.whatsappContacto.replace(/\D/g, '')}` })
  }

  return (
    <footer className="p-ancho p-pie">
      {direccion?.trim() && (
        <a href={enlaceMapa(direccion)} target="_blank" rel="noreferrer" className="p-pie__lugar">
          <Icono nombre="lugar" tamano={22} />
          <span>
            <strong>{direccion}</strong>
            Cómo llegar
          </span>
        </a>
      )}
      {horarios.length > 0 && (
        <ul className="p-pie__horario" aria-label="Horario">
          {horarios.map((grupo) => (
            <li key={grupo.etiquetaDias} className={grupo.claves.includes(hoy) ? 'p-pie__hoy' : undefined}>
              <span>{grupo.etiquetaDias}</span>
              <span>{grupo.texto}</span>
            </li>
          ))}
        </ul>
      )}
      {enlaces.length > 0 && (
        <div className="p-pie__redes">
          {enlaces.map(({ clave, nombre, url }) => (
            <a key={clave} href={url} target="_blank" rel="noreferrer" className="p-enlace">
              <Icono nombre={clave} /> {nombre}
            </a>
          ))}
        </div>
      )}
      <AvisoLegal />
    </footer>
  )
}
