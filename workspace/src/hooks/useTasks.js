import { useState, useEffect, useCallback } from 'react'
import { taskService } from '../services/taskService'

// Estados posibles de una tarea
export const ESTADOS = ['Pendiente', 'En Progreso', 'Completada']

// Hook personalizado que maneja todo el CRUD de tareas
export const useTasks = () => {
  const [tasks,   setTasks]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const [filter,  setFilter]  = useState('Todos')

  // Carga todas las tareas desde la API
  const fetchTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await taskService.getAll()
      setTasks(data)
    } catch (err) {
      setError(err.message || 'Error al cargar las tareas')
    } finally {
      setLoading(false)
    }
  }, [])

  // Carga las tareas al montar el componente
  useEffect(() => { fetchTasks() }, [fetchTasks])

  // Crea una nueva tarea y la agrega al estado local
  const createTask = async (datosTarea) => {
    const nuevaTarea = await taskService.create(datosTarea)
    setTasks((prev) => [nuevaTarea, ...prev])
    return nuevaTarea
  }

  // Actualiza una tarea existente en el estado local
  const updateTask = async (id, datosTarea) => {
    const actualizada = await taskService.update(id, datosTarea)
    setTasks((prev) => prev.map((t) => (t.id === id ? actualizada : t)))
    return actualizada
  }

  // Elimina una tarea del estado local
  const deleteTask = async (id) => {
    await taskService.remove(id)
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  // Filtra las tareas según el estado seleccionado
  const filteredTasks = filter === 'Todos'
    ? tasks
    : tasks.filter((t) => t.estado === filter)

  // Contadores por estado para mostrar en los filtros
  const counts = ESTADOS.reduce((acc, e) => {
    acc[e] = tasks.filter((t) => t.estado === e).length
    return acc
  }, { Todos: tasks.length })

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    loading,
    error,
    filter,
    setFilter,
    counts,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
  }
}
