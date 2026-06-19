"use client";

import * as React from "react";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

/* ────────────────────────────────────────────────
   SlideOver — Gaveta Lateral Reutilizável
   Padrão "World Class": backdrop + painel slider
   Uso:
     <SlideOver isOpen={open} onClose={() => setOpen(false)} title="Título">
       <div>conteúdo</div>
     </SlideOver>
   ──────────────────────────────────────────────── */
interface SlideOverProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function SlideOver({ isOpen, onClose, title, children }: SlideOverProps) {
  const [reducedMotion, setReducedMotion] = React.useState(false);

  /* ─── Reduced motion (hydration-safe) ─── */
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  /* ─── Lock scroll quando aberta ─── */
  React.useEffect(() => {
    if (isOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [isOpen]);

  const dur = reducedMotion ? "duration-0" : "duration-300";

  return (
    <>
      {/* ─── Backdrop ─── */}
      {isOpen && (
        <div
          aria-hidden
          className={cn(
            "fixed inset-0 z-50",
            "bg-ink-900/20 backdrop-blur-sm",
            "transition-opacity",
            dur,
            "ease-out",
          )}
          onClick={onClose}
        />
      )}

      {/* ─── Painel ─── */}
      <div
        aria-hidden={!isOpen}
        className={cn(
          "fixed right-0 top-0 z-50",
          "h-full w-full max-w-md",
          "bg-white flex flex-col",
          "transition-transform",
          dur,
          "ease-out will-change-transform",
          isOpen
            ? "translate-x-0 shadow-2xl"
            : "translate-x-full shadow-none",
        )}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between border-b border-ink-900/8 px-6 py-5 shrink-0">
          <h2 className="font-display text-2xl tracking-tight text-ink-900">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl",
              "text-ink-400 transition-colors hover:text-ink-900 hover:bg-ink-900/5",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-900",
              "cursor-pointer",
            )}
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* ── Conteúdo ── */}
        {children}
      </div>
    </>
  );
}
