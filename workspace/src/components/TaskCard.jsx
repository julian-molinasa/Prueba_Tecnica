import { useState } from 'react'
import Swal from 'sweetalert2'
import StatusBadge from './StatusBadge'
import { ESTADOS } from '../hooks/useTasks'

// Formatea la fecha en español colombiano
const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  try {
    return new Intl.DateTimeFormat('es-CO', {
      day: '2-digit', month: 'short', year: 'numeric',
    }).format(new Date(dateStr))
  } catch {
    return dateStr
  }
}

// Verifica si la tarea está vencida
const isOverdue = (dateStr, estado) => {
  if (!dateStr || estado === 'Completada') return false
  return new Date(dateStr) < new Date()
}

const TaskCard = ({ task, onEdit, onDelete, onStatusChange, style }) => {
  const [changingStatus, setChangingStatus] = useState(false)

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: '¿Eliminar tarea?',
      text: `"${task.titulo}" será eliminada permanentemente.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      background: '#161b27',
      color: '#dde2ea',
      iconColor: '#f87171',
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#2b3347',
      customClass: {
        popup: 'rounded-xl border border-ink-700',
        confirmButton: 'rounded-lg font-display font-semibold',
        cancelButton: 'rounded-lg font-display font-semibold',
      },
    })
    if (result.isConfirmed) {
      try {
        await onDelete(task.id)
        Swal.fire({
          title: '¡Eliminada!',
          text: 'La tarea fue eliminada exitosamente.',
          icon: 'success',
          timer: 1800,
          showConfirmButton: false,
          background: '#161b27',
          color: '#dde2ea',
          iconColor: '#10b981',
          customClass: { popup: 'rounded-xl border border-ink-700' },
        })
      } catch {
        Swal.fire({
          title: 'Error',
          text: 'No se pudo eliminar la tarea.',
          icon: 'error',
          background: '#161b27',
          color: '#dde2ea',
          confirmButtonColor: '#107cf5',
          customClass: { popup: 'rounded-xl border border-ink-700' },
        })
      }
    }
  }

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value
    setChangingStatus(true)
    try {
      await onStatusChange(task.id, { ...task, estado: newStatus })
    } finally {
      setChangingStatus(false)
    }
  }

  const overdue = isOverdue(task.fechaVencimiento, task.estado)

  return (
    <div
      style={style}
      className="group relative rounded-xl border border-ink-700/50 bg-ink-800/40
                 hover:border-ink-600/80 hover:bg-ink-800/70
                 transition-all duration-200 shadow-card hover:shadow-card-hover
                 flex flex-col gap-3 p-4 animate-slide-up"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display font-semibold text-ink-100 text-sm leading-snug line-clamp-2 flex-1">
          {task.titulo}
        </h3>
        <StatusBadge status={task.estado} />
      </div>

      {/* Description */}
      {task.descripcion && (
        <p className="text-ink-400 text-xs font-body leading-relaxed line-clamp-3">
          {task.descripcion}
        </p>
      )}

      {/* Footer */}
      <div className="mt-auto pt-2 border-t border-ink-700/40 flex items-center justify-between gap-2">
        {/* Due date */}
        <div className={`flex items-center gap-1.5 text-xs font-mono ${overdue ? 'text-red-400' : 'text-ink-500'}`}>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {overdue ? 'Vencida · ' : ''}{formatDate(task.fechaVencimiento)}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg text-ink-400 hover:text-brand-400 hover:bg-brand-500/10 transition-colors"
            title="Editar"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 rounded-lg text-ink-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
            title="Eliminar"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Quick status change */}
      <select
        value={task.estado}
        onChange={handleStatusChange}
        disabled={changingStatus}
        className="w-full text-xs bg-ink-900/80 border border-ink-700/60 rounded-lg px-2.5 py-1.5
                   text-ink-300 font-body focus:outline-none focus:border-brand-500
                   transition-all cursor-pointer disabled:opacity-50"
        title="Cambiar estado"
      >
        {ESTADOS.map((e) => (
          <option key={e} value={e}>{e}</option>
        ))}
      </select>
    </div>
  )
}

export default TaskCard
