"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TreeVisualizer } from "@/components/visualizer/TreeVisualizer";
import {
  AVL_PRESETS,
  generateAvlInsertSteps,
  getBF,
  type AvlStep,
} from "@/lib/algorithms/avl";
import { buildBstFromValues } from "@/lib/algorithms/bst";

export function AvlVisualizer() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [steps, setSteps] = useState<AvlStep[]>([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const preset = AVL_PRESETS[presetIdx];
  const current = steps[stepIdx] ?? null;
  const tree = current?.tree ?? null;

  const loadPreset = useCallback((idx: number) => {
    setPresetIdx(idx);
    const s = generateAvlInsertSteps(AVL_PRESETS[idx].values);
    setSteps(s);
    setStepIdx(0);
    setPlaying(s.length > 1);
  }, []);

  useEffect(() => {
    loadPreset(0);
  }, [loadPreset]);

  useEffect(() => {
    if (!playing || steps.length === 0) return;
    const t = setInterval(() => {
      setStepIdx((i) => {
        if (i >= steps.length - 1) {
          setPlaying(false);
          return i;
        }
        return i + 1;
      });
    }, 1200);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const rootBf = tree ? getBF(tree) : 0;

  return (
    <div className="glass-panel rounded-2xl p-5 md:p-6">
      <p className="mb-4 text-sm text-slate-400">
        BF = ارتفاع(اليسار) − ارتفاع(اليمين) | القيم المسموحة: −1، 0، +1
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        {AVL_PRESETS.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onClick={() => loadPreset(i)}
            className={`rounded-lg px-3 py-1.5 text-xs ${
              presetIdx === i
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <button type="button" className="btn-primary text-sm" onClick={() => loadPreset(presetIdx)}>
          إعادة
        </button>
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => setPlaying(true)}
          disabled={playing}
        >
          ▶ تشغيل
        </button>
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
        >
          ← سابق
        </button>
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
        >
          تالي →
        </button>
      </div>

      {current && (
        <motion.div
          key={stepIdx}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`mb-4 rounded-xl px-4 py-3 text-sm ${
            current.rotation
              ? "bg-amber-500/10 text-amber-200"
              : "bg-white/5 text-slate-300"
          }`}
        >
          {current.message}
          {current.rotation && (
            <span className="mr-2 font-bold text-amber-400"> [{current.rotation}]</span>
          )}
        </motion.div>
      )}

      <div className="mb-2 flex gap-4 text-xs text-slate-500">
        <span>
          BF(الجذر) ={" "}
          <strong className={Math.abs(rootBf) > 1 ? "text-red-400" : "text-emerald-400"}>
            {rootBf}
          </strong>
        </span>
        <span>
          خطوة {stepIdx + 1} / {steps.length}
        </span>
      </div>

      <TreeVisualizer tree={tree} highlightId={null} pathIds={[]} />
    </div>
  );
}
