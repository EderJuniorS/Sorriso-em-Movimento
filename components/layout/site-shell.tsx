import * as React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bone-50 focus:shadow-leaf"
      >
        Pular para o conteudo
      </a>
      <Navbar />
      <main id="conteudo" className="flex-1 pb-20 lg:pb-0">
        {children}
      </main>
      <MobileBottomNav />
      <Footer />
    </>
  );
}
