import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl, siteConfig } from "@/config/site";
import { partnershipSteps } from "@/content/steps";
import { challenges } from "@/content/challenges";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { OpenOnboardingButton } from "@/components/forms/OpenOnboardingButton";
import { QuickCampaignForm } from "@/components/forms/QuickCampaignForm";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: {
    absolute: "How Partnership Works: Campaign Specs & Launch | Westlink",
  },
  description:
    "Four clear steps from first conversation to live US calls and leads: written screening specs, territory filters, return rules, test launch, and weekly reviews.",
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    title: "How Partnership Works: Campaign Specs & Launch | Westlink",
    description:
      "See how Westlink Solution scopes, writes, launches, and optimizes lead generation, pay-per-call, and live transfer campaigns.",
    url: "/how-it-works",
  },
};

const SPEC_CHECKLIST = [
  "Target vertical, sub-products, and approved states or ZIP code lists",
  "Delivery format: real-time web leads (CRM/webhook), inbound pay-per-call, or warm live transfers",
  "Exact screening questions, age/eligibility rules, and automatic disqualifiers",
  "Operating hours, time zones, daily caps, and simultaneous call concurrency limits",
  "Billable duration thresholds, duplicate caller windows, and written return/credit reasons",
  "Consent disclosure records, call-recording retention, and compliance review sign-off",
];

function structuredData() {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/how-it-works`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "How Partnership Works | Westlink Solution",
        isPartOf: { "@id": `${siteUrl}/#website` },
        inLanguage: "en-US",
      },
      {
        "@type": "HowTo",
        name: "How to launch a B2B lead or call campaign with Westlink Solution",
        step: partnershipSteps.map((s, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: s.title,
          text: `${s.description} Outcome: ${s.outcome}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "How it works", item: url },
        ],
      },
    ],
  };
}

export default function HowItWorksPage() {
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
                How it works
              </li>
            </ol>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
            <span className="h-px w-6 bg-teal" aria-hidden="true" />
            Partnership process
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-navy sm:text-5xl">
            Four steps from first conversation to a running campaign.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            No guesswork and no surprise billing rules. Every stage ends with written criteria approved by your team
            before a single call or lead is routed.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#request-quote" variant="primary" size="lg" className="justify-center">
              Scope your campaign
              <ArrowIcon className="h-5 w-5" />
            </ButtonLink>
            <OpenOnboardingButton variant="secondary" size="lg" className="justify-center">
              {siteConfig.cta.primary}
            </OpenOnboardingButton>
          </div>
        </div>
      </header>

      <section className="py-14 sm:py-20" aria-labelledby="steps-heading">
        <div className="container-x">
          <h2 id="steps-heading" className="text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
            Launch timeline &amp; deliverables
          </h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {partnershipSteps.map((step, i) => (
              <li key={step.number} className="flex flex-col rounded-card border border-line bg-card p-6 shadow-card">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-teal bg-white text-sm font-extrabold text-teal-700">
                    {i + 1}
                  </span>
                  <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-ink-subtle">Step {step.number}</span>
                </div>
                <h3 className="mt-5 text-xl font-extrabold tracking-tight text-navy">{step.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">{step.description}</p>
                <p className="mt-5 rounded-xl bg-teal-50 px-3.5 py-2.5 text-sm font-semibold text-teal-700">
                  <span className="text-ink-subtle">Outcome: </span>
                  {step.outcome}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-white py-14 sm:py-20" aria-labelledby="spec-heading">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-start">
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">Written before launch</p>
            <h2 id="spec-heading" className="mt-3 text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
              What goes into your campaign specification
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Most lead-vendor disputes happen because return rules, concurrency caps, or disqualifiers were only
              discussed verbally. Every Westlink campaign runs from one approved spec sheet.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-bold text-teal-700">
              <Link href="/lead-cost-calculator" className="hover:underline">
                Calculate your break-even CPA →
              </Link>
              <Link href="/compliance" className="hover:underline">
                Review our compliance standards →
              </Link>
            </div>
          </div>
          <ul className="space-y-3">
            {SPEC_CHECKLIST.map((item, idx) => (
              <li key={item} className="flex gap-4 rounded-2xl border border-line bg-canvas p-4">
                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-teal text-xs font-extrabold text-white">
                  {idx + 1}
                </span>
                <span className="text-sm leading-relaxed text-navy">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy py-16 text-white sm:py-20" aria-labelledby="challenges-heading">
        <div className="container-x">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-amber">Challenges we solve</p>
          <h2 id="challenges-heading" className="mt-3 max-w-2xl text-balance text-2xl font-extrabold tracking-[-0.02em] sm:text-[2.1rem]">
            The problems buyers bring us, and how our process fixes them.
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {challenges.map((c, i) => (
              <li key={c.id} className="rounded-card border border-white/10 bg-white/[0.05] p-6">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-amber">Challenge</p>
                  <span className="text-xs font-extrabold tracking-[0.2em] text-white/40">0{i + 1}</span>
                </div>
                <h3 className="mt-2 text-xl font-extrabold tracking-tight">{c.challenge}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{c.detail}</p>
                <div className="mt-5 rounded-xl border border-white/10 bg-navy/60 p-4">
                  <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-100">Our approach</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">{c.approach}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuickCampaignForm
        campaignLabel="Custom B2B lead & call campaign"
        heading="Start step 1: share your criteria and target states."
      />

      <CtaBand />
    </>
  );
}
