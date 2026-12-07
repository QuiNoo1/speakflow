import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { LearnerStoreProvider } from "@/lib/learner-store";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "SpeakFlow AI — Luyện Thi TOEIC 990 L&R & Speaking AI Toàn Diện",
  description:
    "Nền tảng luyện thi TOEIC toàn diện kết hợp Ngữ pháp & Mẹo 5 giây, Luyện Đọc Part 5–7, 40 Track Audio TOEIC Starter giọng bản xứ, Luyện Nói AI Q1–Q11, Sổ tay câu sai và Thi thử chuẩn ETS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans min-h-screen">
        <ThemeProvider>
          <LearnerStoreProvider>
            <AppShell>{children}</AppShell>
          </LearnerStoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
