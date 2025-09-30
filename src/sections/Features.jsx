import { motion, useTransform, useScroll } from 'framer-motion';
import { useRef } from 'react';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { Card, CardTitle, CardDesc } from '../components/Card';
import { Icon } from '../components/Icon';
import { caseStudy } from '../content/caseStudy';

export function Features() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Map scroll progress to horizontal movement
  // Adjust '-200%' to control how far the cards scroll. More cards = larger value.
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-200%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <Container>
          <SectionHeading
            kicker="Feature Highlights"
            title="Designed for focus and flow"
            subtitle="Colorful, friendly, and thoughtfully pragmatic features."
          />
          <motion.div style={{ x }} className="mt-10 flex gap-5">
            {caseStudy.features.map((f, i) => (
              <div key={i} className="min-w-[80vw] sm:min-w-[45vw] lg:min-w-[25vw]">
                <Card className="h-full">
                  <div className="flex items-center gap-3">
                    <Icon name={f.icon} className="w-7 h-7 text-brand-300" />
                    <CardTitle>{f.title}</CardTitle>
                  </div>
                  <CardDesc className="mt-2">{f.desc}</CardDesc>
                </Card>
              </div>
            ))}
          </motion.div>
        </Container>
      </div>
    </section>
  );
}