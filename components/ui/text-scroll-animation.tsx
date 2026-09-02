import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import React, { useRef } from "react";
import { cn } from "../../lib/utils";
import { Terminal, Database, GitBranch } from "lucide-react";

type CharacterProps = {
  char: string | React.ReactNode;
  index: number;
  centerIndex: number;
  scrollYProgress: any;
};

const CharacterV1 = ({
  char,
  index,
  centerIndex,
  scrollYProgress,
}: CharacterProps) => {
  const isSpace = char === " ";
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);

  return (
    <motion.span
      className={cn("inline-block text-ink", isSpace && "w-3 md:w-4")}
      style={{ x, rotateX }}
    >
      {char}
    </motion.span>
  );
};

const CharacterV3 = ({
  char,
  index,
  centerIndex,
  scrollYProgress,
}: CharacterProps) => {
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 90, 0]);
  const rotate = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [-Math.abs(distanceFromCenter) * 20, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.75, 1]);

  return (
    <motion.div
      className="h-16 w-16 md:h-24 md:w-24 shrink-0 flex items-center justify-center will-change-transform text-signal drop-shadow-lg"
      style={{ x, rotate, y, scale, transformOrigin: "center" }}
    >
      {char}
    </motion.div>
  );
};

export const TextScrollAnimation = () => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const targetRef3 = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start end", "end start"] });
  const { scrollYProgress: scrollYProgress3 } = useScroll({ target: targetRef3, offset: ["start end", "end start"] });
  
  const smoothY1 = useSpring(scrollYProgress, { stiffness: 70, damping: 20 });
  const smoothY3 = useSpring(scrollYProgress3, { stiffness: 70, damping: 20 });

  const text = "integrated stack";
  const characters = text.split("");
  const centerIndex = Math.floor(characters.length / 2);

  const icons = [
    <Terminal className="w-full h-full" key="1" />,
    <Database className="w-full h-full" key="2" />,
    <GitBranch className="w-full h-full" key="4" />,
  ];
  const iconCenterIndex = Math.floor(icons.length / 2);

  return (
    <div className="w-full bg-canvas border-t border-line">
      {/* Block 1 - Text */}
      <div
        ref={targetRef}
        className="relative box-border flex h-[50vh] md:h-[70vh] items-center justify-center gap-[2vw] overflow-hidden p-[2vw]"
      >
        <div
          className="font-mono w-full max-w-5xl text-center text-[9vw] md:text-7xl font-bold uppercase tracking-tighter text-ink"
          style={{ perspective: "500px" }}
        >
          {characters.map((char, index) => (
            <CharacterV1
              key={index}
              char={char}
              index={index}
              centerIndex={centerIndex}
              scrollYProgress={smoothY1}
            />
          ))}
        </div>
      </div>

      {/* Block 3 - Icons */}
      <div
        ref={targetRef3}
        className="relative -mt-[15vh] md:-mt-[30vh] box-border flex h-[50vh] md:h-[70vh] flex-col items-center justify-center gap-[2vw] overflow-hidden p-[2vw]"
      >
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16" style={{ perspective: "500px" }}>
          {icons.map((char, index) => (
            <CharacterV3
              key={index}
              char={char}
              index={index}
              centerIndex={iconCenterIndex}
              scrollYProgress={smoothY3}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
