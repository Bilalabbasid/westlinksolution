"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { hasContactPhone, siteConfig } from "@/config/site";
import { landingNav } from "@/content/landing";
import { handleHashClick } from "@/lib/scrollToHash";
import { OpenOnboardingButton } from "@/components/forms/OpenOnboardingButton";
import { ContactLink } from "@/components/ui/ContactLink";
import { Logo } from "./Logo";

const TOP_PRODUCTS = [
  { label: "Medicare leads & T65", href: "/insurance-leads/medicare-leads" },
  { label: "Final expense live transfers", href: "/insurance-leads/final-expense-leads" },
  { label: "ACA & Under-65 health leads", href: "/insurance-leads/health-insurance-leads" },
  { label: "Auto & home insurance leads", href: "/insurance-leads/auto-insurance-leads" },
  { label: "Life & mortgage protection", href: "/insurance-leads/mortgage-protection-leads" },
  { label: "MVA leads for attorneys", href: "/legal-intake-leads/mva-leads" },
  { label: "HVAC pay-per-call", href: "/home-services-leads/hvac-leads" },
  { label: "Debt & student loan transfers", href: "/debt-settlement-leads/debt-settlement-live-transfers" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [campaignsOpen, setCampaignsOpen] = useState(false);
  const menuId = useId();
  const dropdownId = useId();
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close campaigns dropdown on outside click or Escape.
  useEffect(() => {
    if (!campaignsOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCampaignsOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCampaignsOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [campaignsOpen]);

  // Close the menu on viewport growth and Escape; links close it on click.
  useEffect(() => {
    if (!menuOpen) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    return () => {
      mq.removeEventListener("change", onChange);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled || menuOpen ? "border-line bg-white/92 shadow-[0_4px_24px_-16px_rgba(20,37,61,0.3)] backdrop-blur-md" : "border-transparent bg-canvas/85 backdrop-blur-sm"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="rounded-lg" aria-label={`${siteConfig.brandName} home`}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setCampaignsOpen(true)}
            onMouseLeave={() => setCampaignsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={campaignsOpen}
              aria-controls={dropdownId}
              onClick={() => setCampaignsOpen((o) => !o)}
              className="group relative inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-navy-500 transition-colors hover:text-teal-700"
            >
              Campaigns
              <svg className={`h-3.5 w-3.5 transition-transform duration-200 ${campaignsOpen ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div
              id={dropdownId}
              hidden={!campaignsOpen}
              className="absolute left-0 top-full w-[34rem] pt-2"
            >
              <div className="grid grid-cols-2 gap-4 rounded-2xl border border-line bg-white p-5 shadow-modal">
                <div>
                  <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-ink-subtle">Verticals & formats</p>
                  <ul className="mt-2.5 space-y-1">
                    <li>
                      <Link
                        href="/industries"
                        onClick={() => setCampaignsOpen(false)}
                        className="block rounded-lg px-2.5 py-1.5 text-sm font-extrabold text-teal-700 transition-colors hover:bg-teal-50"
                      >
                        All Industries &amp; Campaigns →
                      </Link>
                    </li>
                    {landingNav.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setCampaignsOpen(false)}
                          className="block rounded-lg px-2.5 py-1.5 text-sm font-semibold text-navy transition-colors hover:bg-teal-50 hover:text-teal-700"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 border-t border-line pt-3">
                    <Link
                      href="/lead-cost-calculator"
                      onClick={() => setCampaignsOpen(false)}
                      className="flex items-center justify-between rounded-lg bg-amber-50 px-2.5 py-2 text-xs font-extrabold text-navy transition-colors hover:bg-amber-100"
                    >
                      <span>Lead Cost & CPA Calculator</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
                <div>
                  <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-ink-subtle">Popular campaigns</p>
                  <ul className="mt-2.5 space-y-1">
                    {TOP_PRODUCTS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setCampaignsOpen(false)}
                          className="block rounded-lg px-2.5 py-1.5 text-sm font-semibold text-navy-500 transition-colors hover:bg-teal-50 hover:text-teal-700"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/publisher-partnerships"
            className="group relative rounded-lg px-2.5 py-2 text-sm font-semibold text-navy-500 transition-colors hover:text-teal-700"
          >
            Publishers
            <span className="absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-teal transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
          </Link>

          {siteConfig.nav
            .filter((item) => item.href !== "/industries" && item.href !== "/faq")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleHashClick}
                className="group relative rounded-lg px-2.5 py-2 text-sm font-semibold text-navy-500 transition-colors hover:text-teal-700"
              >
                {item.label}
                <span className="absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-teal transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
              </Link>
            ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {hasContactPhone() ? (
            <ContactLink
              kind="phone"
              value={siteConfig.contact.phone}
              href={siteConfig.contact.phoneHref}
              className="hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-extrabold text-navy transition-colors hover:bg-teal-50 hover:text-teal-700 xl:inline-flex"
            >
              <svg className="h-3.5 w-3.5 text-teal-700" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.5 1.5C9.6 20.5 3.5 14.4 3.5 5.5A1.5 1.5 0 0 1 5 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              {siteConfig.contact.phone}
            </ContactLink>
          ) : null}
          <OpenOnboardingButton variant="primary">{siteConfig.cta.primary}</OpenOnboardingButton>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-navy lg:hidden"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {menuOpen ? (
              <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile panel */}
      <div
        id={menuId}
        ref={panelRef}
        hidden={!menuOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <nav className="container-x flex flex-col py-3" aria-label="Mobile">
          <p className="px-3 pb-1 pt-2 text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-ink-subtle">Campaigns</p>
          <div className="grid grid-cols-2 gap-1 pb-2">
            {landingNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-navy transition-colors hover:bg-teal-50 hover:text-teal-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/lead-cost-calculator"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg bg-amber-50 px-3 py-2.5 text-sm font-extrabold text-navy"
          >
            Lead Cost & CPA Calculator →
          </Link>
          <div className="mt-2 border-t border-line pt-2">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  setMenuOpen(false);
                  handleHashClick(e);
                }}
                className="block rounded-lg px-3 py-2.5 text-base font-semibold text-navy transition-colors hover:bg-teal-50 hover:text-teal-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-2 space-y-2 border-t border-line pt-3">
            {hasContactPhone() ? (
              <ContactLink
                kind="phone"
                value={siteConfig.contact.phone}
                href={siteConfig.contact.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-line-strong px-4 py-2.5 text-sm font-bold text-navy"
              >
                Call / WhatsApp {siteConfig.contact.phone}
              </ContactLink>
            ) : null}
            <OpenOnboardingButton variant="primary" className="w-full">
              {siteConfig.cta.primary}
            </OpenOnboardingButton>
          </div>
        </nav>
      </div>
    </header>
  );
}
