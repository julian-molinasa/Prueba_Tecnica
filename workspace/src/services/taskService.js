import axios from 'axios'

// URL base de la API — configura tu endpoint de MockAPI en .env.local
const BASE_URL = import.meta.env.VITE_API_URL || 'https://tu-id.mockapi.io/api/tareas'

// Instancia de axios con configuración base
const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Servicio con todos los métodos del CRUD de tareas
export const taskService = {
  // Obtener todas las tareas
  getAll: () => api.get('/').then((r) => r.data),

  // Obtener una tarea por su ID
  getById: (id) => api.get(`/${id}`).then((r) => r.data),

  // Crear una nueva tarea
  create: (tarea) => api.post('/', tarea).then((r) => r.data),

  // Actualizar una tarea existente
  update: (id, tarea) => api.put(`/${id}`, tarea).then((r) => r.data),

  // Eliminar una tarea
  remove: (id) => api.delete(`/${id}`).then((r) => r.data),
}

export default api
