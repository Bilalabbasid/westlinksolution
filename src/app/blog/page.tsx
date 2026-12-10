import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl, siteConfig } from "@/config/site";
import { formatPostDate, getPosts } from "@/content/blog";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: {
    absolute: "Insurance Lead Gen Guides: Medicare, ACA & Calls | Westlink",
  },
  description:
    "20 US industry guides covering Medicare T65 & CMS rules, Final Expense transfers, ACA 45 CFR § 155.220, Auto & Home calls, TCPA 2026 & publisher partnerships.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Insurance Lead Gen Guides: Medicare, ACA, Calls & TCPA | Westlink",
    description:
      "Industry guides for US insurance agencies, lead buyers, call centers, and traffic publishers: Medicare, Final Expense, ACA, Auto, Home, Mortgage Protection & compliance.",
    url: "/blog",
  },
};

const TOPIC_CLUSTERS = [
  { label: "Insurance Leads Hub", href: "/insurance-leads" },
  { label: "Medicare & T65", href: "/insurance-leads/medicare-leads" },
  { label: "Final Expense", href: "/insurance-leads/final-expense-leads" },
  { label: "ACA & Under-65 Health", href: "/insurance-leads/health-insurance-leads" },
  { label: "Auto Insurance", href: "/insurance-leads/auto-insurance-leads" },
  { label: "Home Insurance", href: "/insurance-leads/home-insurance-leads" },
  { label: "Life Insurance", href: "/insurance-leads/life-insurance-leads" },
  { label: "Mortgage Protection", href: "/insurance-leads/mortgage-protection-leads" },
  { label: "Pay-Per-Call", href: "/pay-per-call-leads" },
  { label: "Live Transfers", href: "/live-transfer-leads" },
  { label: "Publisher Partnerships", href: "/publisher-partnerships" },
  { label: "Break-Even CPA Calculator", href: "/lead-cost-calculator" },
];

function structuredData() {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/blog`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${url}#blog`,
        url,
        name: `${siteConfig.brandName} Blog`,
        description:
          "20 US industry guides covering Medicare T65 & CMS rules, Final Expense transfers, ACA 45 CFR § 155.220, Auto & Home calls, TCPA 2026 & publisher partnerships.",
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: url },
        ],
      },
    ],
  };
}

export default function BlogIndexPage() {
  const list = getPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    category: p.category,
    publishedLabel: formatPostDate(p.updatedAt),
    readingMinutes: p.readingMinutes,
    takeaways: p.takeaways,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }}
      />
      <header className="relative overflow-hidden border-b border-line bg-white">
        <AnimatedGridPattern numSquares={18} maxOpacity={0.16} className="[mask-image:radial-gradient(600px_circle_at_80%_40%,white,transparent)]" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-teal-100/70 blur-3xl" aria-hidden="true" />
        <div className="container-x relative py-14 sm:py-20">
          <p className="inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
            <span className="h-px w-6 bg-teal" aria-hidden="true" />
            {siteConfig.brandName} · Industry Knowledge Center
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-navy sm:text-5xl lg:text-6xl">
            Guides for US insurance lead buyers, agencies &amp; traffic publishers.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Plain-language playbooks on Medicare, Final Expense, ACA / Obamacare, Auto, Home, Life, Mortgage Protection,
            pay-per-call, warm transfers, 2026 CMS/TCPA compliance, and publisher monetization. No hype and no invented
            numbers.
          </p>
          <div className="mt-8">
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-ink-subtle">Explore vertical &amp; format hubs</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {TOPIC_CLUSTERS.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3.5 py-1.5 text-xs font-bold text-navy transition-colors hover:border-teal hover:bg-teal-50 hover:text-teal-700"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <BlogExplorer posts={list} />

      <CtaBand />
    </>
  );
}
