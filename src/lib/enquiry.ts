export const serviceOptions = [
  "Décor & styling",
  "Bronze, Silver or Gold collection",
  "Bespoke package",
  "Full wedding planning",
  "Partial wedding planning",
  "On-the-day coordination",
  "Engagement party",
  "Hen party",
  "Another celebration or event",
] as const;

export const guestOptions = ["Under 50", "50–80", "80–120", "120–180", "180+", "Not sure yet"] as const;

export const budgetOptions = [
  "Under £750",
  "£750 – £1,000",
  "£1,000 – £1,750",
  "£1,750 – £3,000",
  "£3,000 – £5,000",
  "£5,000+",
  "Not sure yet",
] as const;

export const discoveryOptions = [
  "Instagram",
  "TikTok",
  "Facebook",
  "Recommended by our venue",
  "Recommended by a friend or family",
  "Saw LAB at a wedding or event",
  "Google",
  "Other",
] as const;

export type Enquiry = {
  name: string;
  partner?: string;
  email: string;
  phone: string;
  date: string;
  venue?: string;
  guests?: string;
  services: string[];
  budget?: string;
  vision: string;
  discovery?: string;
  interest?: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(e: Partial<Enquiry>): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!e.name || e.name.trim().length < 2) errors.name = "Please tell us your name.";
  if (!e.email || !emailRe.test(e.email.trim())) errors.email = "Please enter a valid email address.";
  const digits = (e.phone ?? "").replace(/[^\d]/g, "");
  if (digits.length < 10 || digits.length > 15) errors.phone = "Please enter a phone number we can reach you on.";
  if (!e.date || e.date.trim().length < 3) errors.date = "An exact date, a month or a season is perfect.";
  if (!e.services || e.services.length === 0) errors.services = "Choose at least one — you can change your mind later.";
  if (!e.vision || e.vision.trim().length < 20)
    errors.vision = "A sentence or two is plenty — colours, a mood, anything you love so far.";
  return errors;
}

export function enquiryToText(e: Enquiry) {
  return [
    `Name: ${e.name}${e.partner ? ` & ${e.partner}` : ""}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone}`,
    `Date: ${e.date}`,
    `Venue / location: ${e.venue || "—"}`,
    `Guests: ${e.guests || "—"}`,
    `Interested in: ${e.services.join(", ")}`,
    e.interest ? `Enquiring from: ${e.interest}` : null,
    `Budget: ${e.budget || "—"}`,
    `Found LAB via: ${e.discovery || "—"}`,
    "",
    "Our vision:",
    e.vision,
  ]
    .filter((l) => l !== null)
    .join("\n");
}
