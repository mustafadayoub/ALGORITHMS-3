"use client";

import { useState } from "react";
import { BTreeVisualizer } from "@/components/visualizer/BTreeVisualizer";
import { BTreeDeleteVisualizer } from "@/components/visualizer/BTreeDeleteVisualizer";
import { BTreeLecture8FullDelete } from "@/components/visualizer/BTreeLecture8FullDelete";

export function BTreeModuleVisualizer() {
  const [tab, setTab] = useState<"insert" | "delete" | "full">("insert");

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {(
          [
            ["insert", "إدراج + Split (م7)"],
            ["delete", "Borrow/Merge (أكواد م8)"],
            ["full", "حذف كامل m=5 (م8)"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-lg px-4 py-2 text-sm ${
              tab === id
                ? "bg-cyan-500/20 text-cyan-300"
                : "bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "insert" && <BTreeVisualizer />}
      {tab === "delete" && <BTreeDeleteVisualizer />}
      {tab === "full" && <BTreeLecture8FullDelete />}
    </div>
  );
}
