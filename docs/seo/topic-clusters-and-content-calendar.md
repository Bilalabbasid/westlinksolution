# Westlink Solution — 12 Topic Clusters & 90-Day Publishing Calendar

## Part 1: 12-Cluster Topical Authority Architecture

Every cluster connects **1 Commercial Landing/Product Page** ↔ **1+ Pillar/Supporting Buyer Guides** ↔ **Interactive CPA Calculator** ↔ **Embedded Quote / Publisher Form**.

| # | Cluster | Commercial Service Page | Pillar & Supporting Guides (Live in Codebase) | Primary Target Audience |
| --- | --- | --- | --- | --- |
| 1 | **Final Expense** | `/insurance-leads/final-expense-leads` | `/blog/final-expense-live-transfer-calls-explained`, `/blog/life-insurance-and-final-expense-leads-guide`, `/blog/exclusive-vs-shared-leads` | Final expense telesales agencies, IMOs, independent burial agents |
| 2 | **Medicare** | `/insurance-leads/medicare-leads` | `/blog/medicare-leads-guide-t65-advantage-supplement`, `/blog/how-to-generate-compliant-medicare-leads`, `/blog/tcpa-consent-for-lead-buyers-2026` | Licensed Medicare agencies, FMOs, AEP/T65 call centers |
| 3 | **ACA & Health Insurance** | `/insurance-leads/health-insurance-leads` | `/blog/aca-health-insurance-lead-generation-and-live-transfers`, `/blog/tcpa-consent-for-lead-buyers-2026`, `/blog/pay-per-call-vs-live-transfers-vs-web-leads` | ACA / Marketplace enrollment agencies, U65 private health brokers |
| 4 | **Auto Insurance** | `/insurance-leads/auto-insurance-leads` | `/blog/auto-and-home-insurance-lead-generation-pay-per-call`, `/blog/speed-to-lead-first-five-minutes`, `/blog/pay-per-call-vs-live-transfers-vs-web-leads` | Independent P&C agencies, captive agents, auto quote call centers |
| 5 | **Home Insurance** | `/insurance-leads/home-insurance-leads` | `/blog/auto-and-home-insurance-lead-generation-pay-per-call`, `/blog/exclusive-vs-shared-leads`, `/blog/speed-to-lead-first-five-minutes` | Multi-line P&C agencies, carrier-exit replacement agencies |
| 6 | **Life Insurance** | `/insurance-leads/life-insurance-leads` | `/blog/life-insurance-and-final-expense-leads-guide`, `/blog/exclusive-vs-shared-leads`, `/blog/how-much-can-you-pay-per-lead` | Term/whole life agencies, telesales producers, IMOs |
| 7 | **Mortgage Protection** | `/insurance-leads/mortgage-protection-leads` | `/blog/mortgage-protection-insurance-leads-guide`, `/blog/life-insurance-and-final-expense-leads-guide`, `/blog/speed-to-lead-first-five-minutes` | Mortgage protection agencies, independent life agents |
| 8 | **Inbound Insurance Calls** | `/pay-per-call-leads` | `/blog/warm-transfers-vs-cold-transfers-insurance-calls`, `/blog/pay-per-call-vs-live-transfers-vs-web-leads`, `/blog/auto-and-home-insurance-lead-generation-pay-per-call` | Staffed insurance quote desks & call centers |
| 9 | **Live & Warm Transfers** | `/live-transfer-leads` | `/blog/warm-transfers-vs-cold-transfers-insurance-calls`, `/blog/final-expense-live-transfer-calls-explained`, `/blog/medicare-leads-guide-t65-advantage-supplement`, `/blog/aca-health-insurance-lead-generation-and-live-transfers` | Closers in Medicare, Final Expense, ACA, Life, Debt & Legal |
| 10 | **Pay-Per-Call Marketing** | `/pay-per-call-leads` | `/blog/pay-per-call-vs-live-transfers-vs-web-leads`, `/blog/hvac-pay-per-call-and-heating-cooling-leads`, `/blog/how-to-vet-a-lead-generation-company`, `/lead-cost-calculator` | B2B call buyers, home services, insurance & legal intake |
| 11 | **Insurance Lead Generation** | `/insurance-leads` | `/blog/how-does-insurance-lead-generation-work`, `/blog/how-to-vet-a-lead-generation-company`, `/blog/how-much-can-you-pay-per-lead`, `/blog/tcpa-consent-for-lead-buyers-2026` | Agency owners, VP of Sales, CMO, insurance lead buyers |
| 12 | **Publishers & Affiliates** | `/publisher-partnerships` | `/blog/how-to-become-an-insurance-lead-generation-publisher`, `/blog/direct-insurance-buyers-vs-lead-networks`, `/blog/tcpa-consent-for-lead-buyers-2026` | Insurance publishers, pay-per-call affiliates, media buyers, traffic partners |

---

## Part 2: Ongoing Weekly Operating Rhythm & 90-Day Content Calendar

### Weekly Operating Schedule
- **Monday (GSC & Keyword Mining):** Export 7d/28d GSC queries; identify new impressions ranking positions 8–35; add emerging terms to `docs/seo/keyword-database.csv`.
- **Tuesday – Thursday (Editorial Publishing, 3–5 articles/week when quality standards permit):** Research primary regulatory sources (CMS.gov, FCC.gov, FTC.gov, HealthCare.gov), write 1,400–2,000 word guides, add contextual internal links to commercial landing pages + CPA calculator, and ping `node scripts/submit-indexnow.mjs` after deploy.
- **Thursday (Backlink & PR Outreach):** Send 8–12 personalized pitches from `docs/seo/backlink-outreach-tracker.csv` (guest posts, podcast pitches, directory listings, broken-link / resource outreach).
- **Friday (CRO, Technical SEO & Competitor Check):** Review form submission volume (`/api/contact` & `/api/onboarding`), inspect Core Web Vitals / mobile usability in GSC, audit one top competitor's new pages, and update striking-distance title tags & FAQs.

### Next 30 Days — Prioritized Content Backlog (Beyond the 20 Guides Live Today)

| Week | Target Cluster | Planned Article Title | Primary Keyword Target | Commercial Page Linked |
| --- | --- | --- | --- | --- |
| Week 1 | Final Expense | Exclusive vs. Shared Final Expense Leads: Contact Rates, Call Cadence & CPA | exclusive vs shared final expense leads | `/insurance-leads/final-expense-leads` |
| Week 1 | Medicare | Medicare Advantage Lead Generation Playbook for AEP, OEP & Year-Round SEP | medicare advantage lead generation | `/insurance-leads/medicare-leads` |
| Week 1 | Insurance Core | What Makes an Insurance Lead High Quality? 9 Operational Signals Buyers Audit | what makes an insurance lead high quality | `/insurance-leads` |
| Week 2 | ACA & Health | How Health Insurance Agencies Find Qualified Under-65 & SEP Prospects Year-Round | how health insurance agencies find prospects | `/insurance-leads/health-insurance-leads` |
| Week 2 | Pay-Per-Call | Call Duration Thresholds, Buffer Times & Concurrency Caps Explained for Call Buyers | pay per call duration buffer concurrency | `/pay-per-call-leads` |
| Week 2 | Publishers | What Publishers Should Know Before Joining an Insurance Pay-Per-Call Campaign | insurance pay per call campaign publishers | `/publisher-partnerships` |
| Week 3 | Medicare | How Medicare Agents Improve Live Transfer Conversion Without Violating CMS Rules | improve medicare lead conversion | `/insurance-leads/medicare-leads` |
| Week 3 | Auto & Home | Bundled Home and Auto Insurance Leads: Screening, Routing & Lifetime Value Math | home and auto insurance leads | `/insurance-leads/home-insurance-leads` |
| Week 3 | Insurance Core | How Insurance Agencies Reduce Cost Per Acquisition (CPA) Without Buying Cheaper Leads | reduce insurance lead acquisition cost | `/lead-cost-calculator` |
| Week 4 | Publishers | Insurance Ping-Post vs. Direct API vs. Live Call Routing: Technical Guide for Traffic Partners | insurance ping post vs live call routing | `/publisher-partnerships` |
| Week 4 | Compliance | FTC Telemarketing Sales Rule (TSR) 5-Year Recordkeeping Checklist for Lead Buyers & Call Centers | FTC TSR 5 year recordkeeping lead generation | `/blog/tcpa-consent-for-lead-buyers-2026` |
| Week 4 | Digital PR Study | 2027 US Insurance Lead Format Benchmark & Break-Even CPA Interactive Report (Linkable Asset) | insurance lead cost benchmark report | `/lead-cost-calculator` |

### Core KPIs Tracked Weekly
1. **US Organic Impressions & Clicks** (segmented by Commercial Service Pages vs. Blog vs. Calculator).
2. **Striking-Distance Promotion Rate** (queries moving from pos 11–30 → Top 10, and pos 5–10 → Top 3).
3. **Commercial Keyword Visibility** (average position across Top 30 insurance commercial terms).
4. **Referring Domains & Editorial Backlinks** (tracked in `docs/seo/backlink-outreach-tracker.csv`).
5. **Organic B2B Conversions** (submitted quotes via `QuickCampaignForm` + partner applications via `OnboardingModal` + Call/WhatsApp clicks, segmented by `sourcePath`).
