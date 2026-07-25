import type { Metadata } from "next";
import { Outfit, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EMYR | 1:1 Fast & High-Quality Web Agency",
  description:
    "구상 중이신 아이디어가 있으신가요? 쇼핑몰, 병원·가게 홈페이지, 랜딩페이지, 사업용 서비스까지 — 상상하시는 모든 웹사이트를 작동하는 현실로 만들어 드립니다.",
  keywords: [
    "웹사이트 제작",
    "홈페이지 제작",
    "쇼핑몰 제작",
    "랜딩페이지",
    "웹 에이전시",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${outfit.variable} ${notoSansKr.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
