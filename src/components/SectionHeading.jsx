export function SectionHeading({ kicker, title, subtitle, align = 'center' }) {
  return (
    <div className={`max-w-4xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {kicker && (
        <span className="mono-font text-sm text-brand-400 bg-brand-400/10 px-3 py-1 rounded-full border border-brand-400/20 mb-4 inline-block">
          {kicker}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl display-font gradient-text">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}