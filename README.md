# SpeakFlow AI — Luyện Nghe & Nói Tiếng Anh B1 / TOEIC 600+

Ứng dụng web EdTech tập trung 100% vào 2 kỹ năng **Listening & Speaking** trình độ trung cấp (B1 / TOEIC 600+), tích hợp AI chấm điểm phát âm chi tiết theo từng từ, nâng cấp câu diễn đạt chuẩn B2 và hội thoại đóng vai thực tế.

## Tính năng chính
1. **Trang chủ (Dashboard) (`/`)**: Chuỗi ngày học (Streak), thời lượng nói (phút), biểu đồ tiến bộ 4 chỉ số (Phát âm, Độ trôi chảy, Nghe hiểu, Từ vựng), lộ trình 30/60 ngày và nhiệm vụ hôm nay.
2. **Luyện Nói có hướng dẫn & AI Chấm phát âm (`/speaking`)**:
   - 3 dạng bài chuẩn TOEIC Speaking: *Mô tả tranh (Describe a Picture)*, *Đọc to đoạn văn (Read Aloud)*, *Trả lời câu hỏi tình huống (Respond to Questions)*.
   - Đồng hồ đếm ngược chuẩn bị & nói, thu âm trực tiếp kèm **hiệu ứng sóng âm thời gian thực** (Web Audio API Canvas), nghe lại giọng mình & so sánh với giọng mẫu US/UK.
   - AI chấm điểm thang 100 (Chính xác, Trọng âm, Ngữ điệu, Độ trôi chảy + Tốc độ WPM), **tô màu từng từ** (Xanh / Vàng / Đỏ) kèm phiên âm IPA, hướng dẫn khẩu hình miệng và **AI Answer Polisher** nâng cấp câu B1+ / B2.
3. **Luyện Nghe chủ động (`/listening`)**: Tốc độ 0.75x–1.25x, tua lùi -3s/-5s, lặp từng câu A-B Loop, chế độ Shadowing & Dictation có Transcript song ngữ Anh–Việt đồng bộ theo giọng đọc + câu hỏi TOEIC Part 3.
4. **AI Hội thoại đóng vai (`/roleplay`)**: 3 kịch bản mẫu (*Phỏng vấn xin việc*, *Gọi đồ ở quán cà phê*, *Báo cáo tiến độ với sếp*) nói chuyện bằng giọng nói, giọng đọc TTS tự nhiên, nút Dịch nhanh, Gợi ý câu trả lời và Answer Polisher sau mỗi lượt.
5. **Kho từ vựng & Mẫu câu công sở (`/vocabulary`)**: Flashcard lật thẻ theo chủ đề, chọn giọng Anh-Mỹ / Anh-Anh và nút luyện đọc chấm điểm từng cụm từ.
6. **Thi thử TOEIC L&S tự động cập nhật (`/toeic-test`)**: Tự động đồng bộ bộ đề tuần mới nhất & sinh đề TOEIC Listening (Part 1–4) + Speaking mới bằng AI theo chủ đề; chấm điểm chuẩn ETS (**5–495 Listening** & **0–200 Speaking Level 1–8**), phân tích điểm yếu theo từng Part và vẽ biểu đồ điểm qua các lần thi.
7. **Lộ trình hiện tại & Test trình độ 10 phút (`/placement`)**: Xem lộ trình hiện tại cá nhân hóa (tỷ lệ phân bổ Nghe / Phát âm / Role-play, điểm yếu ưu tiên, checklist 4 chặng có thể tick hoàn thành) và làm bài test 5 Nghe + 2 Nói bất kỳ lúc nào để AI tự động tính lại trình độ & hướng học phù hợp (đồng bộ trực tiếp lên Trang chủ Dashboard).

## Cài đặt & Chạy ứng dụng

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt (khuyến nghị Chrome/Edge để sử dụng đầy đủ Web Speech API nhận diện giọng nói).

## Kích hoạt AI Nghe trực tiếp giọng nói (Gemini Multimodal Audio — Tùy chọn)
Sao chép `.env.example` thành `.env.local` (hoặc thêm vào **Vercel → Settings → Environment Variables**) biến `GEMINI_API_KEY` lấy miễn phí tại [Google AI Studio](https://aistudio.google.com/apikey):
- Khi có `GEMINI_API_KEY`: file ghi âm `.webm`/`.mp4` của bạn sẽ được gửi thẳng lên **Gemini 2.5 Flash Multimodal** để AI nghe trực tiếp ngữ điệu, trọng âm, âm cuối từng từ và hiển thị badge **`🎙️ Gemini Audio AI (Nghe trực tiếp)`**.
- Khi chưa có key: ứng dụng vẫn chạy đầy đủ miễn phí nhờ Web Speech API + Local Phonetic Engine & bộ kịch bản hội thoại tích hợp sẵn.
