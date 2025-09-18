import type { Metadata } from "next";
import { AppLayout } from "../_layouts/app";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s Dashboard | Pizza Shop" },
  description: "Gerencie sua conta e pedidos na Pizza Shop.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/dashboard" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AppLayout>{children}</AppLayout>;
}
