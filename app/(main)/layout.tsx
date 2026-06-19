import * as React from "react";
import { SiteShell } from "@/components/layout/site-shell";

export default function MainLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell>{children}</SiteShell>;
}
