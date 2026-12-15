import type { Metadata } from "next";
import "./globals.css";
import "../components/ui/ui.css";

export const metadata: Metadata = {
  title: "Dashboard Monitoring Sampah Surabaya",
  description: "Monitoring permasalahan sampah berbasis passive crowdsourcing.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
