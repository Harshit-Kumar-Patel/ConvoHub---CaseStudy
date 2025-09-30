import { motion } from 'framer-motion';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { Icon } from '../components/Icon';
import { useCaseStudy } from '../context/CaseStudyContext';
import { staggerContainer, fadeUpItem } from '../lib/motion';

export function Impact() {
  const caseStudy = useCaseStudy();
  return (
    <section id="impact" className="py-12 md:py-16">
      <Container>
        <motion.div
          variants={fadeUpItem}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          <SectionHeading
            kicker="Project Impact & Goals"
            title="What success looks like"
            subtitle="Clear, measurable outcomes that guided our design decisions from the start."
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="mt-12 grid md:grid-cols-3 gap-8"
        >
          {caseStudy.impact.map((stat, index) => (
            <motion.div
              key={index}
              variants={fadeUpItem}
              className="group"
            >
              <div className="glass-card-premium p-8 rounded-3xl text-center micro-hover h-full">
                <motion.div
                  className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Icon name={stat.icon} className="w-8 h-8 text-white" />
                </motion.div>
                <div className="text-5xl font-black gradient-text mb-4">
                  <AnimatedCounter
                    value={stat.metric}
                    suffix={stat.suffix}
                    duration={2.5}
                    className="display-font"
                  />
                </div>
                <p className="text-slate-300 text-lg leading-relaxed">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}