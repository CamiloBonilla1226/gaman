import { useRef, useState } from 'react'
import { Campo } from './Campo'
import { PagoEfectivo } from './PagoEfectivo'
import { PagoTransferencia } from './PagoTransferencia'

const VALIDACIONES = {
  nombre: (valor) => (valor.trim() ? null : 'Escribe tu nombre.'),
  telefono: (valor) => (/^\d{7,15}$/.test(valor.replace(/\D/g, '')) ? null : 'Escribe un número de celular válido.'),
  direccion: (valor) => (valor.trim() ? null : 'Escribe a dónde te lo llevamos.'),
}

// Datos de entrega y forma de pago. Los valores viven en Menu.jsx (`datos`), para que no se
// pierdan si el cliente vuelve al pedido a cambiar algo. "Transferencia" solo aparece si el
// negocio activó algún medio en Admin → Negocio. El botón de enviar está en el pie de la hoja y
// se une al formulario por su id. `aviso`: si el negocio está cerrado, cuándo abre.
export function DatosEntrega({ id, datos, onCambiar, medios, total, aviso, errorEnvio, onEnviar }) {
  const [errores, setErrores] = useState({})
  const formularioRef = useRef(null)
  const esTransferencia = datos.pago === 'transferencia' && medios.length > 0
  const medio = medios.find(({ clave }) => clave === datos.medio) ?? medios[0]

  const campo = (nombre) => ({
    nombre,
    value: datos[nombre],
    error: errores[nombre],
    onChange: (evento) => {
      onCambiar({ [nombre]: evento.target.value })
      if (errores[nombre]) setErrores((actual) => ({ ...actual, [nombre]: null }))
    },
  })

  const enviar = (evento) => {
    evento.preventDefault()
    const nuevos = Object.fromEntries(Object.entries(VALIDACIONES).map(([nombre, validar]) => [nombre, validar(datos[nombre])]))
    setErrores(nuevos)
    const primero = Object.keys(nuevos).find((nombre) => nuevos[nombre])
    if (primero) formularioRef.current.elements[primero].focus()
    else onEnviar(esTransferencia ? medio : null)
  }

  return (
    <form id={id} className="e-datos" onSubmit={enviar} noValidate ref={formularioRef}>
      {aviso && (
        <p className="e-aviso" role="status">
          {aviso}
        </p>
      )}
      <Campo {...campo('nombre')} etiqueta="Nombre" type="text" maxLength={80} autoComplete="name" />
      <Campo {...campo('telefono')} etiqueta="Celular" type="tel" inputMode="tel" maxLength={15} autoComplete="tel" />
      <Campo {...campo('direccion')} etiqueta="Dirección de entrega" type="text" maxLength={160} autoComplete="street-address" placeholder="Calle, número y barrio" />

      <label className="e-recordar">
        <input type="checkbox" checked={datos.recordar} onChange={(evento) => onCambiar({ recordar: evento.target.checked })} />
        <span>
          Recordar mis datos <small>Quedan solo en este celular</small>
        </span>
      </label>

      <fieldset className="e-pagos">
        <legend>Forma de pago</legend>
        <label className="e-pago">
          <input type="radio" name="pago" checked={!esTransferencia} onChange={() => onCambiar({ pago: 'efectivo' })} />
          <span>
            <strong>Efectivo</strong>
            <small>Pagas al recibir</small>
          </span>
        </label>
        {medios.length > 0 && (
          <label className="e-pago">
            <input type="radio" name="pago" checked={esTransferencia} onChange={() => onCambiar({ pago: 'transferencia' })} />
            <span>
              <strong>Transferencia</strong>
              <small>{medios.map(({ nombre }) => nombre).join(', ')}</small>
            </span>
          </label>
        )}
      </fieldset>

      {!esTransferencia && <PagoEfectivo total={total} billete={datos.billete} onCambiar={(billete) => onCambiar({ billete })} />}
      {esTransferencia && <PagoTransferencia medios={medios} medio={medio} onCambiarMedio={(clave) => onCambiar({ medio: clave })} total={total} />}

      {errorEnvio && (
        <p className="e-error" role="alert">
          {errorEnvio}
        </p>
      )}
      <p className="e-suave e-datos__nota">
        Quien recibe debe ser mayor de edad y tener su documento a la mano.{' '}
        {esTransferencia
          ? 'Se abre WhatsApp con tu pedido escrito. Envía el mensaje y adjunta la captura del comprobante.'
          : 'Se abre WhatsApp con tu pedido escrito, solo falta que lo envíes.'}
      </p>
    </form>
  )
}
