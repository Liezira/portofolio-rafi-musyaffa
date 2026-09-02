import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { Database, GitBranch, ShieldCheck } from 'lucide-react';

type CharacterProps = {
  char: string;
  index: number;
  centerIndex: number;
  progress: MotionValue<number>;
};

function Character({ char, index, centerIndex, progress }: CharacterProps) {
  const isSpace = char === ' ';
  const distanceFromCenter = index - centerIndex;
  const x = useTransform(progress, [0, 0.5], [distanceFromCenter * 50, 0]);
  const rotateX = useTransform(progress, [0, 0.5], [distanceFromCenter * 50, 0]);

  return (
    <motion.span className={`inline-block text-ink ${isSpace ? 'w-3 md:w-4' : ''}`} style={{ x, rotateX }}>
      {char}
    </motion.span>
  );
}

type IconPieceProps = {
  icon: React.ReactNode;
  index: number;
  centerIndex: number;
  progress: MotionValue<number>;
};

function IconPiece({ icon, index, centerIndex, progress }: IconPieceProps) {
  const distanceFromCenter = index - centerIndex;
  const x = useTransform(progress, [0.45, 0.95], [distanceFromCenter * 90, 0]);
  const rotate = useTransform(progress, [0.45, 0.95], [distanceFromCenter * 50, 0]);
  const y = useTransform(progress, [0.45, 0.95], [-Math.abs(distanceFromCenter) * 20, 0]);
  const scale = useTransform(progress, [0.45, 0.95], [0.75, 1]);

  return (
    <motion.div
      className="h-16 w-16 md:h-20 md:w-20 shrink-0 flex items-center justify-center text-signal will-change-transform"
      style={{ x, rotate, y, scale, transformOrigin: 'center' }}
    >
      {icon}
    </motion.div>
  );
}

// A short scroll-through moment tying the two halves of the identity
// together: the phrase converges from scattered letters, then the real
// stack (DB, version control, QA) settles in underneath. One scroll
// driver, no pin — it animates at its own natural height, not a
// dedicated dead-scroll runway.
export const TextScrollAnimation = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ['start end', 'end start'] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 24, mass: 0.3 });

  const text = 'FULL STACK, VERIFIED';
  const characters = text.split('');
  const centerIndex = Math.floor(characters.length / 2);

  const icons = [
    <Database key="db" className="w-full h-full" strokeWidth={1.5} />,
    <GitBranch key="git" className="w-full h-full" strokeWidth={1.5} />,
    <ShieldCheck key="qa" className="w-full h-full" strokeWidth={1.5} />,
  ];
  const iconCenterIndex = Math.floor(icons.length / 2);

  return (
    <div
      ref={targetRef}
      className="w-full bg-canvas border-t border-line h-[65vh] md:h-[80vh] flex flex-col items-center justify-center gap-10 md:gap-16 overflow-hidden px-[2vw]"
    >
      <div
        className="font-mono w-full max-w-5xl text-center text-[9vw] md:text-7xl font-bold uppercase tracking-tighter text-ink"
        style={{ perspective: '500px' }}
      >
        {characters.map((char, index) => (
          <Character key={index} char={char} index={index} centerIndex={centerIndex} progress={progress} />
        ))}
      </div>

      <div className="flex items-center justify-center gap-8 md:gap-16" style={{ perspective: '500px' }}>
        {icons.map((icon, index) => (
          <IconPiece key={index} icon={icon} index={index} centerIndex={iconCenterIndex} progress={progress} />
        ))}
      </div>
    </div>
  );
};
