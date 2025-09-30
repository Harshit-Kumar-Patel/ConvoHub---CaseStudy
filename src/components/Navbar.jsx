import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from './Container';

const links = [
  { href: '#overview', label: 'Overview' },
  { href: '#background', label: 'Background' },
  { href: '#goals', label: 'Goals' },
  { href: '#features', label: 'Features' },
  { href: '#vision', label: 'Vision' },
  { href: '#tradeoffs', label: 'Trade-offs' },
  { href: '#research', label: 'Research' },
  { href: '#outcome', label: 'Outcome' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <>
      <div className={`sticky top-0 z-50 transition-[background,shadow,border] ${scrolled || isOpen ? 'glass border-white/10 shadow-soft' : 'bg-transparent'}`}>
        <Container className="flex items-center justify-between py-3">
          <a href="#overview" className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-gradient-to-tr from-brand-500 to-violet-500" />
            <span className="font-semibold">ConvoHub</span>
          </a>
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-4 text-sm text-slate-300">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="px-2 py-1 rounded-md hover:text-white hover:bg-white/10 transition-colors">{l.label}</a>
            ))}
          </nav>
          {/* Mobile Nav Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="z-50 relative w-8 h-8 text-white focus:outline-none">
              <span className="sr-only">Open main menu</span>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform">
                <span aria-hidden="true" className={`block absolute h-0.5 w-5 bg-current transform transition duration-500 ease-in-out ${isOpen ? 'rotate-45' : '-translate-y-1.5'}`}></span>
                <span aria-hidden="true" className={`block absolute h-0.5 w-5 bg-current transform transition duration-500 ease-in-out ${isOpen ? 'opacity-0' : ''}`}></span>
                <span aria-hidden="true" className={`block absolute h-0.5 w-5 bg-current transform transition duration-500 ease-in-out ${isOpen ? '-rotate-45' : 'translate-y-1.5'}`}></span>
              </div>
            </button>
          </div>
        </Container>
      </div>
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="fixed inset-0 z-40 pt-20 glass md:hidden"
          >
            <nav className="flex flex-col items-center gap-6 text-lg">
              {links.map((l) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setIsOpen(false)} // Close menu on click
                  variants={itemVariants}
                  className="px-4 py-2 text-slate-200 hover:text-white"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}