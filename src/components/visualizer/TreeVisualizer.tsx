"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import type { TreeNode } from "@/lib/algorithms/bst";
import {
  layoutTree,
  getTreeBounds,
  type TreeLayoutNode,
} from "@/lib/algorithms/bst";

interface TreeVisualizerProps {
  tree: TreeNode | null;
  highlightId?: string | null;
  pathIds?: string[];
}

function Edge({
  from,
  to,
  active,
}: {
  from: TreeLayoutNode;
  to: TreeLayoutNode;
  active: boolean;
}) {
  return (
    <line
      x1={from.x}
      y1={from.y}
      x2={to.x}
      y2={to.y}
      stroke={active ? "#22d3ee" : "rgba(148,163,184,0.35)"}
      strokeWidth={active ? 2.5 : 1.5}
      strokeLinecap="round"
    />
  );
}

function renderEdges(
  node: TreeLayoutNode | null,
  pathSet: Set<string>
): React.ReactNode[] {
  if (!node) return [];
  const edges: React.ReactNode[] = [];
  if (node.left) {
    edges.push(
      <Edge
        key={`${node.id}-${node.left.id}`}
        from={node}
        to={node.left}
        active={pathSet.has(node.id) && pathSet.has(node.left.id)}
      />
    );
    edges.push(...renderEdges(node.left, pathSet));
  }
  if (node.right) {
    edges.push(
      <Edge
        key={`${node.id}-${node.right.id}`}
        from={node}
        to={node.right}
        active={pathSet.has(node.id) && pathSet.has(node.right.id)}
      />
    );
    edges.push(...renderEdges(node.right, pathSet));
  }
  return edges;
}

function renderNodes(
  node: TreeLayoutNode | null,
  highlightId: string | null,
  pathSet: Set<string>
): React.ReactNode[] {
  if (!node) return [];
  const isHighlight = node.id === highlightId;
  const onPath = pathSet.has(node.id);

  const nodes: React.ReactNode[] = [
    <g key={node.id}>
      {(isHighlight || onPath) && (
        <circle
          cx={node.x}
          cy={node.y}
          r={34}
          fill="none"
          stroke="#22d3ee"
          strokeWidth={2}
          className={isHighlight ? "node-highlight" : undefined}
          opacity={0.6}
        />
      )}
      <circle
        cx={node.x}
        cy={node.y}
        r={26}
        fill={
          isHighlight
            ? "url(#nodeGradActive)"
            : onPath
              ? "rgba(34,211,238,0.2)"
              : "rgba(255,255,255,0.08)"
        }
        stroke={isHighlight ? "#22d3ee" : "rgba(255,255,255,0.2)"}
        strokeWidth={isHighlight ? 2.5 : 1.5}
      />
      <text
        x={node.x}
        y={node.y}
        textAnchor="middle"
        dominantBaseline="central"
        fill={isHighlight ? "#fff" : "#e2e8f0"}
        fontSize={14}
        fontWeight={600}
        fontFamily="var(--font-cairo), sans-serif"
      >
        {node.value}
      </text>
    </g>,
  ];

  if (node.left) nodes.push(...renderNodes(node.left, highlightId, pathSet));
  if (node.right) nodes.push(...renderNodes(node.right, highlightId, pathSet));
  return nodes;
}

export function TreeVisualizer({
  tree,
  highlightId = null,
  pathIds = [],
}: TreeVisualizerProps) {
  const layout = useMemo(() => layoutTree(tree), [tree]);
  const bounds = useMemo(() => getTreeBounds(layout), [layout]);
  const pathSet = useMemo(() => new Set(pathIds), [pathIds]);

  if (!layout) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-white/15 text-slate-500">
        الشجرة فارغة — أدرج قيماً للبدء
      </div>
    );
  }

  return (
    <motion.div
      key={tree ? JSON.stringify(inorderSnapshot(tree)) : "empty"}
      initial={{ opacity: 0.6 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="overflow-x-auto rounded-xl bg-black/20 p-4"
    >
      <svg
        width={bounds.width}
        height={bounds.height}
        className="mx-auto"
        role="img"
        aria-label="تمثيل الشجرة الثنائية"
      >
        <defs>
          <linearGradient id="nodeGradActive" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        {renderEdges(layout, pathSet)}
        {renderNodes(layout, highlightId, pathSet)}
      </svg>
    </motion.div>
  );
}

function inorderSnapshot(node: TreeNode | null): number[] {
  if (!node) return [];
  return [
    ...(node.left ? inorderSnapshot(node.left) : []),
    node.value,
    ...(node.right ? inorderSnapshot(node.right) : []),
  ];
}
