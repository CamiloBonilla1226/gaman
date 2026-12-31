import { enPesos, precioTarjeta } from '../../lib/precios'

// Precio de un producto: "Desde $X" con variantes, y el anterior tachado si está en oferta.
export function Precio({ producto, enLocal = false }) {
  const { actual, anterior, desde } = precioTarjeta(producto, { enLocal })
  return (
    <span className="p-precio">
      {desde && <span className="p-precio__desde">Desde </span>}
      <span className={anterior ? 'p-precio__oferta' : undefined}>{enPesos(actual)}</span>
      {anterior && (
        <s>
          <span className="p-oculto">Antes </span>
          {enPesos(anterior)}
        </s>
      )}
    </span>
  )
}
