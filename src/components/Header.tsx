"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { nav, site } from "@/content/site";
import { img } from "@/content/images";
import { Logo } from "./Logo";
import { useLenis } from "./Providers";

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 420 && y > lastY.current + 4);
      if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset UI when the route changes
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      const t = setTimeout(() => dialog.current?.querySelector<HTMLElement>("a")?.focus(), 400);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setOpen(false);
          menuButton.current?.focus();
        }
        if (e.key === "Tab" && dialog.current) {
          const els = [
            menuButton.current,
            ...Array.from(dialog.current.querySelectorAll<HTMLElement>("a, button")),
          ].filter(Boolean) as HTMLElement[];
          const firstEl = els[0];
          const lastEl = els[els.length - 1];
          if (e.shiftKey && document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          } else if (!e.shiftKey && document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      };
      window.addEventListener("keydown", onKey);
      return () => {
        clearTimeout(t);
        window.removeEventListener("keydown", onKey);
        lenis?.start();
        document.documentElement.style.overflow = "";
      };
    }
  }, [open, lenis]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-espresso focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow,backdrop-filter] duration-700 ease-[var(--ease-lux)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled && !open ? "bg-ivory/85 backdrop-blur-md shadow-[0_1px_0_rgba(43,33,28,0.08)]" : "bg-transparent"}`}
      >
        <div
          className={`container-lux flex items-center justify-between transition-[height] duration-700 ${
            scrolled ? "h-16 md:h-[4.5rem]" : "h-20 md:h-24"
          }`}
        >
          <nav aria-label="Primary" className="hidden flex-1 items-center gap-8 lg:flex">
            {nav.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`eyebrow link-underline ${isActive(item.href) ? "bg-[length:100%_1px]" : ""}`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/" aria-label="LAB Weddings & Events — home" className={`relative z-[60] transition-colors duration-500 ${open ? "text-ivory" : ""}`}>
            <Logo size="sm" />
          </Link>

          <div className="flex flex-1 items-center justify-end gap-8">
            <nav aria-label="Secondary" className="hidden items-center gap-8 lg:flex">
              {nav.slice(3).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`eyebrow link-underline ${isActive(item.href) ? "bg-[length:100%_1px]" : ""}`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/enquire"
              className="eyebrow hidden border border-espresso/70 px-5 py-2.5 transition-colors duration-500 hover:bg-espresso hover:text-ivory sm:inline-block"
            >
              Enquire
            </Link>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`relative z-[60] -mr-2 flex h-11 w-11 items-center justify-center lg:hidden ${open ? "text-ivory" : ""}`}
            >
              <span className="relative block h-3 w-7">
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[45] overflow-y-auto bg-espresso text-ivory grain"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex min-h-full flex-col px-[var(--gutter)] pb-10 pt-28">
              <div className="pointer-events-none absolute right-[var(--gutter)] top-28 hidden w-40 sm:block">
                <div className="arch relative aspect-[3/4] overflow-hidden opacity-80">
                  <Image src={img.ceremonyRoom.src} alt="" fill sizes="160px" className="object-cover" />
                </div>
              </div>
              <ul className="flex flex-col gap-1">
                {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.8 }}
                  >
                    <Link href={item.href} className="group flex items-baseline gap-4 py-1.5">
                      <span className="eyebrow w-6 text-ivory/45">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-[clamp(2.4rem,10vw,4rem)] leading-[1.05] transition-[font-style] group-hover:italic">
                        {item.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="mt-auto pt-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                <Link
                  href="/enquire"
                  className="eyebrow flex w-full items-center justify-between border border-ivory/40 px-6 py-5 transition-colors hover:bg-ivory hover:text-espresso"
                >
                  <span>Begin your story</span>
                  <span aria-hidden>→</span>
                </Link>
                <div className="mt-8 grid gap-2 text-sm text-ivory/70">
                  <a href={`mailto:${site.email}`} className="link-underline w-fit">
                    {site.email}
                  </a>
                  <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className="link-underline w-fit">
                    Instagram {site.social.instagram.handle}
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
