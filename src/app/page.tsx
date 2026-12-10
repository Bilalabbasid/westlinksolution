import type { Metadata } from "next";
import { getSiteUrl, hasAddress, hasContactEmail, hasContactPhone, siteConfig } from "@/config/site";
import { faqItems } from "@/content/faq";
import { industries } from "@/content/industries";
import { landingNav } from "@/content/landing";
import { products } from "@/content/products";
import { About } from "@/components/home/About";
import { Capabilities } from "@/components/home/Capabilities";
import { Challenges } from "@/components/home/Challenges";
import { ContactSection } from "@/components/home/ContactSection";
import { CtaBand } from "@/components/home/CtaBand";
import { Faq } from "@/components/home/Faq";
import { FeaturedGuides } from "@/components/home/FeaturedGuides";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Industries } from "@/components/home/Industries";
import { Partners } from "@/components/home/Partners";
import { Testimonials } from "@/components/home/Testimonials";
import { VerticalMarquee } from "@/components/home/VerticalMarquee";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.brandName} | B2B Leads, Pay-Per-Call & Live Transfers`,
  },
  description:
    "Screened Medicare, life, final expense, MVA, HVAC, and debt settlement leads via live transfers, pay-per-call, or web leads. Scoped to your US states.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.brandName} | B2B Leads, Pay-Per-Call & Live Transfers`,
    description:
      "Screened Medicare, life, final expense, MVA, HVAC, and debt settlement leads via live transfers, pay-per-call, or web leads. Scoped to your US states.",
    url: "/",
  },
};

/** Structured data built only from confirmed configuration and on-page content. */
function structuredData() {
  const siteUrl = getSiteUrl();
  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteConfig.brandName,
    alternateName: ["Westlink", "Westlink Solutions"],
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/apple-icon`,
      width: 180,
      height: 180,
    },
    image: `${siteUrl}/opengraph-image`,
    description: siteConfig.description,
    knowsAbout: [
      "Medicare leads, Turning 65 (T65) and CMS TPMO compliant live transfers",
      "Final expense and burial insurance live transfers",
      "ACA / Obamacare under-65 health insurance leads and 45 CFR 155.220 compliance",
      "Auto, homeowners, life, and mortgage protection insurance leads",
      "Insurance publisher and pay-per-call affiliate partnerships",
      "Motor vehicle accident (MVA) legal intake leads",
      "HVAC pay-per-call and home services lead generation",
      "Debt settlement and student loan live transfers",
      "TCPA consent documentation and FCC 26-67 compliance",
    ],
    parentOrganization: { "@type": "Organization", name: siteConfig.operatorLegalName },
  };
  if (hasContactEmail()) organization.email = siteConfig.contact.email;
  if (hasContactPhone()) organization.telephone = siteConfig.contact.phone;
  if (hasAddress()) {
    const a = siteConfig.contact.address;
    organization.address = {
      "@type": "PostalAddress",
      streetAddress: [a.line1, a.line2].filter(Boolean).join(", "),
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    };
  }
  if (siteConfig.social.linkedin) organization.sameAs = [siteConfig.social.linkedin];
  if (hasContactPhone() || hasContactEmail()) {
    organization.contactPoint = [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        ...(hasContactPhone() ? { telephone: siteConfig.contact.phone } : {}),
        ...(hasContactEmail() ? { email: siteConfig.contact.email } : {}),
        areaServed: "US",
        availableLanguage: ["en"],
      },
    ];
  }

  const webpage = {
    "@type": "WebPage",
    "@id": `${siteUrl}/#webpage`,
    url: siteUrl,
    name: `${siteConfig.brandName} | B2B Leads, Pay-Per-Call & Live Transfers`,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en-US",
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteConfig.brandName,
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en-US",
  };

  const services = {
    "@type": "Service",
    "@id": `${siteUrl}/#service`,
    name: "B2B customer acquisition: leads, inbound calls, and campaign support",
    provider: { "@id": `${siteUrl}/#organization` },
    serviceType: "Lead generation, pay-per-call, and live-transfer campaigns",
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", audienceType: "Insurance, home-services, financial-services, and legal businesses" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Campaign verticals",
      itemListElement: industries.map((ind) => ({
        "@type": "OfferCatalog",
        name: ind.label,
        ...(landingNav.find((l) => l.industry === ind.id) ? { url: `${siteUrl}${landingNav.find((l) => l.industry === ind.id)!.href}` } : {}),
        itemListElement: ind.subServices.map((s) => {
          const product = products.find((p) => p.icon === s.icon && landingNav.find((l) => l.industry === ind.id)?.href === `/${p.parent}`);
          return {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${s.name} campaigns`,
              description: s.summary,
              ...(product ? { url: `${siteUrl}/${product.parent}/${product.slug}` } : {}),
            },
          };
        }),
      })),
    },
  };

  const faq = {
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return { "@context": "https://schema.org", "@graph": [organization, website, webpage, services, faq] };
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Generated from static configuration and content only; no user input reaches it.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Capabilities />
      <VerticalMarquee />
      <About />
      <Industries />
      <HowItWorks />
      <Challenges />
      <Testimonials />
      <Partners />
      <FeaturedGuides />
      <Faq />
      <ContactSection />
      <CtaBand />
    </>
  );
}
