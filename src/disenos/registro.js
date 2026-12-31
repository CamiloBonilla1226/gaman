// Diseños que se pueden ofrecer a un negocio nuevo. Cada uno es una plantilla completa (menú
// digital, carta física y panel) en src/disenos/<carpeta>, y se puede ver funcionando en
// /<slug> con un negocio de ejemplo.
//
// - slug: ruta de la muestra. Empieza por "diseno-" para no chocar con el slug de un negocio.
// - carpeta: carpeta en src/disenos/. Es lo que se copia a src/negocios/ (ver NUEVO-NEGOCIO.md).
// - nombre: nombre del negocio de ejemplo que sale en la muestra.
// - negocioId: solo identifica los datos de ejemplo; no existe en Supabase.
//
// Las muestras nunca hablan con Supabase: sus datos viven en el navegador (ver _demo/cliente.js
// y vite/datosDemo.js). Solo datos: este archivo también lo lee vite.config.js.
export const disenos = [
  {
    slug: 'diseno-vitrina',
    carpeta: 'vitrina',
    nombre: 'Almendro',
    negocioId: 'demo-vitrina',
  },
  {
    slug: 'diseno-brasa',
    carpeta: 'brasa',
    nombre: 'Chispa',
    negocioId: 'demo-brasa',
  },
  {
    slug: 'diseno-escarcha',
    carpeta: 'escarcha',
    nombre: 'Penumbra',
    negocioId: 'demo-escarcha-bar',
  },
  {
    slug: 'diseno-persiana',
    carpeta: 'persiana',
    nombre: 'Rebote',
    negocioId: 'demo-persiana',
  },
  {
    slug: 'diseno-mostaza',
    carpeta: 'mostaza',
    nombre: 'Bis',
    negocioId: 'demo-mostaza',
  },
]

// Mismo nombre y misma ruta relativa que en negocios/registro.js, para que
// config/negocio.config.js funcione igual aquí y ya copiado a src/negocios/<slug>.
export function buscarNegocio(slug) {
  const diseno = disenos.find((d) => d.slug === slug)
  if (!diseno) throw new Error(`El diseño "${slug}" no está en src/disenos/registro.js.`)
  return diseno
}
