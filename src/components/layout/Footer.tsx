import Link from "next/link";
import { formatAddress, hasAddress, hasContactEmail, hasContactPhone, siteConfig } from "@/config/site";
import { ContactLink } from "@/components/ui/ContactLink";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { landingNav } from "@/content/landing";
import { Logo } from "./Logo";

const POPULAR_CAMPAIGNS = [
  { label: "Medicare leads & T65", href: "/insurance-leads/medicare-leads" },
  { label: "Final expense live transfers", href: "/insurance-leads/final-expense-leads" },
  { label: "ACA & Under-65 health leads", href: "/insurance-leads/health-insurance-leads" },
  { label: "Auto insurance quote calls", href: "/insurance-leads/auto-insurance-leads" },
  { label: "Homeowners insurance leads", href: "/insurance-leads/home-insurance-leads" },
  { label: "Life insurance leads", href: "/insurance-leads/life-insurance-leads" },
  { label: "Mortgage protection leads", href: "/insurance-leads/mortgage-protection-leads" },
  { label: "MVA leads for attorneys", href: "/legal-intake-leads/mva-leads" },
  { label: "HVAC pay-per-call leads", href: "/home-services-leads/hvac-leads" },
  { label: "Debt & student loan transfers", href: "/debt-settlement-leads/debt-settlement-live-transfers" },
];

const BUYER_GUIDES = [
  { label: "Lead Cost & CPA Calculator", href: "/lead-cost-calculator" },
  { label: "How Insurance Lead Gen Works", href: "/blog/how-does-insurance-lead-generation-work" },
  { label: "CMS Medicare Compliance Guide", href: "/blog/how-to-generate-compliant-medicare-leads" },
  { label: "ACA Leads & 45 CFR § 155.220", href: "/blog/aca-health-insurance-lead-generation-and-live-transfers" },
  { label: "TCPA Rules 2026 (FCC 26-67)", href: "/blog/tcpa-consent-for-lead-buyers-2026" },
  { label: "Insurance Publisher Guide", href: "/blog/how-to-become-an-insurance-lead-generation-publisher" },
  { label: "All 20 industry guides", href: "/blog" },
];

export function Footer() {
  const showContact = hasContactEmail() || hasContactPhone() || hasAddress();

  return (
    <footer className="relative mt-6 overflow-hidden bg-navy text-white">
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber/70 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-teal/20 blur-3xl" aria-hidden="true" />
      <div className="container-x relative py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.95fr_1.05fr_1.05fr_1fr]">
          <div>
            <Link href="/" className="inline-block rounded-lg" aria-label={`${siteConfig.brandName} home`}>
              <Logo variant="inverse" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">{siteConfig.tagline}</p>
            {showContact ? (
              <ul className="mt-5 space-y-2 text-sm text-white/80">
                {hasContactPhone() ? (
                  <li>
                    <ContactLink kind="phone" value={siteConfig.contact.phone} href={siteConfig.contact.phoneHref} className="font-bold text-amber transition-colors hover:text-white" />
                  </li>
                ) : null}
                {hasContactEmail() ? (
                  <li>
                    <ContactLink kind="email" value={siteConfig.contact.email} className="transition-colors hover:text-white" />
                  </li>
                ) : null}
                {hasAddress() ? <li className="text-xs leading-relaxed text-white/60">{formatAddress()}</li> : null}
              </ul>
            ) : null}
          </div>

          <nav aria-labelledby="footer-solutions">
            <h2 id="footer-solutions" className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber">
              Verticals & formats
            </h2>
            <ul className="mt-4 space-y-2">
              {landingNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/80 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-popular">
            <h2 id="footer-popular" className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber">
              Popular campaigns
            </h2>
            <ul className="mt-4 space-y-2">
              {POPULAR_CAMPAIGNS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/80 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-guides">
            <h2 id="footer-guides" className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber">
              Buyer resources
            </h2>
            <ul className="mt-4 space-y-2">
              {BUYER_GUIDES.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/80 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company">
            <h2 id="footer-company" className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber">
              Company & legal
            </h2>
            <ul className="mt-4 space-y-2">
              {siteConfig.footerLinks.company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/80 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
              {siteConfig.footerLinks.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.operatorDisclosure}</p>
          <p>
            © <CurrentYear /> {siteConfig.operatorLegalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
