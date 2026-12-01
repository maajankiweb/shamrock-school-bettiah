"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Mail, MessageCircle, Phone, X } from "lucide-react";
import { primaryNavItems } from "@/data/navigation";
import { schoolInfo } from "@/data/school";
import { cn, formatWhatsAppUrl } from "@/lib/utils";
import { SchoolLogo } from "@/components/common/SchoolLogo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const whatsappHref = formatWhatsAppUrl(
    schoolInfo.contact.whatsappNumber,
    "Hello Shamrock School Bettiah, I would like to enquire about admissions."
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--color-navy-deep)]/50 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-[var(--color-surface)] shadow-2xl"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
              <SchoolLogo compact />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-2)] hover:text-[var(--color-ink)] transition-colors"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
              {primaryNavItems.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isChildActive = item.children?.some((child) =>
                  pathname.startsWith(child.href)
                );
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href) || Boolean(isChildActive);

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-[var(--color-blue-soft)] text-[var(--color-navy)] font-semibold"
                          : "text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-2)] hover:text-[var(--color-navy)]"
                      )}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                }

                const isExpanded = expandedGroup === item.label || Boolean(isChildActive);

                return (
                  <div key={item.href} className="space-y-1">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedGroup(
                          expandedGroup === item.label ? null : item.label
                        )
                      }
                      aria-expanded={isExpanded}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-[var(--color-blue-soft)] text-[var(--color-navy)] font-semibold"
                          : "text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-2)] hover:text-[var(--color-navy)]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-150",
                          isExpanded ? "rotate-180" : ""
                        )}
                      />
                    </button>

                    {isExpanded && (
                      <div className="pl-4 space-y-1">
                        {item.children?.map((child) => {
                          const childActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={onClose}
                              className={cn(
                                "block rounded-lg px-4 py-2.5 text-sm transition-colors",
                                childActive
                                  ? "bg-[var(--color-blue-soft)] text-[var(--color-navy)] font-semibold"
                                  : "text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-2)] hover:text-[var(--color-navy)]"
                              )}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="border-t border-[var(--color-border)] bg-[var(--color-paper-2)] p-5 space-y-3">
              <Link
                href="/admission"
                onClick={onClose}
                className="flex w-full items-center justify-center rounded-full bg-[var(--color-navy)] px-4 py-3 text-sm font-semibold text-[var(--color-ink-inverse)] hover:bg-[var(--color-blue)] transition-colors"
              >
                Admission Enquiry
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-success)] px-4 py-2.5 text-sm font-semibold text-[var(--color-ink-inverse)] hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>

              <div className="pt-2 space-y-1.5 text-xs text-[var(--color-ink-muted)]">
                <a
                  href={`tel:${schoolInfo.contact.primaryPhone.replace(/[^+0-9]/g, "")}`}
                  className="flex items-center gap-2 hover:text-[var(--color-navy)]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--color-navy)]" />
                  <span>{schoolInfo.contact.primaryPhone}</span>
                </a>
                <a
                  href={`mailto:${schoolInfo.contact.email}`}
                  className="flex items-center gap-2 hover:text-[var(--color-navy)]"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--color-navy)]" />
                  <span>{schoolInfo.contact.email}</span>
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
