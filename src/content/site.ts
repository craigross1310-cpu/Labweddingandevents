export const site = {
  name: "LAB Weddings & Events",
  shortName: "LAB",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://labweddings.co.uk",
  description:
    "Glasgow wedding and event décor, styling and planning. Founded by Leah and Bronte in 2020 — welcome signs, backdrops, seating plans, centrepieces and every finishing touch, styled as if it were our very own.",
  founded: 2020,
  location: "Glasgow, Scotland",
  email: "labeventsglasgow@outlook.com",
  brochure: "https://online.fliphtml5.com/labweddingsbrochure/Lab-weddings-brochure-2026/",
  social: {
    instagram: { handle: "@labweddingsandevents", url: "https://www.instagram.com/labweddingsandevents/" },
    facebook: { handle: "labweddings", url: "https://www.facebook.com/labweddings" },
    tiktok: { handle: "@labweddings", url: "https://www.tiktok.com/@labweddings" },
  },
  sister: {
    name: "Nola & Co",
    url: "https://nola-andco.com/",
    email: "nolaandco@outlook.com",
  },
} as const;

/** Search indexing is off unless explicitly enabled (e.g. once live on labweddings.co.uk) */
export const indexable = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const nav = [
  { href: "/weddings", label: "Weddings" },
  { href: "/services", label: "Services" },
  { href: "/experience", label: "The Experience" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
] as const;
