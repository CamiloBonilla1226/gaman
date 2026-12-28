import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { paginasPorSeccion } from './vite/paginas.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [paginasPorSeccion(), react()],
})
