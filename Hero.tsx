import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { profile } from '../lib/data';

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

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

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
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:pl-24 pt-32 pb-24 max-w-[1600px] mx-auto"
    >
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
        className="text-[11vw] sm:text-[9vw] md:text-[6.4vw] leading-[0.98] font-medium tracking-[-0.03em] max-w-5xl"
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

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end"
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

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        data-cursor="active"
        aria-label="Scroll to about section"
        className="hidden md:flex absolute bottom-12 left-6 md:left-12 lg:left-24 items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-dim hover:text-ink transition-colors"
      >
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" style={{ animationDuration: '2s' }} />
        Scroll
      </motion.a>
    </section>
  );
}
