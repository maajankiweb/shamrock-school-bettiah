"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { schoolInfo } from "@/data/school";
import { SectionHeading } from "@/components/common/SectionHeading";

export function FacilitiesSection() {
  return (
    <section className="py-20 sm:py-28 bg-[var(--color-surface)]">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            title="Modern, Child-Centric Facilities"
            subtitle="Thoughtfully designed learning spaces, play zones, and audio-visual rooms that support safe, active discovery."
            align="left"
          />
          <Link
            href="/facilities"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-navy)] hover:bg-[var(--color-paper-2)] transition-colors shrink-0"
          >
            <span>View All Facilities</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{
            delay: 4500,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          navigation
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12!"
        >
          {schoolInfo.facilities.map((facility) => (
            <SwiperSlide key={facility.id} className="h-auto!">
              <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-subtle)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-paper-2)]">
                  <Image
                    src={facility.image}
                    alt={facility.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-lg font-semibold text-[var(--color-navy)]">
                    {facility.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[var(--color-ink-muted)] leading-relaxed">
                    {facility.shortDescription}
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
