"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false} whileInView={reduced ? {} : { opacity: [0.35, 1], y: [16, 0] }} viewport={{ once: true, margin: "0px 0px -40px 0px" }} transition={{ duration: .65, ease: [.2, .65, .3, 1], delay }}>{children}</motion.div>;
}
