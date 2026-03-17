"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

type BubbleConfig = {
  id: number;
  left: string;
  top: string;
  size: number;
  rgb: string;
  dx: number;
  dy: number;
  // keyframe path for idle drift [x0,x1,x2,x3,x4] and [y0,y1,y2,y3,y4]
  pathX: number[];
  pathY: number[];
  duration: number;
  delay: number;
};

const BUBBLES: BubbleConfig[] = [
  { id: 1,  left: "7%",  top: "18%", size: 160, rgb: "199,249,204", dx: -320, dy: -220,
    pathX: [0,  28,  48,  18, 0], pathY: [0, -30, -16, -50,  0], duration: 12.0, delay: 0 },
  { id: 2,  left: "78%", top: "12%", size: 110, rgb: "128,237,153", dx: 270,  dy: -200,
    pathX: [0, -22, -46, -14, 0], pathY: [0, -22, -42, -12,  0], duration: 11.0, delay: 1.4 },
  { id: 3,  left: "18%", top: "72%", size: 190, rgb: "199,249,204", dx: -220, dy: 260,
    pathX: [0,  36,  14, -18, 0], pathY: [0, -26, -50, -20,  0], duration: 14.0, delay: 2.2 },
  { id: 4,  left: "87%", top: "62%", size: 135, rgb: "87,204,153",  dx: 210,  dy: 210,
    pathX: [0, -30, -16, -40, 0], pathY: [0, -18, -38, -10,  0], duration: 12.5, delay: 0.5 },
  { id: 5,  left: "52%", top: "82%", size: 100, rgb: "128,237,153", dx: 110,  dy: 320,
    pathX: [0,  22,  40,   8, 0], pathY: [0, -36, -16, -46,  0], duration: 10.5, delay: 2.8 },
  { id: 6,  left: "62%", top: "28%", size: 85,  rgb: "56,163,165",  dx: 190,  dy: -240,
    pathX: [0, -26, -10, -36, 0], pathY: [0, -28, -48, -16,  0], duration: 13.0, delay: 1.6 },
  { id: 7,  left: "4%",  top: "52%", size: 120, rgb: "199,249,204", dx: -260, dy: 110,
    pathX: [0,  40,  20, -10, 0], pathY: [0, -20, -42, -26,  0], duration: 11.5, delay: 3.4 },
  { id: 8,  left: "42%", top: "22%", size: 75,  rgb: "87,204,153",  dx: 60,   dy: -310,
    pathX: [0, -18, -38,  -6, 0], pathY: [0, -32, -10, -42,  0], duration: 10.0, delay: 0.8 },
  { id: 9,  left: "30%", top: "88%", size: 95,  rgb: "56,163,165",  dx: -80,  dy: 280,
    pathX: [0,  32,  10, -22, 0], pathY: [0, -16, -36, -10,  0], duration: 13.5, delay: 2.0 },
  { id: 10, left: "70%", top: "78%", size: 145, rgb: "128,237,153", dx: 240,  dy: 180,
    pathX: [0, -36, -16, -46, 0], pathY: [0, -28, -52, -22,  0], duration: 12.0, delay: 1.0 },
];

function Bubble({ config, progress }: { config: BubbleConfig; progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 0.65], [0, config.dx]);
  const y = useTransform(progress, [0, 0.65], [0, config.dy]);
  const opacity = useTransform(progress, [0, 0.45], [1, 0]);
  const scale = useTransform(progress, [0, 0.65], [1, 0.15]);

  const { rgb } = config;

  return (
    <motion.div
      style={{
        position: "absolute",
        left: config.left,
        top: config.top,
        width: config.size,
        height: config.size,
        x,
        y,
        opacity,
        scale,
      }}
    >
      <motion.div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          background: `radial-gradient(circle at 35% 32%, rgba(255,255,255,0.65) 0%, rgba(${rgb},0.30) 50%, rgba(${rgb},0.12) 100%)`,
          boxShadow: `inset -3px -4px 10px rgba(0,0,0,0.07)`,
        }}
        animate={{
          x: config.pathX,
          y: config.pathY,
        }}
        transition={{
          duration: config.duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: config.delay,
          times: [0, 0.25, 0.5, 0.75, 1],
        }}
      />
    </motion.div>
  );
}

export function HomeBubbles() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
      {BUBBLES.map((b) => (
        <Bubble key={b.id} config={b} progress={scrollYProgress} />
      ))}
    </div>
  );
}
