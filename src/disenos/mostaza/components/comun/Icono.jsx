// Íconos de línea del menú y la carta: un solo trazo y remates redondos.
const dibujos = {
  buscar: <path d="M11 17.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM16 16l4 4" />,
  cerrar: <path d="M6 6l12 12M18 6 6 18" />,
  mas: <path d="M12 5.5v13M5.5 12h13" />,
  menos: <path d="M5.5 12h13" />,
  papelera: <path d="M4.5 7h15M10 11v5.5M14 11v5.5M6.5 7l.8 12a1 1 0 0 0 1 1h7.4a1 1 0 0 0 1-1l.8-12M9 7V4.5h6V7" />,
  atras: <path d="M14.5 5.5 8 12l6.5 6.5" />,
  adelante: <path d="M9.5 5.5 16 12l-6.5 6.5" />,
  listo: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  inicio: <path d="M4 11 12 4.5l8 6.5M6 9.5V19h4.5v-5h3v5H18V9.5" />,
  bolsa: <path d="M5.5 8h13l1 12h-15l1-12ZM9 10.5V7a3 3 0 0 1 6 0v3.5" />,
  repetir: <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9M19.5 4.5V9H15" />,
  compartir: <path d="M12 15V4m0 0L8 8m4-4 4 4M6 11.5H5V20h14v-8.5h-1" />,
  subir: <path d="M12 19V5.5m0 0L6.5 11M12 5.5l5.5 5.5" />,
  copiar: <path d="M9 9h10v11H9zM15 9V4.5H5V15h4" />,
  bajar: <path d="M12 4.5v10.5m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" />,
  reloj: <path d="M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM12 7.5V12l3 2" />,
  lugar: <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  moto: <path d="M6 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18.5 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM8.5 17H14l2.5-5.5M14 6h2.5l2 8.5M4 11.5h6.5l2 3M4 8h4" />,
  etiqueta: <path d="M4 11.5V5a1 1 0 0 1 1-1h6.5L20 12.5 12.5 20 4 11.5ZM8 8h.01" />,
  instagram: <path d="M8 3.5h8A4.5 4.5 0 0 1 20.5 8v8a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 16V8A4.5 4.5 0 0 1 8 3.5ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17 7h.01" />,
  facebook: <path d="M14.5 21v-7.5H17l.5-3h-3V8.7c0-.9.3-1.5 1.6-1.5h1.5V4.5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.2H9v3h2.5V21" />,
  whatsapp: <path d="M4 20l1.3-4A8 8 0 1 1 8.4 19L4 20ZM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.7-2.7l.8-1-1-2L9 8.5Z" />,
}

export function Icono({ nombre, tamano = 20 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={tamano}
      height={tamano}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {dibujos[nombre]}
    </svg>
  )
}
