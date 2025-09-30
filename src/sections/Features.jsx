import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Card, CardTitle, CardDesc } from '../components/Card'
import { Icon } from '../components/Icon'
import { useCaseStudy } from '../context/CaseStudyContext'
import { staggerContainer, fadeUpItem } from '../lib/motion'

export function Features() {
  const caseStudy = useCaseStudy()
  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading
          kicker="Feature Highlights"
          title="Designed for focus and flow"
          subtitle="Colorful, friendly, and thoughtfully pragmatic features."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -80px' }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {caseStudy.features.map((f, i) => (
            <motion.div key={i} variants={fadeUpItem}>
              <Card className="h-full">
                <div className="flex items-center gap-3">
                  <Icon name={f.icon} className="w-7 h-7 text-brand-300" />
                  <CardTitle>{f.title}</CardTitle>
                </div>
                <CardDesc className="mt-2">{f.desc}</CardDesc>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}