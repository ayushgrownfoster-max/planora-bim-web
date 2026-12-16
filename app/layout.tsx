import React from "react";
import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SiteShell from "./components/SiteShell";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Planora BIM Services | Modeling, Coordination & Scan-to-BIM",
    template: "%s | Planora BIM Services",
  },
  description:
    "Planora BIM Services delivers coordinated, field-accurate BIM models, clash detection, and Scan-to-BIM deliverables for architecture, structure, and MEP teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-on-background font-sans">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
