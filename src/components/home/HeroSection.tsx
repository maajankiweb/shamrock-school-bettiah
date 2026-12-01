"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-[var(--color-paper)] border-b border-[var(--color-border)]">
      <div className="site-container py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-14 items-center">
          {/* Text Column */}
          <div className="min-w-0">
            <motion.h1
              initial={prefersReduced ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-heading text-[length:var(--text-display)] font-semibold tracking-tight leading-[1.06] text-[var(--color-navy)]"
            >
              Joyful Foundations at Shamrock School Bettiah
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="mt-5 text-[length:var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed prose-measure"
            >
              Early childhood and primary education in Hanumant Nagar, Bettiah,
              built around curiosity, conceptual clarity, and caring guidance.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-navy)] px-7 py-3.5 text-sm sm:text-base font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-blue)] transition-colors"
              >
                <span>Explore Our School</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/admission"
                className="inline-flex items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-7 py-3.5 text-sm sm:text-base font-semibold text-[var(--color-navy)] hover:bg-[var(--color-paper-2)] transition-colors"
              >
                Admission Enquiry
              </Link>
            </motion.div>
          </div>

          {/* Visual Column */}
          <div className="min-w-0">
            <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-paper-2)] shadow-[var(--shadow-card)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/campus/hero-campus.jpg"
                  alt="Students learning in a bright discovery classroom at Shamrock School Bettiah"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 text-xs sm:text-sm text-[var(--color-ink-muted)]">
                Shamrock School Bettiah, Hanumant Nagar, Ward No. 4, West
                Champaran, Bihar
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
