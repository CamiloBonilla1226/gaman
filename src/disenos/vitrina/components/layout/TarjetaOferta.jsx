import { Icono } from '../comun/Icono'
import { montoDomicilioGratis, textoDomicilioGratis, TIPO_DOMICILIO_GRATIS } from '../../lib/tiposOferta'

// Oferta activa (solo puede haber una, ver useOfertas.js). La de domicilio gratis arma su texto
// con el monto configurado. Al tocarla baja al menú; sin `onClick` es solo la vista previa que
// muestra el formulario de ofertas del panel. Sin oferta (o sin título) no se muestra nada.
export function TarjetaOferta({ oferta, onClick }) {
  if (!oferta?.titulo?.trim()) return null

  const monto = montoDomicilioGratis(oferta)
  const { titulo, subtitulo } = monto ? textoDomicilioGratis(monto) : oferta
  const Etiqueta = onClick ? 'button' : 'div'

  return (
    <Etiqueta type={onClick && 'button'} className="v-oferta" onClick={onClick}>
      <span className="v-oferta__icono">
        <Icono nombre={oferta.tipo === TIPO_DOMICILIO_GRATIS ? 'moto' : 'etiqueta'} tamano={22} />
      </span>
      <span className="v-oferta__texto">
        <strong>{titulo}</strong>
        {subtitulo?.trim() && <span>{subtitulo}</span>}
      </span>
    </Etiqueta>
  )
}
