import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "チェンジシリーズ | 変えられるルアー、変わる釣果",
  description:
    "シンカーや接続位置を変えることで、飛距離・沈み方・アクションまで変化。淡水も海水もまたいで魚を連れてくる、チェンジシリーズ。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full bg-[#111111] text-[#f5f0eb]">{children}</body>
    </html>
  );
}
