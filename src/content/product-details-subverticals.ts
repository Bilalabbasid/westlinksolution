import type { ProductDeepDetails } from "./product-details";

/**
 * Deep-dive specifications for the two genuinely distinct additional home-service
 * trades (`solar-leads` and `windows-and-remodeling-leads`).
 *
 * Sub-intents within existing verticals (e.g. Medicare T65/MAPD/Medigap, ACA/U65,
 * HVAC emergency repair vs. heat pumps, MVA pay-per-call vs. commercial trucking)
 * live on their authoritative parent product pages in `product-details.ts` and
 * `product-editorial.ts` rather than as overlapping keyword-variation pages.
 */
export const subVerticalProductDetails: Record<string, ProductDeepDetails> = {
  "solar-leads": {
    seoTitle: "Residential Solar Leads & Live Transfers | Westlink",
    verticalValue: "Solar",
    defaultFormat: "Web leads",
    segmentsTitle: "Residential solar campaign segments",
    segmentsIntro:
      "Utility-scoped homeowner campaigns built for solar EPCs and dealers without deceptive government-grant clickbait.",
    segments: [
      {
        name: "Exclusive solar consultation web leads",
        format: "Exclusive web leads",
        summary:
          "Verified homeowners with qualifying electric bills ready for a solar savings review and preliminary roof layout.",
      },
      {
        name: "Warm-screened solar live transfers",
        format: "Warm transfers",
        summary:
          "Homeowners screened live for single-family ownership, utility territory, and monthly bill range before hand-off to your setter or closer.",
      },
      {
        name: "Solar + battery storage inquiries",
        format: "Exclusive web leads",
        summary:
          "Homeowners in outage-prone or time-of-use utility markets evaluating solar-plus-storage backup.",
      },
    ],
    comparisonTitle: "Exclusive solar web leads vs. warm transfers",
    comparisonIntro:
      "Align delivery format with whether your team books appointments through setters or qualifies live on call one.",
    formatComparison: [
      {
        format: "Exclusive solar web leads",
        reach: "Instant CRM delivery with utility & electric-bill bracket",
        screening: "Homeowner check, ZIP/utility match, monthly bill floor & documented TCPA consent",
        bestFor: "Installers with fast appointment setters & virtual proposal teams",
      },
      {
        format: "Warm solar live transfers",
        reach: "Screened homeowner handed live to your solar setter/closer",
        screening: "Live ownership, utility provider, roof/shade basics & monthly electric-bill verification",
        bestFor: "Phone floors qualifying bills and locking consultation slots on call one",
      },
    ],
    deliveryFields: [
      "Homeowner name, verified phone, email, and property ZIP code",
      "Single-family homeownership confirmation and utility provider / monthly bill bracket",
      "Roof condition / shade indicator where captured",
      "UTC timestamp, verbatim TCPA consent text, and session certificate where configured",
    ],
    costTitle: "What drives residential solar lead cost",
    costIntro: "Pricing reflects electric-bill floors, utility territory, and single-buyer exclusivity:",
    costFactors: [
      {
        label: "Utility & ZIP selectivity",
        detail: "High-rate utility territories with strong net-metering or TOU economics carry sharper buyer competition.",
      },
      {
        label: "Monthly electric bill threshold",
        detail: "Higher bill floors filter for larger kilowatt system sizes and stronger homeowner savings.",
      },
      {
        label: "Exclusivity & truthful ad copy",
        detail: "Honest savings copy reduces sit-rate cancellations, customer complaints, and compliance exposure.",
      },
      {
        label: "Web leads vs. warm transfers",
        detail: "Transfers guarantee live contact; exclusive web leads lower cost per lead for fast-calling setters.",
      },
    ],
    relatedGuides: [
      { label: "Exclusive vs. Shared Leads: What Changes for Your Team", href: "/blog/exclusive-vs-shared-leads" },
      { label: "TCPA Consent Rules 2026 (FCC 26-67) & Required Records", href: "/blog/tcpa-consent-for-lead-buyers-2026" },
      { label: "Calculate Your Break-Even Solar Lead Cost", href: "/lead-cost-calculator" },
    ],
    extraFaqs: [
      {
        question: "Can we restrict solar leads to specific electric utilities?",
        answer:
          "Yes — ZIP code and electric utility lists are built directly into your campaign specification before launch.",
      },
      {
        question: "Do you provide TrustedForm or session consent proof for solar?",
        answer:
          "Yes, verifiable timestamped consent records (and third-party session certificates where configured) are delivered with web leads.",
      },
    ],
  },

  "windows-and-remodeling-leads": {
    seoTitle: "Windows, Bath & Home Remodeling Leads | Westlink",
    verticalValue: "Home Services",
    defaultFormat: "Web leads",
    segmentsTitle: "Remodeling campaign segments",
    segmentsIntro:
      "County-scoped, homeowner-verified estimate leads separated cleanly by trade and minimum project scope.",
    segments: [
      {
        name: "Multi-window replacement leads",
        format: "Exclusive web leads",
        summary:
          "Homeowners replacing 3+ windows, filtering out single-pane glass repairs and hardware fixes.",
      },
      {
        name: "Bath & shower remodel leads",
        format: "Exclusive web leads",
        summary:
          "Tub-to-shower conversions, walk-in showers, and wet-area remodel inquiries ready for an in-home measure.",
      },
      {
        name: "Siding, doors & exterior upgrades",
        format: "Exclusive web or calls",
        summary:
          "Full exterior replacement inquiries scoped strictly to your active installation counties.",
      },
    ],
    comparisonTitle: "Exclusive remodeling web leads vs. inbound calls",
    comparisonIntro:
      "Built to keep in-home design consultants sitting at kitchen tables with verified homeowners.",
    formatComparison: [
      {
        format: "Exclusive remodeling web leads",
        reach: "Instant CRM delivery with project scope, trade & property ZIP",
        screening: "Homeowner confirmation, minimum project size, county & documented TCPA consent",
        bestFor: "Appointment-setting call centers booking in-home estimates",
      },
      {
        format: "Inbound remodeling calls",
        reach: "Homeowner dials your office directly to book an estimate",
        screening: "County/ZIP routing + agreed billable duration threshold",
        bestFor: "Showrooms and staffed booking desks answering live during business hours",
      },
    ],
    deliveryFields: [
      "Homeowner name, verified phone, email, and property county/ZIP",
      "Specific trade and minimum project scope (e.g. window count or wet-area bath type)",
      "Homeownership confirmation and preferred in-home estimate window",
      "UTC timestamp, source reference, and documented TCPA consent",
    ],
    costTitle: "What drives remodeling lead cost",
    costIntro: "Pricing reflects minimum scope filters, trade economics, and single-buyer exclusivity:",
    costFactors: [
      {
        label: "Minimum project scope",
        detail: "Filtering out small repairs focuses spend on profitable full-project replacement contracts.",
      },
      {
        label: "Single-buyer exclusivity",
        detail: "Eliminates multi-contractor bid wars and protects kitchen-table closing margins.",
      },
      {
        label: "County radius & metro density",
        detail: "Local media competition scales with metro size and homeowner density.",
      },
      {
        label: "Callback speed",
        detail: "Calling back within 5 minutes consistently delivers the highest confirmed sit rate.",
      },
    ],
    relatedGuides: [
      { label: "Speed to Lead: First Five Minutes Playbook", href: "/blog/speed-to-lead-first-five-minutes" },
      { label: "Exclusive vs. Shared Leads: What Changes for Your Team", href: "/blog/exclusive-vs-shared-leads" },
      { label: "Calculate Your Break-Even Remodeling Lead Cost", href: "/lead-cost-calculator" },
    ],
    extraFaqs: [
      {
        question: "Can we buy exclusive window leads in just two or three counties?",
        answer:
          "Yes — we scope by county or ZIP code list and confirm realistic monthly volume before launch.",
      },
      {
        question: "Can we run windows and bath remodeling on separate budgets?",
        answer:
          "Yes, each trade runs on its own written specification, cap, and disposition reporting.",
      },
    ],
  },
};
