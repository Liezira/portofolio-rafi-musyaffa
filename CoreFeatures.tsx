import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const features = [
  {
    title: 'Root-Cause First',
    description:
      "I don't just log bugs. I trace them through the stack to find the structural flaw that caused them, ensuring they never return.",
  },
  {
    title: 'Data Integrity',
    description:
      'Every report is only as good as its data. I build validation layers that catch anomalies before they skew your metrics.',
  },
  {
    title: 'Automated Peace of Mind',
    description:
      'Manual testing scales poorly. I write robust automated suites that run quietly in the background, guarding your main branch.',
  },
  {
    title: 'Cross-Functional Bridge',
    description:
      'I speak both engineering and product, translating technical debt into business risk and product requirements into test cases.',
  },
];

export default function CoreFeatures() {
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: targetRef });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 24, mass: 0.3 });
  const x = useTransform(smoothProgress, [0, 1], ['0%', '-75%']);

  return (
    // Was 400vh — cut to a duration that matches how far the row actually
    // has to travel (4 cards × ~40vw), not an arbitrary long pin.
    <section ref={targetRef} className="relative h-[220vh] bg-surface">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-8 md:gap-16 px-6 md:px-24">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="w-[85vw] md:w-[40vw] h-[50vh] md:h-[60vh] shrink-0 border border-line bg-canvas p-8 md:p-16 flex flex-col justify-center relative rounded-3xl"
            >
              <div className="font-mono text-sm tracking-widest text-signal mb-6">
                0{i + 1} // {String(features.length).padStart(2, '0')}
              </div>
              <h3 className="text-3xl md:text-5xl font-medium tracking-tight mb-6">
                {feature.title}
              </h3>
              <p className="text-lg md:text-xl text-ink-dim leading-relaxed font-light">
                {feature.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
