import { useRef } from 'react';
import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, GitMerge, GraduationCap, ShieldCheck, TestTube2, Timer } from 'lucide-react';
import { SectionHeader } from './components/ui/SectionHeader';
import { featuredProject, otherProjects, type OtherProject, type ProjectModule } from './data';

const icons = {
  validation: ShieldCheck,
  testing: TestTube2,
  debugging: GitMerge,
};

const otherIcons: Record<string, typeof GraduationCap> = {
  zidu: GraduationCap,
  'ruang-simulasi': Timer,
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
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });
  const scale = useTransform(smoothProgress, [0, 1], [1, 0.93]);
  const brightness = useTransform(smoothProgress, [0, 1], [1, 0.5]);
  const filter = useMotionTemplate`brightness(${brightness})`;

  return (
    // Was 145vh per card (435vh total) — tightened so the peel-away
    // effect still reads clearly without long dead scroll between cards.
    <div ref={wrapperRef} className={`relative md:h-[108vh] ${zClasses[index] ?? 'z-10'}`}>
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

type OtherCardProps = {
  project: OtherProject;
};

function OtherProjectCard({ project }: OtherCardProps) {
  const Icon = otherIcons[project.id] ?? GraduationCap;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="rounded-3xl border border-line bg-surface/60 backdrop-blur-sm p-8 md:p-10 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <Icon className="w-7 h-7 text-signal" strokeWidth={1.5} />
        <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">{project.role}</span>
      </div>

      <h4 className="text-xl md:text-2xl font-medium tracking-tight mb-1">{project.name}</h4>
      <span className="font-mono text-[11px] uppercase tracking-widest text-ink-dim block mb-4">
        {project.tagline}
      </span>
      <p className="text-sm text-ink-dim leading-relaxed mb-6">{project.description}</p>

      <ul className="space-y-2.5 mb-8">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-sm text-ink-dim leading-relaxed">
            <span className="mt-2 h-1 w-1 rounded-full bg-signal flex-shrink-0" />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 mt-auto pt-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="font-mono text-[11px] uppercase tracking-wide text-ink-dim border border-line rounded-full px-3 py-1"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="px-6 md:px-12 lg:pl-24 pt-12 md:pt-20 pb-24 md:pb-32 max-w-[1600px] mx-auto">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-6 mb-14 md:mb-20"
      >
        <div className="md:col-span-4">
          <SectionHeader title="Featured work" />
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

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-40 mt-20 md:mt-28"
      >
        <div className="mb-8 md:mb-10">
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint block mb-3">
            Other systems
          </span>
          <h3 className="text-2xl md:text-3xl font-medium tracking-tight max-w-xl">
            Two more platforms built solo, end to end
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {otherProjects.map((project) => (
            <OtherProjectCard key={project.id} project={project} />
          ))}
        </div>
      </motion.div>

      <motion.a
        href="https://github.com/Liezira"
        target="_blank"
        rel="noreferrer"
        data-cursor="active"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="underline-draw relative z-40 mt-14 md:mt-20 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-dim hover:text-ink transition-colors"
      >
        More projects on GitHub
        <ArrowUpRight className="w-3.5 h-3.5" />
      </motion.a>
    </section>
  );
}
