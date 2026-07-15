import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rodri｜掌控比赛的人",
  description: "人物档案、战术实验室与生涯纪念册：深入了解西班牙中场 Rodri。",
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
