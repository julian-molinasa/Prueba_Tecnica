// Clave usada para guardar la sesión en el LocalStorage
const CLAVE_SESION = 'workspace_sesion'

// Obtiene los datos de la sesión actual
export const getSession = () => {
  try {
    const datos = localStorage.getItem(CLAVE_SESION)
    return datos ? JSON.parse(datos) : null
  } catch {
    return null
  }
}

// Guarda los datos del usuario en la sesión
export const saveSession = (datos) => {
  localStorage.setItem(CLAVE_SESION, JSON.stringify(datos))
}

// Elimina la sesión (cierre de sesión)
export const clearSession = () => {
  localStorage.removeItem(CLAVE_SESION)
}

// Verifica si hay una sesión activa
export const isAuthenticated = () => !!getSession()
