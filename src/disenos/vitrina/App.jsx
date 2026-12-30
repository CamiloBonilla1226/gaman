import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Menu } from './pages/Menu'
import { CartaFisica } from './pages/CartaFisica'
import { AuthProvider } from './hooks/useAuth'
import { ToastProvider } from './components/ui/ToastProvider'
import { ConfirmProvider } from './components/ui/ConfirmProvider'
import { negocioConfig } from './config/negocio.config'

const Panel = lazy(() => import('./Panel'))

export default function App() {
  return (
    <ToastProvider>
      <ConfirmProvider>
        <AuthProvider>
          <BrowserRouter basename={negocioConfig.base}>
            <Routes>
              <Route path="/" element={<Menu />} />
              <Route path="/carta" element={<Menu />} />
              <Route path="/carta-fisica" element={<CartaFisica />} />

              {/* El panel se descarga aparte, con sus estilos: los clientes no bajan nada de él. */}
              <Route path="/admin/*" element={<Panel />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ConfirmProvider>
    </ToastProvider>
  )
}
