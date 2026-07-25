"use client";

import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mt-4 flex items-center justify-between rounded-2xl glass px-4 py-3 sm:px-6">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 font-[family-name:var(--font-display)] text-sm font-bold text-slate-950">
              E
              <span className="absolute inset-0 rounded-lg bg-sky-400/40 blur-md opacity-0 transition group-hover:opacity-100" />
            </span>
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-white">
              EMYR
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#services" className="transition hover:text-sky-300">
              서비스
            </a>
            <a href="#process" className="transition hover:text-sky-300">
              진행 방식
            </a>
            <a href="#inquiry" className="transition hover:text-sky-300">
              견적 문의
            </a>
          </nav>

          <a
            href="#inquiry"
            className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-3.5 py-2 text-sm font-medium text-sky-300 ring-1 ring-sky-400/25 transition hover:bg-sky-400/10 hover:text-sky-200"
          >
            <MessageSquare className="h-4 w-4" />
            <span className="hidden sm:inline">견적 문의</span>
          </a>
        </div>
      </div>
    </motion.header>
  );
}
