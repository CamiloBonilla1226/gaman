import { Contador } from '../comun/Contador'

// Grupo del detalle (opciones, sabores o adiciones). `nota` dice la regla a la derecha del título:
// "Obligatorio", "2 de 3"…
export function GrupoOpciones({ id, titulo, nota, completo = false, children }) {
  return (
    <fieldset className="b-grupo" id={id}>
      <legend>
        {titulo}
        {nota && <span className={`b-grupo__nota${completo ? ' b-grupo__nota--listo' : ''}`}>{nota}</span>}
      </legend>
      {children}
    </fieldset>
  )
}

function Textos({ nombre, detalle }) {
  return (
    <span className="b-opcion__textos">
      <span>{nombre}</span>
      {detalle && <small>{detalle}</small>}
    </span>
  )
}

// Se elige una sola: variantes, o el sabor cuando el producto lleva uno.
export function OpcionUnica({ grupo, nombre, detalle, precio, elegida, onElegir }) {
  return (
    <label className="b-opcion">
      <input type="radio" name={grupo} checked={elegida} onChange={onElegir} />
      <Textos nombre={nombre} detalle={detalle} />
      {precio && <span className="b-opcion__precio">{precio}</span>}
    </label>
  )
}

// Se puede repetir: sabores (varios) y adiciones.
export function OpcionRepetible({ nombre, detalle, veces, lleno, onCambiar }) {
  return (
    <div className={`b-opcion${veces > 0 ? ' b-opcion--elegida' : ''}`}>
      <Textos nombre={nombre} detalle={detalle} />
      <Contador valor={veces} nombre={nombre} lleno={lleno} onCambiar={onCambiar} />
    </div>
  )
}
