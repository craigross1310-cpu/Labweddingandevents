"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import {
  budgetOptions,
  discoveryOptions,
  enquiryToText,
  guestOptions,
  serviceOptions,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { site } from "@/content/site";
import { useLenis } from "./Providers";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

function preselect(interest: string | null): string[] {
  if (!interest) return [];
  const i = interest.toLowerCase();
  if (i.includes("collection")) return ["Bronze, Silver or Gold collection"];
  if (i.includes("planning")) return [];
  if (i.includes("engagement")) return ["Engagement party"];
  if (i.includes("hen")) return ["Hen party"];
  return ["Décor & styling"];
}

function Field({
  id,
  label,
  optional,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow flex justify-between text-taupe">
        <span>{label}</span>
        {optional && <span className="normal-case tracking-normal text-taupe/70">optional</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-sm text-[#9b3b2e]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Chapter({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid gap-9 border-t hairline pt-10 first:border-t-0 first:pt-0">
      <legend className="float-left mb-2 flex w-full items-baseline gap-4">
        <span className="font-display text-3xl italic text-champagne">{n}</span>
        <span className="display-sm">{title}</span>
      </legend>
      {children}
    </fieldset>
  );
}

export function EnquiryForm() {
  const params = useSearchParams();
  const interest = params.get("service");
  const initialServices = useMemo(() => preselect(interest), [interest]);
  const lenis = useLenis();
  const top = useRef<HTMLDivElement>(null);

  const [data, setData] = useState<Enquiry>({
    name: "",
    partner: "",
    email: "",
    phone: "",
    date: "",
    venue: "",
    guests: "",
    services: initialServices,
    budget: "",
    vision: "",
    discovery: "",
    interest: interest ?? undefined,
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof Enquiry>(k: K, v: Enquiry[K]) => {
    const next = { ...data, [k]: v };
    setData(next);
    if (touched) setErrors(validateEnquiry(next));
  };

  const toggleService = (s: string) =>
    set("services", data.services.includes(s) ? data.services.filter((x) => x !== s) : [...data.services, s]);

  const mailto = useMemo(() => {
    const subject = `Wedding enquiry — ${data.name || "New enquiry"}${data.date ? ` (${data.date})` : ""}`;
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryToText(data))}`;
  }, [data]);

  const scrollTop = () => {
    const el = top.current;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -120 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched(true);
    const errs = validateEnquiry(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      const el = document.getElementById(first === "services" ? "services-group" : first);
      el?.focus({ preventScroll: true });
      if (el) {
        if (lenis) lenis.scrollTo(el, { offset: -160 });
        else el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    setStatus("sending");
    const honeypot = (e.currentTarget.elements.namedItem("company") as HTMLInputElement | null)?.value;
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, company: honeypot }),
      });
      const json = (await res.json().catch(() => null)) as { delivered?: boolean; error?: string } | null;
      if (res.ok && json?.delivered === true) setStatus("sent");
      else if (json?.error === "not_configured") setStatus("fallback");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
    requestAnimationFrame(scrollTop);
  }

  const err = (k: keyof Enquiry) => (touched ? errors[k] : undefined);
  const aria = (k: keyof Enquiry) =>
    err(k) ? { "aria-invalid": true as const, "aria-describedby": `${k}-error` } : {};

  return (
    <div ref={top} className="scroll-mt-32">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="py-10 text-center md:py-16"
            role="status"
          >
            <p className="font-script text-6xl text-champagne md:text-7xl">Thank you</p>
            <h2 className="display-md mt-4">
              {data.name.split(" ")[0]}, <em>your story begins here.</em>
            </h2>
            <p className="lede mx-auto mt-8 max-w-md text-mocha">
              Your enquiry is with Leah &amp; Bronte. We&rsquo;ll be in touch by email at{" "}
              <span className="text-espresso">{data.email}</span> soon.
            </p>
            <div className="mx-auto mt-12 grid max-w-md gap-4 border-t hairline pt-10 text-left">
              <p className="eyebrow text-taupe">While you wait</p>
              <Link href="/weddings" className="flex justify-between font-display text-xl">
                <span className="link-underline">Browse our stories</span> <span aria-hidden>→</span>
              </Link>
              <Link href="/journal" className="flex justify-between font-display text-xl">
                <span className="link-underline">Read the journal</span> <span aria-hidden>→</span>
              </Link>
              <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className="flex justify-between font-display text-xl">
                <span className="link-underline">Follow {site.social.instagram.handle}</span> <span aria-hidden>↗</span>
              </a>
            </div>
          </motion.div>
        ) : status === "fallback" || status === "error" ? (
          <motion.div
            key="fallback"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="py-10 md:py-14"
            role="alert"
          >
            <p className="eyebrow text-taupe">Not sent yet</p>
            <h2 className="display-md mt-5">
              Almost there, <em>{data.name.split(" ")[0]}.</em>
            </h2>
            <p className="lede mt-6 max-w-lg text-mocha">
              We couldn&rsquo;t send your enquiry online just now — so nothing has reached us yet. Your details are
              ready to go: send them by email in one tap and we&rsquo;ll reply from{" "}
              <span className="text-espresso">{site.email}</span>.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={mailto}
                className="eyebrow inline-flex items-center justify-center gap-4 bg-espresso px-7 py-4 text-ivory transition-colors hover:bg-ink"
              >
                Send by email <span aria-hidden>→</span>
              </a>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(enquiryToText(data));
                    setCopied(true);
                  } catch {
                    setCopied(false);
                  }
                }}
                className="eyebrow inline-flex items-center justify-center gap-3 border border-espresso/50 px-7 py-4 transition-colors hover:bg-espresso hover:text-ivory"
              >
                {copied ? "Copied ✓" : "Copy my details"}
              </button>
            </div>
            <pre className="mt-10 max-h-72 overflow-auto whitespace-pre-wrap border hairline bg-ivory/60 p-6 font-sans text-sm leading-relaxed text-mocha">
              {enquiryToText(data)}
            </pre>
            <button type="button" onClick={() => setStatus("idle")} className="eyebrow link-underline mt-8 text-taupe">
              ← Edit my answers
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-14"
            aria-describedby="form-note"
          >
            {interest && (
              <p className="border hairline bg-ivory/60 px-5 py-4 text-sm text-mocha">
                You&rsquo;re enquiring about <em className="font-display text-base text-espresso">{interest}</em>.
              </p>
            )}

            <Chapter n="I." title="About you">
              <div className="grid gap-9 md:grid-cols-2 md:gap-x-8">
                <Field id="name" label="Your name" error={err("name")}>
                  <input
                    id="name"
                    className="field"
                    autoComplete="name"
                    value={data.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="First and last name"
                    required
                    {...aria("name")}
                  />
                </Field>
                <Field id="partner" label="Your partner's name" optional>
                  <input
                    id="partner"
                    className="field"
                    value={data.partner}
                    onChange={(e) => set("partner", e.target.value)}
                    placeholder="If you'd like to tell us"
                  />
                </Field>
                <Field id="email" label="Email" error={err("email")}>
                  <input
                    id="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    className="field"
                    value={data.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="you@example.com"
                    required
                    {...aria("email")}
                  />
                </Field>
                <Field id="phone" label="Phone" error={err("phone")}>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className="field"
                    value={data.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="07…"
                    required
                    {...aria("phone")}
                  />
                </Field>
              </div>
            </Chapter>

            <Chapter n="II." title="The day">
              <div className="grid gap-9 md:grid-cols-2 md:gap-x-8">
                <Field id="date" label="Wedding date — or roughly when" error={err("date")}>
                  <input
                    id="date"
                    className="field"
                    value={data.date}
                    onChange={(e) => set("date", e.target.value)}
                    placeholder="e.g. 14 June 2027, or spring 2027"
                    required
                    {...aria("date")}
                  />
                </Field>
                <Field id="venue" label="Venue or location" optional>
                  <input
                    id="venue"
                    className="field"
                    value={data.venue}
                    onChange={(e) => set("venue", e.target.value)}
                    placeholder="Still deciding is fine"
                  />
                </Field>
                <Field id="guests" label="Estimated guests" optional>
                  <select id="guests" className="field" value={data.guests} onChange={(e) => set("guests", e.target.value)}>
                    <option value="">Select…</option>
                    {guestOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </Field>
                <Field id="budget" label="Budget for LAB services" optional>
                  <select id="budget" className="field" value={data.budget} onChange={(e) => set("budget", e.target.value)}>
                    <option value="">Prefer not to say</option>
                    {budgetOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </Chapter>

            <Chapter n="III." title="Your vision">
              <div>
                <p id="services-label" className="eyebrow text-taupe">
                  What would you like help with?
                </p>
                <div
                  id="services-group"
                  tabIndex={-1}
                  role="group"
                  aria-labelledby="services-label"
                  aria-describedby={err("services") ? "services-error" : undefined}
                  className="mt-5 flex flex-wrap gap-2.5 outline-none"
                >
                  {serviceOptions.map((s) => {
                    const on = data.services.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggleService(s)}
                        className={`border px-4 py-2.5 text-sm transition-colors duration-300 ${
                          on ? "border-espresso bg-espresso text-ivory" : "border-espresso/25 hover:border-espresso"
                        }`}
                      >
                        {on && <span aria-hidden>✓ </span>}
                        {s}
                      </button>
                    );
                  })}
                </div>
                {err("services") && (
                  <p id="services-error" className="mt-3 text-sm text-[#9b3b2e]">
                    {err("services")}
                  </p>
                )}
              </div>

              <Field id="vision" label="Tell us about your vision" error={err("vision")}>
                <textarea
                  id="vision"
                  className="field"
                  rows={5}
                  value={data.vision}
                  onChange={(e) => set("vision", e.target.value)}
                  placeholder="Colours, flowers, the feeling you want — or the one detail you can't stop thinking about."
                  required
                  {...aria("vision")}
                />
              </Field>

              <Field id="discovery" label="How did you discover LAB?" optional>
                <select
                  id="discovery"
                  className="field"
                  value={data.discovery}
                  onChange={(e) => set("discovery", e.target.value)}
                >
                  <option value="">Select…</option>
                  {discoveryOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
            </Chapter>

            {/* honeypot */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex flex-col gap-6 border-t hairline pt-10 md:flex-row md:items-center md:justify-between">
              <p id="form-note" className="max-w-xs text-sm leading-relaxed text-taupe">
                We&rsquo;ll only use your details to reply to your enquiry.
              </p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="eyebrow group inline-flex items-center justify-center gap-4 bg-espresso px-9 py-5 text-ivory transition-colors hover:bg-ink disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send my enquiry"}
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
            {touched && Object.keys(errors).length > 0 && (
              <p role="alert" className="-mt-8 text-sm text-[#9b3b2e]">
                A few details need a second look — they&rsquo;re highlighted above.
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
