"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Mail, MessageCircle, Send, X } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { formatWhatsAppUrl } from "@/lib/utils";

interface PopupFormValues {
  parentName: string;
  childName: string;
  phone: string;
  program: string;
}

const STORAGE_KEY = "shamrock_admission_popup_dismissed";

export function AdmissionPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState<PopupFormValues | null>(null);
  const prefersReduced = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PopupFormValues>({
    defaultValues: {
      program: "Nursery",
    },
  });

  const handleClose = useCallback(() => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        return;
      }
    } catch {
      // Ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 1200);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  const onSubmit = async (data: PopupFormValues) => {
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    if (endpoint) {
      try {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
      } catch {
        // Fallback options (WhatsApp & Email) remain available below
      }
    }
    setSubmitted(data);
  };

  const getWhatsAppHref = (data: PopupFormValues) => {
    const msg = [
      "Hello Shamrock School Bettiah,",
      `Admission Enquiry from ${data.parentName}`,
      `Child Name: ${data.childName}`,
      `Class: ${data.program}`,
      `Phone: ${data.phone}`,
    ].join("\n");
    return formatWhatsAppUrl(schoolInfo.contact.whatsappNumber, msg);
  };

  const getMailtoHref = (data: PopupFormValues) => {
    const subject = encodeURIComponent(
      `Admission Enquiry: ${data.childName} (${data.program})`
    );
    const body = encodeURIComponent(
      `Parent Name: ${data.parentName}\nChild Name: ${data.childName}\nClass: ${data.program}\nPhone: ${data.phone}`
    );
    return `mailto:${schoolInfo.contact.email}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "w-full h-11 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-navy)]";

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admission-popup-title"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[var(--color-navy-deep)]/65 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-elevated)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 bg-[var(--color-navy)] px-6 py-5 text-[var(--color-ink-inverse)]">
              <div>
                <p className="text-xs font-semibold text-[var(--color-gold)]">
                  Admissions Open
                </p>
                <h2
                  id="admission-popup-title"
                  className="mt-1 font-heading text-xl sm:text-2xl font-semibold"
                >
                  Admission &amp; Enquiry
                </h2>
                <p className="mt-1 text-xs text-blue-100">
                  Playgroup to Class X at Hanumant Nagar, Bettiah
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg p-1.5 text-blue-100 hover:bg-white/10 hover:text-[var(--color-ink-inverse)] transition-colors"
                aria-label="Close admission enquiry popup"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {submitted ? (
                <div className="space-y-4 rounded-xl bg-[var(--color-success-soft)] p-5 border border-[var(--color-border)]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[var(--color-success)] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-[var(--color-ink)]">
                        Enquiry Ready
                      </h3>
                      <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                        Thank you, {submitted.parentName}. Send your enquiry
                        directly to our admission desk:
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={getWhatsAppHref(submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-success)] px-4 text-sm font-semibold text-[var(--color-ink-inverse)] hover:opacity-95 transition-opacity"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={getMailtoHref(submitted)}
                      className="inline-flex flex-1 h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-navy)] px-4 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-blue)] transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      reset();
                    }}
                    className="text-xs font-semibold text-[var(--color-ink-muted)] underline hover:text-[var(--color-navy)]"
                  >
                    Edit details
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="popup-parent"
                        className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
                      >
                        Parent Name *
                      </label>
                      <input
                        id="popup-parent"
                        type="text"
                        placeholder="Your full name"
                        className={inputClass}
                        {...register("parentName", {
                          required: "Parent name is required",
                        })}
                      />
                      {errors.parentName && (
                        <p className="mt-1 text-xs text-[var(--color-danger)]">
                          {errors.parentName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="popup-child"
                        className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
                      >
                        Child&apos;s Name *
                      </label>
                      <input
                        id="popup-child"
                        type="text"
                        placeholder="Student name"
                        className={inputClass}
                        {...register("childName", {
                          required: "Child's name is required",
                        })}
                      />
                      {errors.childName && (
                        <p className="mt-1 text-xs text-[var(--color-danger)]">
                          {errors.childName.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="popup-phone"
                        className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
                      >
                        Mobile / WhatsApp *
                      </label>
                      <input
                        id="popup-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        className={inputClass}
                        {...register("phone", {
                          required: "Phone number is required",
                          pattern: {
                            value: /^[0-9+\-\s]{10,15}$/,
                            message: "Enter a valid mobile number",
                          },
                        })}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[var(--color-danger)]">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="popup-program"
                        className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
                      >
                        Class Applying For *
                      </label>
                      <select
                        id="popup-program"
                        className={inputClass}
                        {...register("program", { required: true })}
                      >
                        <option value="Playgroup / Foundation">
                          Playgroup / Foundation
                        </option>
                        <option value="Nursery">Nursery</option>
                        <option value="Lower Kindergarten (LKG)">LKG</option>
                        <option value="Upper Kindergarten (UKG)">UKG</option>
                        <option value="Primary Classes (I - V)">
                          Primary (I - V)
                        </option>
                        <option value="Middle School (VI - VIII)">
                          Middle (VI - VIII)
                        </option>
                        <option value="High School (IX - X)">
                          High School (IX - X)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <button
                      type="submit"
                      className="inline-flex w-full sm:w-auto h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-gold)] px-6 text-sm font-semibold text-[var(--color-navy-deep)] hover:bg-[var(--color-gold-hover)] transition-colors"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Enquiry</span>
                    </button>

                    <Link
                      href="/admission"
                      onClick={handleClose}
                      className="text-xs font-semibold text-[var(--color-navy)] hover:underline"
                    >
                      View full admission process
                    </Link>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
