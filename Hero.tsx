import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { profile } from './data';
import MagneticLink from './MagneticLink';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const line = {
  hidden: { y: '110%' },
  show: {
    y: '0%',
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const trace = {
  hidden: { pathLength: 0 },
  show: {
    pathLength: 1,
    transition: { duration: 1.6, delay: 1.1, ease: [0.65, 0, 0.35, 1] as const },
  },
};

const marker = (delay: number) => ({
  hidden: { scale: 0, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] as const } },
});

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress: rawScrollProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollYProgress = useSpring(rawScrollProgress, { stiffness: 120, damping: 26, mass: 0.3 });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5], [0.03, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:pl-24 pt-32 pb-24 max-w-[1600px] mx-auto overflow-hidden"
    >
      {/* Hero Text Parallax */}
      <motion.div 
        style={{ y: bgY, opacity: bgOpacity }} 
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 select-none overflow-hidden"
      >
        <span className="text-[25vw] font-bold tracking-tighter whitespace-nowrap text-signal">
          QA ENGINEER
        </span>
      </motion.div>

      <motion.div style={{ y, opacity, scale }} className="origin-top relative z-10">
        <div className="flex items-center gap-3 mb-8 font-mono text-xs uppercase tracking-widest text-ink-dim">
          <span className="relative flex h-1.5 w-1.5">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-signal" />
          </span>
          <span>{profile.location} · Available for opportunities</span>
        </div>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="text-[11vw] sm:text-[9vw] md:text-[6.4vw] leading-[0.98] font-medium tracking-[-0.03em] max-w-5xl mix-blend-difference text-ink"
        >
          <span className="block overflow-hidden">
            <motion.span variants={line} className="block">
              I find what breaks —
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={line} className="block text-ink-dim">
              before your users do.
            </motion.span>
          </span>
        </motion.h1>

        <motion.svg
          viewBox="0 0 640 48"
          className="mt-8 w-full max-w-xl h-8 md:h-10 mix-blend-difference"
          fill="none"
          initial="hidden"
          animate="show"
          aria-hidden="true"
        >
          <motion.path
            d="M0 24 L70 24 L92 8 L114 40 L142 24 L260 24 L282 6 L302 42 L326 24 L640 24"
            stroke="var(--color-ink-faint)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={trace}
          />
          <motion.circle cx="103" cy="8" r="4" fill="var(--color-amber)" variants={marker(1.55)} />
          <motion.circle cx="293" cy="6" r="4" fill="var(--color-amber)" variants={marker(2.25)} />
        </motion.svg>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end"
        >
          <p className="md:col-span-6 text-base md:text-lg text-ink-dim leading-relaxed max-w-md font-light">
            {profile.summary}
          </p>

          <div className="md:col-span-6 md:col-start-7 flex flex-col md:items-end gap-4">
            <div className="font-mono text-xs uppercase tracking-widest text-ink-faint">
              Currently working as
            </div>
            <div className="h-8 overflow-hidden relative w-full md:text-right">
              {profile.roles.map((role, i) => (
                <motion.span
                  key={role}
                  animate={{ y: (i - roleIndex) * 32 + '%', opacity: i === roleIndex ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 font-medium text-xl text-ink"
                >
                  {role}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <MagneticLink
        href="#about"
        strength={0.4}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        data-cursor="active"
        aria-label="Scroll to about section"
        className="hidden md:flex absolute bottom-12 left-6 md:left-12 lg:left-24 items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-dim hover:text-signal transition-colors z-20"
      >
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" style={{ animationDuration: '2s' }} />
        Scroll
      </MagneticLink>
    </section>
  );
}
