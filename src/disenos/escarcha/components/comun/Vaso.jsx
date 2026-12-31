import { useId } from 'react'
import { negocioConfig } from '../../config/negocio.config'
import { HIELO } from '../../lib/color'

// Cristalería de la barra, toda de frente y apoyada en la misma línea (y = 276).
// - cristal: la silueta. - lleno: la bebida. - escarcha: el hielo que asoma por encima del borde.
// - brillos: reflejos de la luz en el vidrio. - arriba y abajo: entre qué alturas se reparten los colores.
const FORMAS = {
  // Vaso corto de fondo grueso, para granizados.
  vaso: {
    cristal: 'M 38 104 L 162 104 L 152 268 Q 151 276 143 276 L 57 276 Q 49 276 48 268 Z',
    lleno: 'M 43 108 L 157 108 L 149 250 Q 148 256 142 256 L 58 256 Q 52 256 51 250 Z',
    escarcha: 'M 43 110 C 45 96 56 95 62 87 C 68 78 80 82 86 74 C 94 65 108 66 113 75 C 121 74 130 78 134 87 C 145 90 154 96 157 110 Z',
    brillos: ['M 45 116 L 52 246', 'M 150 122 L 143 226'],
    arriba: 84,
    abajo: 256,
    pitillos: [[116, 100, 138, 26], [124, 100, 148, 32]],
  },
  // Vaso largo, para mojitos, gin y bebidas sin alcohol.
  alto: {
    cristal: 'M 58 52 L 142 52 L 136 268 Q 135 276 128 276 L 72 276 Q 65 276 64 268 Z',
    lleno: 'M 62 72 L 138 72 L 133 254 Q 132 260 127 260 L 73 260 Q 68 260 67 254 Z',
    escarcha: 'M 62 74 C 66 62 78 66 82 58 C 90 50 102 54 106 60 C 114 54 128 60 138 74 Z',
    brillos: ['M 65 62 L 70 250', 'M 132 84 L 128 214'],
    arriba: 58,
    abajo: 260,
    pitillos: [[110, 70, 128, 8]],
  },
  // Copa abierta, para cocteles granizados.
  copa: {
    cristal: 'M 28 92 L 172 92 C 168 140 136 164 103 166 L 103 262 C 106 270 136 270 140 276 L 60 276 C 64 270 94 270 97 262 L 97 166 C 64 164 32 140 28 92 Z',
    lleno: 'M 34 97 L 166 97 C 160 138 132 159 100 160 C 68 159 40 138 34 97 Z',
    escarcha: 'M 36 99 C 44 86 58 88 66 79 C 76 68 92 72 100 66 C 110 66 124 72 132 80 C 144 84 158 88 164 99 Z',
    brillos: ['M 36 102 C 42 130 58 148 78 156', 'M 100 176 L 100 256'],
    arriba: 74,
    abajo: 160,
  },
  // Cerveza en botella: el color es el del vidrio.
  botella: {
    cristal: 'M 87 20 L 113 20 L 113 32 L 111 36 L 111 88 C 112 112 136 118 136 148 L 136 266 Q 136 276 126 276 L 74 276 Q 64 276 64 266 L 64 148 C 64 118 88 112 89 88 L 89 36 L 87 32 Z',
    lleno: 'M 89 36 L 111 36 L 111 88 C 112 112 136 118 136 148 L 136 266 Q 136 276 126 276 L 74 276 Q 64 276 64 266 L 64 148 C 64 118 88 112 89 88 Z',
    brillos: ['M 70 150 L 70 262', 'M 94 44 L 94 92', 'M 130 152 L 130 236'],
    arriba: 60,
    abajo: 276,
    etiqueta: [64, 172, 72, 58],
  },
  // Cerveza servida, con espuma: michelada, pinta o jarra.
  pinta: {
    cristal: 'M 44 50 L 156 50 C 156 104 146 150 142 268 Q 141 276 134 276 L 66 276 Q 59 276 58 268 C 54 150 44 104 44 50 Z',
    lleno: 'M 49 80 L 151 80 C 149 118 141 158 137 254 Q 136 262 130 262 L 70 262 Q 64 262 63 254 C 59 158 51 118 49 80 Z',
    espuma: 'M 48 84 C 46 62 50 50 62 52 C 66 40 82 40 88 48 C 96 38 112 40 116 48 C 124 40 138 44 140 54 C 150 54 154 64 152 84 Z',
    brillos: ['M 53 92 C 57 134 65 170 67 252', 'M 146 98 C 142 130 136 160 134 210'],
    arriba: 70,
    abajo: 262,
  },
  // Vaso bajo con hielo en cubos, para lo que se toma en las rocas.
  rocas: {
    cristal: 'M 42 128 L 158 128 L 150 268 Q 149 276 141 276 L 59 276 Q 51 276 50 268 Z',
    lleno: 'M 48 166 L 152 166 L 147 250 Q 146 256 140 256 L 60 256 Q 54 256 53 250 Z',
    cubos: ['M 64 150 L 104 142 L 112 180 L 72 188 Z', 'M 106 176 L 142 184 L 134 220 L 98 212 Z'],
    brillos: ['M 50 138 L 56 246', 'M 146 144 L 140 230'],
    arriba: 150,
    abajo: 256,
  },
  shot: {
    cristal: 'M 52 132 L 148 132 L 138 268 Q 137 276 129 276 L 71 276 Q 63 276 62 268 Z',
    lleno: 'M 57 148 L 143 148 L 136 240 Q 135 246 129 246 L 71 246 Q 65 246 64 240 Z',
    brillos: ['M 60 142 L 67 236', 'M 136 158 L 131 216'],
    arriba: 126,
    abajo: 246,
  },
}

// Balde de cervezas: tres cuellos que asoman del hielo.
const CUELLO = 'M -9 0 L 9 0 L 9 10 L 7.500 13 L 7.500 62 C 8 78 24 84 24 104 L 24 140 L -24 140 L -24 104 C -24 84 -8 78 -7.500 62 L -7.500 13 L -9 10 Z'
const BALDE = 'M 28 152 L 172 152 L 156 268 Q 155 276 147 276 L 53 276 Q 45 276 44 268 Z'

// Cada color ocupa su franja y se funde con la siguiente. Se pinta de abajo hacia arriba: lo primero
// que se elige va al fondo.
function franjas(colores) {
  const alto = 1 / colores.length
  const mezcla = alto * 0.42
  return colores.flatMap((color, indice) => [
    [indice * alto + (indice > 0 ? mezcla : 0), color ?? HIELO],
    [(indice + 1) * alto - (indice < colores.length - 1 ? mezcla : 0), color ?? HIELO],
  ])
}

const llevaBorde = (adiciones) => adiciones.some((nombre) => /borde|sal\b|chile|tajin|escarchad/i.test(nombre))
const SITIOS = [[84, 88], [112, 82], [98, 76], [128, 92], [70, 96], [100, 92]]

// Una bebida dibujada como se ve de noche: la luz sale de la barra, así que el color es intenso abajo
// y se apaga hacia arriba. `colores`: de abajo hacia arriba; un null es hielo sin pintar.
// `adiciones`: nombres de lo que se le suma. Es decorativo: el nombre siempre está escrito al lado.
export function Vaso({ forma = 'vaso', colores, adiciones = [], className = '' }) {
  const id = useId()
  const clases = `e-vaso e-vaso--${forma} ${className}`.trim()
  const enBalde = forma === 'balde'
  const { cristal, lleno, escarcha, espuma, cubos = [], brillos, arriba, abajo, pitillos = [], etiqueta } = enBalde ? { arriba: 40, abajo: 200 } : FORMAS[forma]
  // La sal va pegada al borde; lo demás flota en el hielo.
  const sueltas = adiciones.filter((nombre) => !llevaBorde([nombre])).slice(0, SITIOS.length)
  const [bordeIzquierdo, bordeAlto, bordeDerecho] = (cristal ?? '').match(/[\d.]+/g)?.map(Number).slice(0, 3) ?? []

  return (
    <svg className={clases} viewBox="0 0 200 280" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}s`} gradientUnits="userSpaceOnUse" x1="0" x2="6" y1={abajo} y2={arriba}>
          {franjas(colores).map(([donde, color], indice) => (
            <stop key={indice} className="e-vaso__color" offset={donde} style={{ stopColor: color }} />
          ))}
        </linearGradient>
        <linearGradient id={`${id}n`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={abajo} y2={arriba}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="0.22" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.3" stopColor="#0c1513" stopOpacity="0" />
          <stop offset="1" stopColor="#0c1513" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={`${id}v`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#0c1513" stopOpacity="0.5" />
          <stop offset="0.26" stopColor="#0c1513" stopOpacity="0" />
          <stop offset="0.7" stopColor="#0c1513" stopOpacity="0" />
          <stop offset="1" stopColor="#0c1513" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`${id}e`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ece8dc" stopOpacity="0.42" />
          <stop offset="0.7" stopColor="#ece8dc" stopOpacity="0.06" />
          <stop offset="1" stopColor="#0c1513" stopOpacity="0.4" />
        </linearGradient>
        <pattern id={`${id}h`} width="58" height="58" patternUnits="userSpaceOnUse">
          <image href={`${negocioConfig.base}/hielo.webp`} width="58" height="58" />
        </pattern>
      </defs>

      {enBalde ? (
        <>
          {[[62, 62, -9], [138, 62, 9], [100, 44, 0]].map(([x, y, giro]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${giro})`}>
              <path d={CUELLO} fill={colores[0] ?? HIELO} />
              <path d={CUELLO} fill={`url(#${id}v)`} />
              <path className="e-vaso__brillo" d="M -4 16 L -4 64" />
            </g>
          ))}
          <path className="e-vaso__balde" d={BALDE} />
          <path d={BALDE} fill={`url(#${id}v)`} />
          <path className="e-vaso__brillo" d="M 40 164 L 54 266" />
          <path className="e-vaso__filo" d="M 28 152 L 172 152" />
        </>
      ) : (
        <>
          {pitillos.map(([x1, y1, x2, y2]) => (
            <line key={x1} className="e-vaso__pitillo" x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
          <path className="e-vaso__cristal" d={cristal} />
          {[lleno, escarcha].filter(Boolean).map((trazo) => (
            <g key={trazo}>
              <path d={trazo} fill={`url(#${id}s)`} />
              {escarcha && <path className="e-vaso__hielo" d={trazo} fill={`url(#${id}h)`} />}
              <path d={trazo} fill={trazo === escarcha ? `url(#${id}e)` : `url(#${id}n)`} />
              <path d={trazo} fill={`url(#${id}v)`} />
            </g>
          ))}
          {cubos.map((trazo) => (
            <path key={trazo} className="e-vaso__cubo" d={trazo} />
          ))}
          {espuma && <path className="e-vaso__espuma" d={espuma} />}
          {etiqueta && <rect className="e-vaso__etiqueta" x={etiqueta[0]} y={etiqueta[1]} width={etiqueta[2]} height={etiqueta[3]} />}
          {brillos.map((trazo) => (
            <path key={trazo} className="e-vaso__brillo" d={trazo} />
          ))}
          {escarcha &&
            sueltas.map((nombre, indice) => (
              <circle key={indice} className="e-vaso__trozo" cx={SITIOS[indice][0]} cy={SITIOS[indice][1] - (forma === 'alto' ? 18 : 0)} r="5" />
            ))}
          {llevaBorde(adiciones) && <line className="e-vaso__sal" x1={bordeIzquierdo} x2={bordeDerecho} y1={bordeAlto} y2={bordeAlto} />}
        </>
      )}
    </svg>
  )
}
