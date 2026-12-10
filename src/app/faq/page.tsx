import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/config/site";
import { faqItems } from "@/content/faq";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { QuickCampaignForm } from "@/components/forms/QuickCampaignForm";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: {
    absolute: "FAQ: Buying Insurance Leads, Calls & Transfers | Westlink",
  },
  description:
    "Straight answers on US insurance, home services, debt & legal leads: exclusivity, live transfers, pay-per-call billing, compliance & publisher partnerships.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "FAQ: Buying Insurance Leads, Calls & Transfers | Westlink",
    description:
      "Frequently asked questions from US lead buyers, agencies, call centers, and traffic publishers working with Westlink Solution.",
    url: "/faq",
  },
};

const EXTRA_FAQ_GROUPS = [
  {
    heading: "Core partnership & lead quality",
    items: faqItems.slice(0, 6),
  },
  {
    heading: "Pricing, exclusivity, delivery & compliance",
    items: faqItems.slice(6),
  },
  {
    heading: "Publisher & affiliate partnerships",
    items: [
      {
        question: "How do I become an insurance lead or call publisher with Westlink?",
        answer:
          "Visit our Publisher Partnerships page and share your primary traffic channels (SEO, paid search, social, native, or call center), verticals, and consent documentation setup. A partner manager aligns on written offer terms and a test cap before you send traffic.",
      },
      {
        question: "What billable duration and duplicate rules apply to publisher pay-per-call campaigns?",
        answer:
          "Every publisher campaign states the exact billable call duration, buffer trigger, duplicate-caller window, approved states, and concurrency cap in writing prior to launch so reconciliation stays transparent.",
      },
      {
        question: "Can publishers integrate Ringba, Retreaver, or TrustedForm with Westlink campaigns?",
        answer:
          "Yes. Standard call tracking platforms (such as Ringba and Retreaver) and third-party consent verification certificates (such as TrustedForm or Jornaya) are supported and specified per vertical.",
      },
    ],
  },
];

function structuredData() {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/faq`;
  const allFaqs = EXTRA_FAQ_GROUPS.flatMap((g) => g.items);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: allFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "FAQ", item: url },
        ],
      },
    ],
  };
}

export default function FaqPage() {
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
                FAQ
              </li>
            </ol>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
            <span className="h-px w-6 bg-teal" aria-hidden="true" />
            Questions buyers &amp; publishers ask
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-navy sm:text-5xl">
            Straight answers before you apply or buy a single lead.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Everything agencies, call centers, and traffic publishers ask about formats, exclusivity, pricing, returns,
            and compliance — answered plainly with no sales fluff.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#request-quote" variant="primary">
              Ask a campaign question
              <ArrowIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/lead-cost-calculator" variant="secondary">
              Calculate break-even CPA
            </ButtonLink>
          </div>
        </div>
      </header>

      <div className="container-x space-y-12 py-14 sm:py-20">
        {EXTRA_FAQ_GROUPS.map((group, groupIdx) => (
          <section key={group.heading} className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
            <div>
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">0{groupIdx + 1}</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy">{group.heading}</h2>
            </div>
            <div className="divide-y divide-line rounded-card border border-line bg-card shadow-card">
              {group.items.map((item, i) => (
                <details key={item.question} className="group px-5 sm:px-6" open={groupIdx === 0 && i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-bold text-navy marker:content-none [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <span
                      className="flex h-7 w-7 flex-none items-center justify-center rounded-full border border-line-strong text-teal-700 transition-transform duration-200 group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 text-sm leading-relaxed text-ink-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <QuickCampaignForm
        campaignLabel="General campaign inquiry"
        heading="Still have a question specific to your territory or compliance setup?"
      />

      <CtaBand />
    </>
  );
}
