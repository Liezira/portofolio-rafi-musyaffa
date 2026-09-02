import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { SectionHeader } from './components/ui/SectionHeader';
import { education, stats } from './data';
import StatCounter from './StatCounter';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

function ZoomParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 24,
    restDelta: 0.001,
  });

  const scale4 = useTransform(smoothProgress, [0, 1], [1, 5]);
  const scale5 = useTransform(smoothProgress, [0, 1], [1, 6]);
  const scale6 = useTransform(smoothProgress, [0, 1], [1, 7]);
  const scale8 = useTransform(smoothProgress, [0, 1], [1, 9]);
  const scale9 = useTransform(smoothProgress, [0, 1], [1, 10]);

  const opacity = useTransform(smoothProgress, [0.75, 1], [1, 0]);
  const textOpacity = useTransform(smoothProgress, [0.1, 0.3], [1, 0]);

  const pictures = [
    {
      src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
      scale: scale4,
      className: 'w-[80vw] h-[45vh] md:w-[28vw] md:h-[35vh] z-20',
    },
    {
      src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
      scale: scale5,
      className: 'w-[40vw] h-[25vh] -top-[35vh] -left-[20vw] md:w-[24vw] md:h-[32vh]',
    },
    {
      src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop',
      scale: scale6,
      className: 'w-[40vw] h-[25vh] -top-[30vh] left-[25vw] md:w-[22vw] md:h-[28vh]',
    },
    {
      src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
      scale: scale5,
      className: 'w-[45vw] h-[28vh] top-[32vh] -left-[22vw] md:w-[22vw] md:h-[28vh]',
    },
    {
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
      scale: scale6,
      className: 'w-[45vw] h-[28vh] top-[34vh] left-[18vw] md:w-[26vw] md:h-[28vh]',
    },
    {
      src: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=800&auto=format&fit=crop',
      scale: scale8,
      className: 'hidden md:block w-[18vw] h-[22vh] top-[5vh] -left-[45vw]',
    },
    {
      src: 'https://images.unsplash.com/photo-1607799279861-4dd93b853819?q=80&w=800&auto=format&fit=crop',
      scale: scale9,
      className: 'hidden md:block w-[16vw] h-[24vh] -top-[2vh] left-[45vw]',
    },
  ];

  return (
    // Was 350vh — trimmed hard. The zoom math (scale 0→1 progress) is unchanged,
    // it just now plays out over a much shorter, snappier scroll distance.
    <div ref={containerRef} className="h-[190vh] relative mb-16 md:mb-20">
      <div className="sticky top-0 h-screen overflow-hidden bg-canvas flex items-center justify-center">
        {/* Glowing backdrop — kept small and quiet, not the main event */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-25 pointer-events-none">
          <div className="w-[50vw] h-[50vw] bg-signal/10 rounded-full blur-[110px]" />
        </div>

        {/* Subtle grid */}
        <div className="absolute inset-0 z-0 opacity-40 pointer-events-none bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

        {/* Two code-glyph ornaments — quiet, not four competing for attention */}
        <motion.div style={{ scale: scale6, opacity }} className="absolute top-[20%] left-[15%] font-mono text-signal/25 text-4xl z-10 font-bold pointer-events-none">{'</>'}</motion.div>
        <motion.div style={{ scale: scale8, opacity }} className="absolute bottom-[20%] right-[15%] font-mono text-amber/20 text-6xl z-10 font-bold pointer-events-none">{'{ }'}</motion.div>

        {pictures.map(({ src, scale, className }, i) => (
          <motion.div
            key={i}
            style={{ scale, opacity }}
            className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-20 pointer-events-none"
          >
            <div className={`relative ${className}`}>
              {i === 0 && (
                <div className="absolute inset-0 bg-surface/60 backdrop-blur-md flex flex-col items-center justify-center z-10 rounded-2xl border border-signal/30 shadow-[0_0_40px_rgba(127,166,196,0.15)]">
                  <span className="font-mono text-sm md:text-xl uppercase tracking-widest text-signal font-bold mb-2 drop-shadow-md">
                    Root Cause
                  </span>
                  <span className="w-12 h-px bg-signal/50" />
                </div>
              )}
              <img src={src} className="w-full h-full object-cover rounded-2xl shadow-2xl border border-line/50" alt="" />
            </div>
          </motion.div>
        ))}

        <motion.p
          style={{ opacity: textOpacity }}
          className="absolute bottom-12 inset-x-0 text-center text-ink-dim font-mono text-sm tracking-widest uppercase z-30 pointer-events-none"
        >
          Keep scrolling
        </motion.p>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about">
      <ZoomParallax />

      <div className="px-6 md:px-12 lg:pl-24 pb-24 md:pb-32 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="md:col-span-4"
          >
            <SectionHeader title="About" className="leading-tight" />
            <p className="mt-4 text-sm text-ink-dim font-mono">
              {education.degree}
              <br />
              {education.school} · {education.period}
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="md:col-span-7 md:col-start-6"
          >
            <p className="text-xl md:text-3xl leading-snug md:leading-snug font-light text-ink max-w-3xl">
              I spend my days building systems, then trying to break them{' '}
              <span className="text-ink font-medium">on purpose</span>, so users never have to. My
              work spans{' '}
              <span className="text-ink font-medium">full-stack engineering</span>,{' '}
              <span className="text-ink font-medium">QA</span>, and{' '}
              <span className="text-ink font-medium">data analysis</span> — architecting
              multi-tenant platforms, tracing bugs to their root cause, and designing validation
              rules that catch bad data before it reaches a report.
            </p>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12 border-t border-line pt-10">
              {stats.map((stat, i) => (
                <StatCounter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  detail={stat.detail}
                  delay={i * 0.1}
                  accent={i % 2 === 0 ? 'signal' : 'amber'}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
