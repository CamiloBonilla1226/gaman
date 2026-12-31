import { useState } from 'react'

// Foto de un producto con su espacio reservado, para que nada salte al cargar. Sin foto (o si no
// se pudo cargar) queda un fondo de la marca con la inicial del nombre. Es decorativa: el nombre
// siempre está escrito al lado.
export function Foto({ src, nombre, prioridad = false, className = '' }) {
  const [estado, setEstado] = useState({ src, cargada: false, fallo: false })
  if (estado.src !== src) setEstado({ src, cargada: false, fallo: false })

  const visible = src && !estado.fallo
  return (
    <span className={`e-foto${visible ? '' : ' e-foto--vacia'} ${className}`.trim()} aria-hidden="true">
      {visible ? (
        <img
          src={src}
          alt=""
          loading={prioridad ? 'eager' : 'lazy'}
          decoding="async"
          className={estado.cargada ? 'e-foto__imagen e-foto__imagen--lista' : 'e-foto__imagen'}
          onLoad={() => setEstado((actual) => ({ ...actual, cargada: true }))}
          onError={() => setEstado((actual) => ({ ...actual, fallo: true }))}
        />
      ) : (
        nombre?.trim().charAt(0).toUpperCase()
      )}
    </span>
  )
}
