import { motion, type Variants } from 'framer-motion';

type SectionHeaderProps = {
  title: string;
  className?: string;
  delayChildren?: number;
};

const headerVariant: Variants = {
  hidden: { opacity: 0 },
  show: (delayChildren: number) => ({
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren,
    },
  }),
};

const charVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 20,
      stiffness: 100,
    },
  },
};

export const SectionHeader = ({ title, className = '', delayChildren = 0.1 }: SectionHeaderProps) => {
  return (
    <motion.h2
      variants={headerVariant}
      custom={delayChildren}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      className={`text-3xl md:text-4xl font-medium tracking-tight ${className}`}
    >
      {title.split(' ').map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.25em] last:mr-0">
          {word.split('').map((char, charIndex) => (
            <motion.span key={charIndex} variants={charVariant} className="inline-block">
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h2>
  );
};
