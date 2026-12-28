import { seccionDeArchivo } from './secciones.js'

// Plugin de PostCSS que encierra el CSS de cada sección para que nunca afecte a otra. Se
// escribe CSS normal (":root", "body.admin .boton", "h1") y al compilar queda así:
//
//   .boton      →  :where([data-seccion="zero"]) .boton
//   :root       →  :root:where([data-seccion="zero"])
//   html, body  →  html:where([data-seccion="zero"]), :where([data-seccion="zero"]) body
//   @keyframes toast-entrada  →  @keyframes zero--toast-entrada (y donde se usa)
//
// data-seccion va en el <html> de cada página (ver vite/paginas.js). :where() no suma
// especificidad: las reglas de cada negocio se ganan entre sí igual que en su proyecto
// original, y por eso el diseño no cambia. Los *.module.css ya salen aislados y no se tocan.
export function estilosAislados() {
  return {
    postcssPlugin: 'gaman:estilos-aislados',
    OnceExit(raiz, { result }) {
      const archivo = raiz.source?.input.file ?? result.opts.from ?? ''
      const seccion = seccionDeArchivo(archivo)
      if (!seccion || archivo.includes('.module.css')) return

      const marca = `:where([data-seccion="${seccion.slug}"])`
      const animaciones = new Set()
      raiz.walkAtRules(/keyframes$/i, (regla) => {
        animaciones.add(regla.params.trim())
        regla.params = `${seccion.slug}--${regla.params.trim()}`
      })

      raiz.walkRules((regla) => {
        if (regla.parent.type === 'atrule' && /keyframes$/i.test(regla.parent.name)) return
        // Una regla anidada ya hereda el encierro de su regla madre.
        for (let madre = regla.parent; madre; madre = madre.parent) if (madre.type === 'rule') return
        regla.selectors = regla.selectors.map((selector) => {
          const inicio = selector.match(/^(:root|html)(?![\w-])/i)
          return inicio ? `${inicio[0]}${marca}${selector.slice(inicio[0].length)}` : `${marca} ${selector}`
        })
      })

      if (animaciones.size === 0) return
      raiz.walkDecls(/^(-webkit-)?animation(-name)?$/i, (declaracion) => {
        declaracion.value = declaracion.value.replace(/[\w-]+/g, (palabra) =>
          animaciones.has(palabra) ? `${seccion.slug}--${palabra}` : palabra
        )
      })
    },
  }
}
estilosAislados.postcss = true
