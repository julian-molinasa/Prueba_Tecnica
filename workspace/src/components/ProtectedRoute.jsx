import { Navigate } from 'react-router-dom'
import { isAuthenticated } from '../utils/auth'

// Protege las rutas privadas — redirige al login si no hay sesión activa
const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default ProtectedRoute
