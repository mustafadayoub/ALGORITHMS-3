"use client";

import { motion } from "framer-motion";

const NAME = "ENG MUSTAFA DAYOUB";

type Variant = "hero" | "navbar" | "footer" | "compact";

export function DeveloperCredit({ variant = "hero" }: { variant?: Variant }) {
  if (variant === "navbar") return <NavbarBadge />;
  if (variant === "footer") return <FooterBadge />;
  if (variant === "compact") return <CompactBadge />;
  return <HeroBadge />;
}

function HeroBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.7, type: "spring", stiffness: 120 }}
      className="relative mx-auto mb-10 max-w-xl"
    >
      <div className="dev-credit-glow pointer-events-none absolute -inset-4 rounded-3xl opacity-70" />

      <div className="dev-credit-border relative overflow-hidden rounded-2xl p-[2px]">
        <div className="dev-credit-shine pointer-events-none absolute inset-0" />

        <div className="relative rounded-[14px] bg-[#0c1222]/95 px-6 py-5 backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-center gap-2">
            <span className="dev-credit-dot h-2 w-2 rounded-full" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-300/90">
              Designed &amp; Developed by
            </span>
            <span className="dev-credit-dot h-2 w-2 rounded-full" />
          </div>

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <div className="dev-credit-monogram flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-black text-white shadow-lg">
              MD
            </div>

            <div className="text-center sm:text-right">
              <p className="dev-credit-name text-2xl font-black tracking-wide md:text-3xl">
                {NAME}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-400">
                Interactive Learning Platform · Algorithms &amp; Data Structures
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {["Full-Stack", "Visualizers", "C++ Challenges", "Arabic UI"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium text-cyan-200/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function NavbarBadge() {
  return (
    <div className="dev-credit-nav hidden shrink-0 items-center gap-2 rounded-xl border border-amber-400/25 bg-gradient-to-r from-amber-500/10 via-cyan-500/10 to-indigo-500/10 px-2.5 py-1.5 lg:flex">
      <span className="dev-credit-monogram flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-black text-white">
        MD
      </span>
      <div className="leading-tight">
        <p className="text-[9px] font-semibold uppercase tracking-widest text-amber-300/80">
          By
        </p>
        <p className="dev-credit-name-nav text-[11px] font-bold">MUSTAFA DAYOUB</p>
      </div>
    </div>
  );
}

function FooterBadge() {
  return (
    <div className="relative mx-auto mt-8 max-w-lg overflow-hidden rounded-2xl border border-amber-400/20 bg-gradient-to-br from-amber-500/[0.08] via-transparent to-cyan-500/[0.08] px-6 py-5">
      <div className="dev-credit-shine pointer-events-none absolute inset-0 opacity-40" />
      <p className="relative text-[10px] font-semibold uppercase tracking-[0.3em] text-amber-300/70">
        Platform Creator
      </p>
      <p className="relative mt-2 text-xl font-black md:text-2xl">
        <span className="dev-credit-name">{NAME}</span>
      </p>
      <p className="relative mt-1 text-xs text-slate-500">
        Built with passion for Al-Shamal University · IT Engineering
      </p>
    </div>
  );
}

function CompactBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-200">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
      {NAME}
    </span>
  );
}
