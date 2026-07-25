"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Send } from "lucide-react";

const WEBSITE_TYPES = [
  "쇼핑몰 / 스토어",
  "병원·가게·학원 홈페이지",
  "랜딩페이지 / 사업 서비스",
  "개인 프로필 / 기타",
] as const;

const SMS_NUMBER = "01084992397";

function isMobileDevice() {
  if (typeof navigator === "undefined") return false;
  return /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);
}

export default function SmsInquiryForm() {
  const [clientName, setClientName] = useState("");
  const [contact, setContact] = useState("");
  const [websiteType, setWebsiteType] = useState<string>(WEBSITE_TYPES[0]);
  const [description, setDescription] = useState("");
  const [feedback, setFeedback] = useState<"copied" | "opened" | null>(null);
  const [error, setError] = useState("");

  const buildMessage = () =>
    `[웹 제작 견적 문의]\n• 성함/상호: ${clientName}\n• 연락처: ${contact}\n• 유형: ${websiteType}\n• 구상 내용: ${description}`;

  const handleSmsSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setFeedback(null);

    if (!clientName.trim() || !contact.trim() || !description.trim()) {
      setError("성함/상호, 연락처, 구상 내용을 모두 입력해 주세요.");
      return;
    }

    const message = buildMessage();
    const encodedMessage = encodeURIComponent(message);
    const smsUrl = `sms:${SMS_NUMBER}?body=${encodedMessage}`;

    if (isMobileDevice()) {
      window.location.href = smsUrl;
      setFeedback("opened");
      return;
    }

    try {
      await navigator.clipboard.writeText(message);
      setFeedback("copied");
      // Still attempt SMS deep-link for desktop apps that support it
      window.location.href = smsUrl;
    } catch {
      window.location.href = smsUrl;
      setFeedback("opened");
    }
  };

  return (
    <section id="inquiry" className="relative py-24 sm:py-28">
      <div className="glow-orb left-1/2 top-10 h-80 w-80 -translate-x-1/2 bg-sky-500/15" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
          >
            <p className="mb-3 text-sm font-semibold tracking-wider text-sky-400">
              SMS INQUIRY
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              1분 만에
              <br />
              견적 문의하기
            </h2>
            <p className="mt-4 max-w-md text-slate-400 leading-relaxed">
              아래 내용을 작성하시면 문자 앱이 열리며, 작성하신 문의 내용이 바로
              전송 준비됩니다. PC에서는 내용이 클립보드에 복사됩니다.
            </p>

            <div className="mt-8 space-y-3 text-sm text-slate-400">
              <p className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                복잡한 회원가입 없이 문자로 바로 상담
              </p>
              <p className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                원하는 웹 유형과 구상만 알려주시면 OK
              </p>
              <p className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                수신 번호: 010-8499-2397
              </p>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSmsSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="glass glow-ring rounded-3xl p-6 sm:p-8"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="clientName"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  성함 / 상호명
                </label>
                <input
                  id="clientName"
                  name="clientName"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="예: 홍길동 (미금역 식당 대표)"
                  className="input-field"
                  autoComplete="name"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  연락처 / 전화번호
                </label>
                <input
                  id="contact"
                  name="contact"
                  type="tel"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="예: 010-1234-5678"
                  className="input-field"
                  autoComplete="tel"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="websiteType"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  원하는 웹사이트 종류
                </label>
                <select
                  id="websiteType"
                  name="websiteType"
                  value={websiteType}
                  onChange={(e) => setWebsiteType(e.target.value)}
                  className="input-field appearance-none"
                >
                  {WEBSITE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  구상 중인 웹사이트 설명 및 요청사항
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="어떤 사이트인지, 필요 기능이나 원하시는 느낌을 자유롭게 적어주세요."
                  rows={5}
                  className="input-field resize-y min-h-[140px]"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="mt-4 text-sm text-rose-300" role="alert">
                {error}
              </p>
            )}

            <AnimatePresence mode="wait">
              {feedback && (
                <motion.p
                  key={feedback}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 text-sm text-emerald-300"
                >
                  {feedback === "copied" ? (
                    <>
                      <Copy className="h-4 w-4" />
                      문의 내용이 복사되었습니다. 문자 앱에서 붙여넣어 주세요.
                    </>
                  ) : (
                    <>
                      <Check className="h-4 w-4" />
                      문자 앱을 여는 중입니다…
                    </>
                  )}
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              className="btn-primary mt-6 flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-semibold text-slate-950"
            >
              <Send className="h-4 w-4" />
              SMS로 견적 문의 보내기
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
