import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { sections } from '../lib/data';

type Props = {
  active: string;
};

/**
 * A vertical rail fixed to the left edge on larger screens. It does two
 * honest jobs at once: shows how far down the page you are (the filled
 * trace), and lets you jump between sections (the ticks). No decoration
 * that isn't also information.
 */
export default function SignalRail({ active }: Props) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <nav
      aria-label="Section progress"
      className="hidden lg:flex fixed left-8 top-0 h-screen w-6 z-30 flex-col items-center justify-center pointer-events-none"
    >
      <div className="relative h-[38vh] w-px pointer-events-auto">
        <div className="absolute inset-0 bg-signal-dim/40" />
        <motion.div
          className="absolute top-0 left-0 w-px bg-gradient-to-b from-signal to-amber origin-top"
          style={{ scaleY: progress, height: '100%' }}
        />
        <div className="absolute inset-0 flex flex-col justify-between">
          {sections.map((section, i) => {
            const isActive = active === section.id;
            const isLate = i >= sections.length - 2;
            const dotColor = isLate ? 'var(--color-amber)' : 'var(--color-signal)';
            return (
              <div
                key={section.id}
                className="relative flex items-center"
                style={{ transform: 'translateY(-50%)' }}
                onMouseEnter={() => setHovered(section.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <a
                  href={`#${section.id}`}
                  aria-label={`Go to ${section.label}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="relative -left-[3px] block h-[7px] w-[7px] rounded-full transition-colors duration-300"
                  style={{
                    backgroundColor: isActive ? dotColor : 'var(--color-ink-faint)',
                  }}
                />
                <span
                  className={`absolute left-4 whitespace-nowrap font-mono text-[10px] uppercase tracking-widest transition-all duration-300 ${
                    hovered === section.id || isActive
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-1'
                  }`}
                  style={{ color: isActive ? 'var(--color-ink)' : 'var(--color-ink-dim)' }}
                >
                  {section.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
