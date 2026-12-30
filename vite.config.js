import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { apiLocal } from './vite/apiLocal.js'
import { datosDemo } from './vite/datosDemo.js'
import { estilosAislados } from './vite/estilosAislados.js'
import { fronteras } from './vite/fronteras.js'
import { paginasPorSeccion } from './vite/paginas.js'
import { panelInstalable } from './vite/panelInstalable.js'
import { variables } from './vite/variables.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [variables(), fronteras(), datosDemo(), paginasPorSeccion(), panelInstalable(), apiLocal(), react()],
  build: {
    rolldownOptions: {
      output: {
        // Librerías en archivos aparte: cada sección descarga solo las que usa, y no se vuelven
        // a bajar cuando lo que cambió fue el código de un negocio.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'rutas', test: /node_modules[\\/]react-router/ },
            { name: 'supabase', test: /node_modules[\\/]@supabase[\\/]/ },
          ],
        },
      },
    },
  },
  css: { postcss: { plugins: [estilosAislados()] } },
})
