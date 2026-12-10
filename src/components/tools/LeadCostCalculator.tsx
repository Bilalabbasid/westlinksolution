"use client";

import { useMemo, useState } from "react";
import { ArrowIcon, Button } from "@/components/ui/Button";

interface Preset {
  id: string;
  label: string;
  campaignLabel: string;
  saleValue: number;
  webContactRate: number;
  webCloseRate: number;
  callCloseRate: number;
  transferCloseRate: number;
  marginPct: number;
}

/**
 * Editable starting inputs for illustration only — NOT Westlink pricing or guaranteed rates.
 */
const PRESETS: Preset[] = [
  {
    id: "medicare",
    label: "Medicare agency",
    campaignLabel: "Medicare leads",
    saleValue: 650,
    webContactRate: 35,
    webCloseRate: 10,
    callCloseRate: 14,
    transferCloseRate: 22,
    marginPct: 40,
  },
  {
    id: "final-expense",
    label: "Final expense",
    campaignLabel: "Final expense leads",
    saleValue: 750,
    webContactRate: 35,
    webCloseRate: 8,
    callCloseRate: 12,
    transferCloseRate: 18,
    marginPct: 40,
  },
  {
    id: "mva",
    label: "MVA / PI law firm",
    campaignLabel: "MVA leads",
    saleValue: 6500,
    webContactRate: 40,
    webCloseRate: 8,
    callCloseRate: 14,
    transferCloseRate: 22,
    marginPct: 50,
  },
  {
    id: "hvac",
    label: "HVAC contractor",
    campaignLabel: "HVAC leads",
    saleValue: 1800,
    webContactRate: 45,
    webCloseRate: 15,
    callCloseRate: 28,
    transferCloseRate: 30,
    marginPct: 50,
  },
  {
    id: "life",
    label: "Term / whole life",
    campaignLabel: "Life insurance leads",
    saleValue: 1100,
    webContactRate: 35,
    webCloseRate: 9,
    callCloseRate: 13,
    transferCloseRate: 20,
    marginPct: 40,
  },
  {
    id: "debt",
    label: "Debt settlement",
    campaignLabel: "Debt settlement live transfers",
    saleValue: 2400,
    webContactRate: 30,
    webCloseRate: 8,
    callCloseRate: 12,
    transferCloseRate: 18,
    marginPct: 45,
  },
];

interface LeadCostCalculatorProps {
  /** Optional callback to pass the calculated summary into a quote form on the same page. */
  onSendToQuote?: (summary: string, campaignLabel: string) => void;
  /** Compact mode when embedded inside a blog article. */
  compact?: boolean;
}

function fmtCurrency(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "$0";
  return n >= 100 ? `$${Math.round(n).toLocaleString("en-US")}` : `$${n.toFixed(0)}`;
}

function fmtLeadsPerSale(rate: number): string {
  if (!Number.isFinite(rate) || rate <= 0) return "—";
  const count = 1 / rate;
  return count < 10 ? count.toFixed(1) : Math.round(count).toString();
}

export function LeadCostCalculator({ onSendToQuote, compact = false }: LeadCostCalculatorProps) {
  const [activePreset, setActivePreset] = useState<string>(PRESETS[0].id);
  const [saleValue, setSaleValue] = useState<number>(PRESETS[0].saleValue);
  const [webContactRate, setWebContactRate] = useState<number>(PRESETS[0].webContactRate);
  const [webCloseRate, setWebCloseRate] = useState<number>(PRESETS[0].webCloseRate);
  const [callCloseRate, setCallCloseRate] = useState<number>(PRESETS[0].callCloseRate);
  const [transferCloseRate, setTransferCloseRate] = useState<number>(PRESETS[0].transferCloseRate);
  const [marginPct, setMarginPct] = useState<number>(PRESETS[0].marginPct);

  const presetObj = PRESETS.find((p) => p.id === activePreset) ?? PRESETS[0];

  const applyPreset = (p: Preset) => {
    setActivePreset(p.id);
    setSaleValue(p.saleValue);
    setWebContactRate(p.webContactRate);
    setWebCloseRate(p.webCloseRate);
    setCallCloseRate(p.callCloseRate);
    setTransferCloseRate(p.transferCloseRate);
    setMarginPct(p.marginPct);
  };

  const results = useMemo(() => {
    const val = Math.max(0, saleValue);
    const marginFactor = Math.max(0.05, Math.min(0.95, 1 - marginPct / 100));

    const webRate = (Math.max(0, Math.min(100, webContactRate)) / 100) * (Math.max(0, Math.min(100, webCloseRate)) / 100);
    const callRate = Math.max(0, Math.min(100, callCloseRate)) / 100;
    const transferRate = Math.max(0, Math.min(100, transferCloseRate)) / 100;

    return [
      {
        name: "Web leads",
        sub: `${webContactRate}% contact × ${webCloseRate}% close`,
        leadToSale: webRate,
        breakEven: val * webRate,
        targetMax: val * webRate * marginFactor,
        leadsPerSale: fmtLeadsPerSale(webRate),
      },
      {
        name: "Inbound pay-per-call",
        sub: `100% live answer × ${callCloseRate}% close`,
        leadToSale: callRate,
        breakEven: val * callRate,
        targetMax: val * callRate * marginFactor,
        leadsPerSale: fmtLeadsPerSale(callRate),
      },
      {
        name: "Screened live transfers",
        sub: `100% screened hand-off × ${transferCloseRate}% close`,
        leadToSale: transferRate,
        breakEven: val * transferRate,
        targetMax: val * transferRate * marginFactor,
        leadsPerSale: fmtLeadsPerSale(transferRate),
      },
    ];
  }, [saleValue, webContactRate, webCloseRate, callCloseRate, transferCloseRate, marginPct]);

  const targetCpa = Math.max(0, saleValue * (1 - marginPct / 100));

  const handleSend = () => {
    const summary =
      `Calculator inputs (${presetObj.label}): Value per sale ${fmtCurrency(saleValue)}, target margin ${marginPct}% (target CPA ${fmtCurrency(targetCpa)}). ` +
      `Target max cost: Web leads ${fmtCurrency(results[0].targetMax)}, Pay-per-call ${fmtCurrency(results[1].targetMax)}, Live transfers ${fmtCurrency(results[2].targetMax)}. ` +
      `Please recommend which format to test first.`;
    if (onSendToQuote) {
      onSendToQuote(summary, presetObj.campaignLabel);
    }
  };

  return (
    <div className={`not-prose rounded-[1.75rem] border border-line bg-card shadow-card ${compact ? "my-10 p-5 sm:p-7" : "p-6 sm:p-8"}`}>
      <div className="flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">Interactive CPA & CPL Calculator</p>
          <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
            Work out your break-even price per lead or call
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            Presets use illustrative starting numbers only (not Westlink quotes or guaranteed rates). Replace them with your real conversion metrics.
          </p>
        </div>
      </div>

      {/* Industry presets */}
      <div className="mt-5">
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink-subtle">Load illustrative starting template</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const active = activePreset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-line-strong bg-canvas text-navy hover:border-teal hover:text-teal-700"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Inputs */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className="block rounded-xl border border-line bg-canvas/70 p-3.5">
          <span className="block text-xs font-bold text-navy">Value per closed sale / case ($)</span>
          <input
            type="number"
            min={50}
            max={100000}
            step={50}
            value={saleValue}
            onChange={(e) => setSaleValue(Number(e.target.value) || 0)}
            className="field-input mt-2 text-sm font-bold"
          />
          <span className="mt-1 block text-[0.7rem] text-ink-subtle">First-year commission, job gross profit, or expected fee.</span>
        </label>

        <label className="block rounded-xl border border-line bg-canvas/70 p-3.5">
          <span className="block text-xs font-bold text-navy">Target margin buffer (%)</span>
          <input
            type="number"
            min={5}
            max={90}
            step={5}
            value={marginPct}
            onChange={(e) => setMarginPct(Number(e.target.value) || 0)}
            className="field-input mt-2 text-sm font-bold"
          />
          <span className="mt-1 block text-[0.7rem] text-ink-subtle">Leaves room for agent labor, overhead & profit (Target CPA: {fmtCurrency(targetCpa)}).</span>
        </label>

        <label className="block rounded-xl border border-line bg-canvas/70 p-3.5">
          <span className="block text-xs font-bold text-navy">Web lead contact rate (%)</span>
          <input
            type="number"
            min={1}
            max={100}
            step={1}
            value={webContactRate}
            onChange={(e) => setWebContactRate(Number(e.target.value) || 0)}
            className="field-input mt-2 text-sm font-bold"
          />
          <span className="mt-1 block text-[0.7rem] text-ink-subtle">Share of web leads your team speaks with live.</span>
        </label>

        <label className="block rounded-xl border border-line bg-canvas/70 p-3.5">
          <span className="block text-xs font-bold text-navy">Web lead close rate on contacts (%)</span>
          <input
            type="number"
            min={1}
            max={100}
            step={1}
            value={webCloseRate}
            onChange={(e) => setWebCloseRate(Number(e.target.value) || 0)}
            className="field-input mt-2 text-sm font-bold"
          />
          <span className="mt-1 block text-[0.7rem] text-ink-subtle">Sales per 100 live web-lead conversations.</span>
        </label>

        <label className="block rounded-xl border border-line bg-canvas/70 p-3.5">
          <span className="block text-xs font-bold text-navy">Pay-per-call close rate (%)</span>
          <input
            type="number"
            min={1}
            max={100}
            step={1}
            value={callCloseRate}
            onChange={(e) => setCallCloseRate(Number(e.target.value) || 0)}
            className="field-input mt-2 text-sm font-bold"
          />
          <span className="mt-1 block text-[0.7rem] text-ink-subtle">Sales per 100 qualified inbound calls answered.</span>
        </label>

        <label className="block rounded-xl border border-line bg-canvas/70 p-3.5">
          <span className="block text-xs font-bold text-navy">Live transfer close rate (%)</span>
          <input
            type="number"
            min={1}
            max={100}
            step={1}
            value={transferCloseRate}
            onChange={(e) => setTransferCloseRate(Number(e.target.value) || 0)}
            className="field-input mt-2 text-sm font-bold"
          />
          <span className="mt-1 block text-[0.7rem] text-ink-subtle">Sales per 100 pre-screened live transfers.</span>
        </label>
      </div>

      {/* Output cards */}
      <div className="mt-7 grid gap-4 md:grid-cols-3">
        {results.map((r, idx) => (
          <div
            key={r.name}
            className={`rounded-2xl border p-5 ${
              idx === 2 ? "border-teal/50 bg-teal-50/70" : "border-line bg-canvas"
            }`}
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-teal-700">{r.name}</p>
            <p className="mt-1 text-xs text-ink-muted">{r.sub}</p>
            <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
              <span className="text-xs font-semibold text-ink-muted">Target max price</span>
              <span className="text-2xl font-extrabold tracking-tight text-navy">{fmtCurrency(r.targetMax)}</span>
            </div>
            <div className="mt-2 flex items-baseline justify-between text-xs">
              <span className="text-ink-muted">Break-even ceiling</span>
              <span className="font-bold text-navy">{fmtCurrency(r.breakEven)}</span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between text-xs">
              <span className="text-ink-muted">Lead-to-sale rate</span>
              <span className="font-bold text-navy">{(r.leadToSale * 100).toFixed(1)}% ({r.leadsPerSale} per sale)</span>
            </div>
          </div>
        ))}
      </div>

      {onSendToQuote ? (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber/40 bg-amber-50 p-4 sm:flex-row sm:items-center sm:px-5">
          <p className="text-sm leading-relaxed text-navy">
            Want to see which format matches your target CPA of <strong>{fmtCurrency(targetCpa)}</strong> in your states?
          </p>
          <Button type="button" variant="primary" onClick={handleSend} className="flex-none">
            Use these numbers in quote request
            <ArrowIcon className="h-4 w-4" />
          </Button>
        </div>
      ) : null}
    </div>
  );
}
