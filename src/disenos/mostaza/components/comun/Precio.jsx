import { enPesos, precioTarjeta } from '../../lib/precios'

// Precio de un producto: "Desde $X" con variantes, y el anterior tachado si está en oferta.
export function Precio({ producto, enLocal = false }) {
  const { actual, anterior, desde } = precioTarjeta(producto, { enLocal })
  return (
    <span className="m-precio">
      {desde && <span className="m-precio__desde">Desde </span>}
      <span className={anterior ? 'm-precio__oferta' : undefined}>{enPesos(actual)}</span>
      {anterior && (
        <s>
          <span className="m-oculto">Antes </span>
          {enPesos(anterior)}
        </s>
      )}
    </span>
  )
}
