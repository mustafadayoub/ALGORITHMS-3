"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { CppLectureChallenges } from "@/components/challenge/CppLectureChallenges";
import { examChallenges } from "@/data/cpp-challenges";
import { TraversalsVisualizer } from "@/components/modules/TraversalsVisualizer";
import { AvlVisualizer } from "@/components/visualizer/AvlVisualizer";
import { BTreeModuleVisualizer } from "@/components/visualizer/BTreeModuleVisualizer";

const SECTIONS = [
  {
    id: 1,
    title: "Binary Tree Traversals",
    titleAr: "اجتيازات الشجرة الثنائية",
    desc: "preorder, inorder, postorder",
    link: "/trees/traversals",
  },
  {
    id: 2,
    title: "B-Tree Properties",
    titleAr: "خصائص B-Tree + printTree",
    desc: "maxKeys, minKeys, Level Order",
    link: "/trees/btree",
  },
  {
    id: 3,
    title: "Tree Rotations",
    titleAr: "دورانات الشجرة",
    desc: "rightRotate, leftRotate",
    link: "/trees/avl",
  },
  {
    id: 4,
    title: "AVL Insert + Balance",
    titleAr: "إدراج AVL + التوازن",
    desc: "LL, RR, LR, RL",
    link: "/trees/avl",
  },
] as const;

export function ExamModuleContent() {
  const [section, setSection] = useState<number | null>(null);
  const [mInput, setMInput] = useState("3");

  const m = parseInt(mInput, 10) || 3;
  const props = {
    maxKeys: m - 1,
    minKeys: Math.ceil(m / 2) - 1,
    maxChildren: m,
    minChildren: Math.ceil(m / 2),
  };

  return (
    <div className="space-y-8">
      <div className="glass-panel rounded-2xl p-6">
        <h2 className="mb-2 text-xl font-bold text-white">📝 الامتحان العملي — Menu</h2>
        <p className="mb-6 text-sm text-slate-400">
          كما في PDF — 4 أقسام. اختر قسماً للتدريب التفاعلي أو أكمل الكود أدناه.
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSection(s.id)}
              className={`rounded-xl border p-4 text-right transition ${
                section === s.id
                  ? "border-indigo-500/50 bg-indigo-500/15"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20"
              }`}
            >
              <span className="text-xs text-indigo-400">القسم {s.id}</span>
              <p className="font-bold text-white">{s.titleAr}</p>
              <p className="text-xs text-slate-500">{s.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {section === 1 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h3 className="mb-3 text-lg font-bold text-white">القسم 1 — Traversals</h3>
          <TraversalsVisualizer />
        </motion.div>
      )}

      {section === 2 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h3 className="mb-3 text-lg font-bold text-white">القسم 2 — B-Tree</h3>
          <div className="mb-4 flex items-center gap-3">
            <label className="text-sm text-slate-400">رتبة m:</label>
            <input
              type="number"
              min={3}
              max={7}
              value={mInput}
              onChange={(e) => setMInput(e.target.value)}
              className="w-20 rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-center text-white"
            />
            <div className="flex flex-wrap gap-3 text-xs font-mono text-cyan-300">
              <span>maxKeys={props.maxKeys}</span>
              <span>minKeys={props.minKeys}</span>
              <span>maxChildren={props.maxChildren}</span>
              <span>minChildren={props.minChildren}</span>
            </div>
          </div>
          <BTreeModuleVisualizer />
        </motion.div>
      )}

      {section === 3 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h3 className="mb-3 text-lg font-bold text-white">القسم 3 — Rotations (مع AVL)</h3>
          <p className="mb-4 text-sm text-slate-400">
            rightRotate / leftRotate — راقب الدوران في presets LL و RR
          </p>
          <AvlVisualizer />
        </motion.div>
      )}

      {section === 4 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h3 className="mb-3 text-lg font-bold text-white">القسم 4 — AVL Insert</h3>
          <AvlVisualizer />
        </motion.div>
      )}

      <section>
        <h3 className="mb-4 text-lg font-bold text-white">أكمل الكود — 4 أقسام الامتحان</h3>
        <CppLectureChallenges challenges={examChallenges} />
      </section>

      <div className="flex flex-wrap gap-3 text-sm">
        {SECTIONS.map((s) => (
          <Link
            key={s.link}
            href={s.link}
            className="text-cyan-400 hover:underline"
          >
            ← مراجعة {s.titleAr}
          </Link>
        ))}
      </div>
    </div>
  );
}
