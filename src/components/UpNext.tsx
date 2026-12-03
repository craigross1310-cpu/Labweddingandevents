import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/content/images";

/** A large "next page" link at the foot of each main page, so visitors keep moving through the site */
export function UpNext({ href, title, italic, line, photo }: { href: string; title: string; italic: string; line: string; photo: Photo }) {
  return (
    <section className="border-t hairline" aria-label="Up next">
      <Link href={href} className="group container-lux grid items-center gap-8 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-8">
          <p className="eyebrow text-taupe">Up next</p>
          <p className="display-lg mt-5">
            {title} <em className="text-mocha transition-colors duration-500 group-hover:text-champagne">{italic}</em>
          </p>
          <p className="mt-4 max-w-md leading-relaxed text-mocha">{line}</p>
          <span className="eyebrow mt-8 inline-flex items-center gap-4">
            <span className="link-underline pb-1">Continue</span>
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
        <div className="arch relative hidden aspect-[3/4] w-full max-w-[14rem] justify-self-end overflow-hidden md:col-span-3 md:col-start-10 md:block">
          <Image
            src={photo.src}
            alt=""
            fill
            sizes="224px"
            className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-105"
          />
        </div>
      </Link>
    </section>
  );
}
