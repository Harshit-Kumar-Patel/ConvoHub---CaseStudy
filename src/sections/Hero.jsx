import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { useCaseStudy } from '../context/CaseStudyContext'

export function Hero() {
  const caseStudy = useCaseStudy()
  const { scrollYProgress } = useScroll()
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 60])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 40])
  return (
    <header className="pt-24 pb-12 md:pt-32 md:pb-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-center"
        >
          <SectionHeading
            kicker="Case Study"
            title={`${caseStudy.hero.title}: Student Communication Dashboard`}
            subtitle={caseStudy.hero.tagline}
          />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button href={caseStudy.hero.ctaUrl} variant="gradient" className="px-6 py-3">{caseStudy.hero.cta}</Button>
            <Button href="#background" variant="secondary" className="px-6 py-3">Read Overview</Button>
          </motion.div>
        </motion.div>
      </Container>
    </header>
  )
}