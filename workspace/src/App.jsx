import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import BoardPage from './pages/BoardPage'
import ProtectedRoute from './components/ProtectedRoute'
import { isAuthenticated } from './utils/auth'

const App = () => (
  <BrowserRouter>
    <Routes>
      {/* Ruta pública — si ya hay sesión, redirige al tablero */}
      <Route
        path="/login"
        element={isAuthenticated() ? <Navigate to="/tablero" replace /> : <LoginPage />}
      />

      {/* Ruta protegida — requiere sesión activa */}
      <Route
        path="/tablero"
        element={
          <ProtectedRoute>
            <BoardPage />
          </ProtectedRoute>
        }
      />

      {/* Ruta por defecto — redirige al tablero */}
      <Route path="*" element={<Navigate to="/tablero" replace />} />
    </Routes>
  </BrowserRouter>
)

export default App
