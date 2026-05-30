const TaskSkeleton = () => (
  <div className="rounded-xl border border-ink-700/50 bg-ink-800/40 p-4 space-y-3 animate-fade-in">
    <div className="flex items-start justify-between gap-3">
      <div className="skeleton-shimmer h-4 w-2/3 rounded-md" />
      <div className="skeleton-shimmer h-5 w-20 rounded-full" />
    </div>
    <div className="space-y-1.5">
      <div className="skeleton-shimmer h-3 w-full rounded" />
      <div className="skeleton-shimmer h-3 w-4/5 rounded" />
    </div>
    <div className="flex items-center justify-between pt-1">
      <div className="skeleton-shimmer h-3 w-24 rounded" />
      <div className="flex gap-2">
        <div className="skeleton-shimmer h-7 w-7 rounded-lg" />
        <div className="skeleton-shimmer h-7 w-7 rounded-lg" />
      </div>
    </div>
  </div>
)

const SkeletonGrid = ({ count = 6 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <TaskSkeleton key={i} />
    ))}
  </div>
)

export default SkeletonGrid
