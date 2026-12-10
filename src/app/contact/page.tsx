import type { Metadata } from "next";
import Link from "next/link";
import { formatAddress, getSiteUrl, hasAddress, hasContactEmail, hasContactPhone, siteConfig } from "@/config/site";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { ContactLink } from "@/components/ui/ContactLink";
import { ContactForm } from "@/components/forms/ContactForm";
import { OpenOnboardingButton } from "@/components/forms/OpenOnboardingButton";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Westlink Solution | Request a Lead or Call Quote",
  },
  description:
    "Contact Westlink Solution to scope US insurance, home services, debt relief, or legal intake lead and call campaigns — or apply as a vetted publisher partner.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Westlink Solution | Request a Lead or Call Quote",
    description:
      "Reach Westlink Solution's US partnerships team by form, phone/WhatsApp (+1 650-308-4707), or email to discuss leads, inbound calls, or live transfers.",
    url: "/contact",
  },
};

function structuredData() {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/contact`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#webpage`,
        url,
        name: "Contact Westlink Solution",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Contact", item: url },
        ],
      },
    ],
  };
}

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }}
      />

      <header className="relative overflow-hidden border-b border-line bg-white">
        <AnimatedGridPattern numSquares={20} maxOpacity={0.16} className="[mask-image:radial-gradient(650px_circle_at_80%_30%,white,transparent)]" />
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
                Contact
              </li>
            </ol>
          </nav>
          <p className="mt-5 inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
            <span className="h-px w-6 bg-teal" aria-hidden="true" />
            Contact {siteConfig.brandName}
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-3xl font-extrabold leading-[1.06] tracking-[-0.035em] text-navy sm:text-5xl">
            Discuss your campaign or traffic partnership directly.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Tell us what you sell (or the compliant US traffic you generate), which states you serve, and how your team
            handles calls. We come back with straightforward answers and territory availability — not a pitch deck.
          </p>
        </div>
      </header>

      <section className="container-x py-14 sm:py-20" aria-labelledby="contact-form-heading">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.15fr] lg:gap-16">
          <div className="space-y-6">
            <div className="rounded-card border border-line bg-card p-6 shadow-card">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">For lead &amp; call buyers</p>
              <h2 className="mt-2 text-lg font-extrabold text-navy">Ready to apply as a partner?</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                The 2-step partner application captures your company details and vertical preferences so your account
                manager comes prepared for the first scoping call.
              </p>
              <div className="mt-4">
                <OpenOnboardingButton variant="primary">
                  {siteConfig.cta.primary}
                  <ArrowIcon />
                </OpenOnboardingButton>
              </div>
            </div>

            <div className="rounded-card border border-teal/30 bg-teal-50/70 p-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">For publishers &amp; affiliates</p>
              <h2 className="mt-2 text-lg font-extrabold text-navy">Monetizing compliant US insurance traffic?</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Review our accepted traffic channels, written duration terms, and active US insurance verticals.
              </p>
              <div className="mt-4">
                <ButtonLink href="/publisher-partnerships" variant="secondary">
                  Become a Publisher Partner
                  <ArrowIcon />
                </ButtonLink>
              </div>
            </div>

            <dl className="space-y-4 rounded-card border border-line bg-white p-6 text-sm shadow-card">
              {hasContactPhone() ? (
                <div>
                  <dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-subtle">Phone &amp; WhatsApp</dt>
                  <dd className="mt-1">
                    <ContactLink kind="phone" value={siteConfig.contact.phone} href={siteConfig.contact.phoneHref} className="text-base font-extrabold text-teal-700 underline underline-offset-2" />
                    <span className="mt-0.5 block text-xs text-ink-muted">{siteConfig.contact.hours}</span>
                  </dd>
                </div>
              ) : null}
              {hasContactEmail() ? (
                <div>
                  <dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-subtle">Email</dt>
                  <dd className="mt-1">
                    <ContactLink kind="email" value={siteConfig.contact.email} className="font-bold text-teal-700 underline underline-offset-2" />
                  </dd>
                </div>
              ) : null}
              {hasAddress() ? (
                <div>
                  <dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-subtle">Mailing address</dt>
                  <dd className="mt-1 text-ink-muted">
                    {siteConfig.operatorLegalName}, {formatAddress()}
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>

          <div className="relative overflow-hidden rounded-card border border-line bg-card p-6 shadow-card-hover sm:p-8">
            <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal via-teal to-amber" aria-hidden="true" />
            <h2 id="contact-form-heading" className="text-xl font-extrabold tracking-tight text-navy">
              Send a campaign or partnership inquiry
            </h2>
            <p className="mt-1 text-sm text-ink-muted">{siteConfig.responseTimeText}</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
