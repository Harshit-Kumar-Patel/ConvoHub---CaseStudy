import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Badge } from '../components/Badge'
import { caseStudy } from '../content/caseStudy'
import { staggerContainer, fadeUpItem } from '../lib/motion'

function Table({ title, items, color }) {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
        <h3 className="font-semibold">{title}</h3>
        <Badge color={color}>{items.length} items</Badge>
      </div>
      <ul className="divide-y divide-white/10">
        {items.map((t, i) => (
          <li key={i} className="px-5 py-3 text-slate-300">{t}</li>
        ))}
      </ul>
    </div>
  )
}

export function Tradeoffs() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading
          kicker="Trade-offs & Risks"
          title="Design decisions in the open"
          subtitle="A realistic view of pros, cons, and risks that guide scope."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -80px' }}
          className="mt-6 grid gap-5 md:grid-cols-3"
        >
          <motion.div variants={fadeUpItem}>
            <Table title="Pros" items={caseStudy.tradeoffs.pros} color="green" />
          </motion.div>
          <motion.div variants={fadeUpItem}>
            <Table title="Cons" items={caseStudy.tradeoffs.cons} color="orange" />
          </motion.div>
          <motion.div variants={fadeUpItem}>
            <Table title="Risks" items={caseStudy.tradeoffs.risks} color="red" />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
