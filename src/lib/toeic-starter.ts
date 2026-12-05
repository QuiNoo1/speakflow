import rawManifest from "@/lib/toeic-starter-manifest.json";

export interface StarterAudioTrack {
  id: string;
  unit: number;
  part: 1 | 2 | 3 | 4;
  trackNumber: number;
  sourceFile: string;
  audioUrl: string;
  durationSec: number;
  sizeKb: number;
  pack: "1-6" | "7-10";
  partLabel: string;
  title: string;
  tipVi: string;
}

export interface StarterUnitMeta {
  unit: number;
  pack: "1-6" | "7-10";
  titleVi: string;
  focusEn: string;
  tracks: StarterAudioTrack[];
}

const PART_INFO: Record<1 | 2 | 3 | 4, { label: string; title: string; tipVi: string }> = {
  1: {
    label: "Part 1 • Photographs",
    title: "Mô tả tranh & hành động (Photographs)",
    tipVi:
      "Nghe kỹ chủ ngữ, động từ đang diễn ra (is + V-ing / is being + V3) và vị trí đồ vật; loại trừ đáp án chứa từ đồng âm gây nhiễu.",
  },
  2: {
    label: "Part 2 • Question–Response",
    title: "Hỏi – Đáp phản xạ nhanh (Q&A)",
    tipVi:
      "Tập trung 2 từ đầu câu hỏi (Who / Where / When / Why / How / Trợ động từ) và chú ý các câu trả lời gián tiếp chuẩn TOEIC New Format.",
  },
  3: {
    label: "Part 3 • Short Conversations",
    title: "Hội thoại công sở 2–3 người",
    tipVi:
      "Chú ý mục đích cuộc trò chuyện ở lượt đầu, vấn đề phát sinh ở lượt giữa và hành động tiếp theo (next step) ở lượt cuối.",
  },
  4: {
    label: "Part 4 • Short Talks",
    title: "Thông báo, thư thoại & bản tin ngắn",
    tipVi:
      "Nắm vai trò người nói, đối tượng nghe, mốc thời gian/địa điểm bị thay đổi và yêu cầu hành động cho người nghe.",
  },
};

const UNIT_META_MAP: Record<number, { titleVi: string; focusEn: string }> = {
  1: { titleVi: "Unit 1 • Làm quen TOEIC New Format", focusEn: "Office Actions & Daily Work" },
  2: { titleVi: "Unit 2 • Văn phòng & Lịch làm việc", focusEn: "Schedules & Meetings" },
  3: { titleVi: "Unit 3 • Mua sắm & Dịch vụ khách hàng", focusEn: "Retail & Customer Support" },
  4: { titleVi: "Unit 4 • Di chuyển, Công tác & Nhà hàng", focusEn: "Business Travel & Dining" },
  5: { titleVi: "Unit 5 • Nhân sự, Tuyển dụng & Đào tạo", focusEn: "HR, Hiring & Training" },
  6: { titleVi: "Unit 6 • Dự án, Kỹ thuật & Văn phòng phẩm", focusEn: "Projects & Office Tech" },
  7: { titleVi: "Unit 7 • Hội nghị, Sự kiện & Thông báo", focusEn: "Events & Announcements" },
  8: { titleVi: "Unit 8 • Kho vận, Giao hàng & Đặt đơn", focusEn: "Logistics & Orders" },
  9: { titleVi: "Unit 9 • Tài chính, Ngân sách & Hợp đồng", focusEn: "Finance & Agreements" },
  10: { titleVi: "Unit 10 • Tổng ôn & Tăng tốc phản xạ", focusEn: "Full Part 1–4 Review" },
};

interface RawManifestEntry {
  id: string;
  unit: number;
  part: number;
  trackNumber: number;
  sourceFile: string;
  audioUrl: string;
  durationSec: number;
  sizeKb: number;
}

export const STARTER_AUDIO_TRACKS: StarterAudioTrack[] = (
  rawManifest as RawManifestEntry[]
).map((entry) => {
  const part = (
    entry.part >= 1 && entry.part <= 4 ? entry.part : 1
  ) as 1 | 2 | 3 | 4;
  const pInfo = PART_INFO[part];
  return {
    id: entry.id,
    unit: entry.unit,
    part,
    trackNumber: entry.trackNumber,
    sourceFile: entry.sourceFile,
    audioUrl: entry.audioUrl,
    durationSec: entry.durationSec,
    sizeKb: entry.sizeKb,
    pack: entry.unit <= 6 ? "1-6" : "7-10",
    partLabel: pInfo.label,
    title: `Unit ${entry.unit} — ${pInfo.title}`,
    tipVi: pInfo.tipVi,
  };
});

export const STARTER_UNITS: StarterUnitMeta[] = Array.from(
  { length: 10 },
  (_, idx) => {
    const unit = idx + 1;
    const meta = UNIT_META_MAP[unit];
    return {
      unit,
      pack: unit <= 6 ? "1-6" : "7-10",
      titleVi: meta.titleVi,
      focusEn: meta.focusEn,
      tracks: STARTER_AUDIO_TRACKS.filter((t) => t.unit === unit),
    };
  }
);
