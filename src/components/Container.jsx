export function Container({ className = '', children }) {
  return <div className={`container mx-auto max-w-6xl px-4 md:px-6 ${className}`}>{children}</div>
}
