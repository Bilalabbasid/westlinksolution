"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { HeroIllustration } from "./HeroIllustration";

const signals = [
  { label: "Insurance", sub: "Medicare, life, final expense, auto", tone: "bg-teal", href: "/insurance-leads" },
  { label: "Home services", sub: "HVAC, plumbing, roofing", tone: "bg-amber", href: "/home-services-leads" },
  { label: "Debt relief", sub: "Debt settlement, student loans", tone: "bg-navy", href: "/debt-settlement-leads" },
  { label: "Legal intake", sub: "MVA, SSDI, mass tort calls", tone: "bg-teal-700", href: "/legal-intake-leads" },
];

/**
 * Illustration card with pointer-driven 3D tilt (spring-smoothed motion
 * values), a travelling border beam, live routing dots, and a row of
 * clickable industry signal chips beneath it.
 */
export function HeroVisual() {
  const reduce = useReducedMotionSafe();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), { stiffness: 160, damping: 20 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), { stiffness: 160, damping: 20 });
  const glowX = useTransform(px, [-0.5, 0.5], ["20%", "80%"]);
  const glowY = useTransform(py, [-0.5, 0.5], ["20%", "80%"]);
  const glow = useTransform([glowX, glowY], ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgba(0,140,130,0.10), transparent 60%)`);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="relative [perspective:1400px]">
      <motion.div
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative overflow-hidden rounded-[1.9rem] border border-line bg-white/85 p-2 shadow-card-hover backdrop-blur sm:p-2.5"
      >
        {!reduce ? (
          <motion.div
            className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-70"
            style={{ background: glow }}
            aria-hidden="true"
          />
        ) : null}
        <div className="relative">
          <HeroIllustration animated={!reduce} />
        </div>
        <BorderBeam size={130} duration={9} />
      </motion.div>
    </div>
  );
}

/** Four clickable industry signal chips; rendered in the hero's second row so users and crawlers reach every hub directly. */
export function HeroSignals({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} lg:h-full`}>
      <ul className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4 lg:h-full" aria-label="Industries Westlink serves">
        {signals.map((s) => (
          <li key={s.label} className="h-full">
            <Link
              href={s.href}
              className="group flex h-full items-center gap-2.5 rounded-2xl border border-line bg-white/90 px-3 py-3 shadow-card backdrop-blur transition-all hover:-translate-y-0.5 hover:border-teal/50 hover:shadow-card-hover"
            >
              <span className="relative flex h-2.5 w-2.5 flex-none">
                <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${s.tone} opacity-50 motion-reduce:hidden`} />
                <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${s.tone}`} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-extrabold text-navy group-hover:text-teal-700">{s.label}</span>
                <span className="block text-[0.68rem] font-semibold leading-snug text-ink-muted">{s.sub}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
