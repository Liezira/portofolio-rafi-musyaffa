import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { profile, sections } from '../lib/data';
import MagneticLink from './MagneticLink';

type Props = {
  active: string;
};

export default function Nav({ active }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 32);
  });

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 md:px-12 py-5 flex justify-between items-center border-b transition-colors duration-500 ${
          scrolled
            ? 'bg-canvas/75 backdrop-blur-md border-line'
            : 'bg-transparent border-transparent'
        }`}
      >
        <a
          href="#hero"
          className="font-mono text-xs tracking-wide uppercase text-ink"
          onClick={() => setOpen(false)}
        >
          Rafi Musyaffa Ahmad
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {sections.slice(1).map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`underline-draw font-mono text-xs uppercase tracking-wide transition-colors duration-300 ${
                active === section.id ? 'text-ink' : 'text-ink-dim'
              }`}
            >
              {section.label}
            </a>
          ))}
          <MagneticLink
            href={`mailto:${profile.email}`}
            data-cursor="active"
            className="font-mono text-xs uppercase tracking-wide text-ink border border-line rounded-full px-4 py-2 transition-colors duration-300 hover:border-signal hover:text-signal"
          >
            Get in touch
          </MagneticLink>
        </nav>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden relative z-50 flex h-9 w-9 flex-col items-center justify-center gap-[5px]"
        >
          <span
            className={`block h-px w-5 bg-ink transition-transform duration-300 ${
              open ? 'translate-y-[3px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-px w-5 bg-ink transition-transform duration-300 ${
              open ? '-translate-y-[3px] -rotate-45' : ''
            }`}
          />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-canvas flex flex-col justify-center px-6 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {sections.slice(1).map((section, i) => (
                <motion.a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="text-4xl font-medium tracking-tight py-3 text-ink"
                >
                  {section.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
