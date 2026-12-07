import type {
  ActiveRoadmapState,
  RoadmapWeekPlan,
  ToeicListeningQuestion,
  ToeicMockExam,
  ToeicSpeakingTask,
} from "@/types/toeic";
import { TOEIC_READING_QUESTIONS } from "@/lib/toeic-reading-bank";

/**
 * Official ETS TOEIC Speaking Proficiency Level mapping (0 - 200 -> Level 1 - 8)
 */
export function getEtsSpeakingLevel(speaking200: number): number {
  if (speaking200 >= 190) return 8;
  if (speaking200 >= 160) return 7;
  if (speaking200 >= 130) return 6;
  if (speaking200 >= 110) return 5;
  if (speaking200 >= 80) return 4;
  if (speaking200 >= 60) return 3;
  if (speaking200 >= 40) return 2;
  return 1;
}

export const TOEIC_LISTENING_POOL: ToeicListeningQuestion[] = [
  // PART 1 - Photographs (with custom SVG visuals)
  {
    id: "p1-1",
    part: 1,
    partLabel: "Part 1 • Mô tả tranh",
    topic: "Văn phòng & Hội họp",
    audioScript:
      "A presenter is pointing toward a bar chart on a display screen while three colleagues take notes around a glass conference table.",
    accent: "en-US",
    imageUrl: "/images/office-meeting.svg",
    question: "Quan sát tranh, nghe đoạn mô tả và chọn hành động chính xác:",
    options: [
      "Người thuyết trình đang chỉ vào biểu đồ cột trong khi đồng nghiệp ghi chú.",
      "Nhân viên đang dọn dẹp bàn họp sau khi kết thúc buổi thảo luận.",
      "Hai người đang sửa màn hình trình chiếu bị hỏng trên tường.",
      "Mọi người đang xếp hàng lấy cà phê ngoài hành lang.",
    ],
    correctIndex: 0,
    explanationVi:
      "Từ khóa: 'pointing toward a bar chart' (chỉ vào biểu đồ cột) và 'take notes' (ghi chú quanh bàn họp kính).",
  },
  {
    id: "p1-2",
    part: 1,
    partLabel: "Part 1 • Mô tả tranh",
    topic: "Quầy lễ tân & Khách hàng",
    audioScript:
      "A receptionist is handing a visitor badge across the front desk to a man carrying a leather briefcase.",
    accent: "en-GB",
    imageUrl: "/images/reception-desk.svg",
    question: "Quan sát tranh và nghe mô tả — người lễ tân đang làm gì?",
    options: [
      "Đang trả lời điện thoại với đối tác nước ngoài.",
      "Đang đưa thẻ khách cho một người đàn ông cầm cặp da.",
      "Đang sắp xếp tài liệu vào tủ hồ sơ phía sau quầy.",
      "Đang hướng dẫn khách đi thang máy lên tầng bốn.",
    ],
    correctIndex: 1,
    explanationVi:
      "'handing a visitor badge across the front desk' = đưa thẻ khách qua quầy lễ tân cho người đàn ông cầm cặp da ('leather briefcase').",
  },
  {
    id: "p1-3",
    part: 1,
    partLabel: "Part 1 • Mô tả tranh",
    topic: "Kho vận & Giao hàng",
    audioScript:
      "Several shipping boxes have been stacked neatly beside a delivery van near the loading dock.",
    accent: "en-AU",
    imageUrl: "/images/loading-dock.svg",
    question: "Quan sát tranh và nghe mô tả — các thùng hàng đang ở đâu?",
    options: [
      "Đang được chất lên máy bay chở hàng.",
      "Đã được xếp gọn cạnh xe giao hàng gần khu vực bốc dỡ.",
      "Đang bị mở ra để kiểm tra ngay trong phòng họp.",
      "Đã được gửi đi từ sáng sớm.",
    ],
    correctIndex: 1,
    explanationVi:
      "'stacked neatly beside a delivery van near the loading dock' = xếp gọn bên cạnh xe tải giao hàng gần khu bốc dỡ.",
  },
  {
    id: "p1-4",
    part: 1,
    partLabel: "Part 1 • Mô tả tranh",
    topic: "Chuẩn bị thiết bị họp",
    audioScript:
      "A woman is adjusting a tabletop projector while two coworkers review printed documents at the conference table.",
    accent: "en-CA",
    imageUrl: "/images/projector-setup.svg",
    question: "Quan sát tranh và chọn mô tả đúng nhất với đoạn audio:",
    options: [
      "Một phụ nữ đang chỉnh máy chiếu trong khi hai đồng nghiệp xem tài liệu.",
      "Ba nhân viên đang lắp đặt rèm cửa cho phòng họp.",
      "Mọi người đang rời khỏi phòng sau khi tắt đèn.",
      "Kỹ thuật viên đang thay bóng đèn trên trần nhà.",
    ],
    correctIndex: 0,
    explanationVi:
      "'adjusting a tabletop projector' = điều chỉnh máy chiếu để bàn; 'review printed documents' = xem tài liệu in.",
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
    accent: "en-AU",
    question: "Điều gì đã xảy ra với đường link họp trực tuyến?",
    options: [
      "Kenji đã gửi email lời mời họp từ sáng nay.",
      "Văn phòng Tokyo chưa phản hồi giờ họp.",
      "Đường link bị lỗi và cần tạo lại.",
      "Bộ phận IT sẽ gửi trước giờ họp 10 phút.",
    ],
    correctIndex: 0,
    explanationVi:
      "Câu trả lời gián tiếp chuẩn TOEIC Part 2: 'Kenji already emailed the invitation this morning'.",
  },
  {
    id: "p2-4",
    part: 2,
    partLabel: "Part 2 • Hỏi – Đáp nhanh",
    topic: "Nhân sự & Đào tạo",
    audioScript:
      "Would you prefer to hold the new-hire orientation in the main lobby or the training lab? — Let's use the training lab since everyone needs a computer.",
    accent: "en-CA",
    question: "Tại sao họ chọn phòng training lab cho buổi định hướng nhân viên mới?",
    options: [
      "Vì sảnh chính đang sửa chữa.",
      "Vì tất cả mọi người đều cần dùng máy tính.",
      "Vì phòng đó gần căn-tin hơn.",
      "Vì giám đốc nhân sự yêu cầu.",
    ],
    correctIndex: 1,
    explanationVi: "'since everyone needs a computer' = vì ai cũng cần sử dụng máy tính.",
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
      "Đặt phòng cho 30 người nhưng 42 người xác nhận tham dự ('forty-two people have just confirmed'), nên đổi sang phòng 50 chỗ.",
  },
  {
    id: "p3-3",
    part: 3,
    partLabel: "Part 3 • Hội thoại công sở",
    topic: "Chăm sóc khách hàng",
    audioScript:
      "Good afternoon, this is Linh from BrightPath Logistics. I'm calling about shipment number four-eight-two. — Hi Linh, is there any delay with the customs clearance? — Not at all, it actually cleared early! We can deliver it tomorrow morning at nine if someone is available to sign.",
    accent: "en-AU",
    question: "Mục đích cuộc gọi của Linh là gì?",
    options: [
      "Thông báo lô hàng bị giữ lại ở hải quan.",
      "Báo lô hàng đã thông quan sớm và hẹn giao lúc 9 giờ sáng mai.",
      "Yêu cầu khách hàng thanh toán thêm phí vận chuyển.",
      "Xác nhận hủy đơn hàng số 482.",
    ],
    correctIndex: 1,
    explanationVi:
      "'it actually cleared early! We can deliver it tomorrow morning at nine' = thông quan sớm và có thể giao 9h sáng mai.",
  },
  {
    id: "p3-4",
    part: 3,
    partLabel: "Part 3 • Hội thoại công sở",
    topic: "Ngân sách & Mua sắm",
    audioScript:
      "Have we received all three vendor quotes for the office lighting upgrade? — We have two so far, and NorthStar Electric promised to send theirs before noon. — Great, once that arrives, let's compare the warranty terms before presenting to finance.",
    accent: "en-CA",
    question: "Họ dự định làm gì ngay sau khi nhận báo giá từ NorthStar Electric?",
    options: [
      "Ký hợp đồng ngay với nhà cung cấp rẻ nhất.",
      "So sánh điều khoản bảo hành trước khi trình bộ phận tài chính.",
      "Hủy kế hoạch nâng cấp hệ thống chiếu sáng.",
      "Yêu cầu nhân viên làm thêm giờ cuối tuần.",
    ],
    correctIndex: 1,
    explanationVi:
      "'compare the warranty terms before presenting to finance' = so sánh điều khoản bảo hành trước khi trình phòng tài chính.",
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
    accent: "en-AU",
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
  {
    id: "p4-4",
    part: 4,
    partLabel: "Part 4 • Thông báo ngắn",
    topic: "Bản tin sân bay & Công tác",
    audioScript:
      "Good evening, passengers waiting for Flight 408 to Singapore. Due to a brief weather delay on the runway, boarding has been shifted from Gate 14 to Gate 19 and will now begin at seven forty-five. Complimentary refreshments are available at the airline lounge near Gate 19.",
    accent: "en-CA",
    question: "Cổng lên máy bay của chuyến bay 408 đã được đổi sang đâu?",
    options: ["Cổng 14", "Cổng 19", "Cổng 8", "Cổng 24"],
    correctIndex: 1,
    explanationVi: "'boarding has been shifted from Gate 14 to Gate 19'.",
  },
];

export const TOEIC_SPEAKING_POOL: ToeicSpeakingTask[] = [
  {
    id: "ts-read-1",
    partLabel: "Q1–2 • Đọc to đoạn văn (Read Aloud)",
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
    partLabel: "Q1–2 • Đọc to đoạn văn (Read Aloud)",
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
    partLabel: "Q3–4 • Mô tả tranh công sở (Describe a Picture)",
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
    id: "ts-pic-2",
    partLabel: "Q3–4 • Mô tả tranh lễ tân (Describe a Picture)",
    type: "describe_picture",
    promptEn:
      "Describe the reception desk scene shown in the picture in as much detail as possible.",
    promptVi: "Mô tả không gian sảnh công ty, lễ tân đang đưa thẻ khách và vị khách cầm cặp da.",
    targetSample:
      "This picture shows a bright office lobby at Horizon Tower. A receptionist behind the front desk is handing a visitor badge to a businessman in a dark suit who is carrying a brown leather briefcase.",
    imageUrl: "/images/reception-desk.svg",
    speakSeconds: 35,
  },
  {
    id: "ts-info-1",
    partLabel: "Q8–10 • Trả lời theo lịch trình (Respond Using Info)",
    type: "respond_info",
    promptEn:
      "A colleague asks: 'I missed the morning announcement. What time does the Data Analytics Workshop start, and is there anything scheduled right after lunch?'",
    promptVi:
      "Đọc bảng lịch trình bên dưới và trả lời chính xác giờ của Data Analytics Workshop và phiên ngay sau bữa trưa.",
    targetSample:
      "The Data Analytics Workshop starts at ten thirty in Room B2. Right after lunch, at one thirty, there is a Customer Experience Panel led by Maria Lopez in the Main Hall.",
    infoTable: {
      title: "Horizon Tech Summit — Friday Agenda",
      subtitle: "Grand Convention Center • Floor 3",
      rows: [
        { time: "09:00 – 10:15", event: "Opening Keynote", detail: "Main Hall • CEO David Lin" },
        { time: "10:30 – 12:00", event: "Data Analytics Workshop", detail: "Room B2 • Dr. Kenji Sato" },
        { time: "12:00 – 13:30", event: "Networking Lunch", detail: "Garden Terrace (Complimentary)" },
        { time: "13:30 – 15:00", event: "Customer Experience Panel", detail: "Main Hall • Maria Lopez" },
      ],
    },
    speakSeconds: 30,
  },
  {
    id: "ts-resp-1",
    partLabel: "Q10 • Đề xuất giải pháp (Propose a Solution)",
    type: "propose_solution",
    promptEn:
      "A key client emails to say they cannot attend tomorrow's 9 AM product demo because of a flight delay. How would you respond and propose a practical solution?",
    promptVi:
      "Đưa ra phản hồi lịch sự (cảm thông → đề xuất 2 phương án giờ mới hoặc họp online → chốt bước tiếp theo).",
    targetSample:
      "I completely understand how frustrating flight delays can be. We can easily push the product demo to tomorrow afternoon at three o'clock, or hold a quick virtual walkthrough once you land. Please let me know which option works best for your schedule.",
    speakSeconds: 45,
  },
  {
    id: "ts-opinion-1",
    partLabel: "Q11 • Nêu quan điểm (Express an Opinion)",
    type: "express_opinion",
    promptEn:
      "Do you agree or disagree that hybrid work (combining home and office days) improves team productivity? Give specific reasons to support your opinion.",
    promptVi:
      "Cấu trúc OREO chuẩn ETS Q11: Nêu quan điểm rõ → 2 lý do + ví dụ ngắn → Chốt lại quan điểm trong 45–60 giây.",
    targetSample:
      "I strongly agree that hybrid work improves team productivity. First, working from home two or three days a week saves commuting time and helps employees focus deeply on complex tasks. Second, coming into the office on shared collaboration days strengthens communication and team spirit. Therefore, a balanced hybrid schedule delivers the best results for both staff and companies.",
    speakSeconds: 60,
  },
];

// Curated Weekly Auto-Updated TOEIC L&S Exams Feed
export const WEEKLY_TOEIC_EXAMS: ToeicMockExam[] = [
  {
    id: "exam-2026-lr990-01",
    code: "TOEIC-LR990-2026-01",
    title: "Đề Thi thử TOEIC 990 (L&R + Speaking) — Đủ Part 1–7 chuẩn ETS",
    updatedAt: "07/12/2026 (Đề 990 mới nhất)",
    source: "weekly-feed",
    format: "lr990",
    difficulty: "B1+ (600–700)",
    durationMinutes: 25,
    listeningQuestions: [
      TOEIC_LISTENING_POOL[0],
      TOEIC_LISTENING_POOL[1],
      TOEIC_LISTENING_POOL[4],
      TOEIC_LISTENING_POOL[5],
      TOEIC_LISTENING_POOL[8],
      TOEIC_LISTENING_POOL[9],
      TOEIC_LISTENING_POOL[12],
      TOEIC_LISTENING_POOL[13],
    ],
    readingQuestions: [
      TOEIC_READING_QUESTIONS[0],
      TOEIC_READING_QUESTIONS[1],
      TOEIC_READING_QUESTIONS[2],
      TOEIC_READING_QUESTIONS[3],
      TOEIC_READING_QUESTIONS[4],
      TOEIC_READING_QUESTIONS[5],
      TOEIC_READING_QUESTIONS[12],
      TOEIC_READING_QUESTIONS[13],
      TOEIC_READING_QUESTIONS[14],
      TOEIC_READING_QUESTIONS[15],
      TOEIC_READING_QUESTIONS[20],
      TOEIC_READING_QUESTIONS[21],
      TOEIC_READING_QUESTIONS[22],
    ],
    speakingTasks: [
      TOEIC_SPEAKING_POOL[0],
      TOEIC_SPEAKING_POOL[2],
      TOEIC_SPEAKING_POOL[5],
    ],
  },
  {
    id: "exam-2026-w49",
    code: "TOEIC-LS-2026-W49",
    title: "Đề chuẩn TOEIC L&S Tuần 49 — Giao tiếp Công sở & Dự án (Mini)",
    updatedAt: "05/12/2026 (Mới cập nhật)",
    source: "weekly-feed",
    format: "mini",
    difficulty: "B1+ (600–700)",
    durationMinutes: 12,
    listeningQuestions: [
      TOEIC_LISTENING_POOL[0],
      TOEIC_LISTENING_POOL[1],
      TOEIC_LISTENING_POOL[4],
      TOEIC_LISTENING_POOL[5],
      TOEIC_LISTENING_POOL[8],
      TOEIC_LISTENING_POOL[9],
      TOEIC_LISTENING_POOL[12],
      TOEIC_LISTENING_POOL[13],
    ],
    speakingTasks: [
      TOEIC_SPEAKING_POOL[0],
      TOEIC_SPEAKING_POOL[2],
      TOEIC_SPEAKING_POOL[5],
    ],
  },
  {
    id: "exam-2026-full-01",
    code: "TOEIC-LS-STD-01",
    title: "Đề Chuẩn Mở rộng ETS — Đủ Part 1–4 Listening & Speaking Q1–Q11",
    updatedAt: "05/12/2026 (Đề chuẩn đầy đủ)",
    source: "weekly-feed",
    format: "standard",
    difficulty: "B2 (700+)",
    durationMinutes: 20,
    listeningQuestions: [
      TOEIC_LISTENING_POOL[0],
      TOEIC_LISTENING_POOL[1],
      TOEIC_LISTENING_POOL[2],
      TOEIC_LISTENING_POOL[4],
      TOEIC_LISTENING_POOL[5],
      TOEIC_LISTENING_POOL[6],
      TOEIC_LISTENING_POOL[8],
      TOEIC_LISTENING_POOL[9],
      TOEIC_LISTENING_POOL[10],
      TOEIC_LISTENING_POOL[12],
      TOEIC_LISTENING_POOL[13],
      TOEIC_LISTENING_POOL[14],
    ],
    speakingTasks: [
      TOEIC_SPEAKING_POOL[0],
      TOEIC_SPEAKING_POOL[2],
      TOEIC_SPEAKING_POOL[4],
      TOEIC_SPEAKING_POOL[5],
      TOEIC_SPEAKING_POOL[6],
    ],
  },
  {
    id: "exam-2026-w48",
    code: "TOEIC-LS-2026-W48",
    title: "Đề chuẩn TOEIC L&S Tuần 48 — Khách hàng & Logistics (Mini)",
    updatedAt: "28/11/2026",
    source: "weekly-feed",
    format: "mini",
    difficulty: "B1 (550–650)",
    durationMinutes: 12,
    listeningQuestions: [
      TOEIC_LISTENING_POOL[2],
      TOEIC_LISTENING_POOL[3],
      TOEIC_LISTENING_POOL[6],
      TOEIC_LISTENING_POOL[7],
      TOEIC_LISTENING_POOL[10],
      TOEIC_LISTENING_POOL[11],
      TOEIC_LISTENING_POOL[14],
      TOEIC_LISTENING_POOL[15],
    ],
    speakingTasks: [
      TOEIC_SPEAKING_POOL[1],
      TOEIC_SPEAKING_POOL[3],
      TOEIC_SPEAKING_POOL[6],
    ],
  },
];

/**
 * Generates a fresh randomized TOEIC L&S Mock Exam covering Parts 1-4 Listening
 * and TOEIC Speaking tasks (mini or standard Q1-Q11 format).
 */
export function buildProceduralToeicExam(
  sequenceNum: number,
  format: "mini" | "standard" = "mini"
): ToeicMockExam {
  const byPart = (p: 1 | 2 | 3 | 4) =>
    TOEIC_LISTENING_POOL.filter((q) => q.part === p);

  const pickN = <T,>(arr: T[], count: number, seedOffset: number): T[] => {
    const copy = [...arr];
    const rotated = copy.map(
      (_, i) => copy[(i + sequenceNum + seedOffset) % copy.length]
    );
    return rotated.slice(0, Math.min(count, rotated.length));
  };

  const perPart = format === "standard" ? 3 : 2;
  const listeningQuestions = [
    ...pickN(byPart(1), perPart, 0),
    ...pickN(byPart(2), perPart, 1),
    ...pickN(byPart(3), perPart, 2),
    ...pickN(byPart(4), perPart, 1),
  ];

  const readTasks = TOEIC_SPEAKING_POOL.filter((t) => t.type === "read_aloud");
  const picTasks = TOEIC_SPEAKING_POOL.filter((t) => t.type === "describe_picture");
  const infoTask = TOEIC_SPEAKING_POOL.find((t) => t.type === "respond_info")!;
  const solTask = TOEIC_SPEAKING_POOL.find((t) => t.type === "propose_solution")!;
  const opTask = TOEIC_SPEAKING_POOL.find((t) => t.type === "express_opinion")!;

  const speakingTasks =
    format === "standard"
      ? [
          readTasks[sequenceNum % readTasks.length],
          picTasks[sequenceNum % picTasks.length],
          infoTask,
          solTask,
          opTask,
        ]
      : [
          readTasks[sequenceNum % readTasks.length],
          picTasks[sequenceNum % picTasks.length],
          sequenceNum % 2 === 0 ? solTask : opTask,
        ];

  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();

  return {
    id: `exam-ai-${Date.now()}`,
    code: `TOEIC-LS-AI-${String(sequenceNum).padStart(2, "0")}`,
    title:
      format === "standard"
        ? `Đề TOEIC L&S Mở rộng #${sequenceNum} — Đủ Part 1–4 & Q1–Q11`
        : `Đề TOEIC L&S Tự động #${sequenceNum} — Tổng hợp Part 1–4 & Speaking`,
    updatedAt: `${dd}/${mm}/${yyyy} • Vừa cập nhật`,
    source: "ai-generated",
    format,
    difficulty:
      format === "standard"
        ? "B2 (700+)"
        : sequenceNum % 2 === 0
        ? "B1+ (600–700)"
        : "B1 (550–650)",
    durationMinutes: format === "standard" ? 20 : 12,
    listeningQuestions,
    speakingTasks,
  };
}

/**
 * Converts Listening accuracy (%) -> ETS TOEIC Listening scale (5 - 495, step 5)
 * and Speaking AI score (%) -> ETS TOEIC Speaking scale (0 - 200, step 10) + Official ETS Level (1 - 8)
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
  const speakingLevel = getEtsSpeakingLevel(speaking200);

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
 * Generates a genuinely adaptive 30-day or 60-day roadmap based on Listening vs Speaking balance,
 * specific weak areas, and goalType, while preserving completedTaskIds.
 */
export function buildPersonalizedRoadmap(params: {
  sourceLabel: string;
  listening495: number;
  reading495?: number;
  speaking200: number;
  cefr: string;
  goalType: "office" | "toeic";
  planDays: 30 | 60;
  weaknesses: string[];
  completedTaskIds?: string[];
}): ActiveRoadmapState {
  const {
    sourceLabel,
    listening495,
    reading495 = 310,
    speaking200,
    cefr,
    goalType,
    planDays,
    weaknesses,
    completedTaskIds = [],
  } = params;

  const doneSet = new Set(completedTaskIds);
  const listeningNorm = listening495 / 495;
  const speakingNorm = speaking200 / 200;

  let track: "speaking-focus" | "listening-focus" | "balanced" = "balanced";
  let listeningPct = 35;
  let pronunciationPct = 35;
  let roleplayPct = 30;
  let studyDirectionSummary = "";

  if (speakingNorm + 0.08 < listeningNorm) {
    track = "speaking-focus";
    listeningPct = 25;
    pronunciationPct = 45;
    roleplayPct = 30;
    studyDirectionSummary =
      "Khả năng Nghe hiểu của bạn đang nhỉnh hơn Nói. Lộ trình tự động ưu tiên 75% thời lượng cho Luyện Nói AI (chuẩn hóa âm cuối, trọng âm, mô tả tranh & Q11) và AI Role-play để biến vốn từ nghe được thành phản xạ nói trôi chảy.";
  } else if (listeningNorm + 0.08 < speakingNorm) {
    track = "listening-focus";
    listeningPct = 50;
    pronunciationPct = 25;
    roleplayPct = 25;
    studyDirectionSummary =
      "Bạn có phản xạ Nói khá tốt nhưng còn hụt chi tiết khi Nghe nhanh (Part 2–4, đa giọng US/UK/AU/CA). Lộ trình tự động dồn 50% thời gian cho Shadowing + Dictation tốc độ 1.0x–1.15x và luyện đề TOEIC Listening theo từng Part.";
  } else {
    track = "balanced";
    listeningPct = 35;
    pronunciationPct = 35;
    roleplayPct = 30;
    studyDirectionSummary =
      goalType === "toeic"
        ? "Hai kỹ năng Nghe và Nói của bạn khá cân bằng. Lộ trình tập trung song song đề TOEIC L&S đầy đủ Part 1–4 + Speaking Q1–Q11 và nâng cấp diễn đạt lên B2 (Answer Polisher) để bứt phá mốc điểm mục tiêu."
        : "Nền tảng Nghe–Nói của bạn khá đồng đều. Hãy duy trì Shadowing công sở hằng ngày + 3 buổi AI Role-play thực tế mỗi tuần kết hợp ôn cụm từ SRS để nói tự nhiên chuẩn B2.";
  }

  const targetListening495 = Math.min(
    495,
    Math.max(350, Math.round((listening495 + 75) / 5) * 5)
  );
  const targetReading495 = Math.min(
    495,
    Math.max(350, Math.round((reading495 + 80) / 5) * 5)
  );
  const targetSpeaking200 = Math.min(
    200,
    Math.max(140, Math.round((speaking200 + 30) / 10) * 10)
  );

  const unitLabel = planDays === 30 ? "Tuần" : "Giai đoạn";
  const rangeLabels =
    planDays === 30
      ? ["Ngày 1–7", "Ngày 8–14", "Ngày 15–22", "Ngày 23–30"]
      : ["Ngày 1–15", "Ngày 16–30", "Ngày 31–45", "Ngày 46–60"];

  const primaryWeakness = weaknesses[0] || "Trọng âm & nối âm công sở";
  const mkTask = (id: string, label: string, href: string) => ({
    id,
    label,
    href,
    done: doneSet.has(id),
  });

  const weeks: RoadmapWeekPlan[] =
    track === "speaking-focus"
      ? [
          {
            id: "w1",
            phase: `${unitLabel} 1 (${rangeLabels[0]})`,
            focus: `Chuẩn hóa phát âm & khắc phục: ${primaryWeakness}`,
            priorityTag: "Ưu tiên Nói",
            tasks: [
              mkTask("sp-w1-1", "Luyện Read Aloud (Q1–2) đạt ≥ 82 điểm IPA", "/speaking"),
              mkTask("sp-w1-2", "Đọc & thuộc 8 cụm từ công sở SRS (âm /θ/, -s, -ed)", "/vocabulary"),
              mkTask("sp-w1-3", "Shadowing hội thoại dự án tốc độ 0.9x để bắt ngữ điệu", "/listening"),
            ],
          },
          {
            id: "w2",
            phase: `${unitLabel} 2 (${rangeLabels[1]})`,
            focus: "Phản xạ Mô tả tranh (Q3–4) & Trả lời theo lịch trình (Q8–10)",
            priorityTag: "Tăng độ trôi chảy",
            tasks: [
              mkTask("sp-w2-1", "Hoàn thành 2 bài Describe a Picture có đếm ngược chuẩn ETS", "/speaking"),
              mkTask("sp-w2-2", "Luyện Q8–10: Đọc bảng lịch trình hội nghị & trả lời trong 30s", "/speaking"),
              mkTask("sp-w2-3", "AI Role-play: Báo cáo tiến độ với sếp & dùng câu B2", "/roleplay"),
            ],
          },
          {
            id: "w3",
            phase: `${unitLabel} 3 (${rangeLabels[2]})`,
            focus: "Đề xuất giải pháp & Nêu quan điểm chuẩn TOEIC Q11",
            priorityTag: "Nâng cấp B2",
            tasks: [
              mkTask("sp-w3-1", "Luyện Q11 Express an Opinion (cấu trúc OREO 60 giây)", "/speaking"),
              mkTask("sp-w3-2", "AI Role-play: Xử lý khiếu nại khách hàng & đàm phán ngân sách", "/roleplay"),
              mkTask("sp-w3-3", "Làm bài Listening Part 2–3 để duy trì phong độ nghe", "/listening"),
            ],
          },
          {
            id: "w4",
            phase: `${unitLabel} 4 (${rangeLabels[3]})`,
            focus: "Thi thử TOEIC L&S Mở rộng & Chốt mốc Speaking 160+",
            priorityTag: "Bứt phá điểm số",
            tasks: [
              mkTask("sp-w4-1", "Thi thử đề TOEIC L&S chuẩn ETS (chế độ nghe 1 lần)", "/toeic-test"),
              mkTask("sp-w4-2", "Ôn lại toàn bộ từ SRS mức 'Cần ôn lại' bằng Quiz nghe", "/vocabulary"),
            ],
          },
        ]
      : track === "listening-focus"
      ? [
          {
            id: "w1",
            phase: `${unitLabel} 1 (${rangeLabels[0]})`,
            focus: `Bắt từ khóa nhanh & khắc phục: ${primaryWeakness}`,
            priorityTag: "Ưu tiên Nghe",
            tasks: [
              mkTask("ls-w1-1", "Luyện Part 2 Hỏi–Đáp nhanh đa giọng US/UK/AU", "/listening"),
              mkTask("ls-w1-2", "Chép chính tả (Dictation) bài họp dự án đạt ≥ 85%", "/listening"),
              mkTask("ls-w1-3", "Làm Quiz nghe 10 cụm từ công sở trọng tâm", "/vocabulary"),
            ],
          },
          {
            id: "w2",
            phase: `${unitLabel} 2 (${rangeLabels[1]})`,
            focus: "Nghe hội thoại dài Part 3 & Thông báo Part 4 tốc độ 1.0x",
            priorityTag: "Củng cố chi tiết",
            tasks: [
              mkTask("ls-w2-1", "Hoàn thành bài nghe Part 3: Đổi phòng hội nghị (UK/CA)", "/listening"),
              mkTask("ls-w2-2", "Hoàn thành bài nghe Part 4: Thông báo & Thư thoại (US/AU)", "/listening"),
              mkTask("ls-w2-3", "Luyện Describe a Picture & Read Aloud giữ nhịp phát âm", "/speaking"),
            ],
          },
          {
            id: "w3",
            phase: `${unitLabel} 3 (${rangeLabels[2]})`,
            focus: "Tăng tốc độ nghe 1.15x không cần phụ đề tiếng Việt",
            priorityTag: "Tăng tốc phản xạ",
            tasks: [
              mkTask("ls-w3-1", "Shadowing tốc độ 1.15x (ẩn dịch VI) trên 2 bài Part 3–4", "/listening"),
              mkTask("ls-w3-2", "Thi thử đề TOEIC Mini ở Chế độ Thi thật (nghe 1 lần)", "/toeic-test"),
              mkTask("ls-w3-3", "AI Role-play: Gọi đồ giọng UK & Xử lý giao hàng giọng AU", "/roleplay"),
            ],
          },
          {
            id: "w4",
            phase: `${unitLabel} 4 (${rangeLabels[3]})`,
            focus: "Thi thử TOEIC L&S Mở rộng & Chốt mốc Listening 400+",
            priorityTag: "Bứt phá điểm số",
            tasks: [
              mkTask("ls-w4-1", "Sinh & làm đề TOEIC L&S chuẩn đầy đủ (12 Nghe + 5 Nói)", "/toeic-test"),
              mkTask("ls-w4-2", "Luyện Q11 Express an Opinion để nâng điểm Speaking đồng đều", "/speaking"),
            ],
          },
        ]
      : [
          {
            id: "w1",
            phase: `${unitLabel} 1 (${rangeLabels[0]})`,
            focus: `Củng cố nền tảng & khắc phục: ${primaryWeakness}`,
            priorityTag: "Ưu tiên cao nhất",
            tasks: [
              mkTask("w1-t1", "Shadowing bài họp dự án (tốc độ 0.9x → 1.0x)", "/listening"),
              mkTask("w1-t2", "Read Aloud & sửa IPA các từ màu đỏ/vàng", "/speaking"),
              mkTask("w1-t3", "Học & luyện đọc 10 mẫu câu công sở chuẩn US/UK (SRS)", "/vocabulary"),
            ],
          },
          {
            id: "w2",
            phase: `${unitLabel} 2 (${rangeLabels[1]})`,
            focus:
              goalType === "toeic"
                ? "Tăng điểm TOEIC Part 1–3 & Mô tả tranh / Lịch trình (Q3–10)"
                : "Giao tiếp họp nhóm, điện thoại & mô tả tình huống mạch lạc",
            priorityTag: "Củng cố nền tảng",
            tasks: [
              mkTask("w2-t1", "Hoàn thành chế độ Dictation (chép chính tả) ≥ 85%", "/listening"),
              mkTask("w2-t2", "Luyện Describe a Picture & Q8–10 Lịch trình có đếm ngược", "/speaking"),
              mkTask("w2-t3", "Làm 1 đề thi thử TOEIC L&S tự động để đo tiến bộ", "/toeic-test"),
            ],
          },
          {
            id: "w3",
            phase: `${unitLabel} 3 (${rangeLabels[2]})`,
            focus: "Giao tiếp thực tế & Xử lý tình huống công sở (B1+ → B2)",
            priorityTag: "Ứng dụng thực tế",
            tasks: [
              mkTask("w3-t1", "AI Role-play: Báo cáo tiến độ với sếp & áp dụng câu B2", "/roleplay"),
              mkTask("w3-t2", "AI Role-play: Phỏng vấn xin việc / Xử lý sự cố khách hàng", "/roleplay"),
              mkTask("w3-t3", "Luyện Propose a Solution & Express an Opinion (Q11)", "/speaking"),
            ],
          },
          {
            id: "w4",
            phase: `${unitLabel} 4 (${rangeLabels[3]})`,
            focus: "Tăng tốc độ 130+ WPM & Thi thử TOEIC L&S tổng kết",
            priorityTag: "Bứt phá điểm số",
            tasks: [
              mkTask("w4-t1", "Shadowing tốc độ 1.15x (ẩn dịch VI) bài Part 4 thông báo", "/listening"),
              mkTask("w4-t2", "Thi đề TOEIC L&S Mở rộng ở Chế độ Thi thật — vượt target", "/toeic-test"),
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
    estimatedReading495: reading495,
    estimatedSpeaking200: speaking200,
    targetListening495,
    targetReading495,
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
