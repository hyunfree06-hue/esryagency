"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      <div className="glow-orb -left-24 top-10 h-72 w-72 bg-sky-500/25" />
      <div className="glow-orb right-[-4rem] top-40 h-96 w-96 bg-indigo-500/20" />
      <div className="glow-orb bottom-10 left-1/3 h-64 w-64 bg-cyan-400/10" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 35%, black 20%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-sky-300 sm:text-sm">
            <Sparkles className="h-3.5 w-3.5" />
            1:1 FAST & HIGH-QUALITY WEB AGENCY
            <Zap className="h-3.5 w-3.5 text-indigo-300" />
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-[2.05rem] font-bold leading-[1.25] tracking-tight text-white sm:text-5xl sm:leading-[1.2] lg:text-6xl">
            구상 중이신 아이디어가 있으신가요?
            <br />
            <span className="text-sky-400">필요하신 모든 웹사이트</span>를
            <br className="hidden sm:block" /> 만들어 드립니다.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            쇼핑몰, 병원·가게 홈페이지, 브랜드 랜딩페이지, 사업용 서비스 웹까지.
            구상하고 계신 아이디어를 들려주시면 최적의 디자인과 기능으로 완성해
            드립니다.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#inquiry"
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-base font-semibold text-slate-950"
            >
              1분 만에 견적 문의하기
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-2xl px-6 py-3.5 text-base font-medium text-slate-300 ring-1 ring-white/10 transition hover:bg-white/5 hover:text-white"
            >
              제작 가능 범위 보기
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-400"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
              맞춤 디자인
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
              빠른 소통
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />
              모바일 최적화
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
