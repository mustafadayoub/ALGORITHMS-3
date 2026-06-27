"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TreeVisualizer } from "@/components/visualizer/TreeVisualizer";
import {
  generateSplayInsertSteps,
  SPLAY_PRESET,
  type SplayStep,
} from "@/lib/algorithms/splay";

const CASE_LABELS: Record<string, string> = {
  "Zig-Zig": "Zig-Zig (يسار-يسار)",
  "Zig-Zag": "Zig-Zag (يسار-يمين)",
  "Zag-Zag": "Zag-Zag (يمين-يمين)",
  "Zag-Zig": "Zag-Zig (يمين-يسار)",
  none: "—",
};

export function SplayVisualizer() {
  const [steps, setSteps] = useState<SplayStep[]>([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const load = useCallback(() => {
    const s = generateSplayInsertSteps(SPLAY_PRESET);
    setSteps(s);
    setStepIdx(0);
    setPlaying(s.length > 1);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setStepIdx((i) => {
        if (i >= steps.length - 1) {
          setPlaying(false);
          return i;
        }
        return i + 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const current = steps[stepIdx];

  return (
    <div className="glass-panel rounded-2xl p-5 md:p-6">
      <p className="mb-3 text-sm text-slate-400">
        Splay Tree — PDF ملحق 7: {SPLAY_PRESET.join(", ")}
      </p>
      <div className="mb-4 flex flex-wrap gap-2">
        <button type="button" className="btn-primary text-sm" onClick={load}>
          إعادة
        </button>
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => setPlaying(true)}
        >
          ▶ تشغيل
        </button>
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
        >
          ←
        </button>
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
        >
          →
        </button>
      </div>

      {current && (
        <motion.div
          key={stepIdx}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4 rounded-xl bg-rose-500/10 px-4 py-3 text-sm text-rose-100"
        >
          {current.message}
          {current.splayCase !== "none" && (
            <span className="mr-2 block text-xs text-rose-300">
              {CASE_LABELS[current.splayCase]}
            </span>
          )}
          {current.newRoot != null && (
            <span className="text-emerald-400"> → الجذر = {current.newRoot}</span>
          )}
        </motion.div>
      )}

      <TreeVisualizer tree={current?.tree ?? null} />
    </div>
  );
}
