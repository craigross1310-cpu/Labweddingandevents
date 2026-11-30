"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import type { Photo } from "@/content/images";

export type IndexItem = {
  title: string;
  italic: string;
  text: string;
  href: string;
  meta: string;
  photo: Photo;
};

/** Editorial index of services — a photograph follows the cursor on desktop */
export function ServiceIndex({ items }: { items: IndexItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 24, mass: 0.6 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="border-t hairline">
        {items.map((item, i) => (
          <li key={item.title} className="border-b hairline">
            <Link
              href={item.href}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="group grid grid-cols-12 items-center gap-x-4 gap-y-4 py-8 md:py-10"
            >
              <span className="eyebrow col-span-2 text-taupe md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <span className="col-span-10 md:col-span-6">
                <span className="display-md block transition-transform duration-700 ease-[var(--ease-lux)] md:group-hover:translate-x-4">
                  {item.title}{" "}
                  <em className="text-mocha/80 transition-colors duration-500 group-hover:text-champagne">{item.italic}</em>
                </span>
              </span>
              {/* inline image on small screens */}
              <span className="relative col-span-12 block aspect-[16/10] overflow-hidden md:hidden">
                <Image src={item.photo.src} alt="" fill sizes="100vw" className="object-cover" placeholder="blur" />
              </span>
              <span className="col-span-12 text-[0.95rem] leading-relaxed text-mocha md:col-span-4 md:col-start-8">
                {item.text}
                <span className="eyebrow mt-3 block text-taupe">{item.meta}</span>
              </span>
              <span
                aria-hidden
                className="hidden justify-self-end text-xl transition-transform duration-500 group-hover:translate-x-1 md:col-span-1 md:block"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
        style={{ x: sx, y: sy }}
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key={active}
              className="arch relative -ml-36 -mt-48 h-[24rem] w-[18rem] overflow-hidden shadow-2xl shadow-espresso/20"
              initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
            >
              <Image src={items[active].photo.src} alt="" fill sizes="288px" className="object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
