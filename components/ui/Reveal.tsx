"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Stagger index — adds 60ms per step. */
  index?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section";
};

/**
 * Single shared scroll-reveal: 20px translate + fade, once, and a no-op when
 * the visitor has asked for reduced motion.
 *
 * It belongs on the block that opens a section, not on every card inside it.
 * It used to wrap the rows of a grid as well, so a page read as one fade
 * repeated down the screen, and at 0.7s each one was slow enough to feel.
 */
export function Reveal({ children, index = 0, className, as = "div" }: Props) {
  const reduced = useReducedMotion();
  const Tag = motion[as];

  if (reduced) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{
        duration: 0.4,
        delay: Math.min(index, 3) * 0.05,
        ease: [0.22, 0.61, 0.36, 1],
      }}
    >
      {children}
    </Tag>
  );
}
