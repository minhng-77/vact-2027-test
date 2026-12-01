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

  /** Chuẩn hóa câu hỏi từ kho V2 / Multi-Pack (hỗ trợ passage & HTML trong prompt/options/explanation) */
  function normalizeV2Question(q, idx) {
    return {
      id: q.id,
      number: idx + 1,
      unitId: q.unitId || null,
      slot: q.slot || null,
      section: q.section,
      subsection: q.subsection || null,
      subSection: SUBSECTION_LABELS[q.subsection] || q.subSection || "",
      topic: q.topic || "",
      difficulty: q.difficulty || 1,
      passage: q.passage || null,
      text: q.prompt,
      prompt: q.prompt,
      options: Array.isArray(q.options) ? q.options.slice() : [],
      correct: q.answer,
      answer: q.answer,
      explanation: q.explanation,
      isHtml: true
    };
  }

  function getV2Bank() {
    return global.VACT_QUESTION_BANK_V2 || null;
  }

  /** Làm phẳng danh sách units thành mảng câu hỏi kèm passage (không phụ thuộc ngoài) */
  function flattenUnitsSafe(units) {
    const v2 = getV2Bank();
    if (v2 && typeof v2.flattenExamUnits === "function") {
      return v2.flattenExamUnits(units);
    }
    const result = [];
    let runningIndex = 1;
    for (const unit of units) {
      if (!unit || !Array.isArray(unit.questions)) continue;
      for (const q of unit.questions) {
        result.push({
          id: q.id,
          number: runningIndex++,
          unitId: unit.unitId,
          slot: unit.slot,
          section: unit.section,
          subsection: unit.subsection,
          topic: unit.topic,
          difficulty: q.difficulty,
          passage: unit.passage || null,
          prompt: q.prompt,
          options: Array.isArray(q.options) ? q.options.slice() : [],
          answer: q.answer,
          explanation: q.explanation
        });
      }
    }
    return result;
  }

  /**
   * Tính đánh giá độ khó khách quan có trọng số (thang 1.0★ – 5.0★, bước 0.5★)
   * dựa trên phân bố 4 mức Nhận biết (1), Thông hiểu (2), Vận dụng (3), Vận dụng cao (4).
   */
  function computeVactDifficultyStats(questions, overrideStars) {
    const list = Array.isArray(questions) ? questions : [];
    let l1 = 0;
    let l2 = 0;
    let l3 = 0;
    let l4 = 0;

    for (const q of list) {
      const d = Number(q && q.difficulty);
      if (Number.isFinite(d) && d > 0) {
        if (d <= 1) l1 += 1;
        else if (d === 2) l2 += 1;
        else if (d === 3) l3 += 1;
        else l4 += 1;
      } else {
        l2 += 1;
      }
    }

    const total = l1 + l2 + l3 + l4;
    const weightedAvg =
      total > 0 ? (l1 * 1.0 + l2 * 2.0 + l3 * 3.5 + l4 * 5.0) / total : 2.0;

    let rawStars;
    if (
      overrideStars !== null &&
      overrideStars !== undefined &&
      Number.isFinite(Number(overrideStars)) &&
      Number(overrideStars) > 0
    ) {
      rawStars = Number(overrideStars);
    } else {
      rawStars = 2.0 + ((weightedAvg - 1.75) / (2.55 - 1.75)) * (5.0 - 2.0);
    }

    const clamped = Math.max(1.0, Math.min(5.0, rawStars));
    const stars = Math.round(clamped * 2) / 2;

    let label = "Chuẩn đề thật";
    let tier = "standard";
    if (stars <= 2.5) {
      label = "Nền tảng";
      tier = "foundation";
    } else if (stars <= 3.5) {
      label = "Chuẩn đề thật";
      tier = "standard";
    } else if (stars === 4.0) {
      label = "Phân hóa khá";
      tier = "differentiated";
    } else {
      label = "Thử thách 950+";
      tier = "challenge";
    }

    return {
      l1,
      l2,
      l3,
      l4,
      total,
      weightedAvg: Number(weightedAvg.toFixed(3)),
      stars,
      label,
      tier
    };
  }

  /**
   * Tự động gom toàn bộ các gói đề (Multi-Pack Registry):
   * - Pack 01: từ window.VACT_QUESTION_BANK_V2.UNITS
   * - Pack 02, 03, ...: từ window.VACT_QUESTION_PACKS (chỉ cần nhúng thêm <script> là tự nhận)
   */
  function collectPacks() {
    const packs = [];
    const seenIds = new Set();

    const extractPackOrder = (packId, meta, fallback) => {
      if (meta && Number.isFinite(Number(meta.packOrder)) && Number(meta.packOrder) > 0) {
        return Math.round(Number(meta.packOrder));
      }
      const m = String(packId || "").match(/(\d+)/);
      if (m) {
        const n = parseInt(m[1], 10);
        if (Number.isFinite(n) && n > 0) return n;
      }
      return fallback;
    };

    const v2 = getV2Bank();
    if (v2 && Array.isArray(v2.UNITS) && v2.UNITS.length > 0) {
      const pack1Id = (v2.meta && v2.meta.packId) || "pack-01";
      const meta1 = v2.meta || { name: "V-ACT 2027 — Bộ gốc 01" };
      seenIds.add(pack1Id);
      packs.push({
        packId: pack1Id,
        packIndex: 0,
        packOrder: extractPackOrder(pack1Id, meta1, 1),
        meta: meta1,
        units: v2.UNITS
      });
    }

    const extraPacks = Array.isArray(global.VACT_QUESTION_PACKS) ? global.VACT_QUESTION_PACKS : [];
    for (const pack of extraPacks) {
      if (!pack || !Array.isArray(pack.UNITS) || pack.UNITS.length === 0) continue;
      const pid = pack.packId || `pack-${String(packs.length + 1).padStart(2, "0")}`;
      if (seenIds.has(pid)) continue;
      seenIds.add(pid);
      const pMeta = pack.meta || { name: `V-ACT 2027 — ${pid}` };
      packs.push({
        packId: pid,
        packIndex: packs.length,
        packOrder: extractPackOrder(pid, pMeta, packs.length + 1),
        meta: pMeta,
        units: pack.UNITS
      });
    }

    packs.sort((a, b) => a.packOrder - b.packOrder);
    packs.forEach((p, idx) => {
      p.packIndex = idx;
    });

    return packs;
  }

  /** Xây dựng bản đồ khe kiến thức (68 khe chuẩn theo SLOT_BLUEPRINT) từ toàn bộ gói đề */
  function buildMultiPackRegistry() {
    const v2 = getV2Bank();
    const packs = collectPacks();
    const blueprint =
      v2 && Array.isArray(v2.SLOT_BLUEPRINT) && v2.SLOT_BLUEPRINT.length > 0
        ? v2.SLOT_BLUEPRINT
        : [];

    const allUnits = [];
    const unitsBySlot = new Map();

    for (const pack of packs) {
      for (const unit of pack.units) {
        allUnits.push(unit);
        if (!unitsBySlot.has(unit.slot)) {
          unitsBySlot.set(unit.slot, []);
        }
        unitsBySlot.get(unit.slot).push(unit);
      }
    }

    return {
      packs,
      blueprint,
      allUnits,
      unitsBySlot
    };
  }

  /**
   * Hàm băm xác định 32-bit (Murmur3-style avalanche) theo (examIndex, slotIndex)
   * Đảm bảo F5 không đổi đề, phân bổ đều các gói và tối thiểu hóa trùng lặp giữa các đề liên tiếp.
   */
  function deterministicHash(examIndex, slotIndex) {
    let h = Math.imul(examIndex + 1, 0x9e3779b1) ^ Math.imul(slotIndex + 1, 0x85ebca6b);
    h ^= h >>> 16;
    h = Math.imul(h, 0x27d4eb2d);
    h ^= h >>> 15;
    h = Math.imul(h, 0x165667b1);
    h ^= h >>> 16;
    return h >>> 0;
  }

  /**
   * Tạo tự động danh sách Đề mẫu cố định (mặc định 10 đề: Đề chuẩn 01 → Đề chuẩn 10):
   * - Đề 1..N (N = số gói gốc): lấy trọn bộ 120 câu nguyên bản của gói tương ứng (0% trùng lặp nhau).
   * - Đề N+1..10: ghép xác định theo 68 khe từ kho tổng hợp, cân bằng giữa các gói và giảm trùng lặp liên tiếp.
   */
  function buildFixedExams(totalExams = 10) {
    const registry = buildMultiPackRegistry();
    const { packs, blueprint, unitsBySlot } = registry;
    const packCount = packs.length;

    // Fallback nếu chưa nạp gói V2 nào
    if (packCount === 0 || blueprint.length === 0) {
      return [
        {
          id: "vact-2027-de-01",
          code: "ĐỀ SỐ 01",
          title: "Đề chuẩn V-ACT 2027 — Đề số 01",
          description: "Đề mẫu dự phòng khi chưa nạp kho câu hỏi chuẩn hóa.",
          officialQuestions: 120,
          officialMinutes: 150,
          durationSeconds: 150 * 60,
          isOriginalPack: false,
          badge: "Kho mẫu",
          badgeType: "composite",
          units: null,
          questionIds: QUESTIONS.map((q) => q.id)
        }
      ];
    }

    const exams = [];
    let prevSlotChoices = null;

    for (let examIndex = 0; examIndex < totalExams; examIndex += 1) {
      const sourcePack = examIndex < packCount ? packs[examIndex] : null;
      const examNum =
        sourcePack && Number.isFinite(sourcePack.packOrder) && sourcePack.packOrder > 0
          ? sourcePack.packOrder
          : examIndex + 1;
      const padded = String(examNum).padStart(2, "0");
      const id = `vact-2027-de-${padded}`;
      const code = `ĐỀ SỐ ${padded}`;
      const title = `Đề chuẩn V-ACT 2027 — Đề số ${padded}`;

      const pickedUnits = [];
      const currentSlotChoices = [];

      if (sourcePack) {
        // Đề độc lập: lấy trọn bộ 120 câu nguyên bản của gói gốc tương ứng theo đúng thứ tự 68 khe
        const packSlotMap = new Map();
        for (const u of sourcePack.units) {
          if (!packSlotMap.has(u.slot)) packSlotMap.set(u.slot, u);
        }

        for (let slotIndex = 0; slotIndex < blueprint.length; slotIndex += 1) {
          const bp = blueprint[slotIndex];
          const unit = packSlotMap.get(bp.slot) || (unitsBySlot.get(bp.slot) || [])[0];
          if (unit) {
            pickedUnits.push(unit);
            currentSlotChoices.push(examIndex);
          }
        }

        const flatExamQs = flattenUnitsSafe(pickedUnits);
        const overrideStars =
          sourcePack && sourcePack.meta && sourcePack.meta.difficultyStars !== undefined
            ? sourcePack.meta.difficultyStars
            : null;
        const difficultyStats = computeVactDifficultyStats(flatExamQs, overrideStars);

        exams.push({
          id,
          code,
          title,
          packOrder: examNum,
          description: `Trọn bộ 120 câu nguyên bản từ Bộ gốc ${padded} đã kiểm định chuẩn ĐHQG-HCM: 60 Ngôn ngữ, 30 Toán học, 30 Tư duy khoa học.`,
          officialQuestions: 120,
          officialMinutes: 150,
          durationSeconds: 150 * 60,
          isOriginalPack: true,
          sourcePackId: sourcePack.packId,
          badge: "Bộ gốc chuẩn",
          badgeType: "original",
          difficultyStats,
          units: pickedUnits
        });
      } else {
        // Đề tổ hợp xác định theo ma trận 68 khe, cân bằng gói và tối thiểu hóa trùng lặp với đề liền trước
        const compositeRank = examIndex - packCount;
        for (let slotIndex = 0; slotIndex < blueprint.length; slotIndex += 1) {
          const bp = blueprint[slotIndex];
          const candidates = unitsBySlot.get(bp.slot) || [];
          if (candidates.length === 0) continue;

          let choiceIdx = 0;
          if (candidates.length > 1) {
            const hashVal = deterministicHash(examIndex, slotIndex);
            choiceIdx = hashVal % candidates.length;

            // Khi có >= 3 gói gốc, nếu trùng đúng gói của đề liền trước ở khe này thì dịch vòng xác định sang gói khác
            if (
              candidates.length >= 3 &&
              prevSlotChoices &&
              prevSlotChoices[slotIndex] === choiceIdx
            ) {
              choiceIdx = (choiceIdx + 1 + (compositeRank % (candidates.length - 1))) % candidates.length;
            }
          }

          pickedUnits.push(candidates[choiceIdx]);
          currentSlotChoices.push(choiceIdx);
        }

        const difficultyStats = computeVactDifficultyStats(flattenUnitsSafe(pickedUnits));

        exams.push({
          id,
          code,
          title,
          description: `Đề tổ hợp chuẩn ma trận 68 khe (120 câu) chọn lọc cân bằng từ ${packCount} bộ gốc, giữ nguyên ngữ liệu câu chùm và bảng số liệu.`,
          officialQuestions: 120,
          officialMinutes: 150,
          durationSeconds: 150 * 60,
          isOriginalPack: false,
          sourcePackId: null,
          badge: "Đề tổ hợp chuẩn ma trận",
          badgeType: "composite",
          difficultyStats,
          units: pickedUnits
        });
      }

      prevSlotChoices = currentSlotChoices;
    }

    return exams;
  }

  // Khởi tạo tự động danh sách Đề chuẩn cố định đúng bằng số bộ gốc đang nạp (tự mở rộng 10, 11, 12... khi thêm gói mới)
  const FIXED_EXAMS = buildFixedExams(Math.max(1, collectPacks().length));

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

    if (Array.isArray(exam.units) && exam.units.length > 0) {
      return flattenUnitsSafe(exam.units).map((q, idx) => normalizeV2Question(q, idx));
    }

    if (Array.isArray(exam.questionIds) && exam.questionIds.length > 0) {
      const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
      return exam.questionIds
        .map((id) => byId.get(id))
        .filter(Boolean)
        .map((q, idx) => ({ ...q, number: idx + 1 }));
    }

    const ordered = [
      ...QUESTIONS.filter((q) => q.section === "language"),
      ...QUESTIONS.filter((q) => q.section === "math"),
      ...QUESTIONS.filter((q) => q.section === "science")
    ];
    return ordered.map((q, idx) => ({ ...q, number: idx + 1 }));
  }

  /**
   * Tự động bốc đề ngẫu nhiên từ toàn bộ bể Multi-Pack theo chuẩn 68 khe kiến thức (SLOT_BLUEPRINT).
   * Mỗi khe bốc ngẫu nhiên đúng 1 unit từ tất cả các gói hiện có (giữ nguyên ngữ liệu câu chùm).
   */
  function generateRandomExam(targetCount = 120) {
    const registry = buildMultiPackRegistry();
    if (registry.blueprint.length > 0 && registry.allUnits.length > 0) {
      const pickedUnits = [];
      for (const bp of registry.blueprint) {
        const candidates = registry.unitsBySlot.get(bp.slot) || [];
        if (candidates.length === 0) continue;
        const chosen = candidates[Math.floor(Math.random() * candidates.length)];
        pickedUnits.push(chosen);
      }
      return flattenUnitsSafe(pickedUnits).map((q, idx) => normalizeV2Question(q, idx));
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

  /** Thống kê tổng hợp số lượng câu hỏi, số bộ gốc, số units và số khe trong toàn bộ kho Multi-Pack */
  function getBankStats() {
    const registry = buildMultiPackRegistry();
    if (registry.allUnits.length > 0) {
      const flat = flattenUnitsSafe(registry.allUnits);
      return {
        total: flat.length,
        language: flat.filter((q) => q.section === "language").length,
        math: flat.filter((q) => q.section === "math").length,
        science: flat.filter((q) => q.section === "science").length,
        units: registry.allUnits.length,
        slots: registry.blueprint.length,
        packs: registry.packs.length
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
      slots: 0,
      packs: 0
    };
  }

  // Cấu hình 4 môn Luyện Từng Phần (30 câu) trích tự động từ kho Multi-Pack
  const SECTION_CONFIGS = {
    vietnamese: {
      key: "vietnamese",
      label: "Tiếng Việt",
      count: 30,
      minutes: 35,
      durationSeconds: 35 * 60,
      rangeStart: 0,
      rangeEnd: 30,
      matchBlueprint: (bp) => bp.subsection === "vietnamese"
    },
    english: {
      key: "english",
      label: "Tiếng Anh",
      count: 30,
      minutes: 35,
      durationSeconds: 35 * 60,
      rangeStart: 30,
      rangeEnd: 60,
      matchBlueprint: (bp) => bp.subsection === "english"
    },
    math: {
      key: "math",
      label: "Toán học",
      count: 30,
      minutes: 40,
      durationSeconds: 40 * 60,
      rangeStart: 60,
      rangeEnd: 90,
      matchBlueprint: (bp) => bp.section === "math"
    },
    science: {
      key: "science",
      label: "Tư duy khoa học",
      count: 30,
      minutes: 40,
      durationSeconds: 40 * 60,
      rangeStart: 90,
      rangeEnd: 120,
      matchBlueprint: (bp) => bp.section === "science"
    }
  };

  /**
   * Trích tự động 10 Đề Từng Phần (30 câu/đề) từ FIXED_EXAMS (Đề 01 → Đề 10) mà không nhân bản dữ liệu.
   * Giữ nguyên passage, bảng HTML và đánh số lại từ Câu 1 → 30.
   */
  function buildSectionExams(sectionKey) {
    const cfg = SECTION_CONFIGS[sectionKey];
    if (!cfg) return [];

    return FIXED_EXAMS.map((exam, examIndex) => {
      const fullQuestions = getFixedExamQuestions(exam.id);
      const sliced = fullQuestions
        .slice(cfg.rangeStart, cfg.rangeEnd)
        .map((q, idx) => ({ ...q, number: idx + 1 }));
      const examOrder = Number.isFinite(exam.packOrder) && exam.packOrder > 0 ? exam.packOrder : examIndex + 1;
      const padded = String(examOrder).padStart(2, "0");

      const difficultyStats = computeVactDifficultyStats(sliced);

      return {
        id: `${exam.id}-${cfg.key}`,
        parentExamId: exam.id,
        examIndex,
        sectionKey: cfg.key,
        sectionLabel: cfg.label,
        code: exam.code,
        title: `${cfg.label} — Đề số ${padded}`,
        description: exam.isOriginalPack
          ? `Trọn bộ 30 câu phần ${cfg.label} từ Bộ gốc ${padded}, giữ nguyên ngữ liệu đọc hiểu & bảng số liệu.`
          : `Bộ 30 câu phần ${cfg.label} trích từ Đề tổ hợp ${padded} chuẩn ma trận ĐHQG-HCM.`,
        officialQuestions: cfg.count,
        officialMinutes: cfg.minutes,
        durationSeconds: cfg.durationSeconds,
        isOriginalPack: Boolean(exam.isOriginalPack),
        isFree: examIndex === 0,
        difficultyStats,
        questions: sliced
      };
    });
  }

  /**
   * Tạo đề ngẫu nhiên 30 câu chuẩn khe ma trận của môn sectionKey từ toàn bộ kho Multi-Pack.
   */
  function buildRandomSectionExam(sectionKey) {
    const cfg = SECTION_CONFIGS[sectionKey];
    if (!cfg) return [];

    const registry = buildMultiPackRegistry();
    if (registry.blueprint.length > 0 && registry.allUnits.length > 0) {
      const sectionSlots = registry.blueprint.filter(cfg.matchBlueprint);
      const pickedUnits = [];
      for (const bp of sectionSlots) {
        const candidates = registry.unitsBySlot.get(bp.slot) || [];
        if (candidates.length === 0) continue;
        const chosen = candidates[Math.floor(Math.random() * candidates.length)];
        pickedUnits.push(chosen);
      }
      return flattenUnitsSafe(pickedUnits).map((q, idx) => normalizeV2Question(q, idx));
    }

    const fallbackFull = generateRandomExam(120);
    return fallbackFull
      .slice(cfg.rangeStart, cfg.rangeEnd)
      .map((q, idx) => ({ ...q, number: idx + 1 }));
  }

  /**
   * Tạo đề Test nhanh ngẫu nhiên 20 câu • 25 phút dành cho PRO từ toàn bộ kho VACT_QUESTION_PACKS:
   * - 5 câu Tiếng Việt đơn (TV-VH*, TV-TH*)
   * - 5 câu Tiếng Anh đơn (EN-MC*, EN-ER*, EN-RW*)
   * - 4 câu Toán học đơn (M01–M12)
   * - 1 chùm Logic (LG*, 3 câu nguyên chùm) + 1 chùm Phân tích số liệu (DA*, 3 câu nguyên chùm)
   * Tuyệt đối không tách lẻ câu trong chùm; giữ nguyên trọn vẹn passage, bảng HTML và đánh số lại 1 → 20.
   */
  function buildRandomQuickTest() {
    const registry = buildMultiPackRegistry();
    if (!registry || !Array.isArray(registry.allUnits) || registry.allUnits.length === 0) {
      return [];
    }

    const pickDistinctUnits = (pool, count) => {
      const shuffled = shuffleArray(pool);
      const picked = [];
      const usedSlots = new Set();
      const usedQIds = new Set();

      // Ưu tiên chọn các khe (slot) khác nhau để đa dạng dạng bài
      for (const u of shuffled) {
        if (picked.length >= count) break;
        const firstId = u.questions && u.questions[0] ? u.questions[0].id : u.unitId;
        if (usedSlots.has(u.slot) || usedQIds.has(firstId)) continue;
        picked.push(u);
        usedSlots.add(u.slot);
        usedQIds.add(firstId);
      }

      // Fallback nếu số khe ít hơn count
      if (picked.length < count) {
        for (const u of shuffled) {
          if (picked.length >= count) break;
          const firstId = u.questions && u.questions[0] ? u.questions[0].id : u.unitId;
          if (usedQIds.has(firstId)) continue;
          picked.push(u);
          usedQIds.add(firstId);
        }
      }
      return picked;
    };

    const vietnameseSinglePool = registry.allUnits.filter(
      (u) => /^TV-(VH|TH)\d+$/.test(u.slot) && Array.isArray(u.questions) && u.questions.length === 1
    );
    const englishSinglePool = registry.allUnits.filter(
      (u) => /^EN-(MC|ER|RW)\d+$/.test(u.slot) && Array.isArray(u.questions) && u.questions.length === 1
    );
    const mathSinglePool = registry.allUnits.filter(
      (u) => /^M\d{2}$/.test(u.slot) && Array.isArray(u.questions) && u.questions.length === 1
    );
    const logicClusterPool = registry.allUnits.filter(
      (u) => /^LG\d+$/.test(u.slot) && Array.isArray(u.questions) && u.questions.length === 3
    );
    const dataClusterPool = registry.allUnits.filter(
      (u) => /^DA\d+$/.test(u.slot) && Array.isArray(u.questions) && u.questions.length === 3
    );

    const pickedVietnamese = pickDistinctUnits(vietnameseSinglePool, 5);
    const pickedEnglish = pickDistinctUnits(englishSinglePool, 5);
    const pickedMath = pickDistinctUnits(mathSinglePool, 4);
    const pickedLogic = pickDistinctUnits(logicClusterPool, 1);
    const pickedData = pickDistinctUnits(dataClusterPool, 1);

    const pickedUnits = [
      ...pickedVietnamese,
      ...pickedEnglish,
      ...pickedMath,
      ...pickedLogic,
      ...pickedData
    ];
    const flat = flattenUnitsSafe(pickedUnits).map((q, idx) => normalizeV2Question(q, idx));

    return flat.map((q, idx) => {
      const slot = String(q.slot || "");
      let quickSection = "vietnamese";
      let quickSub = q.subSection || "";
      if (/^TV-/.test(slot)) {
        quickSection = "vietnamese";
        quickSub = quickSub || "Tiếng Việt";
      } else if (/^EN-/.test(slot)) {
        quickSection = "english";
        quickSub = quickSub || "Tiếng Anh";
      } else if (/^M\d{2}$/.test(slot)) {
        quickSection = "math";
        quickSub = quickSub || "Toán học";
      } else if (/^LG\d+$/.test(slot)) {
        quickSection = "logic";
        quickSub = "Logic";
      } else if (/^DA\d+$/.test(slot)) {
        quickSection = "logic";
        quickSub = "Phân tích số liệu";
      }
      return {
        ...q,
        number: idx + 1,
        originalSection: q.section,
        section: quickSection,
        subSection: quickSub,
        topic: q.topic || quickSub
      };
    });
  }

  // ===========================================================================
  // SỔ LỖI (MISTAKE LOG): TRA CỨU NHANH, THỐNG KÊ ĐIỂM YẾU & TẠO ĐỀ ÔN LỖI
  // ===========================================================================
  const MISTAKE_GROUP_META = {
    vietnamese: {
      key: "vietnamese",
      label: "Tiếng Việt",
      shortName: "Tiếng Việt",
      badgeClass: "bg-sky-50 text-sky-800 border border-sky-200",
      barColor: "bg-sky-600"
    },
    english: {
      key: "english",
      label: "Tiếng Anh",
      shortName: "Tiếng Anh",
      badgeClass: "bg-emerald-50 text-emerald-800 border border-emerald-200",
      barColor: "bg-emerald-600"
    },
    math: {
      key: "math",
      label: "Toán học",
      shortName: "Toán học",
      badgeClass: "bg-brand-50 text-brand-900 border border-brand-200",
      barColor: "bg-brand-700"
    },
    science: {
      key: "science",
      label: "Tư duy khoa học",
      shortName: "Tư duy KH",
      badgeClass: "bg-amber-50 text-amber-800 border border-amber-200",
      barColor: "bg-amber-600"
    }
  };

  let _cachedLookupUnitCount = -1;
  let _cachedLookupQuickCount = -1;
  let _cachedQuestionLookupMap = null;

  /**
   * Tạo bản đồ tra cứu nhanh toàn bộ câu hỏi theo question.id từ tất cả các gói đang nạp trong VACT_QUESTION_PACKS
   * cùng bộ câu hỏi Test nhanh cố định (VACT_QUICK_FIXED_QUESTIONS).
   * Giữ nguyên trọn vẹn passage (đọc hiểu, bảng HTML, biểu đồ SVG), unitId, slot, topic, options, correct, explanation.
   */
  function getQuestionLookupMap() {
    const registry = buildMultiPackRegistry();
    const unitCount = registry && Array.isArray(registry.allUnits) ? registry.allUnits.length : 0;
    const quickFixed = Array.isArray(global.VACT_QUICK_FIXED_QUESTIONS) ? global.VACT_QUICK_FIXED_QUESTIONS : [];
    const quickCount = quickFixed.length;

    if (
      _cachedQuestionLookupMap &&
      _cachedLookupUnitCount === unitCount &&
      _cachedLookupQuickCount === quickCount
    ) {
      return _cachedQuestionLookupMap;
    }

    const map = new Map();
    if (unitCount > 0) {
      const flat = flattenUnitsSafe(registry.allUnits).map((q, idx) => normalizeV2Question(q, idx));
      for (const q of flat) {
        if (q && q.id) {
          map.set(String(q.id), q);
        }
      }
    }

    // Bổ sung bộ 20 câu Test nhanh cố định (QT27-01 -> QT27-20) để Sổ lỗi lưu & ôn lại như Phòng Đề
    for (const q of quickFixed) {
      if (q && q.id && !map.has(String(q.id))) {
        map.set(String(q.id), q);
      }
    }

    // Bổ sung fallback câu hỏi mẫu nếu chưa tồn tại ID
    for (const q of QUESTIONS) {
      if (q && q.id && !map.has(String(q.id))) {
        map.set(String(q.id), q);
      }
    }

    _cachedLookupUnitCount = unitCount;
    _cachedLookupQuickCount = quickCount;
    _cachedQuestionLookupMap = map;
    return map;
  }

  /** Xác định 1 trong 4 nhóm môn chuẩn: vietnamese | english | math | science */
  function resolveMistakeGroupKey(record, question) {
    const slot = String((question && question.slot) || "").toUpperCase();
    const sub = String((record && record.subsection) || (question && question.subsection) || "").toLowerCase();
    const subLabel = String((question && question.subSection) || "").toLowerCase();
    const sec = String((record && record.section) || (question && question.section) || "").toLowerCase();

    if (sub === "vietnamese" || /^TV-/.test(slot) || subLabel.includes("tiếng việt")) {
      return "vietnamese";
    }
    if (sub === "english" || /^EN-/.test(slot) || subLabel.includes("tiếng anh")) {
      return "english";
    }
    if (sec === "math" || /^M(\d|C)/.test(slot) || subLabel.includes("toán")) {
      return "math";
    }
    if (
      sec === "science" ||
      sub === "logic_data" ||
      sub === "scientific_reasoning" ||
      /^(LG|DA|SR|SC)/.test(slot) ||
      subLabel.includes("logic") ||
      subLabel.includes("số liệu") ||
      subLabel.includes("khoa học")
    ) {
      return "science";
    }
    return "math";
  }

  /**
   * Thống kê chuyên đề yếu & tổng quan Sổ lỗi từ danh sách bản ghi wrong_questions.
   */
  function getMistakeAnalytics(wrongRecords) {
    const list = Array.isArray(wrongRecords) ? wrongRecords : [];
    const lookup = getQuestionLookupMap();

    const pending = list.filter((r) => r && !r.is_resolved);
    const resolved = list.filter((r) => r && Boolean(r.is_resolved));

    const pendingCount = pending.length;
    const resolvedCount = resolved.length;
    const totalCount = pendingCount + resolvedCount;
    const resolveRate = totalCount > 0 ? Math.round((resolvedCount / totalCount) * 100) : 0;

    const groupCounts = {
      vietnamese: 0,
      english: 0,
      math: 0,
      science: 0
    };

    const topicMap = new Map();

    for (const rec of pending) {
      const q = lookup.get(String(rec.question_id || ""));
      const groupKey = resolveMistakeGroupKey(rec, q);
      groupCounts[groupKey] = (groupCounts[groupKey] || 0) + 1;

      const rawTopic = String((rec.topic || (q && q.topic) || (q && q.subSection) || MISTAKE_GROUP_META[groupKey].label)).trim();
      const topicName = rawTopic || MISTAKE_GROUP_META[groupKey].label;
      const tKey = `${groupKey}::${topicName.toLowerCase()}`;
      const prev = topicMap.get(tKey) || {
        topic: topicName,
        groupKey,
        groupLabel: MISTAKE_GROUP_META[groupKey].label,
        totalWrongCount: 0,
        questionCount: 0
      };
      prev.totalWrongCount += Math.max(1, Number(rec.wrong_count || 1));
      prev.questionCount += 1;
      topicMap.set(tKey, prev);
    }

    const groups = ["vietnamese", "english", "math", "science"].map((key) => {
      const count = groupCounts[key] || 0;
      return {
        ...MISTAKE_GROUP_META[key],
        count,
        pct: pendingCount > 0 ? Math.round((count / pendingCount) * 100) : 0
      };
    });

    let priorityGroup = null;
    for (const g of groups) {
      if (g.count > 0 && (!priorityGroup || g.count > priorityGroup.count)) {
        priorityGroup = g;
      }
    }

    const topTopics = Array.from(topicMap.values())
      .sort((a, b) => b.totalWrongCount - a.totalWrongCount || b.questionCount - a.questionCount)
      .slice(0, 3);

    return {
      pendingCount,
      resolvedCount,
      totalCount,
      resolveRate,
      groups,
      groupCounts,
      priorityGroup,
      topTopics
    };
  }

  /**
   * Tạo đề ôn luyện vá lỗi từ danh sách wrong_questions của người dùng.
   * Giữ nguyên trọn vẹn passage (đọc hiểu, bảng HTML, biểu đồ SVG), unitId, topic, options, correct, explanation.
   */
  function buildMistakeReviewExam(wrongRecords, options = {}) {
    const list = Array.isArray(wrongRecords) ? wrongRecords : [];
    const lookup = getQuestionLookupMap();

    const filterGroup = options.filterGroup || "all";
    const onlyRepeated = Boolean(options.onlyRepeated);
    const limit = Number(options.limit || 999);

    const matched = [];
    for (const rec of list) {
      if (!rec || rec.is_resolved) continue;
      const qId = String(rec.question_id || "");
      const q = lookup.get(qId);
      if (!q) continue;

      const groupKey = resolveMistakeGroupKey(rec, q);
      if (filterGroup !== "all" && groupKey !== filterGroup) continue;

      const wrongCount = Math.max(1, Number(rec.wrong_count || 1));
      if (onlyRepeated && wrongCount < 2) continue;

      matched.push({
        rec,
        q,
        groupKey,
        wrongCount,
        lastWrongTs: rec.last_wrong_at ? new Date(rec.last_wrong_at).getTime() : 0
      });
    }

    matched.sort((a, b) => b.wrongCount - a.wrongCount || b.lastWrongTs - a.lastWrongTs);

    const sliced = matched.slice(0, limit > 0 ? limit : matched.length);
    return sliced.map((entry, idx) => {
      const { q, groupKey, wrongCount, rec } = entry;
      return {
        ...q,
        number: idx + 1,
        originalSection: q.section,
        section: groupKey,
        mistakeGroup: groupKey,
        subSection: q.subSection || MISTAKE_GROUP_META[groupKey].label,
        topic: rec.topic || q.topic || q.subSection || MISTAKE_GROUP_META[groupKey].label,
        wrongCount,
        lastWrongAt: rec.last_wrong_at || null
      };
    });
  }

  // =========================================================================
  // THUẬT TOÁN XOAY TUA 1 ĐỀ FULL MIỄN PHÍ MỖI 10 NGÀY (KHÓA CỨNG TRONG CHU KỲ)
  // =========================================================================
  const ROTATION_EPOCH_MS = Date.parse("2026-12-01T00:00:00+07:00");
  const ROTATION_CYCLE_MS = 10 * 24 * 60 * 60 * 1000; // 10 ngày
  const DEFAULT_PACK_RELEASE_ISO = "2026-12-01T00:00:00+07:00";

  /**
   * Mốc phát hành mặc định cho các gói Đề Full (Đề 02 → Đề 12 hiện có).
   * QUY ƯỚC THÊM ĐỀ MỚI (Đề 13, 14...):
   * Chỉ cần gắn `"releasedAt": "YYYY-MM-DDT00:00:00+07:00"` vào `meta` của tệp đề
   * (hoặc khai báo trong PACK_RELEASE_DATES bên dưới) là đề đang mở miễn phí của
   * chu kỳ 10 ngày hiện tại được bảo toàn 100%, và đề mới sẽ tự động tham gia
   * random kể từ chu kỳ 10 ngày kế tiếp.
   */
  const PACK_RELEASE_DATES = {
    "pack-02": DEFAULT_PACK_RELEASE_ISO,
    "pack-03": DEFAULT_PACK_RELEASE_ISO,
    "pack-04": DEFAULT_PACK_RELEASE_ISO,
    "pack-05": DEFAULT_PACK_RELEASE_ISO,
    "pack-06": DEFAULT_PACK_RELEASE_ISO,
    "pack-07": DEFAULT_PACK_RELEASE_ISO,
    "pack-08": DEFAULT_PACK_RELEASE_ISO,
    "pack-09": DEFAULT_PACK_RELEASE_ISO,
    "pack-10": DEFAULT_PACK_RELEASE_ISO,
    "pack-11": DEFAULT_PACK_RELEASE_ISO,
    "pack-12": DEFAULT_PACK_RELEASE_ISO
  };

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function parsePackOrder(packId, fallbackOrder) {
    const m = String(packId || "").match(/(\d+)/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (Number.isFinite(n) && n > 0) return n;
    }
    return fallbackOrder;
  }

  function getPackReleasedAtMs(pack) {
    const iso =
      (pack && pack.meta && pack.meta.releasedAt) ||
      (pack && pack.packId && PACK_RELEASE_DATES[pack.packId]) ||
      DEFAULT_PACK_RELEASE_ISO;
    const ms = Date.parse(iso);
    return Number.isFinite(ms) ? ms : ROTATION_EPOCH_MS;
  }

  /** Đề số 01 (pack-01) luôn là Đề Full miễn phí cố định */
  function isPermanentFreeFullExam(examOrId) {
    if (!examOrId) return false;
    if (typeof examOrId === "string") {
      return examOrId === "vact-2027-de-01" || examOrId === "pack-01";
    }
    return examOrId.id === "vact-2027-de-01" || examOrId.sourcePackId === "pack-01";
  }

  /**
   * Trả về thông tin Đề Full đang mở miễn phí cho chu kỳ 10 ngày hiện tại (GMT+7).
   * - Chỉ xoay tua các Đề Full từ Đề 02 trở đi (loại trừ Đề 01 miễn phí cố định).
   * - Khóa cứng đề trong suốt 10 ngày của chu kỳ đang diễn ra nhờ lọc theo mốc phát hành
   *   `packReleasedAtMs <= cycleStartMs`.
   * - Mỗi khi thêm Đề 13, 14... chỉ cần gắn `"releasedAt": "YYYY-MM-DDT00:00:00+07:00"`
   *   vào `meta` của tệp đề (hoặc PACK_RELEASE_DATES) để không làm đổi đề giữa chu kỳ.
   */
  function getActiveFreeFullExamInfo(nowMs = Date.now()) {
    const allPacks = collectPacks();
    const allRotating = allPacks
      .map((p, idx) => ({
        packId: p.packId,
        packIndex: typeof p.packIndex === "number" ? p.packIndex : idx,
        packOrder: parsePackOrder(p.packId, idx + 1),
        releasedAtMs: getPackReleasedAtMs(p),
        meta: p.meta || {}
      }))
      .filter((item) => item.packOrder >= 2 && !isPermanentFreeFullExam(item.packId))
      .sort((a, b) => a.packOrder - b.packOrder);

    if (allRotating.length === 0) return null;

    const currentMs = typeof nowMs === "number" && Number.isFinite(nowMs) ? nowMs : Date.now();
    const currentCycle = Math.max(0, Math.floor((currentMs - ROTATION_EPOCH_MS) / ROTATION_CYCLE_MS));

    let prevPackId = null;
    let chosen = allRotating[0];

    for (let c = 0; c <= currentCycle; c += 1) {
      const cycleStartMs = ROTATION_EPOCH_MS + c * ROTATION_CYCLE_MS;
      let eligible = allRotating.filter((item) => item.releasedAtMs <= cycleStartMs);
      if (eligible.length === 0) {
        eligible = allRotating.slice();
      }
      const candidates =
        prevPackId && eligible.length > 1
          ? eligible.filter((item) => item.packId !== prevPackId)
          : eligible;
      const rng = mulberry32((20261201 ^ Math.imul(c + 1, 2654435761)) >>> 0);
      const pickIdx = Math.floor(rng() * candidates.length);
      chosen = candidates[pickIdx] || candidates[0];
      prevPackId = chosen.packId;
    }

    const matchedExam = FIXED_EXAMS.find(
      (ex) => ex && ex.isOriginalPack && ex.sourcePackId === chosen.packId
    );
    const padded = String(chosen.packOrder).padStart(2, "0");
    const examId = matchedExam ? matchedExam.id : `vact-2027-de-${padded}`;
    const examTitle = matchedExam ? matchedExam.title : `Đề chuẩn số ${padded} — V-ACT 2027`;

    const startsAtMs = ROTATION_EPOCH_MS + currentCycle * ROTATION_CYCLE_MS;
    const endsAtMs = ROTATION_EPOCH_MS + (currentCycle + 1) * ROTATION_CYCLE_MS;

    return {
      packId: chosen.packId,
      packIndex: chosen.packIndex,
      examId,
      examTitle,
      cycleIndex: currentCycle,
      startsAtMs,
      endsAtMs,
      remainingMs: Math.max(0, endsAtMs - currentMs)
    };
  }

  const API = {
    SECTIONS,
    SECTION_CONFIGS,
    MISTAKE_GROUP_META,
    QUESTIONS,
    FIXED_EXAMS,
    ROTATION_EPOCH_MS,
    ROTATION_CYCLE_MS,
    PACK_RELEASE_DATES,
    buildFixedExams,
    getFixedExamQuestions,
    buildSectionExams,
    buildRandomSectionExam,
    buildRandomQuickTest,
    getQuestionLookupMap,
    getMistakeAnalytics,
    buildMistakeReviewExam,
    isPermanentFreeFullExam,
    getActiveFreeFullExamInfo,
    computeVactDifficultyStats,
    generateRandomExam,
    getBankStats,
    get PACKS() {
      return buildMultiPackRegistry().packs;
    },
    get UNITS() {
      return buildMultiPackRegistry().allUnits;
    },
    get SLOT_BLUEPRINT() {
      return buildMultiPackRegistry().blueprint;
    },
    buildBalancedExam() {
      return generateRandomExam(120);
    }
  };

  global.VACT_BANK = API;
  global.computeVactDifficultyStats = computeVactDifficultyStats;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = API;
  }
})(typeof window !== "undefined" ? window : globalThis);
