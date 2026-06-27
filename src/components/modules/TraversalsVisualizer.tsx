"use client";

import { buildTreeFromSpec, LECTURE2_EX1_TREE } from "@/lib/trees/generic-tree";
import {
  GenericTreeVisualizer,
  TraversalDemo,
} from "@/components/visualizer/GenericTreeVisualizer";

const ROOT = buildTreeFromSpec(LECTURE2_EX1_TREE)!;

export function TraversalsVisualizer() {
  return (
    <div className="glass-panel space-y-6 rounded-2xl p-5 md:p-6">
      <div>
        <h3 className="mb-2 font-bold text-white">التمرين 1 — الشجرة (الجذر 7)</h3>
        <p className="mb-4 text-sm text-slate-400">
          من PDF المحاضرة 2 — Preorder / Inorder / Postorder
        </p>
        <GenericTreeVisualizer root={ROOT} />
      </div>
      <TraversalDemo root={ROOT} />
    </div>
  );
}
