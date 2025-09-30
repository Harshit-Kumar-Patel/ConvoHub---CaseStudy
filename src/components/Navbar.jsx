import { useEffect, useState } from 'react'
import { Container } from './Container'
const links = [
  { href: '#overview', label: 'Overview' },
  { href: '#background', label: 'Background' },
  { href: '#impact', label: 'Impact' },
  { href: '#features', label: 'Features' },
  { href: '#research', label: 'Research' },
  { href: '#tradeoffs', label: 'Trade-offs' },
  { href: '#outcome', label: 'Outcome' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash || '#/education'
    return hash.startsWith('#/') ? hash.slice(2) : 'education'
  })
  const [activeSection, setActiveSection] = useState('overview')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)

    const onHashChange = () => {
      const hash = window.location.hash || '#/education'
      setRoute(hash.startsWith('#/') ? hash.slice(2) : 'education')
    }
    window.addEventListener('hashchange', onHashChange)

    // Scroll spy via IntersectionObserver
    const sectionIds = links.map((l) => l.href.replace('#', ''))
    const options = { root: null, rootMargin: '0px 0px -55% 0px', threshold: [0, 0.2, 0.5, 1] }
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible?.target?.id) setActiveSection(visible.target.id)
    }, options)

    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    elements.forEach((el) => observer.observe(el))

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onHashChange)
      elements.forEach((el) => observer.unobserve(el))
      observer.disconnect()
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
            <a
              key={l.href}
              href={l.href}
              className={`px-2 py-1 rounded-md transition-colors ${activeSection === l.href.substring(1) ? 'text-white bg-white/10' : 'hover:text-white hover:bg-white/10'}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </Container>
    </div>
  )
}