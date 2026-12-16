import React from "react";
import type { Metadata } from "next";
import { sanityServerFetch } from "@/sanity/lib/fetch";
import { CATEGORIES_QUERY, POSTS_QUERY } from "@/sanity/lib/queries";
import BlogCatalog from "./_components/BlogCatalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Technical Engineering Blog",
  description:
    "Technical guides, BIM coordination workflows, Scan-to-BIM tolerances, and system integration strategies for AEC professionals.",
};

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([
    sanityServerFetch({ query: POSTS_QUERY }),
    sanityServerFetch({ query: CATEGORIES_QUERY }),
  ]);

  return (
    <div className="bg-background text-on-background min-h-screen py-16 px-6 relative">
      {/* PAGE-WIDE ENGINEERING GRID PATTERN */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #005ab3 1px, transparent 1px), linear-gradient(to bottom, #005ab3 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          zIndex: 0,
        }}
      />

      {/* Main Content Layout Container */}
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12 relative z-10">
        {/* Page Header */}
        <div className="flex flex-col items-start gap-4">
          <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 rounded">
            Resources &amp; Insights
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
            Technical Engineering Blog
          </h1>
          <p className="text-sm text-on-surface-variant max-w-2xl leading-relaxed">
            Technical guides, engineering workflows, and system integration strategies for BIM professionals.
          </p>
        </div>

        <BlogCatalog posts={posts ?? []} categories={categories ?? []} />
      </div>
    </div>
  );
}
