"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, GraduationCap, Home, Menu, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileBottomNavProps {
  onOpenMenu: () => void;
  isMenuOpen: boolean;
}

const bottomItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Courses", href: "/courses", icon: BookOpen },
  { label: "Admission", href: "/admission", icon: GraduationCap },
  { label: "Contact", href: "/contact", icon: Phone },
];

export function MobileBottomNav({
  onOpenMenu,
  isMenuOpen,
}: MobileBottomNavProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(12,45,87,0.08)]"
    >
      <div className="grid grid-cols-5 h-16">
        {bottomItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors",
                isActive
                  ? "text-[var(--color-navy)] font-semibold bg-[var(--color-blue-soft)]/60"
                  : "text-[var(--color-ink-muted)] hover:text-[var(--color-navy)]"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5",
                  isActive ? "text-[var(--color-navy)]" : "text-[var(--color-ink-subtle)]"
                )}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
          className={cn(
            "flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors",
            isMenuOpen
              ? "text-[var(--color-navy)] font-semibold bg-[var(--color-blue-soft)]/60"
              : "text-[var(--color-ink-muted)] hover:text-[var(--color-navy)]"
          )}
        >
          <Menu className="h-5 w-5" />
          <span>Menu</span>
        </button>
      </div>
    </nav>
  );
}
