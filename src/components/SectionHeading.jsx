export function SectionHeading({ kicker, title, subtitle, align = 'center', gradientTitle = true }) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {kicker && (
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          {kicker}
        </div>
      )}
      <h2 className="text-3xl md:text-4xl font-bold leading-tight">
        {gradientTitle ? (<span className="gradient-text">{title}</span>) : title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-slate-300">
          {subtitle}
        </p>
      )}
    </div>
  )
}
