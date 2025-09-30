import { useEffect, useState } from 'react'
import { Container } from './Container'

const links = [
  { href: '#overview', label: 'Overview' },
  { href: '#background', label: 'Background' },
  { href: '#goals', label: 'Goals' },
  { href: '#features', label: 'Features' },
  { href: '#vision', label: 'Vision' },
  { href: '#tradeoffs', label: 'Trade-offs' },
  { href: '#research', label: 'Research' },
  { href: '#outcome', label: 'Outcome' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`sticky top-0 z-50 transition-[background,shadow,border] ${scrolled ? 'glass border-white/10 shadow-soft' : 'bg-transparent'}`}>
      <Container className="flex items-center justify-between py-3">
        <a href="#overview" className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-gradient-to-tr from-brand-500 to-violet-500" />
          <span className="font-semibold">ConvoHub</span>
        </a>
        <nav className="hidden md:flex items-center gap-4 text-sm text-slate-300">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="px-2 py-1 rounded-md hover:text-white hover:bg-white/10 transition-colors">{l.label}</a>
          ))}
        </nav>
      </Container>
    </div>
  )
}
