import { Contador } from '../comun/Contador'

// Grupo del detalle (opciones, sabores o adiciones). `nota` dice la regla a la derecha del título:
// "Obligatorio", "2 de 3"…
export function GrupoOpciones({ id, titulo, nota, children }) {
  return (
    <fieldset className="p-grupo" id={id}>
      <legend>
        {titulo}
        {nota && <span className="p-grupo__nota">{nota}</span>}
      </legend>
      {children}
    </fieldset>
  )
}

function Textos({ nombre, detalle }) {
  return (
    <span className="p-opcion__textos">
      <span>{nombre}</span>
      {detalle && <small>{detalle}</small>}
    </span>
  )
}

// Se elige una sola: las variantes que no son tamaños de una bebida.
export function OpcionUnica({ grupo, nombre, detalle, precio, elegida, onElegir }) {
  return (
    <label className="p-opcion">
      <input type="radio" name={grupo} checked={elegida} onChange={onElegir} />
      <Textos nombre={nombre} detalle={detalle} />
      {precio && <span className="p-opcion__precio">{precio}</span>}
    </label>
  )
}

// Se puede repetir: las adiciones.
export function OpcionRepetible({ nombre, detalle, veces, lleno, onCambiar }) {
  return (
    <div className={`p-opcion${veces > 0 ? ' p-opcion--elegida' : ''}`}>
      <Textos nombre={nombre} detalle={detalle} />
      <Contador valor={veces} nombre={nombre} lleno={lleno} onCambiar={onCambiar} />
    </div>
  )
}
