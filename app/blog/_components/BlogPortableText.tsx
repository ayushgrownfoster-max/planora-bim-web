import React from "react";
import Link from "next/link";
import { PortableText, stegaClean, type PortableTextComponents } from "next-sanity";
import { SanityImage, type SanityImageValue } from "./SanityImage";

interface CalloutValue {
  _key: string;
  tone?: string | null;
  title?: string | null;
  content?: string | null;
}

interface CodeSnippetValue {
  _key: string;
  filename?: string | null;
  language?: string | null;
  code?: string | null;
}

interface SpecTableValue {
  _key: string;
  title?: string | null;
  rows?: Array<{
    _key: string;
    label?: string | null;
    value?: string | null;
  }> | null;
}

interface PteImageValue {
  _key: string;
  image?: SanityImageValue | null;
  alt?: string | null;
  caption?: string | null;
}

const CALLOUT_STYLES: Record<
  string,
  { badge: string; border: string; bg: string; label: string }
> = {
  note: {
    badge: "text-primary bg-primary/10 border-primary/25",
    border: "border-primary/40",
    bg: "bg-surface-container-low/80",
    label: "TECHNICAL NOTE",
  },
  tip: {
    badge: "text-emerald-700 bg-emerald-500/10 border-emerald-500/30",
    border: "border-emerald-500/40",
    bg: "bg-emerald-500/[0.04]",
    label: "BEST PRACTICE",
  },
  warning: {
    badge: "text-[#9A4100] bg-[#9A4100]/10 border-[#9A4100]/30",
    border: "border-[#9A4100]/40",
    bg: "bg-[#9A4100]/[0.04]",
    label: "CLASH / WARNING",
  },
  spec: {
    badge: "text-electric-blue bg-electric-blue/10 border-electric-blue/30",
    border: "border-electric-blue/40",
    bg: "bg-surface-container/60",
    label: "SPECIFICATION",
  },
};

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="mt-10 mb-4 text-2xl sm:text-[26px] font-bold tracking-tight text-on-surface border-b border-outline-variant/60 pb-2.5">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 mb-3 text-lg sm:text-xl font-semibold tracking-tight text-on-surface">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-6 mb-2 text-base font-semibold text-on-surface">
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p className="mb-5 text-[16px] leading-[1.75] text-on-surface-variant">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-electric-blue bg-surface-container-low/80 px-5 py-4 rounded-r text-on-surface text-[15px] leading-relaxed italic">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-5 ml-5 list-disc space-y-2 text-[16px] leading-[1.7] text-on-surface-variant marker:text-primary">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-5 ml-5 list-decimal space-y-2 text-[16px] leading-[1.7] text-on-surface-variant marker:font-mono marker:text-xs marker:text-primary">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-1">{children}</li>,
    number: ({ children }) => <li className="pl-1">{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-on-surface">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => (
      <span className="underline underline-offset-4">{children}</span>
    ),
    "strike-through": ({ children }) => (
      <span className="line-through opacity-75">{children}</span>
    ),
    code: ({ children }) => (
      <code className="px-1.5 py-0.5 text-[13px] font-mono bg-surface-container text-primary border border-outline-variant/60 rounded">
        {children}
      </code>
    ),
    highlight: ({ children }) => (
      <mark className="bg-primary/10 text-primary px-1 py-0.5 rounded font-medium">
        {children}
      </mark>
    ),
    link: ({ children, value }) => {
      const href = value?.href || "#";
      const openInNewTab = Boolean(value?.openInNewTab);
      const isExternal = href.startsWith("http");
      if (!isExternal && href.startsWith("/")) {
        return (
          <Link
            href={href}
            className="text-primary hover:text-electric-blue underline underline-offset-4 decoration-primary/40 hover:decoration-electric-blue transition-colors"
          >
            {children}
          </Link>
        );
      }
      return (
        <a
          href={href}
          target={openInNewTab ? "_blank" : undefined}
          rel={openInNewTab ? "noopener noreferrer" : undefined}
          className="text-primary hover:text-electric-blue underline underline-offset-4 decoration-primary/40 hover:decoration-electric-blue transition-colors"
        >
          {children}
        </a>
      );
    },
    internalPostLink: ({ children, value }) => {
      const slug = value?.slug;
      if (!slug) return <span>{children}</span>;
      return (
        <Link
          href={`/blog/${slug}`}
          className="text-primary hover:text-electric-blue underline underline-offset-4 decoration-primary/40 hover:decoration-electric-blue transition-colors"
        >
          {children}
        </Link>
      );
    },
  },
  types: {
    pteImage: ({ value }: { value: PteImageValue }) => {
      if (!value?.image?.asset) return null;
      return (
        <figure className="my-8 rounded-lg border border-outline-variant bg-surface-container-lowest overflow-hidden">
          <div className="bg-surface-container">
            <SanityImage
              value={value.image}
              alt={value.alt || value.caption || ""}
              width={1080}
              className="w-full h-auto object-cover"
            />
          </div>
          {(value.caption || value.alt) && (
            <figcaption className="px-4 py-2.5 border-t border-outline-variant bg-surface-container-low/60 text-[11px] font-mono text-secondary flex items-center justify-between gap-4">
              <span>{value.caption || value.alt}</span>
              <span className="text-[10px] uppercase tracking-wider opacity-60">
                FIG
              </span>
            </figcaption>
          )}
        </figure>
      );
    },
    callout: ({ value }: { value: CalloutValue }) => {
      const cleanTone = stegaClean(value.tone || "note");
      const style = CALLOUT_STYLES[cleanTone] || CALLOUT_STYLES.note;
      return (
        <aside
          className={`my-7 rounded-lg border ${style.border} ${style.bg} p-5 flex flex-col gap-2`}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded border ${style.badge}`}
            >
              {style.label}
            </span>
            {value.title && (
              <h4 className="text-sm font-bold text-on-surface">
                {value.title}
              </h4>
            )}
          </div>
          {value.content && (
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {value.content}
            </p>
          )}
        </aside>
      );
    },
    codeSnippet: ({ value }: { value: CodeSnippetValue }) => {
      if (!value?.code) return null;
      const language = stegaClean(value.language || "text");
      return (
        <div className="my-7 rounded-lg border border-outline-variant overflow-hidden bg-[#10141d]">
          <div className="px-4 py-2.5 border-b border-white/10 bg-[#151b28] flex items-center justify-between text-[11px] font-mono">
            <span className="text-slate-200">
              {value.filename || "snippet"}
            </span>
            <span className="text-electric-blue uppercase tracking-wider text-[10px]">
              {language}
            </span>
          </div>
          <pre className="p-4 overflow-x-auto text-[13px] font-mono leading-relaxed text-slate-200">
            <code>{value.code}</code>
          </pre>
        </div>
      );
    },
    specTable: ({ value }: { value: SpecTableValue }) => {
      if (!value?.rows?.length) return null;
      return (
        <div className="my-8 rounded-lg border border-outline-variant bg-surface-container-lowest overflow-hidden">
          {value.title && (
            <div className="px-4 py-3 border-b border-outline-variant bg-surface-container-low flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider font-semibold text-on-surface">
                {value.title}
              </span>
              <span className="text-[10px] font-mono text-secondary uppercase">
                SPEC TABLE
              </span>
            </div>
          )}
          <div className="divide-y divide-outline-variant/60">
            {value.rows.map((row) => (
              <div
                key={row._key}
                className="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-secondary sm:col-span-1 flex items-center">
                  {row.label}
                </span>
                <span className="text-on-surface font-medium sm:col-span-2">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    },
  },
};

export function BlogPortableText({
  value,
}: {
  value: unknown;
}) {
  if (!Array.isArray(value) || value.length === 0) {
    return null;
  }

  return (
    <div className="max-w-none">
      <PortableText value={value} components={components} />
    </div>
  );
}
