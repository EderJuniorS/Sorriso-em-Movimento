"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/* ──────────────────────────────────────────────
   Contexto compartilhado entre os subcomponentes
   ────────────────────────────────────────────── */
type DropdownContext = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const Ctx = React.createContext<DropdownContext | null>(null);

function useDropdown() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("Dropdown subcomponentes devem estar dentro de <DropdownMenu>");
  return ctx;
}

/* ──────────────────────────────────────────────
   Root — controla estado + click-outside-to-close
   ────────────────────────────────────────────── */
export function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  // Fecha ao clicar fora
  React.useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    // Fecha ao pressionar Escape
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <Ctx.Provider value={{ open, setOpen }}>
      <div ref={ref} className="relative inline-flex">
        {children}
      </div>
    </Ctx.Provider>
  );
}

/* ──────────────────────────────────────────────
   Trigger — botão que abre/fecha o dropdown
   ────────────────────────────────────────────── */
export function DropdownTrigger({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { open, setOpen } = useDropdown();
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-expanded={open}
      aria-haspopup="menu"
      className={cn("cursor-pointer", className)}
      {...props}
    >
      {children}
    </button>
  );
}

/* ──────────────────────────────────────────────
   Content — painel flutuante com glass + borda fina
   ────────────────────────────────────────────── */
export function DropdownContent({
  children,
  className,
  align = "end",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  align?: "start" | "end";
}) {
  const { open } = useDropdown();

  return (
    <div
      role="menu"
      className={cn(
        "absolute top-full z-50 mt-2 min-w-[220px]",
        "origin-top-right rounded-2xl",
        "border border-ink-900/10 bg-white/95 backdrop-blur-xl",
        "shadow-lg shadow-ink-900/6",
        "transition-all duration-200 ease-out",
        align === "end" ? "right-0" : "left-0",
        open
          ? "scale-100 opacity-100 pointer-events-auto"
          : "scale-95 opacity-0 pointer-events-none",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ──────────────────────────────────────────────
   Item — linha clicável dentro do menu
   ────────────────────────────────────────────── */
export function DropdownItem({
  children,
  className,
  asChild,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
}) {
  const { setOpen } = useDropdown();
  return (
    <button
      type="button"
      role="menuitem"
      onClick={(e) => {
        setOpen(false);
        props.onClick?.(e);
      }}
      className={cn(
        "flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-ink-700",
        "transition-colors duration-150",
        "hover:bg-ink-900/5 hover:text-ink-900",
        "cursor-pointer",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/* ──────────────────────────────────────────────
   Separator — linha fina horizontal
   ────────────────────────────────────────────── */
export function DropdownSeparator({ className }: { className?: string }) {
  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn("mx-4 my-1 h-px bg-ink-900/8", className)}
    />
  );
}

/* ──────────────────────────────────────────────
   Label — título não clicável dentro do menu
   ────────────────────────────────────────────── */
export function DropdownLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-400",
        className,
      )}
    >
      {children}
    </p>
  );
}
