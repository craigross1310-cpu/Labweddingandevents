import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { MaskText, Reveal, RevealFrame } from "@/components/Reveal";
import { ParallaxImage, Drift } from "@/components/Parallax";
import { ArrowLink } from "@/components/ArrowLink";
import { ClosingCTA } from "@/components/ClosingCTA";
import { UpNext } from "@/components/UpNext";
import { img } from "@/content/images";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About — Leah & Bronte",
  description:
    "LAB Weddings & Events was founded by Leah and Bronte in 2020. Meet the Glasgow team behind the décor, styling and planning.",
  alternates: { canonical: "/about" },
};

const chapters = [
  {
    year: "2020",
    title: "A small creative project",
    text: "Leah and Bronte founded LAB during lockdown, with a shared passion for styling beautiful spaces. It began as a small creative project — and quickly grew into something much bigger.",
  },
  {
    year: "Since",
    title: "Hundreds of celebrations",
    text: "Today LAB is a thriving wedding and events décor company that has helped bring hundreds of celebrations to life — from intimate gatherings to grand wedding days.",
  },
  {
    year: "Today",
    title: "Décor, styling & planning",
    text: "Alongside décor and styling, couples can now have their wedding planned and coordinated through our sister business, Nola & Co — with great discounts for LAB couples.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our story"
        lines={["Two founders,", <em key="i">one promise.</em>]}
        lede={
          <p>
            LAB Weddings &amp; Events was founded by Leah and Bronte in 2020. The promise hasn&rsquo;t changed since day
            one: your event is treated exactly as if it were our very own.
          </p>
        }
      />

      {/* Founders composition */}
      <section className="container-lux pb-28 md:pb-40" aria-label="Leah and Bronte">
        <div className="grid items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-4 md:col-start-2">
            <RevealFrame immediate delay={0.2} className="arch relative aspect-[9/16] w-full">
              <Image
                src={img.leahBronte.src}
                alt={img.leahBronte.alt}
                fill
                priority
                sizes="(min-width: 768px) 30vw, 100vw"
                placeholder="blur"
                className="object-cover object-top"
              />
            </RevealFrame>
            <p className="eyebrow mt-4 text-taupe">Leah &amp; Bronte, founders</p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Drift distance={40}>
              <RevealFrame delay={0.3} className="relative aspect-[5/4] w-full">
                <Image
                  src={img.teamStyling.src}
                  alt={img.teamStyling.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </RevealFrame>
            </Drift>
            <Reveal delay={0.3} className="mt-12 md:mt-20 md:pr-12">
              <p className="display-sm">
                &ldquo;It is an honour to play a small part in your wedding story — and you can trust that your special
                day is <em>in safe hands</em> with us.&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="bg-paper py-28 md:py-40" aria-labelledby="chapters-heading">
        <div className="container-lux grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <Reveal>
                <p className="eyebrow text-taupe">How it began</p>
              </Reveal>
              <MaskText as="h2" className="display-lg mt-6" lines={["Founded", <em key="i">in lockdown</em>]} id="chapters-heading" />
            </div>
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {chapters.map((c, i) => (
              <Reveal as="li" key={c.title} className="grid gap-4 border-t hairline py-12 md:grid-cols-7 md:py-16">
                <span className="font-display text-4xl italic text-champagne md:col-span-2">{c.year}</span>
                <div className="md:col-span-5">
                  <h3 className="display-sm">{c.title}</h3>
                  <p className="mt-4 leading-relaxed text-mocha">{c.text}</p>
                </div>
                {i === 1 && (
                  <div className="relative mt-6 aspect-[16/10] overflow-hidden md:col-span-5 md:col-start-3">
                    <Image
                      src={img.kiltCouple.src}
                      alt={img.kiltCouple.alt}
                      fill
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="object-cover object-[center_30%]"
                    />
                  </div>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Full-bleed */}
      <section aria-hidden>
        <ParallaxImage photo={img.gbBoardDetail} className="h-[46svh] md:h-[90svh]" sizes="100vw" strength={10} />
      </section>

      {/* What we believe */}
      <section className="container-lux py-28 md:py-40" aria-labelledby="believe-heading">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow text-taupe">What we believe</p>
            </Reveal>
            <MaskText
              as="h2"
              className="display-lg mt-6"
              lines={["Care,", <em key="i">creativity</em>, "& the details"]}
            />
          </div>
          <div className="grid gap-12 md:col-span-6 md:col-start-7 md:mt-24">
            {[
              {
                t: "As if it were our own",
                d: "Every wedding and every celebration is treated exactly as if it were our very own. It's why couples trust us with the moments that matter most.",
              },
              {
                t: "Quality, every single time",
                d: "We take our product and service quality incredibly seriously. Our attention to detail ensures everything we provide is at its best, each and every time.",
              },
              {
                t: "Your vision, not ours",
                d: "We pour creativity, care and attention into every detail, so each setup reflects the unique vision of our couples — no matter the size of the event.",
              },
            ].map((v, i) => (
              <Reveal key={v.t} delay={i * 0.08} className="border-t hairline pt-8">
                <h3 className="display-sm">{v.t}</h3>
                <p className="mt-4 leading-relaxed text-mocha">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Planning with Bronte */}
      <section className="bg-stone/60 py-28 md:py-40" aria-labelledby="planning-heading">
        <div className="container-lux grid items-center gap-16 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <RevealFrame className="relative aspect-[4/5] w-full">
              <Image
                src={img.teamBalloons.src}
                alt={img.teamBalloons.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </RevealFrame>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="eyebrow text-taupe">Planning, too</p>
              <h2 id="planning-heading" className="display-md mt-6">
                From the first checklist <em>to the final dance</em>
              </h2>
              <p className="mt-8 leading-relaxed text-mocha">
                Bronte is also the dedicated wedding planner behind Nola &amp; Co, our sister business. With a BA Honours
                in Fashion Marketing and her own successful beauty salon, she followed her passion for event coordinating
                into décor with LAB — and from there into wedding planning.
              </p>
              <p className="mt-5 leading-relaxed text-mocha">
                It means couples can have their décor, styling, planning and on-the-day coordination looked after by
                people who already know their vision — and LAB couples receive great discounts on planning.
              </p>
              <div className="mt-10 flex flex-wrap gap-x-10 gap-y-5">
                <ArrowLink href="/services#planning">Planning services</ArrowLink>
                <ArrowLink href={site.sister.url} external>
                  Visit Nola &amp; Co
                </ArrowLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Follow along */}
      <section className="py-24 md:py-32" aria-labelledby="ig-heading">
        <div className="container-lux flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="eyebrow text-taupe">Follow along</p>
            <h2 id="ig-heading" className="mt-4 break-all font-display text-[clamp(1.55rem,6.4vw,4.25rem)] leading-tight">
              <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className="link-underline">
                {site.social.instagram.handle}
              </a>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ArrowLink href={site.social.instagram.url} external>
              Open Instagram
            </ArrowLink>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-1 px-1 md:grid-cols-6">
          {[img.gbBackdrop, img.kiltCouple, img.slArch, img.takeYourSeat, img.ayeDoCouple, img.archKiss].map((p, i) => (
            <a
              key={i}
              href={site.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden"
              aria-label={`${p.alt} — view on Instagram`}
            >
              <Image
                src={p.src}
                alt=""
                fill
                sizes="(min-width: 768px) 17vw, 33vw"
                className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      </section>

      <UpNext href="/experience" title="How we" italic="work" line="From the first hello to the last dance — the six steps we take with every couple." photo={img.takeYourSeat} />

      <ClosingCTA
        photo={img.gbCakeWindow}
        eyebrow="Say hello to Leah & Bronte"
        lines={["We'd love to", <em key="i">hear your story.</em>]}
      />
    </>
  );
}
