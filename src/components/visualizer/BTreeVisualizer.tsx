"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

/** B-Tree مبسّط للعرض — m=3 كما في المحاضرة 7 */
interface BNode {
  keys: number[];
  children: BNode[];
  leaf: boolean;
}

const M = 3;

function insertInNode(node: BNode, key: number) {
  let i = node.keys.length - 1;
  while (i >= 0 && node.keys[i] > key) {
    node.keys[i + 1] = node.keys[i];
    i--;
  }
  node.keys[i + 1] = key;
}

function splitChild(parent: BNode, idx: number): string {
  const full = parent.children[idx];
  const mid = full.keys[1];
  const right: BNode = { keys: [full.keys[2]], children: [], leaf: full.leaf };
  full.keys = [full.keys[0]];
  parent.keys.splice(idx, 0, mid);
  parent.children.splice(idx + 1, 0, right);
  return `Split: middleKey ${mid} صعد للأب`;
}

function insertNonFull(node: BNode, key: number): string | null {
  if (node.leaf) {
    insertInNode(node, key);
    return null;
  }
  let i = 0;
  while (i < node.keys.length && key > node.keys[i]) i++;
  if (node.children[i].keys.length === M) {
    const msg = splitChild(node, i);
    if (key > node.keys[i]) i++;
    insertNonFull(node.children[i], key);
    return msg;
  }
  return insertNonFull(node.children[i], key);
}

function insert(root: BNode | null, key: number): { root: BNode; msg: string } {
  if (!root) {
    return { root: { keys: [key], children: [], leaf: true }, msg: `إدراج ${key} — جذر جديد` };
  }
  if (root.keys.length === M) {
    const newRoot: BNode = { keys: [], children: [root], leaf: false };
    splitChild(newRoot, 0);
    insertNonFull(newRoot, key);
    return { root: newRoot, msg: `إدراج ${key} — split الجذر` };
  }
  const splitMsg = insertNonFull(root, key);
  return { root, msg: splitMsg ?? `إدراج ${key} في ورقة` };
}

function flattenLevels(root: BNode | null): BNode[][] {
  if (!root) return [];
  const levels: BNode[][] = [[root]];
  let i = 0;
  while (i < levels.length) {
    const next: BNode[] = [];
    for (const n of levels[i]) {
      if (!n.leaf) next.push(...n.children);
    }
    if (next.length) levels.push(next);
    i++;
  }
  return levels;
}

const PRESET = [20, 10, 30, 5, 15, 25, 35, 12];

export function BTreeVisualizer() {
  const [stepIdx, setStepIdx] = useState(PRESET.length);

  const { tree, messages } = useMemo(() => {
    let root: BNode | null = null;
    const msgs: string[] = [];
    for (let i = 0; i < stepIdx; i++) {
      const r = insert(root, PRESET[i]);
      root = r.root;
      msgs.push(r.msg);
    }
    return { tree: root, messages: msgs };
  }, [stepIdx]);

  const levels = flattenLevels(tree);

  return (
    <div className="glass-panel rounded-2xl p-5 md:p-6">
      <div className="mb-4 grid grid-cols-2 gap-2 text-sm md:grid-cols-4">
        {[
          ["maxKeys", `${M - 1}`],
          ["minKeys", "0"],
          ["maxChildren", `${M}`],
          ["minKeys (non-root)", "⌈m/2⌉−1"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-white/5 px-3 py-2 text-center">
            <p className="text-xs text-slate-500">{k}</p>
            <p className="font-mono font-bold text-cyan-300">{v}</p>
          </div>
        ))}
      </div>

      <p className="mb-3 text-sm text-slate-400">
        إدراج m=3: {PRESET.join(", ")} — كما في المحاضرة 7
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
        >
          ← خطوة
        </button>
        <button
          type="button"
          className="btn-primary text-sm"
          onClick={() => setStepIdx((s) => Math.min(PRESET.length, s + 1))}
        >
          خطوة →
        </button>
        <button type="button" className="btn-secondary text-sm" onClick={() => setStepIdx(0)}>
          إعادة
        </button>
        <button
          type="button"
          className="btn-secondary text-sm"
          onClick={() => setStepIdx(PRESET.length)}
        >
          الكل
        </button>
      </div>

      {messages[stepIdx - 1] && (
        <motion.p
          key={stepIdx}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4 rounded-lg bg-amber-500/10 px-4 py-2 text-sm text-amber-200"
        >
          {messages[stepIdx - 1]}
        </motion.p>
      )}

      <div className="min-h-[200px] space-y-6">
        {levels.map((level, li) => (
          <div key={li} className="text-center">
            <p className="mb-2 text-xs text-slate-500">Level {li}</p>
            <div className="flex flex-wrap justify-center gap-3">
              {level.map((node, ni) => (
                <div
                  key={`${li}-${ni}`}
                  className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 font-mono text-sm text-cyan-100"
                >
                  [{node.keys.join(" | ")}]
                </div>
              ))}
            </div>
          </div>
        ))}
        {levels.length === 0 && (
          <p className="text-center text-slate-500">اضغط «خطوة →» لبدء الإدراج</p>
        )}
      </div>
    </div>
  );
}
