"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import type { CuratedExercise } from "@/data/lectures/curated/types";
import {
  buildTreeFromSpec,
  countInternal,
  countLeaves,
  countNodes,
  inorder,
  postorder,
  preorder,
} from "@/lib/trees/generic-tree";
import {
  GenericTreeVisualizer,
  TraversalDemo,
} from "@/components/visualizer/GenericTreeVisualizer";

export function CuratedExerciseCard({
  exercise,
  index,
}: {
  exercise: CuratedExercise;
  index: number;
}) {
  const tree = useMemo(
    () => (exercise.treeSpec ? buildTreeFromSpec(exercise.treeSpec) : null),
    [exercise.treeSpec]
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03 }}
      className="mb-6 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
    >
      <div className="border-b border-white/10 bg-gradient-to-l from-violet-500/10 to-transparent px-5 py-4">
        <span className="text-xs text-violet-400">
          محاضرة {exercise.lectureNum} — تمرين للامتحان
        </span>
        <h3 className="text-lg font-bold text-white">{exercise.title}</h3>
      </div>

      <div className="grid gap-0 lg:grid-cols-2">
        {/* السؤال */}
        <div className="border-b border-white/10 p-5 lg:border-b-0 lg:border-l">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">
            السؤال
          </p>
          {exercise.question.map((q) => (
            <p key={q.slice(0, 40)} className="mb-2 text-sm leading-relaxed text-slate-300">
              {q}
            </p>
          ))}

          {tree && (
            <div className="mt-4">
              {exercise.treeLabel && (
                <p className="mb-2 text-xs text-cyan-400">{exercise.treeLabel}</p>
              )}
              <GenericTreeVisualizer root={tree} />
              {exercise.id.includes("ex1") || exercise.title.includes("1") ? (
                <div className="mt-3">
                  <TraversalDemo root={tree} />
                </div>
              ) : null}
            </div>
          )}

          {exercise.notes?.map((n) => (
            <p key={n} className="mt-2 text-xs text-amber-300/90">
              💡 {n}
            </p>
          ))}

          {exercise.code && (
            <pre
              className="mt-4 overflow-x-auto rounded-xl bg-black/40 p-4 text-left text-xs text-emerald-200/90"
              dir="ltr"
            >
              {exercise.code.content}
            </pre>
          )}
        </div>

        {/* الحل */}
        <div className="bg-emerald-500/[0.04] p-5">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-emerald-400/90">
            الحل
          </p>
          <div className="space-y-2">
            {exercise.solution.map((line) => (
              <div
                key={line.text.slice(0, 50)}
                className={`rounded-lg px-3 py-2 text-sm ${
                  line.highlight
                    ? "bg-emerald-500/15 font-mono text-emerald-200"
                    : "text-slate-300"
                }`}
              >
                {line.label && (
                  <span className="ml-2 text-xs text-emerald-400">{line.label}</span>
                )}
                {line.text}
              </div>
            ))}
          </div>

          {tree && exercise.id === "l2-ex1" && (
            <div className="mt-4 space-y-1 font-mono text-xs text-slate-400">
              <p>تحقق: Preorder = {preorder(tree).join(" ")}</p>
              <p>تحقق: Inorder = {inorder(tree).join(" ")}</p>
              <p>تحقق: Postorder = {postorder(tree).join(" ")}</p>
            </div>
          )}

          {tree && exercise.id === "l2-ex2" && (
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-lg bg-white/5 p-2">
                <p className="text-slate-500">العقد</p>
                <p className="font-bold text-cyan-300">{countNodes(tree)}</p>
              </div>
              <div className="rounded-lg bg-white/5 p-2">
                <p className="text-slate-500">الأوراق</p>
                <p className="font-bold text-cyan-300">{countLeaves(tree)}</p>
              </div>
              <div className="rounded-lg bg-white/5 p-2">
                <p className="text-slate-500">داخلية</p>
                <p className="font-bold text-cyan-300">{countInternal(tree)}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function CuratedLectureSection({
  lectures,
}: {
  lectures: import("@/data/lectures/curated/types").CuratedLecture[];
}) {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">
          📋 تمارين الامتحان — محتوى كامل من PDF
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          كل تمرين مع الشجرة (إن وُجدت)، السؤال الكامل، والحلول المنفصلة — كما في
          محاضرات الدكتورة غادة صافي
        </p>
      </div>
      {lectures.map((lec) => (
        <section key={lec.id} className="mb-12">
          <h3 className="mb-5 flex items-center gap-3 text-xl font-bold text-white">
            <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-sm text-cyan-400">
              {lec.title}
            </span>
            <span className="text-sm font-normal text-slate-500">
              ({lec.exercises.length} تمرين)
            </span>
          </h3>
          {lec.exercises.map((ex, i) => (
            <CuratedExerciseCard key={ex.id} exercise={ex} index={i} />
          ))}
        </section>
      ))}
    </div>
  );
}
