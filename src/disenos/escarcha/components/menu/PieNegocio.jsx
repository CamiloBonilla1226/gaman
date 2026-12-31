import { AvisoLegal } from '../comun/AvisoLegal'
import { Icono } from '../comun/Icono'
import { negocioConfig } from '../../config/negocio.config'
import { agruparHorario, DIAS } from '../../lib/horario'
import { mediosDisponibles } from '../../lib/mediosPago'
import { enlaceMapa, enlaceRed } from '../../lib/redes'

const REDES = [['instagram', 'Instagram'], ['facebook', 'Facebook'], ['whatsapp', 'WhatsApp']]

// Datos del local al final del menú, todos de Admin → Negocio. Lo que el dueño no llenó no se
// muestra. Los números para transferir salen al pagar, junto al total.
export function PieNegocio({ config }) {
  const { direccion, horario, redes_sociales: redes, datos_pago: datosPago } = config ?? {}
  const horarios = agruparHorario(horario)
  const hoy = DIAS[new Date().getDay()]
  const conEnlace = REDES.filter(([clave]) => redes?.[clave]?.trim())
  const pagos = ['Efectivo', ...mediosDisponibles(datosPago).map((medio) => medio.nombre)]

  return (
    <footer className="e-pie">
      <div className="e-ancho e-pie__contenido">
        <div className="e-pie__marca">
          <img src={negocioConfig.logo} alt="" width="44" height="44" loading="lazy" />
          <strong>{negocioConfig.nombre}</strong>
        </div>

        {horarios.length > 0 && (
          <section>
            <h2>Horario</h2>
            <ul className="e-pie__horario">
              {horarios.map((grupo) => (
                <li key={grupo.etiquetaDias} className={grupo.claves.includes(hoy) ? 'e-pie__hoy' : undefined}>
                  <span>{grupo.etiquetaDias}</span>
                  <span>{grupo.texto}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {direccion?.trim() && (
          <section>
            <h2>Dónde estamos</h2>
            <p>{direccion}</p>
            <a href={enlaceMapa(direccion)} target="_blank" rel="noreferrer" className="e-enlace">
              Cómo llegar
            </a>
          </section>
        )}

        <section>
          <h2>Formas de pago</h2>
          <p>{new Intl.ListFormat('es', { type: 'conjunction' }).format(pagos)}</p>
        </section>

        {(conEnlace.length > 0 || negocioConfig.whatsappContacto) && (
          <section className="e-pie__redes">
            <h2>Escríbenos</h2>
            {negocioConfig.whatsappContacto && (
              <a href={`https://wa.me/${negocioConfig.whatsappContacto.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="e-enlace">
                <Icono nombre="whatsapp" /> WhatsApp
              </a>
            )}
            {conEnlace
              .filter(([clave]) => clave !== 'whatsapp' || !negocioConfig.whatsappContacto)
              .map(([clave, nombre]) => (
                <a key={clave} href={enlaceRed(clave, redes[clave])} target="_blank" rel="noreferrer" className="e-enlace">
                  <Icono nombre={clave} /> {nombre}
                </a>
              ))}
          </section>
        )}
        <AvisoLegal />
      </div>
    </footer>
  )
}
