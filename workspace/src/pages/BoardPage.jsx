import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSession, clearSession } from '../utils/auth'
import { useTasks } from '../hooks/useTasks'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import FilterBar from '../components/FilterBar'
import SkeletonGrid from '../components/SkeletonGrid'
import Spinner from '../components/Spinner'
import Swal from 'sweetalert2'

// Componente que se muestra cuando no hay tareas
const EstadoVacio = ({ filter, onAdd }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
    <div className="w-16 h-16 rounded-2xl bg-ink-800 border border-ink-700 flex items-center justify-center mb-4">
      <svg className="w-8 h-8 text-ink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    </div>
    <h3 className="font-display font-bold text-ink-300 text-lg">
      {filter === 'Todos' ? 'Sin tareas aún' : `Sin tareas "${filter}"`}
    </h3>
    <p className="text-ink-500 text-sm mt-1 mb-6">
      {filter === 'Todos'
        ? 'Crea tu primera tarea para empezar'
        : 'No hay tareas con este estado en este momento'
      }
    </p>
    {filter === 'Todos' && (
      <button onClick={onAdd} className="btn-primary">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Crear primera tarea
      </button>
    )}
  </div>
)

const BoardPage = () => {
  const navigate  = useNavigate()
  const session   = getSession()

  const {
    tasks, loading, error,
    filter, setFilter, counts,
    fetchTasks, createTask, updateTask, deleteTask,
  } = useTasks()

  const [isFormOpen,    setIsFormOpen]    = useState(false)
  const [editingTask,   setEditingTask]   = useState(null)
  const [submitting,    setSubmitting]    = useState(false)

  // Cierra la sesión y redirige al login
  const handleLogout = () => {
    clearSession()
    navigate('/login')
  }

  const openCreate = () => { setEditingTask(null); setIsFormOpen(true) }
  const openEdit   = (tarea) => { setEditingTask(tarea); setIsFormOpen(true) }

  // Maneja la creación o edición de una tarea
  const handleSubmit = async (datosTarea) => {
    setSubmitting(true)
    try {
      if (editingTask) {
        await updateTask(editingTask.id, datosTarea)
      } else {
        await createTask(datosTarea)
      }
    } finally {
      setSubmitting(false)
    }
  }

  // Elimina una tarea por su ID
  const handleDelete = async (id) => {
    await deleteTask(id)
  }

  // Cambia el estado de una tarea
  const handleStatusChange = async (id, datosTarea) => {
    await updateTask(id, datosTarea)
  }

  // Reintenta cargar las tareas si hubo un error
  const handleRetry = () => fetchTasks()

  return (
    <div className="min-h-screen bg-ink-950 flex flex-col">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-40 glass border-b border-ink-700/50 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto h-14 flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-brand-600/30 border border-brand-500/40 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="font-display font-bold text-ink-50 text-sm hidden sm:block">Workspace</span>
          </div>

          {/* User info + actions */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="font-display font-semibold text-ink-100 text-xs leading-tight">
                {session?.nombre}
              </span>
              <span className="text-ink-500 text-xs font-mono">{session?.departamento}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-brand-600/20 border border-brand-500/40
                            flex items-center justify-center text-brand-400 font-display font-bold text-sm">
              {session?.nombre?.[0]?.toUpperCase() || '?'}
            </div>
            <button onClick={handleLogout} className="btn-ghost text-xs px-3 py-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="hidden sm:inline">Cerrar sesión</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-ink-50 tracking-tight">
              Tablero de tareas
            </h1>
            <p className="text-ink-400 text-sm mt-0.5">
              Hola, <span className="text-ink-200 font-semibold">{session?.nombre}</span> ·{' '}
              <span className="text-ink-500">{session?.departamento}</span>
            </p>
          </div>
          <button onClick={openCreate} className="btn-primary self-start sm:self-center">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Nueva tarea
          </button>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <FilterBar active={filter} counts={counts} onChange={setFilter} />
        </div>

        {/* States */}
        {loading && <SkeletonGrid count={6} />}

        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-20 gap-4 text-center animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.962-.833-2.732 0L3.07 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <p className="font-display font-semibold text-ink-200">Error al cargar tareas</p>
              <p className="text-ink-500 text-sm">{error}</p>
            </div>
            <button onClick={handleRetry} className="btn-ghost border border-ink-700">
              Reintentar
            </button>
          </div>
        )}

        {!loading && !error && tasks.length === 0 && (
          <EstadoVacio filter={filter} onAdd={openCreate} />
        )}

        {!loading && !error && tasks.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {tasks.map((task, i) => (
              <TaskCard
                key={task.id}
                task={task}
                style={{ animationDelay: `${i * 40}ms` }}
                onEdit={openEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>

      {/* Task Form Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmit}
        editingTask={editingTask}
      />
    </div>
  )
}

export default BoardPage
