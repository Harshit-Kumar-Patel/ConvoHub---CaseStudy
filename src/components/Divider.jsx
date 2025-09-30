export function Divider({ className = '' }) {
  return (
    <div className={`w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-16 md:my-24 ${className}`} />
  )
}