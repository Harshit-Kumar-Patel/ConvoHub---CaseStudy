import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { useCaseStudy } from '../context/CaseStudyContext'
import { scaleIn, fadeUpItem, staggerContainer } from '../lib/motion'

export function Closing() {
  const caseStudy = useCaseStudy()
  return (
    <footer className="py-12 md:py-14">
      <Container>
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="glass rounded-3xl p-6 md:p-8 text-center"
        >
          <motion.h3 variants={fadeUpItem} className="text-2xl md:text-3xl font-bold gradient-text">Project Outcome</motion.h3>
          <motion.p variants={fadeUpItem} className="mt-2.5 text-slate-300 max-w-2xl mx-auto">{caseStudy.closing.outcome}</motion.p>
          <motion.p variants={fadeUpItem} className="mt-1.5 text-slate-400 text-sm">{caseStudy.closing.note}</motion.p>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-6 flex items-center justify-center gap-3"
          >
            <motion.div variants={fadeUpItem}>
              <Button href={caseStudy.closing.prototypeUrl} variant="gradient" className="px-6 py-3">Explore Prototype</Button>
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <Button href={caseStudy.closing.contactUrl} variant="secondary" className="px-6 py-3">{caseStudy.closing.contactCta}</Button>
            </motion.div>
          </motion.div>
        </motion.div>
        <p className="mt-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} ConvoHub — Case Study</p>
      </Container>
    </footer>
  )
}