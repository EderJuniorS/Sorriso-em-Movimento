"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Stethoscope, HeartHandshake, Briefcase } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/escolas", label: "Escolas", icon: Building2 },
  { href: "/profissionais", label: "Profissionais", icon: Stethoscope },
  { href: "/familias", label: "Familias", icon: HeartHandshake },
  { href: "/parceiros", label: "Parceiros", icon: Briefcase },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-ink-900/8 bg-bone-50 lg:flex">
      {/* Logo area — espacamento generoso no topo */}
      <div className="px-7 pt-10 pb-8">
        <Link
          href="/"
          className="inline-block rounded-md transition-opacity hover:opacity-80"
          aria-label="Sorriso em Movimento — Pagina inicial"
        >
          <Logo />
        </Link>
      </div>

      {/* Navegacao principal — links fluidos com icones minimalistas */}
      <nav aria-label="Principal" className="flex-1 px-5">
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3.5 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-200",
                    active
                      ? "bg-ink-900/5 text-ink-900"
                      : "text-ink-600 hover:bg-bone-100 hover:text-ink-900"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                      active && "bg-ink-900/5"
                    )}
                  >
                    <item.icon
                      className="h-5 w-5 shrink-0"
                      strokeWidth={active ? 2.5 : 1.5}
                    />
                  </span>
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* CTA fixo na base */}
      <div className="border-t border-ink-900/8 px-5 pb-8 pt-5">
        <Button asChild size="lg" className="w-full">
          <Link href="/escolas#agendar">Agendar visita</Link>
        </Button>
      </div>
    </aside>
  );
}
