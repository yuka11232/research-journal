"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";

export function ReadingProgress() {
  const {scrollYProgress}=useScroll();
  const reduced=useReducedMotion();
  const scaleX=useSpring(scrollYProgress,{stiffness:130,damping:30});
  return <motion.div className="reading-progress" style={{scaleX:reduced?scrollYProgress:scaleX}} aria-hidden="true"/>;
}
