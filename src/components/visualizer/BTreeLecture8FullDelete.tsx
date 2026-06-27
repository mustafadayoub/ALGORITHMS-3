"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LECTURE8_FULL_DELETE,
  flattenLecture8DeleteSteps,
  LECTURE8_DELETE_KEYS,
} from "@/lib/algorithms/btree-lecture8-full";
import type { BTreeDeleteAction } from "@/lib/algorithms/btree-delete-demo";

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

function Levels({
  levels,
}: {
  levels: { id: string; keys: number[] }[][];
}) {
  return (
    <div className="min-h-[200px] space-y-4">
      {levels.map((level, li) => (
        <div key={li} className="text-center">
          <p className="mb-2 text-xs text-slate-500">Level {li}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {level.map((node) => (
              <div
                key={node.id}
                className="rounded-xl border border-orange-500/40 bg-orange-500/10 px-3 py-2 font-mono text-xs text-orange-100 md:text-sm"
              >
                [{node.keys.join(" | ")}]
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function BTreeLecture8FullDelete() {
  const allSteps = useMemo(() => flattenLecture8DeleteSteps(), []);
  const [stepIdx, setStepIdx] = useState(0);
  const [blockIdx, setBlockIdx] = useState(0);

  const step = allSteps[stepIdx];
  const block = LECTURE8_FULL_DELETE[blockIdx];

  const jumpToBlock = (bi: number) => {
    setBlockIdx(bi);
    let offset = 0;
    for (let i = 0; i < bi; i++) {
      offset += LECTURE8_FULL_DELETE[i].steps.length;
    }
    setStepIdx(offset);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-orange-500/10 px-4 py-3 text-sm text-orange-100">
        <strong>تمرين محاضرة 8 الكامل</strong> — m=5, maxKeys=4, minKeys=2
        <br />
        حذف بالترتيب: {LECTURE8_DELETE_KEYS.join(" → ")}
      </div>

      <div className="flex flex-wrap gap-2">
        {LECTURE8_FULL_DELETE.map((b, i) => (
          <button
            key={b.id}
            type="button"
            onClick={() => jumpToBlock(i)}
            className={`rounded-lg px-3 py-1.5 text-xs ${
              blockIdx === i
                ? "bg-orange-500/25 text-orange-200"
                : "bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {b.title}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
        >
          ←
        </button>
        <button
          type="button"
          className="btn-primary text-sm"
          onClick={() => setStepIdx((s) => Math.min(allSteps.length - 1, s + 1))}
        >
          →
        </button>
        <span className="self-center text-xs text-slate-500">
          {stepIdx + 1} / {allSteps.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={stepIdx}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`rounded-xl px-4 py-3 text-sm ${ACTION_COLORS[step.action]}`}
        >
          {step.message}
        </motion.div>
      </AnimatePresence>

      <Levels levels={step.levels} />

      {block.deleteKey && (
        <details className="rounded-xl bg-white/5 p-4 text-sm text-slate-400">
          <summary className="cursor-pointer font-bold text-slate-300">
            checklist PDF — حذف {block.deleteKey}
          </summary>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>ورقة أم داخلية؟</li>
            <li>Underflow؟</li>
            <li>Borrow / Merge / Predecessor / Successor؟</li>
            <li>شكل العقد بعد المعالجة</li>
          </ul>
        </details>
      )}
    </div>
  );
}
