import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { SanityImageSource } from "@sanity/image-url";
import { client } from "@/sanity/lib/client";
import { sanityFetch } from "@/sanity/lib/live";
import { urlFor } from "@/sanity/lib/image";
import {
  POST_BY_SLUG_QUERY,
  POST_METADATA_QUERY,
  POST_SLUGS_QUERY,
} from "@/sanity/lib/queries";
import { SanityImage } from "../_components/SanityImage";
import { BlogPortableText } from "../_components/BlogPortableText";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await client
    .withConfig({ useCdn: false, perspective: "published" })
    .fetch(POST_SLUGS_QUERY);

  return (slugs ?? [])
    .filter((entry): entry is { slug: string } => Boolean(entry.slug))
    .map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await sanityFetch({
    query: POST_METADATA_QUERY,
    params: { slug },
    stega: false,
  });

  if (!data) {
    return {
      title: "Article Not Found",
    };
  }

  const ogImageUrl = data.ogImage?.asset
    ? urlFor(data.ogImage as SanityImageSource)
        .width(1200)
        .height(630)
        .fit("crop")
        .auto("format")
        .url()
    : undefined;

  return {
    title: data.title || "Technical Article",
    description: data.description || undefined,
    robots: data.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: data.title || undefined,
      description: data.description || undefined,
      type: "article",
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              width: 1200,
              height: 630,
              alt: data.ogImage?.alt || data.title || "Planora BIM Article",
            },
          ]
        : undefined,
    },
  };
}

function formatDate(dateString?: string | null): string {
  if (!dateString) return "Unpublished";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function estimateReadTime(readTime?: number | null, wordCount?: number): number {
  if (typeof readTime === "number" && readTime > 0) return readTime;
  if (typeof wordCount === "number" && wordCount > 0) {
    return Math.max(1, Math.round(wordCount / 200));
  }
  return 3;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const { data: post } = await sanityFetch({
    query: POST_BY_SLUG_QUERY,
    params: { slug },
  });

  if (!post) {
    notFound();
  }

  const readMinutes = estimateReadTime(post.readTime, post.wordCount);

  return (
    <div className="bg-background text-on-background min-h-screen py-12 sm:py-16 px-6 relative">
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

      <article className="max-w-[1440px] mx-auto relative z-10 flex flex-col gap-10">
        {/* Breadcrumb & Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/60 pb-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-secondary"
          >
            <Link
              href="/blog"
              className="hover:text-electric-blue transition-colors"
            >
              Blogs
            </Link>
            <span className="opacity-40">/</span>
            {post.category?.title && (
              <>
                <span className="text-electric-blue">
                  {post.category.title}
                </span>
                <span className="opacity-40">/</span>
              </>
            )}
            <span className="text-on-surface truncate max-w-[240px] sm:max-w-md">
              {post.slug}
            </span>
          </nav>

          <Link
            href="/blog"
            className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border border-outline bg-surface-container-lowest hover:bg-surface-container-high text-on-surface rounded transition-colors"
          >
            &larr; All Articles
          </Link>
        </div>

        {/* Article Hero Header */}
        <header className="flex flex-col gap-5 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 rounded">
              {post.category?.title || "Technical Brief"}
            </span>
            <span className="text-[11px] font-mono text-secondary uppercase tracking-wider">
              {formatDate(post.publishedAt)}
            </span>
            <span className="text-outline-variant">•</span>
            <span className="text-[11px] font-mono text-secondary uppercase tracking-wider">
              {readMinutes} MIN READ
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-on-surface leading-[1.14]">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              {post.excerpt}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {post.author && (
              <div className="flex items-center gap-3">
                {post.author.image?.asset ? (
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant bg-surface-container shrink-0">
                    <SanityImage
                      value={post.author.image}
                      alt={post.author.name || "Author"}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full border border-primary/30 bg-primary/10 text-primary flex items-center justify-center font-mono text-xs font-bold shrink-0">
                    {(post.author.name || "PB")
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                )}
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-on-surface">
                    {post.author.name}
                  </span>
                  {post.author.role && (
                    <span className="text-[11px] font-mono text-secondary uppercase tracking-wider">
                      {post.author.role}
                    </span>
                  )}
                </div>
              </div>
            )}

            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-surface-container border border-outline-variant text-secondary rounded"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Cover Image */}
        {post.mainImage?.asset && (
          <figure className="rounded-lg border border-outline-variant bg-surface-container-lowest overflow-hidden">
            <div className="max-h-[540px] overflow-hidden bg-surface-container">
              <SanityImage
                value={post.mainImage}
                alt={post.mainImage.alt || post.title || ""}
                width={1440}
                height={720}
                priority
                className="w-full h-auto max-h-[540px] object-cover"
              />
            </div>
            {post.mainImage.caption && (
              <figcaption className="px-5 py-3 border-t border-outline-variant bg-surface-container-low/70 text-[11px] font-mono text-secondary">
                {post.mainImage.caption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Main 12-Column Reading Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Article Body */}
          <div className="lg:col-span-8 bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant rounded-lg p-6 sm:p-10">
            <BlogPortableText value={post.body} />

            {/* Author Bio Box */}
            {post.author?.bio && (
              <div className="mt-12 pt-8 border-t border-outline-variant flex flex-col sm:flex-row gap-4 items-start">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-primary">
                    Written By
                  </span>
                  <h3 className="text-base font-bold text-on-surface">
                    {post.author.name}
                    {post.author.role ? (
                      <span className="text-xs font-mono font-normal text-secondary ml-2">
                        — {post.author.role}
                      </span>
                    ) : null}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {post.author.bio}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Engineering Inspector Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">
            {/* Document Telemetry Card */}
            <div className="bg-surface-container-lowest/95 border border-outline-variant rounded-lg p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                <span className="text-[10px] font-mono uppercase tracking-wider text-secondary">
                  Article Telemetry
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>

              <dl className="grid grid-cols-2 gap-y-3 gap-x-4 font-mono text-[11px]">
                <div className="flex flex-col gap-0.5">
                  <dt className="text-[9px] text-secondary uppercase">
                    Discipline
                  </dt>
                  <dd className="text-on-surface font-semibold">
                    {post.category?.title || "General"}
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="text-[9px] text-secondary uppercase">
                    Published
                  </dt>
                  <dd className="text-on-surface font-semibold">
                    {formatDate(post.publishedAt)}
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="text-[9px] text-secondary uppercase">
                    Read Time
                  </dt>
                  <dd className="text-primary font-semibold">
                    {readMinutes} Minutes
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="text-[9px] text-secondary uppercase">
                    Author
                  </dt>
                  <dd className="text-on-surface font-semibold truncate">
                    {post.author?.name || "Planora BIM"}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Custom Technical Specs Card */}
            {post.technicalSpecs && post.technicalSpecs.length > 0 && (
              <div className="bg-surface-container-lowest/95 border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
                <span className="text-[10px] font-mono uppercase tracking-wider text-primary border-b border-outline-variant pb-2.5">
                  Technical Specifications
                </span>
                <dl className="divide-y divide-outline-variant/60">
                  {post.technicalSpecs.map((spec) => (
                    <div
                      key={spec._key}
                      className="py-2.5 flex items-baseline justify-between gap-4 text-xs"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-secondary">
                        {spec.label}
                      </dt>
                      <dd className="text-on-surface font-semibold text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Related Posts */}
            {post.relatedPosts && post.relatedPosts.length > 0 && (
              <div className="bg-surface-container-lowest/95 border border-outline-variant rounded-lg p-5 flex flex-col gap-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-secondary border-b border-outline-variant pb-2.5">
                  Related Engineering Briefs
                </span>
                <div className="flex flex-col gap-4">
                  {post.relatedPosts.map((related) => (
                    <Link
                      key={related._id}
                      href={`/blog/${related.slug}`}
                      className="group flex flex-col gap-1 pb-3 border-b border-outline-variant/50 last:border-b-0 last:pb-0"
                    >
                      <span className="text-[10px] font-mono text-electric-blue uppercase">
                        {related.category?.title || "Article"}
                      </span>
                      <span className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug">
                        {related.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Consultation CTA Box */}
            <div className="bg-surface-container border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
              <span className="text-[10px] font-mono uppercase tracking-wider text-primary">
                Planora Execution Engine
              </span>
              <h3 className="text-base font-bold text-on-surface leading-snug">
                Need help applying this workflow on an active project?
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Our BIM coordinators audit models, point clouds, and clash matrices to ISO 19650 and LOD 500 standards.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <Link
                  href="/contact"
                  className="w-full text-center px-4 py-2.5 text-xs font-mono uppercase tracking-wider bg-primary hover:bg-primary-container text-white rounded transition-colors"
                >
                  Schedule Consultation
                </Link>
                <Link
                  href="/services"
                  className="w-full text-center px-4 py-2 text-xs font-mono uppercase tracking-wider border border-outline bg-surface hover:bg-surface-container-high text-on-surface rounded transition-colors"
                >
                  Explore BIM Services
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
