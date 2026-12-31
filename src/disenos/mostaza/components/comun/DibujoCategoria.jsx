import { IconoCategoria } from '../inicio/IconoCategoria'
import { normalizarTexto } from '../../lib/texto'

// Dibujos de las categorías de comidas rápidas. Cada uno es de línea fina y lleva un solo trazo del
// color de la marca (`m-dibujo__hilo`): la salsa de la hamburguesa, el pitillo, el queso de la pizza…
// Orden: el nombre de la categoría manda; el primero que coincide gana.
const DIBUJOS = [
  [
    /\bcombos?\b|promo/,
    'M28 15h13l-1.500 20h-10zM5 26c0-5 4.500-8 10-8s10 3 10 8zM5 33h20a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM4 42h40',
    'M34.500 15l1.500-8h5M4.500 29.500q2.600-2.500 5.200 0t5.200 0 5.200 0 5.200 0',
  ],
  [/perro|hot ?dog|salchi/, 'M13 18h22a6 6 0 0 1 0 12H13a6 6 0 0 1 0-12ZM9 13.500c1-2.500 3-3.500 6-3.500h18c3 0 5 1 6 3.500M9 34.500c1 2.500 3 3.500 6 3.500h18c3 0 5-1 6-3.500', 'M12 24q3-5 6 0t6 0 6 0 6 0'],
  [/hamburg|burger|sandwich|sanduche/, 'M9 21c0-7 6.500-11 15-11s15 4 15 11zM9 32h30v1a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5z', 'M8 26.500q4-4 8 0t8 0 8 0 8 0'],
  [/pizza/, 'M24 42 7.500 13c10-5 23-5 33 0zM20.500 28a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM28 31.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z', 'M10.500 18.500q3.400 3 6.700 0t6.700 0 6.700 0 6.700 0'],
  [/taco|burrito|mexican|quesadilla/, 'M5 36C5 24 13 15 24 15s19 9 19 21zM10 21l1-5 5 1 3-5 5 2.500 5-2.500 3 5 5-1 1 5', 'M11 30q3.200-4 6.500 0t6.500 0 6.500 0 6.500 0'],
  [/pollo|alita|broaster|presa/, 'M29 8c7 0 11 4.500 11 11 0 8.500-7.500 13-14 13-3 0-4.500 0-6 1.500L16.500 30c1.500-1.500 1.500-3 1.500-6 0-7 3.500-16 11-16ZM18 32l-4.500 4.500M16.500 30.500 12 35a3 3 0 1 0-3.500 3.500 3 3 0 1 0 5-2', 'M24 21c0-4 2-7 5.500-7.500'],
  [/papa|acompan|picar|entrada|porcion|snack/, 'M11 22l3.500 19h19L37 22c-5 4-21 4-26 0ZM15 23.500V12h4.500M24 9.500h4.500V25M28.500 14H33v9.500', 'M19.500 25V7H24v18'],
  [/salsa|adicion|extra|topping/, 'M21 6h6l1.500 8h-9zM16 20a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v19a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3z', 'M16 28.500q2.700-4 5.300 0t5.300 0 5.400 0'],
  [/bebida|gaseosa|jugo|limonada|malteada|refresco|cerveza|soda/, 'M11.500 16h25M14 16l2 25h16l2-25M15 26h18', 'M25 16l2-10h7'],
  [/postre|helado|dulce/, 'M7 23 33 11a7 7 0 0 1 8 7v5zM7 23v17h34V23', 'M7 31.500q4.250-4 8.500 0t8.500 0 8.500 0 8.500 0'],
]

// Para lo que no está en la lista: el ícono que eligió el dueño o, si no eligió, un plato.
const PLATO = ['M24 40a16 16 0 1 0 0-32 16 16 0 0 0 0 32Z', 'M15 24q2.250-4 4.500 0t4.500 0 4.500 0 4.500 0']

export function DibujoCategoria({ nombre, icono }) {
  const texto = normalizarTexto(nombre)
  const propio = DIBUJOS.find(([patron]) => patron.test(texto))?.slice(1)
  if (!propio && icono) return <IconoCategoria clave={icono} tamano={40} />
  const [linea, hilo] = propio ?? PLATO
  return (
    <svg className="m-dibujo" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d={linea} />
      <path d={hilo} className="m-dibujo__hilo" />
    </svg>
  )
}
