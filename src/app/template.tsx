"use client";

import { motion } from "motion/react";
import { useEffect } from "react";

let hasMounted = false;

/** Soft cross-fade between pages (skipped on the very first load so content paints immediately) */
export default function Template({ children }: { children: React.ReactNode }) {
  const animateIn = hasMounted;
  useEffect(() => {
    hasMounted = true;
  }, []);
  return (
    <motion.div
      initial={animateIn ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
