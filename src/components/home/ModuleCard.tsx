"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { CourseModule } from "@/data/modules";

interface ModuleCardProps {
  module: CourseModule;
  index: number;
}

export function ModuleCard({ module, index }: ModuleCardProps) {
  const content = (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.45 }}
      className={`glass-panel group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 ${
        module.available
          ? "hover:-translate-y-1 hover:border-cyan-500/30 hover:shadow-cyan-500/10"
          : "opacity-70"
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${module.color} opacity-0 transition-opacity group-hover:opacity-100`}
      />
      <div className="relative">
        <div className="mb-4 flex items-start justify-between">
          <span className="text-3xl">{module.icon}</span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">
            {module.lecture}
          </span>
        </div>
        <h3 className="mb-1 text-lg font-bold text-white">{module.title}</h3>
        <p className="mb-3 text-xs text-cyan-400/80">{module.subtitle}</p>
        <p className="mb-4 text-sm leading-relaxed text-slate-400">
          {module.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {module.topics.slice(0, 4).map((topic) => (
            <span
              key={topic}
              className="rounded-lg bg-white/5 px-2 py-1 text-xs text-slate-300"
            >
              {topic}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between">
          {module.available ? (
            <span className="text-sm font-medium text-cyan-400 group-hover:text-cyan-300">
              ابدأ التعلم ←
            </span>
          ) : (
            <span className="text-sm text-slate-500">قريباً</span>
          )}
        </div>
      </div>
    </motion.article>
  );

  if (module.available) {
    return <Link href={`/trees/${module.slug}`}>{content}</Link>;
  }

  return content;
}
