/**
 * =============================================================================
 * KHO CÂU HỎI PHÒNG LUYỆN ĐỀ V-ACT 2027 (question-bank.js)
 * =============================================================================
 * Cấu trúc chuẩn ĐGNL ĐHQG TP.HCM (V-ACT):
 *   1. "language" — Sử dụng ngôn ngữ (Tiếng Việt + Tiếng Anh) : 60 câu (50%)
 *   2. "math"     — Toán học                                  : 30 câu (25%)
 *   3. "science"  — Tư duy khoa học (Logic & Phân tích số liệu): 30 câu (25%)
 *   Tổng đề chuẩn: 120 câu / 150 phút.
 *
 * HƯỚNG DẪN NẠP THÊM CÂU HỎI THẬT:
 *   Chỉ cần thêm phần tử mới vào mảng VACT_BANK.QUESTIONS bên dưới theo mẫu:
 *   {
 *     id: "LANG-008",
 *     section: "language" | "math" | "science",
 *     subSection: "Tiếng Việt" | "Tiếng Anh" | "Toán học" | "Logic" | "Phân tích số liệu",
 *     tableHtml: "", // (Tùy chọn) Chuỗi HTML bảng biểu / đoạn đọc hiểu đi kèm
 *     text: "Nội dung câu hỏi...",
 *     options: ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
 *     correct: 0, // Chỉ số đáp án đúng: 0=A, 1=B, 2=C, 3=D
 *     explanation: "Lời giải chi tiết..."
 *   }
 * =============================================================================
 */

(function (global) {
  "use strict";

  // Bảng số liệu dùng cho nhóm câu Tư duy khoa học - Phân tích số liệu
  const VACT_SCIENCE_TABLE_1 = `
    <div class="rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden">
      <div class="px-3.5 sm:px-4 py-2 sm:py-2.5 bg-slate-100/90 border-b border-slate-200 text-xs sm:text-sm font-bold text-slate-700">
        Bảng số liệu: Sản lượng điện phát theo nguồn tại khu vực X năm 2025 (đơn vị: triệu kWh)
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-center text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-slate-200 text-slate-500 bg-white">
              <th class="py-2 px-2 sm:py-2.5 sm:px-3 font-semibold whitespace-nowrap">Thủy điện</th>
              <th class="py-2 px-2 sm:py-2.5 sm:px-3 font-semibold whitespace-nowrap">Nhiệt điện</th>
              <th class="py-2 px-2 sm:py-2.5 sm:px-3 font-semibold whitespace-nowrap">Điện mặt trời</th>
              <th class="py-2 px-2 sm:py-2.5 sm:px-3 font-semibold whitespace-nowrap">Điện gió</th>
            </tr>
          </thead>
          <tbody>
            <tr class="bg-white font-bold text-slate-900">
              <td class="py-2.5 px-2 sm:py-3 sm:px-3 whitespace-nowrap">360</td>
              <td class="py-2.5 px-2 sm:py-3 sm:px-3 whitespace-nowrap">420</td>
              <td class="py-2.5 px-2 sm:py-3 sm:px-3 whitespace-nowrap text-brand-700">150</td>
              <td class="py-2.5 px-2 sm:py-3 sm:px-3 whitespace-nowrap">70</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Metadata 3 phần thi chính thức theo cấu trúc V-ACT ĐHQG TP.HCM
  const SECTIONS = {
    language: {
      id: "language",
      name: "Ngôn ngữ (Việt - Anh)",
      shortName: "Ngôn ngữ",
      officialCount: 60,
      ratio: 0.5,
      badgeClass: "bg-emerald-100 text-emerald-800 border border-emerald-200",
      barColor: "bg-emerald-600",
      advice:
        "Củng cố hệ thống từ vựng tiếng Việt (biện pháp tu từ, lỗi dùng từ, đọc hiểu văn bản) kết hợp ngữ pháp trọng tâm và kỹ thuật đọc quét (skimming/scanning) ở phần Tiếng Anh để tối ưu tốc độ trên 60 câu ngôn ngữ."
    },
    math: {
      id: "math",
      name: "Toán học",
      shortName: "Toán học",
      officialCount: 30,
      ratio: 0.25,
      badgeClass: "bg-indigo-100 text-indigo-700 border border-indigo-200",
      barColor: "bg-indigo-600",
      advice:
        "Ôn chắc các chuyên đề xuất hiện dày đặc trong V-ACT: Hàm số & cực trị, Logarit - lãi kép, Xác suất tổ hợp, Tích phân và Hình học Oxyz. Luyện bấm máy CASIO nhanh để giữ tốc độ dưới 75 giây/câu."
    },
    science: {
      id: "science",
      name: "Tư duy khoa học",
      shortName: "Tư duy KH",
      officialCount: 30,
      ratio: 0.25,
      badgeClass: "bg-amber-100 text-amber-800 border border-amber-200",
      barColor: "bg-amber-500",
      advice:
        "Rèn kỹ năng lập bảng loại trừ cho bài toán Logic sắp xếp, nắm vững mệnh đề tương đương/phản đảo và tập thói quen đọc câu hỏi trước khi tra bảng biểu ở phần Phân tích số liệu."
    }
  };

  /**
   * 15 câu hỏi mẫu trải đều 3 phần (7 Ngôn ngữ [4 Việt + 3 Anh], 4 Toán học, 4 Tư duy khoa học)
   * Dùng để test đầy đủ luồng bốc đề ngẫu nhiên, bấm giờ 150 phút, gắn cờ và chấm điểm.
   */
  const QUESTIONS = [
    // =========================================================================
    // PHẦN 1: NGÔN NGỮ (TIẾNG VIỆT - TIẾNG ANH) — 7 câu mẫu
    // =========================================================================
    {
      id: "LANG-001",
      section: "language",
      subSection: "Tiếng Việt",
      text: 'Trong câu "Mặt trời xuống biển như hòn lửa / Sóng đã cài then, đêm sập cửa" (Huy Cận), tác giả đã sử dụng nổi bật những biện pháp tu từ nào?',
      options: [
        "So sánh và nhân hóa",
        "Ẩn dụ và hoán dụ",
        "Nói quá và điệp ngữ",
        "Chơi chữ và tương phản"
      ],
      correct: 0,
      explanation:
        '"Mặt trời xuống biển như hòn lửa" là phép so sánh; "Sóng đã cài then, đêm sập cửa" là phép nhân hóa (gán hành động của con người cho sóng và đêm).'
    },
    {
      id: "LANG-002",
      section: "language",
      subSection: "Tiếng Việt",
      text: "Chọn câu KHÔNG mắc lỗi dùng từ hoặc lỗi ngữ pháp trong các câu sau:",
      options: [
        "Qua bài thơ này đã giúp em hiểu sâu sắc hơn về tình yêu quê hương.",
        "Những học sinh đạt thành tích xuất sắc sẽ được nhà trường tuyên dương.",
        "Nhờ sự cố gắng không ngừng nghỉ nên đã giúp đội tuyển giành huy chương vàng.",
        "Mặc dù trời mưa rất to nhưng mà đường phố vẫn đông đúc người qua lại lắm."
      ],
      correct: 1,
      explanation:
        'Câu A và C mắc lỗi thiếu chủ ngữ (do mở đầu bằng giới từ "Qua...", "Nhờ..."). Câu D dùng từ rườm rà, khẩu ngữ ("nhưng mà... lắm"). Câu B chuẩn ngữ pháp và sắc thái diễn đạt.'
    },
    {
      id: "LANG-003",
      section: "language",
      subSection: "Tiếng Việt",
      text: 'Từ "yếu điểm" trong tiếng Việt có nghĩa chính xác là gì?',
      options: [
        "Điểm yếu, nhược điểm cần khắc phục",
        "Điểm quan trọng, mấu chốt",
        "Điểm số thấp dưới mức trung bình",
        "Điểm dừng chân trên hành trình"
      ],
      correct: 1,
      explanation:
        '"Yếu" trong "yếu điểm" mang nghĩa Hán Việt là quan trọng, cốt yếu (tương tự trọng yếu, thiết yếu). Cần phân biệt với "điểm yếu" (nhược điểm).'
    },
    {
      id: "LANG-004",
      section: "language",
      subSection: "Tiếng Việt",
      text: "Xác định từ viết ĐÚNG chính tả trong các phương án sau:",
      options: ["Xúc tích", "Chín muồi", "Bàng quang (thờ ơ)", "Sáng lạng"],
      correct: 1,
      explanation:
        '"Chín muồi" là từ viết đúng chính tả. Các từ còn lại viết đúng phải là: "súc tích", "bàng quan" (thờ ơ), và "xán lạn".'
    },
    {
      id: "LANG-005",
      section: "language",
      subSection: "Tiếng Anh",
      text: 'Choose the best option: "Not only ______ the scholarship, but she also graduated at the top of her class."',
      options: [
        "she won",
        "did she win",
        "she did win",
        "was she winning"
      ],
      correct: 1,
      explanation:
        'Khi "Not only" đứng đầu câu, mệnh đề theo sau phải đảo ngữ: Not only + trợ động từ (did) + S + V nguyên mẫu.'
    },
    {
      id: "LANG-006",
      section: "language",
      subSection: "Tiếng Anh",
      text: 'Identify the underlined part that needs correction: "The number of applicants [for] the new engineering program [have] increased [significantly] over the last [three] years."',
      options: ["for", "have", "significantly", "three"],
      correct: 1,
      explanation:
        'Cấu trúc "The number of + N(số nhiều)" luôn đi với động từ chia ở số ít, nên phải sửa "have" thành "has".'
    },
    {
      id: "LANG-007",
      section: "language",
      subSection: "Tiếng Anh",
      text: 'Choose the word CLOSEST in meaning to the bracketed word: "The committee reached a [unanimous] decision after three hours of intense debate."',
      options: ["divided", "agreed by all", "temporary", "unexpected"],
      correct: 1,
      explanation:
        '"unanimous" nghĩa là nhất trí hoàn toàn (agreed by all). Các phương án khác: divided (chia rẽ), temporary (tạm thời), unexpected (bất ngờ).'
    },

    // =========================================================================
    // PHẦN 2: TOÁN HỌC — 4 câu mẫu
    // =========================================================================
    {
      id: "MATH-001",
      section: "math",
      subSection: "Toán học",
      text: "Cho hàm số y = x³ - 3x + 1. Số điểm cực trị của hàm số đã cho là bao nhiêu?",
      options: ["0", "1", "2", "3"],
      correct: 2,
      explanation:
        "Ta có y' = 3x² - 3 = 0 ⇔ x = 1 hoặc x = -1. Phương trình y' = 0 có 2 nghiệm đơn phân biệt nên hàm số có 2 điểm cực trị."
    },
    {
      id: "MATH-002",
      section: "math",
      subSection: "Toán học",
      text: "Nghiệm của phương trình log₂(x - 1) = 3 là:",
      options: ["x = 7", "x = 8", "x = 9", "x = 10"],
      correct: 2,
      explanation:
        "Điều kiện x > 1. Phương trình tương đương x - 1 = 2³ = 8 ⇔ x = 9 (thỏa mãn điều kiện)."
    },
    {
      id: "MATH-003",
      section: "math",
      subSection: "Toán học",
      text: "Từ một nhóm gồm 6 học sinh nam và 4 học sinh nữ, chọn ngẫu nhiên 3 học sinh. Xác suất để chọn được đúng 2 nam và 1 nữ là:",
      options: ["1/2", "3/5", "2/5", "1/3"],
      correct: 0,
      explanation:
        "Không gian mẫu n(Ω) = C(10,3) = 120. Số cách chọn 2 nam và 1 nữ là C(6,2) × C(4,1) = 15 × 4 = 60. Xác suất P = 60/120 = 1/2."
    },
    {
      id: "MATH-004",
      section: "math",
      subSection: "Toán học",
      text: "Trong không gian Oxyz, mặt phẳng (P): 2x - y + 2z - 5 = 0 có một vectơ pháp tuyến là:",
      options: ["(2; 1; 2)", "(2; -1; 2)", "(2; -1; -5)", "(-2; 1; 2)"],
      correct: 1,
      explanation:
        "Mặt phẳng Ax + By + Cz + D = 0 có một vectơ pháp tuyến n = (A; B; C) = (2; -1; 2)."
    },

    // =========================================================================
    // PHẦN 3: TƯ DUY KHOA HỌC (LOGIC & PHÂN TÍCH SỐ LIỆU) — 4 câu mẫu
    // =========================================================================
    {
      id: "SCI-001",
      section: "science",
      subSection: "Logic",
      text: 'Cho hai tiền đề đúng: (1) Mọi sinh viên đạt học bổng đều có GPA từ 3.6 trở lên. (2) Minh không có GPA từ 3.6 trở lên. Kết luận nào sau đây CHẮC CHẮN đúng?',
      options: [
        "Minh không đạt học bổng.",
        "Minh vẫn có thể đạt học bổng nếu điểm rèn luyện cao.",
        "Một số sinh viên có GPA từ 3.6 trở lên không đạt học bổng.",
        "Không thể rút ra kết luận nào về Minh."
      ],
      correct: 0,
      explanation:
        "Áp dụng quy tắc phủ định hậu kiện (Modus Tollens): Nếu A ⇒ B và ¬B thì suy ra ¬A. Vì Minh không đạt GPA ≥ 3.6 nên chắc chắn Minh không đạt học bổng."
    },
    {
      id: "SCI-002",
      section: "science",
      subSection: "Logic",
      text: "Bốn cuốn sách Toán, Lý, Hóa, Sinh xếp trên một kệ từ trái sang phải (vị trí 1 đến 4): Sách Toán không ở vị trí 1; Sách Lý nằm ngay bên trái sách Hóa; Sách Sinh ở vị trí 4. Vị trí của sách Toán là:",
      options: ["Vị trí 1", "Vị trí 2", "Vị trí 3", "Không đủ dữ kiện"],
      correct: 2,
      explanation:
        "Sinh ở 4 nên còn vị trí 1, 2, 3. Cặp (Lý, Hóa) kề nhau có thể ở (1,2) hoặc (2,3). Vì Toán không ở vị trí 1, nên (Lý, Hóa) bắt buộc ở (1,2), suy ra Toán ở vị trí 3."
    },
    {
      id: "SCI-003",
      section: "science",
      subSection: "Phân tích số liệu",
      tableHtml: VACT_SCIENCE_TABLE_1,
      text: "Dựa vào bảng số liệu, tổng sản lượng điện từ hai nguồn năng lượng tái tạo mới (Điện mặt trời và Điện gió) chiếm bao nhiêu phần trăm tổng sản lượng điện khu vực X?",
      options: ["15%", "22%", "25%", "28%"],
      correct: 1,
      explanation:
        "Tổng sản lượng = 360 + 420 + 150 + 70 = 1000 triệu kWh. Điện mặt trời + Điện gió = 150 + 70 = 220 triệu kWh ⇒ Tỷ trọng = 220/1000 = 22%."
    },
    {
      id: "SCI-004",
      section: "science",
      subSection: "Phân tích số liệu",
      tableHtml: VACT_SCIENCE_TABLE_1,
      text: "Sản lượng Nhiệt điện cao hơn sản lượng Thủy điện bao nhiêu phần trăm (làm tròn đến 1 chữ số thập phân)?",
      options: ["14,3%", "16,7%", "18,5%", "20,0%"],
      correct: 1,
      explanation:
        "Mức chênh lệch so với Thủy điện = (420 - 360) / 360 × 100% = 60 / 360 × 100% = 1/6 × 100% ≈ 16,7%."
    }
  ];

  // Nhãn hiển thị tiếng Việt cho subsection của kho câu hỏi V2
  const SUBSECTION_LABELS = {
    vietnamese: "Tiếng Việt",
    english: "Tiếng Anh",
    math: "Toán học",
    logic_data: "Logic & Số liệu",
    scientific_reasoning: "Suy luận khoa học"
  };

  /** Chuẩn hóa câu hỏi từ VACT_QUESTION_BANK_V2 (hỗ trợ passage & HTML trong prompt/options/explanation) */
  function normalizeV2Question(q, idx) {
    return {
      id: q.id,
      number: idx + 1,
      unitId: q.unitId || null,
      slot: q.slot || null,
      section: q.section,
      subSection: SUBSECTION_LABELS[q.subsection] || q.subSection || "",
      topic: q.topic || "",
      difficulty: q.difficulty || 1,
      passage: q.passage || null,
      text: q.prompt,
      prompt: q.prompt,
      options: q.options,
      correct: q.answer,
      answer: q.answer,
      explanation: q.explanation,
      isHtml: true
    };
  }

  function getV2Bank() {
    return global.VACT_QUESTION_BANK_V2 || null;
  }

  /**
   * Danh sách các Đề mẫu cố định (hiển thị chuẩn 120 câu / 150 phút)
   * Đề 01 sử dụng trọn bộ 120 câu đã kiểm định từ VACT_QUESTION_BANK_V2.UNITS.
   * Sau này có thể nạp thêm UNITS cho Đề 02, Đề 03 theo đúng chuẩn SLOT_BLUEPRINT.
   */
  const FIXED_EXAMS = [
    {
      id: "vact-2027-de-01",
      code: "ĐỀ SỐ 01",
      title: "Đề Minh Họa Chuẩn Cấu Trúc V-ACT 2027",
      description:
        "Trọn bộ 120 câu đã kiểm định bám sát ma trận ĐHQG-HCM: 60 câu Ngôn ngữ (Việt - Anh), 30 câu Toán học và 30 câu Tư duy khoa học.",
      officialQuestions: 120,
      officialMinutes: 150,
      durationSeconds: 150 * 60,
      difficulty: "Tiêu chuẩn",
      badge: "Đủ 120 câu chuẩn",
      useV2Full: true,
      questionIds: null
    },
    {
      id: "vact-2027-de-02",
      code: "ĐỀ SỐ 02",
      title: "Đề Luyện Phản Xạ Tốc Độ Cao — Đợt 1",
      description:
        "Tăng cường các dạng câu đọc hiểu nhanh, xác suất tổ hợp và bẫy phân tích bảng biểu nhiều cột.",
      officialQuestions: 120,
      officialMinutes: 150,
      durationSeconds: 150 * 60,
      difficulty: "Khá - Giỏi",
      badge: "Tối ưu tốc độ",
      questionIds: [
        "LANG-002", "LANG-005", "LANG-001", "LANG-006", "LANG-003", "LANG-007",
        "MATH-003", "MATH-001", "MATH-004",
        "SCI-003", "SCI-001", "SCI-004"
      ]
    },
    {
      id: "vact-2027-de-03",
      code: "ĐỀ SỐ 03",
      title: "Đề Thực Chiến Chống Bẫy Phòng Thi V-ACT",
      description:
        "Tổng hợp các câu hỏi phân loại cao ở đảo ngữ Tiếng Anh, lỗi diễn đạt Tiếng Việt và suy luận logic.",
      officialQuestions: 120,
      officialMinutes: 150,
      durationSeconds: 150 * 60,
      difficulty: "Vận dụng cao",
      badge: "Sát đề thật",
      questionIds: [
        "LANG-003", "LANG-004", "LANG-006", "LANG-007", "LANG-005", "LANG-001",
        "MATH-002", "MATH-004", "MATH-003",
        "SCI-002", "SCI-004", "SCI-001"
      ]
    }
  ];

  /** Xáo trộn mảng theo thuật toán Fisher-Yates (không làm thay đổi mảng gốc) */
  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  /** Lấy danh sách câu hỏi cho một Đề mẫu cố định */
  function getFixedExamQuestions(examId) {
    const exam = FIXED_EXAMS.find((e) => e.id === examId);
    if (!exam) return [];

    // Đề chuẩn V2 (trọn bộ 120 câu từ VACT_QUESTION_BANK_V2.UNITS)
    const v2 = getV2Bank();
    if (exam.useV2Full && v2 && typeof v2.flattenExamUnits === "function") {
      return v2.flattenExamUnits(v2.UNITS).map((q, idx) => normalizeV2Question(q, idx));
    }

    if (Array.isArray(exam.questionIds) && exam.questionIds.length > 0) {
      const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
      return exam.questionIds
        .map((id) => byId.get(id))
        .filter(Boolean)
        .map((q, idx) => ({ ...q, number: idx + 1 }));
    }

    // Fallback: sắp xếp đúng thứ tự 3 phần từ kho mẫu
    const ordered = [
      ...QUESTIONS.filter((q) => q.section === "language"),
      ...QUESTIONS.filter((q) => q.section === "math"),
      ...QUESTIONS.filter((q) => q.section === "science")
    ];
    return ordered.map((q, idx) => ({ ...q, number: idx + 1 }));
  }

  /**
   * Tự động bốc đề ngẫu nhiên từ Kho đề theo chuẩn từng khe kiến thức (SLOT_BLUEPRINT)
   * bằng VACT_QUESTION_BANK_V2.buildBalancedExam() — giữ nguyên ngữ liệu câu chùm.
   */
  function generateRandomExam(targetCount = 120) {
    const v2 = getV2Bank();
    if (v2 && typeof v2.buildBalancedExam === "function") {
      const built = v2.buildBalancedExam();
      const list = Array.isArray(built) ? built : (built && built.questions) || [];
      return list.map((q, idx) => normalizeV2Question(q, idx));
    }

    // Fallback nếu không nạp tệp V2
    const langPool = shuffleArray(QUESTIONS.filter((q) => q.section === "language"));
    const mathPool = shuffleArray(QUESTIONS.filter((q) => q.section === "math"));
    const sciPool = shuffleArray(QUESTIONS.filter((q) => q.section === "science"));

    const totalAvailable = langPool.length + mathPool.length + sciPool.length;
    const effectiveTotal = Math.min(targetCount, totalAvailable);

    let wantLang = Math.min(langPool.length, Math.round(effectiveTotal * SECTIONS.language.ratio));
    let wantMath = Math.min(mathPool.length, Math.round(effectiveTotal * SECTIONS.math.ratio));
    let wantSci = Math.min(sciPool.length, Math.max(0, effectiveTotal - wantLang - wantMath));

    let pickedLang = langPool.slice(0, wantLang);
    let pickedMath = mathPool.slice(0, wantMath);
    let pickedSci = sciPool.slice(0, wantSci);

    let deficit = effectiveTotal - (pickedLang.length + pickedMath.length + pickedSci.length);
    const extras = [
      { pool: langPool, picked: pickedLang },
      { pool: mathPool, picked: pickedMath },
      { pool: sciPool, picked: pickedSci }
    ];
    for (const group of extras) {
      if (deficit <= 0) break;
      const remaining = group.pool.slice(group.picked.length);
      const take = remaining.slice(0, deficit);
      group.picked.push(...take);
      deficit -= take.length;
    }

    const combined = [...pickedLang, ...pickedMath, ...pickedSci];
    return combined.map((q, idx) => ({ ...q, number: idx + 1 }));
  }

  /** Thống kê nhanh số lượng câu hỏi hiện có trong kho theo từng phần */
  function getBankStats() {
    const v2 = getV2Bank();
    if (v2 && typeof v2.flattenExamUnits === "function") {
      const flat = v2.flattenExamUnits(v2.UNITS);
      return {
        total: flat.length,
        language: flat.filter((q) => q.section === "language").length,
        math: flat.filter((q) => q.section === "math").length,
        science: flat.filter((q) => q.section === "science").length,
        units: Array.isArray(v2.UNITS) ? v2.UNITS.length : 0,
        slots: Array.isArray(v2.SLOT_BLUEPRINT) ? v2.SLOT_BLUEPRINT.length : 0
      };
    }

    const language = QUESTIONS.filter((q) => q.section === "language").length;
    const math = QUESTIONS.filter((q) => q.section === "math").length;
    const science = QUESTIONS.filter((q) => q.section === "science").length;
    return {
      total: QUESTIONS.length,
      language,
      math,
      science,
      units: 0,
      slots: 0
    };
  }

  global.VACT_BANK = {
    SECTIONS,
    QUESTIONS,
    FIXED_EXAMS,
    getFixedExamQuestions,
    generateRandomExam,
    getBankStats,
    get UNITS() {
      const v2 = getV2Bank();
      return v2 ? v2.UNITS : [];
    },
    get SLOT_BLUEPRINT() {
      const v2 = getV2Bank();
      return v2 ? v2.SLOT_BLUEPRINT : [];
    },
    buildBalancedExam() {
      return generateRandomExam(120);
    }
  };
})(window);
