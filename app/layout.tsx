import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "个人资产助手",
  description: "帮助您管理资产、规划财务、追踪还款进度，实现财富自由",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
