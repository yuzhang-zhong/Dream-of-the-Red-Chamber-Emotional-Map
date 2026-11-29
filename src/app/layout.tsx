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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "红楼梦情绪地景图 · Dream of the Red Chamber Emotional Landscape",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  codeRepository: "https://github.com/yuzhang-zhong/Dream-of-the-Red-Chamber-Emotional-Map",
  inLanguage: ["zh-CN", "en"],
  description:
    "Database-free Next.js + D3 digital-humanities web app mapping emotions, Grand View Garden locations, character trajectories, and relationship networks across all 120 chapters of Dream of the Red Chamber (Hongloumeng).",
};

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
    "红学",
    "Dream of the Red Chamber",
    "Hongloumeng",
    "Story of the Stone",
    "Grand View Garden",
    "digital humanities",
    "spatial humanities",
    "literary visualization",
    "D3 relationship network",
  ],
  openGraph: {
    type: "website",
    title: "红楼梦情绪地景图 · Dream of the Red Chamber Emotional Landscape",
    description:
      "Interactive 120-chapter Grand View Garden emotional heatmap, character trajectories, and D3 relationship graph for Dream of the Red Chamber (Hongloumeng).",
    url: "https://github.com/yuzhang-zhong/Dream-of-the-Red-Chamber-Emotional-Map",
  },
  twitter: {
    card: "summary",
    title: "红楼梦情绪地景图 · Dream of the Red Chamber Emotional Landscape",
    description:
      "Database-free Next.js + D3 spatial visualization of all 120 chapters of Dream of the Red Chamber (Hongloumeng).",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
