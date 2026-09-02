import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * A quiet, functional backdrop: two blurred color masses whose position
 * and balance are driven directly by scroll progress. Blue reads as
 * "analysis in progress"; amber reads as "impact found" — so the wash
 * itself tracks the story the page is telling, not just decoration.
 */
export default function ScrollAurora() {
  const { scrollYProgress: rawProgress } = useScroll();
  // A slightly loose spring so the backdrop drifts a beat behind the
  // foreground — reads as atmosphere, not something rigidly wired to scroll.
  const scrollYProgress = useSpring(rawProgress, { stiffness: 60, damping: 20, mass: 0.6 });

  const blueY = useTransform(scrollYProgress, [0, 1], ['-10%', '50%']);
  const amberY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);
  const blueOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.55, 0.28, 0.12]);
  const amberOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.05, 0.22, 0.5]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.div
        style={{ y: blueY, opacity: blueOpacity }}
        className="absolute -left-[20%] top-0 h-[65vh] w-[65vh] rounded-full bg-signal blur-[150px]"
      />
      <motion.div
        style={{ y: amberY, opacity: amberOpacity }}
        className="absolute -right-[15%] top-[30%] h-[55vh] w-[55vh] rounded-full bg-amber blur-[150px]"
      />
    </div>
  );
}
