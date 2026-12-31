import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Menu } from './pages/Menu'
import { Inicio } from './pages/menu/Inicio'
import { Categoria } from './pages/menu/Categoria'
import { Nivel } from './pages/menu/Nivel'
import { Buscar } from './pages/menu/Buscar'
import { CartaFisica } from './pages/CartaFisica'
import { InicioCarta } from './pages/carta-fisica/InicioCarta'
import { CategoriaCarta } from './pages/carta-fisica/CategoriaCarta'
import { BuscarCarta } from './pages/carta-fisica/BuscarCarta'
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
              <Route element={<Menu />}>
                <Route path="/" element={<Inicio />} />
                <Route path="/carta" element={<Inicio />} />
                <Route path="/menu/:categoria" element={<Categoria />} />
                <Route path="/nivel/:categoria" element={<Nivel />} />
                <Route path="/buscar" element={<Buscar />} />
              </Route>
              <Route path="/carta-fisica" element={<CartaFisica />}>
                <Route index element={<InicioCarta />} />
                <Route path="buscar" element={<BuscarCarta />} />
                <Route path=":categoria" element={<CategoriaCarta />} />
              </Route>

              {/* El panel se descarga aparte, con sus estilos: los clientes no bajan nada de él. */}
              <Route path="/admin/*" element={<Panel />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ConfirmProvider>
    </ToastProvider>
  )
}
