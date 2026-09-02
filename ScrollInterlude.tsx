import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { profile } from './data';
import MagneticLink from './MagneticLink';
import { Mail } from 'lucide-react';

const TOP_TEXT = 'STILL SCROLLING?';
const REVEAL_TEXT = "Let's build something reliable.";

/**
 * A short pinned moment between the case studies and the contact CTA.
 * "STILL SCROLLING?" is rendered as two half-height, overflow-hidden
 * strips stacked to read as one line; on scroll the top strip slides
 * up and away while the bottom strip slides down and away, exposing
 * the real line sitting behind them. A breather, not a detour — it
 * gets a short runway so it never feels like a stall.
 */
export default function ScrollInterlude() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: rawProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });
  const scrollYProgress = useSpring(rawProgress, { stiffness: 120, damping: 26, mass: 0.3 });

  const topY = useTransform(scrollYProgress, [0.15, 0.6], ['0vh', '-40vh']);
  const bottomY = useTransform(scrollYProgress, [0.15, 0.6], ['0vh', '40vh']);
  const splitOpacity = useTransform(scrollYProgress, [0.55, 0.72], [1, 0]);
  
  const revealOpacity = useTransform(scrollYProgress, [0.4, 0.7], [0, 1]);
  const revealScale = useTransform(scrollYProgress, [0.4, 0.7], [0.94, 1]);
  
  const ctaOpacity = useTransform(scrollYProgress, [0.55, 0.75], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.55, 0.75], [30, 0]);

  return (
    // Was 200vh — trimmed; the reveal choreography (see the 0.15-0.75
    // progress windows above) plays out identically, just faster.
    <div ref={wrapperRef} className="relative h-[160vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden px-6">
        
        <motion.div
          style={{ opacity: revealOpacity, scale: revealScale }}
          className="absolute flex flex-col items-center justify-center gap-10"
        >
          <p className="text-3xl md:text-6xl font-medium tracking-tight text-ink text-center max-w-3xl">
            {REVEAL_TEXT}
          </p>
          
          <motion.div style={{ opacity: ctaOpacity, y: ctaY }}>
            <MagneticLink
              href={`mailto:${profile.email}`}
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-signal text-canvas font-medium tracking-wide transition-all hover:scale-105 active:scale-95"
            >
              Get in Touch
              <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </MagneticLink>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: splitOpacity }}
          className="flex flex-col items-center"
          aria-hidden="true"
        >
          <motion.div style={{ y: topY }} className="h-[0.55em] overflow-hidden relative w-full">
            <div className="absolute inset-x-0 top-0 text-center font-mono text-[9vw] md:text-6xl uppercase tracking-tight text-ink-faint leading-none">
              {TOP_TEXT}
            </div>
          </motion.div>
          <motion.div style={{ y: bottomY }} className="h-[0.55em] overflow-hidden relative w-full">
            <div
              style={{ top: '-0.55em' }}
              className="absolute inset-x-0 text-center font-mono text-[9vw] md:text-6xl uppercase tracking-tight text-ink-faint leading-none"
            >
              {TOP_TEXT}
            </div>
          </motion.div>
        </motion.div>

        <span className="sr-only">{REVEAL_TEXT}</span>
      </div>
    </div>
  );
}
