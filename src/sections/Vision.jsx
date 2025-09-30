import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { caseStudy } from '../content/caseStudy'
import { scaleIn, fadeUpItem } from '../lib/motion'

export function Vision() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <motion.div variants={fadeUpItem} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <SectionHeading
            kicker="Vision Narrative"
            title={caseStudy.vision.headline}
            subtitle={caseStudy.vision.narrative}
          />
        </motion.div>
      </Container>
    </section>
  )
}
