"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Navbar from "./header/Navbar";
import Footer from "./footer/footer";

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <>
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
    </>
  );
}
