import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Card } from '../components/Card'
import { useCaseStudy } from '../context/CaseStudyContext'
import { staggerContainer, fadeUpItem, scaleIn } from '../lib/motion'

function Bar({ label, value }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm text-slate-300">
        <span>{label}</span>
        <span className="font-semibold text-slate-200">{value}%</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-white/10">
        <motion.div
          className="h-2 rounded-full bg-brand-500"
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        />
      </div>
    </div>
  )
}

export function Research() {
  const caseStudy = useCaseStudy()
  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading
          kicker="Appendix / Research"
          title="Signals that shaped the solution"
          subtitle="Charts, metrics, and survey insights collected from student interviews and polls."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <motion.div variants={scaleIn} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Card className="space-y-3">
              <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-3">
                {caseStudy.research.survey.map((s, i) => (
                  <motion.div key={i} variants={fadeUpItem}>
                    <Bar label={s.label} value={s.value} />
                  </motion.div>
                ))}
              </motion.div>
            </Card>
          </motion.div>
          <motion.div variants={scaleIn} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Card className="space-y-2.5">
              <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-2.5">
                {caseStudy.research.insights.map((ins, i) => (
                  <motion.div key={i} variants={fadeUpItem}>
                    <div className="flex items-start gap-3">
                      <div className="mt-1 h-2 w-2 rounded-full bg-brand-400" />
                      <p className="text-slate-300">{ins}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}