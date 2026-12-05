import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { LearnerStoreProvider } from "@/lib/learner-store";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "SpeakFlow AI — Luyện Nghe & Nói Tiếng Anh B1 / TOEIC 600+",
  description:
    "Nền tảng EdTech luyện tiếng Anh chuyên sâu 2 kỹ năng Listening & Speaking trình độ B1 / TOEIC 600+ tích hợp AI chấm điểm phát âm chi tiết, đề thi thử chuẩn ETS và hội thoại đóng vai.",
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
