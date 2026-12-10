/**
 * Deep, people-first operational playbooks, common buyer mistakes, workflow steps,
 * and clickable primary regulatory references (.gov / official bodies) for every
 * commercial `/[slug]/[product]` page.
 *
 * Written to follow Google Search Central's Helpful Content & E-E-A-T guidance:
 * every page consolidates its full vertical topic deeply (rather than splitting
 * into thin keyword-permutation doorway pages), offers practical operational advice
 * beyond obvious marketing summaries, and cites primary federal/official rules.
 *
 * General operational information only — not legal advice.
 */

export interface ProductMistakeFix {
  mistake: string;
  fix: string;
}

export interface AuthoritativeSource {
  label: string;
  url: string;
  note: string;
}

export interface ProductEditorialGuide {
  heading: string;
  paragraphs: string[];
  commonMistakes: ProductMistakeFix[];
  workflowSteps: Array<{ step: string; detail: string }>;
  authoritativeSources: AuthoritativeSource[];
  lastReviewedIso: string;
  lastReviewedDisplay: string;
}

const REVIEW_ISO = "2026-12-11";
const REVIEW_DISPLAY = "December 11, 2026";

export const productEditorialGuides: Record<string, ProductEditorialGuide> = {
  "medicare-leads": {
    heading: "How high-performing Medicare agencies structure T65, Advantage, and Medigap campaigns",
    paragraphs: [
      "Successful Medicare agencies rarely treat Turning 65 (T65), Medicare Advantage (MA/MAPD), and Medicare Supplement (Medigap) as interchangeable call buckets. T65 shoppers are enrolling in Medicare for the first time during their Initial Enrollment Period, often deciding between Original Medicare plus Plan G/N versus a county-specific Part C network. Advantage switchers require active Part A and B plus an open election window (AEP, OEP, or a documented Special Enrollment Period), while Medigap switchers outside guaranteed-issue states face medical underwriting unless a state birthday rule applies.",
      "Separating campaign specifications by plan line and election period lets your agency protect licensed producer hours year-round. Rather than overpaying during Q4 AEP media spikes for mixed transfers your carriers cannot write, agencies typically pair steady 12-month Turning 65 and Medigap campaigns with high-capacity county-filtered Medicare Advantage queues from October through March. Written concurrency caps ensure your licensed desk answers on the first ring instead of losing beneficiaries to voicemail.",
      "Compliance is an operational filter, not an afterthought. Even though the FCC's broader TCPA 1:1 consent mandate was vacated in January 2025, CMS independently enforces its Third-Party Marketing Organization (TPMO) 1:1 beneficiary data-sharing consent rule for Medicare Advantage and Part D leads — meaning beneficiary data cannot be transferred between TPMOs without explicit prior consent naming each receiving entity. While recent CMS rulemaking eliminated the mandatory 48-hour Scope of Appointment waiting period, documented SOA collection prior to plan discussions, verbal TPMO disclaimers, and strict call-recording archives (at least 6 years for sales/marketing calls and 10 years for telephonic enrollment attestations) remain foundational.",
    ],
    commonMistakes: [
      {
        mistake: "Buying national Medicare traffic when carrier appointments only cover select counties",
        fix: "Lock an exact state-and-county (or ZIP) allowlist into your written campaign specification before launch so your agents never spend 10 minutes building rapport with an unappointable caller.",
      },
      {
        mistake: "Treating FCC TCPA changes as a green light to share Medicare Advantage data freely",
        fix: "Keep CMS TPMO 1:1 beneficiary data-sharing consent, verbal TPMO disclaimers, and 6-year/10-year call recording rules strictly enforced with your compliance officer.",
      },
      {
        mistake: "Routing AEP inbound pay-per-call queues into an understaffed phone tree",
        fix: "Use live transfers with strict simultaneous-call caps when agent seats are limited, and reserve direct inbound pay-per-call for staffed queues answering inside 15 seconds.",
      },
    ],
    workflowSteps: [
      {
        step: "County & election-window filter",
        detail: "Confirm beneficiary ZIP/county, Medicare Part A & B status, and T65 / AEP / OEP / SEP eligibility before connecting your licensed agent.",
      },
      {
        step: "Non-advisory warm introduction",
        detail: "Unlicensed screeners confirm permission to connect without recommending plans or quoting benefits, then bridge the live call with context.",
      },
      {
        step: "Verbal TPMO disclaimer & SOA",
        detail: "Your licensed producer delivers the standardized CMS TPMO disclaimer, documents Scope of Appointment, and verifies doctors and prescriptions.",
      },
      {
        step: "Disposition feedback loop",
        detail: "Weekly call-outcome reviews identify non-eligible transfers, county mix shifts, and script refinements without waiting until AEP ends.",
      },
    ],
    authoritativeSources: [
      {
        label: "CMS Medicare Communications & Marketing Guidelines",
        url: "https://www.cms.gov/medicare/health-drug-plans/managed-care-marketing",
        note: "Official CMS rules governing Medicare Advantage & Part D marketing, TPMOs, and oversight.",
      },
      {
        label: "42 CFR Part 422 Subpart V (eCFR)",
        url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-V",
        note: "Federal regulations covering TPMO disclaimers, data-sharing consent (§ 422.2274), SOA, and call recording retention.",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal telemarketing consent, DNC, and revocation regulations (updated by FCC 26-67, effective Nov 25, 2026).",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "final-expense-leads": {
    heading: "Operating a profitable Final Expense telesales or field pipeline",
    paragraphs: [
      "Final Expense (burial and simplified-issue whole life) campaigns succeed or fail on three operational variables: honest ad positioning, payment-method readiness, and agent speed during the first conversation. Because average face amounts run between $5,000 and $25,000, acquisition budgets cannot absorb long multi-week chase cycles or misleading 'free state burial benefit' ads that trigger immediate buyer remorse and chargebacks.",
      "Agencies typically split Final Expense acquisition between warm live transfers and exclusive real-time web leads. Live transfers work best for licensed telesales desks that want to spend their shift running simplified health knockouts and writing e-applications on call one — provided the screener confirms age band (commonly 50–85), state, beneficiary intent, and an active bank account or payment method prior to transfer. Exclusive real-time web leads work well for independent agents or dialer floors with disciplined sub-5-minute outbound follow-up and lower upfront unit-cost targets.",
      "Persistence matters just as much as initial close rate. When a carrier issues a graded or level-benefit policy only to suffer an early lapse before month three, an agency's real cost per retained policy doubles. Reviewing ad creative and pre-transfer scripts before launch — ensuring prospects know they are inquiring about paid life insurance coverage rather than a government burial grant — is the cleanest way to protect both persistency and state Department of Insurance standing.",
    ],
    commonMistakes: [
      {
        mistake: "Buying low-cost leads generated by misleading 'government burial check' ads",
        fix: "Inspect actual landing-page copy and disclosure text before launch. Honest insurance messaging cuts first-90-day policy lapses and carrier complaints.",
      },
      {
        mistake: "Skipping payment-method and cognitive-readiness screening on live transfers",
        fix: "Write checking/savings/Direct Express readiness, age band, and decision-maker confirmation directly into your pre-transfer script.",
      },
      {
        mistake: "Using the same billable duration buffer as a general auto or home call",
        fix: "Set a realistic transfer buffer (commonly 90–120 seconds) so your agent can verify age, health knockouts, and genuine intent before billing triggers.",
      },
    ],
    workflowSteps: [
      {
        step: "Age, state & intent screening",
        detail: "Verify prospect age bracket (typically 50–85), licensed state, and explicit interest in burial or final expense life insurance.",
      },
      {
        step: "Non-advisory live warm hand-off",
        detail: "Transfer specialist introduces your licensed agent without promising guaranteed approval or quoting premiums.",
      },
      {
        step: "Simplified underwriting & carrier match",
        detail: "Your agent reviews prescription history and health knockouts to match level, graded, or guaranteed-issue carriers accurately.",
      },
      {
        step: "Persistency & return audit",
        detail: "Track unbillable disqualifiers (nursing home, active POA only, non-banking) weekly to sharpen traffic sources.",
      },
    ],
    authoritativeSources: [
      {
        label: "NAIC State Insurance Departments Directory",
        url: "https://content.naic.org/state-insurance-departments",
        note: "State-level life insurance advertising, licensing, and senior-protection standards across all 50 states.",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal consent, revocation (FCC 26-67 effective Nov 25, 2026), and DNC requirements.",
      },
      {
        label: "FTC Complying with the Telemarketing Sales Rule",
        url: "https://www.ftc.gov/business-guidance/resources/complying-telemarketing-sales-rule",
        note: "5-year recordkeeping and prohibition on deceptive marketing claims in telemarketing.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "health-insurance-leads": {
    heading: "Separating ACA / Marketplace campaigns from private Under-65 health plans",
    paragraphs: [
      "Under-65 health insurance spans two distinct regulatory and buyer environments: Affordable Care Act (ACA / Obamacare) Marketplace plans governed by CMS and HealthCare.gov or state-based exchanges, and private / off-exchange medical or supplemental health plans. Mixing both intents into one unsegmented campaign creates compliance friction and lowers conversion rates because subsidy-eligible households shopping Marketplace silver/bronze plans have completely different expectations than self-employed households comparing medically underwritten private PPOs.",
      "For ACA campaigns, timing revolves around Open Enrollment (OEP) and verified year-round Special Enrollment Periods (SEPs) triggered by qualifying life events such as loss of employer coverage, Medicaid redetermination, marriage, relocation, or income-based eligibility. Screening for non-Medicare, non-Medicaid status, household size, approximate income bracket, and active SEP trigger before a warm transfer prevents licensed Marketplace brokers from spending hours on callers who cannot enroll until November.",
      "CMS enforcement under 45 CFR § 155.220 makes documentation non-negotiable for any agency touching Marketplace enrollments. Brokers must capture and retain active, verifiable consumer consent containing five required elements (scope/purpose/duration, date, consumer name, specific agent or agency name, and revocation method — pre-checked boxes do not qualify) BEFORE searching or accessing a consumer's Direct Enrollment (DE/EDE) record, obtain separate application review attestation prior to submission, and retain those records for 10 years. Ad copy must never promise free debit cards, cash subsidies, or government checks.",
    ],
    commonMistakes: [
      {
        mistake: "Running misleading '$6,400 health subsidy card' creative to juice cheap call volume",
        fix: "Reject bait-and-switch creative outright. Deceptive benefit-card ads draw non-buyers, destroy broker retention, and invite CMS suspension.",
      },
      {
        mistake: "Assuming a web form opt-in satisfies CMS Marketplace enrollment consent",
        fix: "Treat TCPA lead consent and CMS 45 CFR § 155.220 active enrollment consent as separate workflows; capture agent-specific consent and review attestation cleanly inside your licensed enrollment process.",
      },
      {
        mistake: "Failing to screen out active Medicaid or Medicare callers before transfer",
        fix: "Put current coverage type (employer, Medicaid, Medicare, uninsured) and active SEP qualifying event right in the pre-transfer checklist.",
      },
    ],
    workflowSteps: [
      {
        step: "ACA vs. private intent routing",
        detail: "Route subsidy-focused Marketplace inquiries and private under-65 PPO shoppers to dedicated specifications so expectations match your product shelf.",
      },
      {
        step: "Coverage, state & SEP pre-screen",
        detail: "Confirm consumer is under 65, resides in an approved state, is not on active Medicare/Medicaid, and has an open OEP or SEP window.",
      },
      {
        step: "Licensed broker active consent (45 CFR § 155.220)",
        detail: "Your licensed Marketplace agent captures active verifiable consumer consent and confirms SEP details before running any EDE lookup.",
      },
      {
        step: "10-year record & review archive",
        detail: "Store consent logs, application review attestations, and call recordings per CMS retention rules while reviewing weekly disposition quality with Westlink.",
      },
    ],
    authoritativeSources: [
      {
        label: "45 CFR § 155.220 — Marketplace Agents & Brokers (eCFR)",
        url: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-B/part-155/subpart-C/section-155.220",
        note: "Federal rule mandating active verifiable consumer consent, application review attestation, and 10-year recordkeeping.",
      },
      {
        label: "CMS Agents & Brokers Resources",
        url: "https://www.cms.gov/marketplace/agents-brokers",
        note: "Official CMS Marketplace compliance guidance, model consent forms, and FFM training notices.",
      },
      {
        label: "HealthCare.gov Official Marketplace",
        url: "https://www.healthcare.gov/",
        note: "Official Open Enrollment and Special Enrollment Period qualifying life event criteria.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "auto-insurance-leads": {
    heading: "Matching auto insurance pay-per-call, live transfers, and exclusive web leads to your carrier appetite",
    paragraphs: [
      "Auto insurance is one of the highest-velocity lines in US performance marketing, which means carrier underwriting appetite and speed-to-quote decide profitability more than headline cost per lead. Captive agents bound to a single carrier need tight filtering around currently insured status, clean or light violation histories, and multi-vehicle / homeowner bundle potential — whereas independent agencies representing 10+ standard and non-standard carriers can monetize a far broader slice of inbound drivers.",
      "Choosing between pay-per-call, warm live transfers, and exclusive real-time web leads depends on how your producers handle quoting friction. Pay-per-call delivers live, self-motivated drivers straight into your agency queue right when they receive a renewal hike or buy a vehicle; warm live transfers add a human screening gate so non-standard or out-of-state callers never burn licensed CSR time; exclusive real-time web leads feed agency dialers and comparative raters at a lower entry cost per record.",
      "Multi-policy bundling is often where auto campaigns turn highly profitable. Screening for homeownership alongside vehicle count and continuous prior coverage lets your licensed agents pivot qualified auto callers into home-and-auto bundles on the same call, materially increasing lifetime commission value without doubling acquisition spend.",
    ],
    commonMistakes: [
      {
        mistake: "Buying standard shared auto clicks when your captive carrier declines lapsed or SR-22 drivers",
        fix: "Write continuous prior insurance (6+ months), vehicle count, and state appetite directly into your screening criteria or live-transfer spec.",
      },
      {
        mistake: "Ignoring homeownership signals during auto qualification",
        fix: "Capture homeowner status upfront so producers proactively quote auto-plus-home bundles during call one.",
      },
      {
        mistake: "Letting real-time auto web leads wait 20+ minutes in an inbox",
        fix: "Post leads directly via CRM webhook and dial within 5 minutes — or use live transfers / pay-per-call if your agency lacks dedicated outbound speed.",
      },
    ],
    workflowSteps: [
      {
        step: "State & underwriting filter",
        detail: "Confirm licensed state/ZIP, active vehicle count, continuous prior coverage status, and homeowner bundle indicator.",
      },
      {
        step: "Format-matched delivery",
        detail: "Route inbound calls or warm transfers during active quoting hours, or post real-time web leads straight into your agency CRM.",
      },
      {
        step: "Live comparative quoting & bundling",
        detail: "Your licensed P&C producer runs live multi-carrier or captive rates and checks home/umbrella cross-sell eligibility.",
      },
      {
        step: "Bind-rate & return calibration",
        detail: "Review non-bindable patterns (lapses, unlicensed drivers, state mismatches) weekly to refine traffic filters.",
      },
    ],
    authoritativeSources: [
      {
        label: "NAIC State Insurance Departments Directory",
        url: "https://content.naic.org/state-insurance-departments",
        note: "State P&C insurance producer licensing and solicitation standards across all 50 US jurisdictions.",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal consent, DNC, and opt-out revocation requirements (updated by FCC 26-67, effective Nov 25, 2026).",
      },
      {
        label: "FTC Telemarketing Sales Rule (16 CFR Part 310)",
        url: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310",
        note: "Federal telemarketing disclosures and 5-year recordkeeping framework.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "home-insurance-leads": {
    heading: "Scoping homeowners insurance leads around carrier ZIP restrictions and roof age",
    paragraphs: [
      "Homeowners insurance underwriting has tightened dramatically across coastal, hail-belt, and wildfire-prone US states. Buying broad statewide homeowners leads without ZIP-level exclusions and property screening almost guarantees wasted producer time on uninsurable roofs, moratorium counties, or renters shopping for cheap condo/renters policies.",
      "Effective homeowners campaigns start by mapping your active carrier footprint down to approved ZIP codes and property rules: single-family primary residence confirmation, approximate roof age, active mortgage or new-purchase closing timeline, and current insurer non-renewal or rate-increase triggers. Separating new-purchase escrow shoppers (who have hard lender closing deadlines) from renewal repricers helps producers prioritize urgent quotes first.",
      "Just like auto, homeowners acquisition scales strongest when structured for cross-line bundling. Screening for multi-vehicle households during intake lets independent and captive P&C agencies quote homeowners alongside auto and umbrella coverage, offsetting higher coastal or metro acquisition costs with higher retention and annual premium.",
    ],
    commonMistakes: [
      {
        mistake: "Launching statewide campaigns without excluding coastal or wildfire carrier moratorium ZIPs",
        fix: "Upload your active insurable ZIP list during onboarding so you only pay for properties your carriers can actually bind.",
      },
      {
        mistake: "Failing to separate homeowners from renters and mobile/manufactured homes",
        fix: "Require single-family owner-occupied confirmation and property-type screening in both web forms and live transfer scripts.",
      },
      {
        mistake: "Not capturing renewal date or home-closing deadline",
        fix: "Ask for renewal or escrow closing date upfront so producers quote time-sensitive closings immediately and schedule future renewals cleanly.",
      },
    ],
    workflowSteps: [
      {
        step: "Approved ZIP & property-type screen",
        detail: "Confirm single-family homeownership, approved ZIP code, and exclude moratorium areas or ineligible dwelling types.",
      },
      {
        step: "Shopping trigger & roof context",
        detail: "Capture whether the homeowner is closing on a purchase, facing a renewal hike/non-renewal, or bundling with auto.",
      },
      {
        step: "Real-time transfer or CRM delivery",
        detail: "Bridge qualified live callers straight to licensed P&C producers or push exclusive web records with consent logs instantly.",
      },
      {
        step: "Carrier-fit tuning",
        detail: "Adjust ZIP exclusions and underwriting qualifiers monthly as carrier wind, hail, or roof-age guidelines shift.",
      },
    ],
    authoritativeSources: [
      {
        label: "NAIC State Insurance Departments Directory",
        url: "https://content.naic.org/state-insurance-departments",
        note: "State P&C insurance regulations, FAIR Plan context, and producer licensing links.",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal telemarketing consent and FCC 26-67 revocation rules.",
      },
      {
        label: "FTC Telemarketing Sales Rule (16 CFR Part 310)",
        url: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310",
        note: "5-year recordkeeping and truthful representation rules for consumer telemarketing.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "life-insurance-leads": {
    heading: "Separating Term Life, Whole Life, and IUL campaigns for higher placement rates",
    paragraphs: [
      "Life insurance buyers fall into sharply different underwriting and consultative profiles. Term life shoppers (commonly ages 25–60 seeking $250,000 to $1,000,000+ of income-replacement protection) respond to fast multi-carrier quoting and streamlined accelerated underwriting, whereas Whole Life and Indexed Universal Life (IUL) prospects expect a consultative needs review covering permanent coverage, cash-value mechanics, and budget fit.",
      "Combining low-face-amount senior burial inquiries with high-face-amount term or IUL campaigns dilutes conversion rates for both teams. Westlink structures life insurance specifications by age band, requested coverage amount, policy goal (term vs. permanent/whole/IUL), and state licensing — delivering either exclusive real-time web leads for consultative advisors booking Zoom/phone reviews or warm-screened live transfers for telesales life agencies.",
      "Because life insurance pays commissions only on placed policies (not submitted applications), pre-launch alignment on honest ad messaging and realistic health/budget screening protects your placement ratio. Avoiding hype-driven 'tax-free retirement loophole' ad copy keeps expectations grounded and protects both your carrier contracts and state insurance compliance.",
    ],
    commonMistakes: [
      {
        mistake: "Mixing senior final expense traffic into term life or IUL advisor calendars",
        fix: "Set explicit age ranges (e.g., 25–58 for term/IUL) and coverage-amount minimums ($100k–$250k+) inside your written campaign spec.",
      },
      {
        mistake: "Buying shared multi-bid web leads for consultative IUL or permanent life sales",
        fix: "Use exclusive real-time web leads or warm transfers so your advisor builds trust without competing against five simultaneous dialers.",
      },
      {
        mistake: "Treating submitted apps as the finish line instead of tracking placed-policy CPA",
        fix: "Feed placed-policy outcomes back during account reviews so we optimize traffic toward approved, funded policies rather than uninsurable submissions.",
      },
    ],
    workflowSteps: [
      {
        step: "Policy goal & coverage bracket",
        detail: "Separate Term Life income protection from Whole Life / IUL permanent inquiries and filter by your minimum face amount.",
      },
      {
        step: "Age, state & consent verification",
        detail: "Confirm licensed state, target age range, and timestamped TCPA consent (with session certificates where configured).",
      },
      {
        step: "Immediate consultation or warm transfer",
        detail: "Connect live transfers directly to licensed life producers, or deliver exclusive web records instantly for sub-5-minute appointment setting.",
      },
      {
        step: "Placement & underwriting review",
        detail: "Track medical decline and not-taken rates alongside Westlink to tighten age and coverage qualifiers over time.",
      },
    ],
    authoritativeSources: [
      {
        label: "NAIC State Insurance Departments Directory",
        url: "https://content.naic.org/state-insurance-departments",
        note: "State life insurance illustration, advertising, and licensing standards.",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal telemarketing consent and FCC 26-67 revocation mechanics.",
      },
      {
        label: "FTC Advertising & Marketing Guidance",
        url: "https://www.ftc.gov/business-guidance/advertising-marketing",
        note: "Truth-in-advertising principles governing financial and insurance claims.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "mortgage-protection-leads": {
    heading: "Digital Mortgage Protection campaigns vs. traditional direct mail reply cards",
    paragraphs: [
      "Mortgage protection insurance (MPI) has historically relied on public-record direct mail drops sent to recent homebuyers and refinance borrowers. While direct mail can work for field agents working local counties, postal printing and 3-to-5-week turnaround cycles lock up upfront capital before a single prospect replies — and aggressive mail pieces that look like official bank notices increasingly draw regulatory scrutiny from state insurance departments and mortgage lenders.",
      "Digital exclusive real-time web leads and warm-screened live transfers let telesales and field-hybrid agencies reach verified homeowners with active mortgages without printing delays or bank-impersonation risk. Every prospect explicitly submits an inquiry or speaks with a live screener confirming homeownership, approximate mortgage balance, age band, and interest in life or disability mortgage protection coverage — with transparent disclosure that the inquiry is for independent life insurance, not a lender requirement.",
      "Because mortgage protection buyers often have younger families and $200,000 to $600,000+ mortgage balances, carriers with simplified-issue term, return-of-premium (ROP), and living-benefit riders tend to convert strongly when agents call within minutes of submission or take a live warm transfer while the homeowner is already thinking about protecting their home.",
    ],
    commonMistakes: [
      {
        mistake: "Using mailers or digital ads that imply affiliation with the homeowner's mortgage lender",
        fix: "Require clear non-lender-affiliation language across all landing pages and pre-transfer scripts so state regulators and homeowners see honest insurance positioning.",
      },
      {
        mistake: "Failing to confirm both homeownership and an active mortgage balance",
        fix: "Screen for homeowner status, approximate loan balance range, and borrower age before paying for a lead or live transfer.",
      },
      {
        mistake: "Waiting days to call back digital mortgage protection leads as if they were direct mail cards",
        fix: "Dial exclusive digital leads inside 5 minutes or schedule a warm transfer directly to a licensed agent while intent is peak.",
      },
    ],
    workflowSteps: [
      {
        step: "Homeowner & mortgage-balance filter",
        detail: "Confirm verified property ownership, active mortgage or recent home purchase/refinance, and target loan bracket.",
      },
      {
        step: "Non-lender transparency & TCPA consent",
        detail: "Ensure clear independent-insurance disclosure and verifiable consent documentation with zero lender impersonation.",
      },
      {
        step: "Instant CRM post or warm transfer",
        detail: "Deliver exclusive leads straight to your dialer or connect warm-screened callers directly to licensed life agents.",
      },
      {
        step: "Weekly underwriting & contact review",
        detail: "Audit contact rates, mortgage-balance accuracy, and carrier placement rates on standing reviews.",
      },
    ],
    authoritativeSources: [
      {
        label: "NAIC State Insurance Departments Directory",
        url: "https://content.naic.org/state-insurance-departments",
        note: "State rules prohibiting lender impersonation and governing life insurance solicitations.",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal telemarketing consent and revocation standards (FCC 26-67).",
      },
      {
        label: "FTC Complying with the Telemarketing Sales Rule",
        url: "https://www.ftc.gov/business-guidance/resources/complying-telemarketing-sales-rule",
        note: "Prohibitions on deceptive affiliation claims and 5-year recordkeeping obligations.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "hvac-leads": {
    heading: "Splitting emergency HVAC repair pay-per-call from high-ticket heat pump & system installs",
    paragraphs: [
      "HVAC contractors run two fundamentally different business lines under one roof: urgent no-cool / no-heat breakdown repairs that fill service technician dispatch boards today, and planned full-system or heat-pump replacements ($8,000–$20,000+ tickets) sold by comfort advisors at the kitchen table. Treating both with the same lead format wastes dispatch capacity in July and leaves install crews idle in shoulder months.",
      "For urgent AC and furnace repairs, direct ZIP-routed pay-per-call is unmatched. A homeowner whose air conditioner quit in 95-degree weather is calling the first local company that picks up live — not filling out three quote forms. Setting an agreed billable duration buffer (commonly 60–90 seconds) and strict ZIP-code routing filters out misdials, parts shoppers, and out-of-territory callers while putting live dispatch bookings straight on your CSR desk.",
      "For full HVAC replacements, central AC upgrades, and energy-efficient heat pump installations, exclusive real-time web leads and warm-screened consultation transfers outperform shared directories because they verify homeownership, system age (often 10+ years), and single-family residence status before your comfort advisor rolls a truck. Pairing shoulder-season install campaigns with peak-season repair pay-per-call smooths revenue across all four quarters.",
    ],
    commonMistakes: [
      {
        mistake: "Sending emergency pay-per-call traffic to an IVR or voicemail when CSRs are busy",
        fix: "Set exact dispatch hours and call-concurrency limits, and route overflow to live call answering so peak summer breakdowns convert instead of bouncing.",
      },
      {
        mistake: "Paying replacement-level lead prices for renter repair calls or $80 tune-ups",
        fix: "Separate emergency repair pay-per-call from homeowner-verified replacement/heat-pump campaigns with distinct ZIPs, budgets, and scripts.",
      },
      {
        mistake: "Broad city-radius targeting that includes rural drives your trucks refuse to run",
        fix: "Provide an exact 5-digit ZIP allowlist matching your real service radius rather than a generic 35-mile metro circle.",
      },
    ],
    workflowSteps: [
      {
        step: "Exact ZIP & job-type routing",
        detail: "Separate urgent repair pay-per-call from full-system / heat-pump installation campaigns using your exact 5-digit service ZIP list.",
      },
      {
        step: "Homeowner & urgency capture",
        detail: "Verify residential homeowner status and system issue (no cool/heat vs. 10+ year system replacement quote).",
      },
      {
        step: "Live dispatch or instant CRM booking",
        detail: "Connect urgent calls live to your CSR desk during dispatch hours; post exclusive install leads to ServiceTitan/CRM in real time.",
      },
      {
        step: "Booking-rate & credit review",
        detail: "Audit call recordings against written non-billable rules (wrong trade, parts-only, renter/out-of-area) weekly.",
      },
    ],
    authoritativeSources: [
      {
        label: "ENERGY STAR Federal Clean Energy Tax Credits",
        url: "https://www.energystar.gov/about/federal-tax-credits",
        note: "Official federal guidance on qualifying heat pump and HVAC efficiency incentives (verify current eligibility before advertising).",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal consent requirements for outbound callbacks on HVAC web estimate inquiries.",
      },
      {
        label: "FTC Advertising & Marketing Basics",
        url: "https://www.ftc.gov/business-guidance/advertising-marketing",
        note: "Truthful pricing, rebate, and financing disclosure expectations for home-service ads.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "plumbing-leads": {
    heading: "Keeping plumbing trucks booked with ZIP-routed emergency calls and water-heater installs",
    paragraphs: [
      "Plumbing demand is among the most urgent in residential home services. When a main sewer line backs up, a pipe bursts, or a water heater floods a garage, homeowners dial live and book whichever licensed local plumber answers first with a realistic arrival window. For these emergency dispatches, exclusive ZIP-routed pay-per-call beats web forms decisively.",
      "Where contractors bleed margin is paying for low-ticket faucet drips, DIY parts inquiries, tenant calls without landlord authorization, or out-of-area calls. Scoping your plumbing campaign with exact 5-digit ZIP codes, agreed billable duration thresholds, and explicit job-category targeting (emergency leak/burst pipe, drain/sewer line clearing, tankless & traditional water heater replacement, repiping) keeps average ticket size strong.",
      "Larger planned tickets — such as whole-home repiping, sewer-line trenchless replacement, or tankless water-heater upgrades — also pair well with exclusive real-time web leads when homeowners compare estimates. Running separate tracking DIDs for emergency dispatch versus water-heater/repipe campaigns lets your operations manager measure booked-job revenue cleanly per dollar spent.",
    ],
    commonMistakes: [
      {
        mistake: "Missing emergency inbound calls after 5:00 PM or on weekends when burst-pipe intent peaks",
        fix: "Align routing schedules with actual on-call dispatch coverage, and pause routing automatically whenever your truck board is full.",
      },
      {
        mistake: "Accepting broad county routing that sends techs 45 minutes across traffic for minor clogs",
        fix: "Lock a tight 5-digit ZIP allowlist prioritizing high-density residential neighborhoods you serve profitably.",
      },
      {
        mistake: "Not auditing call recordings for non-billable misdials or parts-store seekers",
        fix: "Use agreed duration buffers and weekly recording reviews to credit clearly out-of-scope calls under your written spec.",
      },
    ],
    workflowSteps: [
      {
        step: "Service-ZIP & job-type filter",
        detail: "Scope exact 5-digit ZIP codes and target job categories (emergency leak, sewer/drain, water heater, repipe).",
      },
      {
        step: "Live dispatch routing with caps",
        detail: "Route consumer-initiated calls straight to your dispatch phone during active hours with daily and hourly caps.",
      },
      {
        step: "Duration buffer & recording log",
        detail: "Calls bill only after passing the agreed duration threshold, with audio logs supporting fair return audits.",
      },
      {
        step: "Ticket-mix optimization",
        detail: "Review booked-job vs. unbooked outcomes with your account manager to shift volume toward higher-margin jobs.",
      },
    ],
    authoritativeSources: [
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal consent standards for callbacks and SMS appointment confirmations.",
      },
      {
        label: "FTC Advertising & Marketing Guidance",
        url: "https://www.ftc.gov/business-guidance/advertising-marketing",
        note: "Truthful dispatch fee, emergency pricing, and promotional advertising guidance.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "roofing-leads": {
    heading: "Filtering full roof replacements and storm inspections from low-margin patch jobs",
    paragraphs: [
      "Roofing contractors rarely struggle to find homeowners looking for a $250 shingle patch — they struggle to keep estimators sitting at kitchen tables with verified homeowners needing full shingle, metal, or tile roof replacements. Shared aggregator lists routinely sell the same homeowner to four or five roofers simultaneously, turning every inspection into a race to the bottom on price.",
      "Westlink scopes roofing campaigns around verified residential homeownership, exact service counties or ZIP codes, project scope (full replacement vs. storm/hail inspection), and roof material where relevant. Delivering exclusive real-time web leads or warm-screened estimate transfers gives your appointment desk the first call and prevents five-bid price wars.",
      "Seasonality and weather events reshape roofing demand overnight. Hail and wind events create sharp regional surges that require rapid daily-cap adjustments so your inspectors do not get buried in unworked leads, while spring-to-autumn retail replacement campaigns provide predictable weekly pipeline without depending solely on insurance storm restoration.",
    ],
    commonMistakes: [
      {
        mistake: "Buying shared roofing leads and wondering why homeowners ghost scheduled inspections",
        fix: "Switch to exclusive single-contractor leads or warm-screened transfers and confirm appointments within 5 minutes of inquiry.",
      },
      {
        mistake: "Letting small leak-patch requests dilute full-replacement marketing budgets",
        fix: "State full-replacement or storm-inspection scope clearly in your campaign specification and screening questions.",
      },
      {
        mistake: "Using exaggerated 'free roof paid by insurance' ad claims",
        fix: "Require honest inspection and replacement messaging — misleading insurance-waiver claims violate state deductible laws and erode homeowner trust.",
      },
    ],
    workflowSteps: [
      {
        step: "Homeowner & scope verification",
        detail: "Confirm residential homeowner status, service county/ZIP, and replacement or storm-inspection need.",
      },
      {
        step: "Exclusive real-time delivery",
        detail: "Push web inquiries immediately via CRM webhook or warm-transfer live callers straight to your booking coordinator.",
      },
      {
        step: "Sub-5-minute inspection booking",
        detail: "Your setter calls immediately to confirm roof age, decision-maker presence, and lock an in-person inspection slot.",
      },
      {
        step: "Sit-rate & storm-cap pacing",
        detail: "Scale daily caps up during local hail/wind windows and review sit-to-close economics with your account manager.",
      },
    ],
    authoritativeSources: [
      {
        label: "FTC Advertising & Marketing Guidance",
        url: "https://www.ftc.gov/business-guidance/advertising-marketing",
        note: "Truth-in-advertising rules for storm restoration, financing, and home-improvement claims.",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal telemarketing consent and FCC 26-67 revocation rules for contractor outbound calls.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "solar-leads": {
    heading: "Acquiring qualified residential solar & battery consultations without grant-bait fallout",
    paragraphs: [
      "Few verticals have been hurt more by deceptive lead generation than residential solar. 'Free solar panels paid by the government' ads generate cheap clicks from renters, low-bill households, and skeptical homeowners who immediately cancel appointments once they hear real loan or PPA terms. High cancellation rates destroy EPC sales morale and drive real cost per installed kilowatt sky-high.",
      "Sustainable residential solar campaigns start with strict utility-territory and electric-bill filtering paired with transparent savings messaging. Because solar payback depends heavily on local utility rates, net-metering or time-of-use (TOU) rules, and roof orientation, scoping by exact electric utility / ZIP list, single-family homeownership, and monthly electric bill floor (commonly $125–$150+ depending on market) keeps your setters focused on viable proposals.",
      "Installers running virtual consultations or in-home design appointments typically start with exclusive real-time web leads (with verifiable timestamped TCPA consent and session certificates where configured) so setters can request a recent utility bill within minutes of submission. Teams with live phone closers often add warm-screened solar transfers to capture homeowners while they are actively reviewing monthly electric costs.",
    ],
    commonMistakes: [
      {
        mistake: "Running 'no-cost government solar program' ads that spike cancellations at the sit",
        fix: "Insist on honest residential solar consultation messaging and verify current federal/state tax credit rules before citing incentives.",
      },
      {
        mistake: "Buying statewide leads across low-rate municipal utilities where solar barely pencils",
        fix: "Scope your campaign strictly by profitable investor-owned utility territories and approved installation ZIP codes.",
      },
      {
        mistake: "Skipping minimum monthly electric bill and single-family homeownership filters",
        fix: "Write single-family ownership, bill floor, and roof/shade basics directly into your campaign specification.",
      },
    ],
    workflowSteps: [
      {
        step: "Utility territory & bill-floor filter",
        detail: "Confirm single-family homeownership, approved utility/ZIP footprint, and monthly electric bill above your minimum threshold.",
      },
      {
        step: "Honest copy & consent verification",
        detail: "Deliver verbatim TCPA disclosure, timestamp, and session certificate where configured — zero deceptive grant bait.",
      },
      {
        step: "Fast bill-collection & design booking",
        detail: "Your setter calls within 5 minutes (or receives a warm transfer) to verify roof suitability, gather a utility bill, and lock the consultation.",
      },
      {
        step: "Sit-rate & install-cost tuning",
        detail: "Review appointment sit rates and DQ reasons (shade, credit, roof age) weekly to refine media sources.",
      },
    ],
    authoritativeSources: [
      {
        label: "U.S. Department of Energy — Homeowner's Guide to Going Solar",
        url: "https://www.energy.gov/eere/solar/homeowners-guide-going-solar",
        note: "Authoritative DOE guidance on residential solar evaluation, utility interconnection, and consumer transparency.",
      },
      {
        label: "FTC Advertising & Marketing Guidance",
        url: "https://www.ftc.gov/business-guidance/advertising-marketing",
        note: "Federal standards against deceptive 'free solar' or exaggerated utility-savings advertising claims.",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal consent, DNC, and FCC 26-67 revocation rules for solar telemarketing.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "windows-and-remodeling-leads": {
    heading: "Filling in-home design calendars for windows, bath remodels, and exterior upgrades",
    paragraphs: [
      "Window replacement, one-day bath/shower remodeling, and siding contractors operate on high-value kitchen-table estimates where net marketing cost per issued demo decides profitability. When contractors buy shared home-improvement leads, homeowners get bombarded by six call centers in three minutes, stop answering their phone, and turn every confirmed appointment into a price-only shootout.",
      "Separating trades and setting minimum project-scope gates before launch protects both setter productivity and average contract value. For window campaigns, requiring verified homeownership plus a minimum count (commonly 3+ or 4+ full replacement windows) removes single-pane cracked glass repairs and screen fixes. For bath remodeling, separating tub-to-shower conversions and walk-in wet-area installs from minor plumbing repairs keeps estimators on profitable jobs.",
      "Exclusive real-time web leads delivered via instant CRM webhook are the backbone for remodeling call centers with disciplined speed-to-lead (calling within 5 minutes to lock a two-legged decision-maker appointment). Showrooms and staffed booking teams often layer in county-routed inbound calls or warm-screened estimate transfers to capture peak spring and autumn demand.",
    ],
    commonMistakes: [
      {
        mistake: "Allowing single-window glass repair inquiries into full-house window replacement campaigns",
        fix: "Set a written minimum window count (e.g., 3+ windows) and homeowner verification right inside the screening specification.",
      },
      {
        mistake: "Blending bath, windows, roofing, and siding into one blended lead bucket",
        fix: "Run dedicated trade specifications and tracking so you can measure demo rate and net sale cost independently per product line.",
      },
      {
        mistake: "Waiting until the next morning to call evening homeowner form submissions",
        fix: "Use instant CRM posting with automated immediate callback or live evening confirmation so homeowners still remember requesting an estimate.",
      },
    ],
    workflowSteps: [
      {
        step: "Trade, county & scope screening",
        detail: "Verify residential homeownership, exact installation county/ZIP, trade type, and minimum project scope.",
      },
      {
        step: "Exclusive real-time CRM delivery",
        detail: "Post leads exclusively to your appointment-setting CRM with timestamped TCPA consent records.",
      },
      {
        step: "Decision-maker appointment confirmation",
        detail: "Your setter calls within minutes to verify project goals and lock an in-home measure with all decision-makers present.",
      },
      {
        step: "Demo-rate & territory review",
        detail: "Audit set rate, demo rate, and county performance on recurring reviews to concentrate spend in winning ZIPs.",
      },
    ],
    authoritativeSources: [
      {
        label: "ENERGY STAR Federal Tax Credits (Windows & Doors)",
        url: "https://www.energystar.gov/about/federal-tax-credits",
        note: "Official energy-efficiency program guidelines (always verify current eligibility before citing tax incentives in ads).",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal telemarketing consent and FCC 26-67 revocation standards.",
      },
      {
        label: "FTC Advertising & Marketing Guidance",
        url: "https://www.ftc.gov/business-guidance/advertising-marketing",
        note: "Truthful promotional discount and financing disclosure standards for home-improvement offers.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "debt-settlement-live-transfers": {
    heading: "Structuring compliant debt settlement live transfers and real-time opener feeds",
    paragraphs: [
      "Debt settlement and unsecured debt consolidation economics depend strictly on enrolling qualified unsecured debt balances — typically credit cards, personal loans, and collections totaling $10,000, $15,000, or more — while screening out secured mortgages, auto loans, tax debt, and active bankruptcy filings. Every minute a senior debt specialist spends on a consumer with $3,000 in credit card debt or no regular income directly inflates cost per enrolled dollar.",
      "High-volume enrollment floors choose between two complementary channels: warm live transfers straight to enrollment closers, and exclusive real-time web leads feeding an internal opener dialer queue. Live transfers eliminate dead dials by verifying state eligibility, unsecured debt bracket, eligible debt types, and financial hardship before bridging the call. Real-time web leads give floors with fast sub-2-minute outbound dialers a lower cost per contact while still capturing self-reported unsecured debt brackets and verifiable TCPA consent.",
      "Federal scrutiny under the FTC Telemarketing Sales Rule (16 CFR Part 310) is stringent in debt relief. Under the TSR, telemarked debt relief providers are prohibited from collecting advance fees before settling or altering at least one debt, must maintain transparent disclosures without government-program impersonation, and must satisfy the FTC's extended 5-year telemarketing recordkeeping mandate. Westlink submits pre-transfer scripts and web consent language for your compliance officer's sign-off before a single call routes.",
    ],
    commonMistakes: [
      {
        mistake: "Failing to separate unsecured credit/loan balances from auto loans, mortgages, or federal student loans",
        fix: "Explicitly screen eligible unsecured debt categories and minimum total balance in writing before transfer.",
      },
      {
        mistake: "Using deceptive 'government debt forgiveness' creative that violates the FTC TSR",
        fix: "Approve every landing page and pre-transfer script with legal counsel; truthful hardship-relief positioning prevents regulatory actions and early program cancellations.",
      },
      {
        mistake: "Overloading enrollment closers with uncapped transfer bursts during peak hours",
        fix: "Configure exact simultaneous-call concurrency limits and state allowlists matched to your licensed enrollment footprint.",
      },
    ],
    workflowSteps: [
      {
        step: "State & unsecured-debt floor screen",
        detail: "Confirm consumer resides in an approved licensed state and holds eligible unsecured debt above your written minimum (e.g., $10k+ or $15k+).",
      },
      {
        step: "Hardship & non-government disclosure",
        detail: "Confirm financial hardship and honest private-relief intent without guaranteeing settlement percentages or government forgiveness.",
      },
      {
        step: "Warm live transfer or CRM API post",
        detail: "Bridge qualified live callers straight to enrollment specialists, or post exclusive web records with TCPA consent for rapid opener callback.",
      },
      {
        step: "5-year archive & enrollment-rate review",
        detail: "Archive consent logs and call recordings for TSR lookbacks while auditing weekly credit/return reasons.",
      },
    ],
    authoritativeSources: [
      {
        label: "16 CFR Part 310 — FTC Telemarketing Sales Rule (eCFR)",
        url: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310",
        note: "Federal debt-relief advance-fee ban, truthful disclosure rules, and 5-year telemarketing recordkeeping requirements.",
      },
      {
        label: "FTC Complying with the Telemarketing Sales Rule",
        url: "https://www.ftc.gov/business-guidance/resources/complying-telemarketing-sales-rule",
        note: "Official FTC business guidance on debt-relief telemarketing and recordkeeping.",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal consent, DNC, and FCC 26-67 revocation mechanics.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "student-loan-leads": {
    heading: "Managing federal vs. private student loan intake cleanly under strict disclosure standards",
    paragraphs: [
      "Student loan campaigns require clear operational separation from general unsecured debt settlement. Borrowers holding federal Direct, FFEL, or Parent PLUS loans who are out of school and exploring repayment restructuring, consolidation, or default rehabilitation have entirely different options — and regulatory boundaries — than borrowers seeking private loan refinancing or private debt resolution.",
      "Because student loan search volume surges unpredictably around federal policy announcements and repayment restarts, written daily caps and live concurrency ceilings are essential so news-driven spikes never overwhelm your consultation floor. Pre-transfer screening verifies out-of-school status (in repayment, forbearance, deferment, or default — never currently enrolled), loan category (federal vs. private), approximate balance minimum, and approved state before bridging the caller.",
      "Strict compliance is paramount in student loan marketing. Federal and state regulators aggressively police any marketing that implies affiliation with the U.S. Department of Education, Federal Student Aid, or loan servicers, as well as any upfront-fee violations under the FTC Telemarketing Sales Rule. Every landing page, disclosure, and screening prompt must be reviewed and approved by your legal counsel prior to launch.",
    ],
    commonMistakes: [
      {
        mistake: "Allowing currently enrolled students or private-only borrowers into federal repayment queues",
        fix: "Verify out-of-school status and federal vs. private loan type explicitly before transfer or billable delivery.",
      },
      {
        mistake: "Using Department of Education lookalike wording or promising automatic loan forgiveness",
        fix: "Mandate clear private-company non-affiliation disclosures and counsel-approved scripts prior to campaign launch.",
      },
      {
        mistake: "Leaving daily volume uncapped when student loan headlines hit national news",
        fix: "Set hard daily caps and simultaneous-call limits so your consultants handle every transfer cleanly without hold-time abandonment.",
      },
    ],
    workflowSteps: [
      {
        step: "Loan type & out-of-school verification",
        detail: "Confirm federal vs. private loan mix, out-of-school repayment/default status, minimum balance, and approved state.",
      },
      {
        step: "Mandatory non-government disclosure",
        detail: "Clearly state private company status — never implying U.S. Department of Education or loan-servicer affiliation.",
      },
      {
        step: "Warm transfer or exclusive CRM lead",
        detail: "Route screened callers directly into your consultant queue or post exclusive web leads with consent logs in real time.",
      },
      {
        step: "Compliance & disposition review",
        detail: "Audit recordings, return credits (in-school or wrong loan type), and 5-year TSR record retention regularly.",
      },
    ],
    authoritativeSources: [
      {
        label: "Federal Student Aid — Official Loan Repayment Resources",
        url: "https://studentaid.gov/manage-loans/repayment",
        note: "Official U.S. Department of Education repayment and consolidation rules (all borrowers can access federal programs directly at no cost).",
      },
      {
        label: "16 CFR Part 310 — FTC Telemarketing Sales Rule (eCFR)",
        url: "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310",
        note: "Federal prohibitions on deceptive debt/student-loan telemarketing, advance fees, and 5-year recordkeeping.",
      },
      {
        label: "CFPB Paying for College & Student Loan Guidance",
        url: "https://www.consumerfinance.gov/paying-for-college/",
        note: "Consumer Financial Protection Bureau oversight and consumer disclosures for student borrowers.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "mva-leads": {
    heading: "Scaling signed personal injury retainers across MVA pay-per-call, live transfers, and commercial collisions",
    paragraphs: [
      "Personal injury law firms measure marketing on one bottom-line number: cost per signed, viable case — not raw calls or cheap web submissions. An accident lead without documented bodily injury, medical treatment, non-fault liability, or unrepresented status costs intake staff hours while contributing zero case value. Conversely, when a legitimately injured, unrepresented crash victim reaches a responsive intake desk within seconds, e-retainer signing rates climb dramatically.",
      "Firms generally run two primary MVA formats — often side by side on separate tracking DIDs. Direct pay-per-call routes consumer-initiated accident calls straight into staffed 24/7 or business-hours intake centers, giving firms maximum volume across target states with agreed duration buffers and written return credits for represented or property-damage-only callers. Screened MVA live transfers add a 6-point human screening gate (accident date within statute/window, injury & medical treatment, not at fault, not represented by an attorney, accident/residence state, and insurance context) before bridging your senior intake specialist.",
      "Firms seeking higher commercial policy limits can also scope dedicated commercial-vehicle, 18-wheeler/semi-truck, delivery-fleet, and rideshare collision priorities on a separate priority phone line. Because state bar advertising rules (modeled on ABA Rules 7.1–7.3 and state-specific filing mandates in jurisdictions like Texas, Florida, and New York) govern attorney marketing strictly, Westlink routes every campaign under your firm's written compliance approval and operates purely as a marketing/intake vendor — never providing legal advice or fee-splitting.",
    ],
    commonMistakes: [
      {
        mistake: "Letting evening and weekend accident calls roll to voicemail instead of live intake",
        fix: "Staff after-hours live intake or restrict routing strictly to answered hours — injured callers rarely leave voicemails and immediately dial the next firm.",
      },
      {
        mistake: "Buying unscreened MVA calls without written return rules for already-represented callers",
        fix: "Write explicit credit criteria covering existing attorney representation, clear caller fault, property-damage-only crashes, and outside-statute dates before launch.",
      },
      {
        mistake: "Routing commercial trucking collisions into the same slow queue as minor fender-benders",
        fix: "Assign a dedicated priority DID and senior intake escalation for commercial/18-wheeler/rideshare injuries.",
      },
    ],
    workflowSteps: [
      {
        step: "6-point MVA eligibility screen",
        detail: "Confirm accident recency, bodily injury & treatment status, non-fault summary, unrepresented status, and admitted jurisdiction.",
      },
      {
        step: "Priority routing (passenger vs. commercial)",
        detail: "Route standard passenger MVA calls to core intake and escalate commercial/trucking/rideshare collisions to senior intake DIDs.",
      },
      {
        step: "Live e-retainer intake & CRM attribution",
        detail: "Capture call recordings and dedicated DID tracking cleanly in Lead Docket, Litify, Clio, or Filevine.",
      },
      {
        step: "Signed-case CPA & credit audit",
        detail: "Review disqualified calls against written return windows weekly and tune state caps toward highest retainer yield.",
      },
    ],
    authoritativeSources: [
      {
        label: "ABA Model Rules of Professional Conduct (Rules 7.1–7.3)",
        url: "https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/",
        note: "National ethics framework governing truthful attorney advertising and client solicitation (confirm your specific state bar rules).",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal consent and FCC 26-67 opt-out rules governing legal intake callbacks and SMS follow-up.",
      },
      {
        label: "FTC Advertising & Marketing Guidance",
        url: "https://www.ftc.gov/business-guidance/advertising-marketing",
        note: "Truthful disclosure principles for consumer legal-marketing campaigns.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "ssdi-leads": {
    heading: "Filtering viable SSDI claims from ineligible SSI-only and active-work inquiries",
    paragraphs: [
      "Social Security Disability Insurance (SSDI) advocacy practices and disability law firms live on strict work-credit and medical-impairment economics. Because federal SSA representative fees are contingency-based and tied to past-due benefits, signing claimants who lack sufficient work history (5 of the last 10 years for most adults), are still earning above Substantial Gainful Activity (SGA), or already have an active attorney erodes firm profitability quickly.",
      "Pre-screened live transfers and structured exclusive web leads solve this upstream by validating your exact disability criteria before a case manager picks up: age bracket (commonly 50+ or firm-specific), current non-working status or below-SGA earnings, recent full-time work history for SSDI work credits, ongoing doctor treatment for a qualifying condition expected to last 12+ months, and confirmation that the caller is not currently represented or already receiving SSDI.",
      "Because SSDI claims can be handled nationwide under federal SSA representation rules, firms with strong multi-state intake floors can scale smoothly by pairing warm live transfers during staffed intake hours with exclusive real-time web leads for morning follow-up queues. Every script clearly states private representation — never implying Social Security Administration affiliation.",
    ],
    commonMistakes: [
      {
        mistake: "Accepting broad disability calls without screening work history (5-of-10-year rule) or active employment",
        fix: "Write work-credit screening, current employment/SGA status, and active medical care directly into your pre-transfer criteria.",
      },
      {
        mistake: "Paying for callers who already receive SSDI or already signed with another representative",
        fix: "Require explicit non-represented and non-recipient confirmation plus written return credits when callers misstate status.",
      },
      {
        mistake: "Running ambiguous ads that confuse claimants into thinking they are calling the SSA office",
        fix: "Enforce clear private-firm/advocate disclosure on all web forms and verbal introductions to cut wasted calls and regulatory risk.",
      },
    ],
    workflowSteps: [
      {
        step: "Work-credit & medical-care screen",
        detail: "Verify age band, non-working status, recent work history (5 of last 10 years), active medical treatment, and non-represented status.",
      },
      {
        step: "Private-representation transparency",
        detail: "Confirm caller understands they are speaking with a private disability law firm or representative — not the Social Security Administration.",
      },
      {
        step: "Warm transfer or exclusive CRM feed",
        detail: "Bridge qualified claimants live to intake specialists or post full intake fields directly to your disability case-management system.",
      },
      {
        step: "Retainer & hearing-viability audit",
        detail: "Review signed-retainer rates and work-credit DQ patterns weekly to tighten upstream media filters.",
      },
    ],
    authoritativeSources: [
      {
        label: "SSA Disability Benefits Overview (SSA.gov)",
        url: "https://www.ssa.gov/benefits/disability/",
        note: "Official Social Security Administration eligibility rules covering work credits, SGA, and medical duration.",
      },
      {
        label: "SSA Information for Claimant Representatives",
        url: "https://www.ssa.gov/representation/",
        note: "Official federal rules governing disability representatives, fee agreements, and standards of conduct.",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal telemarketing consent and revocation framework for intake callbacks.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },

  "mass-tort-leads": {
    heading: "Enforcing docket-specific exposure, diagnosis, and statute criteria in Mass Tort intake",
    paragraphs: [
      "Mass tort litigation moves through rapid docket shifts as federal Multidistrict Litigation (MDL) bellwethers, Daubert rulings, and settlement frameworks evolve. A screening questionnaire that was accurate three months ago can quickly produce unusable claims if an MDL narrows qualifying exposure years, required medical diagnoses, or product-identification thresholds.",
      "Westlink structures every mass tort campaign around your firm's current written docket criteria — never generic recycled lists. Before launch, your litigation and compliance team signs off on exact exposure/product use windows, qualifying medical diagnoses, residency or filing-jurisdiction rules, non-represented confirmation, and counsel-approved advertising and consent wording. Campaigns can run as pre-screened warm live transfers straight to your legal intake specialists or as verified exclusive web inquiries with full timestamped consent records.",
      "Because mass tort marketing is subject to rigorous state bar advertising oversight and MDL plaintiff-fact-sheet verification, transparency on traffic origin and verbatim disclosure text protects your docket's auditability. Whenever court criteria or statute deadlines change, screening scripts and volume caps are updated in writing immediately.",
    ],
    commonMistakes: [
      {
        mistake: "Running outdated exposure or diagnosis criteria after an MDL narrows eligibility",
        fix: "Keep a version-controlled written criteria sheet with your Westlink account manager and push script updates the day docket standards change.",
      },
      {
        mistake: "Buying bulk unverified tort submissions that fail medical-record retrieval or duplicate-claim checks",
        fix: "Use strict multi-gate live transfers or verified exclusive web intake with source attribution and written duplicate/already-represented return terms.",
      },
      {
        mistake: "Launching tort ads without state-bar compliance sign-off on creative and disclaimers",
        fix: "Have your firm's compliance counsel review all landing pages, ad wording, and verbal disclosures prior to routing live traffic.",
      },
    ],
    workflowSteps: [
      {
        step: "Versioned docket-criteria lock",
        detail: "Document exact qualifying exposure window, product/drug/event proof, medical diagnosis, and non-represented status in writing.",
      },
      {
        step: "Counsel-approved copy & consent",
        detail: "Align landing-page disclaimers, state-bar wording, and verifiable TCPA consent records before traffic launches.",
      },
      {
        step: "Live transfer or structured intake delivery",
        detail: "Hand screened claimants directly to your intake desk or post structured eligibility answers into your legal CRM.",
      },
      {
        step: "Medical-viability & duplicate review",
        detail: "Audit duplicate-claim, diagnosis-mismatch, and already-represented credit reasons on a fixed weekly schedule.",
      },
    ],
    authoritativeSources: [
      {
        label: "U.S. Judicial Panel on Multidistrict Litigation (JPML)",
        url: "https://www.jpml.uscourts.gov/",
        note: "Official federal court directory of active MDL dockets, transferee courts, and docket status.",
      },
      {
        label: "ABA Model Rules of Professional Conduct (Rules 7.1–7.3)",
        url: "https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/",
        note: "Model ethics framework for attorney advertising and truthful legal communications (verify state bar rules).",
      },
      {
        label: "47 CFR § 64.1200 — TCPA Telemarketing Rules (eCFR)",
        url: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200",
        note: "Federal consent, DNC, and FCC 26-67 opt-out rules for legal intake outreach.",
      },
    ],
    lastReviewedIso: REVIEW_ISO,
    lastReviewedDisplay: REVIEW_DISPLAY,
  },
};
