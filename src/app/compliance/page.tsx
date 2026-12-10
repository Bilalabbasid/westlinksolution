import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl, siteConfig } from "@/config/site";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { QuickCampaignForm } from "@/components/forms/QuickCampaignForm";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: {
    absolute: "Lead Compliance Standards: TCPA, CMS TPMO & ACA | Westlink",
  },
  description:
    "How Westlink documents consent, call disclosures & lead sourcing across TCPA (FCC 26-67), CMS Medicare TPMO, ACA 45 CFR § 155.220 & FTC TSR.",
  alternates: { canonical: "/compliance" },
  openGraph: {
    title: "Lead Compliance Standards: TCPA, CMS TPMO & ACA | Westlink",
    description:
      "Transparent lead sourcing, consent documentation, and pre-launch compliance review practices for US insurance, home services, debt relief, and legal intake campaigns.",
    url: "/compliance",
  },
};

const FRAMEWORKS = [
  {
    badge: "FCC 26-67 · Effective Nov 25, 2026",
    title: "TCPA Consent & Opt-Out Documentation",
    body: "Every web lead carries timestamped source attribution and verbatim disclosure wording (plus session certificates where configured). Campaigns align with FCC 26-67 revocation mechanics separating informational vs. marketing opt-outs.",
    href: "/blog/tcpa-consent-for-lead-buyers-2026",
    linkLabel: "Read 2026 TCPA buyer & call center guide",
  },
  {
    badge: "CMS Medicare Advantage & Part D",
    title: "CMS TPMO 1:1 Data Sharing & Call Recording",
    body: "Medicare campaigns follow pre-approved non-advisory screening scripts, verbal TPMO disclaimers prior to plan discussions, Scope of Appointment documentation, and CMS call recording retention policies (6-year marketing/sales; 10-year enrollment attestation).",
    href: "/blog/how-to-generate-compliant-medicare-leads",
    linkLabel: "Read CMS Medicare compliance checklist",
  },
  {
    badge: "45 CFR § 155.220 · CMS / HHS",
    title: "ACA / Marketplace Active Consent & 10-Year Records",
    body: "Under-65 Marketplace workflows separate ACA inquiries from private health, avoid deceptive benefit-card claims, and support active verifiable consumer consent and application review documentation retained for 10 years.",
    href: "/blog/aca-health-insurance-lead-generation-and-live-transfers",
    linkLabel: "Read ACA 45 CFR § 155.220 guide",
  },
  {
    badge: "FTC TSR · 5-Year Recordkeeping",
    title: "FTC Telemarketing Sales Rule & B2B Honesty",
    body: "Scripts, consent logs, and disclosure templates are structured for 5-year recordkeeping lookbacks, transparent representation without government/lender impersonation, and strict counsel sign-off for debt relief and legal intake.",
    href: "/blog/debt-settlement-and-student-loan-live-transfers",
    linkLabel: "Read debt & TSR compliance guide",
  },
];

function structuredData() {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/compliance`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "Lead Compliance & Documentation Standards | Westlink Solution",
        isPartOf: { "@id": `${siteUrl}/#website` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Compliance", item: url },
        ],
      },
    ],
  };
}

export default function CompliancePage() {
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
                Compliance
              </li>
            </ol>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
            <span className="h-px w-6 bg-teal" aria-hidden="true" />
            Compliance &amp; sourcing transparency
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-navy sm:text-5xl">
            Documented consent and pre-launch compliance review on every campaign.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            We never make blanket “100% compliant” marketing promises. Instead, {siteConfig.brandName} gives your
            compliance team the actual landing-page consent text, screening scripts, source records, and call-recording
            configurations to review and approve before launch.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#request-quote" variant="primary" size="lg" className="justify-center">
              Request sample consent &amp; script pack
              <ArrowIcon className="h-5 w-5" />
            </ButtonLink>
            <ButtonLink href="/how-it-works" variant="secondary" size="lg" className="justify-center">
              See campaign setup steps
            </ButtonLink>
          </div>
        </div>
      </header>

      <section className="py-14 sm:py-20" aria-labelledby="frameworks-title">
        <div className="container-x">
          <h2 id="frameworks-title" className="text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
            Regulatory frameworks our campaigns are built around
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
            General operational overview only — not legal advice. Licensed agencies, law firms, contractors, and
            publishers remain responsible for confirming state and federal obligations with qualified counsel.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {FRAMEWORKS.map((fw) => (
              <li key={fw.title} className="flex flex-col rounded-card border border-line bg-card p-6 shadow-card">
                <span className="w-fit rounded-full border border-teal/30 bg-teal-50 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-teal-700">
                  {fw.badge}
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-navy">{fw.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">{fw.body}</p>
                <Link href={fw.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:underline">
                  {fw.linkLabel}
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-white py-14 sm:py-20" aria-labelledby="prohibited-title">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-teal/30 bg-teal-50/70 p-6 sm:p-8">
            <h2 id="prohibited-title" className="text-xl font-extrabold text-navy">
              What buyers &amp; compliance officers receive before launch
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy">
              {[
                "Screenshots or verbatim copies of web consent language and call-disclosure wording",
                "Exact pre-transfer screening questions approved in writing by your team",
                "Record fields delivered per lead: UTC timestamp, source reference, and session certificate where configured",
                "Clear written division of roles: Westlink connects prospects; your licensed team advises and binds",
              ].map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span className="mt-[8px] h-1.5 w-1.5 flex-none rounded-full bg-teal" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-amber/40 bg-amber-50 p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-navy">Practices we do not permit across our network</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy">
              {[
                "Government, CMS, Medicare, HealthCare.gov, or mortgage-lender impersonation in ads or scripts",
                "Misleading 'free cash card', 'stimulus', or sweepstakes bait disguised as insurance inquiries",
                "Pre-checked consent boxes or undocumented third-party data reselling without verifiable origin",
                "Unlicensed campaign agents quoting premiums, recommending plans, or offering legal/financial advice",
              ].map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span className="mt-[8px] h-1.5 w-1.5 flex-none rounded-full bg-amber-700" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="official-sources-title">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
              Primary federal &amp; industry references
            </p>
            <h2 id="official-sources-title" className="mt-3 text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
              Official regulatory sources we track
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Rather than relying on second-hand blog summaries, our operational guidelines reference primary federal
              regulations and official US agency guidance. Always confirm applicability with your qualified legal counsel.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                label: "47 CFR § 64.1200 — FCC TCPA Rules (eCFR)",
                url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
                note: "Federal telemarketing consent, DNC, and revocation rules (updated by FCC 26-67, effective Nov 25, 2026).",
              },
              {
                label: "CMS Medicare Communications & Marketing Guidelines",
                url: "https://www.cms.gov/medicare/health-drug-plans/managed-care-marketing",
                note: "Official CMS Medicare Advantage & Part D marketing oversight and TPMO guidance.",
              },
              {
                label: "42 CFR Part 422 Subpart V — Medicare TPMO (eCFR)",
                url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-V",
                note: "TPMO 1:1 beneficiary data-sharing consent (§ 422.2274), verbal disclaimers, SOA, and call recording retention.",
              },
              {
                label: "45 CFR § 155.220 — ACA Agents & Brokers (eCFR)",
                url: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-B/part-155/subpart-C/section-155.220",
                note: "Mandatory active verifiable consumer consent, application review attestation, and 10-year record retention.",
              },
              {
                label: "16 CFR Part 310 — FTC Telemarketing Sales Rule (eCFR)",
                url: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310",
                note: "5-year telemarketing recordkeeping, B2B misrepresentation rules, and debt-relief advance-fee ban.",
              },
              {
                label: "NAIC State Insurance Departments Directory",
                url: "https://content.naic.org/state-insurance-departments",
                note: "Official links to all 50 US state insurance regulators for producer licensing and marketing rules.",
              },
            ].map((src) => (
              <li key={src.url} className="rounded-2xl border border-line bg-card p-5 shadow-card">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-extrabold text-navy underline decoration-teal/60 underline-offset-2 transition-colors hover:text-teal-700"
                >
                  {src.label} ↗
                </a>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">{src.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-ink-muted">
            Last reviewed{" "}
            <time dateTime="2026-12-11" className="font-semibold text-navy">
              December 11, 2026
            </time>{" "}
            by the{" "}
            <Link href="/about#editorial-standards" className="font-bold text-teal-700 hover:underline">
              {siteConfig.brandName} Editorial &amp; Partnerships Team
            </Link>
            .
          </p>
        </div>
      </section>

      <QuickCampaignForm
        campaignLabel="Compliance & campaign review"
        heading="Request sample consent records & screening specs for your vertical."
      />

      <CtaBand />
    </>
  );
}
