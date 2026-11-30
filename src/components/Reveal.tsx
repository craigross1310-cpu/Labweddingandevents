"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "p" | "span";
};

/** Gentle fade-and-rise as content enters the viewport */
export function Reveal({ children, className, delay = 0, y = 28, as = "div" }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </Tag>
  );
}

/** Headline lines slide up from behind a mask */
export function MaskText({
  lines,
  className,
  lineClassName = "",
  delay = 0,
  as = "h2",
  immediate = false,
  id,
}: {
  id?: string;
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
  immediate?: boolean;
}) {
  // The heading itself is observed (its lines start clipped by their masks, so they can't be observed directly)
  const Tag = motion[as];
  const reduce = useReducedMotion();
  return (
    <Tag
      id={id}
      className={className}
      initial={reduce ? false : "hidden"}
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -8% 0px" } })}
    >
      {lines.map((line, i) => (
        <span key={i} className="-mx-[0.1em] -mb-[0.08em] block overflow-hidden px-[0.1em] pb-[0.08em]">
          <motion.span
            className={`block ${lineClassName}`}
            variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
            transition={{ duration: 1.2, delay: delay + i * 0.09, ease }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Image wrapper that unveils with a soft curtain + settle */
export function RevealFrame({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const anim = { clipPath: "inset(0% 0% 0% 0%)" };
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={reduce ? false : { clipPath: "inset(12% 6% 12% 6%)" }}
      {...(immediate ? { animate: anim } : { whileInView: anim, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
      transition={{ duration: 1.5, delay, ease }}
    >
      <motion.div
        className="h-full w-full"
        initial={reduce ? false : { scale: 1.12 }}
        {...(immediate ? { animate: { scale: 1 } } : { whileInView: { scale: 1 }, viewport: { once: true } })}
        transition={{ duration: 1.8, delay, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
