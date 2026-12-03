import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Reveal, RevealFrame } from "@/components/Reveal";
import { ClosingCTA } from "@/components/ClosingCTA";
import { UpNext } from "@/components/UpNext";
import { articles } from "@/content/journal";
import { img } from "@/content/images";

export const metadata: Metadata = {
  title: "Journal — Styling Ideas & Planning Advice",
  description:
    "Wedding styling ideas, signage advice, planning guidance and celebration inspiration from the LAB Weddings & Events team.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  const [lead, ...rest] = articles;
  return (
    <>
      <PageIntro
        eyebrow="The journal"
        lines={["Notes on", <em key="i">beautiful days.</em>]}
        lede={<p>Styling ideas, honest planning advice and the little details we love — from the LAB team.</p>}
      />

      <section className="container-lux pb-28 md:pb-40" aria-label="Articles">
        {/* Lead story */}
        <Link href={`/journal/${lead.slug}`} className="group grid items-end gap-10 border-t hairline pt-12 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-7">
            <RevealFrame className="relative aspect-[4/3] w-full">
              <Image
                src={lead.cover.src}
                alt={lead.cover.alt}
                fill
                priority
                sizes="(min-width: 768px) 58vw, 100vw"
                placeholder="blur"
                className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-lux)] group-hover:scale-[1.03]"
              />
            </RevealFrame>
          </div>
          <Reveal className="md:col-span-4 md:col-start-9">
            <p className="eyebrow text-taupe">
              {lead.category} · {lead.readTime}
            </p>
            <h2 className="display-md mt-5 transition-[font-style] group-hover:italic">{lead.title}</h2>
            <p className="mt-6 leading-relaxed text-mocha">{lead.excerpt}</p>
            <span className="eyebrow mt-8 inline-flex items-center gap-4">
              <span className="link-underline pb-1">Read</span>
              <span aria-hidden>→</span>
            </span>
          </Reveal>
        </Link>

        <div className="mt-24 grid gap-x-6 gap-y-20 md:mt-32 md:grid-cols-12">
          {rest.map((a, i) => {
            const layout = [
              "md:col-span-5",
              "md:col-span-6 md:col-start-7 md:mt-32",
              "md:col-span-4 md:col-start-2",
              "md:col-span-4 md:col-start-7 md:mt-20",
              "md:col-span-6 md:col-start-4",
            ][i % 5];
            return (
              <article key={a.slug} className={layout}>
                <Link href={`/journal/${a.slug}`} className="group block">
                  <RevealFrame className={`relative w-full ${i % 2 ? "aspect-[4/5]" : "aspect-[5/4]"} ${i === 2 ? "arch aspect-[3/4]" : ""}`}>
                    <Image
                      src={a.cover.src}
                      alt={a.cover.alt}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-lux)] group-hover:scale-[1.04]"
                    />
                  </RevealFrame>
                  <p className="eyebrow mt-6 text-taupe">
                    {a.category} · {a.readTime}
                  </p>
                  <h2 className="display-sm mt-3 transition-[font-style] group-hover:italic">{a.title}</h2>
                  <p className="mt-4 leading-relaxed text-mocha">{a.excerpt}</p>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <UpNext href="/weddings" title="Real" italic="stories" line="See the ideas from the journal brought to life at weddings and celebrations we have styled." photo={img.acrylicSeating} />

      <ClosingCTA photo={img.floralsBallroom} />
    </>
  );
}
