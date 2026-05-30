import { useState, useEffect } from 'react'
import Spinner from './Spinner'
import { ESTADOS } from '../hooks/useTasks'

// Valores iniciales del formulario vacío
const VACIO = { titulo: '', descripcion: '', fechaVencimiento: '', estado: 'Pendiente' }

const TaskForm = ({ isOpen, onClose, onSubmit, editingTask }) => {
  const [form,    setForm]    = useState(EMPTY)
  const [errors,  setErrors]  = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setForm(editingTask
        ? { ...editingTask, fechaVencimiento: editingTask.fechaVencimiento?.slice(0, 10) || '' }
        : VACIO
      )
      setErrors({})
    }
  }, [isOpen, editingTask])

  const validate = () => {
    const e = {}
    if (!form.titulo.trim()) e.titulo = 'El título es obligatorio'
    return e
  }

  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setLoading(true)
    try {
      await onSubmit(form)
      onClose()
    } catch {
      setErrors({ global: 'Ocurrió un error. Intenta de nuevo.' })
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => { const n = { ...e }; delete n[field]; return n })
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm animate-fade-in" />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-md glass rounded-2xl p-6 shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-lg text-ink-50">
            {editingTask ? 'Editar Tarea' : 'Nueva Tarea'}
          </h2>
          <button onClick={onClose} className="btn-ghost p-1.5 rounded-lg">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Fields */}
        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className="label">Título *</label>
            <input
              type="text"
              placeholder="¿En qué vas a trabajar?"
              value={form.titulo}
              onChange={(e) => handleChange('titulo', e.target.value)}
              className={`input-field ${errors.titulo ? 'border-red-500 focus:border-red-500' : ''}`}
              autoFocus
            />
            {errors.titulo && (
              <p className="mt-1 text-xs text-red-400">{errors.titulo}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="label">Descripción</label>
            <textarea
              placeholder="Añade más contexto (opcional)"
              value={form.descripcion}
              onChange={(e) => handleChange('descripcion', e.target.value)}
              rows={3}
              className="input-field resize-none"
            />
          </div>

          {/* Date & Status */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Vencimiento</label>
              <input
                type="date"
                value={form.fechaVencimiento}
                onChange={(e) => handleChange('fechaVencimiento', e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="label">Estado</label>
              <select
                value={form.estado}
                onChange={(e) => handleChange('estado', e.target.value)}
                className="input-field appearance-none cursor-pointer"
              >
                {ESTADOS.map((e) => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
          </div>

          {errors.global && (
            <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {errors.global}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="btn-ghost flex-1 justify-center">
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="btn-primary flex-1 justify-center"
          >
            {loading
              ? <><Spinner size="sm" /><span>Guardando…</span></>
              : editingTask ? 'Actualizar' : 'Crear tarea'
            }
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskForm
