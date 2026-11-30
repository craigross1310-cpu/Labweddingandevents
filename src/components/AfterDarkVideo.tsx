"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/images";

/** Portrait film in an arched frame — plays only while on screen, never with sound */
export function AfterDarkVideo({
  mp4,
  webm,
  poster,
  className = "",
  label,
}: {
  mp4: string;
  webm: string;
  poster: Photo;
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce, userPaused]);

  return (
    <div className={`arch relative overflow-hidden bg-ink ${className}`}>
      <Image src={poster.src} alt="" fill sizes="(min-width: 768px) 30vw, 80vw" className="object-cover" />
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={() => {
          const v = ref.current;
          if (!v) return;
          if (v.paused) {
            setUserPaused(false);
            v.play().catch(() => {});
          } else {
            setUserPaused(true);
            v.pause();
          }
        }}
        className="eyebrow absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 bg-ink/50 px-4 py-2 text-[0.6rem] text-ivory backdrop-blur-sm transition-colors hover:bg-ink/70"
        aria-label={playing ? "Pause film" : "Play film"}
      >
        <span aria-hidden>{playing ? "❚❚" : "▶"}</span>
        {playing ? "Pause" : "Play film"}
      </button>
    </div>
  );
}
