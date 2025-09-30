export function Icon({ name = 'sparkles', className = 'w-6 h-6 text-brand-400' }) {
  const icons = {
    sparkles: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M5 3l1.5 3L10 7.5 6.5 9 5 12 3.5 9 0 7.5 3.5 6 5 3zm10 3l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4zm-8 9l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z"/>
      </svg>
    ),
    target: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
        <circle cx="12" cy="12" r="9"/>
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 3v3M21 12h-3M12 21v-3M3 12h3"/>
      </svg>
    ),
    chart: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <rect x="3" y="10" width="4" height="10" rx="1"/>
        <rect x="10" y="6" width="4" height="14" rx="1"/>
        <rect x="17" y="13" width="4" height="7" rx="1"/>
      </svg>
    ),
    lightning: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/>
      </svg>
    ),
  }
  return icons[name] ?? icons['sparkles']
}
