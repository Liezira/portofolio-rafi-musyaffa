import { useEffect, useRef } from 'react';
import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion';

type Props = {
  value: number;
  suffix?: string;
  label: string;
  detail: string;
  delay?: number;
  accent?: 'signal' | 'amber';
};

export default function StatCounter({
  value,
  suffix = '',
  label,
  detail,
  delay = 0,
  accent = 'signal',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, {
      duration: 1.4,
      delay,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [inView, value, delay, count]);

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div
        className={`font-mono text-4xl md:text-5xl font-medium tracking-tight ${
          accent === 'amber' ? 'text-amber' : 'text-signal'
        }`}
      >
        <motion.span>{rounded}</motion.span>
        {suffix}
      </div>
      <div className="text-sm text-ink font-medium">{label}</div>
      <div className="text-xs text-ink-dim leading-relaxed">{detail}</div>
    </div>
  );
}
