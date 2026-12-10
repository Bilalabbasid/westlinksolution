import Link from "next/link";
import { ArrowIcon } from "@/components/ui/Button";

const CARDS = [
  {
    eyebrow: "Process",
    title: "How partnership works",
    body: "Four steps from scoping call to written campaign specification, small test launch, and weekly optimization reviews.",
    href: "/how-it-works",
    cta: "See the 4-step process",
  },
  {
    eyebrow: "Compliance",
    title: "TCPA, CMS TPMO & ACA standards",
    body: "Review how we document consumer consent, FCC 26-67 opt-outs, CMS call recordings, and counsel sign-offs before launch.",
    href: "/compliance",
    cta: "Read compliance standards",
  },
  {
    eyebrow: "Company & FAQ",
    title: "About Westlink & Buyer FAQ",
    body: "Straight answers on exclusivity, return rules, state coverage, operator disclosure, and publisher terms.",
    href: "/faq",
    cta: "Read buyer & publisher FAQ",
    secondary: { label: "About Westlink", href: "/about" },
  },
];

/** Compact teaser cards on the homepage routing visitors to dedicated standalone pages. */
export function QuickOverviewStrip() {
  return (
    <section className="dot-grid py-16 sm:py-20" aria-labelledby="overview-strip-title">
      <div className="container-x">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">How we work</p>
            <h2 id="overview-strip-title" className="mt-2 text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">
              Built for transparency before you spend a dollar.
            </h2>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:underline">
            Talk to partnerships
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>

        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {CARDS.map((card) => (
            <li key={card.href} className="flex flex-col rounded-card border border-line bg-card p-6 shadow-card">
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-teal-700">{card.eyebrow}</p>
              <h3 className="mt-2.5 text-lg font-extrabold tracking-tight text-navy">{card.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{card.body}</p>
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-line pt-4 text-sm font-bold text-teal-700">
                <Link href={card.href} className="inline-flex items-center gap-1.5 hover:underline">
                  {card.cta}
                  <ArrowIcon className="h-4 w-4" />
                </Link>
                {card.secondary ? (
                  <Link href={card.secondary.href} className="text-navy-500 hover:text-teal-700 hover:underline">
                    {card.secondary.label}
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
