// Lista de negocios de la plataforma. Agregar uno aquí le da su ruta (/<slug>), su panel
// (/<slug>/admin), su propio HTML y su app instalable: no hay que tocar el enrutador, Vite
// ni vercel.json. Los pasos completos están en NUEVO-NEGOCIO.md.
//
// - slug: carpeta en src/negocios/ y primera parte de la ruta. Minúsculas, sin tildes ni espacios.
// - nombre: nombre visible del negocio.
// - negocioId: columna negocios.id en Supabase. Con él se separan los datos y se sabe si el
//   negocio está activo.
// - alias: opcional, otras rutas que llevan a este negocio.
//
// Solo datos: este archivo también lo lee vite.config.js, así que no debe importar nada.
export const negocios = [
  {
    slug: 'zero',
    nombre: 'ZÉRO',
    negocioId: '0c09f773-82c6-47c8-85e8-2fc909c7db1f',
  },
  {
    slug: 'parchaos',
    nombre: 'PAR CHAOS',
    negocioId: '67facc9e-0e67-4f27-af82-8261cec62ce0',
    alias: ['parchados'],
  },
]

export function buscarNegocio(slug) {
  const negocio = negocios.find((n) => n.slug === slug)
  if (!negocio) throw new Error(`El negocio "${slug}" no está en src/negocios/registro.js.`)
  return negocio
}
