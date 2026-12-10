"use client";

import { useState } from "react";
import { LeadCostCalculator } from "@/components/tools/LeadCostCalculator";
import { QuickCampaignForm } from "@/components/forms/QuickCampaignForm";

export function CalculatorWithQuote() {
  const [prefill, setPrefill] = useState<string>("");
  const [campaignLabel, setCampaignLabel] = useState<string>("Custom lead campaign");

  const handleSendToQuote = (summary: string, label: string) => {
    setPrefill(summary);
    setCampaignLabel(label);
    const el = document.getElementById("request-quote");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="container-x py-10 sm:py-14" aria-label="Lead cost calculator">
        <LeadCostCalculator onSendToQuote={handleSendToQuote} />
      </section>

      <QuickCampaignForm
        campaignLabel={campaignLabel}
        heading="Ask which format fits your target CPA."
        subheading="We quote campaigns after checking your states, screening criteria, and target acquisition cost — not before."
        notesValue={prefill}
        onNotesChange={setPrefill}
      />
    </>
  );
}
