"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TreeVisualizer } from "@/components/visualizer/TreeVisualizer";
import { lecture1Exercises } from "@/data/bst-lecture";
import {
  buildBstFromValues,
  generateDeleteSteps,
  generateInsertSteps,
  generateSearchSteps,
  getTreeStats,
  inorderValues,
  postorderValues,
  preorderValues,
  type BstStep,
  type TreeNode,
} from "@/lib/algorithms/bst";

const PRESETS = [
  {
    label: "تمرين 1 — المحاضرة",
    values: [40, 20, 60, 10, 30, 50, 70],
    hint: "جرّب: إدراج 55، حذف 20، بحث 45",
  },
  {
    label: "تمرين 2 — المحاضرة",
    values: [45, 25, 65, 15, 35, 55, 75, 10, 20, 30, 40],
    hint: "جرّب: إدراج 50، حذف 25، بحث 60",
  },
  {
    label: "تمرين 3 — المحاضرة",
    values: [50, 30, 70, 20, 40, 60, 80, 35, 45, 65],
    hint: "جرّب: إدراج 32 و75، حذف 35 و70",
  },
  { label: "شجرة فارغة", values: [], hint: "" },
];

type Mode = "insert" | "search" | "delete";

export function BstVisualizer() {
  const [values, setValues] = useState<number[]>([40, 20, 60, 10, 30, 50, 70]);
  const [tree, setTree] = useState<TreeNode | null>(() =>
    buildBstFromValues([40, 20, 60, 10, 30, 50, 70])
  );
  const [inputValue, setInputValue] = useState("55");
  const [mode, setMode] = useState<Mode>("insert");
  const [steps, setSteps] = useState<BstStep[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(900);
  const [presetHint, setPresetHint] = useState(PRESETS[0].hint);
  const [activeExercise, setActiveExercise] = useState<string | null>("ex1");
  const [exerciseStepIdx, setExerciseStepIdx] = useState(0);

  const currentStep = steps[stepIndex] ?? null;
  const displayTree = currentStep?.tree ?? tree;

  const stats = useMemo(() => getTreeStats(displayTree), [displayTree]);
  const inorder = useMemo(() => inorderValues(displayTree), [displayTree]);
  const preorder = useMemo(() => preorderValues(displayTree), [displayTree]);
  const postorder = useMemo(() => postorderValues(displayTree), [displayTree]);

  const activeEx = lecture1Exercises.find((e) => e.id === activeExercise);

  const resetPlayback = useCallback((newSteps: BstStep[]) => {
    setSteps(newSteps);
    setStepIndex(0);
    setPlaying(newSteps.length > 1);
  }, []);

  const applyFinalStep = useCallback(() => {
    if (steps.length === 0) return;
    const last = steps[steps.length - 1];
    if (last.tree) {
      setTree(last.tree);
      setValues(inorderValues(last.tree));
    }
  }, [steps]);

  const runOperation = useCallback(() => {
    const num = parseInt(inputValue, 10);
    if (Number.isNaN(num)) return;

    if (mode === "insert") {
      if (values.includes(num)) {
        resetPlayback(generateSearchSteps(tree, num));
        return;
      }
      resetPlayback(generateInsertSteps(tree, num));
    } else if (mode === "search") {
      resetPlayback(generateSearchSteps(tree, num));
    } else {
      resetPlayback(generateDeleteSteps(tree, num));
    }
  }, [inputValue, mode, resetPlayback, tree, values]);

  useEffect(() => {
    if (!playing || steps.length === 0) return;
    if (stepIndex >= steps.length - 1) {
      setPlaying(false);
      applyFinalStep();
      return;
    }
    const timer = setTimeout(() => setStepIndex((i) => i + 1), speed);
    return () => clearTimeout(timer);
  }, [playing, stepIndex, steps, speed, applyFinalStep]);

  const handlePreset = (preset: (typeof PRESETS)[0]) => {
    setValues(preset.values);
    setTree(buildBstFromValues(preset.values));
    setSteps([]);
    setStepIndex(0);
    setPlaying(false);
    setPresetHint(preset.hint);
    const ex = lecture1Exercises.find(
      (e) => JSON.stringify(e.values) === JSON.stringify(preset.values)
    );
    setActiveExercise(ex?.id ?? null);
    setExerciseStepIdx(0);
  };

  const runExerciseStep = (exId: string, stepIdx: number) => {
    const ex = lecture1Exercises.find((e) => e.id === exId);
    if (!ex) return;
    const step = ex.steps[stepIdx];
    if (!step) return;

    setActiveExercise(exId);
    setExerciseStepIdx(stepIdx);

    if (step.action === "insert" && step.value === 0) {
      handlePreset({ label: ex.title, values: ex.values, hint: "" });
      return;
    }

    setInputValue(String(step.value));
    setMode(step.action);
    const num = step.value;

    if (step.action === "insert") {
      if (!values.includes(num)) {
        resetPlayback(generateInsertSteps(tree, num));
      }
    } else if (step.action === "search") {
      resetPlayback(generateSearchSteps(tree, num));
    } else {
      resetPlayback(generateDeleteSteps(tree, num));
    }
  };

  const stepForward = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      applyFinalStep();
    }
  };

  return (
    <div className="space-y-5">
      {/* Guided exercises from lecture */}
      <div className="glass-panel rounded-2xl p-5">
        <h3 className="mb-3 text-sm font-bold text-white">
          تمارين المحاضرة 1 — خطوة بخطوة
        </h3>
        <div className="mb-3 flex flex-wrap gap-2">
          {lecture1Exercises.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => {
                setActiveExercise(ex.id);
                setExerciseStepIdx(0);
                handlePreset({
                  label: ex.title,
                  values: ex.values,
                  hint: "",
                });
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                activeExercise === ex.id
                  ? "bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {ex.title}
            </button>
          ))}
        </div>
        {activeEx && (
          <div className="flex flex-wrap gap-2">
            {activeEx.steps.map((step, i) => (
              <button
                key={step.label}
                type="button"
                onClick={() => runExerciseStep(activeEx.id, i)}
                className={`btn-secondary text-xs ${
                  exerciseStepIdx === i ? "ring-1 ring-cyan-500/50" : ""
                }`}
              >
                {i + 1}. {step.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="glass-panel rounded-2xl p-5">
        <div className="mb-4 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => handlePreset(p)}
              className="btn-secondary text-xs"
            >
              {p.label}
            </button>
          ))}
        </div>
        {presetHint && (
          <p className="mb-3 text-xs text-amber-300/90">💡 {presetHint}</p>
        )}

        <div className="mb-4 flex flex-wrap gap-2">
          {(
            [
              ["insert", "إدراج Insert"],
              ["search", "بحث Search"],
              ["delete", "حذف Delete"],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                mode === m
                  ? "bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label className="mb-1 block text-xs text-slate-400">القيمة</label>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-28 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white outline-none focus:border-cyan-500/50"
            />
          </div>
          <button type="button" onClick={runOperation} className="btn-primary">
            تنفيذ
          </button>
          {steps.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="btn-secondary"
              >
                {playing ? "⏸ إيقاف" : "▶ تشغيل"}
              </button>
              <button type="button" onClick={stepForward} className="btn-secondary">
                ⏭ خطوة
              </button>
              <button
                type="button"
                onClick={() => {
                  setStepIndex(0);
                  setPlaying(false);
                }}
                className="btn-secondary"
              >
                ↺ إعادة
              </button>
            </>
          )}
          <div className="mr-auto flex items-center gap-2">
            <label className="text-xs text-slate-400">السرعة</label>
            <input
              type="range"
              min={300}
              max={1500}
              step={100}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-24"
            />
          </div>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-5">
        <TreeVisualizer
          tree={displayTree}
          highlightId={currentStep?.highlightId}
          pathIds={currentStep?.path}
        />

        <AnimatePresence mode="wait">
          {currentStep && (
            <motion.div
              key={stepIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 rounded-xl border border-cyan-500/20 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-100"
            >
              <span className="ml-2 text-xs text-cyan-400/70">
                خطوة {stepIndex + 1}/{steps.length}
              </span>
              {currentStep.message}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tree statistics from lecture */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "عدد العقد Nodes", value: stats.nodeCount },
            { label: "عدد الورقات Leaves", value: stats.leafCount },
            { label: "ارتفاع Height", value: stats.height },
            {
              label: "الورقات",
              value: stats.leaves.join("، ") || "—",
              small: true,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2"
            >
              <p className="text-xs text-slate-500">{item.label}</p>
              <p
                className={`font-mono font-semibold text-cyan-300 ${item.small ? "text-sm" : "text-lg"}`}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {inorder.length > 0 && (
          <div className="mt-4 space-y-2 text-sm">
            <p className="text-slate-400">
              <span className="text-slate-300">Inorder</span>{" "}
              <span className="font-mono text-cyan-300">{inorder.join(" ")}</span>
            </p>
            <p className="text-slate-400">
              <span className="text-slate-300">Preorder</span>{" "}
              <span className="font-mono text-violet-300">{preorder.join(" ")}</span>
            </p>
            <p className="text-slate-400">
              <span className="text-slate-300">Postorder</span>{" "}
              <span className="font-mono text-emerald-300">{postorder.join(" ")}</span>
            </p>
          </div>
        )}
      </div>

      {/* Solution panels for active exercise */}
      {activeEx && (
        <div className="glass-panel rounded-2xl p-5">
          <h3 className="mb-3 font-bold text-white">
            حل {activeEx.title} (من المحاضرة)
          </h3>
          <div className="prose-ar text-sm">
            {activeEx.solution.inorder && (
              <p>
                <strong>Inorder:</strong> {activeEx.solution.inorder}
              </p>
            )}
            {activeEx.solution.leaves && (
              <p>
                <strong>الورقات:</strong> {activeEx.solution.leaves.join("، ")} —{" "}
                العدد = {activeEx.solution.leafCount}
              </p>
            )}
            {activeEx.solution.height !== undefined && (
              <p>
                <strong>الارتفاع:</strong> {activeEx.solution.height}
              </p>
            )}
            {activeEx.solution.nodeCount !== undefined && (
              <p>
                <strong>عدد العود:</strong> {activeEx.solution.nodeCount}
              </p>
            )}
            {activeEx.solution.searchPaths?.map((sp) => (
              <p key={sp.value}>
                <strong>بحث {sp.value}:</strong> {sp.path} —{" "}
                {sp.found ? "موجود ✓" : "غير موجود ✗"}
              </p>
            ))}
            {activeEx.solution.deleteCases?.map((dc) => (
              <p key={dc.value}>
                <strong>حذف {dc.value}:</strong> {dc.case}
              </p>
            ))}
            {activeEx.solution.successor && (
              <p>
                <strong>Inorder Successor لـ {activeEx.solution.successor.node}:</strong>{" "}
                {activeEx.solution.successor.value}
              </p>
            )}
            {activeEx.solution.predecessor && (
              <p>
                <strong>Inorder Predecessor لـ {activeEx.solution.predecessor.node}:</strong>{" "}
                {activeEx.solution.predecessor.value}
              </p>
            )}
            {activeEx.solution.traversals && (
              <div className="mt-2 space-y-1 font-mono text-xs text-slate-300">
                <p>Pre: {activeEx.solution.traversals.pre}</p>
                <p>In: {activeEx.solution.traversals.in}</p>
                <p>Post: {activeEx.solution.traversals.post}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
