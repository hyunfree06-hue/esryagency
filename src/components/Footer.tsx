import { MessageSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
            EMYR
          </p>
          <p className="mt-1 text-sm text-slate-500">
            상상하시는 모든 웹사이트를 작동하는 현실로.
          </p>
        </div>

        <a
          href="#inquiry"
          className="inline-flex items-center gap-2 rounded-xl bg-sky-400/10 px-4 py-2.5 text-sm font-medium text-sky-300 ring-1 ring-sky-400/20 transition hover:bg-sky-400/15"
        >
          <MessageSquare className="h-4 w-4" />
          견적 문의하기
        </a>
      </div>

      <p className="mt-8 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} EMYR. All rights reserved.
      </p>
    </footer>
  );
}
