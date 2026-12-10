import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/config/site";
import { landingPages } from "@/content/landing";
import { getProductsFor } from "@/content/products";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { ArrowIcon } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/home/ServiceIcon";
import { QuickCampaignForm } from "@/components/forms/QuickCampaignForm";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: {
    absolute: "All Lead Generation Industries & Campaigns | Westlink",
  },
  description:
    "Browse every US B2B lead generation, pay-per-call, and live transfer campaign we run across Insurance, Home Services, Debt Relief, Legal Intake, and Publisher Partnerships.",
  alternates: { canonical: "/industries" },
  openGraph: {
    title: "All Lead Generation Industries & Campaigns | Westlink",
    description:
      "Complete directory of Westlink Solution's US insurance, home services, debt relief, legal intake, pay-per-call, live transfer, and publisher programs.",
    url: "/industries",
  },
};

function structuredData() {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/industries`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "All Lead Generation Industries & Campaigns | Westlink Solution",
        isPartOf: { "@id": `${siteUrl}/#website` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Industries & Campaigns", item: url },
        ],
      },
    ],
  };
}

export default function IndustriesDirectoryPage() {
  const verticalHubs = landingPages.filter((p) => Boolean(p.industry));
  const formatHubs = landingPages.filter((p) => !p.industry);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }}
      />

      <header className="relative overflow-hidden border-b border-line bg-white">
        <AnimatedGridPattern numSquares={20} maxOpacity={0.16} className="[mask-image:radial-gradient(650px_circle_at_80%_30%,white,transparent)]" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-teal-100/70 blur-3xl" aria-hidden="true" />
        <div className="container-x relative py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-ink-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-teal-700">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-navy">
                Industries &amp; Campaigns
              </li>
            </ol>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
            <span className="h-px w-6 bg-teal" aria-hidden="true" />
            Campaign directory
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-navy sm:text-5xl">
            Every US vertical, sub-campaign, and call format we run.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Select your specific vertical or delivery model below to see screening questions, format comparisons,
            compliance checks, and campaign quote options.
          </p>
        </div>
      </header>

      {/* Delivery formats & publisher partnerships */}
      <section className="border-b border-line bg-canvas py-12 sm:py-16" aria-labelledby="formats-dir">
        <div className="container-x">
          <h2 id="formats-dir" className="text-xs font-extrabold uppercase tracking-[0.18em] text-ink-subtle">
            By delivery format &amp; partnership model
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {formatHubs.map((hub) => (
              <li key={hub.slug}>
                <Link
                  href={`/${hub.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-teal/50 hover:shadow-card-hover"
                >
                  <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-teal-700">{hub.eyebrow}</p>
                  <h3 className="mt-2 text-lg font-extrabold text-navy group-hover:text-teal-700">{hub.h1}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted line-clamp-2">{hub.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-teal-700">
                    View program
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Every vertical hub + all sub-vertical pages */}
      <div className="divide-y divide-line">
        {verticalHubs.map((hub) => {
          const items = getProductsFor(hub.slug);
          return (
            <section key={hub.slug} className="bg-white py-14 sm:py-16" aria-labelledby={`hub-${hub.slug}`}>
              <div className="container-x">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">{hub.eyebrow}</p>
                    <h2 id={`hub-${hub.slug}`} className="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
                      {hub.eyebrow} ({items.length} dedicated campaigns)
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{hub.description}</p>
                  </div>
                  <Link
                    href={`/${hub.slug}`}
                    className="inline-flex flex-none items-center gap-1.5 text-sm font-bold text-teal-700 hover:underline"
                  >
                    Open {hub.eyebrow.toLowerCase()} hub
                    <ArrowIcon className="h-4 w-4" />
                  </Link>
                </div>

                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/${p.parent}/${p.slug}`}
                        className="group flex h-full flex-col rounded-2xl border border-line bg-canvas p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-teal/50 hover:bg-white hover:shadow-card-hover"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-navy text-amber transition-colors group-hover:bg-teal group-hover:text-white">
                            <ServiceIcon name={p.icon} className="h-5 w-5" />
                          </span>
                          <span className="rounded-full border border-teal/30 bg-teal-50 px-2.5 py-0.5 text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-teal-700">
                            {p.badge}
                          </span>
                        </div>
                        <h3 className="mt-4 text-base font-extrabold text-navy group-hover:text-teal-700">{p.name}</h3>
                        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-muted line-clamp-2">{p.description}</p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-teal-700">
                          See campaign details
                          <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>

      <QuickCampaignForm
        campaignLabel="Multi-vertical B2B campaign"
        heading="Need a custom campaign or vertical not listed above?"
      />

      <CtaBand />
    </>
  );
}
