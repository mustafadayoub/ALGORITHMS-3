"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BTREE_DELETE_SCENARIOS,
  type BTreeDeleteAction,
} from "@/lib/algorithms/btree-delete-demo";

const ACTION_COLORS: Record<BTreeDeleteAction, string> = {
  delete: "bg-slate-500/10 text-slate-300",
  underflow: "bg-red-500/15 text-red-200",
  "borrow-prev": "bg-amber-500/15 text-amber-200",
  "borrow-next": "bg-amber-500/15 text-amber-200",
  merge: "bg-violet-500/15 text-violet-200",
  predecessor: "bg-cyan-500/15 text-cyan-200",
  successor: "bg-cyan-500/15 text-cyan-200",
  done: "bg-emerald-500/15 text-emerald-200",
};

function BTreeLevelsDisplay({
  levels,
}: {
  levels: { id: string; keys: number[] }[][];
}) {
  return (
    <div className="min-h-[160px] space-y-5">
      {levels.map((level, li) => (
        <div key={li} className="text-center">
          <p className="mb-2 text-xs text-slate-500">Level {li}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {level.map((node) => (
              <motion.div
                key={node.id}
                layout
                className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 font-mono text-sm text-amber-100"
              >
                [{node.keys.join(" | ")}]
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function BTreeDeleteVisualizer() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  const scenario = BTREE_DELETE_SCENARIOS[scenarioIdx];
  const step = scenario.steps[stepIdx];
  const m = scenario.m;
  const minKeys = scenario.minKeys;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 text-sm md:grid-cols-4">
        {[
          ["m", String(m)],
          ["maxKeys", String(m - 1)],
          ["minKeys", String(minKeys)],
          ["Underflow", `n < ${minKeys}`],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-white/5 px-3 py-2 text-center">
            <p className="text-xs text-slate-500">{k}</p>
            <p className="font-mono font-bold text-amber-300">{v}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {BTREE_DELETE_SCENARIOS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setScenarioIdx(i);
              setStepIdx(0);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs ${
              scenarioIdx === i
                ? "bg-amber-500/20 text-amber-300"
                : "bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
        >
          ← سابق
        </button>
        <button
          type="button"
          className="btn-primary text-sm"
          onClick={() => setStepIdx((s) => Math.min(scenario.steps.length - 1, s + 1))}
        >
          تالي →
        </button>
        <button type="button" className="btn-secondary text-sm" onClick={() => setStepIdx(0)}>
          إعادة
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${scenarioIdx}-${stepIdx}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-xl px-4 py-3 text-sm ${ACTION_COLORS[step.action]}`}
        >
          {step.message}
        </motion.div>
      </AnimatePresence>

      <p className="text-xs text-slate-500">
        خطوة {stepIdx + 1} / {scenario.steps.length}
      </p>

      <BTreeLevelsDisplay levels={step.levels} />
    </div>
  );
}
