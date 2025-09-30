export function Card({ className = '', children }) {
  return (
    <div className={`glass rounded-2xl p-5 card-hover ${className}`}>
      {children}
    </div>
  )
}

export function CardTitle({ className = '', children }) {
  return <h3 className={`text-lg font-semibold ${className}`}>{children}</h3>
}

export function CardDesc({ className = '', children }) {
  return <p className={`text-slate-300 text-sm leading-relaxed ${className}`}>{children}</p>
}
