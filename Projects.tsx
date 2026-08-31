import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, GitMerge, ShieldCheck, TestTube2 } from 'lucide-react';
import { featuredProject } from '../lib/data';

const icons = {
  validation: ShieldCheck,
  testing: TestTube2,
  debugging: GitMerge,
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Projects() {
  const [openId, setOpenId] = useState<string>(featuredProject.modules[0].id);

  return (
    <section id="projects" className="px-6 md:px-12 lg:pl-24 py-28 md:py-36 max-w-[1600px] mx-auto">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-6 mb-16 md:mb-20"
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

      <div className="flex flex-col border-t border-line">
        {featuredProject.modules.map((module, i) => {
          const Icon = icons[module.id as keyof typeof icons] ?? ShieldCheck;
          const isOpen = openId === module.id;

          return (
            <motion.div
              key={module.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.06 }}
              className="border-b border-line"
            >
              <button
                type="button"
                data-cursor="active"
                onClick={() => setOpenId(isOpen ? '' : module.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-6 py-8 text-left group"
              >
                <Icon
                  className={`w-5 h-5 shrink-0 transition-colors duration-300 ${
                    isOpen ? 'text-signal' : 'text-ink-faint'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint block mb-1">
                    {module.tag}
                  </span>
                  <h4 className="text-xl md:text-2xl font-medium tracking-tight group-hover:text-signal transition-colors duration-300">
                    {module.title}
                  </h4>
                </div>
                <span className="font-mono text-xs text-ink-dim shrink-0">
                  {isOpen ? 'Close' : 'Read more'}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-10 pl-0 md:pl-11 max-w-4xl">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                          Problem
                        </span>
                        <p className="mt-2 text-sm text-ink-dim leading-relaxed">{module.problem}</p>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                          Approach
                        </span>
                        <p className="mt-2 text-sm text-ink-dim leading-relaxed">{module.solution}</p>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-signal">
                          Impact
                        </span>
                        <p className="mt-2 text-sm text-ink leading-relaxed">{module.impact}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pb-10 pl-0 md:pl-11">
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
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <motion.a
        href="https://github.com/Liezira"
        target="_blank"
        rel="noreferrer"
        data-cursor="active"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="underline-draw mt-12 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-dim hover:text-ink transition-colors"
      >
        More projects on GitHub
        <ArrowUpRight className="w-3.5 h-3.5" />
      </motion.a>
    </section>
  );
}
