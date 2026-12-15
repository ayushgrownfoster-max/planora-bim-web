import React from "react";
import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Navbar from "./components/header/Navbar";
import Footer from "./components/footer/footer";
import { SanityLive } from "@/sanity/lib/live";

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
        <Navbar />

        {/* Page Content */}
        <main className="flex-grow">{children}</main>

        {/* Schedule a Demo Banner */}
        <section className="w-full bg-surface-container-low border-t border-outline-variant py-16 px-6">
          <div className="max-w-[1440px] mx-auto w-full flex flex-col items-center text-center">
            <div className="max-w-2xl">
              <h2 className="text-xl md:text-2xl font-bold tracking-tight text-on-surface mb-6 font-sans leading-snug">
                Our teams stand ready to deploy end-to-end for scanning, modeling and strategic BIM consulting.
              </h2>
              <Link
                href="/contact"
                className="inline-block px-6 py-3 border border-outline text-xs font-mono uppercase tracking-wider text-on-surface bg-surface hover:bg-surface-container-high transition-colors rounded-none w-full sm:w-auto text-center"
              >
                Schedule a Consultaion
              </Link>
            </div>
          </div>
        </section>

        {/* External Footer Component */}
        <Footer />

        {/* Sanity Live Content API */}
        <SanityLive />
      </body>
    </html>
  );
}
