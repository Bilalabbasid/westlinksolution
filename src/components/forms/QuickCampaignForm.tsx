"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { hasContactEmail, hasContactPhone, siteConfig } from "@/config/site";
import { contactFieldsSchema, validate, type FieldErrors } from "@/lib/validation";
import { ArrowIcon, Button, Spinner } from "@/components/ui/Button";
import { ContactLink } from "@/components/ui/ContactLink";
import { FormStatusMessage, HoneypotField, TextAreaField, TextField } from "./fields";
import { Turnstile, TURNSTILE_SITE_KEY } from "./Turnstile";
import { useToast } from "@/components/ui/Toaster";

const FORMATS = ["Live transfers", "Pay-per-call", "Web leads", "Not sure yet"] as const;

interface QuickCampaignFormProps {
  /** Human-readable campaign context, e.g. "Medicare leads" or "MVA leads". */
  campaignLabel: string;
  /** Default format pill pre-selected on load. */
  defaultFormat?: (typeof FORMATS)[number];
  /** Optional custom heading override. */
  heading?: string;
  /** Optional helper line under heading. */
  subheading?: string;
  /** Optional controlled notes value (e.g. from the CPA calculator). */
  notesValue?: string;
  /** Optional handler when notes are controlled by a parent component. */
  onNotesChange?: (value: string) => void;
  /** Optional DOM id for anchor scrolling. */
  sectionId?: string;
}

type Phase = "idle" | "submitting" | "error" | "success";

export function QuickCampaignForm({
  campaignLabel,
  defaultFormat = "Live transfers",
  heading,
  subheading,
  notesValue,
  onNotesChange,
  sectionId = "request-quote",
}: QuickCampaignFormProps) {
  const { toast } = useToast();
  const baseId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [format, setFormat] = useState<(typeof FORMATS)[number]>(defaultFormat);
  const [internalNotes, setInternalNotes] = useState("");
  const notes = notesValue !== undefined ? notesValue : internalNotes;
  const setNotes = (v: string) => {
    if (onNotesChange) onNotesChange(v);
    else setInternalNotes(v);
  };
  const [errors, setErrors] = useState<FieldErrors>({});
  const [phase, setPhase] = useState<Phase>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [lastId, setLastId] = useState<string | null>(null);
  const startedAt = useRef(0);
  const inFlight = useRef(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const clearError = (key: string) => {
    setErrors((e) => {
      if (!(key in e)) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  const focusFirstError = (fieldErrors: FieldErrors) => {
    const key = Object.keys(fieldErrors)[0];
    if (!key) return;
    const mapped = key === "message" ? `${baseId}-notes` : `${baseId}-${key}`;
    formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(mapped)}`)?.focus();
  };

  const submit = async () => {
    if (inFlight.current) return;
    const composedMessage = notes.trim()
      ? `[Campaign: ${campaignLabel} | Preferred format: ${format}]\n${notes.trim()}`
      : `Requesting campaign scope and pricing for ${campaignLabel} (${format}).`;

    const result = validate(contactFieldsSchema, {
      name,
      email,
      phone,
      message: composedMessage,
    });

    const extraErrors: FieldErrors = result.success ? {} : { ...result.errors };
    if (!phone.trim()) {
      extraErrors.phone = "Phone number is required so a specialist can reach you quickly.";
    }
    if (Object.keys(extraErrors).length > 0) {
      setErrors(extraErrors);
      focusFirstError(extraErrors);
      const n = Object.keys(extraErrors).length;
      toast({
        tone: "error",
        title: n === 1 ? "One field needs attention" : `${n} fields need attention`,
        description: "Check the highlighted fields and try again.",
        duration: 4000,
      });
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setErrors({ turnstile: "Please complete the verification challenge." });
      return;
    }

    inFlight.current = true;
    setPhase("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: composedMessage,
          website: honeypot,
          startedAt: startedAt.current,
          turnstileToken: turnstileToken || undefined,
          sourcePath: window.location.pathname,
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: true; id: string }
        | { ok: false; error?: { message?: string; fields?: FieldErrors } }
        | null;

      if (res.ok && data && data.ok) {
        setLastId(data.id);
        setPhase("success");
        toast({
          tone: "success",
          title: "Campaign inquiry received",
          description: `We received your ${campaignLabel.toLowerCase()} request and will follow up shortly.`,
        });
        return;
      }

      if (data && !data.ok && data.error?.fields) {
        setErrors(data.error.fields);
        setPhase("idle");
        focusFirstError(data.error.fields);
        return;
      }

      const message = (data && !data.ok && data.error?.message) || "We could not send your request. Please try again.";
      setServerMessage(message);
      setPhase("error");
      toast({ tone: "error", title: "Request not sent", description: message });
    } catch {
      setServerMessage("We could not reach the server. Please check your connection and try again.");
      setPhase("error");
      toast({ tone: "error", title: "Request not sent", description: "Check your connection and try again." });
    } finally {
      inFlight.current = false;
    }
  };

  const reset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
    setErrors({});
    setPhase("idle");
    setLastId(null);
    startedAt.current = Date.now();
  };

  return (
    <section
      id={sectionId}
      className="scroll-mt-24 border-y border-line bg-white py-14 sm:py-20"
      aria-labelledby={`${baseId}-heading`}
    >
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-14">
        <div>
          <p className="inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-teal-700">
            <span className="h-px w-6 bg-teal" aria-hidden="true" />
            Request campaign scope & pricing
          </p>
          <h2
            id={`${baseId}-heading`}
            className="mt-4 text-balance text-2xl font-extrabold tracking-[-0.025em] text-navy sm:text-[2.1rem]"
          >
            {heading ?? `Get a custom quote for ${campaignLabel.toLowerCase()}.`}
          </h2>
          <p className="mt-4 leading-relaxed text-ink-muted">
            {subheading ??
              "Share your target states or ZIP codes, preferred format, and weekly volume goal. No long application required — a partnerships specialist will respond with realistic territory availability and next steps."}
          </p>

          <ul className="mt-6 space-y-2.5 text-sm font-semibold text-navy">
            {[
              "Written screening criteria and return rules before you spend",
              "Scoped to the states, ZIP codes, and call hours you choose",
              "Start with a small test campaign before scaling volume",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-teal-50 text-teal-700" aria-hidden="true">
                  <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none">
                    <path d="M4 10.5 8 14l8-8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>

          {hasContactPhone() || hasContactEmail() ? (
            <div className="mt-8 rounded-2xl border border-line bg-canvas p-5">
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-ink-subtle">Prefer to talk now?</p>
              <div className="mt-3 flex flex-col gap-2.5 text-sm">
                {hasContactPhone() ? (
                  <div>
                    <span className="font-semibold text-ink-muted">Call or WhatsApp: </span>
                    <ContactLink
                      kind="phone"
                      value={siteConfig.contact.phone}
                      href={siteConfig.contact.phoneHref}
                      className="font-extrabold text-teal-700 underline underline-offset-2 hover:text-navy"
                    />
                    <span className="mt-0.5 block text-xs text-ink-subtle">{siteConfig.contact.hours}</span>
                  </div>
                ) : null}
                {hasContactEmail() ? (
                  <div>
                    <span className="font-semibold text-ink-muted">Email: </span>
                    <ContactLink
                      kind="email"
                      value={siteConfig.contact.email}
                      className="font-bold text-teal-700 underline underline-offset-2 hover:text-navy"
                    />
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>

        <div className="relative overflow-hidden rounded-card border border-line bg-card p-6 shadow-card-hover sm:p-8">
          <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal via-teal to-amber" aria-hidden="true" />
          {phase === "success" ? (
            <FormStatusMessage
              tone="success"
              title="Campaign quote request received"
              actions={
                <Button variant="secondary" onClick={reset}>
                  Send another inquiry
                </Button>
              }
            >
              <p>
                Thanks, {name.trim().split(" ")[0]}. We received your request for <strong>{campaignLabel}</strong> ({format}) and will follow up at {email}.
              </p>
              <p className="mt-1">{siteConfig.responseTimeText}</p>
              {lastId ? <p className="mt-2 text-xs text-ink-subtle">Reference: {lastId}</p> : null}
            </FormStatusMessage>
          ) : (
            <form
              ref={formRef}
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                void submit();
              }}
              className="space-y-4"
              aria-busy={phase === "submitting"}
            >
              <HoneypotField value={honeypot} onChange={setHoneypot} />

              <fieldset>
                <legend className="mb-2 text-sm font-bold text-navy">Preferred lead format</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {FORMATS.map((item) => {
                    const active = format === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setFormat(item)}
                        disabled={phase === "submitting"}
                        aria-pressed={active}
                        className={`rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors ${
                          active
                            ? "border-teal bg-teal-50 text-teal-700"
                            : "border-line-strong bg-white text-navy hover:border-teal hover:text-teal-700"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id={`${baseId}-name`}
                  label="Full name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearError("name");
                  }}
                  error={errors.name}
                  autoComplete="name"
                  disabled={phase === "submitting"}
                />
                <TextField
                  id={`${baseId}-phone`}
                  label="Phone number"
                  type="tel"
                  inputMode="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearError("phone");
                  }}
                  error={errors.phone}
                  placeholder="(555) 234-5678"
                  autoComplete="tel"
                  disabled={phase === "submitting"}
                />
              </div>

              <TextField
                id={`${baseId}-email`}
                label="Work email"
                type="email"
                inputMode="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearError("email");
                }}
                error={errors.email}
                autoComplete="email"
                disabled={phase === "submitting"}
              />

              <TextAreaField
                id={`${baseId}-notes`}
                label="States / ZIP codes & weekly volume (optional)"
                rows={3}
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  clearError("message");
                }}
                error={errors.message}
                placeholder={`Example: Licensed in FL, TX, OH. Looking for 25–40 ${campaignLabel.toLowerCase()} per week, Mon–Fri 9am–5pm EST.`}
                disabled={phase === "submitting"}
              />

              {TURNSTILE_SITE_KEY ? (
                <div>
                  <Turnstile onToken={setTurnstileToken} />
                  {errors.turnstile ? (
                    <p className="mt-1.5 text-sm font-semibold text-danger" role="alert">
                      {errors.turnstile}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {phase === "error" ? (
                <FormStatusMessage tone="error" title="Your request was not sent">
                  {serverMessage} Your details are still in the form.
                </FormStatusMessage>
              ) : null}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-ink-subtle">
                  No obligation. By submitting you agree to our{" "}
                  <Link href="/privacy" className="font-semibold text-teal-700 underline underline-offset-2">
                    Privacy Policy
                  </Link>
                  .
                </p>
                <Button type="submit" variant="primary" size="lg" disabled={phase === "submitting"} className="justify-center">
                  {phase === "submitting" ? (
                    <>
                      <Spinner />
                      Sending…
                    </>
                  ) : (
                    <>
                      Request campaign quote
                      <ArrowIcon />
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
