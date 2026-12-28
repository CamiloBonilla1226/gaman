import { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Carta } from './pages/Carta'
import { CartaFisica } from './pages/CartaFisica'
import { AuthProvider } from './hooks/useAuth'
import { ToastProvider } from './components/ui/ToastProvider'
import { ConfirmProvider } from './components/ui/ConfirmProvider'
import { negocioConfig } from './config/negocio.config'

// Aplica la tipografía de la marca como variable CSS en tiempo de ejecución. Los colores
// ya no se inyectan desde aquí: la paleta PAR CHAOS vive en :root de index.css.
function useAplicarMarca() {
  useEffect(() => {
    const raiz = document.documentElement
    const { marca } = negocioConfig
    raiz.style.setProperty('--fuente', marca.fuente)
  }, [])
}

function App() {
  useAplicarMarca()

  return (
    <ToastProvider>
      <ConfirmProvider>
        <AuthProvider>
          <BrowserRouter basename={negocioConfig.base}>
            <Routes>
              <Route path="/" element={<Carta />} />
              <Route path="/carta" element={<Carta />} />
              <Route path="/carta-fisica" element={<CartaFisica />} />

            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ConfirmProvider>
    </ToastProvider>
  )
}

export default App
