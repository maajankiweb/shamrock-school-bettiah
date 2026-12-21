"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bus,
  GraduationCap,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  Phone,
  Sparkles,
} from "lucide-react";
import { schoolInfo } from "@/data/school";
import { formatWhatsAppUrl } from "@/lib/utils";

const trustItems = [
  { icon: GraduationCap, label: "Playgroup to Class X" },
  { icon: MonitorSmartphone, label: "Smart & audio-visual classes" },
  { icon: Sparkles, label: "Activity-based learning" },
  { icon: Bus, label: "Safe school transport" },
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const whatsappUrl = formatWhatsAppUrl(
    schoolInfo.contact.whatsappNumber,
    "Hello Shamrock School Bettiah, I would like to enquire about admission for my child."
  );

  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[linear-gradient(135deg,var(--color-paper)_0%,var(--color-paper-warm)_55%,var(--color-green-soft)_100%)]">
      {/* Playful soft shapes — a nod to the preschool half of the school */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[var(--color-gold-soft)] opacity-70 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -right-20 h-80 w-80 rounded-full bg-[var(--color-green-soft)] opacity-80 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/3 h-40 w-40 rounded-full bg-[var(--color-coral-soft)] opacity-60 blur-2xl"
      />

      <div className="site-container relative py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          {/* Text column */}
          <div className="min-w-0">
            <motion.p
              initial={prefersReduced ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-surface)] px-4 py-1.5 text-xs font-bold tracking-wide text-[var(--color-navy)] uppercase shadow-[var(--shadow-subtle)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--color-gold)]" />
              Admissions Open · Playgroup to Class X
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="mt-5 font-heading text-[length:var(--text-display)] leading-[1.05] font-semibold tracking-tight text-[var(--color-navy)]"
            >
              Joyful Foundations at{" "}
              <span className="relative inline-block whitespace-nowrap">
                Shamrock School
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-2.5 w-full text-[var(--color-gold)]"
                >
                  <path
                    d="M3 9 C 60 3, 160 3, 217 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              Bettiah
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="prose-measure mt-5 text-[length:var(--text-lead)] leading-relaxed text-[var(--color-ink-muted)]"
            >
              From a child&apos;s first playgroup steps to Class X — caring
              teachers, smart classrooms and joyful, activity-based learning
              in Hanumant Nagar, Bettiah.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Link
                href="/admission"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-gold)] px-7 py-3.5 text-sm font-bold text-[var(--color-navy-deep)] shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:bg-[var(--color-gold-hover)] sm:text-base"
              >
                <span>Admission Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-success)] px-7 py-3.5 text-sm font-bold text-white shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:opacity-95 sm:text-base"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Karein</span>
              </a>
              <a
                href={`tel:${schoolInfo.contact.primaryPhone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--color-navy)] transition hover:-translate-y-0.5 hover:bg-[var(--color-paper-2)] sm:text-base"
              >
                <Phone className="h-4 w-4" />
                <span>Call School</span>
              </a>
            </motion.div>

            <motion.ul
              initial={prefersReduced ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-9 grid grid-cols-2 gap-x-6 gap-y-3"
            >
              {trustItems.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 text-sm font-medium text-[var(--color-ink)]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface)] shadow-[var(--shadow-subtle)]">
                    <item.icon className="h-4 w-4 text-[var(--color-green)]" />
                  </span>
                  {item.label}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Visual column */}
          <motion.div
            initial={prefersReduced ? false : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative min-w-0 pb-6 lg:pb-0"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-3 rotate-2 rounded-[calc(var(--radius-lg)+0.5rem)] bg-[var(--color-gold-soft)]"
            />
            <figure className="relative overflow-hidden rounded-[var(--radius-lg)] border-4 border-white bg-[var(--color-paper-2)] shadow-[var(--shadow-elevated)]">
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
            </figure>

            <div className="absolute -bottom-1 left-5 flex items-center gap-3 rounded-2xl bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-elevated)] sm:left-8 lg:-bottom-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-green-soft)]">
                <MapPin className="h-5 w-5 text-[var(--color-green)]" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold text-[var(--color-navy)]">
                  Hanumant Nagar Campus
                </p>
                <p className="text-xs text-[var(--color-ink-muted)]">
                  Near Uttarwari Pokhra, Bettiah
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
