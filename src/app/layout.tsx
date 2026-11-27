import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "红楼梦情绪地景图 · Dream of the Red Chamber Emotional Landscape",
  description:
    "用空间视角阅读《红楼梦》（Hongloumeng / Story of the Stone）：探索120回大观园与贾府世界中的章节热力、人物轨迹、地点意象、情感流动与D3人物关系图谱。",
  keywords: [
    "红楼梦",
    "大观园",
    "情绪地图",
    "数字人文",
    "人物关系图谱",
    "文学可视化",
    "Dream of the Red Chamber",
    "Hongloumeng",
    "Story of the Stone",
    "digital humanities",
    "literary visualization",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
