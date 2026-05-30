import { ESTADOS } from '../hooks/useTasks'

const ALL_FILTERS = ['Todos', ...ESTADOS]

const FilterBar = ({ active, counts, onChange }) => (
  <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
    {ALL_FILTERS.map((f) => {
      const isActive = f === active
      return (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={`
            inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full
            text-xs font-display font-semibold transition-all duration-150 border
            ${isActive
              ? 'bg-brand-600 text-white border-brand-500 shadow-glow'
              : 'bg-ink-800/50 text-ink-400 border-ink-700/50 hover:border-ink-600 hover:text-ink-200'
            }
          `}
        >
          {f}
          <span className={`
            text-xs rounded-full px-1.5 py-0 font-mono
            ${isActive ? 'bg-white/20 text-white' : 'bg-ink-700/60 text-ink-400'}
          `}>
            {counts[f] ?? 0}
          </span>
        </button>
      )
    })}
  </div>
)

export default FilterBar
