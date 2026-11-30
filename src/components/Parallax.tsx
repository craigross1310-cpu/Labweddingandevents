"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Photo } from "@/content/images";

/** Image that drifts gently against the scroll. Container defines the shape. */
export function ParallaxImage({
  photo,
  className = "",
  sizes = "100vw",
  strength = 10,
  priority = false,
  imgClassName = "",
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  strength?: number;
  priority?: boolean;
  imgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} ${className}`}>
      <motion.div className="absolute inset-x-0" style={{ y, top: `-${strength}%`, bottom: `-${strength}%` }}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className={`object-cover ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
}

/** Wraps any element and translates it on scroll */
export function Drift({ children, className = "", distance = 60 }: { children: React.ReactNode; className?: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
