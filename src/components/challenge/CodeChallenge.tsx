"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-64 items-center justify-center text-slate-500">
      جاري تحميل المحرر...
    </div>
  ),
});

const CHALLENGES = {
  insert: {
    title: "تحدي 1: دالة الإدراج insert",
    template: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int x) : data(x), left(nullptr), right(nullptr) {}
};

Node* insert(Node* root, int key) {
    // TODO 1: حالة الشجرة الفارغة

    // TODO 2: الإدراج في الفرع الأيسر

    // TODO 3: الإدراج في الفرع الأيمن

    return root;
}`,
    checks: [
      {
        id: 1,
        hint: "if (root == nullptr) return new Node(key);",
        patterns: [
          /if\s*\(\s*!?\s*root\s*(==|=)\s*(nullptr|null|NULL|0)\s*\)\s*return\s+new\s+Node\s*\(\s*key\s*\)/i,
        ],
      },
      {
        id: 2,
        hint: "if (key < root->data) root->left = insert(root->left, key);",
        patterns: [
          /if\s*\(\s*key\s*<\s*root\s*->\s*data\s*\)\s*root\s*->\s*left\s*=\s*insert\s*\(\s*root\s*->\s*left\s*,\s*key\s*\)/i,
          /else\s+if\s*\(\s*key\s*<\s*root\s*->\s*data\s*\)\s*root\s*->\s*left\s*=\s*insert/i,
        ],
      },
      {
        id: 3,
        hint: "else if (key > root->data) root->right = insert(root->right, key);",
        patterns: [
          /else\s+if\s*\(\s*key\s*>\s*root\s*->\s*data\s*\)\s*root\s*->\s*right\s*=\s*insert/i,
          /if\s*\(\s*key\s*>\s*root\s*->\s*data\s*\)\s*root\s*->\s*right\s*=\s*insert/i,
        ],
      },
    ],
    success: "Inorder المتوقع: 10 20 30 40 50 60 70",
  },
  delete: {
    title: "تحدي 2: دالة الحذف delete (حالة ابنين)",
    template: `Node* deleteNode(Node* root, int key) {
    if (root == nullptr) return root;

    if (key < root->data)
        root->left = deleteNode(root->left, key);
    else if (key > root->data)
        root->right = deleteNode(root->right, key);
    else {
        // TODO 4: حالة ورقة (بدون أبناء)

        // TODO 5: حالة ابن واحد فقط

        // TODO 6: حالة ابنين — Inorder Successor
        // int succ = minValue(root->right);
        // root->data = succ;
        // root->right = deleteNode(root->right, succ);
    }
    return root;
}`,
    checks: [
      {
        id: 4,
        hint: "if (!root->left && !root->right) return nullptr;",
        patterns: [
          /if\s*\(\s*!?\s*root\s*->\s*left\s*&&\s*!?\s*root\s*->\s*right\s*\)\s*return\s+(nullptr|null|NULL|0)/i,
        ],
      },
      {
        id: 5,
        hint: "else if (!root->left) return root->right; else if (!root->right) return root->left;",
        patterns: [
          /if\s*\(\s*!?\s*root\s*->\s*left\s*\)\s*return\s+root\s*->\s*right/i,
          /if\s*\(\s*!?\s*root\s*->\s*right\s*\)\s*return\s+root\s*->\s*left/i,
        ],
      },
      {
        id: 6,
        hint: "استبدل بقيمة Successor ثم احذفها من اليمين",
        patterns: [
          /root\s*->\s*data\s*=\s*\w+/i,
          /deleteNode\s*\(\s*root\s*->\s*right/i,
          /minValue|successor|Inorder/i,
        ],
      },
    ],
    success: "حذف 20 من تمرين المحاضرة: استبدل بـ 30 (Successor) ثم احذف 30",
  },
  inorder: {
    title: "تحدي 3: اجتياز Inorder",
    template: `void inorder(Node* root) {
    // TODO 7: أكمل ترتيب Inorder
    // يسار → جذر → يمين
}`,
    checks: [
      {
        id: 7,
        hint: "if (!root) return; inorder(root->left); cout << root->data; inorder(root->right);",
        patterns: [
          /inorder\s*\(\s*root\s*->\s*left\s*\)/i,
          /cout\s*<<\s*root\s*->\s*data/i,
          /inorder\s*\(\s*root\s*->\s*right\s*\)/i,
        ],
      },
    ],
    success: "Inorder يعطي القيم مرتبة تصاعدياً في BST",
  },
};

type ChallengeKey = keyof typeof CHALLENGES;

export function CodeChallenge() {
  const [active, setActive] = useState<ChallengeKey>("insert");
  const challenge = CHALLENGES[active];
  const [code, setCode] = useState(challenge.template);
  const [result, setResult] = useState<{ ok: boolean; messages: string[] } | null>(
    null
  );

  const switchChallenge = (key: ChallengeKey) => {
    setActive(key);
    setCode(CHALLENGES[key].template);
    setResult(null);
  };

  const validate = () => {
    const compact = code.replace(/\s+/g, " ");
    const messages: string[] = [];
    let ok = true;

    for (const check of challenge.checks) {
      let passed = false;

      if (check.id === 5) {
        passed =
          /!?\s*root\s*->\s*left\s*\)\s*return\s+root\s*->\s*right/i.test(code) &&
          /!?\s*root\s*->\s*right\s*\)\s*return\s+root\s*->\s*left/i.test(code);
      } else if (check.id === 6) {
        passed =
          /root\s*->\s*data\s*=/.test(code) &&
          /deleteNode\s*\(\s*root\s*->\s*right|minValue|successor/i.test(code);
      } else if (check.id === 7) {
        passed = check.patterns.every((p) => p.test(compact) || p.test(code));
      } else {
        passed = check.patterns.some((p) => p.test(compact) || p.test(code));
      }

      if (passed) {
        messages.push(`✅ TODO ${check.id}: صحيح`);
      } else {
        ok = false;
        messages.push(`❌ TODO ${check.id}: — ${check.hint}`);
      }
    }

    if (ok) messages.push(`🎉 ${challenge.success}`);

    setResult({ ok, messages });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(CHALLENGES) as ChallengeKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => switchChallenge(key)}
            className={`rounded-xl px-3 py-1.5 text-xs font-medium ${
              active === key
                ? "bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40"
                : "bg-white/5 text-slate-400"
            }`}
          >
            {CHALLENGES[key].title}
          </button>
        ))}
      </div>

      <p className="text-sm text-slate-400">{challenge.title}</p>

      <div className="overflow-hidden rounded-xl border border-white/10">
        <MonacoEditor
          height="360px"
          language="cpp"
          theme="vs-dark"
          value={code}
          onChange={(v) => setCode(v ?? "")}
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            padding: { top: 16 },
          }}
        />
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={validate} className="btn-primary">
          تحقق من الإجابة
        </button>
        <button
          type="button"
          onClick={() => {
            setCode(challenge.template);
            setResult(null);
          }}
          className="btn-secondary"
        >
          إعادة تعيين
        </button>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-xl border p-4 ${
            result.ok
              ? "border-emerald-500/30 bg-emerald-500/10"
              : "border-amber-500/30 bg-amber-500/10"
          }`}
        >
          <ul className="space-y-2 text-sm text-slate-200">
            {result.messages.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
}
