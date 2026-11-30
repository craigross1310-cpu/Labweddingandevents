"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { img, type Photo } from "@/content/images";
import { ArrowLink } from "@/components/ArrowLink";
import { MaskText } from "@/components/Reveal";

const slides: { photo: Photo; title: string; href: string }[] = [
  { photo: img.ceremonyRoom, title: "Down the Aisle", href: "/weddings/down-the-aisle" },
  { photo: img.acrylicSeating, title: "Take Your Seat", href: "/weddings/take-your-seat" },
  { photo: img.gbCakeWindow, title: "Ivory, Embossed", href: "/weddings/ivory-embossed" },
  { photo: img.autumnMirror, title: "Autumn, Gilded", href: "/weddings/autumn-gilded" },
];

const DURATION = 6000;

const desktopQuery = "(min-width: 1024px)";
function subscribe(cb: () => void) {
  const mq = window.matchMedia(desktopQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  // Parallax only side by side on desktop — stacked on mobile it would push the photo into the headline
  const isDesktop = useSyncExternalStore(subscribe, () => window.matchMedia(desktopQuery).matches, () => false);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => clearInterval(t);
  }, [reduce]);

  const current = slides[index];

  return (
    <section ref={ref} className="relative overflow-hidden" aria-label="Introduction">
      <div className="container-lux grid min-h-[100svh] grid-cols-1 items-center gap-10 pb-6 pt-24 md:pt-28 lg:grid-cols-12 lg:gap-6 lg:pb-12">
        {/* Arch slideshow */}
        <motion.div
          style={isDesktop ? { y: archY } : undefined}
          className="order-1 mx-auto w-full max-w-[26rem] lg:order-2 lg:col-span-5 lg:col-start-8 lg:max-w-none"
        >
          <div className="mx-auto w-full lg:w-[min(100%,calc(76svh*10/13))]">
          <motion.div
            initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
            className="arch relative aspect-[4/5] w-full overflow-hidden bg-cream lg:aspect-[10/13]"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={index}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.14 }}
                  animate={{ scale: 1.02 }}
                  transition={{ duration: DURATION / 1000 + 1.6, ease: "linear" }}
                >
                  <Image
                    src={current.photo.src}
                    alt={current.photo.alt}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    placeholder="blur"
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* caption + progress */}
          <div className="mt-5 flex items-center justify-between gap-6">
            <Link href={current.href} className="group flex items-baseline gap-3">
              <span className="eyebrow text-taupe">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-display text-lg italic transition-opacity group-hover:opacity-70">{current.title}</span>
            </Link>
            <div className="flex items-center gap-2" role="tablist" aria-label="Featured photographs">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${s.title}`}
                  onClick={() => setIndex(i)}
                  className="group relative flex h-6 w-8 items-center"
                >
                  <span className="block h-px w-full bg-espresso/20" />
                  {i === index && (
                    <motion.span
                      key={`p-${index}`}
                      className="absolute left-0 block h-px w-full origin-left bg-espresso"
                      initial={{ scaleX: reduce ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: reduce ? 0 : DURATION / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
          </div>
        </motion.div>

        {/* Copy */}
        <motion.div style={isDesktop ? { y: textY } : undefined} className="order-2 lg:order-1 lg:col-span-7 lg:pr-8">
          <motion.p
            className="eyebrow text-taupe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
          >
            Weddings &amp; Events · Glasgow · Est. 2020
          </motion.p>
          <MaskText
            as="h1"
            immediate
            delay={0.35}
            className="display-xl mt-6 lg:mt-8"
            lines={[
              <>Every detail,</>,
              <em key="i" className="font-display italic text-mocha">
                as if it were
              </em>,
              <>our very own.</>,
            ]}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.9 }}
          >
            <p className="lede mt-8 max-w-[34rem] text-mocha lg:mt-10">
              Founded by Leah and Bronte in 2020, LAB designs the décor, signage and styling that turn a venue into
              <em className="font-display leading-none"> your </em>
              wedding — with planning and on-the-day coordination through our sister business, Nola &amp; Co.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
              <ArrowLink href="/enquire" variant="solid">
                Begin your story
              </ArrowLink>
              <ArrowLink href="/weddings">Explore our work</ArrowLink>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex" aria-hidden>
        <span className="relative block h-14 w-px overflow-hidden bg-espresso/15">
          <span className="scroll-cue absolute inset-0 block bg-espresso" />
        </span>
        <span className="eyebrow text-[0.6rem] text-taupe">Scroll</span>
      </div>
    </section>
  );
}
