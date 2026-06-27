"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  generateRBInsertSteps,
  RB_PRESETS,
  type RBNode,
  type RBStep,
} from "@/lib/algorithms/red-black";
import { layoutTree, getTreeBounds, type TreeLayoutNode } from "@/lib/algorithms/bst";

function RBTreeSvg({ root }: { root: RBNode | null }) {
  const layout = useMemo(() => (root ? layoutTree(root) : null), [root]);
  const bounds = useMemo(() => getTreeBounds(layout), [layout]);

  if (!layout) {
    return (
      <p className="py-12 text-center text-slate-500">شجرة فارغة</p>
    );
  }

  const walk = (node: TreeLayoutNode, rb: RBNode | null): React.ReactNode[] => {
    if (!node || !rb) return [];
    const color = rb.color;
    const fill =
      color === "RED" ? "rgba(239,68,68,0.35)" : "rgba(30,30,40,0.9)";
    const stroke = color === "RED" ? "#f87171" : "#64748b";

    const nodes: React.ReactNode[] = [
      <g key={node.id}>
        {node.left && (
          <line
            x1={node.x}
            y1={node.y}
            x2={node.left.x}
            y2={node.left.y}
            stroke="rgba(148,163,184,0.35)"
          />
        )}
        {node.right && (
          <line
            x1={node.x}
            y1={node.y}
            x2={node.right.x}
            y2={node.right.y}
            stroke="rgba(148,163,184,0.35)"
          />
        )}
        <circle cx={node.x} cy={node.y} r={26} fill={fill} stroke={stroke} strokeWidth={2} />
        <text
          x={node.x}
          y={node.y}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#f1f5f9"
          fontSize={13}
          fontWeight={600}
        >
          {node.value}
        </text>
        <text
          x={node.x}
          y={node.y + 18}
          textAnchor="middle"
          fontSize={8}
          fill={color === "RED" ? "#fca5a5" : "#94a3b8"}
        >
          {color === "RED" ? "R" : "B"}
        </text>
      </g>,
    ];

    if (node.left && rb.left) nodes.push(...walk(node.left, rb.left as RBNode));
    if (node.right && rb.right) nodes.push(...walk(node.right, rb.right as RBNode));
    return nodes;
  };

  return (
    <svg width={bounds.width} height={bounds.height} className="mx-auto max-w-full">
      {walk(layout, root)}
    </svg>
  );
}

const FIX_LABELS: Record<string, string> = {
  recolor: "Recoloring — إعادة تلوين",
  "left-rotate": "دوران يسار (RR/LR)",
  "right-rotate": "دوران يمين (LL/RL)",
  none: "بدون fix",
};

export function RedBlackVisualizer() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [steps, setSteps] = useState<RBStep[]>([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const loadPreset = useCallback((idx: number) => {
    setPresetIdx(idx);
    const s = generateRBInsertSteps(RB_PRESETS[idx].values);
    setSteps(s);
    setStepIdx(0);
    setPlaying(s.length > 1);
  }, []);

  useEffect(() => {
    loadPreset(0);
  }, [loadPreset]);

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
    }, 1100);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const current = steps[stepIdx];

  return (
    <div className="glass-panel rounded-2xl p-5 md:p-6">
      <p className="mb-3 text-sm text-slate-400">
        🔴 أحمر | ⚫ أسود — قواعد Red-Black من PDF محاضرة 8
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        {RB_PRESETS.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onClick={() => loadPreset(i)}
            className={`rounded-lg px-3 py-1.5 text-xs ${
              presetIdx === i
                ? "bg-red-500/20 text-red-300"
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
        <button type="button" className="btn-secondary text-sm" onClick={() => setPlaying(true)}>
          ▶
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
          className="mb-4 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-100"
        >
          {current.message}
          <span className="mr-2 text-xs text-red-300/80">
            ({FIX_LABELS[current.fix]})
          </span>
        </motion.div>
      )}

      <RBTreeSvg root={current?.tree ?? null} />
    </div>
  );
}
