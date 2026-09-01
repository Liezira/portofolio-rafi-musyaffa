import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { experience } from '../lib/data';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Experience() {
  const listRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.8', 'end 0.35'],
  });
  const threadScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section id="experience" className="px-6 md:px-12 lg:pl-24 py-28 md:py-36 max-w-[1600px] mx-auto">
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        className="text-3xl md:text-4xl font-medium tracking-tight mb-16 md:mb-20"
      >
        Experience
      </motion.h2>

      <div ref={listRef} className="relative md:pl-7">
        <div className="hidden md:block absolute left-0 top-0 bottom-0 w-px bg-line" />
        <motion.div
          style={{ scaleY: threadScale }}
          className="hidden md:block absolute left-0 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-signal to-amber"
        />

        <div className="flex flex-col">
          {experience.map((item, i) => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.08 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-4 py-10 border-t border-line last:border-b"
            >
              <div className="md:col-span-3 flex flex-col gap-1 md:sticky md:top-28 md:self-start">
                <span className="font-mono text-xs uppercase tracking-widest text-ink-faint">
                  {item.period}
                </span>
                <span className="text-sm text-ink-dim">{item.org}</span>
              </div>

              <div className="md:col-span-9">
                <h3 className="text-2xl md:text-3xl font-medium tracking-tight mb-3">{item.role}</h3>
                <p className="text-ink-dim mb-6 max-w-2xl font-light">{item.summary}</p>

                <ul className="flex flex-col gap-3 max-w-2xl mb-6">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-ink leading-relaxed">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] uppercase tracking-wide text-ink-dim border border-line rounded-full px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
