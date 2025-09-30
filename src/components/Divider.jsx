export function Divider({ className = '' }) {
  return (
    <div className={`relative my-2 md:my-4 ${className}`}>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  )
}
