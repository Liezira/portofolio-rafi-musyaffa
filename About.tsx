import { motion } from 'framer-motion';
import { education, stats } from '../lib/data';
import StatCounter from './StatCounter';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function About() {
  return (
    <section id="about" className="px-6 md:px-12 lg:pl-24 py-28 md:py-36 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="md:col-span-4"
        >
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight leading-tight">
            About
          </h2>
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
            I spend my days trying to break things{' '}
            <span className="text-ink font-medium">on purpose</span>, so users never have to. My
            background sits at the intersection of{' '}
            <span className="text-ink font-medium">software QA</span> and{' '}
            <span className="text-ink font-medium">data analysis</span> — tracing bugs to their root
            cause, designing validation rules that catch bad data before it reaches a report, and
            writing the automated tests that make sure a fix stays fixed.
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
    </section>
  );
}
