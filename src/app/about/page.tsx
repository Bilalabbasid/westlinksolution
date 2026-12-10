import type { Metadata } from "next";
import Link from "next/link";
import { formatAddress, getSiteUrl, hasAddress, hasContactEmail, hasContactPhone, siteConfig } from "@/config/site";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { ContactLink } from "@/components/ui/ContactLink";
import { OpenOnboardingButton } from "@/components/forms/OpenOnboardingButton";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: {
    absolute: "About Westlink Solution | US B2B Lead & Call Generation",
  },
  description:
    "Westlink Solution (operated by TOPDEVELOPER INC) is a US B2B customer-acquisition partner delivering screened leads, pay-per-call, and live transfers.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Westlink Solution | US B2B Lead & Call Generation",
    description:
      "Learn how Westlink Solution scopes, documents, and optimizes B2B lead generation, pay-per-call, and live transfer campaigns across the United States.",
    url: "/about",
  },
};

const PILLARS = [
  {
    number: "01",
    title: "Scoped to what your team can actually serve",
    body: "Every campaign begins with a written specification covering your products, licensed states or ZIP codes, operating hours, concurrency caps, and disqualifiers. We never send national overflow your desk cannot close.",
  },
  {
    number: "02",
    title: "Documented sourcing and verifiable consent",
    body: "We maintain records of lead origins, submission timestamps, verbatim consent language, and call disclosures — and share documentation with your compliance officer whenever requested.",
  },
  {
    number: "03",
    title: "Standing reviews with a named partner manager",
    body: "Launch is the beginning of optimization, not the end. Your named account manager reviews disposition feedback, contact quality, and return reasons with you on a fixed cadence.",
  },
];

const WHO_WE_SERVE = [
  {
    title: "Insurance agencies, IMOs & FMOs",
    body: "Licensed US agencies writing Medicare (T65, Advantage, Medigap), Final Expense, ACA / Under-65 Health, Auto, Home, Life, and Mortgage Protection.",
    href: "/insurance-leads",
    cta: "Explore insurance campaigns",
  },
  {
    title: "Home services contractors",
    body: "HVAC, heating and cooling, plumbing, roofing, solar, and remodeling companies needing ZIP-routed repair calls and scheduled replacement leads.",
    href: "/home-services-leads",
    cta: "Explore home services",
  },
  {
    title: "Debt relief & legal intake desks",
    body: "Licensed debt settlement firms, student loan assistance companies, and personal injury / SSDI / mass tort law firms running strict eligibility screening.",
    href: "/legal-intake-leads",
    cta: "Explore legal & debt intake",
  },
  {
    title: "Vetted insurance publishers & affiliates",
    body: "SEO publishers, paid search media buyers, and compliant call centers monetizing US insurance calls and leads under transparent written terms.",
    href: "/publisher-partnerships",
    cta: "Explore publisher partnerships",
  },
];

function structuredData() {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/about`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        url,
        name: "About Westlink Solution",
        description:
          "Westlink Solution is a US B2B lead generation, pay-per-call, and live transfer partner operated by TOPDEVELOPER INC.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "About", item: url },
        ],
      },
    ],
  };
}

export default function AboutPage() {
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
                About
              </li>
            </ol>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
            <span className="h-px w-6 bg-teal" aria-hidden="true" />
            About {siteConfig.brandName}
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-navy sm:text-5xl">
            A B2B customer-acquisition partner, not another recycled lead list.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {siteConfig.brandName} connects US consumers looking for insurance, home services, debt relief, and legal
            help with the licensed businesses built to serve them. We plan every campaign around your real territory,
            screening rules, and call-floor staffing.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <OpenOnboardingButton variant="primary" size="lg" className="justify-center">
              {siteConfig.cta.primary}
              <ArrowIcon className="h-5 w-5" />
            </OpenOnboardingButton>
            <ButtonLink href="/how-it-works" variant="secondary" size="lg" className="justify-center">
              See how partnership works
            </ButtonLink>
          </div>
        </div>
      </header>

      <section className="py-14 sm:py-20" aria-labelledby="pillars-title">
        <div className="container-x">
          <h2 id="pillars-title" className="text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
            How we operate differently
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-muted">
            We do not issue insurance policies, settle debt, perform contracting work, or represent legal clients. Our
            sole focus is connecting high-intent prospects with qualified US teams cleanly and transparently.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {PILLARS.map((p) => (
              <li key={p.number} className="rounded-card border border-line bg-card p-6 shadow-card">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-sm font-extrabold text-amber">
                  {p.number}
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-tight text-navy">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-white py-14 sm:py-20" aria-labelledby="serve-title">
        <div className="container-x">
          <h2 id="serve-title" className="text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
            Who partners with Westlink
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {WHO_WE_SERVE.map((item) => (
              <li key={item.title} className="flex flex-col rounded-card border border-line bg-canvas p-6 shadow-card">
                <h3 className="text-lg font-extrabold text-navy">{item.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">{item.body}</p>
                <Link href={item.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:underline">
                  {item.cta}
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-white py-14 sm:py-20" id="editorial-standards" aria-labelledby="editorial-title">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
              Editorial &amp; research standards
            </p>
            <h2 id="editorial-title" className="mt-3 text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
              Who writes our guides, how we verify them, and why we publish them
            </h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              Every vertical playbook, compliance checklist, and buyer guide on {siteConfig.brandName} is written to help
              US agencies, contractors, law firms, debt relief desks, and publishers make informed operational decisions —
              never to inflate page counts with recycled copy.
            </p>
          </div>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            <li className="rounded-card border border-line bg-canvas p-6 shadow-card">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-700">Who</span>
              <h3 className="mt-2.5 text-lg font-extrabold tracking-tight text-navy">
                Westlink Partnerships &amp; Operations Team
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Content is authored and reviewed by the team at {siteConfig.operatorLegalName} that scopes real US lead,
                pay-per-call, and live transfer campaigns daily. We clearly state our boundaries: we are a B2B
                customer-acquisition partner, not an insurance carrier, licensed agency, law firm, or legal counsel.
              </p>
            </li>
            <li className="rounded-card border border-line bg-canvas p-6 shadow-card">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-700">How</span>
              <h3 className="mt-2.5 text-lg font-extrabold tracking-tight text-navy">
                Verified against primary federal &amp; state rules
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Compliance sections are researched directly against primary official sources — including CMS.gov, eCFR.gov
                (42 CFR Part 422, 45 CFR § 155.220, 47 CFR § 64.1200, 16 CFR Part 310), FCC.gov, FTC.gov, HealthCare.gov,
                and NAIC directories — and dated whenever rules update. We never invent fixed price sheets, testimonials,
                or conversion-rate guarantees.
              </p>
            </li>
            <li className="rounded-card border border-line bg-canvas p-6 shadow-card">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-teal-700">Why</span>
              <h3 className="mt-2.5 text-lg font-extrabold tracking-tight text-navy">
                Better-informed B2B partnerships
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Campaigns work best when buyers and publishers share transparent math, clear screening definitions, and
                realistic compliance expectations before launch. Publishing free calculators, vetting checklists, and
                vertical playbooks helps partners evaluate fit honestly from day one.
              </p>
            </li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-ink-muted">
            Notice a regulatory update or have a compliance question for our team?{" "}
            <Link href="/contact" className="font-bold text-teal-700 hover:underline">
              Contact us directly
            </Link>{" "}
            or review our{" "}
            <Link href="/compliance" className="font-bold text-teal-700 hover:underline">
              compliance documentation standards
            </Link>
            . All regulatory guides are general educational and operational resources, not legal advice.
          </p>
        </div>
      </section>

      <section className="container-x py-14 sm:py-20" aria-labelledby="company-facts">
        <div className="grid gap-8 rounded-[1.75rem] border border-line bg-card p-6 shadow-card sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">Company &amp; operator disclosure</p>
            <h2 id="company-facts" className="mt-3 text-2xl font-extrabold tracking-tight text-navy">
              Clear business identity and compliance accountability
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {siteConfig.operatorDisclosure} Every campaign runs under a written agreement defining geography,
              screening rules, billable thresholds, return windows, and compliance documentation.
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm font-bold text-teal-700">
              <Link href="/compliance" className="hover:underline">
                Read our compliance standards →
              </Link>
              <Link href="/industries" className="hover:underline">
                Browse all campaign verticals →
              </Link>
              <Link href="/contact" className="hover:underline">
                Contact our team →
              </Link>
            </div>
          </div>
          <dl className="space-y-4 rounded-2xl border border-line bg-canvas p-6 text-sm">
            <div>
              <dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-subtle">Legal operator</dt>
              <dd className="mt-1 font-bold text-navy">{siteConfig.operatorLegalName}</dd>
            </div>
            {hasAddress() ? (
              <div>
                <dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-subtle">US office address</dt>
                <dd className="mt-1 font-semibold text-navy">{formatAddress()}</dd>
              </div>
            ) : null}
            {hasContactPhone() ? (
              <div>
                <dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-subtle">Sales &amp; partnerships phone</dt>
                <dd className="mt-1">
                  <ContactLink kind="phone" value={siteConfig.contact.phone} href={siteConfig.contact.phoneHref} className="font-bold text-teal-700 hover:underline" />
                </dd>
              </div>
            ) : null}
            {hasContactEmail() ? (
              <div>
                <dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-subtle">Email</dt>
                <dd className="mt-1">
                  <ContactLink kind="email" value={siteConfig.contact.email} className="font-bold text-teal-700 hover:underline" />
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
