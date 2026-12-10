/**
 * Slugs of published blog posts, kept free of JSX so `src/proxy.ts` can import
 * it without bundling page code. `src/content/blog.tsx` checks at build time
 * that this list matches its posts, so a missing entry fails the build.
 */
export const blogSlugs = [
  "how-does-insurance-lead-generation-work",
  "final-expense-live-transfer-calls-explained",
  "how-to-generate-compliant-medicare-leads",
  "aca-health-insurance-lead-generation-and-live-transfers",
  "auto-and-home-insurance-lead-generation-pay-per-call",
  "mortgage-protection-insurance-leads-guide",
  "warm-transfers-vs-cold-transfers-insurance-calls",
  "how-to-become-an-insurance-lead-generation-publisher",
  "direct-insurance-buyers-vs-lead-networks",
  "medicare-leads-guide-t65-advantage-supplement",
  "mva-leads-for-attorneys-intake-guide",
  "hvac-pay-per-call-and-heating-cooling-leads",
  "life-insurance-and-final-expense-leads-guide",
  "debt-settlement-and-student-loan-live-transfers",
  "how-to-vet-a-lead-generation-company",
  "how-much-can-you-pay-per-lead",
  "tcpa-consent-for-lead-buyers-2026",
  "pay-per-call-vs-live-transfers-vs-web-leads",
  "exclusive-vs-shared-leads",
  "speed-to-lead-first-five-minutes",
] as const;
