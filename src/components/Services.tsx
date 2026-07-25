"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Rocket,
  ShoppingBag,
  UserRound,
  type LucideIcon,
} from "lucide-react";

const services: {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
}[] = [
  {
    icon: ShoppingBag,
    title: "맞춤형 쇼핑몰 / 마켓",
    description: "결제, 장바구니, 상품 관리까지 운영에 필요한 기능을 구성합니다.",
    tags: ["결제", "장바구니", "상품 관리"],
  },
  {
    icon: Building2,
    title: "가게 / 병원 / 학원 전용 웹",
    description:
      "예약 시스템, 카카오맵 위치, 팝업 안내, 카톡 연동으로 방문 전환을 높입니다.",
    tags: ["예약", "카카오맵", "카톡 연동"],
  },
  {
    icon: Rocket,
    title: "랜딩페이지 / 사업 서비스",
    description:
      "아이디어 검증용 서비스 웹, 모바일 웹명함, 이벤트 페이지를 빠르게 런칭합니다.",
    tags: ["MVP", "웹명함", "이벤트"],
  },
  {
    icon: UserRound,
    title: "1인 브랜드 / 포트폴리오",
    description:
      "퍼스널 브랜딩 웹페이지와 갤러리로 나를 가장 잘 보여주는 온라인 공간을 만듭니다.",
    tags: ["브랜딩", "갤러리", "포트폴리오"],
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div className="glow-orb right-0 top-20 h-64 w-64 bg-indigo-500/15" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-3 text-sm font-semibold tracking-wider text-sky-400">
            WHAT WE BUILD
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            필요한 웹사이트를
            <br />
            목적에 맞게 설계합니다
          </h2>
          <p className="mt-4 text-slate-400">
            업종과 목표에 맞는 구조·디자인·기능을 한 번에 정리해 드립니다.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-5 sm:grid-cols-2"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={item}
                whileHover={{ y: -4 }}
                className="group glass glow-ring relative overflow-hidden rounded-3xl p-6 sm:p-7"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sky-400/0 blur-2xl transition duration-500 group-hover:bg-sky-400/15" />

                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400/20 to-indigo-500/20 text-sky-300 ring-1 ring-sky-400/20">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300 ring-1 ring-white/8"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
