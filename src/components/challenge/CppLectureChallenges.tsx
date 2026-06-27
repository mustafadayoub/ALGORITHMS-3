"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import type { CppChallenge } from "@/data/cpp-challenges";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-48 items-center justify-center text-slate-500">
      جاري تحميل المحرر...
    </div>
  ),
});

function ChallengeCard({ challenge }: { challenge: CppChallenge }) {
  const [code, setCode] = useState(challenge.template);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [hints, setHints] = useState<number[]>([]);

  const validate = () => {
    const missing = challenge.checks.filter((c) => !c.patterns.some((p) => p.test(code)));
    if (missing.length === 0) {
      setResult({ ok: true, msg: challenge.success });
      return;
    }
    setHints(missing.map((m) => m.id));
    setResult({
      ok: false,
      msg: `ناقص ${missing.length} جزء — اضغط «تلميح» أو راجع المحاضرة ${challenge.lectureNum}`,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-6 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
    >
      <div className="border-b border-white/10 px-5 py-4">
        <span className="text-xs text-amber-400/90">محاضرة {challenge.lectureNum} — C++</span>
        <h3 className="text-lg font-bold text-white">{challenge.title}</h3>
        <p className="mt-1 text-sm text-slate-400">{challenge.description}</p>
      </div>
      <div className="overflow-hidden rounded-b-xl" dir="ltr">
        <MonacoEditor
          height="220px"
          language="cpp"
          theme="vs-dark"
          value={code}
          onChange={(v) => setCode(v ?? "")}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            scrollBeyondLastLine: false,
            padding: { top: 12 },
          }}
        />
      </div>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-4">
        <button type="button" onClick={validate} className="btn-primary text-sm">
          تحقق ✓
        </button>
        <button
          type="button"
          onClick={() => {
            const next = challenge.checks.find((c) => !c.patterns.some((p) => p.test(code)));
            if (next) setHints([next.id]);
          }}
          className="btn-secondary text-sm"
        >
          تلميح
        </button>
      </div>
      {result && (
        <p
          className={`border-t border-white/10 px-5 py-3 text-sm ${
            result.ok ? "text-emerald-400" : "text-amber-300"
          }`}
        >
          {result.msg}
        </p>
      )}
      {hints.length > 0 && (
        <ul className="border-t border-white/10 px-5 py-3 text-xs text-slate-400">
          {challenge.checks
            .filter((c) => hints.includes(c.id))
            .map((c) => (
              <li key={c.id} className="font-mono text-cyan-300/80">
                💡 {c.hint}
              </li>
            ))}
        </ul>
      )}
    </motion.div>
  );
}

export function CppLectureChallenges({ challenges }: { challenges: CppChallenge[] }) {
  if (challenges.length === 0) return null;
  return (
    <div>
      <p className="mb-4 text-sm text-slate-400">
        أكواد C++ من ملفات PDF — أكمل الأجزاء الناقصة كما في محاضرات الدكتورة
      </p>
      {challenges.map((c) => (
        <ChallengeCard key={c.id} challenge={c} />
      ))}
    </div>
  );
}
