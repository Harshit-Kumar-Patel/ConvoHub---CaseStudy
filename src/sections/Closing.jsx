import { motion } from 'framer-motion'
import { Container } from '../components/Container'
import { Divider } from '../components/Divider'
import { Button } from '../components/Button'
import { useCaseStudy } from '../context/CaseStudyContext'
import { Icon } from '../components/Icon'
import { scaleIn, fadeUpItem, staggerContainer } from '../lib/motion'

export function Closing() {
  const caseStudy = useCaseStudy()
  const aboutLabel = caseStudy.personal?.name ? `About ${caseStudy.personal.name}` : 'About the Author'
  return (
    <footer className="py-12 md:py-14">
      <Container>
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="glass rounded-3xl p-6 md:p-8"
        >
          <div className="text-center">
            <motion.h3 variants={fadeUpItem} className="text-2xl md:text-3xl font-bold gradient-text">Project Outcome</motion.h3>
            <motion.p variants={fadeUpItem} className="mt-2.5 text-slate-300 max-w-2xl mx-auto">{caseStudy.closing.outcome}</motion.p>
            <motion.p variants={fadeUpItem} className="mt-1.5 text-slate-400 text-sm">{caseStudy.closing.note}</motion.p>
          </div>

          {/* Section divider between Outcome and Contact */}
          <Divider className="my-6 md:my-8" />

          {caseStudy.personal && (
            <motion.div variants={fadeUpItem} className="mt-8 mb-2 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                {aboutLabel}
              </div>
            </motion.div>
          )}

          {/* Personal details card */}
          {caseStudy.personal && (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mt-8 grid gap-6 md:grid-cols-[1fr_2fr] items-center"
            >
              <motion.div variants={fadeUpItem} className="flex flex-col items-center md:items-start">
                {/* Optional avatar placeholder - can be wired if provided later */}
                <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-brand-600 to-violet-600 flex items-center justify-center text-white font-bold text-xl select-none">
                  {(caseStudy.personal.name || 'U')[0]}
                </div>
              </motion.div>
              <motion.div variants={fadeUpItem}>
                <div className="flex flex-col gap-1">
                  <h4 className="text-xl md:text-2xl font-semibold">{caseStudy.personal.name}</h4>
                  <p className="text-slate-300">{caseStudy.personal.title}</p>
                  {caseStudy.personal.location && <p className="text-slate-400 text-sm">{caseStudy.personal.location}</p>}
                </div>
                {caseStudy.personal.bio && (
                  <p className="mt-3 text-slate-300">{caseStudy.personal.bio}</p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {caseStudy.personal.email && (
                    <Button href={`mailto:${caseStudy.personal.email}`} variant="secondary" className="px-4 py-2">Email Me</Button>
                  )}
                  {caseStudy.personal.resumeUrl && (
                    <Button href={caseStudy.personal.resumeUrl} variant="gradient" className="px-4 py-2" target="_blank" rel="noopener noreferrer">Download Resume</Button>
                  )}
                  {caseStudy.closing.prototypeUrl && (
                    <Button href={caseStudy.closing.prototypeUrl} variant="ghost" className="px-4 py-2">Explore Prototype</Button>
                  )}
                </div>
                <div className="mt-4 flex items-center gap-4 text-slate-300">
                  {caseStudy.personal.socials?.linkedin && (
                    <a href={caseStudy.personal.socials.linkedin} className="hover:text-white" target="_blank" rel="noreferrer">
                      <Icon name="Linkedin" className="w-5 h-5" />
                    </a>
                  )}
                  {caseStudy.personal.socials?.github && (
                    <a href={caseStudy.personal.socials.github} className="hover:text-white" target="_blank" rel="noreferrer">
                      <Icon name="Github" className="w-5 h-5" />
                    </a>
                  )}
                  {caseStudy.personal.socials?.portfolio && (
                    <a href={caseStudy.personal.socials.portfolio} className="hover:text-white" target="_blank" rel="noreferrer">
                      <Icon name="Globe" className="w-5 h-5" />
                    </a>
                  )}
                  {caseStudy.personal.phone && (
                    <a href={`tel:${caseStudy.personal.phone}`} className="text-sm text-slate-400 hover:text-slate-200">
                      {caseStudy.personal.phone}
                    </a>
                  )}
                  {caseStudy.personal.availability && (
                    <span className="text-xs text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2 py-1">
                      {caseStudy.personal.availability}
                    </span>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
        <p className="mt-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} ConvoHub — Case Study</p>
      </Container>
    </footer>
  )
}