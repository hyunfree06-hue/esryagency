"use client";

import { motion } from "framer-motion";
import { MessageCircle, Palette, Rocket } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    step: "01",
    title: "아이디어 공유",
    description: "원하는 웹사이트 종류와 구상 내용을 1분 만에 알려주세요.",
  },
  {
    icon: Palette,
    step: "02",
    title: "맞춤 설계",
    description: "목적에 맞는 디자인 방향과 필수 기능을 함께 정리합니다.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "제작 & 런칭",
    description: "피드백을 반영해 완성하고, 바로 운영 가능한 상태로 전달합니다.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold tracking-wider text-sky-400">
            PROCESS
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            간단한 3단계로 시작하세요
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass relative rounded-3xl p-6 text-center"
              >
                <span className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.2em] text-indigo-300">
                  STEP {step.step}
                </span>
                <div className="mx-auto my-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-300 ring-1 ring-sky-400/20">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
