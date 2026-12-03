import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { IntroCollage } from "@/components/home/IntroCollage";
import { ArrowLink } from "@/components/ArrowLink";
import { ClosingCTA } from "@/components/ClosingCTA";
import { AfterDarkVideo } from "@/components/AfterDarkVideo";
import { MaskText, Reveal, RevealFrame } from "@/components/Reveal";
import { img, type Photo } from "@/content/images";
import { getStory } from "@/content/stories";

/*
 * The home page is a sequence of short "doorways": each section gives a taste and
 * sends visitors on to the page that tells the full story.
 */

const featured = ["down-the-aisle", "ivory-embossed", "after-dark"].map((s) => getStory(s)!);

const doorways: { title: string; line: string; href: string; photo: Photo; position?: string }[] = [
  { title: "Décor & Styling", line: "Signage, florals, backdrops & more", href: "/services#decor", photo: img.gbBackdrop },
  { title: "Planning", line: "Full, partial or on the day", href: "/services#planning", photo: img.teamStyling },
  { title: "Celebrations", line: "Engagements, hens & events", href: "/services#celebrations", photo: img.pearlBalloons },
  { title: "The Experience", line: "How we work, step by step", href: "/experience", photo: img.takeYourSeat },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* ── Introduction ─────────────────────────────────────── */}
      <section className="container-lux pb-24 pt-14 md:py-36" aria-labelledby="intro-heading">
        <div className="grid items-center gap-14 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-6">
            <Reveal>
              <p className="eyebrow text-taupe">A bit about us</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="intro-heading" className="display-md mt-8 max-w-[20ch]">
                Since 2020, Leah &amp; Bronte have brought hundreds of celebrations to life — welcome signs, aisles,
                seating plans and the <em className="text-mocha">finishing touches</em> your guests remember.
              </h2>
              <ArrowLink href="/about" className="mt-10">
                Meet Leah &amp; Bronte
              </ArrowLink>
            </Reveal>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <IntroCollage />
          </div>
        </div>
      </section>

      {/* ── Selected stories ─────────────────────────────────── */}
      <section className="bg-paper py-24 md:py-36" aria-labelledby="work-heading">
        <div className="container-lux flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow text-taupe">Selected stories</p>
            </Reveal>
            <MaskText
              id="work-heading"
              as="h2"
              className="display-lg mt-6"
              lines={["Weddings &", <em key="i">celebrations</em>]}
            />
          </div>
          <Reveal delay={0.1}>
            <ArrowLink href="/weddings">View all weddings</ArrowLink>
          </Reveal>
        </div>

        {/* swipeable on phones, staggered row on larger screens */}
        <ul
          className="mt-14 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:none] md:container-lux md:mt-20 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
          aria-label="Featured stories"
        >
          {featured.map((story, i) => (
            <li key={story.slug} className={`w-[78vw] shrink-0 snap-start md:w-auto ${i === 1 ? "md:mt-24" : ""}`}>
              <Link href={`/weddings/${story.slug}`} className="group block">
                <RevealFrame className={`relative aspect-[4/5] ${i === 1 ? "arch" : ""}`}>
                  <Image
                    src={story.cover.src}
                    alt={story.cover.alt}
                    fill
                    sizes="(min-width: 768px) 32vw, 78vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-lux)] group-hover:scale-[1.04]"
                  />
                </RevealFrame>
                <p className="eyebrow mt-6 text-taupe">
                  No. {story.number} · {story.type}
                </p>
                <h3 className="display-sm mt-2 transition-[font-style] group-hover:italic">{story.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
        <p className="eyebrow container-lux mt-4 text-[0.6rem] text-taupe md:hidden" aria-hidden>
          Swipe for more →
        </p>
      </section>

      {/* ── Explore: doorways into the rest of the site ──────── */}
      <section className="container-lux py-24 md:py-36" aria-labelledby="explore-heading">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow text-taupe">What we do</p>
            </Reveal>
            <MaskText
              id="explore-heading"
              as="h2"
              className="display-lg mt-6"
              lines={["From welcome", <em key="i">to last dance</em>]}
            />
          </div>
          <Reveal delay={0.1}>
            <ArrowLink href="/services">All services &amp; collections</ArrowLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-4 md:gap-6">
          {doorways.map((d, i) => (
            <Reveal as="li" key={d.title} delay={(i % 4) * 0.08}>
              <Link href={d.href} className="group relative block aspect-[3/4] overflow-hidden bg-ink text-ivory">
                <Image
                  src={d.photo.src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 24vw, 50vw"
                  placeholder="blur"
                  className="object-cover opacity-90 transition-[transform,opacity] duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-105 group-hover:opacity-75"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 md:p-6">
                  <span className="eyebrow block text-[0.58rem] text-ivory/70">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-1 block font-display text-xl leading-tight md:text-3xl">{d.title}</span>
                  <span className="mt-2 hidden text-sm text-ivory/80 md:block">{d.line}</span>
                  <span className="eyebrow mt-3 inline-flex items-center gap-2 text-[0.6rem] text-ivory/90">
                    Explore
                    <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ── After dark (film) ─────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink text-ivory grain" aria-labelledby="dark-heading">
        <div className="container-lux grid items-center gap-12 py-24 md:grid-cols-12 md:py-32">
          <div className="md:col-span-5 md:col-start-2">
            <Reveal>
              <p className="eyebrow text-champagne">After dark</p>
            </Reveal>
            <MaskText id="dark-heading" as="h2" className="display-md mt-6" lines={["S & L,", <em key="i">by candlelight</em>]} />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm leading-relaxed text-ivory/75">
                Sixteen seconds inside an engagement celebration we styled — candles, roses and a little neon.
              </p>
              <ArrowLink href="/weddings/after-dark" tone="light" className="mt-8 text-ivory">
                Step inside
              </ArrowLink>
            </Reveal>
          </div>
          <Reveal className="md:col-span-4 md:col-start-8" delay={0.1}>
            <AfterDarkVideo
              mp4="/video/after-dark.mp4"
              webm="/video/after-dark.webm"
              poster={img.slCandleCorridor}
              label="Film of the S & L engagement celebration: a candlelit corridor, sunglasses wall, red balloons, candelabras and an Engaged neon"
              className="mx-auto aspect-[9/15] w-full max-w-[20rem]"
            />
          </Reveal>
        </div>
      </section>

      {/* ── Testimonial ──────────────────────────────────────── */}
      <section className="container-lux py-24 text-center md:py-36" aria-label="Kind words">
        <Reveal>
          <p className="eyebrow text-taupe">Kind words</p>
          <span aria-hidden className="mx-auto mt-8 flex w-fit items-center gap-4 text-champagne">
            <span className="block h-px w-12 bg-current" />
            <span className="block h-2 w-2 rotate-45 border border-current" />
            <span className="block h-px w-12 bg-current" />
          </span>
          <blockquote className="mx-auto mt-6 max-w-4xl">
            <p className="display-md italic">
              I can&rsquo;t honestly think of a better wedding experience — well done and thank you so much!
            </p>
            <footer className="mt-8">
              <cite className="eyebrow not-italic">Glen &amp; Brenda Milliken</cite>
              <p className="mt-2 text-sm text-taupe">Wedding planning with Nola &amp; Co, our sister business</p>
            </footer>
          </blockquote>
        </Reveal>
      </section>

      <ClosingCTA />
    </>
  );
}

export const metadata = {
  alternates: { canonical: "/" },
};
