# LAB Weddings & Events — website

A redesign of [labweddings.co.uk](https://labweddings.co.uk) for LAB Weddings & Events (Glasgow, est. 2020).

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lenis

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home, kept short on purpose: hero, intro collage, three featured stories, four "explore" doorways, the after-dark film, a testimonial and an enquiry CTA. Each main page ends with an "Up next" link so visitors keep moving through the site |
| `/weddings` | Portfolio: eight stories plus a filterable archive with a full-screen viewer |
| `/weddings/[slug]` | Individual story pages |
| `/services` | Décor services, the Bronze/Silver/Gold collections, planning with Nola & Co, celebrations, FAQ |
| `/experience` | The six-step process and the planning timeline |
| `/about` | Leah & Bronte's story |
| `/journal`, `/journal/[slug]` | Advice and styling articles |
| `/enquire` | Enquiry form |

## Content

All copy lives in `src/content/` (`site.ts`, `stories.ts`, `services.ts`, `journal.ts`), so wording, prices and stories can be edited without touching layout code.

Sources: the current labweddings.co.uk site, the LAB 2026 brochure, nola-andco.com (sister planning business — planning packages, Bronte's bio and the testimonial), plus photographs and video supplied directly. Prices are the published 2026 brochure prices.

Photographs are in `src/assets/img/` and listed with alt text in `src/content/images.ts`. Several were extracted from the brochure and are low resolution; swapping in the original camera files (same filenames) will sharpen them automatically.

## Enquiry form → email

The form posts to `src/app/api/enquiry/route.ts`, which sends via [Resend](https://resend.com) once these environment variables are set (e.g. in Vercel → Project → Settings → Environment Variables):

```
RESEND_API_KEY=re_...
ENQUIRY_TO_EMAIL=labeventsglasgow@outlook.com
ENQUIRY_FROM_EMAIL="LAB Enquiries <enquiries@labweddings.co.uk>"   # a sender on a domain verified in Resend
```

Until they are set, the form never claims an enquiry was sent: it shows a "Not sent yet" state with a pre-filled email to labeventsglasgow@outlook.com and a copy-to-clipboard option.

Search indexing is **off** by default (`noindex` + `robots.txt` disallow) so preview deployments are never indexed. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` when the site goes live on its real domain.

Optional: `NEXT_PUBLIC_SITE_URL` sets the canonical URL used in metadata and the sitemap (defaults to https://labweddings.co.uk).
