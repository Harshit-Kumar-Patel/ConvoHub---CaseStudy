import { motion } from 'framer-motion';
import { Container } from '../components/Container';
import { useCaseStudy } from '../context/CaseStudyContext';

const headingVariants = {
  hidden: { opacity: 0 },
  show: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: i * 0.1 },
  }),
};

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 10,
    filter: 'blur(8px)',
  },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export function Vision() {
  const caseStudy = useCaseStudy();
  const headlineWords = caseStudy.vision.headline.split(' ');
  const narrativeWords = caseStudy.vision.narrative.split(' ');

  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
            Vision Narrative
          </div>
          <motion.h2
            variants={headingVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold leading-tight"
          >
            {headlineWords.map((word, index) => (
              <motion.span key={index} variants={wordVariants} className="inline-block mr-2 gradient-text">
                {word}
              </motion.span>
            ))}
          </motion.h2>

          <motion.p
            variants={headingVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-4 text-slate-300"
          >
            {narrativeWords.map((word, index) => (
              <motion.span key={index} variants={wordVariants} className="inline-block mr-[0.25em]">
                {word}
              </motion.span>
            ))}
          </motion.p>
        </div>
      </Container>
    </section>
  );
}