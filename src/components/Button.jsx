export function Button({ variant = 'primary', className = '', children, href, ...props }) {
  const base = 'inline-flex items-center justify-center rounded-lg text-sm font-medium btn-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-500 disabled:opacity-50 disabled:pointer-events-none ring-offset-slate-950 transition-all duration-300';
  const variants = {
    primary: 'bg-brand-500 hover:bg-brand-600 text-white shadow-soft',
    secondary: 'bg-white/10 hover:bg-white/15 text-white border border-white/15',
    ghost: 'bg-transparent hover:bg-white/10',
    gradient: 'bg-gradient-to-r from-brand-500 via-violet-500 to-fuchsia-500 text-white shadow-soft hover:from-brand-400 hover:via-violet-400 hover:to-fuchsia-400',
  }
  if (href) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
