"use client";

import type { ReactNode } from "react";

import { motion, useReducedMotion, type Variants } from "motion/react";

import { motionConfig } from "@/config/motion";

type StaggerProps = {
  children: ReactNode;
  className?: string;
};

export function Stagger({ children, className }: StaggerProps) {
  const shouldReduceMotion = useReducedMotion();

  const variants: Variants = {
    idle: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : motionConfig.stagger,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="idle"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.1,
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: StaggerProps) {
  const shouldReduceMotion = useReducedMotion();

  const variants: Variants = {
    idle: {
      opacity: 1,
      y: 0,
    },
    visible: {
      opacity: 1,
      y: shouldReduceMotion ? 0 : [16, 0],
      transition: {
        duration: shouldReduceMotion ? 0 : motionConfig.duration.normal,
        ease: motionConfig.ease,
      },
    },
  };

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
