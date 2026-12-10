import { subVerticalProductDetails } from "./product-details-subverticals";
export {
  productEditorialGuides,
  type AuthoritativeSource,
  type ProductEditorialGuide,
  type ProductMistakeFix,
} from "./product-editorial";

/**
 * Deep vertical-specific content rendered on each `/[slug]/[product]` page.
 * Kept separate from `products.ts` so `src/proxy.ts` does not bundle rich page copy.
 */

export interface ProductSegment {
  name: string;
  format: string;
  summary: string;
}

export interface ProductFormatRow {
  format: string;
  reach: string;
  screening: string;
  bestFor: string;
}

export interface ProductDeepDetails {
  /** Exact 50–62 char <title> rendered verbatim for strong SERP CTR. */
  seoTitle: string;
  /** Exact vertical string in `src/content/verticals.ts` for modal pre-selection. */
  verticalValue: string;
  /** Default format pill pre-selected in the inline QuickCampaignForm. */
  defaultFormat: "Live transfers" | "Pay-per-call" | "Web leads" | "Not sure yet";
  /** Sub-campaign types targeting real buyer sub-intents (e.g. T65, Medigap, Heat Pump). */
  segmentsTitle: string;
  segmentsIntro: string;
  segments: ProductSegment[];
  /** Tailored comparison table across delivery formats (including aged/direct mail where searched). */
  comparisonTitle: string;
  comparisonIntro: string;
  formatComparison: ProductFormatRow[];
  /** Exact record & consent fields passed with every lead or call. */
  deliveryFields: string[];
  /** Honest drivers of pricing without invented price sheets. */
  costTitle: string;
  costIntro: string;
  costFactors: Array<{ label: string; detail: string }>;
  /** Supporting guides & tools to build tight topical clusters. */
  relatedGuides: Array<{ label: string; href: string }>;
  /** Additional GSC-intent FAQs appended to the product's base FAQs. */
  extraFaqs: Array<{ question: string; answer: string }>;
}

const coreProductDetails: Record<string, ProductDeepDetails> = {
  "medicare-leads": {
    seoTitle: "Medicare Leads, T65 & Live Transfers for Agents | Westlink",
    verticalValue: "Medicare",
    defaultFormat: "Live transfers",
    segmentsTitle: "Medicare lead types we scope by plan and enrollment window",
    segmentsIntro:
      "Medicare agencies rarely want one generic bucket of calls. Campaigns are segmented by Turning 65 (T65), Medicare Advantage (MA/MAPD), Medicare Supplement (Medigap), and seasonal enrollment periods so transfers match your carrier appointments.",
    segments: [
      {
        name: "Turning 65 (T65) Medicare leads",
        format: "Live transfers or web leads",
        summary:
          "Beneficiaries approaching their Initial Enrollment Period who are comparing Original Medicare, Medigap, and Advantage plans for the first time. Runs year-round for steady monthly production.",
      },
      {
        name: "Medicare Advantage (MA / MAPD) leads",
        format: "Live transfers & inbound calls",
        summary:
          "Current beneficiaries reviewing Part C plan benefits, networks, or prescription coverage during AEP, OEP, or qualifying Special Enrollment Periods (SEP), filtered by your approved counties and states.",
      },
      {
        name: "Medicare Supplement (Medigap) leads",
        format: "Live transfers or callback web leads",
        summary:
          "Shoppers comparing Plan G, Plan N, or rate increases on an existing Medigap policy. Screened for current coverage type, state, and interest in speaking with a licensed agent.",
      },
      {
        name: "Inbound Medicare calls",
        format: "Pay-per-call",
        summary:
          "Direct inbound calls from beneficiaries responding to Medicare search or media placements, routed to your licensed phone queue during AEP/OEP or business hours with agreed duration thresholds.",
      },
    ],
    comparisonTitle: "Medicare live transfers vs. inbound calls, direct mail, and aged leads",
    comparisonIntro:
      "Agents comparing Medicare lead vendors usually weigh real-time live transfers against inbound pay-per-call, Medicare direct mail leads, or aged Medicare leads. Each format changes who screens the caller and how your licensed agents spend their day.",
    formatComparison: [
      {
        format: "Medicare live transfers",
        reach: "Warm hand-off to your licensed agent after screening",
        screening: "Age/T65 status, state/county, current plan type, and enrollment window confirmed live",
        bestFor: "Telesales agencies, FMOs, and agents who want high-intent conversations without dialing lists",
      },
      {
        format: "Inbound Medicare calls (pay-per-call)",
        reach: "Beneficiary dials a tracked number routed directly to your queue",
        screening: "Geo/state routing and minimum billable call duration; your agent handles eligibility",
        bestFor: "Staffed AEP/OEP call centers able to answer high call volume on the first ring",
      },
      {
        format: "Real-time Medicare web leads",
        reach: "Delivered to your CRM/email moments after form submission",
        screening: "Form answers for age, ZIP, current coverage, and documented consent record",
        bestFor: "Independent agents and dialer teams with a fast sub-5-minute callback process",
      },
      {
        format: "Direct mail & aged Medicare leads (comparison)",
        reach: "Mail reply cards (slower turnaround) or older unclosed records",
        screening: "Self-reported card data or prior form fills; requires heavy outbound dialing",
        bestFor: "Field agents working local ZIP drops or dialer teams prioritizing low cost per contact over live intent",
      },
    ],
    deliveryFields: [
      "Beneficiary name, callback phone, state, and county/ZIP code",
      "Age or Turning 65 (T65) window and current coverage type (Original, MA, or Medigap)",
      "Enrollment window trigger (IEP/T65, AEP, OEP, or SEP) where captured",
      "Timestamp, lead source, and documented consent text (plus session certificate where applicable)",
      "Call recording access and pre-transfer script record when configured in your campaign spec",
    ],
    costTitle: "What drives Medicare lead cost",
    costIntro:
      "We do not publish a flat national price sheet because Medicare lead pricing changes meaningfully with geography, timing, and screening. Four levers decide your written quote:",
    costFactors: [
      {
        label: "Delivery format & screening depth",
        detail: "Screened live transfers cost more per contact than real-time web leads because a campaign agent qualifies age, state, and enrollment window before your licensed agent picks up.",
      },
      {
        label: "Plan focus (T65, Medigap, or MAPD)",
        detail: "Narrow filters — such as Turning 65 Medigap shoppers in a handful of counties — require tighter targeting than broad multi-state Advantage campaigns.",
      },
      {
        label: "Exclusivity & call routing rules",
        detail: "Exclusive web leads and dedicated single-buyer call lines are priced differently from shared distribution. Your specification states the rule in writing.",
      },
      {
        label: "Seasonality (AEP vs. year-round T65)",
        detail: "Demand and media competition peak during AEP and OEP. Year-round Turning 65 campaigns help agencies smooth acquisition cost outside Q4.",
      },
    ],
    relatedGuides: [
      { label: "Medicare Leads for Agents: T65, Advantage, Supplement & Transfers", href: "/blog/medicare-leads-guide-t65-advantage-supplement" },
      { label: "How to Generate & Buy Compliant Medicare Leads (CMS TPMO & SOA)", href: "/blog/how-to-generate-compliant-medicare-leads" },
      { label: "TCPA Consent Rules for Lead Buyers in 2026 (FCC 26-67)", href: "/blog/tcpa-consent-for-lead-buyers-2026" },
      { label: "Calculate Your Break-Even Medicare Lead Cost", href: "/lead-cost-calculator" },
    ],
    extraFaqs: [
      {
        question: "What is a Turning 65 (T65) Medicare lead?",
        answer:
          "A Turning 65 (T65) lead is a consumer approaching age 65 and entering their Medicare Initial Enrollment Period. Because T65 shoppers are choosing between Original Medicare, Medicare Advantage, and Medigap for the first time, T65 campaigns run steadily all year rather than only during AEP.",
      },
      {
        question: "How do Medicare live transfers compare to aged or direct mail Medicare leads?",
        answer:
          "Aged Medicare leads and direct mail reply cards cost less per record upfront, but require significant outbound dialing and have longer lag times. Live transfers connect your licensed agent immediately with a screened beneficiary already on the phone, which often lowers cost per enrolled policy when your agents close well on live calls.",
      },
      {
        question: "Can Medicare agents cross-sell final expense or life insurance?",
        answer:
          "Many agencies run separate final expense or life insurance campaigns alongside Medicare, or follow carrier and CMS rules when discussing non-Medicare products after an approved scope of appointment. Confirm cross-sell disclosures with your compliance officer.",
      },
    ],
  },

  "mva-leads": {
    seoTitle: "MVA Leads for Attorneys: Live Transfers & Calls | Westlink",
    verticalValue: "MVA",
    defaultFormat: "Live transfers",
    segmentsTitle: "Motor vehicle accident (MVA) intake campaigns for law firms",
    segmentsIntro:
      "Not every personal injury firm wants the same case profile. Westlink scopes MVA lead campaigns around your firm's exact liability, injury, medical treatment, and jurisdictional criteria before a single call hits your intake desk.",
    segments: [
      {
        name: "MVA live transfers for attorneys",
        format: "Screened live transfers",
        summary:
          "An intake specialist screens the injured caller for accident date, fault, injuries, medical treatment, and lack of current attorney representation before warm-transferring to your firm.",
      },
      {
        name: "Pay-per-call motor vehicle accident leads",
        format: "Inbound pay-per-call",
        summary:
          "Direct inbound calls from people injured in auto collisions, routed to your firm's intake line in your target states with an agreed billable duration threshold and call recording.",
      },
      {
        name: "Auto, trucking & rideshare accident criteria",
        format: "Custom-scoped transfers",
        summary:
          "Campaign scripts can flag passenger-vehicle collisions, commercial truck crashes, motorcycle accidents, and rideshare incidents separately so high-priority matters route straight to senior intake.",
      },
      {
        name: "Real-time MVA web intake leads",
        format: "Exclusive web leads",
        summary:
          "Structured form submissions with accident date, state, injury description, and consent record delivered directly to your legal CRM (Lead Docket, Clio, Litify, or webhook) for immediate callback.",
      },
    ],
    comparisonTitle: "MVA live transfers vs. pay-per-call and web intake leads",
    comparisonIntro:
      "Personal injury firms and legal intake centers choose between live transfers, direct pay-per-call, and web leads based on intake staffing, after-hours coverage, and target cost per signed retainer.",
    formatComparison: [
      {
        format: "Screened MVA live transfers",
        reach: "Warm hand-off to your intake specialist with screening summary",
        screening: "Date of accident, not at fault, injury & treatment status, no current attorney, approved state",
        bestFor: "PI law firms protecting senior intake staff from represented, at-fault, or property-damage-only callers",
      },
      {
        format: "Pay-per-call MVA leads",
        reach: "Injured caller dials directly into your intake phone queue",
        screening: "State/geo routing plus minimum call duration and written disqualification rules",
        bestFor: "High-capacity intake call centers staffed with fast screeners and 24/7 or extended coverage",
      },
      {
        format: "Real-time MVA web leads",
        reach: "Posted straight to your intake CRM or webhook within seconds",
        screening: "Form-captured accident date, state, injury/treatment answers, and consent timestamp",
        bestFor: "Firms with a dedicated sub-2-minute outbound intake team and automated SMS/call follow-up",
      },
    ],
    deliveryFields: [
      "Caller name, phone number, email (where captured), accident state, and state of residence",
      "Date of collision and confirmation it falls inside your firm's accepted lookback window",
      "Reported injury, medical treatment status, and police report / fault answers as stated by the caller",
      "Confirmation the caller is not currently represented by another attorney",
      "Timestamp, source, consent record, and call recording link where configured with your counsel",
    ],
    costTitle: "What determines MVA lead pricing for law firms",
    costIntro:
      "Motor vehicle accident intake pricing varies significantly by state, screening stringency, and format. We quote in writing after confirming four parameters:",
    costFactors: [
      {
        label: "Jurisdiction & metro competition",
        detail: "State tort laws, insurance minimums, and regional ad competition make states like Florida, Texas, California, and Georgia price differently from mid-sized markets.",
      },
      {
        label: "Lookback window & treatment requirements",
        detail: "Tighter filters — such as accidents within 30 days with emergency-room or doctor treatment already completed — narrow volume and adjust per-call pricing.",
      },
      {
        label: "Live transfer vs. pay-per-call vs. web lead",
        detail: "Pre-screened live transfers carry higher per-contact cost than raw web leads, while cutting time spent disqualifying unviable calls.",
      },
      {
        label: "Intake hours & return window",
        detail: "Clear return reasons (already represented, outside state, property damage only) and agreed dispute windows keep effective cost per signed case predictable.",
      },
    ],
    relatedGuides: [
      { label: "MVA Leads for Attorneys: Pay-Per-Call, Transfers & Intake Guide", href: "/blog/mva-leads-for-attorneys-intake-guide" },
      { label: "Calculate Your Break-Even Cost Per MVA Lead", href: "/lead-cost-calculator" },
      { label: "TCPA Consent Rules for Lead Buyers in 2026", href: "/blog/tcpa-consent-for-lead-buyers-2026" },
      { label: "How to Vet a Lead Generation Company (12 Questions)", href: "/blog/how-to-vet-a-lead-generation-company" },
    ],
    extraFaqs: [
      {
        question: "What does MVA leads mean in legal marketing?",
        answer:
          "MVA stands for Motor Vehicle Accident. MVA leads are inquiries or inbound calls from individuals injured in car, truck, motorcycle, or rideshare collisions who are seeking legal representation from a personal injury attorney.",
      },
      {
        question: "Can you exclude property-damage-only and already-represented callers?",
        answer:
          "Yes. Injury sustained, no current attorney representation, accident date window, and target state are standard disqualifiers written into your MVA campaign specification and return policy.",
      },
      {
        question: "Do you sell MVA leads to law firms only, or also clinics?",
        answer:
          "Westlink scopes legal intake campaigns for licensed law firms and legal intake centers. Any non-legal campaign is evaluated separately and subject to applicable state rules and your own compliance review.",
      },
    ],
  },

  "hvac-leads": {
    seoTitle: "HVAC Pay-Per-Call & Heating and Cooling Leads | Westlink",
    verticalValue: "HVAC",
    defaultFormat: "Pay-per-call",
    segmentsTitle: "HVAC, heating, cooling & heat pump lead campaigns",
    segmentsIntro:
      "An emergency no-cool call in July and a planned heat pump replacement quote in April need completely different delivery formats. We split HVAC service leads and installation campaigns to match how your dispatchers and comfort advisors work.",
    segments: [
      {
        name: "HVAC pay-per-call repair leads",
        format: "Inbound pay-per-call",
        summary:
          "Urgent inbound calls from homeowners with broken air conditioning, failed furnaces, refrigerant leaks, or thermostat issues routed directly to your dispatch line in your exact ZIP codes.",
      },
      {
        name: "Heat pump & system installation leads",
        format: "Exclusive web leads or calls",
        summary:
          "Homeowners requesting estimates for full AC replacements, high-efficiency heat pump installations, ductwork, or furnace upgrades — scoped by county and homeowner status.",
      },
      {
        name: "Heating and cooling service & tune-up leads",
        format: "Calls + web leads",
        summary:
          "Shoulder-season spring AC tune-ups and fall furnace inspections that keep technicians booked between peak weather spikes and feed maintenance memberships.",
      },
      {
        name: "Multi-market HVAC brand routing",
        format: "ZIP-routed pay-per-call",
        summary:
          "Separate tracked lines, hours, and concurrency caps for each branch or franchise territory so calls never spill outside a location's service radius.",
      },
    ],
    comparisonTitle: "HVAC pay-per-call vs. real-time web leads",
    comparisonIntro:
      "Most heating and cooling contractors pair inbound pay-per-call for urgent repairs with web leads for scheduled replacement estimates.",
    formatComparison: [
      {
        format: "HVAC pay-per-call (inbound calls)",
        reach: "Homeowner calls a tracked number routed live to your dispatcher",
        screening: "Exact ZIP code filtering, business/emergency hours, and minimum call duration threshold",
        bestFor: "AC repair, furnace breakdown, and same-day HVAC service calls where the first answer books the truck",
      },
      {
        format: "Real-time HVAC web leads",
        reach: "Delivered immediately to your CRM (ServiceTitan, Housecall Pro, Jobber, or email)",
        screening: "Homeowner vs. renter, repair vs. install/heat pump, ZIP code, and callback preference",
        bestFor: "Full system replacements, heat pump upgrades, and scheduled estimate visits",
      },
      {
        format: "Dedicated exclusive routing vs. shared",
        reach: "Calls ring one contractor at a time; web exclusivity set in your written spec",
        screening: "Written return rules for out-of-area ZIPs, renters (when excluded), and wrong numbers",
        bestFor: "Contractors tired of competing against four other companies on the same shared directory lead",
      },
    ],
    deliveryFields: [
      "Homeowner name, phone number, and verified service ZIP code / city",
      "Job category: AC repair, furnace repair, heat pump, full replacement, or maintenance",
      "Property ownership status (homeowner vs. renter) when specified",
      "Call timestamp, call duration, and recording (for pay-per-call campaigns)",
      "Documented consent record and source metadata for web lead follow-ups",
    ],
    costTitle: "What affects HVAC pay-per-call and lead pricing",
    costIntro:
      "Heating and cooling lead pricing depends on your market, job mix, and call rules rather than a generic flat rate:",
    costFactors: [
      {
        label: "Repair calls vs. installation & heat pump leads",
        detail: "Full HVAC replacement and heat pump installation inquiries carry higher ticket sizes and different competition than diagnostic service calls.",
      },
      {
        label: "Service area & seasonal weather spikes",
        detail: "Major Sunbelt metros in July and Northern metros in January see heavier ad competition; ZIP-code scoping keeps spend focused on profitable neighborhoods.",
      },
      {
        label: "Billable call duration threshold",
        detail: "Your written specification defines the exact seconds required for an inbound call to be billable and how wrong numbers or out-of-area calls are credited.",
      },
      {
        label: "Concurrency caps & dispatch hours",
        detail: "Setting simultaneous-call caps matched to your CSRs prevents unanswered calls during sudden heat waves or cold snaps.",
      },
    ],
    relatedGuides: [
      { label: "HVAC Pay-Per-Call & Heating/Cooling Leads Guide", href: "/blog/hvac-pay-per-call-and-heating-cooling-leads" },
      { label: "Calculate Your Break-Even HVAC Lead Cost", href: "/lead-cost-calculator" },
      { label: "Pay-Per-Call vs. Live Transfers vs. Web Leads", href: "/blog/pay-per-call-vs-live-transfers-vs-web-leads" },
      { label: "Speed to Lead: First Five Minutes Playbook", href: "/blog/speed-to-lead-first-five-minutes" },
    ],
    extraFaqs: [
      {
        question: "How does HVAC pay-per-call billing work?",
        answer:
          "You only pay for inbound calls that exceed the agreed duration threshold in your specification and match your criteria, such as your service ZIP codes and residential HVAC need. Short hang-ups, robocalls, and out-of-area callers are excluded under written billing rules.",
      },
      {
        question: "Can we buy heat pump and full-replacement leads separately from AC repairs?",
        answer:
          "Yes. Repair calls and replacement/heat-pump inquiries can be scoped as separate campaigns with their own budgets, hours, and routing numbers so comfort advisors and repair dispatchers stay separated.",
      },
    ],
  },

  "life-insurance-leads": {
    seoTitle: "Life Insurance Leads: Term, Whole Life & Calls | Westlink",
    verticalValue: "Life Insurance",
    defaultFormat: "Live transfers",
    segmentsTitle: "Term life, whole life & mortgage protection campaigns",
    segmentsIntro:
      "Life insurance buyers differ sharply by age, face amount, and trigger event. We scope term life, whole life, and mortgage protection campaigns to match your carrier underwriting appetite and agent workflow.",
    segments: [
      {
        name: "Term life insurance leads & warm transfers",
        format: "Warm transfers or web leads",
        summary:
          "Families and income-earners comparing 10-, 20-, or 30-year term quotes after a child, marriage, or income milestone. Screened for age, state, coverage amount, and tobacco status.",
      },
      {
        name: "Whole life & cash-value insurance leads",
        format: "Exclusive web leads or transfers",
        summary:
          "Buyers evaluating permanent coverage, legacy planning, or cash-value policies who expect a consultative conversation with a licensed producer.",
      },
      {
        name: "Mortgage protection life leads",
        format: "Real-time web leads or calls",
        summary:
          "Homeowners looking to protect a new or refinanced mortgage against death or disability, scoped to the states and age brackets your carriers write.",
      },
      {
        name: "Senior life & Medicare cross-sell programs",
        format: "Live transfers",
        summary:
          "Separate senior life or final-expense-adjacent campaigns for agencies that write both Medicare and life insurance in the same licensed states.",
      },
    ],
    comparisonTitle: "Real-time life leads vs. live transfers, telemarketing & direct mail",
    comparisonIntro:
      "Life agencies often compare real-time web leads, warm phone transfers, telemarketing lists, and direct mail. The right choice depends on whether you book appointments or close on the first call.",
    formatComparison: [
      {
        format: "Warm live transfers for life quotes",
        reach: "Screened prospect handed live to your licensed telesales agent",
        screening: "Age, state, coverage goal, approximate face amount, and readiness to get a quote",
        bestFor: "Telesales life agencies closing simplified-issue term or whole life on the first phone call",
      },
      {
        format: "Real-time exclusive web leads",
        reach: "Posted directly to your CRM or dialer seconds after submission",
        screening: "Self-reported age, state, coverage amount, tobacco use, and documented TCPA consent",
        bestFor: "Independent agents and appointment-setters with a structured 5-minute callback and SMS cadence",
      },
      {
        format: "Direct mail & telemarketing leads (comparison)",
        reach: "Mail cards (weeks of lag) or cold outbound lists (higher compliance risk)",
        screening: "Minimal pre-qualification; requires manual follow-up or strict DNC/consent vetting",
        bestFor: "Field agents working local territories who prefer physical mail drops over real-time digital intent",
      },
    ],
    deliveryFields: [
      "Prospect full name, verified phone, email, state, and ZIP code",
      "Age range, coverage goal (term, whole life, mortgage protection), and target face amount",
      "Tobacco use and existing coverage answers as volunteered",
      "Submission timestamp, source URL/script reference, and TCPA consent record",
      "Call recording link when configured on live transfer or inbound call campaigns",
    ],
    costTitle: "What drives life insurance lead cost",
    costIntro:
      "Life insurance lead pricing reflects underwriting selectivity, exclusivity, and delivery format:",
    costFactors: [
      {
        label: "Term vs. whole life vs. mortgage protection",
        detail: "Higher face-amount term and permanent whole-life shoppers require tighter audience targeting than broad general-interest inquiries.",
      },
      {
        label: "Warm phone transfers vs. web leads",
        detail: "Live transfers include human pre-screening and immediate live connection, while web leads lower upfront cost per contact for dialer teams.",
      },
      {
        label: "Exclusive vs. shared distribution",
        detail: "Exclusive delivery eliminates multi-agent competition on the same prospect; shared leads lower upfront price when you dial within minutes.",
      },
      {
        label: "Age bands & licensed state footprint",
        detail: "Broader multi-state footprints generally unlock steadier daily volume and smoother pricing than a single small state.",
      },
    ],
    relatedGuides: [
      { label: "Buying Life Insurance & Final Expense Leads: Complete Guide", href: "/blog/life-insurance-and-final-expense-leads-guide" },
      { label: "Calculate Your Break-Even Life Insurance Lead Cost", href: "/lead-cost-calculator" },
      { label: "Exclusive vs. Shared Leads: What Changes for Your Team", href: "/blog/exclusive-vs-shared-leads" },
      { label: "TCPA Consent Rules for Lead Buyers in 2026", href: "/blog/tcpa-consent-for-lead-buyers-2026" },
    ],
    extraFaqs: [
      {
        question: "Do you deliver warm phone transfers for term life insurance quotes?",
        answer:
          "Yes. For telesales agencies that quote on the first call, a campaign agent confirms age, state, coverage goal, and intent before warm-transferring the prospect to your licensed life agent.",
      },
      {
        question: "Can I buy exclusive whole life or term life leads instead of shared leads?",
        answer:
          "Yes. Exclusivity is defined per campaign in your written specification so you know whether each lead goes exclusively to your agency or to a stated cap of buyers.",
      },
    ],
  },

  "final-expense-leads": {
    seoTitle: "Final Expense Leads & Live Transfers for Agents | Westlink",
    verticalValue: "Final Expense",
    defaultFormat: "Live transfers",
    segmentsTitle: "Final expense & burial insurance campaign options",
    segmentsIntro:
      "Final expense sales reward clear, respectful screening and immediate connection with seniors aged 50–85 looking to lock in affordable burial protection.",
    segments: [
      {
        name: "Final expense live transfers",
        format: "Screened live transfers",
        summary:
          "Seniors screened live for age bracket, licensed state, existing coverage, and interest in a burial quote before warm hand-off to your telesales agent.",
      },
      {
        name: "Real-time final expense web leads",
        format: "Exclusive or scoped web leads",
        summary:
          "Fresh digital inquiries posted directly to your CRM or dialer with timestamped consent records — built as a faster alternative to slow direct mail lead drops.",
      },
      {
        name: "Inbound final expense calls",
        format: "Pay-per-call",
        summary:
          "Seniors calling directly from burial and final-expense ads, routed to your licensed phone desk during daytime hours with duration thresholds in writing.",
      },
    ],
    comparisonTitle: "Final expense live transfers vs. web leads & direct mail",
    comparisonIntro:
      "Final expense teams choose formats based on whether agents sell by phone (telesales) or in-home (field) and how fast they dial.",
    formatComparison: [
      {
        format: "Final expense live transfers",
        reach: "Live senior caller handed directly to your licensed agent",
        screening: "Age range (e.g. 50–85), state, beneficiary/coverage intent confirmed before transfer",
        bestFor: "Telesales agencies and IMOs focused on one-call closes during daytime hours",
      },
      {
        format: "Real-time final expense web leads",
        reach: "Instant CRM/webhook delivery with verified phone and consent record",
        screening: "Form-captured age, state, coverage amount interest, and callback preference",
        bestFor: "Agents running a structured dialer cadence who want immediate delivery without 3-week mail delays",
      },
      {
        format: "Direct mail final expense leads (comparison)",
        reach: "Physical reply cards mailed back over 2–4 weeks",
        screening: "Handwritten age/phone details; high door-knock utility but slower scale and upfront print cost",
        bestFor: "Face-to-face field agents working tight local ZIP codes",
      },
    ],
    deliveryFields: [
      "Prospect name, phone number, state, and ZIP code",
      "Confirmed age within your carriers' issue range (e.g. 50–85)",
      "Whether coverage is for self, spouse, or parent, and current coverage status",
      "Timestamp, lead source, and documented TCPA consent record",
      "Call recording and disposition tracking when enabled",
    ],
    costTitle: "What drives final expense lead pricing",
    costIntro:
      "Final expense pricing reflects your age window, state list, and delivery model:",
    costFactors: [
      {
        label: "Live transfer vs. web lead",
        detail: "Live transfers include human screening and real-time pickup, while real-time web leads give dialer teams more contacts per dollar.",
      },
      {
        label: "Age range & state footprint",
        detail: "Narrow age bands or restricted single-state footprints price differently from multi-state 50–85 campaigns.",
      },
      {
        label: "Exclusivity & return rules",
        detail: "Your written specification defines exclusivity, wrong-number credits, and age/state disqualification windows.",
      },
      {
        label: "Daily pacing & call-center hours",
        detail: "Matching transfer pacing to licensed agent seats prevents voicemail drops and keeps acquisition cost predictable.",
      },
    ],
    relatedGuides: [
      { label: "Final Expense Live Transfer Calls Explained: Scripting & Conversion", href: "/blog/final-expense-live-transfer-calls-explained" },
      { label: "Buying Life Insurance & Final Expense Leads: Complete Guide", href: "/blog/life-insurance-and-final-expense-leads-guide" },
      { label: "Calculate Your Break-Even Final Expense Lead Cost", href: "/lead-cost-calculator" },
      { label: "TCPA Consent Rules for Lead Buyers in 2026", href: "/blog/tcpa-consent-for-lead-buyers-2026" },
    ],
    extraFaqs: [
      {
        question: "How fast are final expense web leads delivered?",
        answer:
          "Real-time web leads post to your CRM, webhook, or inbox immediately upon submission with the submission timestamp included so your agents call while the prospect still remembers requesting burial quotes.",
      },
      {
        question: "How do final expense live transfers compare to direct mail leads?",
        answer:
          "Direct mail requires upfront print/postage spend and weeks of turnaround. Live transfers let telesales agencies launch quickly in multiple states and only pay for screened conversations during staffed hours.",
      },
    ],
  },

  "health-insurance-leads": {
    seoTitle: "Under-65 Health & ACA Insurance Leads & Calls | Westlink",
    verticalValue: "Health",
    defaultFormat: "Live transfers",
    segmentsTitle: "Under-65 health, ACA & private coverage campaigns",
    segmentsIntro:
      "Under-65 health shoppers split sharply between subsidized ACA marketplace plans and private or supplemental health coverage. We separate campaign scripts and routing so each prospect lands with agents appointed for that plan type.",
    segments: [
      {
        name: "Under-65 ACA / marketplace leads",
        format: "Pay-per-call & live transfers",
        summary:
          "Individuals and families shopping during Open Enrollment (OEP) or qualifying Special Enrollment Periods (SEP), screened for state, household size, and enrollment trigger.",
      },
      {
        name: "Private & supplemental health leads",
        format: "Live transfers & web leads",
        summary:
          "Self-employed buyers, early retirees, and families evaluating private PPO, short-term, or supplemental plans year-round outside the ACA peak.",
      },
      {
        name: "Health insurance live transfer calls",
        format: "Screened live transfers",
        summary:
          "Under-65 shoppers screened for state, uninsured/switching status, and plan preference before warm hand-off to your licensed health agent.",
      },
    ],
    comparisonTitle: "Under-65 health live transfers vs. inbound calls & web leads",
    comparisonIntro:
      "Match delivery format to the enrollment calendar and whether your agency enrolls on the first call.",
    formatComparison: [
      {
        format: "Health insurance live transfers",
        reach: "Screened under-65 shopper handed live to your licensed agent",
        screening: "Under-65 age check, licensed state, household size, and ACA vs. private interest",
        bestFor: "Agencies that want Medicare/Medicaid and out-of-state callers filtered out before agent time",
      },
      {
        format: "Inbound pay-per-call health leads",
        reach: "Shopper dials directly into your staffed enrollment line",
        screening: "State routing and minimum call duration during peak OEP/SEP hours",
        bestFor: "High-volume ACA enrollment centers during November–January Open Enrollment",
      },
      {
        format: "Real-time under-65 web leads",
        reach: "Instant CRM delivery with household and ZIP data",
        screening: "Form-captured state, age/under-65 status, household size, and documented consent",
        bestFor: "Private health and supplemental brokers running multi-touch year-round callbacks",
      },
    ],
    deliveryFields: [
      "Applicant name, phone number, email, state, and ZIP code",
      "Under-65 age confirmation and household size (individual vs. family)",
      "Plan interest (ACA/marketplace, private, short-term, or supplemental) and SEP trigger",
      "Submission timestamp and documented TCPA consent record",
      "Call recording and disclosure record when configured",
    ],
    costTitle: "What drives under-65 health insurance lead cost",
    costIntro:
      "Health lead pricing shifts with the enrollment calendar, state licensing, and plan selectivity:",
    costFactors: [
      {
        label: "Open Enrollment (OEP) vs. year-round SEP/private",
        detail: "Media demand rises sharply in Q4 OEP; private and SEP campaigns keep volume steadier across Q1–Q3.",
      },
      {
        label: "ACA vs. private health screening",
        detail: "Filtering specifically for private-pay self-employed households requires tighter qualification than general marketplace inquiries.",
      },
      {
        label: "Multi-state licensing footprint",
        detail: "Agencies licensed across 10+ states achieve smoother daily pacing than single-state campaigns.",
      },
      {
        label: "Live transfer vs. pay-per-call vs. web leads",
        detail: "Screened transfers protect licensed closer time; web leads fit agencies with strong outbound follow-up.",
      },
    ],
    relatedGuides: [
      { label: "ACA / Obamacare Lead Generation, Live Transfers & 45 CFR § 155.220", href: "/blog/aca-health-insurance-lead-generation-and-live-transfers" },
      { label: "Warm Transfers vs. Cold Transfers & Call Qualification", href: "/blog/warm-transfers-vs-cold-transfers-insurance-calls" },
      { label: "TCPA Consent Rules for Lead Buyers in 2026", href: "/blog/tcpa-consent-for-lead-buyers-2026" },
      { label: "Calculate Your Break-Even Health Lead Cost", href: "/lead-cost-calculator" },
    ],
    extraFaqs: [
      {
        question: "Do you screen out Medicare and Medicaid callers on under-65 health campaigns?",
        answer:
          "Yes. Under-65 age confirmation and current coverage type are standard screening questions written into your specification so Medicare-eligible callers are excluded or routed separately.",
      },
      {
        question: "Can we buy under-65 health insurance live transfers year-round?",
        answer:
          "Yes. Outside Open Enrollment, campaigns focus on Special Enrollment Period (SEP) triggers (job change, move, loss of coverage) and private or supplemental health shoppers in your licensed states.",
      },
    ],
  },

  "home-insurance-leads": {
    seoTitle: "Homeowners & Home Insurance Leads & Quote Calls | Westlink",
    verticalValue: "Home Insurance",
    defaultFormat: "Web leads",
    segmentsTitle: "Homeowners & property insurance campaign options",
    segmentsIntro:
      "Carrier withdrawals and renewal increases have created high shopping intent among homeowners. We filter property state, occupancy, and bundling interest so your producers quote homes your carriers can actually bind.",
    segments: [
      {
        name: "Homeowners renewal & rate-shop leads",
        format: "Real-time web leads or calls",
        summary:
          "Current homeowners shopping after a renewal premium increase or carrier non-renewal notice, scoped to states and counties where your agency has open carrier markets.",
      },
      {
        name: "Home purchase & closing quote leads",
        format: "Exclusive web leads",
        summary:
          "Homebuyers needing a binder ahead of closing — high urgency and strong retention when contacted quickly.",
      },
      {
        name: "Home & auto bundle insurance leads",
        format: "Calls + web leads",
        summary:
          "Homeowners willing to quote both property and auto together for multi-policy discounts, boosting average revenue per closed household.",
      },
    ],
    comparisonTitle: "Homeowners web leads vs. inbound quote calls",
    comparisonIntro:
      "Because property quotes require roof age, square footage, and loss history, agencies match lead format to how their quoting desk operates.",
    formatComparison: [
      {
        format: "Real-time homeowners web leads",
        reach: "Posted directly into your agency management system or CRM",
        screening: "Property state/ZIP, owner-occupied status, shopping reason, and auto-bundle interest",
        bestFor: "Independent P&C agencies that run rapid callbacks and comparative rater quotes",
      },
      {
        format: "Inbound home insurance quote calls",
        reach: "Homeowner calls your staffed quote desk during business hours",
        screening: "State/ZIP routing and duration threshold so agents quote live on the phone",
        bestFor: "Multi-carrier P&C call centers with licensed agents ready to bind over the phone",
      },
      {
        format: "Bundled home + auto inquiries",
        reach: "Web leads or inbound calls flagged for multi-line quoting",
        screening: "Captures both property occupancy and current auto coverage intent",
        bestFor: "Agencies optimizing lifetime value and retention through two-line households",
      },
    ],
    deliveryFields: [
      "Homeowner name, phone, email, and property state / ZIP code",
      "Occupancy type (owner-occupied, rental, second home) and property type",
      "Reason for shopping (purchase, renewal increase, non-renewal) and approximate year built where required",
      "Auto-bundle interest indicator when enabled in your specification",
      "Submission timestamp, source, and documented TCPA consent record",
    ],
    costTitle: "What drives homeowners insurance lead cost",
    costIntro:
      "Homeowners lead pricing tracks regional carrier appetite, bundle filters, and exclusivity:",
    costFactors: [
      {
        label: "State & coastal/catastrophe exposure",
        detail: "Territory filters let you target preferred ZIP codes and exclude counties where your carriers have moratoriums.",
      },
      {
        label: "Home-only vs. home-and-auto bundle filters",
        detail: "Bundled multi-line households carry higher lifetime commission value and tighter qualification.",
      },
      {
        label: "Exclusive vs. shared web delivery",
        detail: "Exclusive leads remove competitor race pressure during longer property-detail quote conversations.",
      },
      {
        label: "Inbound calls vs. callback web leads",
        detail: "Live inbound calls price per qualified call duration; web leads price per delivered record.",
      },
    ],
    relatedGuides: [
      { label: "Auto & Home Insurance Lead Generation: Pay-Per-Call & Bundling", href: "/blog/auto-and-home-insurance-lead-generation-pay-per-call" },
      { label: "Exclusive vs. Shared Leads: What Changes for Your Team", href: "/blog/exclusive-vs-shared-leads" },
      { label: "Speed to Lead: First Five Minutes Playbook", href: "/blog/speed-to-lead-first-five-minutes" },
      { label: "Calculate Your Break-Even Homeowners Lead Cost", href: "/lead-cost-calculator" },
    ],
    extraFaqs: [
      {
        question: "Can we buy bundled home and auto insurance leads?",
        answer:
          "Yes. Your screening specification can ask whether the homeowner also wants to quote auto insurance for a multi-policy discount, and pass that flag directly into your CRM.",
      },
      {
        question: "Can we exclude coastal or restricted ZIP codes where carriers are paused?",
        answer:
          "Yes. Campaigns can be scoped down to approved ZIP code or county lists so you never pay for properties your carriers cannot bind.",
      },
    ],
  },

  "auto-insurance-leads": {
    seoTitle: "Auto Insurance Leads & Inbound Quote Calls | Westlink",
    verticalValue: "Auto Insurance",
    defaultFormat: "Pay-per-call",
    segmentsTitle: "Auto insurance call & web lead campaign types",
    segmentsIntro:
      "Auto shoppers compare rates fast and bind with the licensed agent who gives a clear quote first. Campaigns are segmented by driver profile and bundling opportunity.",
    segments: [
      {
        name: "Inbound auto insurance quote calls",
        format: "Pay-per-call",
        summary:
          "Drivers calling directly during your quote desk hours to compare rates after a renewal hike, new vehicle purchase, or policy lapse.",
      },
      {
        name: "Standard & multi-vehicle auto web leads",
        format: "Real-time web leads",
        summary:
          "Insured drivers comparing multi-carrier quotes, delivered instantly to your rater or CRM with garaging ZIP and current-carrier data.",
      },
      {
        name: "Non-standard & SR-22 driver campaigns",
        format: "Pay-per-call or web leads",
        summary:
          "Drivers needing immediate coverage after a lapse, ticket, or SR-22 filing, routed separately to agencies appointed with non-standard carriers.",
      },
    ],
    comparisonTitle: "Auto pay-per-call vs. internet auto insurance leads",
    comparisonIntro:
      "Auto insurance rewards immediate quoting — either on the first inbound call or via a sub-2-minute outbound dialer.",
    formatComparison: [
      {
        format: "Inbound pay-per-call auto leads",
        reach: "Driver dials your quote desk live during staffed hours",
        screening: "State/ZIP routing, billable call duration threshold, and optional currently-insured IVR filter",
        bestFor: "Agencies with licensed phone producers who can quote and bind on the first call",
      },
      {
        format: "Real-time internet auto leads",
        reach: "Posted directly into your CRM/dialer in seconds",
        screening: "State/ZIP, vehicle count, currently insured status, and documented consent record",
        bestFor: "Dialer-equipped agencies working multi-touch call + SMS quote sequences",
      },
    ],
    deliveryFields: [
      "Driver name, phone number, email, garaging state, and ZIP code",
      "Currently insured status and number of vehicles / drivers",
      "Reason for shopping (renewal, rate increase, new vehicle, lapse) and home-bundle interest",
      "Timestamp, source, and documented TCPA consent record",
    ],
    costTitle: "What drives auto insurance lead pricing",
    costIntro: "Auto lead pricing scales with driver quality filters, state competition, and format:",
    costFactors: [
      {
        label: "Currently insured & preferred-risk filters",
        detail: "Filtering for continuously insured multi-vehicle homeowners narrows supply compared to open all-driver campaigns.",
      },
      {
        label: "State & metro auto rates",
        detail: "High-premium states see stronger buyer demand and higher media cost per click or call.",
      },
      {
        label: "Pay-per-call vs. web leads",
        detail: "Inbound quote calls have higher upfront cost per contact and eliminate unanswered outbound dials.",
      },
      {
        label: "Exclusivity & return window",
        detail: "Exclusive web leads and clear invalid-number return windows are written into your agreement before launch.",
      },
    ],
    relatedGuides: [
      { label: "Auto & Home Insurance Lead Generation: Pay-Per-Call & Bundling", href: "/blog/auto-and-home-insurance-lead-generation-pay-per-call" },
      { label: "Pay-Per-Call vs. Live Transfers vs. Web Leads", href: "/blog/pay-per-call-vs-live-transfers-vs-web-leads" },
      { label: "Speed to Lead: First Five Minutes Playbook", href: "/blog/speed-to-lead-first-five-minutes" },
      { label: "Calculate Your Break-Even Auto Lead Cost", href: "/lead-cost-calculator" },
    ],
    extraFaqs: [
      {
        question: "Do you offer both internet auto insurance leads and pay-per-call?",
        answer:
          "Yes. Agencies with a staffed quote desk typically start with inbound pay-per-call during core business hours, and add real-time internet web leads for outbound follow-up.",
      },
      {
        question: "Can we filter for home-and-auto bundle prospects?",
        answer:
          "Yes. Homeownership and bundle interest can be included in your campaign specification so your agents prioritize higher-retention multi-line households.",
      },
    ],
  },

  "plumbing-leads": {
    seoTitle: "Plumbing Leads & Pay-Per-Call Emergency Calls | Westlink",
    verticalValue: "Plumbing",
    defaultFormat: "Pay-per-call",
    segmentsTitle: "Emergency plumbing, drain & water heater lead campaigns",
    segmentsIntro:
      "Plumbing companies get the highest return when emergency dispatch calls and planned replacement quotes are routed on separate rules.",
    segments: [
      {
        name: "Emergency plumbing pay-per-call",
        format: "Inbound pay-per-call",
        summary:
          "Active leaks, burst pipes, sewer backups, and no-hot-water calls routed live to your dispatcher or on-call phone in your exact ZIP codes.",
      },
      {
        name: "Water heater replacement leads",
        format: "Calls + web leads",
        summary:
          "Homeowners comparing tank or tankless water heater replacement quotes — high ticket value and fast scheduling.",
      },
      {
        name: "Drain cleaning, repipe & sewer line leads",
        format: "Pay-per-call or web leads",
        summary:
          "Targeted campaigns for hydro-jetting, main sewer line repair, and whole-home repipe projects in approved residential ZIP codes.",
      },
    ],
    comparisonTitle: "Plumbing pay-per-call vs. web leads",
    comparisonIntro: "Urgent leaks demand a live phone answer; planned remodels and water-heater bids tolerate web callbacks.",
    formatComparison: [
      {
        format: "Plumbing pay-per-call",
        reach: "Homeowner calls your dispatch line live during set hours",
        screening: "ZIP code territory filter, residential focus, and billable duration threshold",
        bestFor: "Emergency leaks, clogged drains, burst pipes, and same-day service trucks",
      },
      {
        format: "Real-time plumbing web leads",
        reach: "Instant CRM or SMS alert with job type and ZIP code",
        screening: "Homeowner status, project type (water heater, repipe, fixture), and callback window",
        bestFor: "Higher-ticket replacements and scheduled multi-bid installations",
      },
    ],
    deliveryFields: [
      "Caller name, verified phone number, and service ZIP code",
      "Job type (emergency leak, drain/sewer, water heater, repipe, or fixture)",
      "Homeowner vs. renter indicator when specified",
      "Call duration, timestamp, and call recording for pay-per-call disputes",
    ],
    costTitle: "What drives plumbing lead cost",
    costIntro: "Plumbing campaign pricing is quoted around your service area and job mix:",
    costFactors: [
      {
        label: "Emergency calls vs. planned replacement leads",
        detail: "Emergency same-day calls price on qualified duration; water heater and repipe web leads price per delivered record.",
      },
      {
        label: "Local metro competition & ZIP radius",
        detail: "Dense urban ZIP codes carry different search competition than suburban or secondary markets.",
      },
      {
        label: "Dispatch hours & concurrency caps",
        detail: "Only running calls during staffed hours (or an on-call line) prevents wasted budget on missed rings.",
      },
      {
        label: "Written credit rules",
        detail: "Out-of-area ZIPs, solicitor calls, and sub-threshold hang-ups are excluded under your written specification.",
      },
    ],
    relatedGuides: [
      { label: "Pay-Per-Call vs. Live Transfers vs. Web Leads", href: "/blog/pay-per-call-vs-live-transfers-vs-web-leads" },
      { label: "Calculate Your Break-Even Plumbing Lead Cost", href: "/lead-cost-calculator" },
      { label: "Speed to Lead: First Five Minutes Playbook", href: "/blog/speed-to-lead-first-five-minutes" },
    ],
    extraFaqs: [
      {
        question: "Do you filter out renters and commercial calls if we only serve homeowners?",
        answer:
          "Yes. Residential homeowner screening and excluded job types are written into your specification before launch.",
      },
      {
        question: "Can we pause or adjust call volume when our trucks are booked out?",
        answer:
          "Yes. Your account manager adjusts daily caps, concurrency limits, or campaign hours to match real dispatch capacity.",
      },
    ],
  },

  "roofing-leads": {
    seoTitle: "Roofing Leads: Storm, Repair & Replacement | Westlink",
    verticalValue: "Roofing",
    defaultFormat: "Web leads",
    segmentsTitle: "Roof replacement, storm inspection & repair campaigns",
    segmentsIntro:
      "Roofing campaigns perform best when active leak repairs, storm restoration inspections, and planned full replacements are scoped by county and job type.",
    segments: [
      {
        name: "Full roof replacement leads",
        format: "Exclusive web leads",
        summary:
          "Homeowners planning shingle, metal, or tile replacements — screened for property ownership, county, and inspection window.",
      },
      {
        name: "Emergency roof leak & repair calls",
        format: "Pay-per-call",
        summary:
          "Homeowners with active leaks or wind damage calling your office directly during staffed hours.",
      },
      {
        name: "Storm-affected county campaigns",
        format: "Calls + web leads",
        summary:
          "Rapidly scoped county or ZIP campaigns following hail or wind events, capturing whether an insurance claim is expected.",
      },
    ],
    comparisonTitle: "Roofing web leads vs. pay-per-call",
    comparisonIntro: "Match delivery format to whether you are dispatching repair crews or booking full-replacement estimator visits.",
    formatComparison: [
      {
        format: "Real-time roofing web leads",
        reach: "Posted to your CRM with property ZIP, roof type, and claim info",
        screening: "Homeowner confirmation, repair vs. replacement, insurance claim flag, and consent record",
        bestFor: "Full roof replacements and storm inspections where an estimator books an on-site visit",
      },
      {
        format: "Inbound roofing pay-per-call",
        reach: "Homeowner dials directly into your office line",
        screening: "County/ZIP routing and minimum billable call duration",
        bestFor: "Active roof leaks, emergency tarping, and immediate storm repair calls",
      },
    ],
    deliveryFields: [
      "Homeowner name, phone number, email, and property county / ZIP code",
      "Service requested (full replacement, storm inspection, or leak repair)",
      "Homeownership confirmation and insurance-claim indicator where captured",
      "Submission timestamp, source, and documented consent record",
    ],
    costTitle: "What drives roofing lead cost",
    costIntro: "Roofing lead pricing reflects job type, exclusivity, and regional storm activity:",
    costFactors: [
      {
        label: "Full replacement vs. minor repair",
        detail: "Full roof replacement inquiries carry much higher gross job value and tighter screening than small patch repairs.",
      },
      {
        label: "County competition & storm events",
        detail: "Post-storm demand surges increase ad auction competition; scoped county budgets keep acquisition disciplined.",
      },
      {
        label: "Exclusivity rules",
        detail: "Exclusive leads prevent five contractors from racing to the same homeowner's driveway.",
      },
      {
        label: "Estimator capacity & speed to callback",
        detail: "Fast callbacks within 5 minutes turn significantly more replacement web leads into booked roof inspections.",
      },
    ],
    relatedGuides: [
      { label: "Exclusive vs. Shared Leads: What Changes for Your Team", href: "/blog/exclusive-vs-shared-leads" },
      { label: "Calculate Your Break-Even Roofing Lead Cost", href: "/lead-cost-calculator" },
      { label: "Speed to Lead: First Five Minutes Playbook", href: "/blog/speed-to-lead-first-five-minutes" },
    ],
    extraFaqs: [
      {
        question: "Can we buy exclusive roof replacement leads in specific counties?",
        answer:
          "Yes. Campaigns are scoped by county or ZIP code list, and exclusivity is recorded in your written campaign specification before launch.",
      },
      {
        question: "Do you capture whether the homeowner has roof insurance claim interest?",
        answer:
          "Yes. Whether storm damage or an insurance claim is involved can be captured as a standard screening question.",
      },
    ],
  },

  "debt-settlement-live-transfers": {
    seoTitle: "Debt Settlement Live Transfers & Unsecured Leads | Westlink",
    verticalValue: "Debt Settlement",
    defaultFormat: "Live transfers",
    segmentsTitle: "Debt settlement & unsecured debt relief campaign options",
    segmentsIntro:
      "Debt settlement enrollment fails quickly when reps spend all day speaking with consumers below your debt floor or holding mostly secured loans. Every Westlink campaign screens against your exact program eligibility.",
    segments: [
      {
        name: "High-balance unsecured debt live transfers",
        format: "Screened live transfers",
        summary:
          "Consumers carrying credit card, personal loan, or medical debt above your minimum threshold (such as $10k+ or $15k+), warm-transferred to your enrollment specialists.",
      },
      {
        name: "Past-due & collections hardship transfers",
        format: "Screened live transfers",
        summary:
          "Consumers actively experiencing payment hardship or collection calls who want to review debt resolution options in states where you are licensed.",
      },
      {
        name: "Real-time debt relief web leads",
        format: "Web leads",
        summary:
          "Self-reported unsecured debt amount, debt types, state, and documented TCPA consent delivered to your CRM for teams with a fast outbound enrollment dialer.",
      },
    ],
    comparisonTitle: "Debt settlement live transfers vs. web leads",
    comparisonIntro:
      "Because debt minimums, state licensing, and hardship determine whether an enrollment is legally and financially viable, live transfers are the primary choice for most debt relief floors.",
    formatComparison: [
      {
        format: "Debt settlement live transfers",
        reach: "Warm transfer with live introduction to your enrollment specialist",
        screening: "Unsecured debt minimum, eligible debt types, payment/hardship status, and licensed state",
        bestFor: "Debt settlement companies and law-model debt resolution teams protecting closer productivity",
      },
      {
        format: "Real-time debt settlement web leads",
        reach: "Posted instantly into your CRM/dialer with self-reported debt data",
        screening: "Form-captured debt bracket, state, contact info, and consent record",
        bestFor: "Call centers with an internal opener/qualifier tier feeding closers",
      },
    ],
    deliveryFields: [
      "Consumer name, verified phone number, and licensed state of residence",
      "Estimated total unsecured debt above your written program minimum",
      "Eligible debt breakdown (credit cards, personal loans, medical) excluding disqualified debt types",
      "Payment/hardship status, consent timestamp, and call recording where configured",
    ],
    costTitle: "What determines debt settlement lead & transfer cost",
    costIntro: "Debt relief pricing tracks your minimum debt threshold, state list, and screening script:",
    costFactors: [
      {
        label: "Unsecured debt minimum ($7.5k vs. $10k vs. $15k+)",
        detail: "Higher debt floors produce larger average enrolled debt balances and require more pre-transfer filtering.",
      },
      {
        label: "Licensed state footprint",
        detail: "Multi-state coverage unlocks steadier live-transfer pacing than restricted state lists.",
      },
      {
        label: "Live transfer vs. raw web lead",
        detail: "Live transfers shift screening labor to the campaign side; web leads reduce per-record price for internal opener teams.",
      },
      {
        label: "Rejection & voicemail rules",
        detail: "Clear written rules for below-minimum debt, excluded debt types, or unavailable agents prevent billing friction.",
      },
    ],
    relatedGuides: [
      { label: "Debt Settlement & Student Loan Live Transfers Guide", href: "/blog/debt-settlement-and-student-loan-live-transfers" },
      { label: "TCPA Consent Rules for Lead Buyers in 2026", href: "/blog/tcpa-consent-for-lead-buyers-2026" },
      { label: "Calculate Your Break-Even Debt Lead Cost", href: "/lead-cost-calculator" },
    ],
    extraFaqs: [
      {
        question: "Can we require a specific minimum unsecured debt amount such as $10,000 or $15,000?",
        answer:
          "Yes. Your exact unsecured debt minimum is written into the screening script and confirmed before transfer. Transfers below the stated threshold fall under your written rejection rules.",
      },
      {
        question: "How are TSR and compliance disclosures handled before transfer?",
        answer:
          "All pre-transfer disclosures and script wording are reviewed and approved by your team and compliance counsel before the campaign goes live.",
      },
    ],
  },

  "student-loan-leads": {
    seoTitle: "Student Loan Leads & Live Transfers for Firms | Westlink",
    verticalValue: "Student Loans",
    defaultFormat: "Live transfers",
    segmentsTitle: "Student loan lead generation campaign options",
    segmentsIntro:
      "Student loan borrowers need clear answers on federal consolidation, income-driven repayment, forgiveness programs, or private refinance. We run student loan campaigns completely separate from debt settlement with dedicated scripts.",
    segments: [
      {
        name: "Federal student loan live transfers",
        format: "Screened live transfers",
        summary:
          "Borrowers holding federal student loans above your balance threshold, screened for repayment/default status and state before warm transfer to your consultants.",
      },
      {
        name: "Student loan consolidation & IDR web leads",
        format: "Real-time web leads",
        summary:
          "Fresh borrower inquiries posted directly to your CRM with loan type, approximate balance, status, and documented consent record.",
      },
      {
        name: "Private student loan refinance inquiries",
        format: "Web leads or transfers",
        summary:
          "Separate campaigns scoped specifically for private student loan borrowers when your firm serves private refinance or private resolution.",
      },
    ],
    comparisonTitle: "Student loan live transfers vs. web leads",
    comparisonIntro: "Loan type (federal vs. private) and repayment status decide eligibility on minute one.",
    formatComparison: [
      {
        format: "Student loan live transfers",
        reach: "Screened borrower warm-transferred directly to your consultant",
        screening: "Federal vs. private loan type, approximate balance, status (repayment/deferment/default), and state",
        bestFor: "Consultation teams that want federal-only or balance-qualified borrowers already on the phone",
      },
      {
        format: "Real-time student loan web leads",
        reach: "Instant CRM delivery with borrower loan details and consent timestamp",
        screening: "Self-reported loan type, balance bracket, and state",
        bestFor: "Firms running automated SMS + dialer follow-up with lower upfront cost per contact",
      },
    ],
    deliveryFields: [
      "Borrower name, verified phone number, email, and state of residence",
      "Loan type (federal, private, or both) and approximate balance range",
      "Current status (in repayment, deferment, forbearance, or default) and goal",
      "Timestamp, consent record, and pre-transfer script compliance record",
    ],
    costTitle: "What drives student loan lead pricing",
    costIntro: "Student loan campaign pricing reflects loan-type filtering, balance floors, and demand cycles:",
    costFactors: [
      {
        label: "Federal-only vs. blended loan filters",
        detail: "Filtering for federal balances above a set threshold narrows supply compared to open borrower inquiries.",
      },
      {
        label: "Live transfer vs. web lead delivery",
        detail: "Screened live transfers protect consultant time; real-time web leads lower upfront cost per record.",
      },
      {
        label: "Policy-driven demand surges",
        detail: "Repayment deadlines and federal policy announcements drive sudden spikes; concurrency caps protect your floor from overflow.",
      },
      {
        label: "State eligibility & compliance reviews",
        detail: "Non-government-affiliation disclosures and approved state lists are locked in writing before launch.",
      },
    ],
    relatedGuides: [
      { label: "Debt Settlement & Student Loan Live Transfers Guide", href: "/blog/debt-settlement-and-student-loan-live-transfers" },
      { label: "TCPA Consent Rules for Lead Buyers in 2026", href: "/blog/tcpa-consent-for-lead-buyers-2026" },
      { label: "Calculate Your Break-Even Student Loan Lead Cost", href: "/lead-cost-calculator" },
    ],
    extraFaqs: [
      {
        question: "Can we filter out private student loans or borrowers still in school?",
        answer:
          "Yes. Federal vs. private loan type, minimum balance, and current enrollment/repayment status are standard screening gates built into your specification.",
      },
      {
        question: "How do you prevent implied government affiliation in student loan campaigns?",
        answer:
          "All ad copy, web forms, and pre-transfer scripts explicitly avoid implying affiliation with the Department of Education and are reviewed with your compliance contact before launch.",
      },
    ],
  },

  "ssdi-leads": {
    seoTitle: "SSDI Leads & Social Security Disability Transfers | Westlink",
    verticalValue: "SSDI",
    defaultFormat: "Live transfers",
    segmentsTitle: "Social Security Disability (SSDI) intake campaign types",
    segmentsIntro:
      "SSDI practices lose hours every week to callers who are still working full-time, lack work credits, or already have an attorney. We screen those gates up front so your intake team focuses on signable claims.",
    segments: [
      {
        name: "SSDI live transfers (initial & denied claims)",
        format: "Screened live transfers",
        summary:
          "Claimants screened for age, work credits, out-of-work status, 12-month expected disability duration, and no current representation before transfer.",
      },
      {
        name: "Denied-claim & ALJ hearing campaigns",
        format: "Live transfers or web leads",
        summary:
          "Focused specifically on claimants who have already received an initial denial or reconsideration notice and need representation for appeal.",
      },
      {
        name: "Real-time SSDI web intake leads",
        format: "Web leads",
        summary:
          "Structured disability intake forms delivered instantly to your legal CRM for practices running their own outbound intake specialists.",
      },
    ],
    comparisonTitle: "SSDI live transfers vs. web intake leads",
    comparisonIntro: "Because SSDI eligibility depends on five concrete gates, pre-screening dramatically shifts intake efficiency.",
    formatComparison: [
      {
        format: "Screened SSDI live transfers",
        reach: "Qualified claimant transferred live to your intake desk",
        screening: "Age, work history (5 of last 10 years), not working above SGA, 12-month condition, unrepresented",
        bestFor: "Disability law firms and accredited representatives wanting high-intent, signable calls",
      },
      {
        format: "Real-time SSDI web leads",
        reach: "Posted instantly to your CRM/webhook with full questionnaire answers",
        screening: "Form-captured claim stage, work status, age, and consent record",
        bestFor: "Practices with dedicated outbound intake dialers seeking lower upfront cost per inquiry",
      },
    ],
    deliveryFields: [
      "Claimant name, phone number, age, and state of residence",
      "Work-credit history and confirmation of not currently working full-time",
      "Claim stage (not filed, pending, denied, or hearing) and medical treatment status",
      "Unrepresented confirmation, consent timestamp, and call recording where configured",
    ],
    costTitle: "What drives SSDI lead pricing",
    costIntro: "Disability intake pricing depends on claim-stage filters, age minimums, and format:",
    costFactors: [
      {
        label: "Age floor (e.g. 50+ grid rules vs. all adults)",
        detail: "Higher age brackets (50+ or 55+) narrow available volume and price differently from 18–62 campaigns.",
      },
      {
        label: "Claim stage targeting",
        detail: "Filtering exclusively for denied claims awaiting appeal is more selective than open initial-filing campaigns.",
      },
      {
        label: "National vs. regional state lists",
        detail: "Many SSDI firms accept national campaigns, which smooths volume and lowers per-transfer friction.",
      },
      {
        label: "Written disqualification & return rules",
        detail: "Clear criteria for currently working, SSI-only, or already-represented callers keep ROI predictable.",
      },
    ],
    relatedGuides: [
      { label: "Pay-Per-Call vs. Live Transfers vs. Web Leads", href: "/blog/pay-per-call-vs-live-transfers-vs-web-leads" },
      { label: "Calculate Your Break-Even SSDI Lead Cost", href: "/lead-cost-calculator" },
      { label: "How to Vet a Lead Generation Company (12 Questions)", href: "/blog/how-to-vet-a-lead-generation-company" },
    ],
    extraFaqs: [
      {
        question: "Can we filter for age 50+ claimants and exclude SSI-only callers?",
        answer:
          "Yes. Age minimums, work-credit history (5 of the last 10 years), and excluding SSI-only or currently working claimants are standard criteria written into your campaign specification.",
      },
      {
        question: "Do you record SSDI intake screening calls?",
        answer:
          "Yes, where configured in your specification with the recording disclosure approved by your compliance counsel.",
      },
    ],
  },

  "mass-tort-leads": {
    seoTitle: "Mass Tort Leads & Intake Calls for Law Firms | Westlink",
    verticalValue: "Torts",
    defaultFormat: "Live transfers",
    segmentsTitle: "Mass tort intake, call tracking & attribution campaigns",
    segmentsIntro:
      "Mass tort inventory quality lives or dies on script precision, clean attribution, and documented claimant records. Every litigation is scoped as its own standalone campaign.",
    segments: [
      {
        name: "Litigation-specific live transfers",
        format: "Screened live transfers",
        summary:
          "Claimants screened against your exact docket criteria — product/exposure, qualifying diagnosis, usage/diagnosis dates, and unrepresented status — before transfer.",
      },
      {
        name: "Dedicated mass tort inbound calls",
        format: "Pay-per-call",
        summary:
          "Tracked inbound calls routed to your firm's intake call center with call-level source attribution and recording retention aligned to your docket policy.",
      },
      {
        name: "Structured mass tort web intake leads",
        format: "CRM / webhook leads",
        summary:
          "Multi-step intake submissions posting exposure, diagnosis, state, and timestamped consent certificates straight into Lead Docket, Litify, or your intake platform.",
      },
    ],
    comparisonTitle: "Mass tort live transfers vs. inbound calls & web intake",
    comparisonIntro:
      "Firms and intake centers select formats based on docket complexity, retainer workflow, and internal call-center capacity.",
    formatComparison: [
      {
        format: "Screened mass tort live transfers",
        reach: "Pre-qualified claimant handed live to your retainer intake agent",
        screening: "Exact product/exposure, diagnosis, date window, state, and no existing attorney",
        bestFor: "Complex litigations where strict medical or date gates disqualify a large share of callers",
      },
      {
        format: "Inbound mass tort pay-per-call",
        reach: "Tracked direct calls into your mass tort intake call center",
        screening: "Litigation-specific ad messaging, tracked DID attribution, and duration rules",
        bestFor: "Dedicated legal intake centers optimizing call tracking, attribution, and immediate e-signing",
      },
      {
        format: "Real-time web intake leads",
        reach: "Posted directly via webhook with full questionnaire & consent certificate",
        screening: "Multi-question form gating before submission",
        bestFor: "Firms pairing fast outbound intake dialers with digital retainer packets",
      },
    ],
    deliveryFields: [
      "Claimant contact details, state of residence, and litigation identifier",
      "Exact exposure/product used, qualifying diagnosis, and date ranges as reported",
      "Confirmation of no current attorney representation for the claim",
      "Source attribution metadata, TCPA consent certificate, and call recording where configured",
    ],
    costTitle: "What drives mass tort lead pricing",
    costIntro: "Mass tort campaign pricing varies widely by docket maturity and screening criteria:",
    costFactors: [
      {
        label: "Docket stage & criteria stringency",
        detail: "Emerging litigations versus mature MDL dockets with narrow diagnosis and proof-of-use gates carry very different acquisition economics.",
      },
      {
        label: "Live transfers vs. inbound calls vs. web leads",
        detail: "Transferring pre-screened claimants lowers intake labor per signed retainer compared to unscreened inquiries.",
      },
      {
        label: "Attribution, call tracking & recording retention",
        detail: "Clean source attribution and stored consent records protect docket value during settlement review.",
      },
      {
        label: "State exclusions & statute windows",
        detail: "Statute-of-limitations and state-bar rules are applied up front so disqualified states never enter your queue.",
      },
    ],
    relatedGuides: [
      { label: "MVA & Legal Intake Leads for Attorneys Guide", href: "/blog/mva-leads-for-attorneys-intake-guide" },
      { label: "TCPA Consent Rules for Lead Buyers in 2026", href: "/blog/tcpa-consent-for-lead-buyers-2026" },
      { label: "Calculate Your Break-Even Legal Intake Lead Cost", href: "/lead-cost-calculator" },
    ],
    extraFaqs: [
      {
        question: "How do you handle mass tort lead attribution and call tracking?",
        answer:
          "Each litigation runs on dedicated tracking numbers or source parameters so every call and web submission arrives in your CRM with clean campaign attribution, timestamps, and consent records.",
      },
      {
        question: "Can you integrate directly with our mass tort intake call center or CRM?",
        answer:
          "Yes. Calls route directly to your intake center's DIDs during set hours, and web leads post via webhook or email in the field format your intake team uses.",
      },
    ],
  },

  "mortgage-protection-leads": {
    seoTitle: "Mortgage Protection Insurance Leads & Transfers | Westlink",
    verticalValue: "Mortgage Protection",
    defaultFormat: "Web leads",
    segmentsTitle: "Mortgage protection insurance campaign options",
    segmentsIntro:
      "Homeowners closing on a purchase or refinance want practical protection so their family never loses the house. We scope digital and live-transfer mortgage protection campaigns by state, age band, and loan size.",
    segments: [
      {
        name: "Real-time mortgage protection web leads",
        format: "Exclusive or scoped web leads",
        summary:
          "Homeowners requesting mortgage life protection quotes online, posted straight to your CRM with age, state, approximate mortgage balance, and documented TCPA consent.",
      },
      {
        name: "Mortgage protection live transfers",
        format: "Screened live transfers",
        summary:
          "Homeowners screened live for age range, homeownership, state, and interest in speaking with a licensed life agent before warm hand-off to your telesales producer.",
      },
      {
        name: "Living-benefits & return-of-premium inquiries",
        format: "Web leads or transfers",
        summary:
          "Campaigns built for agents quoting simplified-issue term life with critical/chronic illness riders or return-of-premium options across multi-state footprints.",
      },
    ],
    comparisonTitle: "Mortgage protection live transfers vs. real-time web leads & direct mail",
    comparisonIntro:
      "Most mortgage protection IMOs weigh physical direct mail against faster digital leads and warm live transfers.",
    formatComparison: [
      {
        format: "Real-time exclusive web leads",
        reach: "Posted instantly into your CRM/dialer with homeowner & loan bracket answers",
        screening: "Age, state, homeownership, approximate mortgage balance, and consent certificate",
        bestFor: "Independent producers and Zoom/phone appointment setters scaling across multiple states",
      },
      {
        format: "Mortgage protection live transfers",
        reach: "Screened homeowner handed live to your licensed agent",
        screening: "Live verification of homeowner status, age bracket, state, and quote intent",
        bestFor: "Telesales agencies closing simplified-issue term or mortgage protection on the first call",
      },
      {
        format: "Direct mail mortgage cards (comparison)",
        reach: "Physical mail drops taking 2–4 weeks to return responses",
        screening: "Public-record loan filings; upfront print/postage cost before any calls happen",
        bestFor: "Local field agents knocking doors inside a narrow county radius",
      },
    ],
    deliveryFields: [
      "Homeowner name, verified phone number, email, state, and ZIP code",
      "Age range and approximate mortgage balance or desired coverage amount",
      "Co-borrower / spouse coverage interest and tobacco status where captured",
      "Submission timestamp, non-lender disclosure reference, and TCPA consent record",
    ],
    costTitle: "What drives mortgage protection lead cost",
    costIntro: "Mortgage protection pricing depends on exclusivity, loan/age filters, and format:",
    costFactors: [
      {
        label: "Exclusive digital leads vs. live transfers",
        detail: "Live transfers add pre-call human screening and instant connection; exclusive web leads lower upfront cost per contact for appointment setters.",
      },
      {
        label: "Licensed state footprint",
        detail: "Multi-state life producers unlock steadier daily pacing than narrow single-county campaigns.",
      },
      {
        label: "Age & mortgage balance filters",
        detail: "Tighter age windows or higher minimum mortgage brackets narrow supply and adjust pricing.",
      },
      {
        label: "Speed to callback & appointment show rate",
        detail: "Calling within 5 minutes and confirming spouse attendance turns more web leads into issued policies.",
      },
    ],
    relatedGuides: [
      { label: "Mortgage Protection Insurance Leads: Direct Mail vs. Digital & Transfers", href: "/blog/mortgage-protection-insurance-leads-guide" },
      { label: "Buying Life Insurance & Final Expense Leads: Complete Guide", href: "/blog/life-insurance-and-final-expense-leads-guide" },
      { label: "Calculate Your Break-Even Mortgage Protection Lead Cost", href: "/lead-cost-calculator" },
      { label: "TCPA Consent Rules for Lead Buyers in 2026", href: "/blog/tcpa-consent-for-lead-buyers-2026" },
    ],
    extraFaqs: [
      {
        question: "Can mortgage protection leads be posted straight into my CRM or dialer?",
        answer:
          "Yes. Real-time web leads can post via webhook or email straight into your CRM or dialer with timestamped consent records so your agents dial within minutes.",
      },
      {
        question: "Do you require long-term contracts to test mortgage protection leads?",
        answer:
          "No. Every partner starts with a small, scoped test campaign and a written specification covering states, screening fields, and return rules before scaling.",
      },
    ],
  },
};

export const productDetails: Record<string, ProductDeepDetails> = {
  ...coreProductDetails,
  ...subVerticalProductDetails,
};
