"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { Photo } from "@/content/images";
import { useLenis } from "./Providers";

type Props = {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
};

export function Lightbox({ photos, index, onClose, onIndex }: Props) {
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [dir, setDir] = useState(1);
  const open = index !== null;
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      setDir(delta);
      onIndex((index + delta + photos.length) % photos.length);
    },
    [index, onIndex, photos.length],
  );

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      clearTimeout(t);
      lenis?.start();
      document.documentElement.style.overflow = "";
      lastFocus.current?.focus?.();
    };
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab") {
        const root = document.getElementById("lightbox");
        const els = root ? Array.from(root.querySelectorAll<HTMLElement>("button")) : [];
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {open && index !== null && (
        <motion.div
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          className="fixed inset-0 z-[80] flex flex-col bg-ink/[0.97] text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-[var(--gutter)] py-5">
            <p className="eyebrow text-ivory/60" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </p>
            <button ref={closeRef} type="button" onClick={onClose} className="eyebrow flex items-center gap-3 py-2 hover:text-champagne">
              Close <span aria-hidden className="text-lg leading-none">×</span>
            </button>
          </div>

          <div className="relative flex-1" onClick={onClose}>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={index}
                className="absolute inset-0 px-[var(--gutter)] md:px-24"
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={photos[index].src}
                    alt={photos[index].alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              aria-label="Previous photograph"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-2xl text-ivory/70 hover:text-ivory md:flex"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next photograph"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center text-2xl text-ivory/70 hover:text-ivory md:flex"
            >
              →
            </button>
          </div>

          <div className="flex items-center justify-between gap-6 px-[var(--gutter)] py-5">
            <p className="max-w-2xl text-sm text-ivory/70">{photos[index].alt}</p>
            <div className="flex gap-2 md:hidden">
              <button type="button" aria-label="Previous photograph" onClick={() => go(-1)} className="h-11 w-11 text-xl">
                ←
              </button>
              <button type="button" aria-label="Next photograph" onClick={() => go(1)} className="h-11 w-11 text-xl">
                →
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
