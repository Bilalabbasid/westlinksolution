import type { ReactNode } from "react";
import Link from "next/link";
import { InlineCta } from "@/components/blog/InlineCta";
import { LeadCostCalculator } from "@/components/tools/LeadCostCalculator";
import { blogSlugs } from "./blog-slugs";
import { insurancePillarPosts } from "./blog-insurance-pillars";
import { publisherAndCallPosts } from "./blog-publishers-and-calls";
import { verticalGuidePosts } from "./blog-vertical-guides";

export interface BlogPost {
  slug: string;
  /** Optional concise 50–62 char <title> rendered verbatim for strong SERP CTR. */
  seoTitle?: string;
  /** Campaign label used by the embedded QuickCampaignForm at the end of the post. */
  campaignLabel?: string;
  /** Preferred default format in the embedded QuickCampaignForm. */
  defaultFormat?: "Live transfers" | "Pay-per-call" | "Web leads" | "Not sure yet";
  /** Optional default verticals pre-selected in the partner application modal. */
  verticals?: string[];
  title: string;
  /** One or two sentences used for the card, meta description, and share text. */
  description: string;
  category: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  /** ISO date (YYYY-MM-DD). Equals publishedAt until the post is revised. */
  updatedAt: string;
  readingMinutes: number;
  keywords: string[];
  /** Three to five one-line takeaways shown above the body. */
  takeaways: string[];
  body: () => ReactNode;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Formats an ISO date without touching the system clock or locale, so prerendering stays deterministic. */
export function formatPostDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

const corePosts: BlogPost[] = [
  {
    slug: "how-to-vet-a-lead-generation-company",
    seoTitle: "How to Vet a Lead Generation Company: 12 Questions",
    campaignLabel: "Custom lead campaign",
    title: "How to vet a lead generation company: 12 questions to ask before you buy leads or calls",
    description:
      "A buyer's checklist for choosing a lead vendor: 12 questions on sourcing, consent, screening, billing, and returns, and the answers that should worry you.",
    category: "Buying guide",
    publishedAt: "2026-11-07",
    updatedAt: "2026-11-07",
    readingMinutes: 10,
    keywords: [
      "how to choose a lead generation company",
      "lead vendor questions",
      "best lead generation company for insurance agents",
      "questions to ask a lead vendor",
      "pay per call vendor",
      "live transfer vendor",
    ],
    takeaways: [
      "The vendor's answers about sourcing and consent matter more than its price per lead.",
      "Ask for the billing rule, the return rule, and the rejection window in writing before you spend anything.",
      "A vendor that will not run a small, scoped test is telling you something.",
      "Good vendors ask you as many questions as you ask them.",
    ],
    body: () => (
      <>
        <p>
          Most lead buyers choose a vendor the way they would choose a printer: compare a price, read a few testimonials,
          and sign. Then the first month arrives, the contact rate is poor, half the calls are short, and nobody can
          explain where the prospects came from. Almost every one of those problems could have been predicted by asking
          the right questions before the first dollar was spent.
        </p>
        <p>
          This checklist is written for owners and sales managers buying leads, inbound calls, or live transfers for
          insurance, home services, debt relief, or legal intake. It is twelve questions, grouped by what they protect you
          from, with notes on what a good answer and a worrying answer sound like.
        </p>

        <h2>Sourcing: where do the prospects come from?</h2>
        <h3>1. How are prospects generated for my vertical?</h3>
        <p>
          You are asking about the channel: search ads, social ads, content sites, comparison forms, inbound phone
          listings, outbound calling, or a mix. A good answer names the channels for your product specifically and
          explains why they fit it. A worrying answer is a vague “proprietary network” with nothing behind it.
        </p>
        <h3>2. Are any of the leads bought from other vendors and resold?</h3>
        <p>
          Many vendors buy from each other. That is not automatically bad, but it lengthens the chain between the
          prospect’s consent and your phone call, and every link is a place where the record can break. You want to know
          whether you are buying first-party leads or someone else’s inventory.
        </p>
        <h3>3. Are the leads fresh, or can they be aged?</h3>
        <p>
          A lead submitted minutes ago and a lead submitted three weeks ago are different products. Aged leads have a
          place at a lower price, but they should never be delivered as if they were real time. Ask how quickly leads are
          delivered after submission and whether the timestamp is passed with each one.
        </p>

        <h2>Consent and compliance: can you prove you were allowed to call?</h2>
        <h3>4. What consent language does the prospect see, and does it name my business?</h3>
        <p>
          Ask for a screenshot of the actual form or the script for calls. The consent should be clear enough that a
          reasonable person understands they will be contacted, by whom, and how. Our{" "}
          <Link href="/blog/tcpa-consent-for-lead-buyers-2026">guide to consent for lead buyers</Link> covers what to look
          for in more detail.
        </p>
        <h3>5. What record of consent do I receive with each lead?</h3>
        <p>
          A good vendor can give you, per lead, the time of submission, the page or script, the consent text, and often a
          third-party certificate that records the session. If the answer is “we keep that on our side,” ask how quickly
          you can get it when a complaint arrives. The answer should be hours, not weeks.
        </p>
        <h3>6. How are do-not-call lists and opt-outs handled?</h3>
        <p>
          The vendor should scrub against the national registry where required and pass opt-outs both ways. You also need
          a plan for your own side: when a prospect asks you to stop, that request has to be honored promptly.
        </p>

        <InlineCta
          title="Want these answers in writing for your campaign?"
          body="Every Westlink campaign starts with a written specification that answers these questions for your vertical, states, and delivery format, before anything launches."
        />

        <h2>Screening: what makes a lead or call qualified?</h2>
        <h3>7. Which screening questions are asked, and can I change them?</h3>
        <p>
          The criteria should be yours. A good vendor proposes questions that usually work for your product, such as age
          and state for <Link href="/insurance-leads/final-expense-leads">final expense</Link> or debt amount and type for{" "}
          <Link href="/debt-settlement-leads/debt-settlement-live-transfers">debt settlement</Link>, and then lets you add,
          remove, or reword them. A vendor that sells one fixed product to everyone in your vertical is optimizing for
          its own volume, not your close rate.
        </p>
        <h3>8. For calls, how is a billable call defined?</h3>
        <p>
          For <Link href="/pay-per-call-leads">pay-per-call</Link>, the usual definition is a call that passes a duration
          threshold and matches the criteria. Ask what the threshold is, whether hold time counts, what happens when your
          line is busy, and whether you can hear the recording when you dispute a call.
        </p>

        <h2>Money: what exactly are you paying for?</h2>
        <h3>9. What can I return or reject, and within what window?</h3>
        <p>
          Every vendor has a return policy. What matters is whether it is written into your agreement, whether the
          reasons are specific, such as wrong number, outside my states, or already represented, and how long you have to
          flag a problem. A return window you cannot realistically meet is not a return policy.
        </p>
        <h3>10. Is delivery exclusive, and if not, how many buyers share each lead?</h3>
        <p>
          This changes how fast you need to call and how much each lead is worth to you. We wrote a separate guide on{" "}
          <Link href="/blog/exclusive-vs-shared-leads">exclusive versus shared leads</Link>. The short version: get the
          rule and the maximum number of buyers in writing.
        </p>

        <h2>Working together: what happens after launch?</h2>
        <h3>11. Will you run a small, scoped test first?</h3>
        <p>
          A test should be large enough to learn from and small enough not to hurt. It should have a start date, an end
          date, and a review meeting on the calendar. A vendor that insists on a large commitment before you have seen a
          single lead is pricing in the risk that you will not stay.
        </p>
        <h3>12. Who reviews results with me, and how often?</h3>
        <p>
          You want a named person, a reporting cadence, and a way to change criteria based on what you learn. Ask what the
          vendor will need from you, too: conversion feedback, disposition codes, or a weekly call. The best campaigns are
          the ones where both sides look at the same numbers.
        </p>

        <h2>Red flags that should end the conversation</h2>
        <ul>
          <li>Guaranteed conversion rates or sales, before the vendor knows anything about your team.</li>
          <li>No sample of the consent language or the screening script.</li>
          <li>Pricing that is fixed before anyone has asked about your states, hours, or criteria.</li>
          <li>Pressure to prepay a large balance with no test period.</li>
          <li>Vague answers about where prospects come from.</li>
        </ul>

        <h2>The question vendors should be asking you</h2>
        <p>
          A good vendor interviews you back. Which states are you licensed in? What hours can you answer? How fast do you
          call back web leads? What does a closed deal look like, and what is it worth? If a vendor never asks, it cannot
          build a campaign for your team, only sell you its inventory.
        </p>
        <p>
          That is the conversation we start every campaign with. If you want to see how your answers translate into a
          campaign specification, <Link href="/#contact">send us a short note</Link> about what you sell and where, or
          apply as a partner and your account manager will come prepared.
        </p>
      </>
    ),
  },
  {
    slug: "how-much-can-you-pay-per-lead",
    seoTitle: "How Much to Pay Per Lead? CPA & Break-Even Calculator",
    campaignLabel: "Custom lead campaign",
    title: "How much can you afford to pay per lead? The cost-per-acquisition math for lead and call buyers",
    description:
      "A simple way to work out the most you can pay per lead, call, or live transfer before a campaign loses money, with an interactive calculator and worked examples.",
    category: "Economics",
    publishedAt: "2026-11-07",
    updatedAt: "2026-12-11",
    readingMinutes: 8,
    keywords: [
      "how much to pay per lead",
      "cost per acquisition insurance leads",
      "lead cost calculator",
      "pay per call pricing",
      "live transfer cost",
      "cost per lead vs cost per acquisition",
    ],
    takeaways: [
      "Price per lead is the wrong number to compare. Cost per sale is the number that decides whether a campaign works.",
      "Your break-even price per lead is your value per sale multiplied by your lead-to-sale rate.",
      "A pricier format can be cheaper per sale when it lifts your contact or close rate.",
      "Measure your own rates for a few weeks before you judge any vendor's price.",
    ],
    body: () => (
      <>
        <p>
          Buyers compare lead vendors on price per lead because it is the only number on the quote. But nobody keeps a
          business running on cheap leads. They keep it running on sales that cost less than they earn. This guide shows
          the arithmetic that connects the two, so you can work out the most you can afford to pay for a web lead, an
          inbound call, or a live transfer before you sign anything.
        </p>
        <p>
          The numbers in the examples below are illustrative, chosen to make the math easy to follow. They are not our
          prices and not industry benchmarks. Plug in your own.
        </p>

        <h2>Three numbers you need first</h2>
        <ul>
          <li>
            <strong>Value per sale.</strong> What a closed deal is worth to you: first-year commission for an agency,
            gross profit on the job for a contractor, the fee you expect for a case or an enrollment. Use profit, not
            revenue, if you have it.
          </li>
          <li>
            <strong>Contact rate.</strong> Out of every hundred leads, how many do you actually speak with? For inbound
            calls and live transfers this is close to all of them by definition. For web leads it depends heavily on how
            fast you call back.
          </li>
          <li>
            <strong>Close rate.</strong> Out of every hundred conversations, how many become a sale?
          </li>
        </ul>
        <p>
          Multiply contact rate by close rate and you have your lead-to-sale rate, the share of everything you buy that
          turns into revenue.
        </p>

        <h2>The break-even formula</h2>
        <p>The most you can pay per lead without losing money is:</p>
        <p>
          <strong>Break-even price per lead = value per sale × contact rate × close rate</strong>
        </p>
        <p>
          Anything below that number makes money on paper. In practice you also need room for your team’s time, your
          tools, and a margin, so a sensible target sits well below break-even.
        </p>

        <h2>A worked example</h2>
        <p>
          Take an agency where a sale is worth 600 in first-year commission. Compare three formats with illustrative
          rates for a team like theirs:
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Illustrative figures</th>
                <th scope="col">Web leads</th>
                <th scope="col">Inbound calls</th>
                <th scope="col">Live transfers</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Contact rate</th>
                <td>40%</td>
                <td>100%</td>
                <td>100%</td>
              </tr>
              <tr>
                <th scope="row">Close rate on contacts</th>
                <td>10%</td>
                <td>12%</td>
                <td>20%</td>
              </tr>
              <tr>
                <th scope="row">Lead-to-sale rate</th>
                <td>4%</td>
                <td>12%</td>
                <td>20%</td>
              </tr>
              <tr>
                <th scope="row">Break-even price per lead</th>
                <td>24</td>
                <td>72</td>
                <td>120</td>
              </tr>
              <tr>
                <th scope="row">Leads needed per sale</th>
                <td>25</td>
                <td>about 8</td>
                <td>5</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The live transfer looks five times more expensive per lead than the web lead and still breaks even at the same
          cost per sale. That is the whole point: price per lead tells you very little until you know what happens after
          the lead arrives.
        </p>

        <LeadCostCalculator compact />
        <p>
          Need a shareable standalone version with vertical presets? Open our{" "}
          <Link href="/lead-cost-calculator">full Lead Cost &amp; Break-Even CPA Calculator</Link>.
        </p>

        <InlineCta
          title="Send us your three numbers"
          body="Tell us your value per sale, your contact rate, and your close rate. We will tell you which format we would test first for your team and why, before any pricing conversation."
        />

        <h2>The levers that move your break-even</h2>
        <h3>Speed of follow-up</h3>
        <p>
          For web leads, contact rate is the biggest lever and it is almost entirely in your hands. Calling back within
          minutes instead of hours can change the economics of a campaign more than any discount from the vendor. Our
          guide on <Link href="/blog/speed-to-lead-first-five-minutes">speed to lead</Link> covers how to set that up.
        </p>
        <h3>Screening before the conversation</h3>
        <p>
          Screening raises close rate by removing conversations that could never close. That is what you pay for in a{" "}
          <Link href="/live-transfer-leads">live transfer</Link>. It is worth more in products with strict eligibility,
          such as <Link href="/insurance-leads/medicare-leads">Medicare</Link> or{" "}
          <Link href="/legal-intake-leads/ssdi-leads">disability claims</Link>, and less in products where almost anyone
          who asks can buy.
        </p>
        <h3>Value per sale over time</h3>
        <p>
          If customers renew, refer, or buy a second product, the first sale is worth more than its first-year number.
          Agencies that bundle home and auto, or contractors with maintenance plans, can afford a higher price per lead
          than the first transaction suggests. Be conservative, though: use what customers actually do, not what you hope
          they will do.
        </p>
        <h3>Returns and rejections</h3>
        <p>
          A clear return policy effectively lowers your price per usable lead. A vague one raises it. Read the return
          rules before comparing prices.
        </p>

        <h2>How to use this before you buy</h2>
        <ol>
          <li>Measure your current contact rate, close rate, and value per sale for a few weeks, from any source you have.</li>
          <li>Work out a break-even price per lead for each format you are considering.</li>
          <li>Set a target well below break-even to cover your team’s time and leave a margin.</li>
          <li>Run a small, scoped test and recompute with the real rates from that campaign.</li>
          <li>Scale the format that wins on cost per sale, not the one that is cheapest per lead.</li>
        </ol>
        <p>
          We quote campaigns after this conversation, not before it, because the right price depends on your rates as
          much as ours. If you want help running the numbers for your vertical,{" "}
          <Link href="/#contact">get in touch</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "tcpa-consent-for-lead-buyers-2026",
    seoTitle: "TCPA Consent Rules 2026 for Lead Buyers & Call Centers",
    campaignLabel: "Compliant lead campaign",
    title: "TCPA consent for lead buyers in 2026: required records, call center rules & what changed",
    description:
      "What TCPA consent records lead buyers should require from lead sellers in 2026, call center revocation rules, and what changed after the one-to-one rule vacatur.",
    category: "Compliance",
    publishedAt: "2026-11-07",
    updatedAt: "2026-12-11",
    readingMinutes: 9,
    keywords: [
      "TCPA consent lead buyers",
      "call center tcpa rules 2026 lead generation",
      "what tcpa consent records should a lead buyer require",
      "one to one consent rule vacated",
      "TCPA compliance for insurance agents",
      "prior express written consent leads",
      "lead consent records",
      "TCPA revocation of consent",
    ],
    takeaways: [
      "The FCC's one-to-one consent rule never took effect (vacated in January 2025), but CMS's separate TPMO 1:1 data-sharing consent rule STILL applies to Medicare Advantage & Part D.",
      "FCC 26-67 took effect November 25, 2026, replacing the old broad 'revoke all' mandate: informational opt-outs may be category-specific, marketing opt-outs still stop all marketing, and callers may designate an exclusive opt-out method.",
      "Under the amended FTC Telemarketing Sales Rule (TSR), telemarketing and consent records must be retained for 5 years, and B2B telemarketing is no longer exempt from misrepresentation rules.",
      "Require all six consent record fields with every lead and confirm your exact retention rules with counsel (5 years FTC TSR; up to 10 years for CMS Medicare enrollment & ACA 45 CFR § 155.220).",
    ],
    body: () => (
      <>
        <p>
          <em>
            This article is general information for business owners, not legal advice. Telemarketing rules change and
            vary by state. Confirm your own obligations with counsel before you launch or change a campaign.
          </em>
        </p>
        <p>
          Few topics cause more anxiety for lead buyers than consent under the Telephone Consumer Protection Act. The rules
          changed several times in the last two years, and a lot of what circulated in 2024 no longer applies. This guide
          summarizes what changed, what did not, and the practical checks that protect you whichever way the rules move
          next.
        </p>

        <h2>What TCPA consent records should a lead buyer require from lead sellers in 2026?</h2>
        <p>
          Whether you run an insurance agency, debt relief floor, home-services office, or outbound call center, you
          should be able to produce proof of consent for every lead you dial or text. Require these six fields from
          every lead seller before buying volume:
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Required consent record</th>
                <th scope="col">Why buyers &amp; call centers need it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Timestamp (UTC) &amp; IP address</th>
                <td>Proves exactly when the consumer submitted the request prior to your first dial or SMS</td>
              </tr>
              <tr>
                <th scope="row">Source URL or call script ID</th>
                <td>Identifies the exact landing page, form, or inbound IVR where consent was captured</td>
              </tr>
              <tr>
                <th scope="row">Exact consent disclosure text</th>
                <td>Captures the verbatim TCPA disclosure shown to the consumer at submission (versioned)</td>
              </tr>
              <tr>
                <th scope="row">Third-party session certificate</th>
                <td>Independent replay/audit token (such as TrustedForm or Jornaya) tied to that specific form session</td>
              </tr>
              <tr>
                <th scope="row">Channel &amp; seller scope</th>
                <td>Confirms whether calls, prerecorded messages, and texts were authorized and how sellers were disclosed</td>
              </tr>
              <tr>
                <th scope="row">Opt-out &amp; DNC scrub log</th>
                <td>Documents National DNC / internal DNC checks and how revocation requests sync between vendor and buyer</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>What happened to the one-to-one consent rule</h2>
        <p>
          In late 2023 the FCC adopted a rule that would have required consent to be given to one seller at a time,
          effectively ending the practice of a single comparison form authorizing calls from a list of companies. It was
          due to take effect in January 2025.
        </p>
        <p>
          It never did. On January 24, 2025, the U.S. Court of Appeals for the Eleventh Circuit vacated the rule in{" "}
          <em>Insurance Marketing Coalition v. FCC</em>, holding that the FCC had gone beyond what the statute allows. The
          FCC later removed the rule from its regulations in 2025. Consent requirements returned to where they were before
          the rule was adopted.
        </p>

        <h2>What did not change</h2>
        <p>
          The vacatur removed an additional requirement. It did not remove consent. For many marketing calls and texts,
          particularly those made with automated technology or prerecorded messages to mobile numbers, prior express
          written consent is still required. Do-not-call obligations still apply. Calling-time restrictions still apply.
          And many states have their own telemarketing statutes, some stricter than the federal rules, with Florida and
          Oklahoma among the best known.
        </p>
        <p>
          In practice, the clearest consent is still the safest. A prospect who understood that your business, or a
          business like yours for the product they asked about, would contact them is a prospect who is less likely to
          complain and far easier to defend if they do.
        </p>

        <h2>Call center TCPA rules in 2026: FCC 26-67 revocation overhaul (effective Nov 25, 2026)</h2>
        <p>
          For nearly two years, call centers worried about the FCC’s broad “revoke all” rule (originally scheduled for
          April 2026 and delayed to January 31, 2027). On September 30, 2026, the FCC replaced that delayed framework
          with Report and Order <strong>FCC 26-67</strong>, which took effect on <strong>November 25, 2026</strong>:
        </p>
        <ul>
          <li>
            <strong>Informational vs. marketing opt-outs separated:</strong> Opting out of one informational message
            category no longer automatically kills consent for unrelated informational categories. However, opting out
            of a promotional or telemarketing message still revokes consent for all marketing and advertising messages
            from that caller.
          </li>
          <li>
            <strong>Exclusive opt-out methods permitted:</strong> Callers may clearly and conspicuously designate an
            exclusive revocation channel (such as standardized SMS keywords like “STOP,” an automated menu option, or a
            designated web/phone opt-out), reducing ambiguity from unmonitored channels.
          </li>
          <li>
            <strong>Processing timeframe under review:</strong> Honor revocations promptly within the current 10
            business-day maximum (and immediately for automated SMS keywords). An attached FCC Further Notice is
            evaluating shortening that ceiling to 7 business days — confirm current status with counsel.
          </li>
        </ul>

        <h2>FTC Telemarketing Sales Rule (TSR): 5-year recordkeeping &amp; B2B rules</h2>
        <p>
          Alongside FCC TCPA rules, the FTC’s amended Telemarketing Sales Rule extended mandatory recordkeeping from 2
          years to <strong>5 years</strong> (covering call logs, scripts, ad creatives, DNC access logs, and verifiable
          consumer consent proof) and removed the blanket exemption shielding <strong>B2B telemarketing</strong> from
          deceptive misrepresentation rules. Every lead buyer and publisher should archive consent proof and scripts
          for at least five years — and up to ten years where CMS rules apply.
        </p>

        <InlineCta
          title="See the consent record before you buy"
          body="Westlink campaigns document the consent language and source for every lead, and the specification you approve says how opt-outs are passed between us. Ask for a sample during the campaign discussion."
        />

        <h2>What to ask your vendor</h2>
        <ol>
          <li>
            <strong>Show me the exact consent language.</strong> A screenshot of the form or the call script, not a
            description of it.
          </li>
          <li>
            <strong>What record comes with each lead?</strong> Timestamp, page or script, consent text, and where
            available a third-party session certificate. Know how fast you can retrieve it.
          </li>
          <li>
            <strong>How are do-not-call and litigator lists handled?</strong> Which lists are scrubbed and when.
          </li>
          <li>
            <strong>How do opt-outs travel?</strong> If a prospect opts out with the vendor, how do you find out, and
            vice versa?
          </li>
          <li>
            <strong>Is any lead resold from another source?</strong> Every extra hop is another place the consent record
            can break.
          </li>
          <li>
            <strong>Which states are included, and are any excluded for compliance reasons?</strong>
          </li>
        </ol>
        <p>
          Our <Link href="/blog/how-to-vet-a-lead-generation-company">vendor vetting checklist</Link> covers these
          alongside sourcing, billing, and reporting questions.
        </p>

        <h2>What to keep on your own side</h2>
        <ul>
          <li>Store the consent record with the lead in your CRM, not only in the vendor’s system.</li>
          <li>Call and text within the hours allowed in the prospect’s time zone.</li>
          <li>Keep an internal do-not-call list and honor opt-outs across every channel you use.</li>
          <li>Use texts only where the consent covers texting.</li>
          <li>Train anyone who dials to recognize and record an opt-out, however it is phrased.</li>
        </ul>

        <h2>Vertical-specific rules on top (Medicare TPMO, ACA 45 CFR § 155.220, Debt &amp; Legal)</h2>
        <p>
          Regulated verticals carry stricter federal rules beyond TCPA. Medicare Advantage and Part D remain governed by
          separate CMS TPMO 1:1 data-sharing consent and 6-year/10-year call recording retention (see our{" "}
          <Link href="/blog/how-to-generate-compliant-medicare-leads">CMS Medicare lead compliance guide</Link>), ACA
          Marketplace enrollments require 10-year active consumer consent documentation under 45 CFR § 155.220 (see our{" "}
          <Link href="/blog/aca-health-insurance-lead-generation-and-live-transfers">ACA lead compliance guide</Link>),
          and debt relief and legal intake carry TSR and state bar advertising rules. Our product pages for{" "}
          <Link href="/insurance-leads/medicare-leads">Medicare</Link>,{" "}
          <Link href="/insurance-leads/health-insurance-leads">ACA &amp; Under-65 health</Link>,{" "}
          <Link href="/debt-settlement-leads/debt-settlement-live-transfers">debt settlement</Link>, and{" "}
          <Link href="/legal-intake-leads/mva-leads">MVA intake</Link> list the items we ask partners to confirm with
          counsel before launch.
        </p>

        <h2>The practical bottom line</h2>
        <p>
          The rule that worried the industry is gone, but consent risk is not. Buy from vendors who can show you the
          consent behind every lead, keep your own records, and make opt-outs easy and fast. That protects you under
          today’s rules and under whatever the FCC or the states do next.
        </p>
      </>
    ),
  },
  {
    slug: "pay-per-call-vs-live-transfers-vs-web-leads",
    seoTitle: "Pay-Per-Call vs. Live Transfers vs. Web Leads | Westlink",
    campaignLabel: "Lead & call campaign",
    title: "Pay-per-call, live transfers, or web leads: which lead format fits your sales team?",
    description:
      "The three ways buyers reach a sales team through a lead campaign, what each one asks of your staff, and a five-question checklist for choosing the right format for insurance, home services, debt relief, and legal intake.",
    category: "Buying guide",
    publishedAt: "2026-11-04",
    updatedAt: "2026-11-04",
    readingMinutes: 9,
    keywords: ["pay per call leads", "live transfer leads", "web leads", "insurance lead generation", "home services leads", "lead format"],
    takeaways: [
      "The format decides who screens the prospect first and when your phone rings, so it should match how your team actually sells.",
      "Web leads reward fast, persistent follow-up. Pay-per-call rewards a staffed phone line. Live transfers reward reps who can close once qualification is done.",
      "Urgent, simple purchases lean toward calls. Eligibility-heavy products lean toward live transfers. Planned projects tolerate web leads.",
      "Whatever you choose, write the criteria, hours, and billing rules down before launch and review them on a schedule.",
    ],
    body: () => (
      <>
        <p>
          Most teams that buy leads for the first time pick a format because a vendor happened to offer it, not because it
          fits the way they sell. That is an expensive way to learn. The format decides who does the first screening, when
          your phone rings, how quickly you must act, and what the phrase “bad lead” even means when you argue about one.
        </p>
        <p>
          This guide walks through the three formats we run for insurance, home services, debt relief, and legal intake
          partners, where each one works, where each one quietly fails, and a short checklist for choosing. It is written
          for the person who owns the sales number, not for a marketing audience.
        </p>

        <h2>The three formats in plain terms</h2>
        <p>Strip away the vendor vocabulary and there are only three ways a prospect reaches your team through a campaign.</p>
        <h3>Web leads</h3>
        <p>
          A prospect fills in a form: a quote request, an estimate, a consultation, a benefits check. You receive their
          contact details and the answers to a few qualifying questions, delivered to your CRM or inbox. Nobody has spoken
          to them yet. Your team makes the first call.
        </p>
        <h3>Inbound pay-per-call</h3>
        <p>
          A prospect sees an ad, a listing, or a page with a tracked phone number and dials it. The call is routed to your
          line during the hours you set. You pay for calls that meet agreed conditions, usually a minimum duration and a
          match to your criteria. The prospect chose to call, so intent is high, but nobody has screened them either.
        </p>
        <h3>Live transfers</h3>
        <p>
          An agent on the campaign side reaches the prospect first, asks the screening questions you approved, and then
          warm-transfers the call to one of your reps with a short introduction. This is the most effort per contact, and
          the conversation your rep inherits has already cleared the basic hurdles.
        </p>

        <h2>What actually changes between them</h2>
        <p>
          The differences that matter are operational. They are about who works first and what your team has to have in
          place on day one.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Question</th>
                <th scope="col">Web leads</th>
                <th scope="col">Pay-per-call</th>
                <th scope="col">Live transfers</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Who screens first?</th>
                <td>A form, then your rep on the callback</td>
                <td>Your rep, on the call</td>
                <td>The campaign agent, before you hear the call</td>
              </tr>
              <tr>
                <th scope="row">When does it reach you?</th>
                <td>Moments after submission, in writing</td>
                <td>Live, when the prospect dials</td>
                <td>Live, after screening</td>
              </tr>
              <tr>
                <th scope="row">What must you have ready?</th>
                <td>Fast callback process and a follow-up sequence</td>
                <td>Staffed line during campaign hours</td>
                <td>A rep who can take a transfer on the first ring</td>
              </tr>
              <tr>
                <th scope="row">What do you pay for?</th>
                <td>Each delivered lead that meets the spec</td>
                <td>Each call that meets duration and criteria rules</td>
                <td>Each completed, qualified transfer</td>
              </tr>
              <tr>
                <th scope="row">Where it shines</th>
                <td>Planned purchases, strong follow-up teams</td>
                <td>Urgent needs, simple first conversations</td>
                <td>Eligibility-heavy products, high value per deal</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Web leads: best when you already have a follow-up machine</h2>
        <p>
          Web leads are cheapest per contact and most forgiving of staffing, because they wait in a queue. That is also
          their trap. A form submission is a moment of interest, and interest fades quickly. Teams that win with web leads
          treat the first callback as the campaign: a rep dials within minutes, not hours, and a written sequence of
          texts and emails runs behind the calls for anyone who does not pick up.
        </p>
        <p>
          If your team currently returns inquiries the next morning, web leads will look like a vendor problem when they
          are a process problem. Fix the callback before you fund the campaign.
        </p>
        <p>Before you sign for web leads, settle these points in writing:</p>
        <ul>
          <li>Which fields are required, and which qualifying answers must be present for a lead to count.</li>
          <li>How duplicates are handled, and over what window a repeat submission is not billed.</li>
          <li>How leads are delivered: CRM integration, email, or both, and in what format.</li>
          <li>What happens with unreachable numbers or invalid contact details, and how long you have to flag them.</li>
        </ul>

        <h2>Pay-per-call: best when your phone team is ready to answer</h2>
        <p>
          Inbound calls suit products where the first conversation can finish the job: an auto insurance quote, a furnace
          that stopped working in January, a burst pipe, a roof leaking during a storm. The prospect has a problem now and
          chose to call rather than type. If a trained person answers, these are some of the best conversations your team
          will have all week.
        </p>
        <p>
          The failure mode is simple. Calls arrive when prospects want to call, not when your schedule is convenient. A
          campaign tuned for volume your team cannot answer wastes money and burns the prospect, who moves on to the next
          number. Set hours and concurrency caps that reflect your real staffing, then scale as you add people.
        </p>
        <p>Points to settle before a pay-per-call campaign launches:</p>
        <ul>
          <li>The duration threshold and criteria that make a call billable, and how disputes are reviewed.</li>
          <li>Campaign hours, time zone, and the maximum number of simultaneous calls you can take.</li>
          <li>How calls are routed when your line is busy or unanswered, and whether those are billed.</li>
          <li>Whether calls are recorded, who holds the recordings, and the disclosure played to the caller.</li>
        </ul>

        <h2>Live transfers: best when qualification matters more than volume</h2>
        <p>
          Some products cannot be sold to just anyone who shows interest. Debt settlement programs have a minimum balance
          and a list of eligible debt types. Medicare plans have enrollment windows. A disability claim or an injury case
          depends on facts that have to be asked about in a consistent way. When several things must be true before a
          conversation is worth your rep’s time, paying an agent to establish them first is often cheaper than paying your
          closer to find out.
        </p>
        <p>
          Live transfers cost more per contact, and they demand an immediate pickup. A transferred prospect who lands in
          voicemail is a transfer you paid for and lost. The script also needs careful sign-off, because the agent is
          speaking on your campaign’s behalf and some verticals carry specific disclosure rules.
        </p>
        <p>Points to settle before live transfers begin:</p>
        <ul>
          <li>The exact screening questions and the answers that qualify or disqualify a prospect.</li>
          <li>What happens when no rep is available: hold, callback, or the transfer is not attempted.</li>
          <li>The reasons you may reject a transfer after the fact, and the window for doing so.</li>
          <li>Any disclosure language that must be read before the transfer in your vertical.</li>
        </ul>

        <h2>Matching the format to your industry</h2>
        <p>
          These are patterns we see across partners, not rules. Your own close rates and staffing should override them.
        </p>
        <ul>
          <li>
            <strong>Insurance.</strong> Auto and health campaigns run well as inbound calls and web leads because the first
            conversation is short and the quote is the hook. Medicare and final expense lean toward live transfers because
            eligibility and timing need to be established before an agent spends time.
          </li>
          <li>
            <strong>Home services.</strong> Urgent repairs in HVAC, plumbing, and roofing are a natural fit for
            pay-per-call. Planned projects such as a full roof replacement or a system install tolerate web leads, since the
            homeowner is comparing options over days rather than minutes.
          </li>
          <li>
            <strong>Debt settlement and student loans.</strong> Enrollment criteria such as total unsecured debt, loan
            type, and hardship make live transfers the common choice. Web leads can work as a lower-cost feeder when your
            team has the capacity to screen them itself.
          </li>
          <li>
            <strong>Legal intake.</strong> Tort, SSDI, and motor vehicle accident intake usually runs as live transfers or
            screened inbound calls. The same questions have to be asked every time, and the record of what was asked
            matters later.
          </li>
        </ul>

        <h2>A five-question checklist for choosing</h2>
        <p>Answer these honestly and the format usually picks itself.</p>
        <ol>
          <li>
            <strong>How fast can you reach a new contact?</strong> If a rep can call back within a few minutes during
            business hours, web leads are workable. If not, you need a format where the prospect is already on the line.
          </li>
          <li>
            <strong>Can you staff the phone when prospects call?</strong> Pay-per-call only works if someone trained picks
            up during campaign hours. Be honest about lunch breaks, evenings, and weekends.
          </li>
          <li>
            <strong>How many facts must be true before a conversation is worth a rep’s time?</strong> One or two, and your
            rep can ask them. Five or six with disqualifiers, and live transfers earn their cost.
          </li>
          <li>
            <strong>What is a closed deal worth?</strong> Higher value per customer justifies more screening per contact.
            Lower value pushes you toward volume and a tight follow-up process.
          </li>
          <li>
            <strong>What does your team do best: dial or close?</strong> Teams built on outbound discipline thrive on web
            leads. Teams built on consultative closing waste that skill chasing voicemails.
          </li>
        </ol>

        <h2>Before you launch: write the spec</h2>
        <p>
          Every format works better with a written campaign specification, and every dispute we have ever seen traces back
          to something that was not written down. A useful spec covers the vertical and products, the states or ZIP codes,
          the hours and capacity, the screening criteria, the delivery method, what counts as billable and what can be
          returned, the reporting cadence, and whether delivery is exclusive. Consent language, call recording disclosures,
          and any vertical-specific rules belong in the same document, confirmed with your own counsel.
        </p>
        <p>
          Start smaller than you think you need to. A first campaign is an experiment in how your team handles the format,
          not a bet on volume. Review the results on a set cadence, change one thing at a time, and let the numbers decide
          whether to scale.
        </p>

        <h2>How Westlink runs this</h2>
        <p>
          We run all three formats and scope them per vertical rather than pushing a single product. A named account
          manager writes the specification with you, the criteria are yours to approve, and results are reviewed on a
          schedule you agree to before launch. If you are weighing formats for your own team, the quickest way to get a
          straight answer is to <Link href="/#contact">describe what you sell and how you staff</Link>, and we will tell
          you which format we would start with and why.
        </p>
      </>
    ),
  },
  {
    slug: "exclusive-vs-shared-leads",
    seoTitle: "Exclusive vs. Shared Leads: What Changes for Sales Teams",
    campaignLabel: "Exclusive or scoped leads",
    title: "Exclusive vs shared leads: what actually changes for your sales team",
    description:
      "Exclusive leads cost more and shared leads convert less, but the real difference is operational. Here is what changes in follow-up, pricing, and campaign rules, and how to decide which one your team should buy.",
    category: "Buying guide",
    publishedAt: "2026-11-04",
    updatedAt: "2026-11-04",
    readingMinutes: 6,
    keywords: ["exclusive leads", "shared leads", "exclusive insurance leads", "exclusive HVAC leads", "lead exclusivity"],
    takeaways: [
      "Exclusivity is a campaign rule, not a quality grade. It changes how many competitors are calling the same person, nothing else.",
      "Shared leads reward speed and persistence. Exclusive leads reward a consultative close and tolerate a slower first call.",
      "Calls and live transfers are exclusive by nature. Exclusivity questions mostly apply to web leads.",
      "Whatever you buy, get the distribution rule in writing, including the window and the number of buyers.",
    ],
    body: () => (
      <>
        <p>
          “Are your leads exclusive?” is the first question most buyers ask, and it is usually the wrong first question.
          Exclusivity is a distribution rule: it says how many businesses receive the same prospect. It does not say whether
          the prospect was interested, whether the contact details are right, or whether your team will reach them. Those
          depend on the campaign criteria and on your own follow-up.
        </p>
        <p>
          This guide explains what changes between exclusive and shared delivery, where each one fits, and what to put in
          writing before you buy either.
        </p>

        <h2>What “exclusive” and “shared” mean in practice</h2>
        <p>
          An <strong>exclusive lead</strong> is delivered to one buyer. A <strong>shared lead</strong> is delivered to more
          than one, typically a small number of buyers in the same vertical and territory, either at the same moment or
          over a short window. The prospect filled in one form and may receive several calls.
        </p>
        <p>
          Two things follow. Shared leads are cheaper per contact because the cost of generating them is split. And shared
          leads turn the first minutes after submission into a race, because the business that reaches the prospect first
          has the conversation while the others reach voicemail.
        </p>

        <h2>Calls and transfers are exclusive by nature</h2>
        <p>
          A phone call can only ring one line at a time, and a live transfer is handed to one rep. For pay-per-call and
          live transfer campaigns, the exclusivity question is really a routing question: is the call routed only to you,
          or to a rotation of buyers? Ask that instead, and ask what happens when your line is busy, because a call that
          rolls to another buyer is not yours. The exclusive-versus-shared decision mostly applies to{" "}
          <Link href="/blog/pay-per-call-vs-live-transfers-vs-web-leads">web leads</Link>.
        </p>

        <h2>What changes for your team</h2>
        <h3>Follow-up speed</h3>
        <p>
          With shared leads, a callback that happens an hour later is a callback to someone who has already talked to two
          competitors. Teams that win on shared leads dial within minutes and run a written sequence of texts and emails
          behind the calls. With exclusive leads the pressure is lower. The prospect is still cooling, so speed matters,
          but a slightly slower, more consultative first call is not fatal.
        </p>
        <h3>Price per contact and price per sale</h3>
        <p>
          Exclusive leads cost more per contact and, for most teams, less per sale, because fewer contacts are lost to
          competitors. Shared leads reverse that: cheaper per contact, more contacts needed per sale. Which one is cheaper
          overall depends on your contact rate and close rate, which is why the decision is yours and not a vendor’s.
        </p>
        <h3>What “bad lead” means</h3>
        <p>
          On a shared campaign, “I could not reach them” is often a speed problem, not a lead problem, and return policies
          reflect that. On an exclusive campaign the same complaint is taken more seriously. Make sure the return rules in
          your agreement match the delivery model you chose.
        </p>

        <h2>Where each one fits</h2>
        <ul>
          <li>
            <strong>Exclusive fits</strong> products with a high value per customer, teams built around consultative
            closing, and verticals where the prospect is already overwhelmed with calls, such as Medicare or debt relief.
          </li>
          <li>
            <strong>Shared fits</strong> teams with outbound discipline and a fast dialer, lower value per customer, and
            buyers who would rather pay less per contact and work harder for each one.
          </li>
          <li>
            <strong>Neither fits</strong> a team that returns inquiries the next morning. Fix the callback first; no
            distribution rule saves a slow follow-up.
          </li>
        </ul>

        <h2>Put the rule in writing</h2>
        <p>Before launch, the campaign specification should state:</p>
        <ul>
          <li>Whether delivery is exclusive, and if shared, the maximum number of buyers per lead.</li>
          <li>The window: can the same prospect be resold after a period, and how long is it?</li>
          <li>For calls, the routing rule and what happens on busy or no-answer.</li>
          <li>The return rules, and whether unreachable contacts count against your spend.</li>
        </ul>
        <p>
          We scope exclusivity per campaign and record it in the specification you approve. If you are unsure which model
          suits your team, <Link href="/#contact">tell us how you follow up</Link> and we will recommend one with the
          reasoning spelled out.
        </p>
      </>
    ),
  },
  {
    slug: "speed-to-lead-first-five-minutes",
    seoTitle: "Speed to Lead: First Five Minutes Follow-Up Playbook",
    campaignLabel: "Real-time leads",
    title: "Speed to lead: why the first five minutes decide most campaigns",
    description:
      "Most lead campaigns are judged on the vendor and won or lost on the callback. A practical plan for the first five minutes after a lead arrives, for insurance agencies, contractors, and intake desks.",
    category: "Operations",
    publishedAt: "2026-11-04",
    updatedAt: "2026-11-04",
    readingMinutes: 6,
    keywords: ["speed to lead", "lead response time", "lead follow-up process", "insurance lead follow up", "contractor lead follow up"],
    takeaways: [
      "A web lead is a moment of interest. The longer the callback waits, the more that moment belongs to someone else.",
      "Route leads to a person, not an inbox. Inboxes have no sense of urgency.",
      "Write the sequence down: first call, text, second call, email, and when to stop.",
      "If you cannot staff fast callbacks, choose a format where the prospect is already on the line.",
    ],
    body: () => (
      <>
        <p>
          When a lead campaign disappoints, the vendor gets the blame and the callback gets ignored. Yet the callback is
          the part the buyer controls. A prospect who filled in a quote form at lunch is thinking about the purchase at
          lunch, not at nine the next morning. This guide is a plain plan for the first five minutes after a lead lands,
          and for what to do when five minutes is not realistic.
        </p>

        <h2>Why the first minutes matter so much</h2>
        <p>
          A form submission captures a moment of intent. The prospect has the problem in front of them, the phone in
          their hand, and a reason to talk. Every minute after that, something else gets their attention, and if the lead
          is shared, a competitor may already be calling. Speed does not make a weak lead strong. It stops a good lead
          from going cold while it waits in a queue.
        </p>

        <h2>Route to a person, not an inbox</h2>
        <p>
          The most common failure is delivery to a shared mailbox that someone checks “regularly.” Leads should land where
          a person is notified immediately: a CRM with an assignment rule and a push notification, a dialer queue, or at
          minimum a text alert to whoever is on duty. If your campaign delivers by email, forward that address into a
          system that assigns and alerts.
        </p>

        <h2>The first five minutes, written down</h2>
        <ol>
          <li>
            <strong>Minute 0 to 2: first call.</strong> Dial from a number the prospect can call back, and leave a short
            voicemail that names what they asked about. Do not leave a generic “returning your inquiry.”
          </li>
          <li>
            <strong>Minute 2 to 3: text.</strong> One line, with your name, the company, what they asked about, and a
            question that is easy to answer. Only where you have consent to text.
          </li>
          <li>
            <strong>Minute 3 to 5: second call attempt.</strong> Many people ignore the first unknown call and answer the
            second once the text explains who is calling.
          </li>
          <li>
            <strong>Same day: email.</strong> A short summary of what you can offer and how to reach you, so the prospect
            has something to find later.
          </li>
          <li>
            <strong>Days 2 to 7: scheduled attempts, then stop.</strong> Decide in advance how many attempts you make and
            on what schedule, and close the lead when the sequence ends so the team moves on.
          </li>
        </ol>

        <h2>Staffing for it</h2>
        <p>
          A fast callback is a staffing decision. Someone must own the queue during campaign hours, including lunch and the
          end of the day, and leads should pause when nobody can answer rather than pile up. If your campaign runs in the
          evening and your office closes at five, either staff the evening or ask for delivery hours that match your team.
        </p>

        <h2>When five minutes is not realistic</h2>
        <p>
          Some teams cannot staff fast callbacks: a two-person contracting office on job sites all day, or an agency whose
          producers are in appointments. That is not a failing, it is a reason to choose a different format. Inbound
          pay-per-call puts the prospect on your line when they want to talk. Live transfers hand you a screened prospect
          who is already waiting. Our guide to{" "}
          <Link href="/blog/pay-per-call-vs-live-transfers-vs-web-leads">choosing a lead format</Link> walks through
          that decision.
        </p>

        <h2>Measure the thing you control</h2>
        <p>
          Before judging a campaign, measure your own median time to first call and your contact rate within the first
          hour. If the median is thirty minutes, the campaign is being judged on leads that were cold before anyone
          dialed. Fix the number, then review the campaign with your account manager. In our experience that conversation
          changes once the callback is measured.
        </p>
      </>
    ),
  },
];

export const posts: BlogPost[] = [
  ...insurancePillarPosts,
  ...publisherAndCallPosts,
  ...verticalGuidePosts,
  ...corePosts,
];

// Fail the build if the proxy's slug list drifts from the posts above.
{
  const expected = [...blogSlugs].sort().join(",");
  const actual = posts.map((p) => p.slug).sort().join(",");
  if (expected !== actual) {
    throw new Error(`src/content/blog-slugs.ts is out of date. Posts: ${actual}`);
  }
}

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Newest first. */
export function getPosts(): BlogPost[] {
  return [...posts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}
