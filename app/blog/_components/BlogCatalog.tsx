"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type {
  CATEGORIES_QUERY_RESULT,
  POSTS_QUERY_RESULT,
} from "@/sanity.types";
import { SanityImage } from "./SanityImage";

interface BlogCatalogProps {
  posts: POSTS_QUERY_RESULT;
  categories: CATEGORIES_QUERY_RESULT;
}

function estimateReadTime(readTime?: number | null, wordCount?: number): number {
  if (typeof readTime === "number" && readTime > 0) return readTime;
  if (typeof wordCount === "number" && wordCount > 0) {
    return Math.max(1, Math.round(wordCount / 200));
  }
  return 3;
}

function formatDate(dateString?: string | null): string {
  if (!dateString) return "Draft";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function BlogCatalog({ posts, categories }: BlogCatalogProps) {
  const [filter, setFilter] = useState<string>("All");
  const [search, setSearch] = useState<string>("");

  const categoryNames = useMemo(() => {
    const names = new Set<string>(["All"]);
    categories.forEach((cat) => {
      if (cat.title) names.add(cat.title);
    });
    posts.forEach((post) => {
      if (post.category?.title) names.add(post.category.title);
    });
    return Array.from(names);
  }, [categories, posts]);

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      const catTitle = post.category?.title || "General";
      const matchesCategory = filter === "All" || catTitle === filter;
      if (!matchesCategory) return false;
      if (!q) return true;
      const inTitle = (post.title || "").toLowerCase().includes(q);
      const inExcerpt = (post.excerpt || "").toLowerCase().includes(q);
      const inTags = (post.tags || []).some((t) => t.toLowerCase().includes(q));
      return inTitle || inExcerpt || inTags;
    });
  }, [posts, filter, search]);

  const showFeatured =
    filter === "All" && !search.trim() && filteredPosts.some((p) => p.featured);
  const featuredPost = showFeatured
    ? filteredPosts.find((p) => p.featured) || null
    : null;
  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p._id !== featuredPost._id)
    : filteredPosts;
  const hasAnyGridImages = gridPosts.some((p) => Boolean(p.mainImage?.asset));

  return (
    <div className="flex flex-col gap-10">
      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-outline-variant pb-6">
        <div className="flex flex-wrap gap-2">
          {categoryNames.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded border transition-colors cursor-pointer ${
                filter === cat
                  ? "bg-primary text-white border-primary"
                  : "bg-surface-container/80 border-outline hover:bg-surface-container-high/95 text-secondary backdrop-blur-sm"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles, LOD, Revit..."
            aria-label="Search blog articles"
            className="w-full px-3.5 py-2 text-xs font-mono bg-surface-container-lowest border border-outline-variant rounded text-on-surface placeholder:text-secondary/60 focus:outline-none focus:border-electric-blue transition-colors"
          />
        </div>
      </div>

      {/* Empty state */}
      {filteredPosts.length === 0 && (
        <div className="bg-surface-container-lowest/90 border border-outline-variant rounded-lg py-20 px-6 text-center flex flex-col items-center gap-3">
          <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-secondary bg-surface-container border border-outline-variant rounded">
            0 Matching Articles
          </span>
          <p className="text-sm text-on-surface-variant max-w-md">
            {posts.length === 0
              ? "No published articles yet. Publish a post in Sanity Studio to see it live here."
              : "No articles match your selected category or search query."}
          </p>
          {(filter !== "All" || search) && (
            <button
              type="button"
              onClick={() => {
                setFilter("All");
                setSearch("");
              }}
              className="mt-2 px-4 py-2 text-xs font-mono uppercase tracking-wider border border-outline text-on-surface bg-surface hover:bg-surface-container-high rounded transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}

      {/* Featured Article Card */}
      {featuredPost && featuredPost.slug && (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant hover:border-electric-blue transition-colors duration-300 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-7 bg-surface-container flex items-center justify-center border-b lg:border-b-0 lg:border-r border-outline-variant overflow-hidden">
            {featuredPost.mainImage?.asset ? (
              <div className="w-full aspect-[2/1] overflow-hidden bg-surface-container">
                <SanityImage
                  value={featuredPost.mainImage}
                  alt={featuredPost.mainImage.alt || featuredPost.title || ""}
                  width={1080}
                  height={540}
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            ) : (
              <div className="w-full aspect-[2/1] flex flex-col items-center justify-center p-8 bg-[#10141d] text-slate-300 relative">
                <div
                  className="absolute inset-0 opacity-15"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #4a88ff 1px, transparent 1px), linear-gradient(to bottom, #4a88ff 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
                <span className="relative z-10 text-[10px] font-mono uppercase tracking-widest text-electric-blue border border-electric-blue/30 bg-electric-blue/10 px-2.5 py-1 rounded">
                  Featured Technical Brief
                </span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 rounded">
                    Featured
                  </span>
                  <span className="text-[10px] font-mono text-electric-blue uppercase tracking-wider">
                    {featuredPost.category?.title || "General"}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-secondary uppercase">
                  {formatDate(featuredPost.publishedAt)} ·{" "}
                  {estimateReadTime(
                    featuredPost.readTime,
                    featuredPost.wordCount
                  )}{" "}
                  MIN READ
                </span>
              </div>

              <h2 className="text-2xl sm:text-[28px] font-bold text-on-surface group-hover:text-primary transition-colors leading-snug">
                {featuredPost.title}
              </h2>

              <p className="text-sm text-on-surface-variant leading-relaxed">
                {featuredPost.excerpt}
              </p>

              {featuredPost.tags && featuredPost.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {featuredPost.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[10px] font-mono bg-surface-container border border-outline-variant/70 text-secondary rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-outline-variant pt-4 flex items-center justify-between text-[11px] font-mono">
              <span className="text-secondary uppercase">
                BY {(featuredPost.author?.name || "Planora Team").toUpperCase()}
              </span>
              <span className="text-primary group-hover:text-electric-blue transition-colors uppercase tracking-wider">
                Read Article &rarr;
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Blog Post Grid */}
      {gridPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {gridPosts.map((post) => {
            const href = post.slug ? `/blog/${post.slug}` : "/blog";
            const mins = estimateReadTime(post.readTime, post.wordCount);

            return (
              <article
                key={post._id}
                className="group bg-surface-container-lowest/90 backdrop-blur-sm border border-outline-variant hover:border-electric-blue transition-colors duration-300 rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <Link href={href} className="flex flex-col flex-1">
                  {post.mainImage?.asset ? (
                    <div className="w-full aspect-[2/1] bg-surface-container border-b border-outline-variant overflow-hidden">
                      <SanityImage
                        value={post.mainImage}
                        alt={post.mainImage.alt || post.title || ""}
                        width={1080}
                        height={540}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  ) : hasAnyGridImages ? (
                    <div className="w-full aspect-[2/1] bg-[#10141d] border-b border-outline-variant overflow-hidden relative flex items-center justify-center p-6">
                      <div
                        className="absolute inset-0 opacity-15"
                        style={{
                          backgroundImage:
                            "linear-gradient(to right, #4a88ff 1px, transparent 1px), linear-gradient(to bottom, #4a88ff 1px, transparent 1px)",
                          backgroundSize: "20px 20px",
                        }}
                      />
                      <span className="relative z-10 text-[10px] font-mono uppercase tracking-widest text-electric-blue border border-electric-blue/30 bg-electric-blue/10 px-2.5 py-1 rounded">
                        {post.category?.title || "Technical Brief"}
                      </span>
                    </div>
                  ) : null}

                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-electric-blue uppercase tracking-wider">
                        {post.category?.title || "General"}
                      </span>
                      <span className="text-[10px] font-mono text-secondary uppercase">
                        {formatDate(post.publishedAt)} · {mins} MIN
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-on-surface group-hover:text-primary transition-colors leading-snug">
                      {post.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-[10px] font-mono bg-surface-container border border-outline-variant/60 text-secondary rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>

                <div className="px-6 py-4 border-t border-outline-variant flex items-center justify-between text-[11px] font-mono">
                  <span className="text-secondary uppercase">
                    BY {(post.author?.name || "Planora Team").toUpperCase()}
                  </span>
                  <Link
                    href={href}
                    className="text-primary group-hover:text-electric-blue transition-colors uppercase tracking-wider"
                  >
                    Read Article &rarr;
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
