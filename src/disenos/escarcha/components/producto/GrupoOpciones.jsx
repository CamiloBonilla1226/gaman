import { Contador } from '../comun/Contador'

// Grupo del detalle (opciones, sabores o adiciones). `nota` dice la regla a la derecha del título:
// "Obligatorio", "2 de 3"…
export function GrupoOpciones({ id, titulo, nota, completo = false, children }) {
  return (
    <fieldset className="e-grupo" id={id}>
      <legend>
        {titulo}
        {nota && <span className={`e-grupo__nota${completo ? ' e-grupo__nota--listo' : ''}`}>{nota}</span>}
      </legend>
      {children}
    </fieldset>
  )
}

function Textos({ nombre, detalle }) {
  return (
    <span className="e-opcion__textos">
      <span>{nombre}</span>
      {detalle && <small>{detalle}</small>}
    </span>
  )
}

// Se elige una sola: variantes, o el sabor cuando el producto lleva uno.
export function OpcionUnica({ grupo, nombre, detalle, precio, elegida, onElegir }) {
  return (
    <label className="e-opcion">
      <input type="radio" name={grupo} checked={elegida} onChange={onElegir} />
      <Textos nombre={nombre} detalle={detalle} />
      {precio && <span className="e-opcion__precio">{precio}</span>}
    </label>
  )
}

// Se puede repetir: sabores (varios) y adiciones.
export function OpcionRepetible({ nombre, detalle, veces, lleno, onCambiar }) {
  return (
    <div className={`e-opcion${veces > 0 ? ' e-opcion--elegida' : ''}`}>
      <Textos nombre={nombre} detalle={detalle} />
      <Contador valor={veces} nombre={nombre} lleno={lleno} onCambiar={onCambiar} />
    </div>
  )
}
