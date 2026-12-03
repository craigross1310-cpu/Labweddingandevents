import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { MaskText, Reveal, RevealFrame } from "@/components/Reveal";
import { ArrowLink } from "@/components/ArrowLink";
import { ClosingCTA } from "@/components/ClosingCTA";
import { UpNext } from "@/components/UpNext";
import { img, type Photo } from "@/content/images";

export const metadata: Metadata = {
  title: "The Experience — How We Work",
  description:
    "From your first enquiry to your wedding day: how LAB Weddings & Events designs, styles and — with Nola & Co — plans and coordinates your celebration.",
  alternates: { canonical: "/experience" },
};

const steps: { n: string; title: string; italic: string; text: string[]; photo: Photo }[] = [
  {
    n: "01",
    title: "The initial",
    italic: "conversation",
    text: [
      "It starts with a hello. Tell us your date, your venue, your guest numbers and anything you've fallen in love with so far — a colour, a Pinterest board, a feeling.",
      "Whether you're looking for a single welcome sign, one of our collections or the full planning experience, we'll come back to you with ideas and a bespoke quote.",
    ],
    photo: img.archKiss,
  },
  {
    n: "02",
    title: "Understanding",
    italic: "your vision",
    text: [
      "We talk through your theme, your colour palette and your venue, so every piece we design complements the room and the two of you.",
      "If you're planning with Nola & Co, you'll receive a comprehensive questionnaire before your first meeting, covering every detail of your dream day.",
    ],
    photo: img.takeYourSeat,
  },
  {
    n: "03",
    title: "Designing",
    italic: "your wedding",
    text: [
      "Your welcome sign, seating plan, table names and name places are personalised with your names, your wording and your styling. Florals, backdrops and centrepieces are chosen to suit your palette.",
      "We'll also look at what can work twice — aisle displays and floral balls that can be repurposed as reception décor, so you make the most of your budget.",
    ],
    photo: img.gbWelcome,
  },
  {
    n: "04",
    title: "Planning",
    italic: "every detail",
    text: [
      "With full planning, a categorised plan is built around you: intricate checklists, a refined diary, budget management, a guest list tracker and the sourcing of your venue and suppliers.",
      "With partial planning we step in from 12 weeks before; with on-the-day coordination, from six weeks — confirming arrangements, timings and every to-do list.",
    ],
    photo: img.teamStyling,
  },
  {
    n: "05",
    title: "The final",
    italic: "preparations",
    text: [
      "Six to eight weeks before your wedding, there's a site walk-through to discuss and finalise the details.",
      "Everything comes together in the Day-of Wedding Master Planner: multiple timelines, important contacts, décor details, set-up and tear-down details and full supplier information.",
    ],
    photo: img.floralBalls,
  },
  {
    n: "06",
    title: "Your",
    italic: "wedding day",
    text: [
      "We arrive, we set up, we style. Your planner is the main point of contact between your family and friends, the venue and your suppliers — and if any part of the day is delayed, the timeline is quietly adjusted to get back on track.",
      "All that's left for you is to walk down the aisle and enjoy every moment.",
    ],
    photo: img.ceremonyRoom,
  },
];

const milestones = [
  { at: "0%", label: "From day one", text: "Full planning begins" },
  { at: "36%", label: "12 weeks", text: "Partial planning begins" },
  { at: "58%", label: "8–6 weeks", text: "Site walk-through" },
  { at: "79%", label: "6 weeks", text: "On-the-day coordination begins" },
  { at: "100%", label: "The day", text: "We style, coordinate & you enjoy" },
];

export default function ExperiencePage() {
  return (
    <>
      <PageIntro
        eyebrow="The experience"
        lines={["Enjoy", <em key="i">being engaged.</em>]}
        lede={
          <p>
            Planning a wedding should be one of the happiest parts of your story. Here&rsquo;s how we take you from first
            hello to the last dance — and take the stress away along the way.
          </p>
        }
      />

      <section className="container-lux pb-20 md:pb-32" aria-label="Our process">
        <ol className="relative">
          <span aria-hidden className="absolute bottom-0 left-[1.1rem] top-0 hidden w-px bg-espresso/10 md:left-1/2 md:block" />
          {steps.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={s.n} className="relative grid items-center gap-10 py-16 md:grid-cols-2 md:gap-24 md:py-24">
                <span
                  aria-hidden
                  className="absolute left-1/2 top-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-espresso/40 bg-ivory md:block"
                />
                <div className={flip ? "md:order-2" : ""}>
                  <RevealFrame className={`relative aspect-[4/5] w-full max-w-md ${flip ? "" : "md:ml-auto"} ${i % 3 === 1 ? "arch" : ""}`}>
                    <Image
                      src={s.photo.src}
                      alt={s.photo.alt}
                      fill
                      sizes="(min-width: 768px) 35vw, 100vw"
                      placeholder="blur"
                      className="object-cover"
                    />
                  </RevealFrame>
                </div>
                <Reveal className={flip ? "md:order-1 md:text-right" : ""}>
                  <p
                    aria-hidden
                    className="font-display text-[clamp(5rem,12vw,10rem)] italic leading-none text-transparent [-webkit-text-stroke:1px_var(--color-champagne)]"
                  >
                    {s.n}
                  </p>
                  <h2 className="display-md mt-4">
                    <span className="sr-only">Step {s.n}: </span>
                    {s.title} <em>{s.italic}</em>
                  </h2>
                  <div className={`mt-6 grid max-w-md gap-4 ${flip ? "md:ml-auto" : ""}`}>
                    {s.text.map((t) => (
                      <p key={t.slice(0, 24)} className="leading-relaxed text-mocha">
                        {t}
                      </p>
                    ))}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Planning timeline */}
      <section className="bg-espresso py-28 text-ivory grain md:py-36" aria-labelledby="timeline-heading">
        <div className="container-lux">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Reveal>
                <p className="eyebrow text-champagne">Planning with Nola &amp; Co</p>
              </Reveal>
              <MaskText as="h2" className="display-lg mt-6" lines={["When we", <em key="i">step in</em>]} id="timeline-heading" />
            </div>
            <Reveal className="md:col-span-4 md:col-start-9" delay={0.1}>
              <p className="leading-relaxed text-ivory/75">
                Choose the level of support that suits you. Whichever you pick, you&rsquo;ll have unlimited phone and email
                support and someone you trust on the day.
              </p>
            </Reveal>
          </div>

          {/* desktop line */}
          <Reveal className="relative mt-24 hidden lg:block">
            <div className="h-px w-full bg-ivory/25" />
            {milestones.map((m, i) => (
              <div
                key={m.label}
                className="absolute top-0"
                style={{ left: m.at, transform: `translate(${i === milestones.length - 1 ? "-100%" : i === 0 ? "0" : "-50%"}, -6px)` }}
              >
                <span className={`block h-3 w-3 rotate-45 border border-champagne bg-espresso ${i === 0 ? "" : i === milestones.length - 1 ? "ml-auto" : "mx-auto"}`} />
                <div className={`mt-6 w-44 ${i === 0 ? "" : i === milestones.length - 1 ? "text-right" : "text-center"}`}>
                  <p className="font-display text-2xl italic">{m.label}</p>
                  <p className="mt-2 text-sm text-ivory/70">{m.text}</p>
                </div>
              </div>
            ))}
            <div className="h-32" />
          </Reveal>

          {/* mobile list */}
          <ol className="mt-16 grid gap-0 border-l border-ivory/25 lg:hidden">
            {milestones.map((m) => (
              <li key={m.label} className="relative pb-10 pl-8">
                <span className="absolute -left-[6.5px] top-2 block h-3 w-3 rotate-45 border border-champagne bg-espresso" />
                <p className="font-display text-2xl italic">{m.label}</p>
                <p className="mt-1 text-sm text-ivory/70">{m.text}</p>
              </li>
            ))}
          </ol>

          <Reveal className="mt-12 lg:mt-20">
            <ArrowLink href="/services#planning" tone="light" className="text-ivory">
              Compare planning packages
            </ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* Reassurance */}
      <section className="container-lux py-28 md:py-40" aria-labelledby="promise-heading">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow text-taupe">Our promise</p>
            <h2 id="promise-heading" className="display-md mt-6">
              Calm, considered, <em>and on your side</em>
            </h2>
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-2 md:col-span-6 md:col-start-7">
            {[
              ["One point of contact", "On the day, your planner liaises with family, friends, the venue and every supplier — so nobody needs to find you."],
              ["Personal, not generic", "Your names, your wording, your palette. Every piece of signage is customised to you."],
              ["Styling that works twice", "Ceremony pieces designed to move into the reception, making the most of your budget."],
              ["Every size, same care", "From intimate gatherings to grand wedding days, every celebration gets our full attention."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="border-t hairline pt-6">
                <h3 className="font-display text-2xl">{t}</h3>
                <p className="mt-3 leading-relaxed text-mocha">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <UpNext href="/services" title="Services &" italic="collections" line="Décor and styling, our Bronze, Silver and Gold collections, and planning with Nola & Co." photo={img.gbBackdrop} />

      <ClosingCTA photo={img.helloBeautiful} lines={["Ready when", <em key="i">you are.</em>]} />
    </>
  );
}
