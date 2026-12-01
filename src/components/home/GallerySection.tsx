"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { schoolInfo } from "@/data/school";
import { SectionHeading } from "@/components/common/SectionHeading";
import { cn } from "@/lib/utils";

interface GallerySectionProps {
  showFilter?: boolean;
  showViewAll?: boolean;
}

export function GallerySection({
  showFilter = false,
  showViewAll = true,
}: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeImage, setActiveImage] = useState<
    (typeof schoolInfo.gallery)[number] | null
  >(null);

  const categories = [
    "All",
    ...Array.from(new Set(schoolInfo.gallery.map((g) => g.category))),
  ];

  const items =
    selectedCategory === "All"
      ? schoolInfo.gallery
      : schoolInfo.gallery.filter((g) => g.category === selectedCategory);

  return (
    <section className="py-20 sm:py-28 bg-[var(--color-surface)]">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            title="Life at Shamrock School Bettiah"
            subtitle="Explore glimpses of our classrooms, creative art sessions, cultural celebrations, and discovery spaces."
            align="left"
          />
          {showViewAll && (
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-navy)] hover:bg-[var(--color-paper-2)] transition-colors shrink-0"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {showFilter && (
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  selectedCategory === cat
                    ? "bg-[var(--color-navy)] text-[var(--color-ink-inverse)]"
                    : "bg-[var(--color-paper-2)] text-[var(--color-ink-muted)] hover:bg-[var(--color-blue-soft)] hover:text-[var(--color-navy)]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveImage(item)}
              className="group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] text-left shadow-[var(--shadow-subtle)] transition-shadow duration-200 hover:shadow-[var(--shadow-card)]"
            >
              <div className="relative aspect-[4/3] w-full bg-[var(--color-paper-2)]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface)]/95 text-[var(--color-navy)] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="p-4 border-t border-[var(--color-border)] w-full">
                <p className="text-xs font-medium text-[var(--color-blue)]">
                  {item.category}
                </p>
                <p className="mt-1 font-heading text-base font-semibold text-[var(--color-ink)]">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-navy-deep)]/85 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.title}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-navy-deep)] shadow-2xl border border-white/15"
            >
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-ink)] hover:bg-[var(--color-paper-2)] transition-colors shadow-md"
                aria-label="Close image preview"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[var(--color-navy-deep)]">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[var(--color-navy)] px-6 py-4 text-[var(--color-ink-inverse)]">
                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    {activeImage.title}
                  </h3>
                  <p className="text-xs text-blue-200">{activeImage.alt}</p>
                </div>
                <span className="self-start sm:self-auto rounded-full bg-[var(--color-gold)] px-3 py-1 text-xs font-semibold text-[var(--color-ink)]">
                  {activeImage.category}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
