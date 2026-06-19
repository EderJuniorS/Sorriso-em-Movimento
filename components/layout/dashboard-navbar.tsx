"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  LogOut,
  Menu,
  ScrollText,
  Settings,
  User,
  X,
} from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownLabel,
} from "@/components/ui/dropdown-menu";

const DASHBOARD_LINKS = [
  { href: "/dashboard", label: "Visão Geral" },
  { href: "/dashboard/agendamentos", label: "Agendamentos" },
  { href: "/dashboard/documentos", label: "Documentos" },
];

const NOTIFICACOES = [
  {
    icon: ScrollText,
    text: "Novo termo de consentimento assinado",
    sub: "EMEF Vila Nova · há 2 horas",
  },
  {
    icon: Bell,
    text: "Lembrete: Visita amanhã às 09h00",
    sub: "EMEF Jardim das Flores",
  },
  {
    icon: ScrollText,
    text: "Prontuário disponível para revisão",
    sub: "Matheus Oliveira · há 1 dia",
  },
];

export function DashboardNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  // Scroll detection
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reduced motion (hydration-safe)
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Lock scroll when mobile drawer open
  React.useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [open]);

  const animDuration = reducedMotion ? "duration-0" : "duration-300";

  return (
    <>
      <header
        className={cn(
          "fixed z-50 w-full transition-all",
          animDuration,
          "ease-out",
          scrolled
            ? "inset-x-3 top-3 w-[calc(100%-1.5rem)] rounded-2xl border border-ink-900/6 bg-white/70 shadow-lg backdrop-blur-xl"
            : "inset-x-0 top-0 border-transparent bg-transparent",
        )}
      >
        <nav
          aria-label="Painel de controle"
          className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8"
        >
          {/* --- Esquerda: Logo --- */}
          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-md outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-ink-900 focus-visible:ring-offset-2 hover:opacity-80"
            aria-label="Sorriso em Movimento — Painel"
          >
            <Logo />
          </Link>

          {/* --- Centro: Links de navegação do dashboard --- */}
          <ul className="hidden items-center gap-1 lg:flex">
            {DASHBOARD_LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "group relative rounded-xl px-4 py-3 text-sm font-semibold tracking-widest outline-none transition-colors",
                      animDuration,
                      "cursor-pointer focus-visible:ring-2 focus-visible:ring-ink-900 focus-visible:ring-offset-2",
                      active ? "text-ink-900" : "text-ink-600 hover:text-ink-900",
                    )}
                    style={{ minHeight: "44px", minWidth: "44px" }}
                  >
                    {l.label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-current transition-transform",
                        animDuration,
                        "ease-out group-hover:scale-x-100",
                        active && "scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* --- Direita: Notificações + Avatar + Mobile toggle --- */}
          <div className="flex items-center gap-3 lg:gap-5">
            {/* ── Dropdown de Notificações ── */}
            <DropdownMenu>
              <DropdownTrigger
                aria-label="Notificações"
                className={cn(
                  "relative flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                  animDuration,
                  "text-ink-500 hover:text-ink-900 hover:bg-ink-900/5",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-900 focus-visible:ring-offset-2",
                )}
              >
                <Bell className="h-[18px] w-[18px]" />
                <span
                  aria-hidden
                  className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-aurora-emerald shadow-[0_0_0_2px_rgba(250,250,248,0.9)]"
                />
              </DropdownTrigger>

              <DropdownContent className="w-[320px] p-0">
                <DropdownLabel>Notificações</DropdownLabel>
                <div className="flex flex-col">
                  {NOTIFICACOES.map((n, i) => (
                    <button
                      key={i}
                      type="button"
                      className="flex items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-ink-900/5 cursor-pointer"
                    >
                      <n.icon className="mt-0.5 h-4 w-4 shrink-0 text-aurora-emerald" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink-900">
                          {n.text}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-500">{n.sub}</p>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="border-t border-ink-900/8 px-4 py-3">
                  <Link
                    href="#"
                    className="text-xs font-semibold uppercase tracking-wider text-aurora-forest transition-colors hover:text-aurora-emerald"
                  >
                    Ver todas as notificações
                  </Link>
                </div>
              </DropdownContent>
            </DropdownMenu>

            {/* ── Dropdown de Perfil (Avatar) ── */}
            <DropdownMenu>
              <DropdownTrigger
                aria-label="Perfil de Ana Silva"
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full border border-aurora-emerald bg-bone-100 text-sm font-semibold uppercase tracking-wider text-aurora-forest select-none",
                  "transition-shadow hover:shadow-sm hover:shadow-aurora-emerald/20",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-900 focus-visible:ring-offset-2",
                )}
              >
                AS
              </DropdownTrigger>

              <DropdownContent className="w-[240px] p-0">
                {/* Cabeçalho com nome e email */}
                <div className="border-b border-ink-900/8 px-4 py-3.5">
                  <p className="text-sm font-semibold text-ink-900">Ana Silva</p>
                  <p className="text-xs text-ink-500">ana.silva@email.com</p>
                </div>

                <div className="py-1">
                  <DropdownItem>
                    <User className="h-4 w-4 text-ink-400" />
                    Meu Perfil
                  </DropdownItem>
                  <DropdownItem>
                    <Settings className="h-4 w-4 text-ink-400" />
                    Configurações da Clínica
                  </DropdownItem>
                </div>

                <DropdownSeparator />

                <div className="py-1">
                  <DropdownItem className="text-rose-500 hover:text-rose-600 hover:bg-rose-50/50">
                    <LogOut className="h-4 w-4" />
                    Sair
                  </DropdownItem>
                </div>
              </DropdownContent>
            </DropdownMenu>

            {/* Hamburger — mobile apenas */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-all lg:hidden",
                animDuration,
                "cursor-pointer focus-visible:ring-2 focus-visible:ring-ink-900 focus-visible:ring-offset-2",
                scrolled
                  ? "border-ink-900/8 bg-white text-ink-900 hover:bg-bone-100"
                  : "border-ink-900/10 bg-white/60 text-ink-900 backdrop-blur-sm hover:bg-white",
              )}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="dashboard-mobile-menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* --- Drawer Mobile --- */}
        <div
          id="dashboard-mobile-menu"
          className={cn(
            "fixed inset-x-0 top-18 z-40 origin-top border-b border-ink-900/8 bg-white/90 px-6 pb-8 pt-3 shadow-lg backdrop-blur-xl lg:hidden",
            "transition-all",
            animDuration,
            "ease-out",
            open
              ? "scale-y-100 opacity-100"
              : "pointer-events-none scale-y-95 opacity-0",
          )}
        >
          <ul className="flex flex-col gap-1">
            {DASHBOARD_LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-xl px-4 py-3.5 text-base font-semibold tracking-wider transition-colors",
                      animDuration,
                      "cursor-pointer focus-visible:ring-2 focus-visible:ring-ink-900",
                      active
                        ? "bg-ink-900/5 text-ink-900"
                        : "text-ink-600 hover:bg-bone-100 hover:text-ink-900",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-3 border-t border-ink-900/8 mt-3">
              <div className="flex items-center gap-3 px-1">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-aurora-emerald bg-bone-100 text-sm font-semibold uppercase tracking-wider text-aurora-forest select-none"
                  aria-hidden
                >
                  AS
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-ink-900">Ana Silva</p>
                  <p className="text-xs text-ink-500">ana.silva@email.com</p>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </header>

      {/* Spacer para compensar o fixed */}
      <div aria-hidden="true" className="h-18 w-full" />
    </>
  );
}
