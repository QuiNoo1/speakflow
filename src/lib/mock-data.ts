import type {
  DashboardMetrics,
  ListeningLesson,
  PlacementListeningItem,
  PlacementSpeakingItem,
  RoleplayScenario,
  SpeakingExercise,
  VocabPhrase,
} from "@/types";

export const INITIAL_DASHBOARD_METRICS: DashboardMetrics = {
  streakDays: 12,
  weeklySpeakingMinutes: 94,
  dailyGoalMinutes: 20,
  todaySpeakingMinutes: 14,
  xpPoints: 2480,
  currentLevel: "B1 (TOEIC 615)",
  targetLevel: "B2 (TOEIC 750+)",
  roadmapPlan: 30,
  roadmapDay: 12,
  scores: {
    pronunciation: 78,
    fluency: 74,
    listening: 82,
    vocabulary: 76,
  },
  weeklyProgress: [
    { day: "T2", pronunciation: 70, fluency: 66, listening: 74, vocabulary: 70, minutes: 12 },
    { day: "T3", pronunciation: 72, fluency: 68, listening: 76, vocabulary: 71, minutes: 18 },
    { day: "T4", pronunciation: 73, fluency: 70, listening: 77, vocabulary: 73, minutes: 15 },
    { day: "T5", pronunciation: 75, fluency: 71, listening: 79, vocabulary: 74, minutes: 10 },
    { day: "T6", pronunciation: 76, fluency: 72, listening: 80, vocabulary: 75, minutes: 21 },
    { day: "T7", pronunciation: 77, fluency: 73, listening: 81, vocabulary: 75, minutes: 14 },
    { day: "CN", pronunciation: 78, fluency: 74, listening: 82, vocabulary: 76, minutes: 14 },
  ],
};

export const TODAY_ROADMAP_TASKS = [
  {
    id: "task-1",
    title: "Shadowing: Báo cáo dự án đầu tuần",
    subtitle: "Luyện Nghe chủ động • 6 phút • TOEIC Part 3",
    href: "/listening",
    xp: 40,
    completed: true,
    skill: "Listening",
  },
  {
    id: "task-2",
    title: "Describe a Picture: Phòng họp nhóm công sở",
    subtitle: "Luyện Nói AI chấm phát âm • 5 phút • TOEIC Speaking Q3",
    href: "/speaking",
    xp: 55,
    completed: false,
    skill: "Speaking",
  },
  {
    id: "task-3",
    title: "AI Role-play: Báo cáo tiến độ với sếp",
    subtitle: "Hội thoại giọng nói 1-1 • 8 phút • Giao tiếp B1+",
    href: "/roleplay",
    xp: 70,
    completed: false,
    skill: "Role-play",
  },
];

// 3 Guided Speaking Exercises covering all TOEIC Speaking formats (including the required Describe a Picture)
export const SPEAKING_EXERCISES: SpeakingExercise[] = [
  {
    id: "spk-describe-office",
    type: "describe_picture",
    badge: "Mô tả tranh • TOEIC Q3–4",
    title: "Describe a Picture: Modern Office Team Meeting",
    vietnameseTitle: "Mô tả bức tranh buổi họp nhóm tại văn phòng hiện đại",
    level: "B1 / TOEIC 600+",
    toeicPart: "TOEIC Speaking • Part 2 (Describe a Picture)",
    prepSeconds: 30,
    speakSeconds: 45,
    prompt:
      "Describe the picture in as much detail as you can. Mention the setting, the people, what they are doing, and the objects on the table.",
    vietnameseHint:
      "Mẹo đạt điểm cao: Đi từ tổng quan (In this modern conference room...) → Hành động nhân vật chính (A woman is pointing at a chart...) → Chi tiết xung quanh (laptops, glass table, whiteboard).",
    referenceText:
      "In this bright modern conference room, four colleagues are sitting around a glass table discussing a quarterly project. A woman on the left is pointing at financial charts on the presentation screen while her coworkers review notes on their laptops.",
    modelSampleAnswer:
      "In this bright modern conference room, four colleagues are sitting around a glass table discussing a quarterly project. A woman on the left is pointing at financial charts on the presentation screen while her coworkers review notes on their laptops.",
    imageUrl: "/images/office-meeting.svg",
    imageCaption: "Buổi họp phân tích kết quả kinh doanh quý tại văn phòng",
    keyVocabulary: [
      { word: "conference room", ipa: "/ˈkɑːn.fər.əns ruːm/", meaning: "phòng họp" },
      { word: "colleagues", ipa: "/ˈkɑː.liːɡz/", meaning: "đồng nghiệp" },
      { word: "quarterly", ipa: "/ˈkwɔːr.tər.li/", meaning: "hàng quý" },
      { word: "presentation screen", ipa: "/ˌprez.ənˈteɪ.ʃən skriːn/", meaning: "màn hình trình chiếu" },
    ],
    focusPhonemes: ["/θ/", "/ʃ/", "/r/", "Âm cuối -s / -ed"],
  },
  {
    id: "spk-read-aloud-briefing",
    type: "read_aloud",
    badge: "Đọc to đoạn văn • TOEIC Q1–2",
    title: "Read Aloud: Client Schedule Announcement",
    vietnameseTitle: "Đọc to thông báo thay đổi lịch họp với khách hàng",
    level: "B1 / TOEIC 600+",
    toeicPart: "TOEIC Speaking • Part 1 (Read a Text Aloud)",
    prepSeconds: 20,
    speakSeconds: 45,
    prompt:
      "Read the announcement aloud clearly with natural office intonation, pausing briefly at commas and stressing key time details.",
    vietnameseHint:
      "Chú ý nhấn trọng âm vào các từ khóa: Attention, Thursday, schedule, presentation, feedback. Ngắt nghỉ tự nhiên ở dấu phẩy.",
    referenceText:
      "Attention everyone. Please note that our quarterly client presentation has been moved to Thursday morning at ten thirty in conference room three. Please review the updated schedule on your laptop and share your feedback with the project manager before noon.",
    modelSampleAnswer:
      "Attention everyone. Please note that our quarterly client presentation has been moved to Thursday morning at ten thirty in conference room three. Please review the updated schedule on your laptop and share your feedback with the project manager before noon.",
    keyVocabulary: [
      { word: "attention", ipa: "/əˈten.ʃən/", meaning: "xin lưu ý" },
      { word: "Thursday", ipa: "/ˈθɜːrz.deɪ/", meaning: "thứ Năm" },
      { word: "schedule", ipa: "/ˈskedʒ.uːl/", meaning: "lịch trình" },
      { word: "feedback", ipa: "/ˈfiːd.bæk/", meaning: "phản hồi" },
    ],
    focusPhonemes: ["/θ/ (Thursday, three)", "/skedʒ/ (schedule)", "Ngữ điệu liệt kê"],
  },
  {
    id: "spk-respond-reschedule",
    type: "respond_question",
    badge: "Trả lời tình huống • TOEIC Q5–7",
    title: "Respond to Questions: Handling a Tight Deadline",
    vietnameseTitle: "Trả lời câu hỏi tình huống: Xử lý khi dự án trễ hạn",
    level: "B1+ / TOEIC 650+",
    toeicPart: "TOEIC Speaking • Part 3 (Respond to Questions / Propose a Solution)",
    prepSeconds: 15,
    speakSeconds: 30,
    prompt:
      "Your client asks: 'It looks like our product launch might be delayed by two days. How do you plan to keep the schedule on track and update the team?'",
    vietnameseHint:
      "Cấu trúc 3 bước chuẩn B1+: (1) Thừa nhận & trấn an → (2) Đưa giải pháp cụ thể (ưu tiên đầu việc, phân bổ lại nhân sự) → (3) Cam kết thời điểm cập nhật tiếp theo.",
    referenceText:
      "Thank you for raising this concern. We are currently reviewing the remaining tasks to prioritize the critical features first. I will coordinate with the team this afternoon and send you a clear progress update before five o'clock.",
    modelSampleAnswer:
      "Thank you for raising this concern. We are currently reviewing the remaining tasks to prioritize the critical features first. I will coordinate with the team this afternoon and send you a clear progress update before five o'clock.",
    keyVocabulary: [
      { word: "prioritize", ipa: "/praɪˈɔːr.ə.taɪz/", meaning: "ưu tiên" },
      { word: "coordinate", ipa: "/koʊˈɔːr.də.neɪt/", meaning: "điều phối" },
      { word: "progress update", ipa: "/ˈprɑː.ɡres ˈʌp.deɪt/", meaning: "cập nhật tiến độ" },
      { word: "on track", ipa: "/ɑːn træk/", meaning: "đúng tiến độ" },
    ],
    focusPhonemes: ["Trọng âm từ ghép", "Nối âm tự nhiên", "Tốc độ 120–145 WPM"],
  },
];

// 1 Complete Shadowing & Dictation Active Listening Lesson (Office + TOEIC Part 3)
export const ACTIVE_LISTENING_LESSON: ListeningLesson = {
  id: "lst-weekly-sync",
  title: "Rescheduling the Product Launch Briefing",
  vietnameseTitle: "Thảo luận dời lịch họp ra mắt sản phẩm (Công sở • TOEIC Part 3)",
  category: "Họp nhóm & Đặt lịch",
  toeicTag: "TOEIC Listening • Part 3",
  level: "B1 / TOEIC 600+",
  durationLabel: "0:48",
  description:
    "Đoạn hội thoại thực tế giữa Minh (Product Lead) và Sarah (Marketing Manager) về việc điều chỉnh lịch trình bày với khách hàng do xung đột phòng họp.",
  segments: [
    {
      id: "seg-1",
      speaker: "Sarah",
      startSec: 0,
      endSec: 8,
      en: "Hi Minh, do you have a quick minute to go over tomorrow's client presentation?",
      vi: "Chào Minh, bạn có một phút để rà soát nhanh bài thuyết trình cho khách hàng ngày mai không?",
      dictationBlanks: ["minute", "presentation"],
      phoneticTip: "Nối âm 'have a' (/hæv‿ə/) và 'go over' (/ɡoʊ‿ˈoʊvər/).",
    },
    {
      id: "seg-2",
      speaker: "Minh",
      startSec: 8,
      endSec: 17,
      en: "Sure, Sarah. I just finished updating the quarterly sales charts, so the slides are almost ready.",
      vi: "Chắc chắn rồi Sarah. Mình vừa cập nhật xong biểu đồ doanh số quý, nên bộ slide gần như đã sẵn sàng.",
      dictationBlanks: ["quarterly", "almost"],
      phoneticTip: "Chú ý đuôi -ed trong 'finished' đọc là /t/ (/ˈfɪnɪʃt/).",
    },
    {
      id: "seg-3",
      speaker: "Sarah",
      startSec: 17,
      endSec: 27,
      en: "That sounds great. However, the main conference room is being renovated, so we need to move our meeting to room four.",
      vi: "Nghe tuyệt đấy. Tuy nhiên, phòng họp chính đang được sửa chữa, nên chúng ta cần chuyển buổi họp sang phòng số 4.",
      dictationBlanks: ["conference", "renovated"],
      phoneticTip: "Ngắt nhịp rõ sau 'However,' và nhấn mạnh vào 'room four'.",
    },
    {
      id: "seg-4",
      speaker: "Minh",
      startSec: 27,
      endSec: 38,
      en: "No problem at all. Could we also push the start time back by thirty minutes so I can test the projector?",
      vi: "Không vấn đề gì cả. Chúng ta có thể lùi giờ bắt đầu thêm 30 phút để mình kiểm tra máy chiếu được không?",
      dictationBlanks: ["thirty", "projector"],
      phoneticTip: "Cụm 'push ... back' nghĩa là lùi lịch; chú ý âm /θ/ trong 'thirty'.",
    },
    {
      id: "seg-5",
      speaker: "Sarah",
      startSec: 38,
      endSec: 48,
      en: "Definitely. I'll send out the revised calendar invite right away and copy the design team as well.",
      vi: "Chắc chắn rồi. Mình sẽ gửi lời mời lịch họp mới ngay lập tức và thêm cả nhóm thiết kế vào nữa.",
      dictationBlanks: ["revised", "calendar"],
      phoneticTip: "Đọc lướt nhẹ âm giữa trong 'definitely' (/ˈdef.ə.nət.li/).",
    },
  ],
  toeicQuestions: [
    {
      id: "q1",
      part: "TOEIC Part 3 • Q1",
      question: "Why do the speakers need to change the meeting location?",
      options: [
        "The client requested a larger venue.",
        "The main conference room is under renovation.",
        "The projector in room four is broken.",
        "The design team booked the room earlier.",
      ],
      correctIndex: 1,
      explanationVi:
        "Sarah nói: 'the main conference room is being renovated' → phòng họp chính đang được sửa chữa (under renovation).",
    },
    {
      id: "q2",
      part: "TOEIC Part 3 • Q2",
      question: "What does Minh ask Sarah to do?",
      options: [
        "Cancel the quarterly sales report",
        "Delay the meeting start time by 30 minutes",
        "Invite the finance director",
        "Print copies of the slides",
      ],
      correctIndex: 1,
      explanationVi:
        "Minh hỏi: 'Could we also push the start time back by thirty minutes so I can test the projector?' → lùi giờ bắt đầu 30 phút.",
    },
  ],
};

// 3 AI Role-play Scenarios (exact 3 requested by the user)
export const ROLEPLAY_SCENARIOS: RoleplayScenario[] = [
  {
    id: "rp-job-interview",
    title: "Job Interview: Product Specialist",
    vietnameseTitle: "Phỏng vấn xin việc (Vị trí Chuyên viên Sản phẩm)",
    category: "Phỏng vấn & Sự nghiệp",
    difficulty: "B1+",
    aiRole: "Hiring Manager tại TechNova",
    aiName: "Rachel Chen",
    aiAvatarEmoji: "👩‍💼",
    accent: "en-US",
    contextVi:
      "Bạn đang tham gia vòng phỏng vấn bằng tiếng Anh với chị Rachel. Hãy tự tin giới thiệu kinh nghiệm, điểm mạnh và cách xử lý áp lực công việc.",
    objectiveVi: "Hoàn thành 3–4 lượt trả lời trôi chảy và nhận gợi ý nâng cấp câu chuẩn B2.",
    openingMessage: {
      en: "Good morning! Thanks for joining us today. To kick things off, could you briefly tell me about your current role and what motivated you to apply for this position?",
      vi: "Chào buổi sáng! Cảm ơn bạn đã tham gia hôm nay. Để bắt đầu, bạn có thể giới thiệu ngắn gọn về công việc hiện tại và điều gì khiến bạn ứng tuyển vị trí này không?",
      suggestedReplies: [
        "Thank you for having me. I currently work as a project coordinator, and I'm excited about your team's focus on digital products.",
        "Good morning Rachel! I have two years of experience in operations, and I want to grow in a more international environment.",
      ],
    },
    turns: [
      {
        keywords: ["experience", "work", "project", "role", "year", "team", "apply", "grow", "company"],
        replyEn:
          "That's a solid background. Tell me about a time you faced a tight deadline—how did you organize your priorities to deliver on time?",
        replyVi:
          "Nền tảng của bạn rất tốt. Hãy kể cho tôi về một lần bạn đối mặt với hạn chót gấp — bạn đã sắp xếp thứ tự ưu tiên như thế nào để hoàn thành đúng hạn?",
        suggestedReplies: [
          "Last quarter, a client moved our deadline up by three days. I broke the tasks into smaller milestones and checked in with my team daily.",
          "When deadlines are tight, I list the most urgent tasks first and communicate early with my manager if we need extra support.",
        ],
      },
      {
        keywords: ["deadline", "task", "priority", "priorities", "team", "plan", "urgent", "manager", "client"],
        replyEn:
          "I appreciate how structured your approach is. Finally, what kind of team culture helps you do your best work, and do you have any questions for me?",
        replyVi:
          "Tôi đánh giá cao cách tiếp cận có hệ thống của bạn. Cuối cùng, văn hóa nhóm như thế nào giúp bạn làm việc hiệu quả nhất, và bạn có câu hỏi nào cho tôi không?",
        suggestedReplies: [
          "I thrive in an open feedback culture where people collaborate closely. Could you tell me what success looks like in the first 90 days?",
          "I enjoy working with supportive teammates who share clear goals. What is the biggest challenge the team is focusing on this quarter?",
        ],
      },
    ],
    closingEn:
      "Great question! In the first 90 days, we look for strong collaboration and quick ownership of key client milestones. You communicated very clearly today—we'll follow up with you next week!",
    closingVi:
      "Câu hỏi rất hay! Trong 90 ngày đầu, chúng tôi tìm kiếm sự phối hợp tốt và khả năng chủ động nắm bắt các cột mốc khách hàng. Hôm nay bạn giao tiếp rất rõ ràng — chúng tôi sẽ phản hồi vào tuần tới nhé!",
  },
  {
    id: "rp-coffee-shop",
    title: "Ordering at a Specialty Coffee Shop",
    vietnameseTitle: "Gọi đồ uống & tùy chỉnh món tại quán cà phê",
    category: "Đời sống hàng ngày",
    difficulty: "B1",
    aiRole: "Barista thân thiện",
    aiName: "Liam",
    aiAvatarEmoji: "☕",
    accent: "en-GB",
    contextVi:
      "Bạn đang gọi đồ uống vào giờ nghỉ trưa tại một quán cà phê ở London. Hãy gọi món, tùy chỉnh lượng đường/sữa và thanh toán tự nhiên.",
    objectiveVi: "Luyện phản xạ gọi món, hỏi gợi ý bánh và giao tiếp nhanh với giọng Anh-Anh.",
    openingMessage: {
      en: "Hi there! Welcome to Bean & Bloom. What can I get started for you today?",
      vi: "Chào bạn! Chào mừng đến với Bean & Bloom. Hôm nay mình có thể pha món gì cho bạn nhỉ?",
      suggestedReplies: [
        "Hi! Could I get a medium iced latte with oat milk and less sugar, please?",
        "Hello! I'd like a hot americano and maybe a croissant if you still have fresh ones.",
      ],
    },
    turns: [
      {
        keywords: ["latte", "coffee", "americano", "tea", "matcha", "iced", "hot", "milk", "cup", "order"],
        replyEn:
          "Lovely choice! Would you like that for here or to take away? Also, we just pulled warm almond croissants out of the oven if you'd like a snack.",
        replyVi:
          "Lựa chọn tuyệt vời! Bạn dùng tại quán hay mang đi? Ngoài ra, tụi mình vừa nướng mẻ bánh sừng bò hạnh nhân nóng hổi nếu bạn muốn ăn kèm nhé.",
        suggestedReplies: [
          "I'll have it to take away, please. And yes, an almond croissant sounds amazing!",
          "For here, please—I need to answer a quick email. Just the drink is fine for now, thanks.",
        ],
      },
      {
        keywords: ["here", "go", "away", "croissant", "yes", "no", "fine", "thanks", "snack", "eat"],
        replyEn:
          "Got it! That comes to six pounds fifty altogether. Would you like to pay by card or cash, and can I take a name for the cup?",
        replyVi:
          "Rõ rồi ạ! Tổng của bạn là 6 bảng 50 xu. Bạn muốn thanh toán bằng thẻ hay tiền mặt, và cho mình xin tên để ghi lên ly nhé?",
        suggestedReplies: [
          "I'll pay by card, please. My name is Minh—M-I-N-H.",
          "By contactless card, thanks! You can put Alex on the cup.",
        ],
      },
    ],
    closingEn:
      "All set! Your drink will be ready at the end of the counter in just a couple of minutes. Have a brilliant afternoon!",
    closingVi:
      "Xong rồi nhé! Đồ uống của bạn sẽ sẵn sàng ở cuối quầy chỉ trong vài phút nữa. Chúc bạn buổi chiều tuyệt vời!",
  },
  {
    id: "rp-progress-boss",
    title: "Weekly Progress Report with Your Manager",
    vietnameseTitle: "Báo cáo tiến độ dự án & xin hỗ trợ với sếp",
    category: "Giao tiếp công sở",
    difficulty: "B1+",
    aiRole: "Operations Director",
    aiName: "David Park",
    aiAvatarEmoji: "📊",
    accent: "en-US",
    contextVi:
      "Bạn đang họp 1-1 hàng tuần với sếp David để báo cáo tiến độ dự án ra mắt tính năng mới và đề xuất giải pháp cho một vướng mắc nhỏ về kiểm thử.",
    objectiveVi: "Trình bày số liệu ngắn gọn, báo rủi ro chuyên nghiệp và chốt hành động tiếp theo.",
    openingMessage: {
      en: "Hey! Thanks for making time for our weekly check-in. How is the Q3 customer portal update progressing so far?",
      vi: "Chào bạn! Cảm ơn đã dành thời gian cho buổi trao đổi hàng tuần. Bản cập nhật cổng khách hàng quý 3 hiện tiến triển đến đâu rồi?",
      suggestedReplies: [
        "Hi David, overall we're about 80% done. The design and backend work are finished, and we're now in the testing phase.",
        "Good morning David. Most milestones are on track, though we ran into a small delay with the mobile testing team.",
      ],
    },
    turns: [
      {
        keywords: ["80", "done", "track", "progress", "testing", "delay", "finish", "milestone", "design"],
        replyEn:
          "Good to hear most pieces are moving forward. Are there any blockers that might affect Friday's deadline, or anything you need from me?",
        replyVi:
          "Nghe phần lớn các hạng mục đang tiến triển tốt là mừng rồi. Có vướng mắc nào có thể ảnh hưởng đến hạn chót thứ Sáu, hoặc bạn cần tôi hỗ trợ gì không?",
        suggestedReplies: [
          "We have a small bottleneck in QA testing. If we could borrow one tester from the web team for tomorrow, we'll definitely hit Friday's deadline.",
          "No major blockers right now, just waiting on final sign-off from marketing by Thursday afternoon.",
        ],
      },
      {
        keywords: ["qa", "tester", "help", "support", "borrow", "friday", "marketing", "sign", "blocker", "team"],
        replyEn:
          "Makes total sense—I'll message the web lead right after this call to free up support for you tomorrow morning. Can you send a quick status note to the stakeholders by 4 PM tomorrow?",
        replyVi:
          "Rất hợp lý — tôi sẽ nhắn trưởng nhóm web ngay sau cuộc gọi này để điều người hỗ trợ bạn sáng mai. Bạn có thể gửi cập nhật ngắn cho các bên liên quan trước 4 giờ chiều mai không?",
        suggestedReplies: [
          "Absolutely, I'll send out a clear summary before 4 PM tomorrow. Thanks a lot for the quick support, David!",
          "Definitely. I'll copy you on the status email once testing wraps up tomorrow afternoon.",
        ],
      },
    ],
    closingEn:
      "Awesome, appreciate your proactive update. Keep up the great work and let me know immediately if anything shifts!",
    closingVi:
      "Tuyệt vời, đánh giá cao việc bạn chủ động cập nhật. Tiếp tục phát huy nhé và báo tôi ngay nếu có thay đổi nào!",
  },
];

export const VOCAB_PHRASES: VocabPhrase[] = [
  {
    id: "v-1",
    phrase: "Let's touch base tomorrow",
    ipaUS: "/lets tʌtʃ beɪs təˈmɑːr.oʊ/",
    ipaUK: "/lets tʌtʃ beɪs təˈmɒr.əʊ/",
    meaningVi: "Hãy trao đổi cập nhật nhanh vào ngày mai nhé",
    topic: "Họp nhóm",
    level: "B1+",
    exampleEn: "Let's touch base tomorrow morning to finalize the presentation slides.",
    exampleVi: "Sáng mai mình trao đổi nhanh để chốt bộ slide thuyết trình nhé.",
    mouthTip: "Bật rõ âm /tʃ/ cuối từ 'touch' và kéo nguyên âm đôi /eɪ/ ở 'base'.",
  },
  {
    id: "v-2",
    phrase: "Keep the project on track",
    ipaUS: "/kiːp ðə ˈprɑː.dʒekt ɑːn træk/",
    ipaUK: "/kiːp ðə ˈprɒdʒ.ekt ɒn træk/",
    meaningVi: "Giữ dự án đi đúng tiến độ",
    topic: "Họp nhóm",
    level: "B1",
    exampleEn: "Daily check-ins help us keep the project on track.",
    exampleVi: "Các buổi trao đổi nhanh hằng ngày giúp chúng tôi giữ dự án đúng tiến độ.",
    mouthTip: "Đặt đầu lưỡi giữa hai răng cho 'the' (/ðə/) và mở rộng miệng cho /æ/ trong 'track'.",
  },
  {
    id: "v-3",
    phrase: "Push the meeting back",
    ipaUS: "/pʊʃ ðə ˈmiː.tɪŋ bæk/",
    ipaUK: "/pʊʃ ðə ˈmiː.tɪŋ bæk/",
    meaningVi: "Lùi lịch họp sang giờ/ngày sau",
    topic: "Điện thoại & Đặt lịch",
    level: "B1+",
    exampleEn: "Could we push the meeting back by thirty minutes?",
    exampleVi: "Chúng ta có thể lùi buổi họp thêm 30 phút được không?",
    mouthTip: "Chu môi cho âm /ʃ/ cuối 'push' và căng miệng kéo dài /iː/ ở 'meeting'.",
  },
  {
    id: "v-4",
    phrase: "Walk you through the figures",
    ipaUS: "/wɔːk juː θruː ðə ˈfɪɡ.jərz/",
    ipaUK: "/wɔːk juː θruː ðə ˈfɪɡ.əz/",
    meaningVi: "Trình bày chi tiết cho bạn từng con số",
    topic: "Thuyết trình",
    level: "B2",
    exampleEn: "Let me walk you through the quarterly figures on this chart.",
    exampleVi: "Để tôi trình bày chi tiết các con số theo quý trên biểu đồ này nhé.",
    mouthTip: "Không đọc chữ 'l' trong 'walk'; thè nhẹ đầu lưỡi cho âm /θ/ trong 'through'.",
  },
  {
    id: "v-5",
    phrase: "Thrive under pressure",
    ipaUS: "/θraɪv ˈʌn.dər ˈpreʃ.ər/",
    ipaUK: "/θraɪv ˈʌn.də ˈpreʃ.ə/",
    meaningVi: "Làm việc hiệu quả ngay cả dưới áp lực cao",
    topic: "Phỏng vấn",
    level: "B2",
    exampleEn: "I thrive under pressure when priorities are clearly defined.",
    exampleVi: "Tôi làm việc rất tốt dưới áp lực khi các ưu tiên được xác định rõ.",
    mouthTip: "Tổ hợp /θr/ trong 'thrive': đặt lưỡi giữa răng rồi cuộn nhanh vào trong.",
  },
  {
    id: "v-6",
    phrase: "Could you repeat that, please?",
    ipaUS: "/kʊd juː rɪˈpiːt ðæt pliːz/",
    ipaUK: "/kʊd juː rɪˈpiːt ðæt pliːz/",
    meaningVi: "Bạn có thể nhắc lại điều đó được không?",
    topic: "Điện thoại & Đặt lịch",
    level: "B1",
    exampleEn: "Sorry, the connection broke up—could you repeat that, please?",
    exampleVi: "Xin lỗi, đường truyền vừa bị ngắt — bạn có thể nhắc lại không?",
    mouthTip: "Lên giọng nhẹ ở cuối câu hỏi Yes/No ('please↗') để nghe lịch sự và thân thiện.",
  },
];

export const PLACEMENT_LISTENING: PlacementListeningItem[] = [
  {
    id: "pl-1",
    partLabel: "Câu 1/5 • TOEIC Part 1",
    audioScript: "A woman is adjusting a projector while two coworkers review documents at a conference table.",
    question: "Nghe câu mô tả và chọn ý đúng nhất với nội dung vừa nghe:",
    options: [
      "Một phụ nữ đang chỉnh máy chiếu trong khi hai đồng nghiệp xem tài liệu.",
      "Hai người đang lắp đặt bàn họp mới ngoài hành lang.",
      "Nhân viên đang rời khỏi phòng họp sau khi tắt máy chiếu.",
      "Mọi người đang uống cà phê trước giờ thuyết trình.",
    ],
    correctIndex: 0,
  },
  {
    id: "pl-2",
    partLabel: "Câu 2/5 • TOEIC Part 2",
    audioScript: "Where should I leave the signed supplier contracts? — Just hand them to Maya at the reception desk.",
    question: "Người nói nên đưa hợp đồng đã ký cho ai?",
    options: [
      "Gửi qua đường bưu điện hôm nay",
      "Đưa cho Maya tại quầy lễ tân",
      "Đặt trên bàn giám đốc tài chính",
      "Lưu vào tủ hồ sơ tầng ba",
    ],
    correctIndex: 1,
  },
  {
    id: "pl-3",
    partLabel: "Câu 3/5 • TOEIC Part 2",
    audioScript: "Haven't we already confirmed the flight itinerary for the Tokyo trip? — Actually, the client asked to move the meeting to Thursday.",
    question: "Tại sao lịch trình chuyến đi Tokyo chưa được chốt?",
    options: [
      "Hãng hàng không hủy chuyến bay.",
      "Khách hàng yêu cầu dời cuộc họp sang thứ Năm.",
      "Bộ phận kế toán chưa duyệt ngân sách.",
      "Khách sạn gần sân bay đã hết phòng.",
    ],
    correctIndex: 1,
  },
  {
    id: "pl-4",
    partLabel: "Câu 4/5 • TOEIC Part 3",
    audioScript:
      "Excuse me, do you know why the staff shuttle is running late today? — There's road construction near Central Station, so the driver had to take a detour. It should arrive in ten minutes.",
    question: "Xe đưa đón nhân viên dự kiến sẽ đến sau bao lâu?",
    options: ["5 phút", "10 phút", "20 phút", "30 phút"],
    correctIndex: 1,
  },
  {
    id: "pl-5",
    partLabel: "Câu 5/5 • TOEIC Part 4",
    audioScript:
      "Attention all marketing staff. Please remember to submit your feedback on the new product brochure by three o'clock today so the printing company can begin production tomorrow morning.",
    question: "Nhân viên marketing cần làm gì trước 3 giờ chiều nay?",
    options: [
      "Gặp trực tiếp công ty in ấn",
      "Gửi phản hồi về tờ rơi sản phẩm mới",
      "Thiết kế lại logo công ty",
      "Đặt lịch chụp ảnh sản phẩm",
    ],
    correctIndex: 1,
  },
];

export const PLACEMENT_SPEAKING: PlacementSpeakingItem[] = [
  {
    id: "ps-1",
    type: "read_aloud",
    promptVi: "Câu Nói 1/2 (Đọc to đoạn văn): Đọc rõ ràng, chú ý trọng âm và ngắt nghỉ.",
    targetText:
      "Thank you for calling Horizon Solutions. Our customer support team is available Monday through Friday from eight thirty to five thirty.",
    sampleAnswer:
      "Thank you for calling Horizon Solutions. Our customer support team is available Monday through Friday from eight thirty to five thirty.",
    speakSeconds: 25,
  },
  {
    id: "ps-2",
    type: "quick_response",
    promptVi:
      "Câu Nói 2/2 (Phản xạ nhanh): Trả lời câu hỏi 'What do you usually do to prepare for an important meeting or presentation?' trong 2–3 câu.",
    targetText:
      "Before an important meeting, I usually review the agenda carefully, organize my key points on slides, and practice speaking aloud to manage my time.",
    sampleAnswer:
      "Before an important meeting, I usually review the agenda carefully, organize my key points on slides, and practice speaking aloud to manage my time.",
    speakSeconds: 30,
  },
];
