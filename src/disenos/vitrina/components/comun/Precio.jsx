import { enPesos, precioTarjeta } from '../../lib/precios'

// Precio de un producto: "Desde $X" con variantes, y el anterior tachado si está en oferta.
export function Precio({ producto, enLocal = false }) {
  const { actual, anterior, desde } = precioTarjeta(producto, { enLocal })
  return (
    <span className="v-precio">
      {desde && <span className="v-precio__desde">Desde </span>}
      <span className={anterior ? 'v-precio__oferta' : undefined}>{enPesos(actual)}</span>
      {anterior && (
        <s>
          <span className="v-oculto">Antes </span>
          {enPesos(anterior)}
        </s>
      )}
    </span>
  )
}
