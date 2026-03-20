import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Software Graduate Portfolio",
  description: "Software engineering graduate portfolio (projects, skills, and contact).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <div className="min-h-screen bg-zinc-950 text-zinc-50">
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(56,189,248,0.20),transparent_40%),radial-gradient(900px_circle_at_80%_0%,rgba(168,85,247,0.15),transparent_35%)]" />
          <SiteHeader />
          <main className="relative">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
