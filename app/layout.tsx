import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "易磊 / 短剧后期 · 视频剪辑师",
  description:
    "易磊的个人作品集：短剧后期、视频剪辑与内容制作。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

