// Dibujos de plantilla, como los que se pintan con aerosol en la calle: solo el contorno y cortes
// ("puentes") donde el cartón sostiene la figura. Todos caben en 100 × 138 y se apoyan abajo.
const FIGURAS = {
  // Vaso desechable con domo y pitillo.
  vaso: 'M57 2 L79 2 L79 9 L63 9 L60 24 L52 24 Z M14 46 C16 31 31 27 47 27 L47 46 Z M53 27 C69 27 84 31 86 46 L53 46 Z M10 50 H90 V58 H10 Z M15 62 H85 L82 84 H18 Z M19 88 H81 L78 110 H22 Z M23 114 H77 L74 138 H26 Z',
  // Copa ancha.
  copa: 'M8 30 H46 V66 C24 62 10 48 8 30 Z M54 30 H92 C90 48 76 62 54 66 Z M46 72 H54 V124 H46 Z M26 128 H74 V138 H26 Z M66 10 L73 14 L66 26 H57 Z',
  // Vaso largo con hielo.
  alto: 'M62 2 H70 L64 26 H56 Z M22 30 H78 L77 44 H23 Z M24 49 H47 V73 H26 Z M53 49 H76 L74 73 H53 Z M26 78 H74 L70 138 H30 Z',
  // Vaso bajo con un cubo.
  rocas: 'M16 58 H84 L83 70 H17 Z M18 75 H34 V99 H21 Z M39 75 H66 V99 H39 Z M71 75 H82 L79 99 H71 Z M21 104 H79 L76 138 H24 Z',
  botella: 'M41 2 H59 V12 H41 Z M42 16 H58 V38 H42 Z M42 42 H58 C59 54 72 58 72 72 H28 C28 58 41 54 42 42 Z M28 77 H72 V108 H28 Z M28 113 H72 V138 H28 Z',
  // Jarra de cerveza con espuma.
  pinta: 'M14 40 C8 26 22 18 30 24 C36 12 54 12 58 24 C68 18 78 28 72 40 Z M16 45 H31 V138 H18 Z M36 45 H51 V138 H36 Z M56 45 H70 L68 138 H56 Z M75 56 H92 V112 H74 V102 H82 V66 H75 Z',
  shot: 'M22 66 H78 L76 82 H24 Z M25 87 H75 L71 118 H29 Z M30 123 H70 L68 138 H32 Z',
  // Balde con tres botellas.
  balde: 'M46 8 H54 V34 L58 46 V66 H42 V46 L46 34 Z M24 20 H32 V42 L36 52 V66 H20 V52 L24 42 Z M68 20 H76 V42 L80 52 V66 H64 V52 L68 42 Z M10 71 H90 L88 84 H12 Z M13 89 H47 V138 H20 Z M53 89 H87 L80 138 H53 Z',
}

// La figura de un producto sin foto. Es decorativa: el nombre siempre está escrito al lado.
export function Plantilla({ figura, className = '' }) {
  return (
    <svg className={`p-plantilla ${className}`.trim()} viewBox="0 0 100 138" aria-hidden="true" focusable="false">
      <path d={FIGURAS[figura]} />
    </svg>
  )
}
