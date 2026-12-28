import { lazy, useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Carta } from './pages/Carta'
import { CartaFisica } from './pages/CartaFisica'
import { AuthProvider } from './hooks/useAuth'
import { ToastProvider } from './components/ui/ToastProvider'
import { ConfirmProvider } from './components/ui/ConfirmProvider'
import { negocioConfig } from './config/negocio.config'

const Panel = lazy(() => import('./Panel'))

// Aplica la tipografía de la marca como variable CSS en tiempo de ejecución. Los colores
// ya no se inyectan desde aquí: la paleta del negocio vive en :root de index.css.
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

              {/* El panel se descarga aparte: los clientes de la carta no bajan su código. */}
              <Route path="/admin/*" element={<Panel />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ConfirmProvider>
    </ToastProvider>
  )
}

export default App
