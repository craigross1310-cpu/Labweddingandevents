import Link from "next/link";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory grain">
      <div className="container-lux pt-24 pb-10 md:pt-32">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-ivory/50">Glasgow · Est. {site.founded}</p>
            <p className="display-sm mt-6 max-w-md text-ivory/90">
              Décor, styling and planning for weddings and celebrations — treated as if they were our very own.
            </p>
            <Link
              href="/enquire"
              className="eyebrow mt-10 inline-flex items-center gap-4 border border-ivory/40 px-7 py-4 transition-colors duration-500 hover:bg-ivory hover:text-espresso"
            >
              Begin your story <span aria-hidden>→</span>
            </Link>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="eyebrow text-ivory/50">Explore</p>
            <ul className="mt-6 grid gap-3 font-display text-xl">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-underline">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/enquire" className="link-underline">
                  Enquire
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow text-ivory/50">Say hello</p>
            <ul className="mt-6 grid gap-3 text-[0.95rem] text-ivory/80">
              <li>
                <a href={`mailto:${site.email}`} className="link-underline break-all">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className="link-underline">
                  Instagram — {site.social.instagram.handle}
                </a>
              </li>
              <li>
                <a href={site.social.facebook.url} target="_blank" rel="noopener noreferrer" className="link-underline">
                  Facebook — {site.social.facebook.handle}
                </a>
              </li>
              <li>
                <a href={site.social.tiktok.url} target="_blank" rel="noopener noreferrer" className="link-underline">
                  TikTok — {site.social.tiktok.handle}
                </a>
              </li>
              <li className="pt-3">
                <a href={site.brochure} target="_blank" rel="noopener noreferrer" className="link-underline">
                  View the 2026 brochure ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-24 flex justify-center text-ivory/95 md:mt-32" aria-hidden>
          <Logo size="xl" />
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-ivory/15 pt-8 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 LAB Weddings &amp; Events. All rights reserved.</p>
          <p>
            Planning in partnership with our sister business{" "}
            <a href={site.sister.url} target="_blank" rel="noopener noreferrer" className="link-underline text-ivory/70">
              Nola &amp; Co
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
