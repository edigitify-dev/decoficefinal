import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";
import { cormorant, manrope, openSans, sora } from "./fonts";
import "./globals.css";
import "./home.css";
import "./responsive.css";

export const metadata: Metadata = {
  title: siteConfig.name,
  description:
    "Architecture and interior design for bespoke luxury homes, resorts and workplaces. Designed worldwide and built turnkey across India.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${cormorant.variable} ${manrope.variable} ${openSans.variable} h-full antialiased`}
    >
      {/* Grammarly can add body attributes before React hydrates. */}
      <body className="min-h-full" suppressHydrationWarning>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
