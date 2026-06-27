"use client";

import { motion } from "framer-motion";
import type { ContentBlock } from "@/data/lectures/types";

function CodeBlock({ title, code, language }: { title: string; code: string; language: string }) {
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-white/10">
      {title && (
        <div className="border-b border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-cyan-400">
          {title}
        </div>
      )}
      <pre className="overflow-x-auto bg-black/40 p-4 text-left text-sm leading-relaxed text-emerald-200/90" dir="ltr">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function ContentBlockRenderer({ block, index }: { block: ContentBlock; index: number }) {
  switch (block.type) {
    case "heading":
      if (block.level === 2)
        return <h2 className="mb-3 mt-8 text-xl font-bold text-white">{block.text}</h2>;
      if (block.level === 3)
        return <h3 className="mb-2 mt-6 text-lg font-semibold text-cyan-100">{block.text}</h3>;
      return <h4 className="mb-2 mt-4 font-medium text-slate-200">{block.text}</h4>;

    case "paragraph":
      return <p className="mb-3 leading-relaxed text-slate-300">{block.text}</p>;

    case "formula":
      return (
        <div className="my-4 rounded-xl border border-cyan-500/20 bg-cyan-500/10 px-4 py-3 text-center font-mono text-lg text-cyan-200">
          {block.text}
        </div>
      );

    case "list":
      return (
        <ul className="mb-4 list-disc space-y-1 pr-6 text-slate-300">
          {block.items.map((item) => (
            <li key={item.slice(0, 40)}>{item}</li>
          ))}
        </ul>
      );

    case "table":
      return (
        <div className="my-4 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                {block.headers.map((h) => (
                  <th key={h} className="px-4 py-2 text-right text-slate-400">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri} className="border-b border-white/5">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-2 text-slate-300">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "exercise":
      return (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.02 }}
          className="my-5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
        >
          <div className="border-b border-white/10 bg-gradient-to-l from-cyan-500/10 to-transparent px-5 py-3">
            <span className="text-xs text-cyan-400">تمرين</span>
            <h3 className="font-bold text-white">{block.title}</h3>
          </div>
          <div className="grid gap-0 md:grid-cols-2">
            <div className="border-b border-white/10 p-5 md:border-b-0 md:border-l">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                المطلوب
              </p>
              {block.body.map((line) => (
                <p key={line.slice(0, 50)} className="mb-2 text-sm leading-relaxed text-slate-300">
                  {line.startsWith("•") ? line : line}
                </p>
              ))}
            </div>
            <div className="bg-emerald-500/5 p-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-400/80">
                الحل
              </p>
              {block.solution.length === 0 ? (
                <p className="text-sm text-slate-500">—</p>
              ) : (
                block.solution.map((line) => (
                  <p
                    key={line.slice(0, 50)}
                    className="mb-2 text-sm leading-relaxed text-slate-300"
                  >
                    {line}
                  </p>
                ))
              )}
            </div>
          </div>
        </motion.div>
      );

    case "code":
      return <CodeBlock title={block.title} code={block.code} language={block.language} />;

    case "note":
      return (
        <div
          className={`my-4 rounded-xl border px-4 py-3 text-sm ${
            block.variant === "warning"
              ? "border-amber-500/30 bg-amber-500/10 text-amber-100"
              : block.variant === "success"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-100"
                : "border-cyan-500/30 bg-cyan-500/10 text-cyan-100"
          }`}
        >
          {block.text}
        </div>
      );

    default:
      return null;
  }
}
