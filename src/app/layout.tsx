import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { schoolInfo } from "@/data/school";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/common/FloatingActions";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(schoolInfo.websiteUrl),
  title: {
    default: `${schoolInfo.name} | Early Childhood & Primary Education`,
    template: `%s | ${schoolInfo.name}`,
  },
  description:
    "Shamrock School Bettiah in Hanumant Nagar, West Champaran, Bihar offers nurturing early childhood and primary education with smart classrooms, activity-based learning, and safe play zones.",
  keywords: [
    "Shamrock School Bettiah",
    "Best preschool in Bettiah",
    "Primary school Bettiah",
    "Playgroup Nursery LKG UKG Bettiah",
    "Hanumant Nagar school Bettiah",
    "West Champaran school",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: schoolInfo.websiteUrl,
    siteName: schoolInfo.name,
    title: `${schoolInfo.name} | Our Caring & Happy Little World`,
    description:
      "Dedicated to Academic Research & Development, fostering holistic early childhood and primary education in Bettiah, Bihar.",
    images: [
      {
        url: "/images/campus/hero-campus.jpg",
        width: 1200,
        height: 630,
        alt: "Shamrock School Bettiah Campus",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "qfxVNdFRGehHTHH1gLR-QCmqW4Ak8gQAA1BjDRSOVG0",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const schoolSchema = {
    "@context": "https://schema.org",
    "@type": "School",
    name: schoolInfo.name,
    description:
      "Educational institution in Bettiah, Bihar focused on early childhood and primary education with activity-based learning and modern facilities.",
    url: schoolInfo.websiteUrl,
    email: schoolInfo.contact.email,
    telephone: schoolInfo.contact.phones[0],
    foundingDate: "2016",
    openingHours: "Mo-Sa 08:00-14:00",
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.809758,
      longitude: 84.502068,
    },
    sameAs: [
      schoolInfo.social.facebook,
      schoolInfo.social.instagram,
      schoolInfo.social.youtube,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${schoolInfo.address.line1}, ${schoolInfo.address.line2}`,
      addressLocality: schoolInfo.address.city,
      addressRegion: schoolInfo.address.state,
      postalCode: schoolInfo.address.postalCode,
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-paper text-ink selection:bg-brand-yellow-soft selection:text-ink"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolSchema) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
