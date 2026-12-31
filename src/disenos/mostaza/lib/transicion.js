import { flushSync } from 'react-dom'

const NOMBRE = 'm-foto'
const ESPERA_MS = 350
const FOTO_DETALLE = '.m-hoja[open] .m-detalle__foto'

const enPantalla = (elemento) => {
  const { top, bottom, left, right, width } = elemento.getBoundingClientRect()
  return width > 0 && bottom > 0 && top < window.innerHeight && right > 0 && left < window.innerWidth
}

// La foto del detalle aparece al terminar de cargar: se espera un momento para no animar un hueco.
async function fotoLista() {
  const limite = performance.now() + ESPERA_MS
  while (performance.now() < limite) {
    const foto = document.querySelector(FOTO_DETALLE)
    if (foto?.querySelector('.m-foto__imagen--lista')) return foto
    // El navegador no pinta mientras tanto, así que requestAnimationFrame no sirve aquí.
    await new Promise((seguir) => setTimeout(seguir, 16))
  }
  return document.querySelector(FOTO_DETALLE)
}

// Abre el detalle haciendo crecer la foto que se tocó hasta su lugar en la hoja. Si el navegador no
// sabe hacerlo, el producto no tiene foto a la vista o el cliente pidió menos movimiento, solo abre.
export function abrirDesdeFoto(productoId, abrir) {
  const raiz = document.documentElement
  // Un segundo toque mientras la foto crece no debe abrir otra hoja encima.
  if (raiz.classList.contains('m-creciendo')) return
  const origen = [...document.querySelectorAll('[data-producto]')]
    .filter((elemento) => elemento.dataset.producto === String(productoId))
    .map((elemento) => elemento.querySelector('.m-foto:has(img)'))
    .find((foto) => foto && enPantalla(foto))
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || !origen || quieto || document.querySelector('.m-hoja[open]')) {
    abrir()
    return
  }

  let destino = null
  raiz.classList.add('m-creciendo')
  origen.style.viewTransitionName = NOMBRE
  const transicion = document.startViewTransition(async () => {
    flushSync(abrir)
    destino = await fotoLista()
    origen.style.viewTransitionName = ''
    if (destino) destino.style.viewTransitionName = NOMBRE
  })
  const terminar = () => {
    raiz.classList.remove('m-creciendo')
    origen.style.viewTransitionName = ''
    if (destino) destino.style.viewTransitionName = ''
  }
  transicion.finished.then(terminar, terminar)
  // Si se interrumpe (otra transición, pestaña oculta), el detalle igual quedó abierto.
  transicion.ready.catch(() => {})
}
