import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSiteUrl, hasContactPhone, siteConfig } from "@/config/site";
import { getLandingPage } from "@/content/landing";
import { getProduct, getProductsFor, products } from "@/content/products";
import { productDetails, productEditorialGuides } from "@/content/product-details";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { ContactLink } from "@/components/ui/ContactLink";
import { Reveal } from "@/components/ui/Reveal";
import { OpenOnboardingButton } from "@/components/forms/OpenOnboardingButton";
import { QuickCampaignForm } from "@/components/forms/QuickCampaignForm";
import { ServiceIcon } from "@/components/home/ServiceIcon";
import { CtaBand } from "@/components/home/CtaBand";

interface Params {
  slug: string;
  product: string;
}

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.parent, product: p.slug }));
}

/** Prerendered from generateStaticParams; slug read at the top so unknown paths return a real 404. */
export const instant = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug, product } = await params;
  const page = getProduct(slug, product);
  if (!page) return { title: "Page not found" };
  const details = productDetails[page.slug];
  const path = `/${page.parent}/${page.slug}`;
  const fullTitle = details ? details.seoTitle : `${page.title} | ${siteConfig.brandName}`;
  return {
    title: { absolute: fullTitle },
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description: page.description, url: path },
  };
}

function structuredData(parent: string, slug: string) {
  const page = getProduct(parent, slug);
  const landing = getLandingPage(parent);
  if (!page || !landing) return null;
  const details = productDetails[page.slug];
  const editorial = productEditorialGuides[page.slug];
  const allFaqs = [...page.faqs, ...(details?.extraFaqs ?? [])];
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/${page.parent}/${page.slug}`;
  const fullTitle = details ? details.seoTitle : `${page.title} | ${siteConfig.brandName}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: fullTitle,
        description: page.description,
        ...(editorial ? { dateModified: `${editorial.lastReviewedIso}T00:00:00Z` } : {}),
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.name,
        serviceType: `${page.name} (${landing.serviceType})`,
        description: page.description,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: { "@type": "Country", name: "United States" },
        url,
        isRelatedTo: { "@id": `${siteUrl}/${page.parent}#service` },
        ...(details?.segments.length
          ? {
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: details.segmentsTitle,
                itemListElement: details.segments.map((seg) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: seg.name,
                    description: seg.summary,
                  },
                })),
              },
            }
          : {}),
      },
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
          { "@type": "ListItem", position: 2, name: landing.eyebrow, item: `${siteUrl}/${page.parent}` },
          { "@type": "ListItem", position: 3, name: page.name, item: url },
        ],
      },
    ],
  };
}

export default async function ProductPageRoute({ params }: { params: Promise<Params> }) {
  const { slug, product } = await params;
  const page = getProduct(slug, product);
  const landing = getLandingPage(slug);
  if (!page || !landing) notFound();

  const details = productDetails[page.slug];
  const editorial = productEditorialGuides[page.slug];
  const allFaqs = [...page.faqs, ...(details?.extraFaqs ?? [])];
  const siblings = getProductsFor(page.parent).filter((p) => p.slug !== page.slug);
  const related = page.related.map((r) => products.find((p) => p.slug === r)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(page.parent, page.slug)).replace(/</g, "\\u003c") }}
      />

      <section className="relative overflow-hidden border-b border-line bg-white">
        <AnimatedGridPattern numSquares={20} maxOpacity={0.16} className="[mask-image:radial-gradient(700px_circle_at_85%_30%,white,transparent)]" />
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-100/70 blur-3xl" aria-hidden="true" />
        <div className="container-x relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm font-semibold text-ink-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-teal-700">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/${page.parent}`} className="hover:text-teal-700">
                    {landing.eyebrow}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-navy">
                  {page.name}
                </li>
              </ol>
            </nav>
            <p className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
              <span className="h-px w-6 bg-teal" aria-hidden="true" />
              {page.name} · {page.badge}
            </p>
            <h1 className="mt-4 max-w-3xl text-balance text-[2.1rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-navy sm:text-5xl lg:text-[3.2rem]">
              {page.h1}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">{page.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#request-quote" variant="primary" size="lg" className="justify-center">
                Get {page.name.toLowerCase()} quote
                <ArrowIcon className="h-5 w-5" />
              </ButtonLink>
              <OpenOnboardingButton
                variant="secondary"
                size="lg"
                verticals={details ? [details.verticalValue] : undefined}
                className="justify-center"
              >
                {siteConfig.cta.primary}
              </OpenOnboardingButton>
            </div>
            {hasContactPhone() ? (
              <p className="mt-3.5 text-sm text-ink-muted">
                Want territory availability today?{" "}
                <ContactLink
                  kind="phone"
                  value={siteConfig.contact.phone}
                  href={siteConfig.contact.phoneHref}
                  className="font-bold text-teal-700 underline underline-offset-2 hover:text-navy"
                >
                  Call or WhatsApp {siteConfig.contact.phone}
                </ContactLink>
              </p>
            ) : null}
          </div>

          <Reveal>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-card p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <ServiceIcon name={page.icon} className="h-6 w-6" />
                </span>
                <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">Recommended format</p>
              </div>
              <p className="mt-4 text-lg font-extrabold tracking-tight text-navy">{page.format.recommended}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{page.format.why}</p>
              <p className="mt-5 border-t border-line pt-4 text-xs font-semibold text-ink-subtle">
                Timing: <span className="font-normal text-ink-muted">{page.timing}</span>
              </p>
              <BorderBeam size={140} duration={12} colorFrom="#008c82" colorTo="#e7ad52" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Deep campaign segments matching high-intent sub-verticals */}
      {details && details.segments.length > 0 ? (
        <section className="py-14 sm:py-20" aria-labelledby="product-segments">
          <div className="container-x">
            <div className="max-w-3xl">
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">Campaign options</p>
              <h2 id="product-segments" className="mt-3 text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
                {details.segmentsTitle}
              </h2>
              <p className="mt-3 leading-relaxed text-ink-muted">{details.segmentsIntro}</p>
            </div>
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {details.segments.map((seg) => (
                <li key={seg.name} className="flex flex-col rounded-2xl border border-line bg-card p-6 shadow-card">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold tracking-tight text-navy">{seg.name}</h3>
                    <span className="rounded-full border border-teal/30 bg-teal-50 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-teal-700">
                      {seg.format}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{seg.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Format comparison table */}
      {details && details.formatComparison.length > 0 ? (
        <section className="border-y border-line bg-white py-14 sm:py-20" aria-labelledby="product-formats">
          <div className="container-x">
            <div className="max-w-3xl">
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">Format comparison</p>
              <h2 id="product-formats" className="mt-3 text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
                {details.comparisonTitle}
              </h2>
              <p className="mt-3 leading-relaxed text-ink-muted">{details.comparisonIntro}</p>
            </div>
            <div className="prose-post mt-8">
              <div className="table-wrap !my-0">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Delivery format</th>
                      <th scope="col">How prospects reach you</th>
                      <th scope="col">Screening &amp; verification</th>
                      <th scope="col">Best fit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {details.formatComparison.map((row) => (
                      <tr key={row.format}>
                        <th scope="row" className="!whitespace-normal">{row.format}</th>
                        <td>{row.reach}</td>
                        <td>{row.screening}</td>
                        <td>{row.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="py-14 sm:py-20" aria-labelledby="product-screening">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <h2 id="product-screening" className="text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
              Screening questions written into the specification
            </h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              These are the questions partners usually approve for {page.name.toLowerCase()}. Yours can add, remove, or reword any of them before launch.
            </p>
            <ol className="mt-6 space-y-3">
              {page.screening.map((q, i) => (
                <li key={q} className="flex gap-4 rounded-2xl border border-line bg-card p-4 shadow-card">
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-teal text-xs font-extrabold text-white">{i + 1}</span>
                  <span className="leading-relaxed text-navy">{q}</span>
                </li>
              ))}
            </ol>

            {details && details.deliveryFields.length > 0 ? (
              <div className="mt-8 rounded-2xl border border-teal/30 bg-teal-50/70 p-6">
                <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-teal-700">
                  What arrives with every lead or call record
                </h3>
                <ul className="mt-3 space-y-2">
                  {details.deliveryFields.map((field) => (
                    <li key={field} className="flex gap-2.5 text-sm leading-relaxed text-navy">
                      <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-teal" aria-hidden="true" />
                      {field}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Reveal>
          <div>
            <Reveal>
              <h2 className="text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">Who buys {page.name.toLowerCase()}</h2>
              <ul className="mt-6 space-y-4">
                {page.buyers.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed text-ink-muted">
                    <span className="mt-2.5 h-2 w-2 flex-none rounded-full bg-amber" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-8 rounded-2xl border border-amber/40 bg-amber-50 p-5">
                <h3 className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-amber-700">Confirm with your counsel</h3>
                <ul className="mt-3 space-y-2">
                  {page.compliance.map((c) => (
                    <li key={c} className="flex gap-2.5 text-sm leading-relaxed text-navy">
                      <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-amber-700" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-ink-muted">We follow the rules you set. Legal responsibility for the sale or the case stays with your licensed team.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* People-first buyer playbook, common mistakes, workflow & primary .gov citations */}
      {editorial ? (
        <section className="border-t border-line bg-white py-14 sm:py-20" aria-labelledby="product-playbook">
          <div className="container-x">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
              <div>
                <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
                  Buyer operational playbook
                </p>
                <h2
                  id="product-playbook"
                  className="mt-3 text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]"
                >
                  {editorial.heading}
                </h2>
                <div className="mt-5 space-y-4 text-[0.98rem] leading-relaxed text-ink-muted">
                  {editorial.paragraphs.map((para) => (
                    <p key={para.slice(0, 48)}>{para}</p>
                  ))}
                </div>

                {editorial.workflowSteps.length > 0 ? (
                  <div className="mt-8">
                    <h3 className="text-sm font-extrabold uppercase tracking-[0.14em] text-navy">
                      Typical qualification-to-close workflow
                    </h3>
                    <ol className="mt-4 grid gap-3.5 sm:grid-cols-2">
                      {editorial.workflowSteps.map((w, idx) => (
                        <li key={w.step} className="rounded-2xl border border-line bg-canvas p-4">
                          <span className="text-xs font-extrabold tracking-[0.18em] text-teal-700">
                            STEP 0{idx + 1}
                          </span>
                          <p className="mt-1.5 text-sm font-extrabold text-navy">{w.step}</p>
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{w.detail}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}
              </div>

              <div className="space-y-6">
                {editorial.commonMistakes.length > 0 ? (
                  <div className="rounded-2xl border border-line bg-canvas p-6 shadow-card">
                    <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-amber-700">
                      Common pitfalls to avoid
                    </p>
                    <h3 className="mt-2 text-lg font-extrabold tracking-tight text-navy">
                      Where {page.name.toLowerCase()} campaigns lose margin
                    </h3>
                    <ul className="mt-5 space-y-5">
                      {editorial.commonMistakes.map((item) => (
                        <li key={item.mistake} className="border-t border-line pt-4 first:border-t-0 first:pt-0">
                          <p className="text-sm font-extrabold text-navy">Mistake: {item.mistake}</p>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                            <span className="font-bold text-teal-700">Better approach: </span>
                            {item.fix}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {editorial.authoritativeSources.length > 0 ? (
                  <div className="rounded-2xl border border-teal/30 bg-teal-50/70 p-6">
                    <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
                      Primary regulatory &amp; official sources
                    </p>
                    <ul className="mt-4 space-y-3.5">
                      {editorial.authoritativeSources.map((src) => (
                        <li key={src.url} className="text-sm leading-relaxed">
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-navy underline decoration-teal/60 underline-offset-2 transition-colors hover:text-teal-700"
                          >
                            {src.label} ↗
                          </a>
                          <p className="mt-0.5 text-xs text-ink-muted">{src.note}</p>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 border-t border-teal/20 pt-3 text-xs text-ink-muted">
                      General operational guidance only — not legal advice. Reviewed{" "}
                      <time dateTime={editorial.lastReviewedIso} className="font-semibold text-navy">
                        {editorial.lastReviewedDisplay}
                      </time>{" "}
                      by the{" "}
                      <Link href="/about#editorial-standards" className="font-bold text-teal-700 hover:underline">
                        {siteConfig.brandName} Editorial &amp; Partnerships Team
                      </Link>
                      . See{" "}
                      <Link href="/compliance" className="font-bold text-teal-700 hover:underline">
                        our compliance standards
                      </Link>
                      .
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* What drives pricing & CPA link */}
      {details && details.costFactors.length > 0 ? (
        <section className="border-t border-line bg-canvas py-14 sm:py-20" aria-labelledby="product-cost">
          <div className="container-x">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">Pricing transparency</p>
                <h2 id="product-cost" className="mt-3 text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
                  {details.costTitle}
                </h2>
                <p className="mt-3 leading-relaxed text-ink-muted">{details.costIntro}</p>
              </div>
              <Link
                href="/lead-cost-calculator"
                className="inline-flex flex-none items-center gap-2 rounded-full border border-amber/60 bg-amber-50 px-4 py-2 text-sm font-extrabold text-navy transition-colors hover:border-teal hover:bg-teal-50 hover:text-teal-700"
              >
                Open Break-Even CPA Calculator
                <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {details.costFactors.map((cf, i) => (
                <li key={cf.label} className="rounded-2xl border border-line bg-card p-5 shadow-card">
                  <span className="text-xs font-extrabold tracking-[0.2em] text-teal-700">0{i + 1}</span>
                  <h3 className="mt-2.5 text-base font-extrabold text-navy">{cf.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{cf.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Embedded high-intent lead capture form right on the product page */}
      <QuickCampaignForm
        campaignLabel={page.name}
        defaultFormat={details?.defaultFormat ?? "Live transfers"}
      />

      <section className="bg-canvas py-14 sm:py-20" aria-labelledby="product-faq">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <h2 id="product-faq" className="text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
              Questions about {page.name.toLowerCase()}
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">Pricing is quoted per campaign after a short discussion of your criteria and territory.</p>

            {details && details.relatedGuides.length > 0 ? (
              <>
                <h3 className="mt-8 text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-ink-subtle">Buyer guides &amp; tools</h3>
                <ul className="mt-3 space-y-2">
                  {details.relatedGuides.map((g) => (
                    <li key={g.href}>
                      <Link href={g.href} className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:underline">
                        {g.label}
                        <ArrowIcon className="h-4 w-4 flex-none" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            {related.length > 0 ? (
              <>
                <h3 className="mt-8 text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-ink-subtle">Related campaigns</h3>
                <ul className="mt-3 space-y-2">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/${r.parent}/${r.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:underline">
                        {r.name}
                        <ArrowIcon className="h-4 w-4" />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href={`/${page.parent}`} className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:underline">
                      All {landing.eyebrow.toLowerCase()}
                      <ArrowIcon className="h-4 w-4" />
                    </Link>
                  </li>
                </ul>
              </>
            ) : null}
          </div>
          <div className="divide-y divide-line rounded-card border border-line bg-card shadow-card">
            {allFaqs.map((f, i) => (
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

      {siblings.length > 0 ? (
        <section className="container-x py-10" aria-labelledby="product-siblings">
          <h2 id="product-siblings" className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-ink-subtle">
            Other {landing.eyebrow.toLowerCase()} campaigns
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.parent}/${s.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal-700">
                  <ServiceIcon name={s.icon} className="h-4 w-4 text-teal-700" />
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <CtaBand />
    </>
  );
}
