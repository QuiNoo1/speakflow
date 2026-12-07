import type {
  GrammarLesson,
  ToeicReadingPassage,
  ToeicReadingQuestion,
} from "@/types/toeic";

export function convertReadingPctTo495(accuracyPct: number): number {
  const raw = Math.round((125 + (accuracyPct / 100) * 370) / 5) * 5;
  return Math.min(495, Math.max(115, raw));
}

export const TOEIC_READING_PASSAGES: ToeicReadingPassage[] = [
  {
    id: "p6-memo-1",
    part: 6,
    passageType: "Email nội bộ (Part 6 • Text Completion)",
    title: "Internal Memo: Upgraded Expense Reimbursement Portal",
    subtitle: "To: All Staff | From: Finance Department | Date: October 12",
    body: `Starting next Monday, October 19, all employees must submit travel and client meal receipts through our upgraded online portal rather than sending paper forms to the accounting office. The new platform was designed to make the approval workflow significantly faster and more [13].

To avoid processing delays, please upload clear digital copies of itemized receipts within seven business days of your trip. [14] Receipts submitted without a manager's digital sign-off will automatically be returned for revision.

Once your claim is approved, funds will be deposited [15] into your payroll bank account within five working days. If you need assistance setting up your profile, please attend one of the short walkthrough sessions [16] in Conference Room B this Thursday afternoon.`,
  },
  {
    id: "p6-email-2",
    part: 6,
    passageType: "Email chăm sóc khách hàng (Part 6 • Text Completion)",
    title: "Notice of Scheduled Cloud Maintenance & Free Storage Upgrade",
    subtitle: "From: CloudSync Support | To: Enterprise Subscribers",
    body: `Dear Valued Customer,

We are writing to inform you that CloudSync will perform essential server maintenance this Sunday, November 8, between 1:00 A.M. and 3:30 A.M. EST. [17] this brief window, file synchronization will be temporarily unavailable, although locally saved files will remain fully accessible.

This upgrade is part of our ongoing commitment to delivering [18] security and faster upload speeds for global teams. [19] As a token of appreciation for your patience, we are adding 50 GB of complimentary cloud storage to your team workspace at no extra charge.

Should your IT administrator have any questions, please reach out to our 24/7 support desk [20] your earliest convenience.`,
  },
  {
    id: "p7-single-1",
    part: 7,
    passageType: "Thông báo công ty (Part 7 • Single Passage)",
    title: "NOTICE: Downtown Branch Relocation & Parking Permits",
    subtitle: "BrightPath Consulting • Effective November 1",
    body: `Effective November 1, our Downtown Branch will relocate from 210 Mercer Avenue to the newly renovated Riverfront Business Center at 480 Harbor Drive, Suites 600–620. The new office offers 35% more meeting space, four soundproof client video booths, and direct indoor access to the Harbor Metro Station.

All staff members who currently hold a monthly parking pass at the Mercer Garage must return their access cards to the Facilities Desk by October 27 to avoid being billed for November. Employees who wish to apply for a subsidized parking permit at Riverfront Garage should complete Form P-14 on the company intranet no later than October 24. Because spaces are limited to 60 vehicles, permits will be assigned in the order applications are received.

To ensure a smooth transition, professional movers will pack and transport all desktop monitors and labeled crates on Friday evening, October 30. Staff are asked to clear personal belongings from their desks before leaving at 4:00 P.M. that day.`,
  },
  {
    id: "p7-single-2",
    part: 7,
    passageType: "Lịch trình hội nghị (Part 7 • Single Passage)",
    title: "Annual Southeast Logistics Forum — Attendee Guide",
    subtitle: "Hosted by PortLine Association • November 14 • Grand Civic Hall",
    body: `Welcome to the 9th Annual Southeast Logistics Forum! Registration desks in the North Atrium open at 8:00 A.M., where attendees can pick up name badges and printed workshop directories. Complimentary coffee and pastries will be served until 8:50 A.M.

Morning sessions feature our keynote address on automated warehouse routing by Dr. Elena Cho (9:00 A.M., Auditorium A), followed by breakout roundtables on cross-border customs compliance at 10:45 A.M. Please note that the "Green Packaging Solutions" roundtable originally listed for Room 204 has been moved to Room 310 to accommodate higher registration numbers.

Lunch is provided on the River Terrace from 12:15 P.M. to 1:30 P.M. Attendees who indicated dietary restrictions when registering should present the green voucher attached to their badge at Station 3. Digital slide decks from all speakers will be emailed to registered participants within 48 hours after the event concludes.`,
  },
  {
    id: "p7-double-1",
    part: 7,
    passageType: "Đoạn văn kép: Email + Xác nhận đơn hàng (Part 7 • Double Passage)",
    title: "Document 1: Email from Rachel Kim to Olive & Thyme Catering",
    subtitle: "Date: May 4 | Subject: Catering Order #OT-442 (May 12 Workshop)",
    body: `Hello Marco,

I'm writing to adjust our catering order (#OT-442) for the leadership workshop we're hosting next Tuesday, May 12, at Horizon Tower (Floor 8). We originally ordered lunch boxes for 35 guests, but ten additional regional managers confirmed attendance this morning, bringing our final headcount to 45.

Could you please add 10 more Mediterranean Chicken lunch boxes? Also, two of our new attendees have gluten allergies, so please switch two of the standard pasta trays to gluten-free quinoa bowls. We still need setup completed by 11:30 A.M. before the noon break. Please send an updated invoice so our finance team can process payment before Friday.

Best regards,
Rachel Kim — Events Coordinator`,
    secondTitle: "Document 2: Revised Order Confirmation #OT-442-R",
    secondBody: `Olive & Thyme Corporate Catering — Order Summary
Client: Horizon Tower (Attn: Rachel Kim) | Event Date: May 12 | Setup Time: 11:15 A.M.

• 43x Signature Lunch Boxes (incl. 10 added Mediterranean Chicken) — $16.00 each
• 2x Gluten-Free Quinoa & Roasted Vegetable Bowls — $18.00 each
• Complimentary Beverage Dispenser (Iced Tea & Sparkling Water) — Included for orders over 40 guests
• Express Delivery & Table Setup Fee — Waived (Loyalty Member)

Total Balance Due: $724.00 (Payment due by May 11 via bank transfer or corporate card).
Note from Marco: Since your group now exceeds 40 guests, you automatically qualify for our complimentary beverage station! Our driver will arrive 15 minutes early at 11:15 A.M. to ensure smooth elevator access.`,
  },
];

export const TOEIC_READING_QUESTIONS: ToeicReadingQuestion[] = [
  // ==================== PART 5 (12 Questions) ====================
  {
    id: "r5-1",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Từ loại (Word Form)",
    question:
      "Ms. Tanaka reviewed the quarterly budget proposal _______ before presenting it to the board of directors.",
    options: ["careful", "carefully", "carefulness", "caring"],
    correctIndex: 1,
    explanationVi:
      "Cần trạng từ (Adv) bổ nghĩa cho động từ thường 'reviewed' → chọn 'carefully' (một cách cẩn thận).",
  },
  {
    id: "r5-2",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Giới từ vs. Liên từ",
    question:
      "_______ the unexpected shipment delay at customs, our operations team still fulfilled all customer orders on time.",
    options: ["Although", "Despite", "Because", "Unless"],
    correctIndex: 1,
    explanationVi:
      "Phía sau chỗ trống là một cụm danh từ ('the unexpected shipment delay'), không có động từ chia thì → dùng giới từ 'Despite' (Mặc dù). 'Although / Because / Unless' phải đi với mệnh đề (S + V).",
  },
  {
    id: "r5-3",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Thì & Hòa hợp Chủ–Vị",
    question:
      "By the time the new logistics center opens next spring, the company _______ over fifty local technicians.",
    options: ["hires", "hired", "will have hired", "has been hiring"],
    correctIndex: 2,
    explanationVi:
      "Cấu trúc kinh điển TOEIC: 'By the time + S + V (hiện tại đơn), S + will have + V3/ed' (tương lai hoàn thành — diễn tả hành động hoàn tất trước một mốc tương lai).",
  },
  {
    id: "r5-4",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Câu bị động & Phân từ",
    question:
      "All receipts _______ for reimbursement must include the vendor's name, transaction date, and itemized total.",
    options: ["submitting", "submitted", "submit", "submission"],
    correctIndex: 1,
    explanationVi:
      "Rút gọn mệnh đề quan hệ dạng bị động: 'All receipts (which are) submitted for reimbursement...' → chọn quá khứ phân từ 'submitted'.",
  },
  {
    id: "r5-5",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Từ loại (Word Form)",
    question:
      "The marketing director praised the graphic design team for their _______ approach to the mobile campaign.",
    options: ["innovate", "innovation", "innovative", "innovatively"],
    correctIndex: 2,
    explanationVi:
      "Đứng giữa tính từ sở hữu 'their' và danh từ 'approach' → cần tính từ (Adj) bổ nghĩa cho danh từ → chọn 'innovative' (sáng tạo, đổi mới).",
  },
  {
    id: "r5-6",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Mệnh đề quan hệ",
    question:
      "Employees _______ laptops require a security software patch should bring them to the IT help desk by 3:00 P.M.",
    options: ["who", "whom", "whose", "which"],
    correctIndex: 2,
    explanationVi:
      "Phía sau chỗ trống là danh từ 'laptops' (máy tính xách tay của nhân viên) → cần đại từ quan hệ chỉ sở hữu 'whose' (whose + Noun).",
  },
  {
    id: "r5-7",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Từ vựng công sở",
    question:
      "To _______ operating costs during the winter quarter, the facility manager installed motion-sensor lighting on every floor.",
    options: ["minimize", "expand", "postpone", "hesitate"],
    correctIndex: 0,
    explanationVi:
      "Dịch nghĩa: Để giảm thiểu chi phí vận hành ('minimize operating costs'), quản lý tòa nhà đã lắp đèn cảm biến chuyển động.",
  },
  {
    id: "r5-8",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Giới từ vs. Liên từ",
    question:
      "Please notify the front desk at least 24 hours in advance _______ you need to cancel your conference room reservation.",
    options: ["in case", "due to", "regardless of", "instead of"],
    correctIndex: 0,
    explanationVi:
      "Phía sau là mệnh đề đầy đủ ('you need to cancel...') → chọn liên từ 'in case' (trong trường hợp). Các đáp án B, C, D đều là cụm giới từ đi với danh từ/V-ing.",
  },
  {
    id: "r5-9",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Thì & Hòa hợp Chủ–Vị",
    question:
      "Neither the project coordinator nor the regional managers _______ notified about the venue change yesterday.",
    options: ["was", "were", "is", "has been"],
    correctIndex: 1,
    explanationVi:
      "Cấu trúc 'Neither A nor B + V' chia động từ theo chủ ngữ B gần nhất ('the regional managers' — số nhiều) kết hợp dấu hiệu quá khứ 'yesterday' → chọn 'were'.",
  },
  {
    id: "r5-10",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Đại từ & Phản thân",
    question:
      "Because the catering team was short-staffed, the event organizer arranged the welcome refreshments _______.",
    options: ["she", "her", "hers", "herself"],
    correctIndex: 3,
    explanationVi:
      "Cần đại từ phản thân đặt cuối câu để nhấn mạnh 'tự tay cô ấy làm' → chọn 'herself'.",
  },
  {
    id: "r5-11",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Từ vựng công sở",
    question:
      "The updated onboarding handbook is _______ on the company intranet for all newly hired engineers.",
    options: ["accessible", "punctual", "generous", "frequent"],
    correctIndex: 0,
    explanationVi:
      "Cụm hay gặp trong TOEIC: 'be accessible on the intranet' (có thể truy cập được trên mạng nội bộ).",
  },
  {
    id: "r5-12",
    part: 5,
    partLabel: "Part 5 • Hoàn thành câu",
    grammarTag: "Câu điều kiện & Đảo ngữ",
    question:
      "_______ you encounter any technical issues during the live webinar, please contact our support team via chat.",
    options: ["Should", "Had", "Were", "Did"],
    correctIndex: 0,
    explanationVi:
      "Đảo ngữ câu điều kiện loại 1 rất phổ biến trong email TOEIC: 'Should + S + V nguyên mẫu (= If you should encounter...)' → chọn 'Should'.",
  },

  // ==================== PART 6 (8 Questions across 2 Passages) ====================
  {
    id: "r6-1",
    part: 6,
    partLabel: "Part 6 • Điền đoạn văn",
    grammarTag: "Từ loại (Word Form)",
    passageId: "p6-memo-1",
    question: "Chọn đáp án phù hợp cho chỗ trống [13]:",
    options: ["transparent", "transparently", "transparency", "transparents"],
    correctIndex: 0,
    explanationVi:
      "Cấu trúc song song với tính từ so sánh hơn 'faster and more + Adj' (make + O + Adj) → chọn tính từ 'transparent' (minh bạch).",
  },
  {
    id: "r6-2",
    part: 6,
    partLabel: "Part 6 • Điền đoạn văn",
    grammarTag: "Điền câu phù hợp ngữ cảnh",
    passageId: "p6-memo-1",
    question: "Chọn câu phù hợp nhất cho chỗ trống [14]:",
    options: [
      "The accounting office will remain closed for lunch between noon and 1:00 P.M.",
      "Each submission also requires brief approval from your direct supervisor inside the app.",
      "New business cards can be requested through the human resources portal.",
      "International flights must be booked at least three weeks ahead of departure.",
    ],
    correctIndex: 1,
    explanationVi:
      "Câu ngay sau [14] nhắc tới 'without a manager's digital sign-off' (thiếu chữ ký duyệt của quản lý) → câu [14] phải giới thiệu yêu cầu duyệt từ quản lý trực tiếp ('approval from your direct supervisor').",
  },
  {
    id: "r6-3",
    part: 6,
    partLabel: "Part 6 • Điền đoạn văn",
    grammarTag: "Từ loại (Word Form)",
    passageId: "p6-memo-1",
    question: "Chọn đáp án phù hợp cho chỗ trống [15]:",
    options: ["direct", "directly", "direction", "director"],
    correctIndex: 1,
    explanationVi:
      "Cần trạng từ bổ nghĩa cho động từ 'deposited' (được chuyển thẳng vào tài khoản) → chọn 'directly'.",
  },
  {
    id: "r6-4",
    part: 6,
    partLabel: "Part 6 • Điền đoạn văn",
    grammarTag: "Câu bị động & Phân từ",
    passageId: "p6-memo-1",
    question: "Chọn đáp án phù hợp cho chỗ trống [16]:",
    options: ["holding", "held", "hold", "will hold"],
    correctIndex: 1,
    explanationVi:
      "Rút gọn mệnh đề quan hệ bị động: 'walkthrough sessions (that are) held in Conference Room B' → chọn 'held'.",
  },
  {
    id: "r6-5",
    part: 6,
    partLabel: "Part 6 • Điền đoạn văn",
    grammarTag: "Giới từ vs. Liên từ",
    passageId: "p6-email-2",
    question: "Chọn đáp án phù hợp cho chỗ trống [17]:",
    options: ["While", "During", "Until", "Since"],
    correctIndex: 1,
    explanationVi:
      "Sau chỗ trống là cụm danh từ chỉ khoảng thời gian ('this brief window') → dùng giới từ 'During' (Trong suốt). 'While' cần đi với mệnh đề.",
  },
  {
    id: "r6-6",
    part: 6,
    partLabel: "Part 6 • Điền đoạn văn",
    grammarTag: "Từ vựng công sở",
    passageId: "p6-email-2",
    question: "Chọn đáp án phù hợp cho chỗ trống [18]:",
    options: ["enhanced", "crowded", "expired", "reluctant"],
    correctIndex: 0,
    explanationVi:
      "Collocation chuẩn công nghệ/công sở: 'enhanced security' (bảo mật được nâng cao).",
  },
  {
    id: "r6-7",
    part: 6,
    partLabel: "Part 6 • Điền đoạn văn",
    grammarTag: "Điền câu phù hợp ngữ cảnh",
    passageId: "p6-email-2",
    question: "Chọn câu phù hợp nhất cho chỗ trống [19]:",
    options: [
      "No action is required on your part before or after the maintenance window.",
      "Please mail a printed check to renew your annual enterprise license.",
      "Our downtown showroom will close early due to severe weather.",
      "We regret to inform you that your warranty period has already ended.",
    ],
    correctIndex: 0,
    explanationVi:
      "Email thông báo bảo trì hệ thống CloudSync tự động; câu A ('Không cần bạn thao tác gì trước hoặc sau khung giờ bảo trì') khớp hoàn hảo ngữ cảnh trấn an khách hàng.",
  },
  {
    id: "r6-8",
    part: 6,
    partLabel: "Part 6 • Điền đoạn văn",
    grammarTag: "Giới từ cố định",
    passageId: "p6-email-2",
    question: "Chọn đáp án phù hợp cho chỗ trống [20]:",
    options: ["in", "on", "at", "with"],
    correctIndex: 2,
    explanationVi:
      "Cụm cố định cực kỳ quen thuộc trong email TOEIC: 'at your earliest convenience' (ngay khi thuận tiện nhất cho bạn).",
  },

  // ==================== PART 7 (10 Questions across 3 Passages) ====================
  {
    id: "r7-1",
    part: 7,
    partLabel: "Part 7 • Đọc hiểu (Đơn)",
    grammarTag: "Chi tiết bài đọc",
    passageId: "p7-single-1",
    question: "What is mentioned as a benefit of the new Riverfront Business Center office?",
    options: [
      "Free daily lunch for all staff",
      "Direct indoor access to a metro station",
      "Unlimited free parking spaces for visitors",
      "Lower monthly rent than Mercer Avenue",
    ],
    correctIndex: 1,
    explanationVi:
      "Đoạn 1 nêu rõ văn phòng mới có thêm 35% diện tích họp, 4 phòng video cách âm và lối đi trong nhà nối thẳng tới ga tàu điện Harbor Metro.",
    evidenceQuote: "direct indoor access to the Harbor Metro Station",
  },
  {
    id: "r7-2",
    part: 7,
    partLabel: "Part 7 • Đọc hiểu (Đơn)",
    grammarTag: "Mốc thời gian & Hạn chót",
    passageId: "p7-single-1",
    question: "By what date must employees submit Form P-14 to request a parking permit?",
    options: ["October 24", "October 27", "October 30", "November 1"],
    correctIndex: 0,
    explanationVi:
      "Đoạn 2 quy định rõ hạn chót nộp mẫu đơn P-14 trên mạng nội bộ là muộn nhất ngày 24/10 (tránh nhầm 27/10 là hạn trả thẻ cũ ở Mercer Garage).",
    evidenceQuote: "complete Form P-14 on the company intranet no later than October 24",
  },
  {
    id: "r7-3",
    part: 7,
    partLabel: "Part 7 • Đọc hiểu (Đơn)",
    grammarTag: "Yêu cầu hành động",
    passageId: "p7-single-1",
    question: "What are staff asked to do before 4:00 P.M. on Friday, October 30?",
    options: [
      "Pack desktop monitors into boxes",
      "Meet with the building manager at Harbor Drive",
      "Remove personal items from their desks",
      "Pick up their new parking access cards",
    ],
    correctIndex: 2,
    explanationVi:
      "Đội vận chuyển chuyên nghiệp sẽ đóng gói màn hình, còn nhân viên được yêu cầu dọn đồ cá nhân khỏi bàn trước 4h chiều ngày 30/10.",
    evidenceQuote: "Staff are asked to clear personal belongings from their desks before leaving at 4:00 P.M.",
  },
  {
    id: "r7-4",
    part: 7,
    partLabel: "Part 7 • Đọc hiểu (Đơn)",
    grammarTag: "Thay đổi lịch trình",
    passageId: "p7-single-2",
    question: "Why was the 'Green Packaging Solutions' roundtable moved to Room 310?",
    options: [
      "Room 204 is undergoing audio repairs.",
      "More participants registered than originally expected.",
      "Dr. Elena Cho requested a larger stage.",
      "The North Atrium will be closed after 10:30 A.M.",
    ],
    correctIndex: 1,
    explanationVi:
      "Đoạn 2 giải thích phiên thảo luận được dời sang phòng 310 để đáp ứng số lượng đăng ký cao hơn dự kiến.",
    evidenceQuote: "moved to Room 310 to accommodate higher registration numbers",
  },
  {
    id: "r7-5",
    part: 7,
    partLabel: "Part 7 • Đọc hiểu (Đơn)",
    grammarTag: "Chi tiết bài đọc",
    passageId: "p7-single-2",
    question: "Who should use the green voucher at Station 3 during lunch?",
    options: [
      "Keynote speakers and panelists",
      "First-time attendees from outside the region",
      "Participants who requested special dietary meals",
      "Staff members managing registration desks",
    ],
    correctIndex: 2,
    explanationVi:
      "Đoạn 3 nêu rõ người tham dự có yêu cầu chế độ ăn đặc biệt ('dietary restrictions') xuất trình phiếu màu xanh tại quầy số 3.",
    evidenceQuote: "Attendees who indicated dietary restrictions when registering should present the green voucher",
  },
  {
    id: "r7-6",
    part: 7,
    partLabel: "Part 7 • Đọc hiểu (Đơn)",
    grammarTag: "Chi tiết bài đọc",
    passageId: "p7-single-2",
    question: "How will attendees receive the speakers' presentation slides?",
    options: [
      "Printed in the workshop directory at registration",
      "Sent by email within two days after the forum",
      "Downloaded via QR code at Station 3",
      "Mailed on USB drives next week",
    ],
    correctIndex: 1,
    explanationVi:
      "48 hours = two days; toàn bộ bộ slide điện tử sẽ được gửi qua email trong vòng 48 giờ sau khi sự kiện kết thúc.",
    evidenceQuote: "Digital slide decks from all speakers will be emailed to registered participants within 48 hours",
  },
  {
    id: "r7-7",
    part: 7,
    partLabel: "Part 7 • Đọc hiểu (Đoạn kép)",
    grammarTag: "Mục đích văn bản",
    passageId: "p7-double-1",
    question: "Why did Rachel Kim write to Marco on May 4?",
    options: [
      "To cancel the May 12 leadership workshop",
      "To increase the guest count and adjust dietary items on an existing order",
      "To complain about a late delivery at Horizon Tower",
      "To request a refund for unused beverage dispensers",
    ],
    correctIndex: 1,
    explanationVi:
      "Rachel viết email để cập nhật đơn #OT-442: tăng từ 35 lên 45 khách (thêm 10 hộp gà Địa Trung Hải) và đổi 2 suất ăn không chứa gluten.",
    evidenceQuote: "adjust our catering order (#OT-442)... bringing our final headcount to 45... switch two of the standard pasta trays to gluten-free quinoa bowls",
  },
  {
    id: "r7-8",
    part: 7,
    partLabel: "Part 7 • Đọc hiểu (Đoạn kép)",
    grammarTag: "Liên kết 2 văn bản",
    passageId: "p7-double-1",
    question: "According to Document 2, why did Rachel's team receive a complimentary beverage dispenser?",
    options: [
      "Because she paid before Friday, May 8",
      "Because their revised headcount exceeded 40 guests",
      "Because the pasta trays were out of stock",
      "Because Horizon Tower is located next to the bakery",
    ],
    correctIndex: 1,
    explanationVi:
      "Liên kết Văn bản 1 (tăng lên 45 khách) + Văn bản 2 ('orders over 40 guests' được tặng miễn phí trạm đồ uống).",
    evidenceQuote: "Since your group now exceeds 40 guests, you automatically qualify for our complimentary beverage station!",
  },
  {
    id: "r7-9",
    part: 7,
    partLabel: "Part 7 • Đọc hiểu (Đoạn kép)",
    grammarTag: "Chi tiết đối chiếu",
    passageId: "p7-double-1",
    question: "What time will the catering driver arrive at Horizon Tower on May 12?",
    options: ["11:00 A.M.", "11:15 A.M.", "11:30 A.M.", "12:00 P.M."],
    correctIndex: 1,
    explanationVi:
      "Rachel yêu cầu xong trước 11:30 A.M., và trong Văn bản 2 Marco xác nhận tài xế sẽ đến sớm hơn 15 phút lúc 11:15 A.M.",
    evidenceQuote: "Our driver will arrive 15 minutes early at 11:15 A.M.",
  },
  {
    id: "r7-10",
    part: 7,
    partLabel: "Part 7 • Đọc hiểu (Đoạn kép)",
    grammarTag: "Chi tiết hóa đơn",
    passageId: "p7-double-1",
    question: "Why was the Express Delivery & Table Setup Fee waived?",
    options: [
      "Rachel's company is a Loyalty Member.",
      "The order was placed two months in advance.",
      "Horizon Tower staff offered to set up the tables.",
      "It was a discount for a previous late delivery.",
    ],
    correctIndex: 0,
    explanationVi:
      "Trong bảng tóm tắt đơn hàng Document 2 ghi rõ: 'Express Delivery & Table Setup Fee — Waived (Loyalty Member)'.",
    evidenceQuote: "Express Delivery & Table Setup Fee — Waived (Loyalty Member)",
  },
];

// 6 High-Yield TOEIC Grammar Lessons (Anhngu24h + Prep style: Formula -> 5s Trick -> Practice)
export const TOEIC_GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: "gram-word-forms",
    order: 1,
    title: "Từ loại (Word Forms: N / V / Adj / Adv)",
    englishTitle: "Parts of Speech & Suffix Recognition",
    badge: "Ăn điểm nhanh nhất • ~8 câu/đề",
    targetParts: "Part 5 & Part 6",
    frequencyNote: "Chiếm ~25% số câu Part 5 trong mọi đề thi ETS",
    summaryVi:
      "Không cần dịch hết cả câu! Chỉ cần nhìn 1–2 từ đứng ngay trước và ngay sau chỗ trống là chọn đúng 95% câu hỏi từ loại trong 5 giây.",
    formulas: [
      {
        label: "Vị trí Danh từ (Noun)",
        pattern: "a / an / the / sở hữu (their, our) + (Adj) + NOUN + giới từ",
        exampleEn: "We appreciate your prompt submission of the report.",
        exampleVi: "Đứng sau 'your prompt' và trước 'of' → dùng Danh từ (submission).",
      },
      {
        label: "Vị trí Tính từ (Adjective)",
        pattern: "be / seem / become / make + O + ADJ  |  mạo từ + ADJ + Noun",
        exampleEn: "The upgraded portal makes approvals significantly more transparent.",
        exampleVi: "Sau 'make + O + more' hoặc đứng trước danh từ → dùng Tính từ.",
      },
      {
        label: "Vị trí Trạng từ (Adverb — đuôi -ly)",
        pattern: "V thường + ADV  |  ADV + Adj  |  be + ADV + V3/ed",
        exampleEn: "Funds will be deposited directly into your payroll account.",
        exampleVi: "Bổ nghĩa cho động từ 'deposited' → dùng Trạng từ (directly).",
      },
    ],
    fiveSecondTricks: [
      "Mẹo 5 giây #1: Thấy 4 đáp án cùng gốc từ (ví dụ: innovate / innovation / innovative / innovatively) → KHÔNG dịch vội, nhìn thẳng trước & sau chỗ trống!",
      "Mẹo 5 giây #2: Đuôi danh từ hay gặp: -tion, -ment, -ance/-ence, -ity, -ship. Đuôi tính từ: -ive, -al, -ful, -ous, -able/-ible. Đuôi trạng từ: -ly.",
      "Cẩn thận bẫy: Một số từ đuôi -ly là TÍNH TỪ trong TOEIC: costly (đắt đỏ), timely (kịp thời), friendly (thân thiện), quarterly (hàng quý).",
    ],
    miniQuiz: [
      {
        id: "g1-q1",
        question: "The finance committee will announce its final _______ on Friday morning.",
        options: ["decide", "decisive", "decision", "decisively"],
        correctIndex: 2,
        explanationVi: "Sau 'its final' (tính từ sở hữu + tính từ) bắt buộc là Danh từ → 'decision'.",
      },
      {
        id: "g1-q2",
        question: "Our support agents respond _______ to every urgent client ticket.",
        options: ["prompt", "promptly", "promptness", "prompted"],
        correctIndex: 1,
        explanationVi: "Bổ nghĩa cho động từ thường 'respond' → cần Trạng từ 'promptly'.",
      },
      {
        id: "g1-q3",
        question: "Ms. Park delivered a remarkably _______ presentation at the summit.",
        options: ["persuade", "persuasion", "persuasive", "persuasively"],
        correctIndex: 2,
        explanationVi: "Cấu trúc 'a + Adv (remarkably) + ADJ + Noun (presentation)' → chọn tính từ 'persuasive'.",
      },
    ],
  },
  {
    id: "gram-prepositions-conjunctions",
    order: 2,
    title: "Giới từ vs. Liên từ (Prepositions vs. Conjunctions)",
    englishTitle: "Clause vs. Noun Phrase Connectors",
    badge: "Bẫy kinh điển • ~6 câu/đề",
    targetParts: "Part 5 & Part 6",
    frequencyNote: "Cực kỳ dễ mất điểm nếu chỉ dịch nghĩa tiếng Việt mà quên kiểm tra cấu trúc",
    summaryVi:
      "Quy tắc vàng: Liên từ (Although, Because, While, Unless) đi với Mệnh đề (S + V); Giới từ (Despite, Because of, During, Due to) đi với Cụm danh từ hoặc V-ing.",
    formulas: [
      {
        label: "Nhượng bộ (Mặc dù)",
        pattern: "Although / Even though + S + V   ≠   Despite / In spite of + N / V-ing",
        exampleEn: "Despite the heavy traffic, all speakers arrived before 9:00 A.M.",
        exampleVi: "'the heavy traffic' là cụm danh từ (không có động từ) → chọn Despite.",
      },
      {
        label: "Nguyên nhân (Bởi vì)",
        pattern: "Because / Since / Now that + S + V   ≠   Because of / Due to / Owing to + N",
        exampleEn: "The flight was delayed due to severe weather on the runway.",
        exampleVi: "'severe weather' là cụm danh từ → chọn due to.",
      },
      {
        label: "Thời gian (Trong khi / Trong suốt)",
        pattern: "While + S + V (hoặc V-ing)   ≠   During + Cụm danh từ",
        exampleEn: "During the maintenance window, cloud sync will be unavailable.",
        exampleVi: "'the maintenance window' là cụm danh từ → chọn During.",
      },
    ],
    fiveSecondTricks: [
      "Mẹo 5 giây #1: Đếm xem phía sau chỗ trống có ĐỘNG TỪ CHIA THÌ không. Có V chia thì → chọn Liên từ; Không có V chia thì → chọn Giới từ!",
      "Mẹo 5 giây #2: 'in case' (+ S + V) khác với 'in case of' (+ Danh từ).",
      "Mẹo 5 giây #3: Cụm cố định hay thi: 'prior to + N' (trước khi), 'in addition to + N' (ngoài ra), 'regardless of + N' (bất kể).",
    ],
    miniQuiz: [
      {
        id: "g2-q1",
        question: "_______ the high registration volume, the workshop was moved to Auditorium A.",
        options: ["Because", "Due to", "Although", "Since"],
        correctIndex: 1,
        explanationVi: "'the high registration volume' là cụm danh từ → chỉ có giới từ 'Due to' phù hợp.",
      },
      {
        id: "g2-q2",
        question: "Please keep your receipt _______ you need to exchange the item within 30 days.",
        options: ["in case", "in case of", "despite", "during"],
        correctIndex: 0,
        explanationVi: "Phía sau có mệnh đề đầy đủ 'you need to exchange...' → chọn liên từ 'in case'.",
      },
      {
        id: "g2-q3",
        question: "_______ the software update was completed overnight, no staff experienced downtime.",
        options: ["Because of", "During", "Since", "Despite"],
        correctIndex: 2,
        explanationVi: "Phía sau có mệnh đề 'the software update was completed' và mang nghĩa nguyên nhân → chọn 'Since' (= Because).",
      },
    ],
  },
  {
    id: "gram-tenses-sv",
    order: 3,
    title: "Thì động từ & Hòa hợp Chủ–Vị",
    englishTitle: "Verb Tenses & Subject–Verb Agreement",
    badge: "Nền tảng cốt lõi • ~5 câu/đề",
    targetParts: "Part 5 & Part 6",
    frequencyNote: "Luôn xuất hiện ít nhất 3–5 câu kiểm tra dấu hiệu thời gian & chủ ngữ số ít/nhiều",
    summaryVi:
      "Bắt đúng trạng từ chỉ thời gian (since, by the time, next week, last quarter) và xác định đúng chủ ngữ chính (trước giới từ of/in/with).",
    formulas: [
      {
        label: "Hiện tại hoàn thành",
        pattern: "since + mốc quá khứ / for + khoảng thời gian / over the past 3 years → have/has + V3",
        exampleEn: "Over the past five years, CloudSync has expanded to twelve countries.",
        exampleVi: "'Over the past five years' → dùng hiện tại hoàn thành 'has expanded'.",
      },
      {
        label: "Tương lai hoàn thành",
        pattern: "By + mốc tương lai / By the time + HTĐ → will have + V3",
        exampleEn: "By next Friday, the IT team will have migrated all client accounts.",
        exampleVi: "'By next Friday' (trước thứ Sáu tới) → dùng 'will have migrated'.",
      },
      {
        label: "Hòa hợp Chủ–Vị bẫy giới từ",
        pattern: "N1 + of / in / with + N2 → chia động từ theo N1",
        exampleEn: "A list of approved vendors is available on the intranet.",
        exampleVi: "Chủ ngữ chính là 'A list' (số ít), không phải 'vendors' → dùng 'is'.",
      },
    ],
    fiveSecondTricks: [
      "Mẹo 5 giây #1: Gặp 'Every / Each + N số ít' hoặc 'The number of + N số nhiều' → luôn chia động từ SỐ ÍT!",
      "Mẹo 5 giây #2: Gặp 'A number of + N số nhiều' (= nhiều) → luôn chia động từ SỐ NHIỀU!",
      "Mẹo 5 giây #3: 'Neither A nor B' / 'Either A or B' → chia động từ theo B (chủ ngữ gần động từ nhất).",
    ],
    miniQuiz: [
      {
        id: "g3-q1",
        question: "The number of remote employees _______ steadily since 2023.",
        options: ["have grown", "has grown", "grew", "are growing"],
        correctIndex: 1,
        explanationVi: "'The number of + N' đi với động từ số ít, cộng thêm 'since 2023' → hiện tại hoàn thành số ít 'has grown'.",
      },
      {
        id: "g3-q2",
        question: "By the time the CEO arrives at noon, we _______ setting up the conference hall.",
        options: ["finish", "finished", "will have finished", "have finished"],
        correctIndex: 2,
        explanationVi: "'By the time + HTĐ (arrives)' → mệnh đề chính chia tương lai hoàn thành 'will have finished'.",
      },
      {
        id: "g3-q3",
        question: "Each of the training workshops _______ a printed workbook for participants.",
        options: ["include", "includes", "including", "were included"],
        correctIndex: 1,
        explanationVi: "'Each of + N số nhiều' luôn chia động từ số ít → chọn 'includes'.",
      },
    ],
  },
  {
    id: "gram-passive-participles",
    order: 4,
    title: "Câu bị động & Phân từ (V-ing / V-ed)",
    englishTitle: "Passive Voice & Participle Modifiers",
    badge: "Trọng tâm Part 5 • ~4 câu/đề",
    targetParts: "Part 5 & Part 6",
    frequencyNote: "Dễ chọn đúng trong 3 giây nhờ kiểm tra xem phía sau có tân ngữ (Object) hay không",
    summaryVi:
      "Phân biệt Chủ động (V-ing / có tân ngữ phía sau) và Bị động (V3/ed / không có tân ngữ, thường theo sau bởi giới từ by/for/in/to).",
    formulas: [
      {
        label: "Phân từ làm tính từ (trước Danh từ)",
        pattern: "V-ing (gây ra tính chất / chủ động)  vs.  V-ed (bị tác động / đã được...)",
        exampleEn: "Please attach the signed contract and the updated schedule.",
        exampleVi: "Hợp đồng đã được ký ('signed'), lịch đã được cập nhật ('updated') → dùng V-ed.",
      },
      {
        label: "Rút gọn MĐQH sau Danh từ",
        pattern: "N + V-ing + O (chủ động)   vs.   N + V3/ed + giới từ (bị động)",
        exampleEn: "Receipts submitted after Friday will be processed next month.",
        exampleVi: "Hóa đơn ĐƯỢC nộp + giới từ 'after' → dùng bị động 'submitted'.",
      },
    ],
    fiveSecondTricks: [
      "Mẹo 5 giây #1: Nhìn ngay sau chỗ trống: nếu có Giới từ (in, on, at, for, by, with) hoặc dấu chấm câu → 90% là Bị động (V3/ed)!",
      "Mẹo 5 giây #2: Ngoại lệ cần nhớ: 'existing' (hiện có), 'upcoming' (sắp tới), 'leading' (hàng đầu), 'remaining' (còn lại) luôn dùng V-ing.",
    ],
    miniQuiz: [
      {
        id: "g4-q1",
        question: "All equipment _______ from the supply room must be logged on the sign-out sheet.",
        options: ["borrowing", "borrowed", "borrow", "borrows"],
        correctIndex: 1,
        explanationVi: "Thiết bị ĐƯỢC mượn (theo sau là giới từ 'from') → rút gọn bị động 'borrowed'.",
      },
      {
        id: "g4-q2",
        question: "Ms. Chen is reviewing the _______ tasks before tomorrow's product launch.",
        options: ["remained", "remaining", "remain", "remains"],
        correctIndex: 1,
        explanationVi: "'remaining tasks' (các đầu việc còn lại) là tính từ phân từ chủ động cố định trong TOEIC.",
      },
      {
        id: "g4-q3",
        question: "The quarterly financial report _______ by the audit team yesterday afternoon.",
        options: ["finalized", "was finalized", "has finalized", "finalizing"],
        correctIndex: 1,
        explanationVi: "Có 'by the audit team' + 'yesterday' → câu bị động quá khứ đơn 'was finalized'.",
      },
    ],
  },
  {
    id: "gram-relative-clauses",
    order: 5,
    title: "Mệnh đề quan hệ (Relative Clauses)",
    englishTitle: "Who / Whom / Whose / Which / That / Where",
    badge: "Dễ ăn điểm tuyệt đối",
    targetParts: "Part 5 & Part 6",
    frequencyNote: "Xuất hiện đều đặn 2–3 câu trong Part 5 và giúp dịch nhanh câu dài ở Part 7",
    summaryVi:
      "Xác định danh từ đứng trước (Người hay Vật) và thành phần còn thiếu phía sau (Chủ ngữ, Tân ngữ, Sở hữu hay Trạng ngữ nơi chốn).",
    formulas: [
      {
        label: "Who / Whom / Whose (Chỉ người)",
        pattern: "Người + WHO + V  |  Người + WHOM + S + V  |  Người/Vật + WHOSE + Noun",
        exampleEn: "Applicants whose resumes meet our criteria will be invited for an interview.",
        exampleVi: "Sau chỗ trống là danh từ 'resumes' (hồ sơ của ứng viên) → dùng 'whose'.",
      },
      {
        label: "Which / That / Where (Vật & Nơi chốn)",
        pattern: "Vật + WHICH + V/S+V  |  Nơi chốn + WHERE + S + V (đủ thành phần)",
        exampleEn: "The conference center where the summit is held opens at 8:00 A.M.",
        exampleVi: "Mệnh đề 'the summit is held' đã đủ chủ-vị → dùng trạng từ quan hệ 'where'.",
      },
    ],
    fiveSecondTricks: [
      "Mẹo 5 giây #1: Đứng ngay sau DẤU PHẨY (,) hoặc GIỚI TỪ (in/on/at/with) → LOẠI NGAY 'that'!",
      "Mẹo 5 giây #2: Thấy Danh từ đứng ngay sau chỗ trống (không có mạo từ a/an/the) → ưu tiên kiểm tra 'whose' đầu tiên!",
    ],
    miniQuiz: [
      {
        id: "g5-q1",
        question: "The warehouse _______ our backup tablets are stored is ten minutes from downtown.",
        options: ["which", "where", "who", "whose"],
        correctIndex: 1,
        explanationVi: "'our backup tablets are stored' là mệnh đề bị động đã đủ nghĩa, bổ nghĩa cho địa điểm 'warehouse' → chọn 'where'.",
      },
      {
        id: "g5-q2",
        question: "The new software plan, _______ includes 24/7 phone support, takes effect next month.",
        options: ["that", "which", "what", "who"],
        correctIndex: 1,
        explanationVi: "Đứng sau dấu phẩy (mệnh đề quan hệ không xác định) chỉ vật → không dùng 'that', chọn 'which'.",
      },
      {
        id: "g5-q3",
        question: "Anyone _______ wishes to join the shuttle service must register online by Friday.",
        options: ["who", "whom", "whose", "which"],
        correctIndex: 0,
        explanationVi: "Chỉ người ('Anyone') + ngay sau là động từ 'wishes' → chọn chủ ngữ 'who'.",
      },
    ],
  },
  {
    id: "gram-conditionals-pronouns",
    order: 6,
    title: "Đại từ, So sánh & Đảo ngữ Câu điều kiện",
    englishTitle: "Pronouns, Comparisons & Inverted Conditionals",
    badge: "Chốt band 650 → 800+",
    targetParts: "Part 5 & Part 6",
    frequencyNote: "Thường xuất hiện ở các câu phân loại trình độ B1+ → B2",
    summaryVi:
      "Nắm chắc bảng Đại từ (S / O / Sở hữu / Phản thân), các từ nhấn mạnh so sánh hơn (much/far/significantly) và đảo ngữ 'Should + S + V'.",
    formulas: [
      {
        label: "Đảo ngữ Câu điều kiện loại 1 (Rất hay thi)",
        pattern: "Should + S + V (nguyên mẫu), S + will / please + V",
        exampleEn: "Should you require further assistance, please call our help desk.",
        exampleVi: "'Should you require' = 'If you should require' (Nếu bạn cần hỗ trợ thêm).",
      },
      {
        label: "Nhấn mạnh So sánh hơn",
        pattern: "much / far / significantly / slightly + Adj-er / more + Adj",
        exampleEn: "The revised checkout flow is significantly faster than the previous version.",
        exampleVi: "Không dùng 'very' trước so sánh hơn; dùng much / far / significantly.",
      },
      {
        label: "Đại từ sở hữu vs. Phản thân",
        pattern: "by + oneself (tự mình)  |  one's own + N (của riêng ai)",
        exampleEn: "The regional director reviewed every contract herself before signing.",
        exampleVi: "Nhấn mạnh chính chủ ngữ tự làm → dùng đại từ phản thân 'herself'.",
      },
    ],
    fiveSecondTricks: [
      "Mẹo 5 giây #1: Đầu câu trống, theo sau là 'you / any employee + V nguyên mẫu', giữa câu có dấu phẩy + 'please...' → chọn ngay 'Should'!",
      "Mẹo 5 giây #2: Thấy 'than' phía sau → tìm ngay đáp án có so sánh hơn (-er / more).",
    ],
    miniQuiz: [
      {
        id: "g6-q1",
        question: "_______ you have any questions regarding your invoice, please email billing@cloudsync.com.",
        options: ["Should", "Were", "Had", "Unless"],
        correctIndex: 0,
        explanationVi: "Đảo ngữ câu điều kiện loại 1 lịch sự trong email công sở: 'Should + S + V nguyên mẫu'.",
      },
      {
        id: "g6-q2",
        question: "Our downtown office is _______ closer to the subway station than the old building.",
        options: ["very", "much", "many", "most"],
        correctIndex: 1,
        explanationVi: "Nhấn mạnh tính từ so sánh hơn ('closer') → dùng 'much' (không dùng 'very').",
      },
      {
        id: "g6-q3",
        question: "Clients can update _______ billing addresses directly inside the mobile app.",
        options: ["they", "them", "their", "theirs"],
        correctIndex: 2,
        explanationVi: "Đứng trước cụm danh từ 'billing addresses' → dùng tính từ sở hữu 'their'.",
      },
    ],
  },
];
