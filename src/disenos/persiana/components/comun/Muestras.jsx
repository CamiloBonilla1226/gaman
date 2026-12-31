// Los sabores de hoy, solo para leer (carta del local). Para elegirlos, ver SelectorSabores.jsx.
export function Muestras({ sabores }) {
  return (
    <ul className="p-sabores">
      {sabores.map(({ id, nombre }) => (
        <li key={id} className="p-sabor">
          {nombre}
        </li>
      ))}
    </ul>
  )
}
