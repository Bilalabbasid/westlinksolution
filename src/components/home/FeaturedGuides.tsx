import Link from "next/link";
import { formatPostDate, getPost, getPosts, type BlogPost } from "@/content/blog";
import { ArrowIcon } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CURATED_SLUGS = [
  "how-does-insurance-lead-generation-work",
  "how-to-generate-compliant-medicare-leads",
  "aca-health-insurance-lead-generation-and-live-transfers",
  "final-expense-live-transfer-calls-explained",
  "tcpa-consent-for-lead-buyers-2026",
  "how-to-become-an-insurance-lead-generation-publisher",
];

/**
 * Surfaces flagship buyer, compliance, and publisher guides plus the interactive
 * CPA calculator directly on the home page for both users and search crawlers.
 */
export function FeaturedGuides() {
  const curated = CURATED_SLUGS.map((s) => getPost(s)).filter((p): p is BlogPost => Boolean(p));
  const topPosts = curated.length >= 6 ? curated : getPosts().slice(0, 6);

  return (
    <section id="guides" className="scroll-mt-24 py-20 sm:py-24" aria-labelledby="guides-title">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="guides-title"
            eyebrow="Industry guides & tools"
            title="Plain-language guides for insurance agencies, call buyers & publishers."
            description="Practical breakdowns on Medicare TPMO & T65, Final Expense transfers, ACA 45 CFR § 155.220, TCPA 2026 (FCC 26-67), and break-even CPA math."
          />
          <div className="flex flex-wrap gap-3 md:pb-1">
            <Link
              href="/lead-cost-calculator"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber/60 bg-amber-50 px-4 py-2 text-sm font-extrabold text-navy transition-colors hover:border-teal hover:bg-teal-50 hover:text-teal-700"
            >
              Lead Cost &amp; CPA Calculator
              <ArrowIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/publisher-partnerships"
              className="inline-flex items-center gap-1.5 rounded-full border border-teal/40 bg-teal-50 px-4 py-2 text-sm font-extrabold text-teal-700 transition-colors hover:border-navy hover:bg-navy hover:text-white"
            >
              For Publishers
              <ArrowIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 py-2 text-sm font-bold text-teal-700 hover:underline"
            >
              All 20 guides
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {topPosts.map((post, i) => (
            <Reveal key={post.slug} as="li" delay={i * 60}>
              <Link
                href={`/blog/${post.slug}`}
                className="card-sheen group flex h-full flex-col rounded-card border border-line bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card-hover"
              >
                <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-teal-700">
                  {post.category}
                </p>
                <h3 className="mt-3 text-base font-extrabold leading-snug tracking-tight text-navy group-hover:text-teal-700">
                  {post.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted line-clamp-3">
                  {post.description}
                </p>
                <p className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs font-semibold text-ink-subtle">
                  <span>
                    {formatPostDate(post.updatedAt)} · {post.readingMinutes} min read
                  </span>
                  <span className="font-bold text-teal-700" aria-hidden="true">
                    →
                  </span>
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
