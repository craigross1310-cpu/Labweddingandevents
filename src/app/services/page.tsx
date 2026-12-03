import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { MaskText, Reveal, RevealFrame } from "@/components/Reveal";
import { Drift } from "@/components/Parallax";
import { ArrowLink } from "@/components/ArrowLink";
import { ClosingCTA } from "@/components/ClosingCTA";
import { UpNext } from "@/components/UpNext";
import { NeonMarquee } from "@/components/Marquee";
import { celebrations, collections, decorServices, faqs, planning } from "@/content/services";
import { img } from "@/content/images";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services — Décor, Styling & Planning",
  description:
    "Wedding décor and styling, the Bronze, Silver and Gold collections, wedding planning and coordination with Nola & Co, and styling for engagements, hens and events.",
  alternates: { canonical: "/services" },
};

const contents = [
  { href: "#decor", label: "Décor & styling" },
  { href: "#collections", label: "The collections" },
  { href: "#planning", label: "Planning & coordination" },
  { href: "#celebrations", label: "Celebrations & events" },
  { href: "#questions", label: "Questions" },
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        lines={["Styled,", <em key="i">planned</em>, "& looked after."]}
        lede={
          <p>
            We cover florals, displays, seating plans, welcome displays, place names, audio telephones and much more —
            with planning and coordination for couples who&rsquo;d love someone to take the stress away.
          </p>
        }
      >
        <nav aria-label="On this page" className="md:col-span-5 md:col-start-1 md:row-start-1">
          <Reveal delay={0.35}>
            <p className="eyebrow text-taupe">On this page</p>
            <ol className="mt-5 grid gap-2">
              {contents.map((c, i) => (
                <li key={c.href}>
                  <a href={c.href} className="group flex items-baseline gap-4 font-display text-xl">
                    <span className="eyebrow w-6 text-taupe">{String(i + 1).padStart(2, "0")}</span>
                    <span className="link-underline">{c.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </Reveal>
        </nav>
      </PageIntro>

      {/* ── Décor & styling ──────────────────────────────── */}
      <section id="decor" className="scroll-mt-24 border-t hairline" aria-labelledby="decor-heading">
        <div className="container-lux py-24 md:py-32">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Reveal>
                <p className="eyebrow text-taupe">01 — Wedding décor &amp; styling</p>
              </Reveal>
              <MaskText as="h2" className="display-lg mt-6" lines={["Every piece,", <em key="i">personalised</em>]} id="decor-heading" />
            </div>
            <Reveal className="md:col-span-4 md:col-start-9" delay={0.1}>
              <p className="leading-relaxed text-mocha">
                Everything is tailored to your theme and colour palette. Choose individual pieces, start from one of our
                collections, or ask us for a bespoke package.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid gap-28 pb-28 md:gap-44 md:pb-44">
          {decorServices.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={s.id}
                id={s.id}
                className="container-lux scroll-mt-24 grid items-center gap-12 md:grid-cols-12 md:gap-6"
                aria-labelledby={`${s.id}-title`}
              >
                <div className={`relative mb-10 md:col-span-6 md:mb-0 ${flip ? "md:order-2 md:col-start-7" : ""}`}>
                  <RevealFrame className={`relative aspect-[4/5] w-full ${i % 3 === 0 ? "arch" : ""}`}>
                    <Image
                      src={s.image.src}
                      alt={s.image.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      placeholder="blur"
                      className="object-cover"
                    />
                  </RevealFrame>
                  <Drift
                    distance={45}
                    className={`absolute -bottom-12 w-[38%] ${flip ? "-left-4 md:-left-14" : "-right-4 md:-right-14"}`}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden border-[6px] border-ivory shadow-xl shadow-espresso/10 md:border-[10px]">
                      <Image src={s.detail.src} alt={s.detail.alt} fill sizes="20vw" className="object-cover" />
                    </div>
                  </Drift>
                </div>

                <div className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-2" : "md:col-start-8"}`}>
                  <Reveal>
                    <p className="eyebrow text-taupe">{String(i + 1).padStart(2, "0")}</p>
                    <h3 id={`${s.id}-title`} className="display-md mt-4">
                      {s.title}
                    </h3>
                    <p className="mt-2 font-display text-xl italic text-mocha">{s.italic}</p>
                    {s.description.map((d) => (
                      <p key={d.slice(0, 20)} className="mt-6 leading-relaxed text-mocha">
                        {d}
                      </p>
                    ))}
                    <dl className="mt-10 grid gap-6 border-t hairline pt-8">
                      <div>
                        <dt className="eyebrow text-taupe">Ideal for</dt>
                        <dd className="mt-2 font-display text-lg italic">{s.idealFor}</dd>
                      </div>
                      <div>
                        <dt className="eyebrow text-taupe">Includes</dt>
                        <dd>
                          <ul className="mt-3 grid gap-2 text-[0.95rem] text-mocha">
                            {s.includes.map((it) => (
                              <li key={it} className="flex gap-3">
                                <span aria-hidden className="mt-[0.6em] block h-px w-3 shrink-0 bg-champagne" />
                                {it}
                              </li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                      {s.from && (
                        <div className="flex items-baseline justify-between gap-4 border-t hairline pt-6">
                          <dt className="eyebrow text-taupe">Pieces from</dt>
                          <dd className="font-display text-3xl">{s.from}</dd>
                        </div>
                      )}
                    </dl>
                    <ArrowLink href={`/enquire?service=${encodeURIComponent(s.title)}`} className="mt-10">
                      Enquire about {s.title.toLowerCase()}
                    </ArrowLink>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── Collections ──────────────────────────────────── */}
      <section className="bg-ink pb-14 pt-12 text-ivory grain" aria-label="Neon signs for hire">
        <p className="eyebrow mb-4 text-center text-ivory/45">Neon signs for hire</p>
        <NeonMarquee phrases={["Aye Do", "Just Married", "Mr & Mrs", "Engaged", "Let's Celebrate"]} />
      </section>

      <section id="collections" className="scroll-mt-24 bg-espresso py-28 text-ivory grain md:py-40" aria-labelledby="collections-heading">
        <div className="container-lux">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Reveal>
                <p className="eyebrow text-champagne">02 — The collections</p>
              </Reveal>
              <MaskText as="h2" className="display-lg mt-6" lines={["Three ways", <em key="i">to begin</em>]} id="collections-heading" />
            </div>
            <Reveal className="md:col-span-4 md:col-start-9" delay={0.1}>
              <p className="leading-relaxed text-ivory/75">
                Our 2026 décor collections. Prefer something made entirely around you? We offer 10% off bespoke
                packages — just get in touch.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 md:mt-24 md:grid-cols-3">
            {collections.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.1} className={`flex flex-col ${i === 1 ? "md:-mt-10" : ""}`}>
                <div className={`relative aspect-[4/3] overflow-hidden ${i === 1 ? "arch aspect-[4/4]" : ""}`}>
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover opacity-90" />
                </div>
                <div className="flex flex-1 flex-col border border-t-0 border-ivory/15 p-8 md:p-10">
                  <div className="flex items-baseline justify-between">
                    <h3 className="eyebrow text-champagne">{c.name}</h3>
                    <p className="font-display text-5xl">{c.price}</p>
                  </div>
                  <p className="mt-3 font-display text-lg italic text-ivory/80">{c.note}</p>
                  <ul className="mt-8 grid gap-3 border-t border-ivory/15 pt-8 text-[0.95rem] text-ivory/80">
                    {c.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span aria-hidden className="mt-[0.6em] block h-px w-3 shrink-0 bg-champagne" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-10">
                    <ArrowLink href={`/enquire?service=${encodeURIComponent(`${c.name} collection`)}`} tone="light" className="text-ivory">
                      Enquire about {c.name}
                    </ArrowLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 flex flex-col gap-4 text-sm text-ivory/60 md:flex-row md:items-center md:justify-between">
            <p>Every collection is personalised to your names, theme and colour palette.</p>
            <a href={site.brochure} target="_blank" rel="noopener noreferrer" className="eyebrow link-underline w-fit text-ivory">
              Full price list in the 2026 brochure ↗
            </a>
          </Reveal>
        </div>
      </section>

      {/* ── Planning ─────────────────────────────────────── */}
      <section id="planning" className="scroll-mt-24 py-28 md:py-40" aria-labelledby="planning-heading">
        <div className="container-lux">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-6">
              <Reveal>
                <p className="eyebrow text-taupe">03 — Planning &amp; coordination</p>
              </Reveal>
              <MaskText
                as="h2"
                className="display-lg mt-6"
                lines={["Is it all getting", <em key="i">too much?</em>]} id="planning-heading" />
              <Reveal delay={0.1}>
                <p className="lede mt-8 max-w-lg text-mocha">
                  Or simply not your thing? Through our sister business, Nola &amp; Co, we offer everything from full
                  wedding planning to on-the-day coordination — to make your day run perfectly. LAB couples receive great
                  discounts.
                </p>
              </Reveal>
            </div>
            <div className="relative hidden md:col-span-4 md:col-start-9 md:block">
              <RevealFrame className="arch relative aspect-[3/4] w-full">
                <Image
                  src={img.teamStyling.src}
                  alt={img.teamStyling.alt}
                  fill
                  sizes="30vw"
                  placeholder="blur"
                  className="object-cover"
                />
              </RevealFrame>
            </div>
          </div>

          <div className="mt-20 grid border-t hairline md:mt-28">
            {planning.map((p, i) => (
              <Reveal key={p.name} as="div" className="grid gap-8 border-b hairline py-14 md:grid-cols-12 md:gap-6 md:py-20">
                <div className="md:col-span-4">
                  <p className="eyebrow text-taupe">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="display-md mt-4">{p.name}</h3>
                  <p className="mt-3 font-display italic text-mocha">{p.begins}</p>
                </div>
                <div className="md:col-span-4">
                  <p className="eyebrow text-taupe">This is for you if…</p>
                  <p className="mt-3 font-display text-xl leading-snug">{p.forYouIf}</p>
                  <p className="mt-6 leading-relaxed text-mocha">{p.summary}</p>
                </div>
                <div className="md:col-span-4">
                  <p className="eyebrow text-taupe">Includes</p>
                  <ul className="mt-3 grid gap-2 text-[0.95rem] text-mocha">
                    {p.includes.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span aria-hidden className="mt-[0.6em] block h-px w-3 shrink-0 bg-champagne" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-8 border-t hairline pt-6 font-display text-lg">{p.price}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 flex flex-wrap gap-x-10 gap-y-5">
            <ArrowLink href="/enquire?service=Wedding%20planning" variant="solid">
              Enquire about planning
            </ArrowLink>
            <ArrowLink href={site.sister.url} external>
              Visit Nola &amp; Co
            </ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* ── Celebrations ─────────────────────────────────── */}
      <section id="celebrations" className="scroll-mt-24 bg-paper py-28 md:py-40" aria-labelledby="celebrations-heading">
        <div className="container-lux">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Reveal>
                <p className="eyebrow text-taupe">04 — Celebrations &amp; events</p>
              </Reveal>
              <MaskText as="h2" className="display-lg mt-6" lines={["Not only", <em key="i">weddings</em>]} id="celebrations-heading" />
            </div>
            <Reveal className="md:col-span-4 md:col-start-9" delay={0.1}>
              <p className="leading-relaxed text-mocha">
                Birthdays, engagements, baby showers, hens and corporate events — every celebration styled with the same
                care.
              </p>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-6">
            {celebrations.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1} className={i === 1 ? "md:mt-24" : ""}>
                <div className={`relative aspect-[3/4] overflow-hidden ${i === 1 ? "arch" : ""}`}>
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                </div>
                <h3 className="display-sm mt-6">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-mocha">{c.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <ArrowLink href="/weddings/celebrate">See celebrations we&rsquo;ve styled</ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section id="questions" className="scroll-mt-24 container-lux py-28 md:py-40" aria-labelledby="faq-heading">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="eyebrow text-taupe">05 — Questions</p>
              <h2 id="faq-heading" className="display-lg mt-6">
                Good <em>to know</em>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            {faqs.map((f) => (
              <Reveal key={f.q}>
                <details className="group border-t hairline py-7 last:border-b">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-xl md:text-2xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden
                      className="mt-1 text-2xl leading-none text-champagne transition-transform duration-500 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-5 max-w-2xl leading-relaxed text-mocha">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <UpNext href="/weddings" title="See it" italic="styled" line="Eight stories of weddings and celebrations from our team, plus the full photo archive." photo={img.ceremonyRoom} />

      <ClosingCTA photo={img.ceremonyRoom} />
    </>
  );
}
