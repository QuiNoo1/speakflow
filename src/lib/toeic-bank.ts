import type {
  ActiveRoadmapState,
  ToeicListeningQuestion,
  ToeicMockExam,
  ToeicSpeakingTask,
} from "@/types/toeic";

export const TOEIC_LISTENING_POOL: ToeicListeningQuestion[] = [
  // PART 1 - Photographs (Audio description comprehension)
  {
    id: "p1-1",
    part: 1,
    partLabel: "Part 1 • Mô tả tranh",
    topic: "Văn phòng & Hội họp",
    audioScript:
      "A presenter is pointing toward a bar chart on a display screen while three colleagues take notes around a glass conference table.",
    accent: "en-US",
    question: "Nghe câu mô tả và chọn hành động chính xác đang diễn ra:",
    options: [
      "Người thuyết trình đang chỉ vào biểu đồ cột trong khi đồng nghiệp ghi chú.",
      "Nhân viên đang dọn dẹp bàn họp sau khi kết thúc buổi thảo luận.",
      "Hai người đang sửa màn hình trình chiếu bị hỏng trên tường.",
      "Mọi người đang xếp hàng lấy cà phê ngoài hành lang.",
    ],
    correctIndex: 0,
    explanationVi:
      "Từ khóa: 'pointing toward a bar chart' (chỉ vào biểu đồ cột) và 'take notes' (ghi chú).",
  },
  {
    id: "p1-2",
    part: 1,
    partLabel: "Part 1 • Mô tả tranh",
    topic: "Quầy lễ tân & Khách hàng",
    audioScript:
      "A receptionist is handing a visitor badge across the front desk to a man carrying a leather briefcase.",
    accent: "en-GB",
    question: "Người lễ tân đang làm gì?",
    options: [
      "Đang trả lời điện thoại với đối tác nước ngoài.",
      "Đang đưa thẻ khách cho một người đàn ông cầm cặp da.",
      "Đang sắp xếp tài liệu vào tủ hồ sơ phía sau quầy.",
      "Đang hướng dẫn khách đi thang máy lên tầng bốn.",
    ],
    correctIndex: 1,
    explanationVi:
      "'handing a visitor badge across the front desk' = đưa thẻ khách qua quầy lễ tân.",
  },
  {
    id: "p1-3",
    part: 1,
    partLabel: "Part 1 • Mô tả tranh",
    topic: "Kho vận & Giao hàng",
    audioScript:
      "Several shipping boxes have been stacked neatly beside a delivery van near the loading dock.",
    accent: "en-US",
    question: "Các thùng hàng đang ở đâu?",
    options: [
      "Đang được chất lên máy bay chở hàng.",
      "Đã được xếp gọn cạnh xe giao hàng gần khu vực bốc dỡ.",
      "Đang bị mở ra để kiểm tra ngay trong phòng họp.",
      "Đã được gửi đi từ sáng sớm.",
    ],
    correctIndex: 1,
    explanationVi:
      "'stacked neatly beside a delivery van near the loading dock' = xếp gọn bên cạnh xe tải giao hàng gần bến bốc dỡ.",
  },

  // PART 2 - Question-Response
  {
    id: "p2-1",
    part: 2,
    partLabel: "Part 2 • Hỏi – Đáp nhanh",
    topic: "Đặt lịch họp",
    audioScript:
      "Should we finalize the Q4 budget before Friday's board meeting? — Yes, Elena wants to review the draft by Thursday afternoon.",
    accent: "en-US",
    question: "Khi nào Elena muốn xem bản nháp ngân sách quý 4?",
    options: [
      "Sáng thứ Hai tuần sau",
      "Trước chiều thứ Năm",
      "Ngay sau cuộc họp hội đồng ngày thứ Sáu",
      "Cuối tháng này",
    ],
    correctIndex: 1,
    explanationVi: "Người trả lời nói rõ: 'review the draft by Thursday afternoon'.",
  },
  {
    id: "p2-2",
    part: 2,
    partLabel: "Part 2 • Hỏi – Đáp nhanh",
    topic: "Công tác & Di chuyển",
    audioScript:
      "Why hasn't the catering order arrived for the client workshop? — The bakery called to say their van got stuck in heavy traffic.",
    accent: "en-GB",
    question: "Tại sao đồ ăn cho buổi hội thảo khách hàng chưa tới?",
    options: [
      "Nhân viên quên xác nhận đơn đặt hàng.",
      "Xe giao hàng của tiệm bánh bị kẹt xe.",
      "Buổi hội thảo đã được dời sang địa điểm khác.",
      "Khách hàng yêu cầu hủy phần tiệc nhẹ.",
    ],
    correctIndex: 1,
    explanationVi: "'their van got stuck in heavy traffic' = xe tải của họ bị kẹt xe nặng.",
  },
  {
    id: "p2-3",
    part: 2,
    partLabel: "Part 2 • Hỏi – Đáp nhanh",
    topic: "Hỗ trợ kỹ thuật",
    audioScript:
      "Who is responsible for setting up the video conference link for the Tokyo office? — Actually, Kenji already emailed the invitation this morning.",
    accent: "en-US",
    question: "Điều gì đã xảy ra với đường link họp trực tuyến?",
    options: [
      "Kenji đã gửi email lời mời họp từ sáng nay.",
      "Văn phòng Tokyo chưa phản hồi giờ họp.",
      "Đường link bị lỗi và cần tạo lại.",
      "Bộ phận IT sẽ gửi trước giờ họp 10 phút.",
    ],
    correctIndex: 0,
    explanationVi:
      "Câu trả lời gián tiếp kiểu TOEIC Part 2: 'Kenji already emailed the invitation this morning'.",
  },

  // PART 3 - Short Conversations
  {
    id: "p3-1",
    part: 3,
    partLabel: "Part 3 • Hội thoại công sở",
    topic: "Triển khai dự án",
    audioScript:
      "Hi Daniel, did you get a chance to test the updated customer portal? — Mostly yes, the checkout flow is much faster now. However, I noticed the invoice download button doesn't work properly on mobile browsers. — Good catch! I'll ask the frontend team to patch that before we launch on Wednesday.",
    accent: "en-US",
    question: "Daniel phát hiện vấn đề gì khi kiểm thử cổng khách hàng?",
    options: [
      "Quy trình thanh toán chạy chậm hơn trước.",
      "Nút tải hóa đơn gặp lỗi trên trình duyệt điện thoại.",
      "Khách hàng không thể đăng nhập bằng email công ty.",
      "Ngày ra mắt thứ Tư bị hoãn sang tuần sau.",
    ],
    correctIndex: 1,
    explanationVi:
      "Daniel nói: 'the invoice download button doesn't work properly on mobile browsers'.",
  },
  {
    id: "p3-2",
    part: 3,
    partLabel: "Part 3 • Hội thoại công sở",
    topic: "Đặt phòng & Sự kiện",
    audioScript:
      "Excuse me, we reserved the Harbour View room for thirty attendees this afternoon, but forty-two people have just confirmed. — Let me check our schedule. The Grand Maple room on the fifth floor is available from two o'clock and seats up to fifty. — Perfect, let's switch to that room and add an extra microphone.",
    accent: "en-GB",
    question: "Vì sao họ quyết định chuyển sang phòng Grand Maple ở tầng 5?",
    options: [
      "Vì máy lạnh phòng cũ bị hỏng.",
      "Vì số người xác nhận tham dự tăng lên 42 người, vượt sức chứa 30 chỗ.",
      "Vì phòng tầng 5 có giá thuê rẻ hơn.",
      "Vì diễn giả yêu cầu phòng có tầm nhìn ra bến cảng.",
    ],
    correctIndex: 1,
    explanationVi:
      "Đặt phòng cho 30 người nhưng 42 người xác nhận tham dự ('forty-two people have just confirmed'), nên đổi sang phòng chứa được 50 người.",
  },
  {
    id: "p3-3",
    part: 3,
    partLabel: "Part 3 • Hội thoại công sở",
    topic: "Chăm sóc khách hàng",
    audioScript:
      "Good afternoon, this is Linh from BrightPath Logistics. I'm calling about shipment number four-eight-two. — Hi Linh, is there any delay with the customs clearance? — Not at all, it actually cleared early! We can deliver it tomorrow morning at nine if someone is available to sign.",
    accent: "en-US",
    question: "Mục đích cuộc gọi của Linh là gì?",
    options: [
      "Thông báo lô hàng bị giữ lại ở hải quan.",
      "Báo lô hàng đã thông quan sớm và hẹn giao lúc 9 giờ sáng mai.",
      "Yêu cầu khách hàng thanh toán thêm phí vận chuyển.",
      "Xác nhận hủy đơn hàng số 482.",
    ],
    correctIndex: 1,
    explanationVi:
      "'it actually cleared early! We can deliver it tomorrow morning at nine' = thông quan sớm và có thể giao lúc 9h sáng mai.",
  },

  // PART 4 - Short Talks / Announcements
  {
    id: "p4-1",
    part: 4,
    partLabel: "Part 4 • Thông báo ngắn",
    topic: "Thông báo nội bộ",
    audioScript:
      "Attention all staff members. Starting next Monday, our building's north entrance will be closed for five days while contractors install new security turnstiles. Please use the east lobby entrance and have your employee ID badge ready for scanning. Free shuttle buses from the subway station will also drop off at the east side.",
    accent: "en-US",
    question: "Nhân viên cần làm gì từ thứ Hai tuần tới?",
    options: [
      "Làm việc tại nhà trong 5 ngày.",
      "Đi vào bằng sảnh phía Đông và chuẩn bị sẵn thẻ nhân viên.",
      "Đổi thẻ nhân viên mới tại cổng phía Bắc.",
      "Tự di chuyển vì xe buýt đưa đón tạm ngưng.",
    ],
    correctIndex: 1,
    explanationVi:
      "'use the east lobby entrance and have your employee ID badge ready for scanning'.",
  },
  {
    id: "p4-2",
    part: 4,
    partLabel: "Part 4 • Thông báo ngắn",
    topic: "Thư thoại khách hàng",
    audioScript:
      "Hello, this is a message for Ms. Pham regarding your annual software subscription with CloudSync. Your current plan is scheduled to renew automatically on the fifteenth of this month. Since your team upgraded to twenty seats in May, we're offering a complimentary live onboarding session for new staff. Please call us back to pick a convenient time.",
    accent: "en-GB",
    question: "Công ty CloudSync đang đề nghị ưu đãi gì cho nhóm của cô Phạm?",
    options: [
      "Giảm 50% phí gia hạn gói phần mềm.",
      "Tặng miễn phí một buổi hướng dẫn trực tuyến cho nhân viên mới.",
      "Tăng thêm 20 tài khoản miễn phí trong tháng này.",
      "Gia hạn thêm 3 tháng dùng thử.",
    ],
    correctIndex: 1,
    explanationVi:
      "'offering a complimentary live onboarding session for new staff' (complimentary = miễn phí).",
  },
  {
    id: "p4-3",
    part: 4,
    partLabel: "Part 4 • Thông báo ngắn",
    topic: "Hội nghị & Đào tạo",
    audioScript:
      "Welcome back from lunch, everyone. Before our afternoon keynote begins at one-thirty, please note a small change to the workshop schedule. The data storytelling session originally planned for Hall B has been moved to Auditorium A to accommodate extra attendees. Handouts are available digitally through the conference mobile app.",
    accent: "en-US",
    question: "Người tham dự có thể lấy tài liệu buổi workshop ở đâu?",
    options: [
      "Nhận bản in tại bàn đăng ký ngoài sảnh B.",
      "Tải bản điện tử trên ứng dụng di động của hội nghị.",
      "Email trực tiếp cho diễn giả sau 1 giờ 30.",
      "Lấy tại cuối hội trường A sau buổi thuyết trình.",
    ],
    correctIndex: 1,
    explanationVi:
      "'Handouts are available digitally through the conference mobile app'.",
  },
];

export const TOEIC_SPEAKING_POOL: ToeicSpeakingTask[] = [
  {
    id: "ts-read-1",
    partLabel: "Speaking Q1 • Đọc to đoạn văn",
    type: "read_aloud",
    promptEn:
      "Welcome aboard the afternoon express train to Manchester. Please keep your luggage clear of the aisles and have your digital tickets ready for inspection shortly after departure.",
    promptVi: "Đọc to thông báo trên tàu rõ ràng, chú ý trọng âm và âm cuối (-s, -ed).",
    targetSample:
      "Welcome aboard the afternoon express train to Manchester. Please keep your luggage clear of the aisles and have your digital tickets ready for inspection shortly after departure.",
    speakSeconds: 30,
  },
  {
    id: "ts-read-2",
    partLabel: "Speaking Q1 • Đọc to đoạn văn",
    type: "read_aloud",
    promptEn:
      "Thank you for attending today's quarterly briefing. Before we wrap up, please complete the short feedback survey on your laptop so we can improve next month's training workshop.",
    promptVi: "Đọc to lời kết buổi họp quý với ngữ điệu chuyên nghiệp, ngắt nghỉ đúng dấu phẩy.",
    targetSample:
      "Thank you for attending today's quarterly briefing. Before we wrap up, please complete the short feedback survey on your laptop so we can improve next month's training workshop.",
    speakSeconds: 30,
  },
  {
    id: "ts-pic-1",
    partLabel: "Speaking Q2 • Mô tả tranh công sở",
    type: "describe_picture",
    promptEn:
      "Describe the office meeting scene shown in the picture in 2–3 clear sentences.",
    promptVi: "Mô tả bối cảnh, nhân vật đang thuyết trình và hành động của các đồng nghiệp quanh bàn.",
    targetSample:
      "In this sunlit conference room, four colleagues are gathered around a glass table. A woman on the left is pointing at financial charts on a screen while her coworkers review notes on their laptops.",
    imageUrl: "/images/office-meeting.svg",
    speakSeconds: 35,
  },
  {
    id: "ts-resp-1",
    partLabel: "Speaking Q3 • Trả lời & Đề xuất giải pháp",
    type: "propose_solution",
    promptEn:
      "A key client emails to say they cannot attend tomorrow's 9 AM product demo because of a flight delay. How would you respond and propose a practical solution?",
    promptVi:
      "Đưa ra phản hồi lịch sự (cảm thông → đề xuất 2 phương án giờ mới hoặc họp online → chốt bước tiếp theo).",
    targetSample:
      "I completely understand how frustrating flight delays can be. We can easily push the product demo to tomorrow afternoon at three o'clock, or hold a quick virtual walkthrough once you land. Please let me know which option works best for your schedule.",
    speakSeconds: 40,
  },
  {
    id: "ts-resp-2",
    partLabel: "Speaking Q3 • Trả lời & Đề xuất giải pháp",
    type: "propose_solution",
    promptEn:
      "Your team's weekly meetings often run 20 minutes over time. What practical changes would you suggest to make meetings more efficient?",
    promptVi:
      "Đề xuất 2 giải pháp cụ thể giúp cuộc họp nhóm đúng giờ và hiệu quả hơn (chuẩn bị agenda, phân bổ thời gian).",
    targetSample:
      "To keep our weekly meetings on schedule, I suggest sharing a clear agenda twenty-four hours in advance and setting a strict five-minute timer for each project update. Any detailed technical debates can be handled in smaller follow-up chats.",
    speakSeconds: 40,
  },
];

// Curated Weekly Auto-Updated TOEIC L&S Exams Feed
export const WEEKLY_TOEIC_EXAMS: ToeicMockExam[] = [
  {
    id: "exam-2026-w49",
    code: "TOEIC-LS-2026-W49",
    title: "Đề chuẩn TOEIC L&S Tuần 49 — Giao tiếp Công sở & Dự án",
    updatedAt: "05/12/2026 (Mới cập nhật)",
    source: "weekly-feed",
    difficulty: "B1+ (600–700)",
    durationMinutes: 12,
    listeningQuestions: [
      TOEIC_LISTENING_POOL[0],
      TOEIC_LISTENING_POOL[1],
      TOEIC_LISTENING_POOL[3],
      TOEIC_LISTENING_POOL[4],
      TOEIC_LISTENING_POOL[6],
      TOEIC_LISTENING_POOL[7],
      TOEIC_LISTENING_POOL[9],
      TOEIC_LISTENING_POOL[10],
    ],
    speakingTasks: [
      TOEIC_SPEAKING_POOL[0],
      TOEIC_SPEAKING_POOL[2],
      TOEIC_SPEAKING_POOL[3],
    ],
  },
  {
    id: "exam-2026-w48",
    code: "TOEIC-LS-2026-W48",
    title: "Đề chuẩn TOEIC L&S Tuần 48 — Khách hàng & Logistics",
    updatedAt: "28/11/2026",
    source: "weekly-feed",
    difficulty: "B1 (550–650)",
    durationMinutes: 12,
    listeningQuestions: [
      TOEIC_LISTENING_POOL[1],
      TOEIC_LISTENING_POOL[2],
      TOEIC_LISTENING_POOL[4],
      TOEIC_LISTENING_POOL[5],
      TOEIC_LISTENING_POOL[7],
      TOEIC_LISTENING_POOL[8],
      TOEIC_LISTENING_POOL[10],
      TOEIC_LISTENING_POOL[11],
    ],
    speakingTasks: [
      TOEIC_SPEAKING_POOL[1],
      TOEIC_SPEAKING_POOL[2],
      TOEIC_SPEAKING_POOL[4],
    ],
  },
];

/**
 * Generates a fresh randomized TOEIC L&S Mock Exam covering Parts 1-4 Listening (8 questions)
 * and 3 TOEIC Speaking tasks (Read Aloud, Describe a Picture, Propose a Solution).
 */
export function buildProceduralToeicExam(sequenceNum: number): ToeicMockExam {
  const byPart = (p: 1 | 2 | 3 | 4) =>
    TOEIC_LISTENING_POOL.filter((q) => q.part === p);

  const pickTwo = <T,>(arr: T[], seedOffset: number): T[] => {
    const copy = [...arr];
    const rotated = copy.map(
      (_, i) => copy[(i + sequenceNum + seedOffset) % copy.length]
    );
    return rotated.slice(0, 2);
  };

  const listeningQuestions = [
    ...pickTwo(byPart(1), 0),
    ...pickTwo(byPart(2), 1),
    ...pickTwo(byPart(3), 2),
    ...pickTwo(byPart(4), 1),
  ];

  const readTask =
    TOEIC_SPEAKING_POOL.filter((t) => t.type === "read_aloud")[sequenceNum % 2];
  const picTask = TOEIC_SPEAKING_POOL.find((t) => t.type === "describe_picture")!;
  const solTask =
    TOEIC_SPEAKING_POOL.filter((t) => t.type === "propose_solution")[
      sequenceNum % 2
    ];

  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();

  return {
    id: `exam-ai-${Date.now()}`,
    code: `TOEIC-LS-AI-${String(sequenceNum).padStart(2, "0")}`,
    title: `Đề TOEIC L&S Tự động #${sequenceNum} — Tổng hợp Part 1–4 & Speaking`,
    updatedAt: `${dd}/${mm}/${yyyy} • Vừa cập nhật`,
    source: "ai-generated",
    difficulty: sequenceNum % 2 === 0 ? "B1+ (600–700)" : "B2 (700+)",
    durationMinutes: 12,
    listeningQuestions,
    speakingTasks: [readTask, picTask, solTask],
  };
}

/**
 * Converts Listening accuracy (%) -> ETS TOEIC Listening scale (5 - 495, step 5)
 * and Speaking AI score (%) -> ETS TOEIC Speaking scale (0 - 200, step 10) + Level (1 - 8)
 */
export function convertToToeicScores(
  listeningPct: number,
  speakingPct: number
): {
  listening495: number;
  speaking200: number;
  speakingLevel: number;
  cefr: string;
} {
  const rawL = Math.round((130 + (listeningPct / 100) * 365) / 5) * 5;
  const listening495 = Math.min(495, Math.max(120, rawL));

  const rawS = Math.round((40 + (speakingPct / 100) * 160) / 10) * 10;
  const speaking200 = Math.min(200, Math.max(40, rawS));

  let speakingLevel = 5;
  if (speaking200 >= 190) speakingLevel = 8;
  else if (speaking200 >= 160) speakingLevel = 7;
  else if (speaking200 >= 130) speakingLevel = 6;
  else if (speaking200 >= 110) speakingLevel = 5;
  else if (speaking200 >= 80) speakingLevel = 4;
  else speakingLevel = 3;

  const avgPct = (listeningPct + speakingPct) / 2;
  const cefr =
    avgPct >= 82
      ? "B2 (Upper-Intermediate)"
      : avgPct >= 66
      ? "B1+ (High Intermediate)"
      : avgPct >= 50
      ? "B1 (Intermediate)"
      : "A2+ (Pre-Intermediate)";

  return { listening495, speaking200, speakingLevel, cefr };
}

/**
 * Generates an actionable, personalized 30-day or 60-day roadmap based on the user's
 * actual Listening vs Speaking test scores and weak TOEIC parts.
 */
export function buildPersonalizedRoadmap(params: {
  sourceLabel: string;
  listening495: number;
  speaking200: number;
  cefr: string;
  goalType: "office" | "toeic";
  planDays: 30 | 60;
  weaknesses: string[];
}): ActiveRoadmapState {
  const {
    sourceLabel,
    listening495,
    speaking200,
    cefr,
    goalType,
    planDays,
    weaknesses,
  } = params;

  const listeningNorm = listening495 / 495;
  const speakingNorm = speaking200 / 200;

  let listeningPct = 40;
  let pronunciationPct = 35;
  let roleplayPct = 25;
  let studyDirectionSummary = "";

  if (speakingNorm + 0.08 < listeningNorm) {
    // Speaking is clearly weaker than Listening
    listeningPct = 25;
    pronunciationPct = 45;
    roleplayPct = 30;
    studyDirectionSummary =
      "Khả năng Nghe hiểu của bạn đang nhỉnh hơn Nói. Hướng học phù hợp nhất là dành 75% thời gian cho Luyện Nói AI (chuẩn hóa âm cuối, trọng âm, mô tả tranh) và AI Role-play để biến vốn từ nghe được thành phản xạ nói trôi chảy.";
  } else if (listeningNorm + 0.08 < speakingNorm) {
    // Listening is clearly weaker than Speaking
    listeningPct = 50;
    pronunciationPct = 25;
    roleplayPct = 25;
    studyDirectionSummary =
      "Bạn có phản xạ Nói khá tốt nhưng còn hụt chi tiết khi Nghe nhanh (Part 2–4). Hướng học tối ưu là ưu tiên 50% thời gian cho Shadowing + Dictation tốc độ 1.0x–1.15x và làm đề TOEIC Listening ngắn hàng tuần.";
  } else {
    listeningPct = 35;
    pronunciationPct = 35;
    roleplayPct = 30;
    studyDirectionSummary =
      goalType === "toeic"
        ? "Hai kỹ năng Nghe và Nói của bạn khá cân bằng. Hướng học phù hợp là luyện song song đề TOEIC L&S cập nhật hàng tuần, kết hợp nâng cấp diễn đạt lên B2 (Answer Polisher) để bứt phá mốc 350+ Listening và 150+ Speaking."
        : "Nền tảng Nghe–Nói của bạn khá đồng đều ở mức trung cấp. Hãy duy trì nhịp Shadowing hằng ngày + 3 buổi AI Role-play công sở/tuần để nói tự nhiên, chuyên nghiệp chuẩn B2.";
  }

  const targetListening495 = Math.min(495, Math.max(350, Math.round((listening495 + 75) / 5) * 5));
  const targetSpeaking200 = Math.min(200, Math.max(140, Math.round((speaking200 + 30) / 10) * 10));

  const unitLabel = planDays === 30 ? "Tuần" : "Giai đoạn";
  const rangeLabels =
    planDays === 30
      ? ["Ngày 1–7", "Ngày 8–14", "Ngày 15–22", "Ngày 23–30"]
      : ["Ngày 1–15", "Ngày 16–30", "Ngày 31–45", "Ngày 46–60"];

  const primaryWeakness = weaknesses[0] || "Trọng âm & nối âm công sở";

  const weeks = [
    {
      id: "w1",
      phase: `${unitLabel} 1 (${rangeLabels[0]})`,
      focus: `Khắc phục điểm yếu ưu tiên: ${primaryWeakness}`,
      priorityTag: "Ưu tiên cao nhất",
      tasks: [
        {
          id: "w1-t1",
          label: "Shadowing bài họp dự án (tốc độ 0.9x → 1.0x)",
          href: "/listening",
          done: false,
        },
        {
          id: "w1-t2",
          label: "Read Aloud & sửa IPA các từ màu đỏ/vàng",
          href: "/speaking",
          done: false,
        },
        {
          id: "w1-t3",
          label: "Học & phát âm 6 mẫu câu công sở chuẩn US/UK",
          href: "/vocabulary",
          done: false,
        },
      ],
    },
    {
      id: "w2",
      phase: `${unitLabel} 2 (${rangeLabels[1]})`,
      focus: "Tăng phản xạ TOEIC Part 1–3 & Mô tả tranh mạch lạc",
      priorityTag: "Củng cố nền tảng",
      tasks: [
        {
          id: "w2-t1",
          label: "Hoàn thành chế độ Dictation (chép chính tả) ≥ 85%",
          href: "/listening",
          done: false,
        },
        {
          id: "w2-t2",
          label: "Luyện Describe a Picture có đếm ngược chuẩn TOEIC",
          href: "/speaking",
          done: false,
        },
        {
          id: "w2-t3",
          label: "Làm 1 đề thi thử TOEIC L&S tự động để đo tiến bộ",
          href: "/toeic-test",
          done: false,
        },
      ],
    },
    {
      id: "w3",
      phase: `${unitLabel} 3 (${rangeLabels[2]})`,
      focus: "Giao tiếp thực tế & Xử lý tình huống công sở (B1+)",
      priorityTag: "Ứng dụng thực tế",
      tasks: [
        {
          id: "w3-t1",
          label: "AI Role-play: Báo cáo tiến độ với sếp & áp dụng câu B2",
          href: "/roleplay",
          done: false,
        },
        {
          id: "w3-t2",
          label: "AI Role-play: Phỏng vấn xin việc bằng giọng nói",
          href: "/roleplay",
          done: false,
        },
        {
          id: "w3-t3",
          label: "Luyện Respond to Questions & Propose a Solution",
          href: "/speaking",
          done: false,
        },
      ],
    },
    {
      id: "w4",
      phase: `${unitLabel} 4 (${rangeLabels[3]})`,
      focus: "Tăng tốc độ 130+ WPM & Thi thử TOEIC L&S tổng kết",
      priorityTag: "Bứt phá điểm số",
      tasks: [
        {
          id: "w4-t1",
          label: "Shadowing tốc độ 1.15x không cần xem bản dịch Việt",
          href: "/listening",
          done: false,
        },
        {
          id: "w4-t2",
          label: "Tạo & thi đề TOEIC L&S mới nhất — mục tiêu vượt target",
          href: "/toeic-test",
          done: false,
        },
      ],
    },
  ];

  const now = new Date();
  const formatted = `${String(now.getDate()).padStart(2, "0")}/${String(
    now.getMonth() + 1
  ).padStart(2, "0")}/${now.getFullYear()}`;

  return {
    updatedAt: formatted,
    sourceLabel,
    currentCefr: cefr,
    estimatedListening495: listening495,
    estimatedSpeaking200: speaking200,
    targetListening495,
    targetSpeaking200,
    goalType,
    planDays,
    currentDay: 1,
    weaknesses:
      weaknesses.length > 0 ? weaknesses : ["Âm cuối -s/-ed & trọng âm từ ghép"],
    studyDirectionSummary,
    weeklyFocusRatio: {
      listeningPct,
      pronunciationPct,
      roleplayPct,
    },
    weeks,
  };
}
