"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { primaryNavItems } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { SchoolLogo } from "@/components/common/SchoolLogo";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-md">
        <div className="site-container flex h-18 items-center justify-between gap-4">
          <SchoolLogo />

          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary navigation"
          >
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
                    className={cn(
                      "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "text-[var(--color-navy)] bg-[var(--color-blue-soft)] font-semibold"
                        : "text-[var(--color-ink-muted)] hover:text-[var(--color-navy)] hover:bg-[var(--color-paper-2)]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openDropdown === item.label;

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(isOpen ? null : item.label)
                    }
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "text-[var(--color-navy)] bg-[var(--color-blue-soft)] font-semibold"
                        : "text-[var(--color-ink-muted)] hover:text-[var(--color-navy)] hover:bg-[var(--color-paper-2)]"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-150",
                        isOpen ? "rotate-180" : ""
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-1.5 w-52 z-50">
                      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5 shadow-[var(--shadow-card)]">
                        {item.children?.map((child) => {
                          const childActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setOpenDropdown(null)}
                              className={cn(
                                "block rounded-lg px-3.5 py-2.5 text-sm transition-colors",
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
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/admission"
              className="inline-flex items-center justify-center rounded-full bg-[var(--color-gold)] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-gold-hover)] transition-colors"
            >
              Admission Enquiry
            </Link>
          </div>
        </div>
      </header>

      <MobileBottomNav
        onOpenMenu={() => setMobileOpen(true)}
        isMenuOpen={mobileOpen}
      />
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
