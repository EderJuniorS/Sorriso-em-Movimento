import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { Toaster } from "@/components/ui/sonner";

/**
 * Fraunces (Display) — serif variable com personalidade editorial.
 * Eixos: opsz (optical size), SOFT (sharp→super-soft), wght.
 * Substitui Bricolage para uma estetica de magazine premium.
 */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
  axes: ["opsz", "SOFT"],
});

/** Instrument Sans (Body) — sans-serif variable, altamente legivel. */
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
});

/** JetBrains Mono (Mono) — para tags editoriais e numericos. */
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sorrisoemmovimento.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sorriso em Movimento — Saude Bucal Infantil nas Escolas",
    template: "%s · Sorriso em Movimento",
  },
  description:
    "Plataforma que leva atendimento odontologico de qualidade a criancas em escolas publicas, integrando unidades moveis equipadas e coordenacao digital etica.",
  applicationName: "Sorriso em Movimento",
  authors: [{ name: "Sorriso em Movimento" }],
  keywords: [
    "saude bucal infantil",
    "odontopediatria",
    "unidade movel odontologica",
    "van odontologica",
    "escolas publicas",
    "saude nas escolas",
    "impacto social",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Sorriso em Movimento",
    title: "Sorriso em Movimento — Saude Bucal Infantil nas Escolas",
    description:
      "Plataforma que leva atendimento odontologico a criancas em escolas publicas, com unidades moveis e coordenacao digital etica.",
    images: [
      {
        url: "/og",
        width: 1200,
        height: 630,
        alt: "Sorriso em Movimento",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sorriso em Movimento",
    description: "Saude bucal infantil com tecnologia e unidades moveis nas escolas.",
    images: ["/og"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A1628",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${instrument.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bone-50 text-ink-900 overflow-x-hidden">
        {children}
        <Toaster
          position="top-center"
          richColors
          closeButton
          toastOptions={{
            classNames: {
              toast: "rounded-2xl shadow-leaf border-border bg-bone-50",
            },
          }}
        />
      </body>
    </html>
  );
}
