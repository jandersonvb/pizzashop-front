import type { Metadata } from "next";
import { AuthLayout } from "../_layouts/auth";

export const metadata: Metadata = {
  title: { default: "Entrar", template: "%s Login | Pizza Shop" },
  description: "Faça login para acessar sua conta na Pizza Shop.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/sing-in" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
