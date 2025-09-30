export function Badge({ color = 'brand', children, className = '' }) {
  const colors = {
    brand: 'bg-brand-500/15 text-brand-200 border-brand-500/30',
    green: 'bg-emerald-500/15 text-emerald-200 border-emerald-500/30',
    purple: 'bg-violet-500/15 text-violet-200 border-violet-500/30',
    orange: 'bg-orange-500/15 text-orange-200 border-orange-500/30',
    red: 'bg-rose-500/15 text-rose-200 border-rose-500/30',
  }
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs border ${colors[color]} ${className}`}>
      {children}
    </span>
  )
}
