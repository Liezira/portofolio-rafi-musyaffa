import { useState } from 'react';
import { motion } from 'framer-motion';
import { skills } from '../lib/data';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="skills" className="px-6 md:px-12 lg:pl-24 py-28 md:py-36 max-w-[1600px] mx-auto">
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        className="text-3xl md:text-4xl font-medium tracking-tight mb-16 md:mb-20"
      >
        Toolkit
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-16">
        {skills.map((group, gi) => (
          <motion.div
            key={group.id}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: gi * 0.08 }}
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-ink-faint border-b border-line pb-4 mb-6">
              {group.label}
            </h3>
            <ul className="flex flex-col gap-1">
              {group.items.map((item) => {
                const key = `${group.id}-${item.name}`;
                const isHovered = hovered === key;
                return (
                  <li
                    key={key}
                    onMouseEnter={() => setHovered(key)}
                    onMouseLeave={() => setHovered(null)}
                    className="py-2.5 border-b border-line/40 last:border-b-0"
                  >
                    <div
                      className={`text-sm md:text-base transition-colors duration-300 ${
                        isHovered ? 'text-signal' : 'text-ink'
                      }`}
                    >
                      {item.name}
                    </div>
                    <motion.p
                      initial={false}
                      animate={{
                        height: isHovered ? 'auto' : 0,
                        opacity: isHovered ? 1 : 0,
                        marginTop: isHovered ? 6 : 0,
                      }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="text-xs text-ink-dim leading-relaxed overflow-hidden"
                    >
                      {item.detail}
                    </motion.p>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
