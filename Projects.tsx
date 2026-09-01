import { useRef } from 'react';
import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, GitMerge, ShieldCheck, TestTube2 } from 'lucide-react';
import { featuredProject, type ProjectModule } from '../lib/data';

const icons = {
  validation: ShieldCheck,
  testing: TestTube2,
  debugging: GitMerge,
};

const topClasses = ['top-24', 'top-[7.5rem]', 'top-[9rem]'];
const zClasses = ['z-10', 'z-20', 'z-30'];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

type CardProps = {
  module: ProjectModule;
  index: number;
};

function ProjectCard({ module, index }: CardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const Icon = icons[module.id as keyof typeof icons] ?? ShieldCheck;

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const brightness = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  const filter = useMotionTemplate`brightness(${brightness})`;

  return (
    <div ref={wrapperRef} className={`relative md:h-[145vh] ${zClasses[index] ?? 'z-10'}`}>
      <div className={`md:sticky ${topClasses[index] ?? 'top-24'} mb-8 md:mb-0`}>
        <motion.div
          style={{ scale, filter }}
          className="w-full rounded-3xl border border-line bg-surface/80 backdrop-blur-sm p-8 md:p-12 lg:p-14 flex flex-col justify-between min-h-[auto] md:min-h-[58vh] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]"
        >
          <div>
            <div className="flex items-center justify-between mb-8">
              <Icon className="w-8 h-8 md:w-10 md:h-10 text-signal" strokeWidth={1.5} />
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                {String(index + 1).padStart(2, '0')} / {String(featuredProject.modules.length).padStart(2, '0')}
              </span>
            </div>

            <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint block mb-2">
              {module.tag}
            </span>
            <h4 className="text-2xl md:text-4xl font-medium tracking-tight max-w-2xl mb-8 md:mb-10">
              {module.title}
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                  Problem
                </span>
                <p className="mt-2 text-sm text-ink-dim leading-relaxed">{module.problem}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-signal">
                  Approach
                </span>
                <p className="mt-2 text-sm text-ink-dim leading-relaxed">{module.solution}</p>
              </div>
              <div className="pl-4 border-l border-amber-dim/60">
                <span className="font-mono text-[10px] uppercase tracking-widest text-amber">
                  Impact
                </span>
                <p className="mt-2 text-sm text-ink leading-relaxed">{module.impact}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-10">
            {module.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] uppercase tracking-wide text-ink-dim border border-line rounded-full px-3 py-1"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="px-6 md:px-12 lg:pl-24 py-28 md:py-36 max-w-[1600px] mx-auto">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-6 mb-16 md:mb-24"
      >
        <div className="md:col-span-4">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight">Featured work</h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <div className="flex items-baseline gap-3 flex-wrap mb-3">
            <h3 className="text-2xl md:text-3xl font-medium tracking-tight">{featuredProject.name}</h3>
            <span className="font-mono text-xs uppercase tracking-wide text-ink-dim">
              {featuredProject.tagline}
            </span>
          </div>
          <p className="text-ink-dim font-light max-w-2xl mb-5">{featuredProject.description}</p>
          <div className="flex flex-wrap gap-2">
            {featuredProject.stack.map((tech) => (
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

      <div className="relative">
        {featuredProject.modules.map((module, i) => (
          <ProjectCard key={module.id} module={module} index={i} />
        ))}
      </div>

      <motion.a
        href="https://github.com/Liezira"
        target="_blank"
        rel="noreferrer"
        data-cursor="active"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="underline-draw relative z-40 mt-16 md:mt-24 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-dim hover:text-ink transition-colors"
      >
        More projects on GitHub
        <ArrowUpRight className="w-3.5 h-3.5" />
      </motion.a>
    </section>
  );
}
