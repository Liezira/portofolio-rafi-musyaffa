import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from './components/ui/SectionHeader';
import { profile } from './data';
import MagneticLink from './MagneticLink';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

const links = [
  { label: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-12 lg:pl-24 pt-28 md:pt-36 pb-16 max-w-[1600px] mx-auto">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-10 border-t border-line pt-16"
      >
        <div className="md:col-span-7">
          <SectionHeader title="Have a system worth stress-testing?" className="text-4xl md:text-6xl leading-[1.05] max-w-lg" />
          <p className="mt-6 text-ink-dim font-light max-w-md">
            I'm open to QA engineering and data analyst roles — reach out directly, I read every
            message myself.
          </p>
        </div>

        <div className="md:col-span-4 md:col-start-9 flex flex-col gap-1 md:items-end">
          {links.map((link) => (
            <MagneticLink
              key={link.label}
              href={link.href}
              strength={0.25}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              data-cursor="active"
              className="underline-draw group flex items-center gap-2 py-3 md:py-2 font-mono text-sm text-ink hover:text-amber transition-colors"
            >
              {link.label}
              <ArrowUpRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity" />
            </MagneticLink>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
