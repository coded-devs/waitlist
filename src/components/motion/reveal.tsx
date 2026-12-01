"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import { motionConfig } from "@/config/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = motionConfig.distance,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const offsets = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  };

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 1, x: 0, y: 0 }}
      whileInView={{
        x: [offsets[direction].x, 0],
        y: [offsets[direction].y, 0],
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: motionConfig.duration.slow,
        ease: motionConfig.ease,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
