"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CourseLogoMark } from "@/components/layout/CourseLogoMark";
import { DeveloperCredit } from "@/components/layout/DeveloperCredit";
import { PageShell } from "@/components/layout/PageShell";
import { ModuleCard } from "@/components/home/ModuleCard";
import { courseModules } from "@/data/modules";

export default function HomePage() {
  return (
    <PageShell>
      <section className="mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-300">
            خوارزميات وبنى معطيات 3 · عملي
          </span>

          <DeveloperCredit variant="hero" />

          <div className="mb-6 flex items-center justify-center gap-3">
            <CourseLogoMark size="lg" />
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              <span className="text-gradient">خوارزميات 3</span>
            </h1>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/trees/bst" className="btn-primary text-base">
              ابدأ بـ BST ←
            </Link>
            <a href="#modules" className="btn-secondary text-base">
              استكشف الوحدات
            </a>
          </div>
        </motion.div>
      </section>

      <section className="mb-16 grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Visualizers تفاعلية",
            desc: "شاهد الإدراج والحذف والدورانات خطوة بخطوة على الشجرة",
            icon: "🎬",
          },
          {
            title: "شرح نظري عربي",
            desc: "مفاهيم BF و Split و Underflow مشروحة بوضوح",
            icon: "📖",
          },
          {
            title: "أكمل الكود",
            desc: "تحديات C++ مع تحقق فوري وتلميحات",
            icon: "💻",
          },
        ].map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="glass-panel rounded-2xl p-5 text-center"
          >
            <span className="text-2xl">{f.icon}</span>
            <h3 className="mt-3 font-bold text-white">{f.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      <section id="modules" className="mb-8">
        <h2 className="mb-2 text-2xl font-bold text-white">وحدات المقرر</h2>
        <p className="mb-8 text-slate-400">
          {courseModules.length} وحدات مبنية على محاضرات العملي والامتحان
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courseModules.map((mod, i) => (
            <ModuleCard key={mod.id} module={mod} index={i} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
