# Shamrock School Bettiah — Official Website

A modern, responsive, multi-page school website built with **Next.js App Router**, **TypeScript**, and **Tailwind CSS** for **Shamrock School Bettiah** (Hanumant Nagar, Ward No. 4, Bettiah, West Champaran, Bihar).

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with centralized CSS design tokens (`src/app/globals.css`)
- **Typography:** Fraunces (display headings) & Plus Jakarta Sans (body & UI)
- **Animations:** Framer Motion (respects `prefers-reduced-motion`)
- **Icons:** Lucide React
- **Carousels:** Swiper.js
- **Forms:** React Hook Form (with client-side validation, WhatsApp & Email workflows, and optional form endpoint)

## Pages & Features

- **Home (`/`):** Announcement bar, sticky header with dropdown menus, Stage Hero, Welcome & School Introduction, Principal's & Director's Desk messages with portraits, Why Choose Us, Academic Programs (Playgroup to Class X), Facilities carousel, Activities & Events, Photo Gallery with Lightbox, Admission & Enquiry popup modal, Admission CTA, Contact preview, and Footer.
- **About Us (`/about`):** School overview, educational philosophy, campus environment, and Leadership Desks (`#principal-desk`, `#director-desk`).
- **Mission & Vision (`/mission-vision`):** Mission and Vision statements, core values, and institutional objectives.
- **Courses (`/courses`):** Playgroup, Nursery, LKG, UKG, Primary (I–V), Middle (VI–VIII), and High School (IX–X) programs, plus teaching methodology and co-curricular activities.
- **Facilities (`/facilities`):** Smart & Audio-Visual Classrooms, Indoor & Outdoor Play Zone, Computer & Science Discovery Rooms, 100-Seater Mini-Auditorium, and Safe School Transport.
- **Gallery (`/gallery`):** Category-filtered campus photo gallery with Lightbox preview.
- **Events & Celebrations (`/events`):** Cultural & festival celebrations, student recognition, and official YouTube channel video link.
- **Admission (`/admission`):** 4-step admission process, required documents checklist, WhatsApp admission desk link, and enquiry form.
- **Uniform & Fee (`/uniform-fee`):** School uniform guidelines and fee enquiry workflow.
- **Notices & Portal (`/notices`):** School notice board and Parent Mobile App / homework access details.
- **Contact Us (`/contact`):** Verified campus address, phone numbers, email, validated enquiry form, WhatsApp enquiry button, and embedded Google Map.
- **Mobile Navigation:** Fixed mobile bottom navigation bar with icons and Hamburger drawer trigger (`MobileBottomNav`), paired with a full slide-over mobile menu (`MobileMenu`).
- **SEO:** Per-page metadata, canonical URLs, `School` JSON-LD structured data, `/sitemap.xml`, and `/robots.txt`.

## Project Structure

```text
src/
  app/
    page.tsx              # Home page
    about/page.tsx        # About Us
    mission-vision/       # Mission & Vision
    courses/page.tsx      # Academic Programs (Playgroup to Class X)
    facilities/page.tsx   # School Facilities
    gallery/page.tsx      # Photo Gallery
    events/page.tsx       # Events, Celebrations & Video Gallery
    admission/page.tsx    # Admission Process & Enquiry
    uniform-fee/page.tsx  # Uniform & Fee Information
    notices/page.tsx      # Notices & Parent Portal
    contact/page.tsx      # Contact Us & Map
    layout.tsx            # Root layout, fonts & JSON-LD schema
    globals.css           # Design tokens, base styles & Tailwind v4 theme
    sitemap.ts            # Dynamic sitemap.xml
    robots.ts             # robots.txt
  components/
    common/               # SchoolLogo, SectionHeading, PageHeader, FloatingActions
    contact/              # ContactForm
    courses/              # CourseCard
    home/                 # HeroSection, AdmissionPopup, LeadershipSection, GallerySection, etc.
    layout/               # AnnouncementBar, Header, MobileBottomNav, MobileMenu, Footer
  data/
    school.ts             # School info, leadership, facilities, gallery & admissions data
    courses.ts            # Academic programs & teaching approach data
    navigation.ts         # Header dropdowns & footer navigation links
  lib/
    utils.ts              # Classname & WhatsApp URL helpers
public/
  images/                 # Campus, classroom, facility, leadership & gallery images
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Local Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Preview

```bash
npm run build
npm run start
```

### 4. Lint Check

```bash
npm run lint
```

## Optional Form Backend Configuration

By default, [ContactForm.tsx](src/components/contact/ContactForm.tsx) and [AdmissionPopup.tsx](src/components/home/AdmissionPopup.tsx) validate user input on the client and let parents send enquiries directly via **WhatsApp** or **Email**.

To also submit enquiries automatically to a form backend (such as Formspree or Web3Forms), add a `.env.local` file in the project root:

```env
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

## Deployment

- **Vercel (Recommended):** Import the GitHub repository into Vercel. It automatically detects Next.js (`npm run build`) with zero extra configuration.
- **Hostinger (Node.js Web App):** Set Node.js 20+, build command `npm run build`, and start command `npm run start`.
