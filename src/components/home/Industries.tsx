"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useEffect, useId, useRef, useState } from "react";
import { landingNav } from "@/content/landing";
import { products } from "@/content/products";
import { industries, type IndustryId } from "@/content/industries";
import { ServiceIcon } from "./ServiceIcon";
import { OpenOnboardingButton } from "@/components/forms/OpenOnboardingButton";
import { ArrowIcon } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<IndustryId, React.ReactNode> = {
  insurance: (
    <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  ),
  "home-services": (
    <path d="M4 11 12 4l8 7M6 10v9h12v-9M10 19v-5h4v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  ),
  "finance-insurance": (
    <path d="M4 19h16M6 16V9M10 16V6M14 16v-4M18 16V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  ),
  "legal-insurance": (
    <path d="M12 4v16M5 8h14M7 8l-3 6c1 1.5 2.5 2 3.5 2s2.5-.5 3.5-2L8 8M17 8l-3 6c1 1.5 2.5 2 3.5 2s2.5-.5 3.5-2L18 8M8 20h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  ),
};

const landingFor = (id: string) => landingNav.find((l) => l.industry === id);
const productFor = (industryId: string, icon: string) => {
  const parent = landingFor(industryId)?.href.replace(/^\//, "");
  return products.find((p) => p.parent === parent && p.icon === icon);
};

export function Industries() {
  const [active, setActive] = useState<IndustryId>("insurance");
  const baseId = useId();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const reduce = useReducedMotionSafe();

  // Support deep links like /#industries-legal.
  useEffect(() => {
    const apply = () => {
      const match = window.location.hash.match(/^#industries-([a-z-]+)$/);
      if (match && industries.some((i) => i.id === match[1])) setActive(match[1] as IndustryId);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % industries.length;
    if (e.key === "ArrowLeft") next = (index - 1 + industries.length) % industries.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = industries.length - 1;
    const id = industries[next].id;
    setActive(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <section id="industries" className="relative scroll-mt-24 overflow-hidden bg-white py-20 sm:py-28" aria-labelledby="industries-title">
      <div className="container-x">
        <SectionHeading
          id="industries-title"
          eyebrow="Industries and services"
          title="Lead generation for insurance, home services, finance, and legal."
          description="Pick an industry to see the leads and call campaigns we run and what you receive as a partner."
          align="center"
        />

        <div role="tablist" aria-label="Industries" className="mt-8 flex gap-2 overflow-x-auto pb-2 sm:justify-center">
          {industries.map((ind, i) => {
            const selected = ind.id === active;
            return (
              <button
                key={ind.id}
                ref={(el) => {
                  tabRefs.current[ind.id] = el;
                }}
                role="tab"
                id={`${baseId}-tab-${ind.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${ind.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(ind.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`flex flex-none items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition-all duration-200 ${
                  selected ? "border-navy bg-navy text-white shadow-[0_10px_24px_-12px_rgba(20,37,61,0.6)]" : "border-line-strong bg-white text-navy hover:-translate-y-0.5 hover:border-teal hover:text-teal-700"
                }`}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  {icons[ind.id]}
                </svg>
                {ind.label}
              </button>
            );
          })}
        </div>

        {industries.map((ind) => {
          const selected = ind.id === active;
          return (
            <div
              key={ind.id}
              role="tabpanel"
              id={`${baseId}-panel-${ind.id}`}
              aria-labelledby={`${baseId}-tab-${ind.id}`}
              hidden={!selected}
              tabIndex={0}
              className="mt-8 rounded-[1.75rem] border border-line bg-canvas p-6 shadow-card sm:p-8 lg:p-10"
            >
              <motion.div
                key={ind.id}
                initial={false}
                animate={reduce ? undefined : { opacity: selected ? 1 : 0, y: selected ? 0 : 6 }}
                transition={{ duration: 0.24, ease: [0.2, 0.7, 0.2, 1] }}
                className="grid gap-10 lg:grid-cols-[1fr_1.15fr]"
              >
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">{ind.eyebrow}</p>
                  <h3 className="mt-3 text-balance text-2xl font-extrabold tracking-[-0.02em] text-navy sm:text-[2rem]">{ind.headline}</h3>
                  <p className="mt-4 leading-relaxed text-ink-muted">{ind.description}</p>
                  <p className="mt-3 font-semibold text-navy">{ind.tagline}</p>
                  <p className="mt-4 rounded-xl border border-amber/40 bg-amber-50 px-4 py-3 text-sm text-navy">{ind.buyerNote}</p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <OpenOnboardingButton
                      variant="primary"
                      verticals={
                        ind.id === "insurance"
                          ? ["Medicare", "Final Expense", "Life Insurance"]
                          : ind.id === "home-services"
                            ? ["Home Services", "HVAC"]
                            : ind.id === "finance-insurance"
                              ? ["Debt Settlement", "Student Loans"]
                              : ["MVA", "SSDI", "Torts"]
                      }
                    >
                      Discuss a {ind.label.toLowerCase()} campaign
                      <ArrowIcon />
                    </OpenOnboardingButton>
                    {landingFor(ind.id) ? (
                      <Link href={landingFor(ind.id)!.href} className="inline-flex items-center gap-1.5 px-1 text-sm font-bold text-teal-700 hover:underline">
                        More about {landingFor(ind.id)!.label.toLowerCase()}
                        <ArrowIcon className="h-4 w-4" />
                      </Link>
                    ) : null}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-extrabold uppercase tracking-[0.14em] text-ink-subtle">Campaign types</h4>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {ind.subServices.map((s) => (
                      <li
                        key={s.name}
                        className="group relative overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-card-hover"
                      >
                        {(() => {
                          const product = productFor(ind.id, s.icon);
                          const inner = (
                            <>
                              <span className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-teal/15 to-transparent transition-transform duration-500 group-hover:scale-150" aria-hidden="true" />
                              <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal via-teal-700 to-amber opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
                              <span className="relative flex items-start justify-between gap-3">
                                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-navy text-amber shadow-[0_10px_20px_-12px_rgba(20,37,61,0.7)] transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                  <ServiceIcon name={s.icon} className="h-6 w-6" />
                                </span>
                                {product ? (
                                  <span className="rounded-full border border-teal/30 bg-teal-50 px-2.5 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-teal-700">{product.badge}</span>
                                ) : null}
                              </span>
                              <span className="relative mt-4 block text-base font-extrabold tracking-tight text-navy">{s.name}</span>
                              <span className="relative mt-1.5 block text-sm leading-relaxed text-ink-muted">{s.summary}</span>
                            </>
                          );
                          return product ? (
                            <Link href={`/${product.parent}/${product.slug}`} className="flex h-full flex-col p-5 text-left" aria-label={`${s.name}: see campaign details`}>
                              {inner}
                              <span className="relative mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-teal-700">
                                See campaign details
                                <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                              </span>
                            </Link>
                          ) : (
                            <div className="flex h-full flex-col p-5 text-left">{inner}</div>
                          );
                        })()}
                      </li>
                    ))}
                  </ul>
                  <h4 className="mt-7 text-sm font-extrabold uppercase tracking-[0.14em] text-ink-subtle">What partners receive</h4>
                  <ul className="mt-3 space-y-2">
                    {ind.deliverables.map((d) => (
                      <li key={d} className="flex gap-3 text-sm text-navy">
                        <span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-amber" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          );
        })}

        {/* Always-visible campaign directory so visitors and crawlers can jump directly to every vertical & product page in one click. */}
        <div className="mt-8 rounded-2xl border border-line bg-canvas/70 p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-ink-subtle">All campaign pages</h3>
            <div className="flex flex-wrap gap-3 text-xs font-bold text-teal-700">
              <Link href="/pay-per-call-leads" className="hover:underline">
                Pay-per-call campaigns →
              </Link>
              <Link href="/live-transfer-leads" className="hover:underline">
                Live transfer campaigns →
              </Link>
              <Link href="/lead-cost-calculator" className="hover:underline">
                Break-even lead cost calculator →
              </Link>
            </div>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {products.map((p) => (
              <li key={`${p.parent}/${p.slug}`}>
                <Link
                  href={`/${p.parent}/${p.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-bold text-navy transition-colors hover:border-teal hover:bg-teal-50 hover:text-teal-700"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
