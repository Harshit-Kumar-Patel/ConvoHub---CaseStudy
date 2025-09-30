import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Card, CardDesc } from '../components/Card'
import { Icon } from '../components/Icon'
import { caseStudy } from '../content/caseStudy'
import { staggerContainer, fadeUpItem } from '../lib/motion'

export function Background() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading
          kicker="Background & Problem"
          title="Why ConvoHub?"
          subtitle={caseStudy.background.summary}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -80px' }}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {caseStudy.background.problems.map((p, i) => (
            <motion.div key={i} variants={fadeUpItem}>
              <Card>
                <div className="flex items-start gap-3">
                  <Icon name={i === 0 ? 'sparkles' : i === 1 ? 'chart' : 'target'} className="w-6 h-6 text-brand-400" />
                  <CardDesc>{p}</CardDesc>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
