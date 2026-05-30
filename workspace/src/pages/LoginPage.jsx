import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveSession } from '../utils/auth'

const DEPARTAMENTOS = ['Desarrollo', 'Diseño', 'Marketing', 'Producto', 'QA', 'Operaciones']

const LoginPage = () => {
  const navigate   = useNavigate()
  const [form,   setForm]   = useState({ nombre: '', departamento: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.nombre.trim())       e.nombre       = 'El nombre es obligatorio'
    if (!form.departamento)        e.departamento = 'Selecciona un departamento'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    saveSession({ nombre: form.nombre.trim(), departamento: form.departamento })
    navigate('/tablero')
  }

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => { const n = { ...e }; delete n[field]; return n })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink-950 relative overflow-hidden px-4">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-700/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-brand-800/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]
                        rounded-full border border-ink-800/40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px]
                        rounded-full border border-ink-800/30" />
      </div>

      <div className="relative z-10 w-full max-w-sm animate-slide-up">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl
                          bg-brand-600/20 border border-brand-500/30 mb-4 shadow-glow">
            <svg className="w-7 h-7 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <h1 className="font-display font-extrabold text-3xl text-ink-50 tracking-tight">
            Workspace
          </h1>
          <p className="text-ink-400 text-sm mt-1 font-body">
            Tu gestor de tareas del equipo
          </p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-6 shadow-2xl">
          <h2 className="font-display font-bold text-ink-100 mb-1">Bienvenido</h2>
          <p className="text-ink-400 text-xs mb-6">Ingresa tus datos para continuar</p>

          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="label">Nombre de Usuario</label>
              <input
                type="text"
                placeholder="Ej: Ana García"
                value={form.nombre}
                onChange={(e) => handleChange('nombre', e.target.value)}
                className={`input-field ${errors.nombre ? 'border-red-500' : ''}`}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
              />
              {errors.nombre && <p className="mt-1 text-xs text-red-400">{errors.nombre}</p>}
            </div>

            {/* Department */}
            <div>
              <label className="label">Departamento</label>
              <select
                value={form.departamento}
                onChange={(e) => handleChange('departamento', e.target.value)}
                className={`input-field appearance-none cursor-pointer ${errors.departamento ? 'border-red-500' : ''}`}
              >
                <option value="" disabled>Selecciona tu área…</option>
                {DEPARTAMENTOS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              {errors.departamento && <p className="mt-1 text-xs text-red-400">{errors.departamento}</p>}
            </div>

            <button
              onClick={handleSubmit}
              className="btn-primary w-full justify-center mt-2"
            >
              Ingresar al tablero
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>

        <p className="text-center text-ink-600 text-xs mt-6 font-mono">
          Workspace v1.0 · {new Date().getFullYear()}
        </p>
      </div>
    </div>
  )
}

export default LoginPage
