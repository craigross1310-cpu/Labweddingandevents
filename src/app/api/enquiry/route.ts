import { NextResponse } from "next/server";
import { enquiryToText, validateEnquiry, type Enquiry } from "@/lib/enquiry";

/**
 * Receives enquiries from /enquire.
 *
 * Delivery is via Resend (https://resend.com) when these environment variables are set:
 *   RESEND_API_KEY      – API key
 *   ENQUIRY_TO_EMAIL    – inbox that receives enquiries
 *   ENQUIRY_FROM_EMAIL  – verified sender, e.g. "LAB Enquiries <enquiries@labweddings.co.uk>"
 *
 * Without them the route answers { delivered: false } and the form offers a pre-filled email instead,
 * so no couple is ever told their enquiry was sent when it wasn't.
 */
export async function POST(request: Request) {
  let body: Partial<Enquiry> & { company?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // honeypot — real visitors never fill this in
  if (body.company) return NextResponse.json({ ok: true, delivered: true });

  const clean: Enquiry = {
    name: String(body.name ?? "").slice(0, 120),
    partner: body.partner ? String(body.partner).slice(0, 120) : undefined,
    email: String(body.email ?? "").slice(0, 200),
    phone: String(body.phone ?? "").slice(0, 40),
    date: String(body.date ?? "").slice(0, 120),
    venue: body.venue ? String(body.venue).slice(0, 200) : undefined,
    guests: body.guests ? String(body.guests).slice(0, 40) : undefined,
    services: Array.isArray(body.services) ? body.services.map((s) => String(s).slice(0, 80)).slice(0, 12) : [],
    budget: body.budget ? String(body.budget).slice(0, 40) : undefined,
    vision: String(body.vision ?? "").slice(0, 5000),
    discovery: body.discovery ? String(body.discovery).slice(0, 80) : undefined,
    interest: body.interest ? String(body.interest).slice(0, 120) : undefined,
  };

  const errors = validateEnquiry(clean);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "validation", errors }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!key || !to || !from) {
    // Not an error on the visitor's side: answer normally and let the form offer email instead
    return NextResponse.json({ ok: false, delivered: false, error: "not_configured" });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: clean.email,
      subject: `New enquiry — ${clean.name}${clean.partner ? ` & ${clean.partner}` : ""} (${clean.date})`,
      text: enquiryToText(clean),
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}
