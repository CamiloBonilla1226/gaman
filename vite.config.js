import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { estilosAislados } from './vite/estilosAislados.js'
import { paginasPorSeccion } from './vite/paginas.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [paginasPorSeccion(), react()],
  css: { postcss: { plugins: [estilosAislados()] } },
})
