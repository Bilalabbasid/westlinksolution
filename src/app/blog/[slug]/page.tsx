import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSiteUrl, siteConfig } from "@/config/site";
import { formatPostDate, getPost, getPosts } from "@/content/blog";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { LegalToc } from "@/components/layout/LegalToc";
import { OpenOnboardingButton } from "@/components/forms/OpenOnboardingButton";
import { QuickCampaignForm } from "@/components/forms/QuickCampaignForm";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/home/CtaBand";

interface Params {
  slug: string;
}

export function generateStaticParams(): Params[] {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };
  const fullTitle = post.seoTitle
    ? post.seoTitle.includes(siteConfig.shortName)
      ? post.seoTitle
      : `${post.seoTitle} | ${siteConfig.shortName}`
    : post.title;
  return {
    title: post.seoTitle ? { absolute: fullTitle } : post.title,
    description: metaDescription(post.description),
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.seoTitle ?? post.title,
      description: metaDescription(post.description),
      url: `/blog/${post.slug}`,
      publishedTime: `${post.publishedAt}T00:00:00Z`,
      modifiedTime: `${post.updatedAt}T00:00:00Z`,
      authors: [siteConfig.brandName],
    },
  };
}

/** Trim to <= 160 chars at a clean sentence or word boundary without splitting on abbreviations like "vs.". */
function metaDescription(text: string): string {
  if (text.length <= 160) return text;
  const sentences = text.split(/(?<!\bvs)(?<!\be\.g)(?<!\bi\.e)(?<=\.)\s+/i);
  if (sentences[0] && sentences[0].length >= 90 && sentences[0].length <= 160) {
    return sentences[0];
  }
  return text.slice(0, 157).replace(/\s+\S*$/, "") + "…";
}

function structuredData(slug: string) {
  const post = getPost(slug);
  if (!post) return null;
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        keywords: post.keywords.join(", "),
        datePublished: `${post.publishedAt}T00:00:00Z`,
        dateModified: `${post.updatedAt}T00:00:00Z`,
        inLanguage: "en-US",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image: `${siteUrl}/opengraph-image`,
        author: { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: siteConfig.brandName },
        publisher: {
          "@type": "Organization",
          "@id": `${siteUrl}/#organization`,
          name: siteConfig.brandName,
          logo: { "@type": "ImageObject", url: `${siteUrl}/apple-icon`, width: 180, height: 180 },
        },
        isPartOf: { "@type": "Blog", "@id": `${siteUrl}/blog#blog`, name: `${siteConfig.brandName} Blog` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}

/**
 * Every real post is prerendered from generateStaticParams. The slug is read at
 * the top of the page (not inside Suspense) so an unknown slug returns a true
 * 404 status instead of a streamed not-found page with a 200, which search
 * engines would treat as a soft 404. `instant = false` is the documented
 * opt-out for that trade-off.
 */
export const instant = false;

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const allOther = getPosts().filter((p) => p.slug !== post.slug);
  const sameCategory = allOther.filter((p) => p.category === post.category);
  const differentCategory = allOther.filter((p) => p.category !== post.category);
  const others = [...sameCategory, ...differentCategory].slice(0, 6);
  const Body = post.body;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(post.slug)).replace(/</g, "\\u003c") }}
      />
      <article>
        <header className="relative overflow-hidden border-b border-line bg-white">
          <AnimatedGridPattern numSquares={18} maxOpacity={0.16} className="[mask-image:radial-gradient(600px_circle_at_80%_40%,white,transparent)]" />
          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-teal-100/70 blur-3xl" aria-hidden="true" />
          <div className="container-x relative py-12 sm:py-16">
            <nav aria-label="Breadcrumb" className="text-sm font-semibold text-ink-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-teal-700">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog" className="hover:text-teal-700">
                    Blog
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-navy">
                  {post.category}
                </li>
              </ol>
            </nav>
            <h1 className="mt-6 max-w-4xl text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-navy sm:text-5xl lg:text-[3.4rem]">
              {post.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">{post.description}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-ink-muted">
              <Link href="/about#editorial-standards" className="text-navy underline decoration-teal/50 underline-offset-2 hover:text-teal-700">
                {siteConfig.brandName} Editorial &amp; Partnerships Team
              </Link>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>Published {formatPostDate(post.publishedAt)}</time>
              {post.updatedAt !== post.publishedAt ? (
                <>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.updatedAt} className="text-teal-700">
                    Updated {formatPostDate(post.updatedAt)}
                  </time>
                </>
              ) : null}
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
            </p>
          </div>
        </header>

        <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
          <div className="min-w-0 max-w-3xl">
            <aside className="rounded-2xl border border-teal/30 bg-teal-50 p-6" aria-labelledby="takeaways-title">
              <p id="takeaways-title" className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
                Key takeaways
              </p>
              <ul className="mt-3 space-y-2.5">
                {post.takeaways.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-navy">
                    <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-teal" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </aside>

            <div id="post-body" className="prose-post mt-10">
              <Body />
            </div>

            <aside className="mt-10 rounded-2xl border border-line bg-canvas p-5 text-xs leading-relaxed text-ink-muted" aria-label="Editorial review and disclaimer">
              <p className="font-extrabold uppercase tracking-[0.16em] text-navy">
                Editorial &amp; compliance review
              </p>
              <p className="mt-1.5">
                Authored and maintained by the{" "}
                <Link href="/about#editorial-standards" className="font-bold text-teal-700 hover:underline">
                  {siteConfig.brandName} Editorial &amp; Partnerships Team
                </Link>{" "}
                ({siteConfig.operatorLegalName}) · Last reviewed{" "}
                <time dateTime={post.updatedAt} className="font-semibold text-navy">
                  {formatPostDate(post.updatedAt)}
                </time>
                . Regulatory summaries reference primary federal rules (CMS, FCC, FTC, eCFR) for general educational and
                operational planning only — not legal advice. Always verify campaign requirements with qualified legal
                counsel.{" "}
                <Link href="/compliance" className="font-bold text-teal-700 hover:underline">
                  View our compliance standards →
                </Link>
              </p>
            </aside>

            <div className="mt-8 rounded-2xl border border-line bg-card p-6 shadow-card sm:p-8">
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">Talk it through</p>
              <p className="mt-2 text-lg font-extrabold tracking-tight text-navy">Not sure which format fits your team?</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Tell us what you sell, which states you serve, and how your phones are staffed. We will say which format we
                would start with and why, with no obligation.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="#request-quote" variant="primary" className="justify-center">
                  Request a campaign quote
                  <ArrowIcon className="h-4 w-4" />
                </ButtonLink>
                <OpenOnboardingButton variant="secondary" verticals={post.verticals} className="justify-center">
                  {siteConfig.cta.primary}
                </OpenOnboardingButton>
              </div>
            </div>
          </div>

          <aside className="order-first lg:order-none">
            <div className="lg:sticky lg:top-24">
              <LegalToc containerId="post-body" />
            </div>
          </aside>
        </div>

        <QuickCampaignForm
          campaignLabel={post.campaignLabel ?? "Lead campaign"}
          defaultFormat={post.defaultFormat ?? "Live transfers"}
        />

        {others.length > 0 ? (
          <section className="container-x py-12 sm:py-16" aria-labelledby="more-posts">
            <h2 id="more-posts" className="text-xl font-extrabold tracking-tight text-navy">
              More guides
            </h2>
            <ul className="mt-5 grid gap-5 md:grid-cols-3">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="block h-full rounded-card border border-line bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-teal/40">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">{p.category}</p>
                    <p className="mt-3 font-extrabold leading-snug text-navy">{p.title}</p>
                    <p className="mt-3 text-xs font-semibold text-ink-subtle">{formatPostDate(p.publishedAt)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
      <CtaBand />
    </>
  );
}
