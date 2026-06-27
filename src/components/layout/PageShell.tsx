"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { DeveloperCredit } from "@/components/layout/DeveloperCredit";
export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 text-center text-sm text-slate-500">
      <DeveloperCredit variant="footer" />
      <p className="mt-6">منصة خوارزميات 3 — خوارزميات وبنى معطيات 3</p>
      <p className="mt-1 text-xs">جامعة الشمال الخاصة · كلية الهندسة المعلوماتية</p>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-mesh min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-28">{children}</main>
      <Footer />

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="fixed bottom-5 left-5 z-40 hidden sm:block"
      >
        <DeveloperCredit variant="compact" />
      </motion.div>
    </div>
  );
}
