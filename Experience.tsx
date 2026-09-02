import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useInView, AnimatePresence } from 'framer-motion';
import { SectionHeader } from './components/ui/SectionHeader';
import { experience, type ExperienceItem as ExperienceItemType } from './data';

function ExperienceItem({
  item,
  index,
  setActiveIndex,
}: {
  item: ExperienceItemType;
  index: number;
  setActiveIndex: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: "-45% 0px -45% 0px", amount: 'some' });

  useEffect(() => {
    if (isInView) {
      setActiveIndex(index);
    }
  }, [isInView, index, setActiveIndex]);

  return (
    <div ref={ref} className="py-12 md:py-0 md:h-[50vh] flex flex-col justify-center">
      <motion.div
        animate={{ opacity: isInView ? 1 : 0.3, scale: isInView ? 1 : 0.95 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-2"
      >
        <span className={`font-mono text-xs uppercase tracking-widest transition-colors ${isInView ? 'text-signal' : 'text-ink-faint'}`}>
          {item.period}
        </span>
        <h3 className={`text-2xl md:text-4xl font-medium tracking-tight transition-colors ${isInView ? 'text-ink' : 'text-ink-dim'}`}>
          {item.org}
        </h3>
        <span className={`text-sm md:text-base transition-colors ${isInView ? 'text-amber' : 'text-ink-dim/50'}`}>
          {item.role}
        </span>

        {/* Mobile Details - only visible on small screens */}
        <div className="md:hidden mt-6 flex flex-col gap-6">
          <p className="text-ink-dim leading-relaxed font-light text-sm">{item.summary}</p>
          <ul className="flex flex-col gap-3">
            {item.points.map((point: string) => (
              <li key={point} className="flex gap-3 text-sm text-ink leading-relaxed">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                {point}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 mt-2">
            {item.stack.map((tech: string) => (
              <span
                key={tech}
                className="font-mono text-[10px] uppercase tracking-wide text-ink-dim border border-line rounded-full px-3 py-1"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const listRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.8', 'end 0.35'],
  });
  const threadScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const activeItem = experience[activeIndex] || experience[0];

  return (
    <section id="experience" className="px-6 md:px-12 lg:pl-24 pt-28 md:pt-36 pb-12 md:pb-20 max-w-[1600px] mx-auto">
      <SectionHeader title="Experience" className="mb-8 md:mb-16" />

      <div ref={listRef} className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        {/* Left Side: Scrollable List */}
        <div className="md:col-span-5 relative">
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-px bg-line/50 -ml-8" />
          <motion.div
            style={{ scaleY: threadScale }}
            className="hidden md:block absolute left-0 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-signal to-amber -ml-8"
          />
          
          <div className="flex flex-col md:pb-12">
            {experience.map((item, i) => (
              <ExperienceItem 
                key={item.id} 
                item={item} 
                index={i} 
                setActiveIndex={setActiveIndex} 
              />
            ))}
          </div>
        </div>

        {/* Right Side: Sticky Details */}
        <div className="md:col-span-7 hidden md:block">
          <div className="sticky top-1/4 min-h-[50vh] p-8 md:p-12 rounded-3xl border border-line bg-surface/40 backdrop-blur-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <h4 className="text-2xl font-medium tracking-tight mb-4">{activeItem.role}</h4>
                <p className="text-ink-dim mb-8 leading-relaxed font-light">{activeItem.summary}</p>
                
                <ul className="flex flex-col gap-4 mb-10">
                  {activeItem.points.map((point) => (
                    <li key={point} className="flex gap-4 text-sm text-ink leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {activeItem.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] uppercase tracking-wide text-ink-dim border border-line rounded-full px-4 py-1.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
