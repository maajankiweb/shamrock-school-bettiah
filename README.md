# Shamrock School Bettiah — Official Website

The official website for **Shamrock School Bettiah** — *"Our Caring & Happy Little World"* — a school in Hanumant Nagar, Bettiah, West Champaran, Bihar, offering Playgroup through Class X. A modern, responsive, multi-page site that helps parents explore programs and facilities, view campus life, and enquire about admission by WhatsApp, email or form.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Last commit](https://img.shields.io/github/last-commit/maajankiweb/shamrock-school-bettiah)](https://github.com/maajankiweb/shamrock-school-bettiah/commits/main)

🌐 **Website:** [www.shamrockschoolbettiah.com](https://www.shamrockschoolbettiah.com) (new site not yet live)

> This is a **client website** built for the school — not a reusable template or open-source product. The code is documented here for maintenance; the school's name, content, photographs and branding belong to the school (see Disclaimer).

---

## About

The site presents the school's early-childhood-first philosophy — activity-based, concept-first learning with personalised care — and gives parents everything they typically ask the office for: programs by stage, facilities, gallery, events, the admission process and documents, uniform and fee enquiry guidance, notices, and contact details with a map.

Content is data-driven: school information, leadership messages, facilities, gallery and admissions live in `src/data/school.ts`, academic programs in `src/data/courses.ts`, and navigation in `src/data/navigation.ts`, so routine updates do not require touching page components.

## Highlights

- **Admission enquiry without a backend** — validated forms hand off to WhatsApp or email, so enquiries reach the school office even with no form service configured.
- **Built for parents on phones** — fixed mobile bottom navigation, slide-over menu, floating contact actions and an admission enquiry popup.
- **Local SEO ready** — per-page metadata and canonical URLs, `School` JSON-LD structured data, generated `/sitemap.xml` and `/robots.txt`.
- **Accessible motion** — Framer Motion animations respect `prefers-reduced-motion`.

## Pages & Features

| Route | What parents find there |
| --- | --- |
| `/` | Announcement bar, hero, welcome introduction, Principal's & Director's desk messages, why-choose-us, academic programs, facilities, activities, gallery preview, admission CTA and popup, contact preview |
| `/about` | School overview, philosophy, campus environment, leadership desks |
| `/mission-vision` | Mission, vision, core values and institutional objectives |
| `/courses` | Playgroup, Nursery, LKG, UKG, Primary (I–V), Middle (VI–VIII) and High School (IX–X), with methodology and co-curricular activities |
| `/facilities` | Smart & audio-visual classrooms, indoor/outdoor play zone, computer & science discovery rooms, 100-seater mini-auditorium, school transport |
| `/gallery` | Category-filtered campus photo gallery with lightbox |
| `/events` | Cultural and festival celebrations, student recognition, link to the school's YouTube channel |
| `/admission` | Four-step admission process, required-documents checklist, WhatsApp admission desk and enquiry form |
| `/uniform-fee` | Uniform guidelines and fee enquiry workflow (fee amounts are shared by the office on enquiry, not published on the page) |
| `/notices` | Notice board and parent mobile app / homework access information |
| `/contact` | Campus address, phone, email, validated enquiry form, WhatsApp button and embedded Google Map |

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 with centralised design tokens (`src/app/tokens.css`, `globals.css`) |
| Typography | Fraunces (display) & Plus Jakarta Sans (body/UI) via `next/font` |
| Animation / media | Framer Motion, Swiper carousels, Lucide icons |
| Forms | React Hook Form with client-side validation |
| Hosting | Vercel (`vercel.json`, with security headers) |

## Project Structure

```text
src/
  app/            # App Router pages: about, mission-vision, courses,
                  # facilities, gallery, events, admission, uniform-fee,
                  # notices, contact; layout.tsx (fonts, metadata, JSON-LD),
                  # sitemap.ts, robots.ts, design-token CSS
  components/
    home/         # Hero, welcome, leadership, programs, facilities,
                  # gallery, admission popup/CTA, contact preview
    layout/       # Announcement bar, header, mobile menu/bottom nav, footer
    common/       # Logo, headings, page header, floating actions
    contact/      # ContactForm
    courses/      # CourseCard
  data/           # school.ts, courses.ts, navigation.ts — site content
  lib/            # Classname and WhatsApp URL helpers
public/images/    # Campus, classroom, facilities, leadership, gallery photos
```

## Getting Started

### Prerequisites
- Node.js 20+ and npm

```bash
git clone https://github.com/maajankiweb/shamrock-school-bettiah.git
cd shamrock-school-bettiah
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Environment Variables

None are required. By default the contact form and admission popup validate in the browser and let parents send the enquiry via WhatsApp or email.

To *also* submit enquiries to a form backend (for example Formspree or Web3Forms), create `.env.local`:

```env
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

Because this is a `NEXT_PUBLIC_` variable, its value is visible in the browser — use a public form endpoint only, never a secret key.

## Deployment

- **Vercel (recommended):** import the repository; Next.js is auto-detected (`npm run build`). `vercel.json` adds `X-Content-Type-Options`, `X-Frame-Options` and `Referrer-Policy` headers. The live site is at [www.shamrockschoolbettiah.com](https://www.shamrockschoolbettiah.com).
- **Node.js hosting (e.g. Hostinger):** Node 20+, build command `npm run build`, start command `npm run start`.

After changing the domain, update `websiteUrl` in `src/data/school.ts` — metadata, canonical URLs, JSON-LD and the sitemap all derive from it.

## Content Notes (for maintainers)

A few items in the current content are intentionally provisional and should be confirmed with the school office before being treated as final:

- The Principal's desk entry uses a generic name/title, and placeholder portrait SVGs sit alongside the real leadership photos in `public/images/teachers/`.
- Founding year/history is marked in `src/data/school.ts` as to-be-added once verified by the school administration.
- Age criteria for each program say "confirm at campus office"; fee amounts are enquiry-only.
- Notices and events are maintained in code (`src/app/notices/page.tsx`, `src/app/events/page.tsx`), not a CMS — update them each session, along with the hardcoded sitemap `lastModified` date in `src/app/sitemap.ts`.
- The contact email domain in `src/data/school.ts` is spelled differently from the website domain — worth confirming with the school which is correct.

## Contributing

This repository is maintained for Shamrock School Bettiah by MaaJanki Web Tech. If you spot incorrect school information, please contact the school office or the maintainer rather than opening a content pull request. Code fixes that preserve the existing design and content are welcome via issue first.

## Disclaimer

All school information (programs, facilities, admission steps, contact details) is published as provided for the website and may change; please confirm current fees, age criteria, timings and seat availability directly with the school office before making decisions. This repository has no open-source license: the Shamrock School name, logo, text and photographs are the property of the school and may not be reused for another institution.

## Author

Designed and built by **MaaJanki Web Tech** — [maajankiwebtech.com](https://maajankiwebtech.com/) · [@maajankiweb](https://github.com/maajankiweb)

*For school enquiries, please use the contact details on [the live website](https://www.shamrockschoolbettiah.com/contact) rather than this repository.*
