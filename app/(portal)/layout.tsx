import * as React from "react";
import { DashboardNavbar } from "@/components/layout/dashboard-navbar";

export default function PortalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <DashboardNavbar />
      <main className="flex-1">{children}</main>
    </>
  );
}
