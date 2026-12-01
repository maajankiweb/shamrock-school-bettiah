import type { Metadata } from "next";
import Image from "next/image";
import { schoolInfo } from "@/data/school";
import { PageHeader } from "@/components/common/PageHeader";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";

export const metadata: Metadata = {
  title: "School Facilities",
  description:
    "Explore modern facilities at Shamrock School Bettiah including smart audio-visual classrooms, indoor & outdoor play zones, discovery labs, and mini-auditorium.",
  alternates: { canonical: "/facilities" },
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        breadcrumb="Facilities"
        title="Campus Facilities & Learning Spaces"
        subtitle="Safe, vibrant, and technology-enabled spaces crafted for early childhood and primary learners."
      />

      <section className="py-20 sm:py-24 bg-[var(--color-surface)]">
        <div className="site-container space-y-12">
          {schoolInfo.facilities.map((facility, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={facility.id}
                className="grid grid-cols-1 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] gap-8 lg:gap-12 items-center rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-paper-2)] p-6 sm:p-8"
              >
                <div className={isEven ? "min-w-0" : "min-w-0 lg:order-2"}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)]">
                    <Image
                      src={facility.image}
                      alt={facility.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div
                  className={
                    isEven ? "min-w-0 space-y-3" : "min-w-0 lg:order-1 space-y-3"
                  }
                >
                  <p className="text-xs font-semibold text-[var(--color-blue)]">
                    Campus Facility {String(idx + 1).padStart(2, "0")}
                  </p>
                  <h2 className="font-heading text-[length:var(--text-section)] font-semibold text-[var(--color-navy)]">
                    {facility.title}
                  </h2>
                  <p className="text-base text-[var(--color-ink)] font-medium leading-relaxed">
                    {facility.shortDescription}
                  </p>
                  <p className="text-sm sm:text-base text-[var(--color-ink-muted)] leading-relaxed prose-measure">
                    {facility.details}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
