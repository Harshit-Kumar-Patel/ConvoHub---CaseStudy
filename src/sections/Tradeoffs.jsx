import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { ComparisonCard } from '../components/ComparisonCard'
import { useCaseStudy } from '../context/CaseStudyContext'
import { staggerContainer, fadeUpItem } from '../lib/motion'

export function Tradeoffs() {
  const caseStudy = useCaseStudy()
  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading
          kicker="Trade-offs & Risks"
          title="Design decisions in the open"
          subtitle="A realistic view of pros, cons, and risks that guided the project scope and focus."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -100px' }}
          className="mt-12 grid gap-8 md:grid-cols-2"
        >
          <motion.div variants={fadeUpItem}>
            <ComparisonCard title="Pros" items={caseStudy.tradeoffs.pros} color="green" />
          </motion.div>
          <motion.div variants={fadeUpItem}>
            <ComparisonCard title="Cons & Risks" items={[...caseStudy.tradeoffs.cons, ...caseStudy.tradeoffs.risks]} color="red" />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}