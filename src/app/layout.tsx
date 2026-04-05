import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "NEANDER | 1분기 KPI 현황 보고",
  description: "악센트 아이디 1분기 KPI 현황 및 2분기 목표",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body
        className={`${notoSansKR.className} h-full overflow-hidden bg-neutral-950`}
      >
        {children}
      </body>
    </html>
  );
}
