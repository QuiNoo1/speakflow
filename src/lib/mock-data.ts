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
  bestStreakDays: 19,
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

// 7 Guided Speaking Exercises covering ALL Official ETS TOEIC Speaking Parts (Q1-Q11)
export const SPEAKING_EXERCISES: SpeakingExercise[] = [
  {
    id: "spk-read-aloud-briefing",
    type: "read_aloud",
    badge: "Part 1 • Q1–2 Read Aloud",
    title: "Read Aloud: Client Schedule Announcement",
    vietnameseTitle: "Đọc to thông báo thay đổi lịch họp với khách hàng",
    level: "B1 / TOEIC 600+",
    toeicPart: "TOEIC Speaking • Q1–2 (Read a Text Aloud)",
    prepSeconds: 45,
    speakSeconds: 45,
    prompt:
      "Read the announcement aloud clearly with natural office intonation, pausing briefly at commas and stressing key time details.",
    vietnameseHint:
      "Chú ý nhấn trọng âm vào các từ khóa: Attention, Thursday, schedule, presentation, feedback. Ngắt nghỉ tự nhiên ở dấu phẩy và bật rõ âm /θ/ trong Thursday, three.",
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
    id: "spk-describe-office",
    type: "describe_picture",
    badge: "Part 2 • Q3–4 Mô tả tranh",
    title: "Describe a Picture: Modern Office Team Meeting",
    vietnameseTitle: "Mô tả bức tranh buổi họp nhóm tại văn phòng hiện đại",
    level: "B1 / TOEIC 600+",
    toeicPart: "TOEIC Speaking • Q3–4 (Describe a Picture)",
    prepSeconds: 45,
    speakSeconds: 30,
    prompt:
      "Describe the picture in as much detail as you can. Mention the setting, the people, what they are doing, and the objects on the table.",
    vietnameseHint:
      "Mẹo đạt điểm cao ETS: Đi từ tổng quan (In this modern conference room...) → Hành động nhân vật chính (A woman is pointing at a chart...) → Chi tiết xung quanh (laptops, glass table, window).",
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
    id: "spk-describe-reception",
    type: "describe_picture",
    badge: "Part 2 • Q3–4 Mô tả tranh",
    title: "Describe a Picture: Visitor Check-In at Reception",
    vietnameseTitle: "Mô tả quầy lễ tân công ty đang đón tiếp khách đối tác",
    level: "B1 / TOEIC 600+",
    toeicPart: "TOEIC Speaking • Q3–4 (Describe a Picture)",
    prepSeconds: 45,
    speakSeconds: 30,
    prompt:
      "Describe the lobby reception scene clearly. Focus on the interaction between the receptionist and the visitor, their attire, and background elements.",
    vietnameseHint:
      "Dùng thì hiện tại tiếp diễn cho hành động chính: 'is handing a visitor badge', 'is carrying a brown leather briefcase', kết hợp mô tả nền ('In the background, there are glass elevator doors').",
    referenceText:
      "This picture shows a clean office lobby at Horizon Tower. A receptionist standing behind the front desk is handing a visitor badge to a businessman in a dark suit who is carrying a leather briefcase. In the background, there are glass elevator doors and a tall potted plant.",
    modelSampleAnswer:
      "This picture shows a clean office lobby at Horizon Tower. A receptionist standing behind the front desk is handing a visitor badge to a businessman in a dark suit who is carrying a leather briefcase. In the background, there are glass elevator doors and a tall potted plant.",
    imageUrl: "/images/reception-desk.svg",
    imageCaption: "Khách đối tác làm thủ tục nhận thẻ khách tại quầy lễ tân tòa nhà",
    keyVocabulary: [
      { word: "receptionist", ipa: "/rɪˈsep.ʃən.ɪst/", meaning: "nhân viên lễ tân" },
      { word: "visitor badge", ipa: "/ˈvɪz.ɪ.tər bædʒ/", meaning: "thẻ khách ra vào" },
      { word: "briefcase", ipa: "/ˈbriːf.keɪs/", meaning: "cặp tài liệu công sở" },
      { word: "front desk", ipa: "/frʌnt desk/", meaning: "quầy lễ tân" },
    ],
    focusPhonemes: ["/dʒ/ (badge)", "/f/ (briefcase)", "Cấu trúc There is / There are"],
  },
  {
    id: "spk-respond-questions",
    type: "respond_question",
    badge: "Part 3 • Q5–7 Trả lời câu hỏi",
    title: "Respond to Questions: Work Routine & Tools",
    vietnameseTitle: "Trả lời nhanh câu hỏi về thói quen làm việc và công cụ hỗ trợ",
    level: "B1 / TOEIC 600+",
    toeicPart: "TOEIC Speaking • Q5–7 (Respond to Questions)",
    prepSeconds: 3,
    speakSeconds: 30,
    prompt:
      "Imagine a market research interviewer asks you: 'What digital tool do you rely on most during your workday, and how does it help you stay organized?'",
    vietnameseHint:
      "Trong ETS Q5–7 bạn chỉ có 3 giây chuẩn bị! Hãy trả lời trực tiếp câu hỏi ở câu đầu ('I rely most on...') rồi bổ sung 2 lợi ích cụ thể + ví dụ ngắn.",
    referenceText:
      "I rely most on a shared calendar and task board during my workday. It helps me track project deadlines, schedule team check-ins automatically, and avoid missing important client meetings.",
    modelSampleAnswer:
      "I rely most on a shared calendar and task board during my workday. It helps me track project deadlines, schedule team check-ins automatically, and avoid missing important client meetings.",
    keyVocabulary: [
      { word: "rely on", ipa: "/rɪˈlaɪ ɑːn/", meaning: "dựa vào / sử dụng thường xuyên" },
      { word: "stay organized", ipa: "/steɪ ˈɔːr.ɡə.naɪzd/", meaning: "giữ công việc ngăn nắp" },
      { word: "automatically", ipa: "/ˌɔː.təˈmæt.ɪ.kli/", meaning: "một cách tự động" },
      { word: "track deadlines", ipa: "/træk ˈded.laɪnz/", meaning: "theo dõi hạn chót" },
    ],
    focusPhonemes: ["Trả lời thẳng trọng tâm", "Âm cuối -ed (organized)", "Tốc độ 120–145 WPM"],
  },
  {
    id: "spk-respond-info",
    type: "respond_info",
    badge: "Part 4 • Q8–10 Dùng thông tin",
    title: "Respond Using Information: Tech Summit Agenda",
    vietnameseTitle: "Đọc bảng lịch trình hội nghị & trả lời yêu cầu đồng nghiệp",
    level: "B1+ / TOEIC 650+",
    toeicPart: "TOEIC Speaking • Q8–10 (Respond Using Information Provided)",
    prepSeconds: 30,
    speakSeconds: 30,
    prompt:
      "Your coworker calls and asks: 'Could you tell me all the details about the sessions taking place in the Main Hall on Friday, including the speakers and times?'",
    vietnameseHint:
      "Mẹo đạt tối đa điểm Q8–10: Đọc lướt cột địa điểm ('Main Hall') → gom đủ 2 phiên → nêu đủ tên phiên, khung giờ và diễn giả bằng câu nối mượt ('First, ... Then in the afternoon, ...').",
    referenceText:
      "Sure, there are two sessions in the Main Hall on Friday. First, the Opening Keynote runs from nine to ten fifteen with CEO David Lin. Then after lunch, the Customer Experience Panel takes place from one thirty to three o'clock, led by Maria Lopez.",
    modelSampleAnswer:
      "Sure, there are two sessions in the Main Hall on Friday. First, the Opening Keynote runs from nine to ten fifteen with CEO David Lin. Then after lunch, the Customer Experience Panel takes place from one thirty to three o'clock, led by Maria Lopez.",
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
    keyVocabulary: [
      { word: "takes place", ipa: "/teɪks pleɪs/", meaning: "diễn ra" },
      { word: "keynote", ipa: "/ˈkiː.noʊt/", meaning: "bài phát biểu chính" },
      { word: "panel", ipa: "/ˈpæn.əl/", meaning: "phiên tọa đàm" },
      { word: "led by", ipa: "/led baɪ/", meaning: "được dẫn dắt bởi" },
    ],
    focusPhonemes: ["Đọc giờ chuẩn (ten fifteen, one thirty)", "Liên từ First / Then"],
  },
  {
    id: "spk-propose-solution",
    type: "propose_solution",
    badge: "Part 5 • Đề xuất giải pháp",
    title: "Propose a Solution: Handling a Tight Deadline",
    vietnameseTitle: "Đề xuất giải pháp khi tiến độ ra mắt sản phẩm có nguy cơ trễ",
    level: "B1+ / TOEIC 650+",
    toeicPart: "TOEIC Speaking • Part 5 (Propose a Solution)",
    prepSeconds: 30,
    speakSeconds: 45,
    prompt:
      "Your client leaves a message: 'It looks like our product launch might be delayed by two days. How do you plan to keep the schedule on track and update our team?'",
    vietnameseHint:
      "Cấu trúc 4 bước chuẩn công sở: (1) Chào & thừa nhận vấn đề → (2) Đưa giải pháp cụ thể (ưu tiên tính năng lõi, tăng hỗ trợ QA) → (3) Cam kết giờ cập nhật → (4) Lời kết lịch sự.",
    referenceText:
      "Hello, thank you for raising this concern. I understand how important Friday's launch date is for your team. To keep the schedule on track, we are prioritizing the critical features first and adding an extra QA engineer today. I will coordinate with the team this afternoon and send you a clear progress update before five o'clock.",
    modelSampleAnswer:
      "Hello, thank you for raising this concern. I understand how important Friday's launch date is for your team. To keep the schedule on track, we are prioritizing the critical features first and adding an extra QA engineer today. I will coordinate with the team this afternoon and send you a clear progress update before five o'clock.",
    keyVocabulary: [
      { word: "prioritize", ipa: "/praɪˈɔːr.ə.taɪz/", meaning: "ưu tiên" },
      { word: "coordinate", ipa: "/koʊˈɔːr.də.neɪt/", meaning: "điều phối" },
      { word: "progress update", ipa: "/ˈprɑː.ɡres ˈʌp.deɪt/", meaning: "cập nhật tiến độ" },
      { word: "on track", ipa: "/ɑːn træk/", meaning: "đúng tiến độ" },
    ],
    focusPhonemes: ["Trọng âm từ ghép", "Nối âm tự nhiên", "Giọng điệu trấn an chuyên nghiệp"],
  },
  {
    id: "spk-express-opinion",
    type: "express_opinion",
    badge: "Part 6 • Q11 Nêu quan điểm",
    title: "Express an Opinion: Hybrid Work vs. Full-Time Office",
    vietnameseTitle: "Nêu quan điểm & bảo vệ luận điểm về làm việc kết hợp (Hybrid Work)",
    level: "B2 / TOEIC 700+",
    toeicPart: "TOEIC Speaking • Q11 (Express an Opinion)",
    prepSeconds: 30,
    speakSeconds: 60,
    prompt:
      "Do you agree or disagree with the following statement? 'Allowing employees to work a hybrid schedule makes a company more productive than working in the office five days a week.' Give specific reasons and examples.",
    vietnameseHint:
      "Áp dụng công thức OREO chuẩn ETS 160–200 điểm: Opinion (I strongly agree that...) → Reason 1 + Example → Reason 2 + Example → Opinion restated (Therefore, ...). Giữ tốc độ đều 125–145 WPM.",
    referenceText:
      "I strongly agree that a hybrid schedule makes a company more productive. First, working from home two days a week eliminates long commutes and allows employees to focus deeply on complex reports without office interruptions. Second, coming into the office on shared collaboration days makes brainstorming and team bonding much more effective. For example, our team finishes quarterly planning faster when we review data remotely and present ideas together in person. Therefore, a balanced hybrid model benefits both employees and business results.",
    modelSampleAnswer:
      "I strongly agree that a hybrid schedule makes a company more productive. First, working from home two days a week eliminates long commutes and allows employees to focus deeply on complex reports without office interruptions. Second, coming into the office on shared collaboration days makes brainstorming and team bonding much more effective. For example, our team finishes quarterly planning faster when we review data remotely and present ideas together in person. Therefore, a balanced hybrid model benefits both employees and business results.",
    keyVocabulary: [
      { word: "hybrid schedule", ipa: "/ˈhaɪ.brɪd ˈskedʒ.uːl/", meaning: "lịch làm việc kết hợp" },
      { word: "eliminates", ipa: "/ɪˈlɪm.ə.neɪts/", meaning: "loại bỏ" },
      { word: "commutes", ipa: "/kəˈmjuːts/", meaning: "thời gian đi lại làm việc" },
      { word: "collaboration", ipa: "/kəˌlæb.əˈreɪ.ʃən/", meaning: "sự phối hợp nhóm" },
    ],
    focusPhonemes: ["Từ nối lập luận (First / Second / Therefore)", "Ngắt nhịp câu dài"],
  },
];

// 4 Complete Shadowing & Dictation Active Listening Lessons (Parts 2, 3, and 4)
export const LISTENING_LESSONS: ListeningLesson[] = [
  {
    id: "lst-weekly-sync",
    title: "Rescheduling the Product Launch Briefing",
    vietnameseTitle: "Thảo luận dời lịch họp ra mắt sản phẩm (Công sở • TOEIC Part 3)",
    category: "Họp nhóm & Đặt lịch",
    toeicTag: "TOEIC Listening • Part 3",
    toeicPart: 3,
    level: "B1 / TOEIC 600+",
    durationLabel: "0:48",
    description:
      "Đoạn hội thoại thực tế giữa Minh (Product Lead, giọng US) và Sarah (Marketing Manager, giọng UK) về việc đổi phòng họp và lùi giờ thuyết trình với khách hàng.",
    segments: [
      {
        id: "seg-1",
        speaker: "Sarah",
        accent: "en-GB",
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
        accent: "en-US",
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
        accent: "en-GB",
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
        accent: "en-US",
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
        accent: "en-GB",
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
          "Minh hỏi: 'Could we also push the start time back by thirty minutes' → lùi giờ bắt đầu 30 phút.",
      },
    ],
  },
  {
    id: "lst-part2-qa-drill",
    title: "TOEIC Part 2: Indirect Question-Response Drill",
    vietnameseTitle: "Phản xạ nhanh câu hỏi gián tiếp TOEIC Part 2 (Đa giọng US/UK/AU)",
    category: "Hỏi – Đáp phản xạ",
    toeicTag: "TOEIC Listening • Part 2",
    toeicPart: 2,
    level: "B1 / TOEIC 600+",
    durationLabel: "0:42",
    description:
      "Luyện nghe 4 cặp Hỏi – Đáp bẫy kinh điển của TOEIC Part 2 (câu trả lời gián tiếp không dùng Yes/No) với các giọng Mỹ, Anh và Úc.",
    segments: [
      {
        id: "p2-seg-1",
        speaker: "Speaker A (US)",
        accent: "en-US",
        startSec: 0,
        endSec: 10,
        en: "Who is organizing the catering for Friday's leadership summit? — Actually, Hannah from HR already confirmed the menu yesterday.",
        vi: "Ai đang phụ trách đặt tiệc cho hội nghị lãnh đạo thứ Sáu vậy? — Thật ra Hannah bên nhân sự đã chốt thực đơn từ hôm qua rồi.",
        dictationBlanks: ["catering", "confirmed"],
        phoneticTip: "Từ khóa bẫy Part 2: câu hỏi 'Who' trả lời bằng 'Actually, + Tên người'.",
      },
      {
        id: "p2-seg-2",
        speaker: "Speaker B (UK)",
        accent: "en-GB",
        startSec: 10,
        endSec: 21,
        en: "Hasn't the client signed the revised contract yet? — Their legal department requested one minor change to the delivery schedule.",
        vi: "Khách hàng vẫn chưa ký bản hợp đồng chỉnh sửa sao? — Bộ phận pháp chế của họ vừa đề nghị sửa một chi tiết nhỏ trong lịch giao hàng.",
        dictationBlanks: ["revised", "schedule"],
        phoneticTip: "Câu hỏi phủ định 'Hasn't...' thường trả lời gián tiếp bằng lý do cụ thể.",
      },
      {
        id: "p2-seg-3",
        speaker: "Speaker C (AU)",
        accent: "en-AU",
        startSec: 21,
        endSec: 32,
        en: "Where should I store the extra promotional brochures? — There is plenty of space on the top shelf in the supply closet.",
        vi: "Tôi nên cất chỗ tờ rơi quảng bá dư ở đâu? — Trên kệ cao nhất trong phòng văn phòng phẩm còn rất nhiều chỗ.",
        dictationBlanks: ["brochures", "closet"],
        phoneticTip: "Chú ý giọng Úc (AU) kéo nguyên âm nhẹ ở 'space' và 'shelf'.",
      },
      {
        id: "p2-seg-4",
        speaker: "Speaker D (CA)",
        accent: "en-CA",
        startSec: 32,
        endSec: 42,
        en: "Could you cover the afternoon reception desk while I attend the budget review? — Sure, just let me finish answering these two emails first.",
        vi: "Bạn trực giúp quầy lễ tân buổi chiều lúc mình họp ngân sách được không? — Được chứ, để mình trả lời nốt hai email này trước đã.",
        dictationBlanks: ["reception", "budget"],
        phoneticTip: "'cover the desk' = trực thay vị trí; nối âm 'let me' mượt mà.",
      },
    ],
    toeicQuestions: [
      {
        id: "p2q1",
        part: "TOEIC Part 2 • Q1",
        question: "Why hasn't the revised contract been signed yet?",
        options: [
          "Hannah forgot to send it yesterday.",
          "The client's legal team asked for a small change to delivery dates.",
          "The supply closet is locked.",
          "The meeting was canceled.",
        ],
        correctIndex: 1,
        explanationVi:
          "'Their legal department requested one minor change to the delivery schedule'.",
      },
      {
        id: "p2q2",
        part: "TOEIC Part 2 • Q2",
        question: "What will Speaker D do before covering the reception desk?",
        options: [
          "Confirm the catering menu",
          "Print promotional brochures",
          "Finish replying to two emails",
          "Attend the budget review",
        ],
        correctIndex: 2,
        explanationVi:
          "'just let me finish answering these two emails first'.",
      },
    ],
  },
  {
    id: "lst-venue-switch",
    title: "Upgrading the Conference Room & Audio Setup",
    vietnameseTitle: "Xử lý tăng số khách mời & nâng cấp thiết bị âm thanh (Part 3)",
    category: "Khách hàng & Sự kiện",
    toeicTag: "TOEIC Listening • Part 3",
    toeicPart: 3,
    level: "B1+ / TOEIC 650+",
    durationLabel: "0:46",
    description:
      "Hội thoại giữa Điều phối viên sự kiện (UK) và Quản lý khách sạn (CA) xử lý tình huống số khách đăng ký vượt dự kiến.",
    segments: [
      {
        id: "vn-1",
        speaker: "Claire (UK)",
        accent: "en-GB",
        startSec: 0,
        endSec: 11,
        en: "Good morning. We reserved the Harbour View suite for thirty guests this afternoon, but forty-two attendees have just confirmed.",
        vi: "Chào buổi sáng. Chúng tôi đặt phòng Harbour View cho 30 khách chiều nay, nhưng vừa có 42 người xác nhận tham dự.",
        dictationBlanks: ["reserved", "attendees"],
        phoneticTip: "Chú ý trọng âm từ 'attendees' nhấn âm cuối (/əˌtenˈdiːz/).",
      },
      {
        id: "vn-2",
        speaker: "Marcus (CA)",
        accent: "en-CA",
        startSec: 11,
        endSec: 23,
        en: "Let me check our floor plan right away. The Grand Maple room on the fifth floor opens at two o'clock and comfortably seats fifty people.",
        vi: "Để tôi kiểm tra sơ đồ phòng ngay. Phòng Grand Maple ở tầng 5 trống từ 2 giờ chiều và ngồi thoải mái được 50 người.",
        dictationBlanks: ["comfortably", "fifty"],
        phoneticTip: "'comfortably' thường chỉ đọc 3 âm tiết (/ˈkʌmf.tə.bli/).",
      },
      {
        id: "vn-3",
        speaker: "Claire (UK)",
        accent: "en-GB",
        startSec: 23,
        endSec: 34,
        en: "That would save us! Could your technician also add two wireless microphones for our panel discussion?",
        vi: "Thế thì tuyệt quá! Kỹ thuật viên bên anh có thể bổ sung thêm 2 micro không dây cho phiên tọa đàm của chúng tôi không?",
        dictationBlanks: ["technician", "wireless"],
        phoneticTip: "'technician' đọc là /tekˈnɪʃ.ən/, không đọc thành 'tếch-ni-sừn'.",
      },
      {
        id: "vn-4",
        speaker: "Marcus (CA)",
        accent: "en-CA",
        startSec: 34,
        endSec: 46,
        en: "Absolutely, there's no extra charge for the microphones. I'll have our staff set up the chairs and test the audio by one thirty.",
        vi: "Hoàn toàn được ạ, không tính thêm phí micro đâu. Tôi sẽ cho nhân viên kê ghế và kiểm tra âm thanh xong trước 1 giờ 30.",
        dictationBlanks: ["charge", "audio"],
        phoneticTip: "Cụm 'no extra charge' = miễn phụ phí (rất hay gặp trong TOEIC Part 3–4).",
      },
    ],
    toeicQuestions: [
      {
        id: "vnq1",
        part: "TOEIC Part 3 • Q1",
        question: "What is the main problem Claire is calling about?",
        options: [
          "The panel speakers canceled their flight.",
          "More people confirmed than the original room can hold.",
          "The hotel double-charged her company.",
          "The air conditioning stopped working.",
        ],
        correctIndex: 1,
        explanationVi: "Đặt phòng 30 người nhưng 42 khách xác nhận tham dự.",
      },
      {
        id: "vnq2",
        part: "TOEIC Part 3 • Q2",
        question: "By what time will the room and audio setup be ready?",
        options: ["1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM"],
        correctIndex: 1,
        explanationVi: "Marcus cam kết: 'set up the chairs and test the audio by one thirty'.",
      },
    ],
  },
  {
    id: "lst-part4-announcement",
    title: "Office Building Security Upgrade & Shuttle Notice",
    vietnameseTitle: "Thông báo bảo trì cổng tòa nhà & lịch xe đưa đón (TOEIC Part 4)",
    category: "Thông báo & Thư thoại",
    toeicTag: "TOEIC Listening • Part 4",
    toeicPart: 4,
    level: "B2 / TOEIC 700+",
    durationLabel: "0:44",
    description:
      "Bài nói độc thoại chuẩn TOEIC Part 4 giọng Mỹ–Úc về thay đổi lối vào tòa nhà, quét thẻ nhân viên và điểm đón xe buýt đưa đón.",
    segments: [
      {
        id: "p4-seg-1",
        speaker: "Facility Admin (US)",
        accent: "en-US",
        startSec: 0,
        endSec: 11,
        en: "Attention all staff members. Starting next Monday, our building's north entrance will be closed for five days while contractors install new security turnstiles.",
        vi: "Xin lưu ý toàn thể nhân viên. Từ thứ Hai tuần tới, lối vào phía Bắc của tòa nhà sẽ đóng 5 ngày để nhà thầu lắp cổng an ninh mới.",
        dictationBlanks: ["contractors", "security"],
        phoneticTip: "'contractors' nhấn âm 1 (/ˈkɑːn.træk.tərz/) khi chỉ nhà thầu.",
      },
      {
        id: "p4-seg-2",
        speaker: "Facility Admin (US)",
        accent: "en-US",
        startSec: 11,
        endSec: 22,
        en: "During this period, please enter through the east lobby doors and have your employee identification badge ready for scanning.",
        vi: "Trong thời gian này, vui lòng đi qua cửa sảnh phía Đông và chuẩn bị sẵn thẻ nhân viên để quét.",
        dictationBlanks: ["lobby", "scanning"],
        phoneticTip: "Đọc mượt cụm 'identification badge' với trọng âm ở '-CA-tion'.",
      },
      {
        id: "p4-seg-3",
        speaker: "Facility Admin (US)",
        accent: "en-US",
        startSec: 22,
        endSec: 33,
        en: "Free morning shuttle buses from Central Subway Station will also drop passengers off directly at the east entrance every fifteen minutes.",
        vi: "Xe buýt đưa đón buổi sáng miễn phí từ ga tàu điện trung tâm cũng sẽ trả khách ngay tại sảnh phía Đông mỗi 15 phút.",
        dictationBlanks: ["shuttle", "fifteen"],
        phoneticTip: "Phân biệt rõ 'fifteen' (nhấn âm 2: fif-TEEN) với 'fifty' (FIF-ty).",
      },
      {
        id: "p4-seg-4",
        speaker: "Facility Admin (US)",
        accent: "en-US",
        startSec: 33,
        endSec: 44,
        en: "If you are expecting external visitors next week, please register their names on the intranet portal at least twenty-four hours in advance.",
        vi: "Nếu bạn có đón khách bên ngoài tuần tới, vui lòng đăng ký tên họ trên cổng nội bộ trước ít nhất 24 giờ.",
        dictationBlanks: ["external", "advance"],
        phoneticTip: "'in advance' = trước thời hạn (cụm cực kỳ phổ biến trong TOEIC).",
      },
    ],
    toeicQuestions: [
      {
        id: "p4q1",
        part: "TOEIC Part 4 • Q1",
        question: "Why will the north entrance be closed next week?",
        options: [
          "The glass doors are being repainted.",
          "Contractors are installing new security turnstiles.",
          "The subway station nearby is under repair.",
          "A corporate event is taking place outside.",
        ],
        correctIndex: 1,
        explanationVi: "'while contractors install new security turnstiles'.",
      },
      {
        id: "p4q2",
        part: "TOEIC Part 4 • Q2",
        question: "What should employees do if they invite external guests?",
        options: [
          "Meet them at Central Subway Station",
          "Issue temporary parking permits",
          "Register their names online 24 hours ahead",
          "Call the contractors directly",
        ],
        correctIndex: 2,
        explanationVi:
          "'register their names on the intranet portal at least twenty-four hours in advance'.",
      },
    ],
  },
];

export const ACTIVE_LISTENING_LESSON: ListeningLesson = LISTENING_LESSONS[0];

// 5 AI Role-play Scenarios covering TOEIC & Real Business Communication
export const ROLEPLAY_SCENARIOS: RoleplayScenario[] = [
  {
    id: "rp-job-interview",
    title: "Job Interview: Product Specialist",
    vietnameseTitle: "Phỏng vấn xin việc (Chuyên viên Sản phẩm)",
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
    aiRole: "Barista tại Bean & Bloom",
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
  {
    id: "rp-client-complaint",
    title: "Handling a Delayed Client Shipment",
    vietnameseTitle: "Xử lý khiếu nại khách hàng về đơn hàng giao trễ",
    category: "Chăm sóc khách hàng",
    difficulty: "B2",
    aiRole: "Procurement Lead (Sydney)",
    aiName: "Olivia Grant",
    aiAvatarEmoji: "📦",
    accent: "en-AU",
    contextVi:
      "Khách hàng Olivia gọi điện phàn nàn vì lô thiết bị văn phòng giao trễ 1 ngày trước hội thảo. Hãy xin lỗi khéo léo, đưa giải pháp thay thế nhanh và giữ uy tín công ty.",
    objectiveVi: "Luyện kỹ năng xử lý khủng hoảng lịch sự và giọng Anh-Úc (AU) thường gặp trong TOEIC.",
    openingMessage: {
      en: "Hi, this is Olivia from Harbour Events in Sydney. Our shipment of conference tablets was supposed to arrive this morning, and our workshop starts tomorrow at nine. What's going on?",
      vi: "Chào bạn, tôi là Olivia bên Harbour Events ở Sydney. Lô máy tính bảng hội thảo đáng lẽ phải tới sáng nay, mà 9 giờ sáng mai sự kiện đã bắt đầu rồi. Chuyện gì đang xảy ra vậy?",
      suggestedReplies: [
        "I sincerely apologize for the delay, Olivia. Let me check the courier status right away and arrange an express delivery for you today.",
        "I'm very sorry for the inconvenience. Our shipment was held briefly at customs, and I'm working on an immediate solution so you have everything before tomorrow.",
      ],
    },
    turns: [
      {
        keywords: ["sorry", "apologize", "check", "courier", "express", "delay", "customs", "solution"],
        replyEn:
          "I appreciate the quick response, but we really need at least twenty tablets set up by five o'clock today for testing. Can you guarantee they'll reach our venue in time?",
        replyVi:
          "Tôi ghi nhận bạn phản hồi nhanh, nhưng chúng tôi thực sự cần ít nhất 20 máy tính bảng trước 5 giờ chiều nay để chạy thử. Bạn có đảm bảo hàng tới địa điểm kịp không?",
        suggestedReplies: [
          "Yes, we can dispatch twenty backup units from our local warehouse via express courier so they arrive by three-thirty today, at no extra cost.",
          "If the main truck arrives after five, I can personally arrange a local express drop-off by four o'clock and waive the delivery fee.",
        ],
      },
      {
        keywords: ["warehouse", "backup", "three", "four", "waive", "free", "cost", "fee", "courier"],
        replyEn:
          "Sending backup units from the local warehouse by three-thirty sounds like a huge relief. Could you email me the driver's tracking link once it leaves?",
        replyVi:
          "Gửi máy dự phòng từ kho nội địa trước 3 giờ 30 nghe nhẹ nhõm hẳn. Bạn gửi email đường link theo dõi tài xế ngay khi xe xuất phát được không?",
        suggestedReplies: [
          "Of course! I'll email you the live tracking link within fifteen minutes and call you as soon as the courier arrives.",
          "Definitely, Olivia. I'll send the tracking details right away and stay on standby until your team finishes testing.",
        ],
      },
    ],
    closingEn:
      "Thanks for stepping up and sorting this out so professionally. We'll look out for your email shortly!",
    closingVi:
      "Cảm ơn bạn đã chủ động xử lý sự cố rất chuyên nghiệp. Chúng tôi sẽ chờ email của bạn ngay nhé!",
  },
  {
    id: "rp-vendor-negotiation",
    title: "Negotiating Software Renewal & Onboarding",
    vietnameseTitle: "Đàm phán gia hạn gói phần mềm & xin ưu đãi đào tạo",
    category: "Đàm phán & Hợp đồng",
    difficulty: "B2",
    aiRole: "Account Executive (Toronto)",
    aiName: "Noah Tremblay",
    aiAvatarEmoji: "🤝",
    accent: "en-CA",
    contextVi:
      "Bạn đang đàm phán gia hạn hợp đồng phần mềm 25 tài khoản với đối tác Noah ở Canada. Hãy đề xuất mức chiết khấu theo năm và yêu cầu thêm 1 buổi đào tạo miễn phí.",
    objectiveVi: "Luyện ngôn ngữ thương lượng lịch sự chuẩn B2 (annual commitment, complimentary training).",
    openingMessage: {
      en: "Hi there! Thanks for hopping on the call to review your annual CloudSync renewal. You're expanding from fifteen to twenty-five seats this year—how is the proposed quote looking on your end?",
      vi: "Chào bạn! Cảm ơn đã tham gia cuộc gọi xem lại gói gia hạn năm của CloudSync. Năm nay bên bạn tăng từ 15 lên 25 tài khoản — bên bạn thấy báo giá đề xuất thế nào?",
      suggestedReplies: [
        "Thanks Noah. We love the platform, though the new quote is slightly above our Q3 budget. Could we discuss a volume discount for twenty-five seats?",
        "Overall the features fit our team well, but since we're committing to an annual plan, we were hoping for a 10% loyalty discount.",
      ],
    },
    turns: [
      {
        keywords: ["budget", "discount", "quote", "price", "annual", "10", "volume", "seats"],
        replyEn:
          "I totally understand budget constraints. If your team signs before the end of this month, I can get approval for an 8% volume discount. Would that help bring it within budget?",
        replyVi:
          "Tôi hoàn toàn hiểu giới hạn ngân sách. Nếu nhóm bạn ký trước cuối tháng này, tôi có thể xin duyệt mức giảm 8% theo số lượng. Mức đó có khớp ngân sách không?",
        suggestedReplies: [
          "An 8% discount helps a lot! If you can also include a complimentary onboarding workshop for our ten new staff, we can sign this week.",
          "That brings us very close. Could you throw in one live training session for our new hires so we can finalize the contract by Friday?",
        ],
      },
      {
        keywords: ["onboarding", "training", "workshop", "sign", "friday", "week", "complimentary", "session"],
        replyEn:
          "Deal! I'll include a complimentary sixty-minute onboarding session in the revised agreement. Shall I send the updated order form to you and your finance lead today?",
        replyVi:
          "Chốt luôn! Tôi sẽ thêm miễn phí một buổi hướng dẫn 60 phút vào bản hợp đồng chỉnh sửa. Tôi gửi phiếu đặt hàng mới cho bạn và trưởng phòng tài chính hôm nay nhé?",
        suggestedReplies: [
          "Yes, please send it over today and copy our finance lead. Looking forward to another productive year together!",
          "Sounds great, Noah. Once we review the updated terms, we'll return the signed copy by Thursday afternoon.",
        ],
      },
    ],
    closingEn:
      "Fantastic! I'll send the updated contract over within the hour. Thanks for a smooth conversation!",
    closingVi:
      "Tuyệt vời! Tôi sẽ gửi hợp đồng mới trong vòng một giờ tới. Cảm ơn cuộc trao đổi rất suôn sẻ!",
  },
];

// 18 High-Frequency TOEIC & Office Phrases across 5 Topics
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
  {
    id: "v-7",
    phrase: "Align on key priorities",
    ipaUS: "/əˈlaɪn ɑːn kiː praɪˈɔːr.ə.tiz/",
    ipaUK: "/əˈlaɪn ɒn kiː praɪˈɒr.ə.tiz/",
    meaningVi: "Thống nhất về các ưu tiên trọng tâm",
    topic: "Họp nhóm",
    level: "B2",
    exampleEn: "Before we start the sprint, let's align on our key priorities.",
    exampleVi: "Trước khi bắt đầu giai đoạn mới, hãy thống nhất các ưu tiên chính nhé.",
    mouthTip: "Âm 'g' trong 'align' là âm câm (/əˈlaɪn/), nhấn mạnh âm tiết 2.",
  },
  {
    id: "v-8",
    phrase: "Wrap up the meeting",
    ipaUS: "/ræp ʌp ðə ˈmiː.tɪŋ/",
    ipaUK: "/ræp ʌp ðə ˈmiː.tɪŋ/",
    meaningVi: "Tổng kết / kết thúc buổi họp",
    topic: "Họp nhóm",
    level: "B1",
    exampleEn: "Before we wrap up the meeting, does anyone have final questions?",
    exampleVi: "Trước khi kết thúc buổi họp, có ai còn câu hỏi cuối nào không?",
    mouthTip: "Âm 'w' trong 'wrap' câm; nối âm 'wrap up' thành /ræ.pʌp/.",
  },
  {
    id: "v-9",
    phrase: "Hit the ground running",
    ipaUS: "/hɪt ðə ɡraʊnd ˈrʌn.ɪŋ/",
    ipaUK: "/hɪt ðə ɡraʊnd ˈrʌn.ɪŋ/",
    meaningVi: "Bắt nhịp công việc cực nhanh ngay từ đầu",
    topic: "Phỏng vấn",
    level: "B2",
    exampleEn: "With my operations background, I can hit the ground running in this role.",
    exampleVi: "Với nền tảng vận hành sẵn có, tôi có thể bắt nhịp công việc ngay lập tức.",
    mouthTip: "Đọc rõ nguyên âm đôi /aʊ/ ở 'ground' và không nuốt âm cuối /ŋ/ ở 'running'.",
  },
  {
    id: "v-10",
    phrase: "Cross-functional collaboration",
    ipaUS: "/ˌkrɔːsˈfʌŋk.ʃən.əl kəˌlæb.əˈreɪ.ʃən/",
    ipaUK: "/ˌkrɒsˈfʌŋk.ʃən.əl kəˌlæb.əˈreɪ.ʃən/",
    meaningVi: "Sự phối hợp liên phòng ban",
    topic: "Phỏng vấn",
    level: "B2",
    exampleEn: "My strongest skill is leading cross-functional collaboration across tech and sales.",
    exampleVi: "Kỹ năng mạnh nhất của tôi là dẫn dắt phối hợp liên phòng ban giữa kỹ thuật và kinh doanh.",
    mouthTip: "Nhấn rõ âm tiết 4 của 'collaboration': col-lab-o-RA-tion (/eɪ/).",
  },
  {
    id: "v-11",
    phrase: "Pencil you in for Tuesday",
    ipaUS: "/ˈpen.səl juː ɪn fɔːr ˈtuːz.deɪ/",
    ipaUK: "/ˈpen.səl juː ɪn fɔː ˈtjuːz.deɪ/",
    meaningVi: "Ghi lịch hẹn tạm cho bạn vào thứ Ba",
    topic: "Điện thoại & Đặt lịch",
    level: "B1+",
    exampleEn: "Let me pencil you in for Tuesday at two, and we can confirm tomorrow.",
    exampleVi: "Để tôi ghi tạm lịch cho bạn vào 2 giờ chiều thứ Ba, mai mình chốt lại nhé.",
    mouthTip: "Nhấn âm đầu 'PEN-cil' và nối nhẹ 'you in' thành /juː‿wɪn/.",
  },
  {
    id: "v-12",
    phrase: "Put you through to support",
    ipaUS: "/pʊt juː θruː tuː səˈpɔːrt/",
    ipaUK: "/pʊt juː θruː tuː səˈpɔːt/",
    meaningVi: "Chuyển máy cho bạn sang bộ phận hỗ trợ",
    topic: "Điện thoại & Đặt lịch",
    level: "B1",
    exampleEn: "Please hold for a moment while I put you through to our billing department.",
    exampleVi: "Vui lòng giữ máy một chút trong lúc tôi chuyển sang phòng thanh toán.",
    mouthTip: "Cụm 'put you' khi nói nhanh nối thành /pʊtʃuː/; chú ý /θ/ trong 'through'.",
  },
  {
    id: "v-13",
    phrase: "Highlight the key takeaway",
    ipaUS: "/ˈhaɪ.laɪt ðə kiː ˈteɪk.ə.weɪ/",
    ipaUK: "/ˈhaɪ.laɪt ðə kiː ˈteɪk.ə.weɪ/",
    meaningVi: "Nhấn mạnh điểm cốt lõi cần ghi nhớ",
    topic: "Thuyết trình",
    level: "B1+",
    exampleEn: "To conclude, I'd like to highlight three key takeaways from our survey.",
    exampleVi: "Để kết luận, tôi muốn nhấn mạnh ba điểm cốt lõi từ khảo sát của chúng ta.",
    mouthTip: "Nhấn âm đầu ở cả 'HIGH-light' và 'TAKE-away' để giọng thuyết trình đanh và rõ.",
  },
  {
    id: "v-14",
    phrase: "As shown in the bar chart",
    ipaUS: "/æz ʃoʊn ɪn ðə bɑːr tʃɑːrt/",
    ipaUK: "/æz ʃəʊn ɪn ðə bɑː tʃɑːt/",
    meaningVi: "Như thể hiện trên biểu đồ cột",
    topic: "Thuyết trình",
    level: "B1",
    exampleEn: "As shown in the bar chart, regional sales grew by twenty percent in Q3.",
    exampleVi: "Như thể hiện trên biểu đồ cột, doanh số khu vực tăng 20% trong quý 3.",
    mouthTip: "Phân biệt rõ /ʃ/ tròn môi ở 'shown' và /tʃ/ bật hơi ở 'chart'.",
  },
  {
    id: "v-15",
    phrase: "Meet halfway on the price",
    ipaUS: "/miːt ˌhæfˈweɪ ɑːn ðə praɪs/",
    ipaUK: "/miːt ˌhɑːfˈweɪ ɒn ðə praɪs/",
    meaningVi: "Nhượng bộ đôi bên ở mức giá trung gian",
    topic: "Email & Đàm phán",
    level: "B2",
    exampleEn: "Can we meet halfway on the price if we sign a two-year contract?",
    exampleVi: "Chúng ta có thể thỏa thuận mức giá ở giữa nếu ký hợp đồng 2 năm không?",
    mouthTip: "Âm 'l' trong 'halfway' là âm câm; bật rõ âm gió /s/ ở cuối 'price'.",
  },
  {
    id: "v-16",
    phrase: "Complimentary onboarding session",
    ipaUS: "/ˌkɑːm.pləˈmen.tər.i ˈɑːn.bɔːr.dɪŋ ˈseʃ.ən/",
    ipaUK: "/ˌkɒm.plɪˈmen.tər.i ˈɒn.bɔː.dɪŋ ˈseʃ.ən/",
    meaningVi: "Buổi hướng dẫn làm quen miễn phí",
    topic: "Email & Đàm phán",
    level: "B2",
    exampleEn: "Every annual plan includes a complimentary onboarding session for new staff.",
    exampleVi: "Mỗi gói năm đều tặng kèm một buổi hướng dẫn miễn phí cho nhân viên mới.",
    mouthTip: "'complimentary' (miễn phí — hay xuất hiện trong TOEIC Part 3–4) nhấn âm 3: com-pli-MEN-tary.",
  },
  {
    id: "v-17",
    phrase: "Keep me in the loop",
    ipaUS: "/kiːp miː ɪn ðə luːp/",
    ipaUK: "/kiːp miː ɪn ðə luːp/",
    meaningVi: "Cập nhật thông tin thường xuyên cho tôi (hoặc CC email)",
    topic: "Email & Đàm phán",
    level: "B1+",
    exampleEn: "Please keep me in the loop once the supplier confirms the shipping date.",
    exampleVi: "Vui lòng cập nhật cho tôi ngay khi nhà cung cấp xác nhận ngày giao hàng nhé.",
    mouthTip: "Kéo dài nguyên âm /iː/ ở 'keep' và /uː/ tròn môi ở 'loop'.",
  },
  {
    id: "v-18",
    phrase: "Within our allocated budget",
    ipaUS: "/wɪˈðɪn aʊər ˈæl.ə.keɪ.tɪd ˈbʌdʒ.ɪt/",
    ipaUK: "/wɪˈðɪn aʊə ˈæl.ə.keɪ.tɪd ˈbʌdʒ.ɪt/",
    meaningVi: "Nằm trong ngân sách đã được phân bổ",
    topic: "Email & Đàm phán",
    level: "B2",
    exampleEn: "The revised vendor proposal fits comfortably within our allocated budget.",
    exampleVi: "Đề xuất chỉnh sửa của nhà cung cấp nằm gọn trong ngân sách đã phân bổ.",
    mouthTip: "Đuôi -ed của 'allocated' đọc thành /ɪd/ vì kết thúc bằng âm /t/.",
  },
];

export const PLACEMENT_LISTENING: PlacementListeningItem[] = [
  {
    id: "pl-1",
    partLabel: "Câu 1/5 • TOEIC Part 1",
    accent: "en-US",
    imageUrl: "/images/projector-setup.svg",
    audioScript:
      "A woman is adjusting a projector while two coworkers review documents at a conference table.",
    question: "Quan sát tranh, nghe câu mô tả và chọn ý đúng nhất:",
    options: [
      "Một phụ nữ đang chỉnh máy chiếu trong khi hai đồng nghiệp xem tài liệu.",
      "Hai người đang lắp đặt bàn họp mới ngoài hành lang.",
      "Nhân viên đang rời khỏi phòng họp sau khi tắt máy chiếu.",
      "Mọi người đang uống cà phê trước giờ thuyết trình.",
    ],
    correctIndex: 0,
    explanationVi:
      "Từ khóa: 'adjusting a projector' (chỉnh máy chiếu) và 'two coworkers review documents' (hai đồng nghiệp xem tài liệu).",
  },
  {
    id: "pl-2",
    partLabel: "Câu 2/5 • TOEIC Part 2",
    accent: "en-GB",
    audioScript:
      "Where should I leave the signed supplier contracts? — Just hand them to Maya at the reception desk.",
    question: "Người nói nên đưa hợp đồng đã ký cho ai?",
    options: [
      "Gửi qua đường bưu điện hôm nay",
      "Đưa cho Maya tại quầy lễ tân",
      "Đặt trên bàn giám đốc tài chính",
      "Lưu vào tủ hồ sơ tầng ba",
    ],
    correctIndex: 1,
    explanationVi:
      "Người trả lời nói rõ: 'Just hand them to Maya at the reception desk' (đưa cho Maya ở quầy lễ tân).",
  },
  {
    id: "pl-3",
    partLabel: "Câu 3/5 • TOEIC Part 2",
    accent: "en-AU",
    audioScript:
      "Haven't we already confirmed the flight itinerary for the Tokyo trip? — Actually, the client asked to move the meeting to Thursday.",
    question: "Tại sao lịch trình chuyến đi Tokyo chưa được chốt?",
    options: [
      "Hãng hàng không hủy chuyến bay.",
      "Khách hàng yêu cầu dời cuộc họp sang thứ Năm.",
      "Bộ phận kế toán chưa duyệt ngân sách.",
      "Khách sạn gần sân bay đã hết phòng.",
    ],
    correctIndex: 1,
    explanationVi:
      "Câu trả lời gián tiếp chuẩn TOEIC Part 2: 'the client asked to move the meeting to Thursday'.",
  },
  {
    id: "pl-4",
    partLabel: "Câu 4/5 • TOEIC Part 3",
    accent: "en-CA",
    audioScript:
      "Excuse me, do you know why the staff shuttle is running late today? — There's road construction near Central Station, so the driver had to take a detour. It should arrive in ten minutes.",
    question: "Xe đưa đón nhân viên dự kiến sẽ đến sau bao lâu?",
    options: ["5 phút", "10 phút", "20 phút", "30 phút"],
    correctIndex: 1,
    explanationVi:
      "Người trả lời giải thích tài xế phải đi đường vòng ('take a detour') và chốt thời gian: 'It should arrive in ten minutes'.",
  },
  {
    id: "pl-5",
    partLabel: "Câu 5/5 • TOEIC Part 4",
    accent: "en-US",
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
    explanationVi:
      "Thông báo nêu rõ: 'submit your feedback on the new product brochure by three o'clock today'.",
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
