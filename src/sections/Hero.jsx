import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { caseStudy } from '../content/caseStudy'

export function Hero() {
  const { scrollYProgress } = useScroll()
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 60])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 40])
  return (
    <header className="pt-12 pb-8 md:pt-20 md:pb-14">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-8 md:p-10 shadow-soft">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-hero-gradient" />
          {/* Animated gradient blobs */}
          <motion.div style={{ y: y1 }} className="pointer-events-none absolute -top-16 -left-10 h-56 w-56 rounded-full bg-brand-500/30 blob hidden md:block" />
          <motion.div style={{ y: y2 }} className="pointer-events-none absolute -bottom-16 -right-10 h-64 w-64 rounded-full bg-violet-500/25 blob hidden md:block" />
          <motion.div style={{ y: y3 }} className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full bg-fuchsia-500/20 blob hidden md:block" />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="text-center"
          >
            <SectionHeading
              kicker={<span className="text-brand-200">Case Study</span>}
              title={`${caseStudy.hero.title} — Student Communication Dashboard`}
              subtitle={caseStudy.hero.tagline}
            />
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <Button href={caseStudy.hero.ctaUrl} variant="gradient" className="px-6 py-3">{caseStudy.hero.cta}</Button>
              <Button href="#background" variant="secondary" className="px-6 py-3">Read Overview</Button>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </header>
  )
}