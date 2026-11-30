import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { ServiceIndex } from "@/components/home/ServiceIndex";
import { ArrowLink } from "@/components/ArrowLink";
import { ClosingCTA } from "@/components/ClosingCTA";
import { AfterDarkVideo } from "@/components/AfterDarkVideo";
import { NeonMarquee } from "@/components/Marquee";
import { Drift } from "@/components/Parallax";
import { MaskText, Reveal, RevealFrame } from "@/components/Reveal";
import { img, type Photo } from "@/content/images";
import { getStory } from "@/content/stories";
import { collections } from "@/content/services";
import { site } from "@/content/site";

/** A word followed by a small arched photograph — kept together so the photo never wraps onto its own line */
function WithPill({ children, photo, after = "" }: { children: React.ReactNode; photo: Photo; after?: string }) {
  return (
    <span className="whitespace-nowrap">
      {children}
      <span className="arch relative ml-[0.14em] inline-block h-[0.86em] w-[0.7em] translate-y-[0.1em] overflow-hidden align-baseline">
        <Image src={photo.src} alt="" fill sizes="80px" className="object-cover" />
      </span>
      {after}
    </span>
  );
}

const featured = ["down-the-aisle", "ivory-embossed", "take-your-seat", "after-dark"].map((s) => getStory(s)!);

const principles = [
  {
    title: "You, first",
    text: "We pour creativity, care and attention into every detail, so each setup reflects the unique vision of the couple — never a template.",
  },
  {
    title: "Every detail, every time",
    text: "We take our product and service quality incredibly seriously. Our attention to detail means everything we provide is at its best, each and every time.",
  },
  {
    title: "Every size of celebration",
    text: "From intimate gatherings to grand wedding days, we approach every celebration with the same passion and dedication.",
  },
  {
    title: "In safe hands",
    text: "It is an honour to play a small part in your wedding story — and you can trust that your day is in safe hands with us.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* ── Introduction ─────────────────────────────────────── */}
      <section className="container-lux pb-24 pt-14 md:py-44" aria-labelledby="intro-heading">
        <Reveal>
          <p className="eyebrow text-taupe">A bit about us</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 id="intro-heading" className="display-md mt-8 max-w-[22ch] md:max-w-[26ch]">
            Since 2020, Leah &amp; <WithPill photo={img.leahBronte}>Bronte</WithPill> have brought hundreds of
            celebrations to life — welcome <WithPill photo={img.autumnMirror} after=",">signs</WithPill>{" "}
            <WithPill photo={img.ceremonyRoom} after=",">aisles</WithPill> seating plans and the{" "}
            <em className="text-mocha">
              finishing <WithPill photo={img.namePlace}>touches</WithPill>
            </em>{" "}
            your guests remember.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12">
          <Reveal className="md:col-span-4 md:col-start-6" delay={0.1}>
            <p className="leading-relaxed text-mocha">
              What began in lockdown as a small creative project has grown into a thriving wedding and events décor company.
              We design and style weddings, celebrations and corporate events across Glasgow — and through our sister
              business, Nola &amp; Co, we plan and coordinate them too.
            </p>
          </Reveal>
          <Reveal className="md:col-span-3" delay={0.2}>
            <p className="leading-relaxed text-mocha">
              Your event is treated exactly as if it were our very own. That&rsquo;s the promise we started with, and
              it&rsquo;s still the one we make to every couple.
            </p>
            <ArrowLink href="/about" className="mt-8">
              Our story
            </ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* ── Selected stories ─────────────────────────────────── */}
      <section className="bg-paper py-28 md:py-40" aria-labelledby="work-heading">
        <div className="container-lux">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Reveal>
                <p className="eyebrow text-taupe">Selected stories</p>
              </Reveal>
              <MaskText as="h2" className="display-lg mt-6" lines={["Weddings &", <em key="i">celebrations</em>]} />
            </div>
            <Reveal className="max-w-sm" delay={0.1}>
              <p className="leading-relaxed text-mocha">
                Real setups, styled by our team — from tone-on-tone ivory to candlelit, after-dark romance.
              </p>
              <ArrowLink href="/weddings" className="mt-6">
                View all stories
              </ArrowLink>
            </Reveal>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-x-6 gap-y-20 md:mt-28 md:grid-cols-12 md:gap-y-0">
            {featured.map((story, i) => {
              const layout = [
                "md:col-span-7",
                "md:col-span-4 md:col-start-9 md:mt-56",
                "md:col-span-5 md:col-start-2 md:mt-28",
                "md:col-span-5 md:col-start-8 md:-mt-10",
              ][i];
              const aspect = ["aspect-[4/5]", "aspect-[3/4]", "aspect-[4/5]", "aspect-[3/4]"][i];
              return (
                <article key={story.slug} className={layout}>
                  <Link href={`/weddings/${story.slug}`} className="group block">
                    <RevealFrame className={`relative ${aspect} ${i === 1 || i === 3 ? "arch" : ""}`}>
                      <Image
                        src={story.cover.src}
                        alt={story.cover.alt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        placeholder="blur"
                        className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-lux)] group-hover:scale-[1.04]"
                      />
                    </RevealFrame>
                    <div className="mt-6 flex items-start justify-between gap-6">
                      <div>
                        <p className="eyebrow text-taupe">
                          No. {story.number} · {story.type}
                        </p>
                        <h3 className="display-sm mt-3 transition-[font-style] group-hover:italic">{story.title}</h3>
                        <p className="mt-2 font-display italic text-mocha">{story.kicker}</p>
                      </div>
                      <span aria-hidden className="mt-8 text-xl transition-transform duration-500 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Services index ───────────────────────────────────── */}
      <section className="container-lux py-28 md:py-40" aria-labelledby="services-heading">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow text-taupe">What we do</p>
            </Reveal>
            <MaskText as="h2" className="display-lg mt-6" lines={["From welcome", <em key="i">to last dance</em>]} />
          </div>
          <Reveal className="md:col-span-4 md:col-start-9 md:self-end" delay={0.1}>
            <p className="leading-relaxed text-mocha">
              Décor and styling for weddings, celebrations and corporate events — plus wedding planning and
              coordination, so every part of your day can be looked after by people who already know your vision.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 md:mt-24">
          <ServiceIndex
            items={[
              {
                title: "Décor & Styling",
                italic: "for weddings",
                text: "Florals, backdrops, welcome displays, seating plans, centrepieces and much more — personalised to your theme and colour palette.",
                meta: "Collections from £750 · Bespoke packages",
                href: "/services#decor",
                photo: img.gbBackdrop,
              },
              {
                title: "Planning",
                italic: "& coordination",
                text: "Full planning, partial planning or on-the-day coordination with our sister business, Nola & Co — to make your day run perfectly.",
                meta: "Full · Partial · On the day",
                href: "/services#planning",
                photo: img.teamStyling,
              },
              {
                title: "Celebrations",
                italic: "& events",
                text: "Engagement parties, hen parties, birthdays, baby showers and corporate events — styled with the same care as a wedding.",
                meta: "Engagements · Hens · Birthdays · Corporate",
                href: "/services#celebrations",
                photo: img.pearlBalloons,
              },
              {
                title: "Finishing",
                italic: "touches",
                text: "Audio guestbooks, name places, table numbers, memory tables and a Mini VIPs kids' corner — the details guests remember.",
                meta: "Personalised to you",
                href: "/services#finishing-touches",
                photo: img.audioGuestbook,
              },
            ]}
          />
        </div>
      </section>

      {/* ── Philosophy (sticky) ──────────────────────────────── */}
      <section className="bg-stone/60" aria-labelledby="philosophy-heading">
        <div className="container-lux grid gap-16 py-28 md:grid-cols-12 md:py-0">
          <div className="md:col-span-5 md:py-32">
            <div className="md:sticky md:top-28">
              <Reveal>
                <p className="eyebrow text-taupe">Our approach</p>
              </Reveal>
              <RevealFrame className="arch relative mt-8 aspect-[4/5] w-full max-w-md">
                <Image
                  src={img.helloBeautiful.src}
                  alt={img.helloBeautiful.alt}
                  fill
                  sizes="(min-width: 768px) 35vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </RevealFrame>
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7 md:py-40">
            <MaskText
              as="h2"
              className="display-md"
              lines={["“Your event is", "treated exactly", <em key="i">as if it were</em>, <em key="j">our very own.”</em>]}
            />
            <ol className="mt-20 grid gap-0 border-t hairline md:mt-28">
              {principles.map((p, i) => (
                <Reveal as="li" key={p.title} className="grid gap-4 border-b hairline py-10 md:grid-cols-6 md:py-14">
                  <span className="eyebrow text-taupe md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <div className="md:col-span-5">
                    <h3 className="display-sm" id={i === 0 ? "philosophy-heading" : undefined}>
                      {p.title}
                    </h3>
                    <p className="mt-4 max-w-md leading-relaxed text-mocha">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Magazine spread: the details ─────────────────────── */}
      <section className="relative overflow-hidden py-28 md:py-44" aria-labelledby="details-heading">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-10 select-none text-center md:top-16">
          <span className="font-display text-[22vw] italic leading-none text-cream">the details</span>
        </div>
        <div className="container-lux relative grid gap-y-12 md:grid-cols-12 md:gap-x-6">
          <div className="relative mb-14 md:col-span-6 md:col-start-1 md:mb-0 md:mt-24">
            <RevealFrame className="relative aspect-[4/5]">
              <Image
                src={img.audioGuestbook.src}
                alt={img.audioGuestbook.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </RevealFrame>
            <Drift className="absolute -bottom-16 -right-4 w-[42%] md:-right-16 md:w-[44%]" distance={50}>
              <div className="relative aspect-[3/4] overflow-hidden border-[6px] border-ivory shadow-xl shadow-espresso/10 md:border-[10px]">
                <Image src={img.personalisedGlass.src} alt={img.personalisedGlass.alt} fill sizes="25vw" className="object-cover" />
              </div>
            </Drift>
          </div>

          <div className="md:col-span-4 md:col-start-9 md:mt-56">
            <Reveal>
              <p className="eyebrow text-taupe">Finishing touches</p>
              <h2 id="details-heading" className="display-md mt-6">
                Please leave us <em>a message</em>
              </h2>
              <p className="mt-8 leading-relaxed text-mocha">
                A vintage-style audio guestbook. A name place tied with satin. A flute with a name on it. A table set aside
                for the people who can&rsquo;t be there. The smallest details are the ones guests pick up, keep and
                remember — so we style every one of them to match your day.
              </p>
              <ArrowLink href="/weddings/finishing-touches" className="mt-10">
                See the details
              </ArrowLink>
            </Reveal>
            <div className="mt-16 grid grid-cols-2 gap-4">
              <Reveal delay={0.1}>
                <div className="relative aspect-[2/3] overflow-hidden">
                  <Image src={img.tableNumber.src} alt={img.tableNumber.alt} fill sizes="20vw" className="object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.2} className="mt-12">
                <div className="relative aspect-[2/3] overflow-hidden">
                  <Image src={img.namePlace.src} alt={img.namePlace.alt} fill sizes="20vw" className="object-cover" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── After dark ───────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink text-ivory grain" aria-labelledby="dark-heading">
        <div className="container-lux grid items-center gap-16 py-28 md:grid-cols-12 md:py-40">
          <div className="md:col-span-4">
            <Reveal>
              <p className="eyebrow text-champagne">After dark</p>
            </Reveal>
            <MaskText
              as="h2"
              className="display-md mt-6"
              lines={["S & L,", <em key="i">by candlelight</em>]}
            />
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-sm leading-relaxed text-ivory/75">
                An engagement celebration in an industrial space — deep red roses, tall candelabras, a personalised
                sunglasses wall and an &ldquo;Engaged&rdquo; neon glowing on sequins.
              </p>
              <ArrowLink href="/weddings/after-dark" tone="light" className="mt-10 text-ivory">
                Step inside
              </ArrowLink>
            </Reveal>
          </div>
          <Reveal className="md:col-span-4" delay={0.1}>
            <AfterDarkVideo
              mp4="/video/after-dark.mp4"
              webm="/video/after-dark.webm"
              poster={img.slCandleCorridor}
              label="Film of the S & L engagement celebration: a candlelit corridor, sunglasses wall, red balloons, candelabras and an Engaged neon"
              className="mx-auto aspect-[9/15] w-full max-w-sm"
            />
          </Reveal>
          <div className="hidden gap-4 md:col-span-3 md:col-start-10 md:grid">
            <Drift distance={40}>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image src={img.slSunglassesNight.src} alt={img.slSunglassesNight.alt} fill sizes="20vw" className="object-cover" />
              </div>
            </Drift>
            <Drift distance={-30}>
              <div className="relative ml-10 aspect-[3/4] overflow-hidden">
                <Image src={img.slEngagedNeon.src} alt={img.slEngagedNeon.alt} fill sizes="20vw" className="object-cover" />
              </div>
            </Drift>
          </div>
        </div>
        <div className="border-t border-ivory/10 pb-16 pt-12">
          <p className="eyebrow mb-4 text-center text-ivory/40">Neon signs for hire</p>
          <NeonMarquee phrases={["Aye Do", "Just Married", "Mr & Mrs", "Engaged", "Let's Celebrate"]} />
        </div>
      </section>

      {/* ── Testimonial ──────────────────────────────────────── */}
      <section className="container-lux py-32 text-center md:py-48" aria-label="Kind words">
        <Reveal>
          <p className="eyebrow text-taupe">Kind words</p>
          <span aria-hidden className="mx-auto mt-10 flex w-fit items-center gap-4 text-champagne">
            <span className="block h-px w-12 bg-current" />
            <span className="block h-2 w-2 rotate-45 border border-current" />
            <span className="block h-px w-12 bg-current" />
          </span>
          <blockquote className="mx-auto mt-6 max-w-4xl">
            <p className="display-md italic">
              I can&rsquo;t honestly think of a better wedding experience — well done and thank you so much!
            </p>
            <footer className="mt-10">
              <cite className="eyebrow not-italic">Glen &amp; Brenda Milliken</cite>
              <p className="mt-2 text-sm text-taupe">Wedding planning with Nola &amp; Co, our sister business</p>
            </footer>
          </blockquote>
        </Reveal>
      </section>

      {/* ── Collections teaser ───────────────────────────────── */}
      <section className="bg-paper py-24 md:py-32" aria-labelledby="collections-heading">
        <div className="container-lux">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <Reveal>
                <p className="eyebrow text-taupe">The collections</p>
                <h2 id="collections-heading" className="display-md mt-6">
                  Beautifully simple, <em>or entirely bespoke</em>
                </h2>
              </Reveal>
            </div>
            <Reveal className="md:col-span-4 md:col-start-9" delay={0.1}>
              <p className="leading-relaxed text-mocha">
                Three décor collections to start from — or a bespoke package built around your style, with 10% off
                bespoke packages.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid border-t hairline md:grid-cols-3">
            {collections.map((c, i) => (
              <Reveal
                key={c.name}
                delay={i * 0.08}
                className={`flex flex-col gap-3 border-b hairline py-10 md:border-b-0 md:px-10 md:py-12 ${
                  i > 0 ? "md:border-l" : "md:pl-0"
                }`}
              >
                <p className="eyebrow text-taupe">{c.name}</p>
                <p className="font-display text-5xl">{c.price}</p>
                <p className="font-display italic text-mocha">{c.note}</p>
                <p className="mt-2 text-sm text-taupe">{c.items.length} inclusions</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <ArrowLink href="/services#collections">Compare the collections</ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* ── Instagram ────────────────────────────────────────── */}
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

      <ClosingCTA />
    </>
  );
}

export const metadata = {
  alternates: { canonical: "/" },
};
