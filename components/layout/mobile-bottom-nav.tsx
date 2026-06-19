"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Building2, Stethoscope, HeartHandshake, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/escolas", label: "Escolas", icon: Building2 },
  { href: "/profissionais", label: "Profissionais", icon: Stethoscope },
  { href: "/familias", label: "Familias", icon: HeartHandshake },
  { href: "/parceiros", label: "Parceiros", icon: Briefcase },
];

/** Bottom nav fixa no mobile (esconde no desktop). */
export function MobileBottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Navegacao inferior"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-900/8 bg-bone-50/95 backdrop-blur-md pb-safe shadow-[0_-8px_30px_rgb(11_15_26_/_0.04)] lg:hidden"
    >
      <ul className="mx-auto flex w-full max-w-md items-stretch justify-between px-1 py-1.5">
        {ITEMS.map((it) => {
          const active = it.href === "/" ? pathname === "/" : pathname.startsWith(it.href);
          return (
            <li key={it.href} className="flex-1">
              <Link
                href={it.href}
                aria-current={active ? "page" : undefined}
                aria-label={it.label}
                className={cn(
                  "group flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 transition-colors",
                  active ? "text-ink-900" : "text-ink-400 hover:text-ink-900"
                )}
              >
                <span
                  className={cn(
                    "inline-flex h-9 w-12 items-center justify-center rounded-xl transition-all",
                    active && "bg-ink-900/5 scale-105"
                  )}
                >
                  <it.icon className="h-5 w-5" strokeWidth={active ? 2.5 : 2} />
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider">
                  {it.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
