"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  buildTreeFromSpec,
  layoutGenericTree,
  getLayoutBounds,
  preorder,
  inorder,
  postorder,
  type GenericTreeNode,
  type TreeLayoutNode,
  type TreeValue,
} from "@/lib/trees/generic-tree";

function renderEdges(node: TreeLayoutNode | null): React.ReactNode[] {
  if (!node) return [];
  const edges: React.ReactNode[] = [];
  if (node.left) {
    edges.push(
      <line
        key={`${node.id}-l`}
        x1={node.x}
        y1={node.y}
        x2={node.left.x}
        y2={node.left.y}
        stroke="rgba(148,163,184,0.4)"
        strokeWidth={1.5}
      />
    );
    edges.push(...renderEdges(node.left));
  }
  if (node.right) {
    edges.push(
      <line
        key={`${node.id}-r`}
        x1={node.x}
        y1={node.y}
        x2={node.right.x}
        y2={node.right.y}
        stroke="rgba(148,163,184,0.4)"
        strokeWidth={1.5}
      />
    );
    edges.push(...renderEdges(node.right));
  }
  return edges;
}

function renderNodes(node: TreeLayoutNode | null): React.ReactNode[] {
  if (!node) return [];
  const isOp = typeof node.value === "string" && "+-*/".includes(node.value);
  return [
    <g key={node.id}>
      <circle
        cx={node.x}
        cy={node.y}
        r={isOp ? 22 : 26}
        fill={isOp ? "rgba(129,140,248,0.25)" : "rgba(255,255,255,0.08)"}
        stroke={isOp ? "#818cf8" : "rgba(255,255,255,0.2)"}
        strokeWidth={1.5}
      />
      <text
        x={node.x}
        y={node.y}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#e2e8f0"
        fontSize={typeof node.value === "string" && node.value.length > 1 ? 11 : 14}
        fontWeight={600}
      >
        {node.value}
      </text>
    </g>,
    ...renderNodes(node.left),
    ...renderNodes(node.right),
  ];
}

export function GenericTreeVisualizer({
  root,
  activeTraversal,
  stepIndex = -1,
}: {
  root: GenericTreeNode | null;
  activeTraversal?: "pre" | "in" | "post" | null;
  stepIndex?: number;
}) {
  const layout = useMemo(() => layoutGenericTree(root), [root]);
  const bounds = useMemo(() => getLayoutBounds(layout), [layout]);

  const sequence = useMemo(() => {
    if (!root || !activeTraversal) return [];
    if (activeTraversal === "pre") return preorder(root);
    if (activeTraversal === "in") return inorder(root);
    return postorder(root);
  }, [root, activeTraversal]);

  if (!layout) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-white/15 text-sm text-slate-500">
        لا توجد شجرة
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-xl bg-black/25 p-3">
        <svg width={bounds.width} height={bounds.height} className="mx-auto">
          {renderEdges(layout)}
          {renderNodes(layout)}
        </svg>
      </div>
      {activeTraversal && sequence.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {sequence.map((v, i) => (
            <motion.span
              key={`${v}-${i}`}
              animate={{
                scale: i === stepIndex ? 1.15 : 1,
                backgroundColor:
                  i === stepIndex
                    ? "rgba(34,211,238,0.35)"
                    : i < stepIndex
                      ? "rgba(34,211,238,0.15)"
                      : "rgba(255,255,255,0.06)",
              }}
              className="rounded-lg px-2 py-1 font-mono text-sm text-cyan-100"
            >
              {String(v)}
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}

export function TraversalDemo({ root }: { root: GenericTreeNode | null }) {
  const [mode, setMode] = useState<"pre" | "in" | "post" | null>(null);
  const [step, setStep] = useState(-1);

  const seq = useMemo(() => {
    if (!root || !mode) return [];
    if (mode === "pre") return preorder(root);
    if (mode === "in") return inorder(root);
    return postorder(root);
  }, [root, mode]);

  const play = (m: "pre" | "in" | "post") => {
    setMode(m);
    setStep(0);
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setStep(i);
      if (i >= seq.length) clearInterval(interval);
    }, 500);
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        {(
          [
            ["pre", "Preorder"],
            ["in", "Inorder"],
            ["post", "Postorder"],
          ] as const
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => play(m)}
            className="btn-secondary text-xs"
          >
            ▶ {label}
          </button>
        ))}
      </div>
      <GenericTreeVisualizer root={root} activeTraversal={mode} stepIndex={step} />
      {mode && (
        <p className="mt-2 font-mono text-sm text-cyan-300">
          {mode === "pre" ? "Preorder" : mode === "in" ? "Inorder" : "Postorder"}:{" "}
          {seq.join(" ")}
        </p>
      )}
    </div>
  );
}

export function formatTraversal(values: TreeValue[]): string {
  return values.join(" ");
}
