import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { Card, CardDesc } from '../components/Card'
import { Icon } from '../components/Icon'
import { useCaseStudy } from '../context/CaseStudyContext'
import { staggerContainer, fadeUpItem } from '../lib/motion'

export function Background() {
  const caseStudy = useCaseStudy()
  const icons = ['MessageSquareWarning', 'MessagesSquare', 'ShieldCheck', 'ShieldAlert', 'LineChart'];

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
          viewport={{ once: true, margin: '0px 0px -100px' }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {caseStudy.background.problems.map((p, i) => {
            const isObj = typeof p === 'object' && p !== null
            const iconName = isObj && p.icon ? p.icon : icons[i % icons.length]
            const text = isObj && p.text ? p.text : String(p)
            return (
            <motion.div key={i} variants={fadeUpItem}>
              <div className="glass-card-premium p-6 h-full micro-hover">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-brand-600 to-violet-600 flex items-center justify-center flex-shrink-0">
                    <Icon name={iconName} className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-slate-300">{text}</p>
                </div>
              </div>
            </motion.div>
            )
          })}
        </motion.div>
      </Container>
    </section>
  )
}