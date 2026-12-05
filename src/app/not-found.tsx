import React from "react";
import Link from "next/link";
import { ClipboardCheck, Compass, Home, SearchX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center py-8">
      <Card className="max-w-lg w-full border-primary/25">
        <CardContent className="p-8 text-center space-y-5">
          <div className="mx-auto h-16 w-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center">
            <SearchX className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-primary">
              Lỗi 404 • Không tìm thấy trang
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Đường dẫn này chưa tồn tại
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Trang bạn đang tìm có thể đã được chuyển vị trí hoặc chưa được tạo.
              Bạn có thể quay lại bảng điều khiển hoặc bắt đầu ngay bài kiểm tra TOEIC L&amp;S.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <Link href="/" className={buttonVariants({ variant: "default", size: "default" })}>
              <Home className="h-4 w-4" />
              Về Trang chủ
            </Link>
            <Link
              href="/placement"
              className={buttonVariants({ variant: "outline", size: "default" })}
            >
              <Compass className="h-4 w-4 text-primary" />
              Test &amp; Lộ trình
            </Link>
            <Link
              href="/toeic-test"
              className={buttonVariants({ variant: "soft", size: "default" })}
            >
              <ClipboardCheck className="h-4 w-4" />
              Thi thử TOEIC L&amp;S
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
