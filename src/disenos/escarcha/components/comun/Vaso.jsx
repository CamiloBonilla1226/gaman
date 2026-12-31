import { useId } from 'react'
import { negocioConfig } from '../../config/negocio.config'
import { HIELO } from '../../lib/color'

// Recipientes, todos de frente y apoyados en la misma línea (y = 276). `lleno`: hasta dónde llega
// el granizado, con su copete. `cristal`: el recipiente. `arriba` y `abajo`: entre qué alturas se
// reparten los colores.
const COPETE = 'C 60 66 66 60 74 60 C 80 48 94 44 104 50 C 114 44 128 48 132 60 C 140 60 145 66 148 74'
const FORMAS = {
  vaso: {
    lleno: `M 52 74 ${COPETE} L 137 262 Q 136 270 128 270 L 72 270 Q 64 270 63 262 Z`,
    cristal: 'M 46 72 L 154 72 L 142 264 Q 141 276 129 276 L 71 276 Q 59 276 58 264 Z',
    arriba: 50,
    abajo: 268,
    pitillo: [124, 66, 146, 0],
  },
  alto: {
    lleno: 'M 60 70 C 56 54 74 50 78 44 C 78 32 92 32 98 22 C 104 32 118 32 121 44 C 126 50 144 54 140 70 L 131 262 Q 130 270 122 270 L 78 270 Q 70 270 69 262 Z',
    cristal: 'M 54 68 L 146 68 L 136 264 Q 135 276 124 276 L 76 276 Q 65 276 64 264 Z',
    arriba: 24,
    abajo: 268,
    pitillo: [126, 60, 144, 4],
  },
  copa: {
    lleno: 'M 38 92 C 46 84 54 82 62 80 C 70 68 84 66 94 70 C 106 62 122 66 130 76 C 142 78 154 84 162 92 C 160 134 132 160 100 160 C 68 160 40 134 38 92 Z',
    cristal: 'M 32 90 L 168 90 C 166 138 138 166 104 167 L 104 258 C 104 266 138 266 140 276 L 60 276 C 62 266 96 266 96 258 L 96 167 C 62 166 34 138 32 90 Z',
    arriba: 68,
    abajo: 160,
    pitillo: null,
  },
  cono: {
    lleno: 'M 48 122 C 40 84 62 52 100 50 C 138 52 160 84 152 122 Z',
    cristal: 'M 46 118 L 154 118 L 104 272 Q 100 280 96 272 Z',
    arriba: 52,
    abajo: 124,
    pitillo: null,
  },
}

// Cada color ocupa su franja y se mezcla con la siguiente en el borde, como el jarabe en el hielo.
// Se pinta de abajo hacia arriba: lo primero que se elige va al fondo.
function franjas(colores) {
  const alto = 1 / colores.length
  const mezcla = alto * 0.22
  return colores.flatMap((color, indice) => [
    [indice * alto + (indice > 0 ? mezcla : 0), color ?? HIELO],
    [(indice + 1) * alto - (indice < colores.length - 1 ? mezcla : 0), color ?? HIELO],
  ])
}

const esSalsa = (nombre) => /leche|crema|arequipe|salsa|chamoy|miel/i.test(nombre)
const SITIOS = [[84, 60], [112, 56], [98, 46], [126, 66], [70, 68], [99, 64]]

function Encima({ adiciones, dy }) {
  const salsa = adiciones.some(esSalsa)
  const trozos = adiciones.filter((nombre) => !esSalsa(nombre)).slice(0, SITIOS.length)
  return (
    <g transform={`translate(0 ${dy})`}>
      {salsa && <path className="e-vaso__salsa" d="M 66 72 C 72 58 80 56 82 66 C 84 78 90 76 93 62 C 96 50 103 50 105 62 C 107 78 113 78 116 66 C 118 56 126 58 133 70" />}
      {trozos.map((nombre, indice) => (
        <circle key={indice} className={`e-vaso__trozo e-vaso__trozo--${indice % 3}`} cx={SITIOS[indice][0]} cy={SITIOS[indice][1]} r="6" />
      ))}
    </g>
  )
}

// Un vaso de granizado dibujado con los colores de sus sabores. `colores`: de abajo hacia arriba; un
// null es hielo sin pintar. `adiciones`: nombres de lo que lleva encima. Es decorativo: el nombre
// siempre está escrito al lado.
export function Vaso({ forma = 'vaso', colores, adiciones = [], className = '' }) {
  const id = useId()
  const { lleno, cristal, arriba, abajo, pitillo } = FORMAS[forma]
  return (
    <svg className={`e-vaso e-vaso--${forma} ${className}`.trim()} viewBox="0 0 200 280" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}s`} gradientUnits="userSpaceOnUse" x1="0" x2="6" y1={abajo} y2={arriba}>
          {franjas(colores).map(([donde, color], indice) => (
            <stop key={indice} offset={donde} style={{ stopColor: color }} />
          ))}
        </linearGradient>
        <linearGradient id={`${id}v`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0b1a24" stopOpacity="0.2" />
          <stop offset="0.2" stopColor="#0b1a24" stopOpacity="0" />
          <stop offset="0.72" stopColor="#0b1a24" stopOpacity="0" />
          <stop offset="1" stopColor="#0b1a24" stopOpacity="0.24" />
        </linearGradient>
        <linearGradient id={`${id}n`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={arriba} y2={arriba + (abajo - arriba) * 0.5}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <pattern id={`${id}h`} width="96" height="96" patternUnits="userSpaceOnUse">
          <image href={`${negocioConfig.base}/hielo.webp`} width="96" height="96" />
        </pattern>
      </defs>
      {pitillo && <line className="e-vaso__pitillo" x1={pitillo[0]} y1={pitillo[1]} x2={pitillo[2]} y2={pitillo[3]} />}
      {forma !== 'cono' && <path className="e-vaso__cristal" d={cristal} />}
      <path d={lleno} fill={`url(#${id}s)`} />
      <path d={lleno} fill={`url(#${id}n)`} />
      <path d={lleno} fill={`url(#${id}h)`} />
      <path d={lleno} fill={`url(#${id}v)`} />
      {forma === 'cono' && (
        <>
          <path className="e-vaso__papel" d={cristal} />
          <path className="e-vaso__doblez" d="M 118 118 L 154 118 L 104 272 Q 102 276 100 277 Z" />
        </>
      )}
      {forma === 'vaso' && <path className="e-vaso__brillo" d="M 61 84 L 70 84 L 77 258 L 70 258 Z" />}
      {forma === 'alto' && <path className="e-vaso__brillo" d="M 67 80 L 75 80 L 82 258 L 75 258 Z" />}
      {forma === 'copa' && <path className="e-vaso__brillo" d="M 44 98 L 52 98 C 54 122 64 140 78 150 C 58 142 46 122 44 98 Z" />}
      {adiciones.length > 0 && <Encima adiciones={adiciones} dy={forma === 'copa' ? 22 : forma === 'alto' ? -8 : forma === 'cono' ? 6 : 2} />}
    </svg>
  )
}
