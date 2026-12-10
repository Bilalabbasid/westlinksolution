"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowIcon } from "@/components/ui/Button";

export interface BlogCardSummary {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedLabel: string;
  readingMinutes: number;
  takeaways: string[];
}

interface BlogExplorerProps {
  posts: BlogCardSummary[];
}

export function BlogExplorer({ posts }: BlogExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const p of posts) {
      if (!seen.has(p.category)) {
        seen.add(p.category);
        list.push(p.category);
      }
    }
    return ["All", ...list];
  }, [posts]);

  const filtered = useMemo(
    () => (selectedCategory === "All" ? posts : posts.filter((p) => p.category === selectedCategory)),
    [posts, selectedCategory],
  );

  const [featured, ...rest] = filtered;

  return (
    <section className="container-x py-10 sm:py-14" aria-labelledby="posts-title">
      <div className="flex flex-col gap-4 border-b border-line pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="posts-title" className="text-xs font-extrabold uppercase tracking-[0.18em] text-ink-subtle">
            Browse {posts.length} industry guides by topic
          </h2>
          <p className="text-xs font-semibold text-ink-muted">
            Showing {filtered.length} {filtered.length === 1 ? "guide" : "guides"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter guides by category">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-line-strong bg-white text-navy hover:border-teal hover:text-teal-700"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {featured ? (
        <div className="mt-8">
          <Link
            href={`/blog/${featured.slug}`}
            className="card-sheen group relative block overflow-hidden rounded-[2rem] border border-line bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card-hover sm:p-10"
          >
            <span
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br from-teal/15 to-transparent transition-transform duration-500 group-hover:scale-125"
              aria-hidden="true"
            />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
              <div>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
                  <span>{featured.category}</span>
                  <span className="text-ink-subtle" aria-hidden="true">
                    ·
                  </span>
                  <span className="normal-case tracking-normal text-ink-subtle">
                    {featured.publishedLabel} · {featured.readingMinutes} min read
                  </span>
                </p>
                <h3 className="mt-4 text-balance text-2xl font-extrabold leading-[1.12] tracking-[-0.03em] text-navy group-hover:text-teal-700 sm:text-[2.1rem]">
                  {featured.title}
                </h3>
                <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">{featured.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold text-teal-700">
                  Read the guide
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
              <div className="rounded-2xl border border-line bg-canvas p-5">
                <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-ink-subtle">In this guide</p>
                <ul className="mt-3 space-y-2.5">
                  {featured.takeaways.slice(0, 3).map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-500">
                      <span className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-teal" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Link>
        </div>
      ) : null}

      {rest.length > 0 ? (
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="card-sheen group flex h-full flex-col rounded-card border border-line bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card-hover"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">{post.category}</p>
                <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight text-navy group-hover:text-teal-700">
                  {post.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">{post.description}</p>
                <p className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs font-semibold text-ink-subtle">
                  <span>
                    {post.publishedLabel} · {post.readingMinutes} min read
                  </span>
                  <span className="font-bold text-teal-700" aria-hidden="true">
                    →
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
