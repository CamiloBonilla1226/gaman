import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { apiLocal } from './vite/apiLocal.js'
import { estilosAislados } from './vite/estilosAislados.js'
import { fronteras } from './vite/fronteras.js'
import { paginasPorSeccion } from './vite/paginas.js'
import { panelInstalable } from './vite/panelInstalable.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [fronteras(), paginasPorSeccion(), panelInstalable(), apiLocal(), react()],
  css: { postcss: { plugins: [estilosAislados()] } },
})
