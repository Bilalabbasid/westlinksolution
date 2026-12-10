import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl, siteConfig } from "@/config/site";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { ArrowIcon } from "@/components/ui/Button";
import { CalculatorWithQuote } from "@/components/tools/CalculatorWithQuote";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: {
    absolute: "Lead Cost & Break-Even CPA Calculator | Westlink Solution",
  },
  description:
    "Calculate your break-even price per lead for web leads, pay-per-call, and live transfers across Medicare, MVA, HVAC, life insurance, and debt settlement.",
  keywords: [
    "lead cost calculator",
    "cost per acquisition calculator",
    "break even cost per lead",
    "medicare leads cost",
    "pay per call pricing",
    "live transfer cost",
    "mva leads cost",
    "hvac lead cost",
  ],
  alternates: { canonical: "/lead-cost-calculator" },
  openGraph: {
    title: "Lead Cost & Break-Even CPA Calculator | Westlink Solution",
    description:
      "Calculate your break-even cost per lead across web leads, inbound pay-per-call, and live transfers before choosing a lead vendor.",
    url: "/lead-cost-calculator",
  },
};

const CALCULATOR_FAQS = [
  {
    question: "How do I calculate my break-even price per lead?",
    answer:
      "Multiply your value per closed sale (first-year commission, job gross profit, or expected case fee) by your contact rate and your close rate on contacts. That ceiling is the maximum you can pay per lead before losing money.",
  },
  {
    question: "Why can live transfers cost more per lead and still produce a lower cost per sale?",
    answer:
      "Because live transfers arrive with 100% contact and pre-screened eligibility. If a web lead costs one-fifth as much but only 30% answer and 8% close, your cost per closed sale can easily exceed a screened live transfer.",
  },
  {
    question: "What margin buffer should I leave below break-even?",
    answer:
      "Most agencies and contractors target 35% to 50% below their break-even CPL to cover agent or technician labor, CRM/dialer tools, overhead, and profit. Use your own operating margin rather than an industry rule of thumb.",
  },
  {
    question: "How does Westlink quote pricing for Medicare, MVA, HVAC, or debt campaigns?",
    answer:
      "Pricing depends on your states or ZIP codes, screening questions, exclusivity rule, and delivery format. Share your target numbers and territory in the form above and we quote in writing before anything launches.",
  },
];

function structuredData() {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/lead-cost-calculator`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: "Break-Even Lead Cost & CPA Calculator",
        url,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        provider: { "@id": `${siteUrl}/#organization` },
        description:
          "Free B2B calculator to compare break-even cost per lead across web leads, inbound pay-per-call, and screened live transfers.",
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: CALCULATOR_FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Lead Cost Calculator", item: url },
        ],
      },
    ],
  };
}

export default function LeadCostCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }}
      />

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
              <li aria-current="page" className="text-navy">
                Lead Cost Calculator
              </li>
            </ol>
          </nav>
          <p className="mt-5 inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
            <span className="h-px w-6 bg-teal" aria-hidden="true" />
            {siteConfig.brandName} · Free Buyer Tool
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-navy sm:text-5xl">
            Lead cost & break-even CPA calculator for call and lead buyers.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Compare the maximum price you can afford for web leads, inbound pay-per-call, and live transfers before
            buying a single contact — using your own deal value, contact rate, and close rate.
          </p>
        </div>
      </header>

      <CalculatorWithQuote />

      <section className="container-x py-14 sm:py-20" aria-labelledby="calc-faq-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <h2 id="calc-faq-title" className="text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
              How to read your numbers
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Price per lead is easy to quote and easy to misread. Cost per closed sale is what keeps a campaign running.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-bold text-teal-700">
              <li>
                <Link href="/blog/how-much-can-you-pay-per-lead" className="inline-flex items-center gap-1.5 hover:underline">
                  Read the full CPA math guide
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </li>
              <li>
                <Link href="/blog/pay-per-call-vs-live-transfers-vs-web-leads" className="inline-flex items-center gap-1.5 hover:underline">
                  Compare pay-per-call vs. live transfers vs. web leads
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </li>
              <li>
                <Link href="/insurance-leads/medicare-leads" className="inline-flex items-center gap-1.5 hover:underline">
                  Explore Medicare live transfers &amp; T65 leads
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </li>
              <li>
                <Link href="/legal-intake-leads/mva-leads" className="inline-flex items-center gap-1.5 hover:underline">
                  Explore MVA legal intake leads
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </li>
              <li>
                <Link href="/home-services-leads/hvac-leads" className="inline-flex items-center gap-1.5 hover:underline">
                  Explore HVAC pay-per-call campaigns
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </div>
          <div className="divide-y divide-line rounded-card border border-line bg-card shadow-card">
            {CALCULATOR_FAQS.map((f, i) => (
              <details key={f.question} className="group px-5 sm:px-6" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-bold text-navy marker:content-none [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full border border-line text-teal-700 transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-ink-muted">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
