"use client";

import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import type { CourseModule } from "@/data/modules";

export interface ModuleTab {
  id: string;
  label: string;
}

interface Props {
  module: CourseModule;
  tabs: ModuleTab[];
  examCount?: number;
  children: React.ReactNode;
}

export function LectureModuleShell({ module, tabs, examCount, children }: Props) {
  return (
    <PageShell>
      <nav className="mb-6 text-sm text-slate-500">
        <Link href="/" className="hover:text-cyan-400">
          الرئيسية
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">{module.title}</span>
      </nav>

      <header className="mb-8">
        <span className="text-sm text-cyan-400">{module.lecture}</span>
        <h1 className="mt-1 text-3xl font-bold text-white">{module.title}</h1>
        <p className="mt-2 max-w-3xl text-slate-400">{module.subtitle}</p>
        <p className="mt-2 text-sm text-slate-500">{module.description}</p>
        {examCount != null && examCount > 0 && (
          <p className="mt-3 text-sm text-emerald-400/90">
            {examCount} تمرين من PDF — أسئلة وحلول منفصلة كما في محاضرات د. غادة صافي
          </p>
        )}
      </header>

      <nav className="glass-panel sticky top-16 z-20 mb-8 flex flex-wrap gap-2 rounded-2xl p-3 backdrop-blur-xl">
        {tabs.map((tab) => (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            className="rounded-lg px-4 py-2 text-sm text-slate-400 transition hover:bg-white/10 hover:text-cyan-300"
          >
            {tab.label}
          </a>
        ))}
      </nav>

      {children}
    </PageShell>
  );
}
