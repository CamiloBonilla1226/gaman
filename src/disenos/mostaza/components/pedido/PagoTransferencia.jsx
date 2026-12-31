import { useEffect, useRef, useState } from 'react'
import { Icono } from '../comun/Icono'
import { descargarQr, valorParaCopiar } from '../../lib/mediosPago'
import { copiarAlPortapapeles } from '../../lib/portapapeles'
import { enPesos } from '../../lib/precios'

const AVISO_MS = 2500

// Estado que se borra solo: "Copiado", "QR listo".
function useAviso() {
  const [aviso, setAviso] = useState(null)
  useEffect(() => {
    if (!aviso) return undefined
    const espera = setTimeout(() => setAviso(null), AVISO_MS)
    return () => clearTimeout(espera)
  }, [aviso])
  return [aviso, setAviso]
}

// Datos para transferir: el medio (si hay varios), el número o la llave para copiar con un toque
// y el QR si el negocio lo subió. El comprobante no se sube aquí: se adjunta en WhatsApp.
export function PagoTransferencia({ medios, medio, onCambiarMedio, total }) {
  const { numero, titular, qr_url: qr, tipo_cuenta: tipoCuenta } = medio.datos
  const etiqueta = medio.conTipoCuenta ? `Cuenta de ${tipoCuenta?.toLowerCase() ?? 'ahorros'}` : medio.etiquetaNumero

  return (
    <div className="m-transferencia">
      {medios.length > 1 && (
        <div className="m-segmentos" role="group" aria-label="Medio de transferencia">
          {medios.map(({ clave, nombre }) => (
            <button key={clave} type="button" aria-pressed={clave === medio.clave} onClick={() => onCambiarMedio(clave)}>
              {nombre}
            </button>
          ))}
        </div>
      )}
      <p>
        Transfiere <strong>{enPesos(total)}</strong> a {medio.nombre}
        {titular?.trim() && `, a nombre de ${titular.trim()}`}.
      </p>
      <DatoCopiable key={medio.clave} etiqueta={etiqueta} valor={numero.trim()} copia={valorParaCopiar(medio, numero)} />
      {qr && <CodigoQr key={`qr-${medio.clave}`} url={qr} medio={medio.nombre} />}
    </div>
  )
}

function DatoCopiable({ etiqueta, valor, copia }) {
  const [aviso, setAviso] = useAviso()
  const botonRef = useRef(null)
  const copiar = async () =>
    setAviso((await copiarAlPortapapeles(copia, botonRef.current.parentElement)) ? 'Copiado' : 'Cópialo a mano')

  return (
    <button ref={botonRef} type="button" className="m-copiable" onClick={copiar} aria-label={`Copiar ${etiqueta}: ${valor}`}>
      <span>
        <small>{etiqueta}</small>
        <strong>{valor}</strong>
      </span>
      <span className="m-copiable__accion" aria-live="polite">
        <Icono nombre={aviso === 'Copiado' ? 'listo' : 'copiar'} tamano={18} /> {aviso ?? 'Copiar'}
      </span>
    </button>
  )
}

function CodigoQr({ url, medio }) {
  const [aviso, setAviso] = useAviso()
  const [bajando, setBajando] = useState(false)
  const descargar = async () => {
    setBajando(true)
    const resultado = await descargarQr(url, medio)
    setBajando(false)
    if (resultado !== 'cancelado') setAviso('QR listo')
  }

  return (
    <figure className="m-qr">
      <img src={url} alt={`Código QR para pagar con ${medio}`} loading="lazy" />
      <button type="button" className="m-boton m-boton--suave" onClick={descargar} disabled={bajando}>
        <Icono nombre="bajar" tamano={18} /> {bajando ? 'Preparando…' : (aviso ?? 'Descargar QR')}
      </button>
    </figure>
  )
}
