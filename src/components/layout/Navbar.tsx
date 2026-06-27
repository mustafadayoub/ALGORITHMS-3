"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { courseModules } from "@/data/modules";

import { CourseLogoMark } from "@/components/layout/CourseLogoMark";
import { DeveloperCredit } from "@/components/layout/DeveloperCredit";

export function Navbar() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <nav className="glass-panel-strong mx-auto max-w-6xl rounded-2xl px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <CourseLogoMark size="sm" />
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-white">خوارزميات 3</p>
              <p className="text-[10px] text-slate-400">كل المحاضرات</p>
            </div>
          </Link>

          <DeveloperCredit variant="navbar" />

          <div className="flex flex-1 items-center justify-end gap-0.5 overflow-x-auto pb-0.5">
            <Link
              href="/"
              className={`shrink-0 rounded-lg px-2 py-1.5 text-xs transition-colors ${
                pathname === "/"
                  ? "bg-white/10 text-cyan-300"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              الرئيسية
            </Link>
            {courseModules.map((mod) => (
              <Link
                key={mod.id}
                href={`/trees/${mod.slug}`}
                title={mod.title}
                className={`shrink-0 rounded-lg px-2 py-1.5 text-xs transition-colors ${
                  pathname.includes(mod.slug)
                    ? "bg-white/10 text-cyan-300"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {mod.icon} {mod.title.split(" ").slice(-1)[0]}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
