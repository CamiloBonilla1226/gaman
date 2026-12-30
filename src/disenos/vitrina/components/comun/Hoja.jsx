import { useEffect, useRef, useState } from 'react'
import { useSwipeParaCerrar } from '../../hooks/useSwipeParaCerrar'
import { Icono } from './Icono'

// Panel sobre la página: en el celular sube desde abajo; en computador se centra o, con
// `lado="derecha"`, se pega a la derecha. Usa <dialog>, que ya deja el foco adentro, cierra con
// Escape y devuelve el foco al botón que la abrió.
//
// Queda montada con `abierta` en false para poder animar la salida: mientras se va, sigue
// mostrando lo último que tenía. `pie` queda fijo abajo; el resto se desplaza.
export function Hoja({ abierta, titulo, lado = 'centro', encabezado = null, pie = null, onCerrar, children }) {
  const dialogoRef = useRef(null)
  const [visto, setVisto] = useState({ children, pie, encabezado, titulo })
  if (abierta && (visto.children !== children || visto.pie !== pie || visto.encabezado !== encabezado)) {
    setVisto({ children, pie, encabezado, titulo })
  }
  const swipe = useSwipeParaCerrar(onCerrar)

  useEffect(() => {
    const dialogo = dialogoRef.current
    if (abierta && !dialogo.open) dialogo.showModal()
    if (!abierta && dialogo.open) dialogo.close()
  }, [abierta])

  return (
    <dialog
      ref={dialogoRef}
      className={`v-hoja v-hoja--${lado}`}
      aria-label={visto.titulo}
      style={swipe.estilo}
      onCancel={(evento) => {
        evento.preventDefault()
        onCerrar()
      }}
      // El fondo oscuro es parte del <dialog>: un toque que cae en él y no en su contenido cierra.
      onClick={(evento) => evento.target === evento.currentTarget && onCerrar()}
    >
      <div
        className="v-hoja__cuerpo"
        onTouchStart={swipe.onTouchStart}
        onTouchMove={swipe.onTouchMove}
        onTouchEnd={swipe.onTouchEnd}
      >
        {visto.encabezado}
        {visto.children}
      </div>
      {visto.pie && <div className="v-hoja__pie">{visto.pie}</div>}
      <button type="button" className="v-hoja__cerrar" onClick={onCerrar} aria-label="Cerrar">
        <Icono nombre="cerrar" />
      </button>
    </dialog>
  )
}

// Título fijo de una hoja sin foto. `onVolver` agrega la flecha para regresar al paso anterior.
export function EncabezadoHoja({ titulo, detalle, onVolver }) {
  return (
    <header className="v-hoja__encabezado">
      {onVolver && (
        <button type="button" className="v-boton-icono" onClick={onVolver} aria-label="Volver">
          <Icono nombre="atras" />
        </button>
      )}
      <h2>{titulo}</h2>
      {detalle && <span className="v-suave">{detalle}</span>}
    </header>
  )
}
