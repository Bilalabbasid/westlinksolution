import type { ProductPage } from "./products";

/**
 * Additional genuinely distinct commercial verticals (zero keyword-variation clones).
 * All sub-intents within an existing vertical (e.g. Medicare T65/MAPD/Medigap,
 * ACA/U65, HVAC repairs vs. heat pumps, MVA pay-per-call vs. live transfers)
 * are consolidated deeply into their authoritative parent product page to
 * follow Google Search Central's guidance against doorway and scaled content abuse.
 */
export const subVerticalProducts: ProductPage[] = [
  {
    slug: "solar-leads",
    parent: "home-services-leads",
    name: "Solar installation leads",
    icon: "more",
    badge: "Exclusive web + calls",
    title: "Residential Solar Leads & Live Transfers for Installers",
    description:
      "Residential solar installation leads and calls screened for homeownership, utility bill range, shade/roof suitability, and approved ZIP codes.",
    keywords: [
      "solar leads",
      "residential solar leads",
      "exclusive solar leads",
      "solar live transfers",
      "solar installation leads",
    ],
    h1: "Residential solar leads screened for homeowners in your utility zones.",
    intro:
      "Solar sales teams waste huge budgets on renters, low-bill households, and shaded roofs when buying generic leads. Westlink scopes residential solar campaigns around your exact utility territories, homeowner verification, and monthly electric-bill thresholds — with zero deceptive government-grant clickbait.",
    format: {
      recommended: "Exclusive real-time web leads or warm-screened solar transfers",
      why: "Solar proposals require electric-bill and roof review, making exclusive consultation bookings and qualified transfers far stronger than shared lists.",
    },
    screening: [
      "Verified homeowner of a single-family residence",
      "Service ZIP code and electric utility territory you install in",
      "Average monthly electric bill above your minimum threshold",
      "Roof condition/shade basics and interest in reviewing a solar proposal",
      "Documented TCPA consent and preferred consultation time",
    ],
    buyers: [
      "Residential solar EPCs and installers serving specific utility markets",
      "Solar sales dealers booking virtual or in-home design consultations",
      "Multi-state solar brands requiring strict non-deceptive compliance",
    ],
    timing:
      "Peaks spring through early autumn as utility summer bills climb, running steadily year-round in Sunbelt states.",
    compliance: [
      "Zero 'free solar panels from the government' bait; truthful savings/incentive wording",
      "Documented TCPA consent with session certificates where configured",
      "State contractor and home-improvement solicitation compliance",
    ],
    faqs: [
      {
        question: "Can we filter solar leads by minimum monthly electric bill and utility provider?",
        answer:
          "Yes. Homeownership, approved ZIP/utility footprints, and monthly electric bill ranges are standard screening criteria written into your spec.",
      },
      {
        question: "Do you avoid deceptive 'free government solar' ads?",
        answer:
          "Yes — deceptive government-grant ads attract unqualified homeowners and trigger regulatory scrutiny. All ad messaging is transparent.",
      },
      {
        question: "Are solar leads exclusive?",
        answer:
          "Exclusivity is set per campaign and documented in writing before launch.",
      },
      {
        question: "Web leads or live transfers for solar?",
        answer:
          "Teams with fast appointment setters often start with exclusive real-time web leads; call-center closers running virtual designs frequently pair them with screened transfers.",
      },
    ],
    related: ["roofing-leads", "hvac-leads", "windows-and-remodeling-leads"],
  },
  {
    slug: "windows-and-remodeling-leads",
    parent: "home-services-leads",
    name: "Windows & remodeling leads",
    icon: "more",
    badge: "Exclusive web leads",
    title: "Window Replacement & Home Remodeling Leads | Westlink",
    description:
      "Exclusive window replacement, bath remodel, and siding leads from verified US homeowners in your counties, delivered in real time for in-home estimates.",
    keywords: [
      "window replacement leads",
      "windows leads",
      "home remodeling leads",
      "bath remodel leads",
      "exclusive contractor leads",
    ],
    h1: "Windows, bath & remodeling leads from homeowners ready for estimates.",
    intro:
      "Exterior and interior remodeling companies win when sales reps sit at the kitchen table with verified homeowners planning real multi-window or bath upgrades — not single-pane repair shoppers. We scope remodeling campaigns by trade, minimum project scope, and county.",
    format: {
      recommended: "Exclusive real-time web leads or warm-screened estimate transfers",
      why: "Remodeling projects are planned investments where rapid callback and in-home appointment setting drive conversion.",
    },
    screening: [
      "Verified homeowner in your approved service counties or ZIP codes",
      "Specific project category (multi-window replacement, bath/shower remodel, siding, or doors)",
      "Minimum project size (e.g. 3+ windows rather than single glass repair)",
      "Project timeline and preferred estimate appointment window",
      "Documented TCPA consent record",
    ],
    buyers: [
      "Window and door replacement companies running in-home sales teams",
      "One-day bath and shower remodeling contractors",
      "Multi-trade exterior remodeling brands scaling county by county",
    ],
    timing:
      "Strongest spring through autumn, with steady winter demand for interior bath remodeling and energy-efficient windows.",
    compliance: [
      "State home-improvement contractor licensing",
      "Documented TCPA consent records and opt-out handling",
      "Honest financing and promotional wording reviewed before launch",
    ],
    faqs: [
      {
        question: "Can we require a minimum window count such as 3 or more windows?",
        answer:
          "Yes. Project scope minimums and excluding single-pane glass repairs are standard screening fields in your specification.",
      },
      {
        question: "Do you screen out renters?",
        answer:
          "Yes — homeowner confirmation is built into every remodeling campaign.",
      },
      {
        question: "Can we separate window replacement from bath remodeling campaigns?",
        answer:
          "Yes. Each trade runs on its own specification, geography, and reporting.",
      },
      {
        question: "How fast are remodeling leads delivered?",
        answer:
          "Immediately upon submission via webhook, CRM integration, or email so your appointment setters call within minutes.",
      },
    ],
    related: ["roofing-leads", "solar-leads", "hvac-leads"],
  },
];
