import { negocioConfig } from '../../config/negocio.config'
import { useAhora } from '../../hooks/useAhora'
import { detalleEstado } from '../../lib/horario'

// Logo, nombre y si está atendiendo (con la hora de cierre o de la próxima apertura). Sin horario
// configurado no se muestra el estado. `detalle` reemplaza al estado en la carta del local.
export function Encabezado({ horario, detalle = null, children }) {
  const ahora = useAhora()
  const estado = detalle ? null : detalleEstado(horario, ahora)

  return (
    <header className="v-encabezado">
      <img src={negocioConfig.logo} alt="" className="v-encabezado__logo" width="48" height="48" />
      <div className="v-encabezado__textos">
        <span className="v-encabezado__nombre">{negocioConfig.nombre}</span>
        {detalle && <span className="v-suave">{detalle}</span>}
        {estado && (
          <span className={`v-estado v-estado--${estado.estado}`}>
            <strong>{estado.estado === 'abierto' ? 'Abierto' : 'Cerrado'}</strong> · {estado.texto}
          </span>
        )}
      </div>
      {children}
    </header>
  )
}
