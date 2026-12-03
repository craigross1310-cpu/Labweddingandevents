import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { MaskText, Reveal, RevealFrame } from "@/components/Reveal";
import { ArchiveGallery } from "@/components/Gallery";
import { ClosingCTA } from "@/components/ClosingCTA";
import { UpNext } from "@/components/UpNext";
import { archive, archiveCategories, stories } from "@/content/stories";
import { img } from "@/content/images";

export const metadata: Metadata = {
  title: "Weddings & Celebrations — Portfolio",
  description:
    "Weddings, engagements and celebrations styled by LAB Weddings & Events — ceremony backdrops, welcome signs, seating plans, centrepieces and finishing touches.",
  alternates: { canonical: "/weddings" },
};

export default function WeddingsPage() {
  return (
    <>
      <PageIntro
        eyebrow="The portfolio"
        lines={["Stories,", <em key="i">styled by us.</em>]}
        lede={
          <p>
            A selection of weddings and celebrations from our team — ceremonies, receptions, signage and the details in
            between. Choose a story, or browse the full archive below.
          </p>
        }
      />

      <section className="container-lux pb-28 md:pb-40" aria-label="Stories">
        <ol className="grid gap-24 md:gap-40">
          {stories.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={s.slug}>
                <Link href={`/weddings/${s.slug}`} className="group grid items-end gap-8 md:grid-cols-12 md:gap-6">
                  <div className={`relative md:col-span-7 ${flip ? "md:order-2 md:col-start-6" : ""}`}>
                    <RevealFrame className={`relative w-full ${i % 3 === 0 ? "aspect-[4/3]" : "aspect-[5/4]"}`}>
                      <Image
                        src={s.cover.src}
                        alt={s.cover.alt}
                        fill
                        sizes="(min-width: 768px) 58vw, 100vw"
                        placeholder="blur"
                        priority={i === 0}
                        className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-lux)] group-hover:scale-[1.04]"
                      />
                    </RevealFrame>
                  </div>
                  <div className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}>
                    <Reveal>
                      <div className="arch relative mb-10 hidden aspect-[3/4] w-32 overflow-hidden md:block">
                        <Image src={s.inset.src} alt="" fill sizes="128px" className="object-cover" />
                      </div>
                      <p className="font-display text-6xl italic text-champagne/70">{s.number}</p>
                      <p className="eyebrow mt-6 text-taupe">{s.type}</p>
                      <h2 className="display-md mt-3 transition-[font-style] group-hover:italic">{s.title}</h2>
                      <p className="mt-3 font-display text-lg italic text-mocha">{s.kicker}</p>
                      <p className="mt-6 leading-relaxed text-mocha">{s.intro}</p>
                      <span className="eyebrow mt-8 inline-flex items-center gap-4">
                        <span className="link-underline pb-1">Read the story</span>
                        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    </Reveal>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="bg-paper py-28 md:py-40" aria-labelledby="archive-heading">
        <div className="container-lux">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Reveal>
                <p className="eyebrow text-taupe">The archive</p>
              </Reveal>
              <MaskText as="h2" className="display-lg mt-6" lines={["Every photograph,", <em key="i">in one place</em>]} id="archive-heading" />
            </div>
            <Reveal className="md:col-span-4 md:col-start-9" delay={0.1}>
              <p className="leading-relaxed text-mocha">
                Filter by ceremony, reception, signage, details or celebrations. Select any photograph to view it full
                screen.
              </p>
            </Reveal>
          </div>
          <div className="mt-14">
            <ArchiveGallery items={archive} categories={archiveCategories} />
          </div>
        </div>
      </section>

      <UpNext href="/about" title="Meet" italic="Leah & Bronte" line="The two founders behind every setup — and the promise they started with in 2020." photo={img.leahBrontePortrait} />

      <ClosingCTA photo={img.acrylicSeating} lines={["Your story", <em key="i">could be next.</em>]} />
    </>
  );
}
