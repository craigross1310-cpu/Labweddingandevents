import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { MaskText, Reveal, RevealFrame } from "@/components/Reveal";
import { EnquiryForm } from "@/components/EnquiryForm";
import { img } from "@/content/images";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Enquire — Begin Your Story",
  description:
    "Enquire about wedding décor, styling, planning or celebration styling with LAB Weddings & Events in Glasgow.",
  alternates: { canonical: "/enquire" },
};


function ContactDetails() {
  return (
    <dl className="mt-12 grid gap-6 border-t hairline pt-8 text-[0.95rem]">
      <div>
        <dt className="eyebrow text-taupe">Email</dt>
        <dd className="mt-2">
          <a href={`mailto:${site.email}`} className="link-underline font-display text-xl break-all">
            {site.email}
          </a>
        </dd>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <dt className="eyebrow text-taupe">Instagram</dt>
          <dd className="mt-2">
            <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className="link-underline">
              {site.social.instagram.handle}
            </a>
          </dd>
        </div>
        <div>
          <dt className="eyebrow text-taupe">Facebook</dt>
          <dd className="mt-2">
            <a href={site.social.facebook.url} target="_blank" rel="noopener noreferrer" className="link-underline">
              {site.social.facebook.handle}
            </a>
          </dd>
        </div>
        <div>
          <dt className="eyebrow text-taupe">TikTok</dt>
          <dd className="mt-2">
            <a href={site.social.tiktok.url} target="_blank" rel="noopener noreferrer" className="link-underline">
              {site.social.tiktok.handle}
            </a>
          </dd>
        </div>
      </div>
      <div>
        <dt className="eyebrow text-taupe">Prefer to browse first?</dt>
        <dd className="mt-2">
          <a href={site.brochure} target="_blank" rel="noopener noreferrer" className="link-underline">
            View our 2026 brochure ↗
          </a>
        </dd>
      </div>
    </dl>
  );
}

export default function EnquirePage() {
  return (
    <section className="container-lux pb-28 pt-32 md:pb-40 md:pt-44" aria-labelledby="enquire-heading">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow text-taupe">Enquire</p>
            </Reveal>
            <MaskText
              as="h1"
              immediate
              delay={0.1}
              className="display-xl mt-6"
              lines={["Begin", <em key="i">your story.</em>]} id="enquire-heading" />
            <Reveal delay={0.25}>
              <p className="lede mt-8 max-w-md text-mocha">
                Tell us a little about your day. Whether it&rsquo;s a single welcome sign or every detail from aisle to
                after-party, we&rsquo;ll come back to you with ideas and a bespoke quote.
              </p>
            </Reveal>

            <div className="mt-12 hidden items-end gap-6 lg:flex">
              <RevealFrame immediate delay={0.3} className="arch relative aspect-[3/4] w-44 shrink-0">
                <Image
                  src={img.ayeDoCouple.src}
                  alt={img.ayeDoCouple.alt}
                  fill
                  sizes="176px"
                  placeholder="blur"
                  className="object-cover object-[72%_center]"
                />
              </RevealFrame>
              <Reveal delay={0.4}>
                <p className="font-script text-5xl leading-none text-champagne">Aye, we do.</p>
              </Reveal>
            </div>

            <Reveal delay={0.35} className="hidden lg:block">
              <ContactDetails />
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.2} className="relative bg-paper p-6 shadow-[0_30px_80px_-40px_rgba(43,33,28,0.25)] sm:p-10 md:p-14">
            <div aria-hidden className="pointer-events-none absolute inset-3 border hairline md:inset-4" />
            <div className="relative">
              <Suspense fallback={<div className="h-[60rem]" aria-busy="true" />}>
                <EnquiryForm />
              </Suspense>
            </div>
          </Reveal>
          <div className="mt-4 lg:hidden">
            <ContactDetails />
          </div>
        </div>
      </div>
    </section>
  );
}
