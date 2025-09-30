import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Card, CardTitle, CardDesc } from '../components/Card'
import { Badge } from '../components/Badge'
import { caseStudy } from '../content/caseStudy'
import { staggerContainer, fadeUpItem } from '../lib/motion'

export function Goals() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading
          title="What success looks like"
          subtitle="Clear, measurable outcomes that guide design decisions."
        />

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -80px' }}
            className="space-y-2"
          >
            {caseStudy.goals.map((g, i) => (
              <motion.div key={i} variants={fadeUpItem}>
                <Card className="p-4">
                  <CardTitle>{g.title}</CardTitle>
                  <CardDesc className="mt-1">{g.desc}</CardDesc>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -80px' }}
            className="space-y-2"
          >
            {caseStudy.hypothesis.map((h, i) => (
              <motion.div key={i} variants={fadeUpItem}>
                <div className="glass rounded-2xl p-4">
                  <Badge color="purple">Hypothesis</Badge>
                  <p className="mt-2 text-slate-300">{h}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
