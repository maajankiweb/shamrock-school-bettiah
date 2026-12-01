"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { schoolInfo } from "@/data/school";
import { formatWhatsAppUrl } from "@/lib/utils";

interface EnquiryFormValues {
  parentName: string;
  childName: string;
  phone: string;
  email: string;
  program: string;
  message: string;
}

export function ContactForm() {
  const [submittedData, setSubmittedData] = useState<EnquiryFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    defaultValues: {
      program: "Nursery",
    },
  });

  const onSubmit = async (data: EnquiryFormValues) => {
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
    setSubmittedData(data);
  };

  const buildWhatsAppLink = (data: EnquiryFormValues) => {
    const text = [
      `Hello Shamrock School Bettiah,`,
      `Parent Name: ${data.parentName}`,
      `Child Name: ${data.childName}`,
      `Program: ${data.program}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : "",
      `Message: ${data.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    return formatWhatsAppUrl(schoolInfo.contact.whatsappNumber, text);
  };

  const buildMailtoLink = (data: EnquiryFormValues) => {
    const subject = encodeURIComponent(
      `Admission / School Enquiry - ${data.childName} (${data.program})`
    );
    const body = encodeURIComponent(
      `Parent Name: ${data.parentName}\nChild Name: ${data.childName}\nPhone: ${data.phone}\nEmail: ${data.email || "N/A"}\nProgram: ${data.program}\n\nMessage:\n${data.message}`
    );
    return `mailto:${schoolInfo.contact.email}?subject=${subject}&body=${body}`;
  };

  if (submittedData) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-success-soft)] p-7 sm:p-9 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-7 w-7 text-[var(--color-success)] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-heading text-xl font-semibold text-[var(--color-ink)]">
              Enquiry Ready to Send
            </h3>
            <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
              Thank you,{" "}
              <span className="font-semibold text-[var(--color-ink)]">
                {submittedData.parentName}
              </span>
              . Choose WhatsApp or Email below to deliver your message to the
              school office:
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={buildWhatsAppLink(submittedData)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-success)] px-6 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] hover:opacity-95 transition-opacity"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send via WhatsApp</span>
          </a>

          <a
            href={buildMailtoLink(submittedData)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-navy)] px-6 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-blue)] transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span>Send via Email App</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedData(null);
            reset();
          }}
          className="text-xs font-semibold text-[var(--color-ink-muted)] underline hover:text-[var(--color-navy)]"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full h-12 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 text-sm text-[var(--color-ink)] focus:border-[var(--color-navy)]";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 sm:p-9 shadow-[var(--shadow-subtle)] space-y-5"
    >
      <div>
        <h3 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
          Send an Enquiry
        </h3>
        <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
          Fill in your details below to connect with our school office via
          WhatsApp or Email.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="parentName"
            className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
          >
            Parent or Guardian Name *
          </label>
          <input
            id="parentName"
            type="text"
            placeholder="e.g., Rajesh Kumar"
            className={inputClass}
            {...register("parentName", {
              required: "Please enter parent or guardian name",
              minLength: { value: 2, message: "Name is too short" },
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
            htmlFor="childName"
            className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
          >
            Child&apos;s Name *
          </label>
          <input
            id="childName"
            type="text"
            placeholder="e.g., Aarav"
            className={inputClass}
            {...register("childName", {
              required: "Please enter child's name",
            })}
          />
          {errors.childName && (
            <p className="mt-1 text-xs text-[var(--color-danger)]">
              {errors.childName.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
          >
            Phone or WhatsApp Number *
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            className={inputClass}
            {...register("phone", {
              required: "Please enter a valid phone number",
              pattern: {
                value: /^[0-9+\-\s]{10,15}$/,
                message: "Enter a valid 10-digit mobile number",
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
            htmlFor="email"
            className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
          >
            Email Address (Optional)
          </label>
          <input
            id="email"
            type="email"
            placeholder="parent@example.com"
            className={inputClass}
            {...register("email", {
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address",
              },
            })}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[var(--color-danger)]">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="program"
          className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
        >
          Class or Program Interested In *
        </label>
        <select
          id="program"
          className={inputClass}
          {...register("program", { required: true })}
        >
          <option value="Playgroup / Foundation">Playgroup / Foundation</option>
          <option value="Nursery">Nursery</option>
          <option value="Lower Kindergarten (LKG)">
            Lower Kindergarten (LKG)
          </option>
          <option value="Upper Kindergarten (UKG)">
            Upper Kindergarten (UKG)
          </option>
          <option value="Primary Classes (I - V)">
            Primary Classes (I - V)
          </option>
          <option value="Middle School (VI - VIII)">
            Middle School (VI - VIII)
          </option>
          <option value="High School (IX - X)">High School (IX - X)</option>
          <option value="General Enquiry">General Enquiry</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
        >
          Your Message or Question *
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your enquiry, preferred visit time, or any questions..."
          className="w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-ink)] focus:border-[var(--color-navy)]"
          {...register("message", {
            required: "Please enter your message",
            minLength: {
              value: 5,
              message: "Please provide a brief message (at least 5 characters)",
            },
          })}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[var(--color-danger)]">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full sm:w-auto h-12 items-center justify-center gap-2 rounded-full bg-[var(--color-navy)] px-8 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-blue)] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Send className="h-4 w-4" />
        <span>Continue to Send Enquiry</span>
      </button>
    </form>
  );
}
