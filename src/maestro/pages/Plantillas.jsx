import { useSearchParams } from 'react-router-dom'
import { useTitulo } from '../hooks/useTitulo'
import { plantillas, TIPOS, whatsappPlantilla } from '../lib/plantillas'
import { BotonCopiar, Encabezado } from '../components/ui'
import { IconoAbrir, IconoWhatsapp } from '../components/Iconos'

const TODAS = 'Todas'
const delTipo = (tipo) => (tipo === TODAS ? plantillas : plantillas.filter((p) => p.tipo === tipo))

// Diseños para ofrecerle a un negocio nuevo, cada uno con su muestra funcionando.
export default function Plantillas() {
  useTitulo('Plantillas')
  const [parametros, setParametros] = useSearchParams()
  const pedido = parametros.get('tipo')
  const tipo = TIPOS.includes(pedido) ? pedido : TODAS

  return (
    <>
      <Encabezado
        titulo="Plantillas"
        sub={<span>{plantillas.length} diseños para ofrecer, con datos de ejemplo</span>}
      />

      <div className="filtros plantillas__filtros" role="group" aria-label="Tipo de negocio">
        {[TODAS, ...TIPOS].map((t) => (
          <button
            key={t}
            type="button"
            className={`filtro ${t === tipo ? 'filtro--activo' : ''}`}
            aria-pressed={t === tipo}
            onClick={() => setParametros(t === TODAS ? {} : { tipo: t }, { replace: true })}
          >
            {t}<span className="cuenta">{delTipo(t).length}</span>
          </button>
        ))}
      </div>

      <div className="plantillas">
        {delTipo(tipo).map((p) => <Plantilla key={p.slug} plantilla={p} />)}
      </div>
    </>
  )
}

function Plantilla({ plantilla: p }) {
  return (
    <article className="plantilla">
      <div className="plantilla__vista">
        <Captura url={p.menu} imagen={p.capturaMenu} pie="Menú digital" nombre={p.nombre} />
        <Captura url={p.carta} imagen={p.capturaCarta} pie="Carta del local" nombre={p.nombre} />
      </div>

      <div className="plantilla__cuerpo">
        <div className="plantilla__tipo">{p.tipo}</div>
        <h2>{p.nombre}</h2>
        {p.resumen && <p className="plantilla__resumen">{p.resumen}</p>}
        <p className="plantilla__nota">{[p.fotos, `Ejemplo: ${p.ejemplo}`].filter(Boolean).join(' · ')}</p>
      </div>

      <div className="plantilla__acciones">
        <a className="boton boton--chico boton--whatsapp" href={whatsappPlantilla(p)} target="_blank" rel="noreferrer"><IconoWhatsapp />Enviar</a>
        <BotonCopiar texto={p.menu} />
        <a className="boton boton--chico boton--fantasma" href={p.admin} target="_blank" rel="noreferrer" aria-label={`Ver el panel del dueño de ${p.nombre}`}>Panel</a>
      </div>
    </article>
  )
}

function Captura({ url, imagen, pie, nombre }) {
  return (
    <a className="captura" href={url} target="_blank" rel="noreferrer" aria-label={`${pie} de ${nombre}`}>
      <span className="captura__marco">
        {imagen
          ? <img src={imagen} alt="" width="480" height="960" loading="lazy" decoding="async" />
          : <span className="captura__falta">Sin vista previa</span>}
      </span>
      <span className="captura__pie">{pie}<IconoAbrir /></span>
    </a>
  )
}
