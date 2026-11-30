"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import type { Photo } from "@/content/images";
import type { ArchiveCategory } from "@/content/stories";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";

function Tile({
  photo,
  n,
  onOpen,
  sizes,
  caption = true,
}: {
  photo: Photo;
  n: number;
  onOpen: () => void;
  sizes: string;
  caption?: boolean;
}) {
  return (
    <figure>
      <button
        type="button"
        onClick={onOpen}
        className="group relative block w-full cursor-zoom-in overflow-hidden bg-cream"
        aria-label={`View larger: ${photo.alt}`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          sizes={sizes}
          placeholder="blur"
          className="h-auto w-full transition-transform duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-[1.035]"
        />
        <span className="eyebrow absolute bottom-3 right-3 bg-ivory/90 px-3 py-1.5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
          View
        </span>
      </button>
      {caption && (
        <figcaption className="mt-3 flex gap-3 text-xs leading-relaxed text-taupe">
          <span className="eyebrow">{String(n).padStart(2, "0")}</span>
          <span>{photo.alt}</span>
        </figcaption>
      )}
    </figure>
  );
}

/** Editorial, asymmetric story gallery with full-screen viewer */
export function StoryGallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);

  // group into rhythmic rows: single (wide) → pair (staggered) → single (offset)
  const rows: { kind: "wide" | "pair" | "offset"; items: number[] }[] = [];
  let i = 0;
  let k = 0;
  while (i < photos.length) {
    const kind = (["wide", "pair", "offset", "pair"] as const)[k % 4];
    const take = kind === "pair" ? Math.min(2, photos.length - i) : 1;
    rows.push({ kind: take === 1 && kind === "pair" ? "offset" : kind, items: Array.from({ length: take }, (_, j) => i + j) });
    i += take;
    k++;
  }

  return (
    <>
      <div className="grid gap-16 md:gap-28">
        {rows.map((row, r) => {
          if (row.kind === "wide") {
            const idx = row.items[0];
            const landscape = photos[idx].src.width > photos[idx].src.height;
            return (
              <Reveal
                key={r}
                className={`mx-auto w-full ${landscape ? "md:w-10/12" : photos[idx].src.height > photos[idx].src.width * 1.4 ? "md:w-4/12" : "md:w-6/12"}`}
              >
                <Tile photo={photos[idx]} n={idx + 1} onOpen={() => setOpen(idx)} sizes="(min-width: 768px) 70vw, 100vw" />
              </Reveal>
            );
          }
          if (row.kind === "offset") {
            const idx = row.items[0];
            const tall = photos[idx].src.height > photos[idx].src.width * 1.15;
            return (
              <Reveal
                key={r}
                className={`w-full ${tall ? "md:w-4/12" : "md:w-6/12"} ${r % 2 ? "md:ml-auto md:mr-[8%]" : "md:ml-[8%]"}`}
              >
                <Tile photo={photos[idx]} n={idx + 1} onOpen={() => setOpen(idx)} sizes="(min-width: 768px) 50vw, 100vw" />
              </Reveal>
            );
          }
          return (
            <div key={r} className="grid gap-16 md:grid-cols-12 md:gap-6">
              {row.items.map((idx, j) => (
                <Reveal
                  key={idx}
                  delay={j * 0.12}
                  className={j === 0 ? "md:col-span-5 md:col-start-1" : "md:col-span-4 md:col-start-8 md:mt-32"}
                >
                  <Tile photo={photos[idx]} n={idx + 1} onOpen={() => setOpen(idx)} sizes="(min-width: 768px) 45vw, 100vw" />
                </Reveal>
              ))}
            </div>
          );
        })}
      </div>
      <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}

/** Filterable archive of every photograph */
export function ArchiveGallery({
  items,
  categories,
}: {
  items: { photo: Photo; category: ArchiveCategory }[];
  categories: ArchiveCategory[];
}) {
  const [filter, setFilter] = useState<ArchiveCategory | "All">("All");
  const [open, setOpen] = useState<number | null>(null);
  const visible = useMemo(() => (filter === "All" ? items : items.filter((it) => it.category === filter)), [filter, items]);
  const photos = useMemo(() => visible.map((v) => v.photo), [visible]);

  return (
    <>
      <div className="flex flex-wrap gap-x-8 gap-y-3 border-b hairline pb-6" role="group" aria-label="Filter photographs">
        {(["All", ...categories] as const).map((c) => {
          const count = c === "All" ? items.length : items.filter((it) => it.category === c).length;
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={`group flex items-baseline gap-2 py-1 font-display text-xl transition-colors md:text-2xl ${
                active ? "italic text-espresso" : "text-espresso/45 hover:text-espresso"
              }`}
            >
              {c}
              <sup className="eyebrow text-[0.6rem] not-italic text-taupe">{count}</sup>
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-10 columns-2 gap-4 md:columns-3 md:gap-6 xl:columns-4">
        <AnimatePresence mode="popLayout">
          {visible.map((it, i) => (
            <motion.div
              key={it.photo.src.src}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: Math.min(i * 0.03, 0.4) }}
              className="mb-4 break-inside-avoid md:mb-6"
            >
              <Tile
                photo={it.photo}
                n={i + 1}
                onOpen={() => setOpen(i)}
                sizes="(min-width: 1280px) 24vw, (min-width: 768px) 32vw, 50vw"
                caption={false}
              />
              <p className="eyebrow mt-2 text-[0.6rem] text-taupe">{it.category}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
