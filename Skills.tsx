import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { skills, type SkillGroup } from '../lib/data';

const fadeIn = {
  hidden: { opacity: 0, scale: 0.98 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

// Alternate direction/strength per column so the grid drifts with a little
// depth as you scroll past it — subtle enough not to hurt legibility of a
// text list.
const speeds = [0.5, -0.35, 0.65, -0.5];

type ColumnProps = {
  group: SkillGroup;
  index: number;
  hovered: string | null;
  onHover: (key: string | null) => void;
};

function SkillColumn({ group, index, hovered, onHover }: ColumnProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const speed = speeds[index % speeds.length];
  const y = useTransform(scrollYProgress, [0, 1], [speed * 36, speed * -36]);

  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.1 }}
    >
      <motion.div ref={ref} style={{ y }}>
        <h3 className="font-mono text-xs uppercase tracking-widest text-ink-faint border-b border-line pb-4 mb-6 flex items-center gap-2">
          <span className={`h-1 w-1 rounded-full ${index % 2 === 0 ? 'bg-signal' : 'bg-amber'}`} />
          {group.label}
        </h3>
        <ul className="flex flex-col gap-1">
          {group.items.map((item) => {
            const key = `${group.id}-${item.name}`;
            const isHovered = hovered === key;
            const accentClass = index % 2 === 0 ? 'text-signal' : 'text-amber';
            return (
              <li
                key={key}
                onMouseEnter={() => onHover(key)}
                onMouseLeave={() => onHover(null)}
                className="py-2.5 border-b border-line/40 last:border-b-0"
              >
                <div
                  className={`text-sm md:text-base transition-colors duration-300 ${
                    isHovered ? accentClass : 'text-ink'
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
    </motion.div>
  );
}

export default function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="skills" className="px-6 md:px-12 lg:pl-24 py-28 md:py-36 max-w-[1600px] mx-auto overflow-hidden">
      <motion.h2
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
        className="text-3xl md:text-4xl font-medium tracking-tight mb-16 md:mb-20"
      >
        Toolkit
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-16">
        {skills.map((group, i) => (
          <SkillColumn key={group.id} group={group} index={i} hovered={hovered} onHover={setHovered} />
        ))}
      </div>
    </section>
  );
}
