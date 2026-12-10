import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/site";
import { getPosts } from "@/content/blog";
import { landingPages } from "@/content/landing";
import { products } from "@/content/products";

const SITE_UPDATED = new Date("2026-12-11T00:00:00Z");
const LEGAL_UPDATED = new Date("2026-10-11T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const posts = getPosts();
  const latestPost = posts[0] ? new Date(`${posts[0].updatedAt}T00:00:00Z`) : SITE_UPDATED;
  return [
    { url: `${base}/`, lastModified: SITE_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/industries`, lastModified: SITE_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    ...landingPages.map((p) => ({
      url: `${base}/${p.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...products.map((p) => ({
      url: `${base}/${p.parent}/${p.slug}`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    { url: `${base}/lead-cost-calculator`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/how-it-works`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/compliance`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/faq`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/contact`, lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(`${p.updatedAt}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    { url: `${base}/terms`, lastModified: LEGAL_UPDATED, changeFrequency: "yearly" as const, priority: 0.2 },
    { url: `${base}/privacy`, lastModified: LEGAL_UPDATED, changeFrequency: "yearly" as const, priority: 0.2 },
    { url: `${base}/california-privacy`, lastModified: LEGAL_UPDATED, changeFrequency: "yearly" as const, priority: 0.2 },
  ];
}
