import { useEffect, useState } from 'react'
import { Container } from './Container'

const links = [
  { href: '#overview', label: 'Overview' },
  { href: '#background', label: 'Background' },
  { href: '#impact', label: 'Impact' },
  { href: '#features', label: 'Features' },
  { href: '#vision', label: 'Vision' },
  { href: '#tradeoffs', label: 'Trade-offs' },
  { href: '#research', label: 'Research' },
  { href: '#outcome', label: 'Outcome' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash || '#/education'
    return hash.startsWith('#/') ? hash.slice(2) : 'education'
  })
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    const onHashChange = () => {
      const hash = window.location.hash || '#/education'
      setRoute(hash.startsWith('#/') ? hash.slice(2) : 'education')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  return (
    <div className={`sticky top-0 z-50 transition-[background,shadow,border] ${scrolled ? 'glass border-white/10 shadow-soft' : 'bg-transparent'}`}>
      <Container className="flex items-center justify-between py-3">
        <a href="#overview" className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-gradient-to-tr from-brand-500 to-violet-500" />
          <span className="font-semibold">ConvoHub</span>
        </a>
        <nav className="hidden md:flex items-center gap-4 text-sm text-slate-300">
          <div className="flex items-center gap-1 mr-4">
            <a
              href="#/education"
              className={`px-2 py-1 rounded-md transition-colors ${route === 'education' ? 'text-white bg-white/10' : 'hover:text-white hover:bg-white/10'}`}
            >
              Education
            </a>
            <span className="text-slate-500">/</span>
            <a
              href="#/professional"
              className={`px-2 py-1 rounded-md transition-colors ${route === 'professional' ? 'text-white bg-white/10' : 'hover:text-white hover:bg-white/10'}`}
            >
              Professional
            </a>
          </div>
          {links.map((l) => (
            <a key={l.href} href={l.href} className="px-2 py-1 rounded-md hover:text-white hover:bg-white/10 transition-colors">{l.label}</a>
          ))}
        </nav>
      </Container>
    </div>
  )
}