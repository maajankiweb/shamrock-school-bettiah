import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { GallerySection } from "@/components/home/GallerySection";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "View photos of Shamrock School Bettiah: smart classrooms, creative arts, cultural events, play zones, and campus spaces.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Gallery"
        title="Campus Photo Gallery"
        subtitle="Glimpses of joyful classrooms, creative activities, celebrations, and child-friendly facilities at Shamrock School Bettiah."
      />
      <GallerySection showFilter={true} showViewAll={false} />
      <AdmissionCTA />
    </>
  );
}
