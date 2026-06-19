"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/escolas", label: "Escolas" },
  { href: "/profissionais", label: "Profissionais" },
  { href: "/familias", label: "Famílias" },
  { href: "/parceiros", label: "Parceiros" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  // reduced-motion detection — segura para hydration:
  // SSR e primeira paint usam "reduced = false", idêntico ao servidor.
  // O valor real é lido apenas no useEffect, após a hidratação.
  const [reducedMotion, setReducedMotion] = React.useState(false);

  // Scroll detection — passive para performance
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Leitura segura da media query de movimento reduzido (hydration-safe)
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Travar scroll do body quando drawer mobile aberto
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
          // Posicionamento: fixo no topo. Quando scrollado, vira card flutuante.
          "fixed z-50 w-full transition-all",
          animDuration,
          "ease-out",
          scrolled
            ? // Glassmorphism flutuante (ui-ux-pro-max: top-4 left-4 right-4)
              "inset-x-3 top-3 w-[calc(100%-1.5rem)] rounded-2xl border border-ink-900/6 bg-white/70 shadow-lg backdrop-blur-xl"
            : // 100% transparente no topo — hero flui por baixo
              "inset-x-0 top-0 border-transparent bg-transparent",
        )}
      >
        <nav
          aria-label="Principal"
          className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8"
        >
          {/* --- Logo (extrema esquerda) --- */}
          <Link
            href="/"
            className="flex items-center gap-2 rounded-md outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-ink-900 focus-visible:ring-offset-2 hover:opacity-80"
            aria-label="Sorriso em Movimento — Página inicial"
          >
            <Logo />
          </Link>

          {/* --- Links Desktop (centralizados/direita com tracking generoso) --- */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => {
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
                      active
                        ? "text-ink-900"
                        : "text-ink-600 hover:text-ink-900",
                    )}
                    // Touch target >= 44px (ui-ux-pro-max critical)
                    style={{ minHeight: "44px", minWidth: "44px" }}
                  >
                    {l.label}
                    {/* Sublinhado elegante de 1px — escala no hover */}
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

          {/* --- Ações: Entrar (ghost) + Cadastrar (primary) + Mobile toggle --- */}
          <div className="flex items-center gap-3">
            {/* Entrar — ghost link, apenas texto com hover sutil */}
            <Link
              href="/login"
              className={cn(
                "hidden sm:inline-flex items-center justify-center px-4 py-2.5",
                "text-sm font-semibold text-ink-600",
                "rounded-xl transition-colors",
                animDuration,
                "cursor-pointer hover:text-ink-900 hover:bg-ink-900/5",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-900 focus-visible:ring-offset-2",
              )}
              style={{ minHeight: "44px" }}
            >
              Entrar
            </Link>

            {/* Cadastrar — Gradiente Verde Oficial + Brilho + Seta animada (mesmo padrão premium) */}
            <Link
              href="/cadastro"
              className={cn(
                "group relative hidden overflow-hidden rounded-xl sm:inline-flex items-center gap-2 px-5 py-2.5",
                "text-sm font-semibold text-white",
                "bg-gradient-to-r from-aurora-emerald to-aurora-forest",
                "shadow-md transition-all",
                animDuration,
                "cursor-pointer hover:shadow-lg hover:shadow-aurora-emerald/25",
                "active:scale-[0.97]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-emerald focus-visible:ring-offset-2",
              )}
              style={{ minHeight: "44px", minWidth: "44px" }}
            >
              {/* Shine overlay — desliza no hover */}
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative z-10 inline-flex items-center gap-2">
                Cadastrar
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>

            {/* Hamburger — 44x44px mínimo (ui-ux-pro-max touch target) */}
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
              aria-controls="mobile-menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* --- Drawer Mobile (glass + backdrop-blur) --- */}
        <div
          id="mobile-menu"
          className={cn(
            "fixed inset-x-0 top-20 z-40 origin-top border-b border-ink-900/8 bg-white/90 px-6 pb-8 pt-3 shadow-lg backdrop-blur-xl lg:hidden",
            "transition-all",
            animDuration,
            "ease-out",
            open
              ? "scale-y-100 opacity-100"
              : "pointer-events-none scale-y-95 opacity-0",
          )}
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => {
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
            <li className="pt-3 flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-xl border border-ink-900/10 px-5 py-3.5 text-base font-semibold text-ink-600 transition-all duration-300 hover:bg-ink-900/5 active:scale-[0.97] cursor-pointer"
                style={{ minHeight: "48px" }}
              >
                Entrar
              </Link>
              <Link
                href="/cadastro"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aurora-emerald to-aurora-forest px-5 py-4 text-base font-semibold text-white shadow-md transition-all duration-300 active:scale-[0.97] cursor-pointer"
                style={{ minHeight: "48px" }}
              >
                Cadastrar
                <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          </ul>
        </div>
      </header>

      {/* Spacer — compensa o fixed no fluxo do documento */}
      <div aria-hidden="true" className="h-20 w-full" />
    </>
  );
}
