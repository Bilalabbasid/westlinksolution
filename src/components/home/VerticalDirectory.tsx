import Link from "next/link";
import { landingPages } from "@/content/landing";
import { getProductsFor } from "@/content/products";
import { ArrowIcon } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Clean, scannable hub-and-spoke directory on the homepage.
 * Keeps the homepage focused while giving visitors and crawlers direct links
 * into every vertical hub, format hub, and dedicated campaign page.
 */
export function VerticalDirectory() {
  const verticalHubs = landingPages.filter((p) => Boolean(p.industry));
  const formatHubs = landingPages.filter((p) => !p.industry);

  return (
    <section id="industries" className="border-y border-line bg-white py-16 sm:py-24" aria-labelledby="directory-title">
      <div className="container-x">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="directory-title"
            eyebrow="Dedicated campaign pages"
            title="Pick your vertical or call format."
            description="Every insurance line, home service trade, debt program, and legal docket has its own dedicated campaign specification page."
          />
          <Link
            href="/industries"
            className="inline-flex flex-none items-center gap-1.5 text-sm font-bold text-teal-700 hover:underline md:pb-1"
          >
            Browse full campaign directory
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* 4 Industry Hub Cards with direct links to every dedicated sub-vertical page */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {verticalHubs.map((hub) => {
            const subPages = getProductsFor(hub.slug);
            return (
              <div
                key={hub.slug}
                className="flex flex-col rounded-card border border-line bg-canvas p-6 shadow-card transition-colors hover:border-teal/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-teal-700">{hub.eyebrow}</p>
                    <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-navy">
                      <Link href={`/${hub.slug}`} className="hover:text-teal-700">
                        {hub.eyebrow.replace(" lead generation", " Leads")}
                      </Link>
                    </h3>
                  </div>
                  <Link
                    href={`/${hub.slug}`}
                    className="inline-flex flex-none items-center gap-1 text-xs font-bold text-teal-700 hover:underline"
                  >
                    Hub
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{hub.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  {subPages.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/${p.parent}/${p.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-bold text-navy transition-colors hover:border-teal hover:bg-teal-50 hover:text-teal-700"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Format & Publisher Hub Strip */}
        <div className="mt-8 rounded-2xl border border-line bg-canvas/70 p-5 sm:p-6">
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-ink-subtle">
            Shop by call format, exclusivity, or traffic partnership
          </p>
          <ul className="mt-3.5 flex flex-wrap gap-2.5">
            {formatHubs.map((hub) => (
              <li key={hub.slug}>
                <Link
                  href={`/${hub.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 py-2 text-xs font-extrabold text-navy transition-colors hover:border-teal hover:bg-teal-50 hover:text-teal-700"
                >
                  {hub.eyebrow}
                  <ArrowIcon className="h-3.5 w-3.5 text-teal-700" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/lead-cost-calculator"
                className="inline-flex items-center gap-1.5 rounded-full border border-amber/60 bg-amber-50 px-4 py-2 text-xs font-extrabold text-navy transition-colors hover:border-teal hover:bg-teal-50 hover:text-teal-700"
              >
                Break-Even CPA Calculator
                <ArrowIcon className="h-3.5 w-3.5 text-teal-700" />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
