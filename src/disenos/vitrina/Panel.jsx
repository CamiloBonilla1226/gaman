import './panel.css'
import { Route, Routes } from 'react-router-dom'
import { Login } from './pages/admin/Login'
import { Dashboard } from './pages/admin/Dashboard'
import { Productos } from './pages/admin/Productos'
import { Categorias } from './pages/admin/Categorias'
import { Adiciones } from './pages/admin/Adiciones'
import { Sabores } from './pages/admin/Sabores'
import { Pedidos } from './pages/admin/Pedidos'
import { Usuarios } from './pages/admin/Usuarios'
import { Negocio } from './pages/admin/Negocio'
import { Ofertas } from './pages/admin/Ofertas'
import { AdminLayout } from './components/admin/AdminLayout'
import { RutaProtegida } from './components/admin/RutaProtegida'

// Rutas del panel de administración, relativas a /<slug>/admin.
export default function Panel() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="login" element={<Login />} />
        <Route
          index
          element={
            <RutaProtegida>
              <Dashboard />
            </RutaProtegida>
          }
        />
        <Route
          path="pedidos"
          element={
            <RutaProtegida permiso="puedePedidos">
              <Pedidos />
            </RutaProtegida>
          }
        />
        <Route
          path="productos"
          element={
            <RutaProtegida permiso="puedeProductos">
              <Productos />
            </RutaProtegida>
          }
        />
        <Route
          path="categorias"
          element={
            <RutaProtegida permiso="puedeCategorias">
              <Categorias />
            </RutaProtegida>
          }
        />
        <Route
          path="adiciones"
          element={
            <RutaProtegida permiso="puedeAdiciones">
              <Adiciones />
            </RutaProtegida>
          }
        />
        <Route
          path="sabores"
          element={
            <RutaProtegida permiso="puedeSabores">
              <Sabores />
            </RutaProtegida>
          }
        />
        <Route
          path="ofertas"
          element={
            <RutaProtegida permiso="puedeOfertas">
              <Ofertas />
            </RutaProtegida>
          }
        />
        <Route
          path="usuarios"
          element={
            <RutaProtegida soloDueno>
              <Usuarios />
            </RutaProtegida>
          }
        />
        <Route
          path="negocio"
          element={
            <RutaProtegida permiso="puedeNegocio">
              <Negocio />
            </RutaProtegida>
          }
        />
      </Route>
    </Routes>
  )
}
