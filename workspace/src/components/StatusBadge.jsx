const STATUS_STYLES = {
  'Pendiente':   'bg-amber-500/15 text-amber-400  border-amber-500/30',
  'En Progreso': 'bg-blue-500/15  text-blue-400   border-blue-500/30',
  'Completada':  'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
}

const STATUS_DOTS = {
  'Pendiente':   'bg-amber-400',
  'En Progreso': 'bg-blue-400 animate-pulse',
  'Completada':  'bg-emerald-400',
}

const StatusBadge = ({ status, className = '' }) => (
  <span
    className={`
      inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full
      text-xs font-display font-semibold border
      ${STATUS_STYLES[status] || 'bg-ink-700 text-ink-300 border-ink-600'}
      ${className}
    `}
  >
    <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOTS[status] || 'bg-ink-400'}`} />
    {status}
  </span>
)

export default StatusBadge
