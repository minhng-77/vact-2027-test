/*
 * V-ACT 2027 — Full 120-Question Verified Bank (Unit + Slot Architecture)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027: 60 Ngôn ngữ (30 Việt + 30 Anh), 30 Toán, 30 Tư duy khoa học (12 Logic/Số liệu + 18 Suy luận KH).
 * Toàn bộ 120 câu biên soạn mới hoàn toàn, đã kiểm chứng toán học, logic, số liệu và thẻ HTML.
 * Hướng dẫn tích hợp cho Antigravity: gắn tệp này trước/trong question-bank.js và dùng buildBalancedExam() hoặc flattenExamUnits().
 */
(function (global) {
  "use strict";

  const BANK_DATA = {
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank (Full 120-Question Set 01)",
    "version": "2.0.0",
    "standard": "V-ACT ĐHQG-HCM 2026-2027 (GDPT 2018)",
    "totalQuestions": 120,
    "durationMinutes": 150,
    "structure": {
      "language": {
        "total": 60,
        "vietnamese": 30,
        "english": 30
      },
      "math": {
        "total": 30,
        "single": 12,
        "clusters": 18
      },
      "science": {
        "total": 30,
        "logic_data": 12,
        "scientific_reasoning": 18
      }
    },
    "answerDistribution": {
      "A": 30,
      "B": 30,
      "C": 30,
      "D": 30
    },
    "difficultyDistribution": {
      "level1_nhanBiet": 19,
      "level2_thongHieu": 78,
      "level3_vanDung": 20,
      "level4_vanDungCao": 3
    },
    "qaVerified": true
  },
  "SLOT_BLUEPRINT": [
    {
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Sử thi",
      "questionCount": 1
    },
    {
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Sân khấu chèo cổ",
      "questionCount": 1
    },
    {
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Văn chính luận",
      "questionCount": 1
    },
    {
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Đường luật",
      "questionCount": 1
    },
    {
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Truyện Kiều",
      "questionCount": 1
    },
    {
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Hồ Xuân Hương",
      "questionCount": 1
    },
    {
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn 1930-1945",
      "questionCount": 1
    },
    {
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Phong trào Thơ Mới",
      "questionCount": 1
    },
    {
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Thơ Hồ Chí Minh",
      "questionCount": 1
    },
    {
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Kịch Lưu Quang Vũ",
      "questionCount": 1
    },
    {
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Ký & Tùy bút",
      "questionCount": 1
    },
    {
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Thể loại và tiếp nhận",
      "questionCount": 1
    },
    {
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả",
      "questionCount": 1
    },
    {
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Dùng từ chuẩn xác",
      "questionCount": 1
    },
    {
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ Hán Việt",
      "questionCount": 1
    },
    {
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ trong ngữ cảnh",
      "questionCount": 1
    },
    {
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi ngữ pháp",
      "questionCount": 1
    },
    {
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Sửa lỗi câu sai cấu trúc",
      "questionCount": 1
    },
    {
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phong cách ngôn ngữ",
      "questionCount": 1
    },
    {
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ & Thành phần biệt lập",
      "questionCount": 1
    },
    {
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - văn hóa",
      "questionCount": 5
    },
    {
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản nghị luận",
      "questionCount": 5
    },
    {
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Verb Tenses",
      "questionCount": 1
    },
    {
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Phrasal Verbs",
      "questionCount": 1
    },
    {
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Quantifiers",
      "questionCount": 1
    },
    {
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Comparisons",
      "questionCount": 1
    },
    {
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Word Formation",
      "questionCount": 1
    },
    {
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Subject-Verb Agreement",
      "questionCount": 1
    },
    {
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Relative Clauses",
      "questionCount": 1
    },
    {
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Parallel Structure",
      "questionCount": 1
    },
    {
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Pronouns",
      "questionCount": 1
    },
    {
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Possessive & Nouns",
      "questionCount": 1
    },
    {
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Modals of Possibility",
      "questionCount": 1
    },
    {
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Conditional Sentences",
      "questionCount": 1
    },
    {
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Comparisons",
      "questionCount": 1
    },
    {
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Purpose & Passive",
      "questionCount": 1
    },
    {
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech",
      "questionCount": 1
    },
    {
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Urban Life",
      "questionCount": 7
    },
    {
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Science & Environment",
      "questionCount": 8
    },
    {
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Đại số - Hình phẳng thực tế",
      "questionCount": 1
    },
    {
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình bậc hai chứa tham số",
      "questionCount": 1
    },
    {
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Bài toán lãi kép gửi định kỳ",
      "questionCount": 1
    },
    {
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Lũy thừa - Logarit",
      "questionCount": 1
    },
    {
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Ma trận kề",
      "questionCount": 1
    },
    {
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Cây khung nhỏ nhất",
      "questionCount": 1
    },
    {
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình lượng giác",
      "questionCount": 1
    },
    {
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ thức lượng trong tam giác",
      "questionCount": 1
    },
    {
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Giới hạn và hàm số liên tục",
      "questionCount": 1
    },
    {
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Đạo hàm cấp cao & Hàm số mũ",
      "questionCount": 1
    },
    {
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Tính chất tích phân",
      "questionCount": 1
    },
    {
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Diện tích hình phẳng",
      "questionCount": 1
    },
    {
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ bất phương trình bậc nhất hai ẩn - Quy hoạch tuyến tính",
      "questionCount": 2
    },
    {
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Cấp số cộng & Giới hạn dãy số",
      "questionCount": 2
    },
    {
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ không gian Oxyz",
      "questionCount": 2
    },
    {
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Khảo sát hàm bậc ba",
      "questionCount": 3
    },
    {
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp - Xác suất toàn phần & Công thức Bayes",
      "questionCount": 3
    },
    {
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy",
      "questionCount": 3
    },
    {
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian cổ điển",
      "questionCount": 3
    },
    {
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Sắp xếp thứ tự",
      "questionCount": 3
    },
    {
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Chọn nhóm có điều kiện",
      "questionCount": 3
    },
    {
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Tăng trưởng & Thị phần",
      "questionCount": 3
    },
    {
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Thống kê mẫu ghép nhóm",
      "questionCount": 3
    },
    {
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Tính chất dung dịch)",
      "questionCount": 3
    },
    {
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Phóng xạ hạt nhân)",
      "questionCount": 3
    },
    {
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Thí nghiệm Enzyme)",
      "questionCount": 3
    },
    {
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Kinh tế & Chuyển dịch năng lượng)",
      "questionCount": 3
    },
    {
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Hiệp hội ASEAN)",
      "questionCount": 3
    },
    {
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật",
      "questionCount": 3
    }
  ],
  "UNITS": [
    {
      "unitId": "U-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Sử thi",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-001",
          "number": 1,
          "difficulty": 1,
          "prompt": "Trong đoạn trích <em>Chiến thắng Mtao Mxây</em> (sử thi <em>Đăm Săn</em> của dân tộc Ê-đê), chi tiết Đăm Săn ăn mừng chiến thắng, tôi tớ của Mtao Mxây tự nguyện đi theo chàng thể hiện rõ nhất đặc trưng nào của thể loại sử thi anh hùng?",
          "options": [
            "Khắc họa số phận bi kịch cá nhân trước xung đột gia đình.",
            "Lý giải nguồn gốc các hiện tượng tự nhiên bằng yếu tố hoang đường.",
            "Phê phán thói hư tật xấu trong sinh hoạt thường ngày bằng tiếng cười trào phúng.",
            "Ngợi ca người anh hùng mang vẻ đẹp cộng đồng, gắn liền với sự lớn mạnh của thị tộc."
          ],
          "answer": 3,
          "explanation": "Sử thi anh hùng (như Đăm Săn) có đặc trưng cốt lõi là xây dựng hình tượng người anh hùng đại diện cho sức mạnh, ý chí và danh dự của cả cộng đồng, gắn chiến công cá nhân với sự phồn vinh của buôn làng."
        }
      ]
    },
    {
      "unitId": "U-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Sân khấu chèo cổ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Trong nghệ thuật sân khấu chèo cổ Việt Nam, nhân vật <strong>Thị Màu</strong> (vở chèo <em>Quan Âm Thị Kính</em>) tiêu biểu cho tuyến nhân vật nào?",
          "options": [
            "Đào thương.",
            "Đào chín.",
            "Đào lệch (đào lẳng).",
            "Mụ ác."
          ],
          "answer": 2,
          "explanation": "Trong chèo cổ, Thị Kính là 'đào thương' (hiền lành, chịu nhiều oan khuất), còn Thị Màu táo bạo, phá vỡ lễ giáo phong kiến là hình mẫu kinh điển của tuyến nhân vật 'đào lệch' (đào lẳng)."
        }
      ]
    },
    {
      "unitId": "U-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Văn chính luận",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Đọc đoạn mở đầu <em>Bình Ngô đại cáo</em> của Nguyễn Trãi:<br><em>“Việc nhân nghĩa cốt ở yên dân,<br>Quân điếu phạt trước lo trừ bạo.<br>Như nước Đại Việt ta từ trước,<br>Vốn xưng nền văn hiến đã lâu.<br>Núi sông bờ cõi đã chia,<br>Phong tục Bắc Nam cũng khác.<br>Từ Triệu, Đinh, Lý, Trần bao đời gây nền độc lập,<br>Cùng Hán, Đường, Tống, Nguyên mỗi bên xưng đế một phương.”</em><br>Đoạn trích trên khẳng định chân lý độc lập dân tộc dựa trên những phương diện nền tảng nào?",
          "options": [
            "Nền văn hiến, lãnh thổ, phong tục tập quán và lịch sử các triều đại tự chủ.",
            "Sức mạnh quân sự vượt trội và nền kinh tế thương nghiệp phát triển.",
            "Sự thừa nhận của các triều đại phương Bắc đối với vương triều nhà Lê.",
            "Địa thế hiểm trở của vùng núi phía Bắc và hệ thống thành lũy kiên cố."
          ],
          "answer": 0,
          "explanation": "Nguyễn Trãi khẳng định tư cách độc lập của Đại Việt một cách toàn diện qua các yếu tố: nền văn hiến lâu đời, cương vực lãnh thổ riêng, phong tục tập quán riêng và lịch sử triều đại độc lập ngang hàng phương Bắc."
        }
      ]
    },
    {
      "unitId": "U-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Đường luật",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Đọc hai câu kết bài thơ <em>Câu cá mùa thu</em> (<em>Thu điếu</em>) của Nguyễn Khuyến:<br><em>“Tựa gối ôm cần lâu chẳng được,<br>Cá đâu đớp động dưới chân bèo.”</em><br>Nghệ thuật đặc sắc nhất được sử dụng trong câu thơ cuối là gì?",
          "options": [
            "Ước lệ tượng trưng nhằm tô đậm vẻ đẹp tráng lệ của thiên nhiên.",
            "Phóng đại nhằm tạo nên âm thanh sôi động phá vỡ sự tĩnh mịch.",
            "Nhân hóa sinh động để diễn tả niềm vui hào hứng của người đi câu.",
            "Lấy động tả tĩnh để làm nổi bật không gian yên ắng và tâm trạng trầm tư."
          ],
          "answer": 3,
          "explanation": "Tiếng 'cá đâu đớp động dưới chân bèo' là âm thanh rất nhỏ và mơ hồ, sử dụng thủ pháp cổ điển 'lấy động tả tĩnh' để càng khắc sâu sự vắng lặng của cảnh thu và nỗi u uẩn, suy tư của nhà thơ."
        }
      ]
    },
    {
      "unitId": "U-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Truyện Kiều",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Trong <em>Truyện Kiều</em> của Nguyễn Du có hai câu thơ:<br><em>“Cỏ non xanh tận chân trời,<br>Cành lê trắng điểm một vài bông hoa.”</em><br>Việc đảo từ <strong>“trắng”</strong> lên trước động từ <strong>“điểm”</strong> tạo ra hiệu quả nghệ thuật nổi bật nào?",
          "options": [
            "Nhấn mạnh sắc trắng tinh khôi, làm bức tranh mùa xuân thêm sinh động và có hồn.",
            "Thể hiện sự tàn phai, lạnh lẽo của cảnh vật vào cuối mùa xuân.",
            "Gợi cảm giác dày đặc, rực rỡ của hoa lê nở kín cả khu vườn.",
            "Tạo nhịp điệu dồn dập, gấp gáp như bước chân người đi trẩy hội."
          ],
          "answer": 0,
          "explanation": "Thủ pháp đảo ngữ ('trắng điểm' thay vì 'điểm trắng') nhấn mạnh độ tinh khiết của sắc trắng hoa lê nổi bật trên nền cỏ non xanh mướt, đồng thời chữ 'điểm' gợi nét vẽ thanh thoát, sống động."
        }
      ]
    },
    {
      "unitId": "U-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Hồ Xuân Hương",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Đọc bài thơ <em>Bánh trôi nước</em> của Hồ Xuân Hương:<br><em>“Thân em vừa trắng lại vừa tròn,<br>Bảy nổi ba chìm với nước non.<br>Rắn nát mặc dầu tay kẻ nặn,<br>Mà em vẫn giữ tấm lòng son.”</em><br>Nhận định nào sau đây nêu đúng nhất đặc điểm cấu tứ của bài thơ?",
          "options": [
            "Chỉ thuần túy miêu tả quy trình làm một món bánh dân gian quen thuộc.",
            "Sử dụng nhiều điển cố, điển tích bác học để tạo sắc thái trang nghiêm.",
            "Bày tỏ thái độ chấp nhận hoàn toàn số phận mà không có bất kỳ ý thức phản kháng nào.",
            "Sử dụng cấu trúc đa nghĩa: vừa tả chiếc bánh trôi, vừa ngợi ca vẻ đẹp và phẩm chất son sắt của người phụ nữ."
          ],
          "answer": 3,
          "explanation": "Bài thơ có hai lớp nghĩa song hành: nghĩa tả thực (chiếc bánh trôi nước) và nghĩa ẩn dụ (người phụ nữ xưa tuy thân phận bấp bênh, phụ thuộc nhưng vẫn giữ trọn vẻ đẹp và phẩm giá thủy chung, son sắt)."
        }
      ]
    },
    {
      "unitId": "U-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn 1930-1945",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Chí Phèo</em> của Nam Cao, chi tiết <strong>bát cháo hành</strong> mà Thị Nở mang sang cho Chí Phèo có ý nghĩa nghệ thuật sâu sắc nhất là gì?",
          "options": [
            "Đánh dấu sự đổi đời về vật chất giúp Chí Phèo thoát khỏi cảnh nghèo đói.",
            "Khẳng định rằng mọi định kiến của làng Vũ Đại đối với Chí Phèo đã hoàn toàn chấm dứt.",
            "Thể hiện sự toan tính của Thị Nở nhằm ràng buộc Chí Phèo trong hôn nhân.",
            "Là biểu tượng của tình người mộc mạc, đánh thức bản chất lương thiện và khát vọng hoàn lương ở Chí Phèo."
          ],
          "answer": 3,
          "explanation": "Bát cháo hành là lần đầu tiên Chí Phèo được một người đàn bà cho mà không phải cướp giật hay dọa nạt; nó khơi dậy phần nhân tính bị vùi lấp và thắp lên khát vọng làm hòa với mọi người."
        }
      ]
    },
    {
      "unitId": "U-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Phong trào Thơ Mới",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-008",
          "number": 8,
          "difficulty": 2,
          "prompt": "Đọc bốn câu thơ mở đầu bài <em>Vội vàng</em> của Xuân Diệu:<br><em>“Tôi muốn tắt nắng đi<br>Cho màu đừng nhạt mất;<br>Tôi muốn buộc gió lại<br>Cho hương đừng bay đi.”</em><br>Điệp cấu trúc <em>“Tôi muốn... / Cho... đừng...”</em> thể hiện khát vọng gì của cái tôi trữ tình?",
          "options": [
            "Khát vọng chinh phục thiên nhiên để phục vụ lao động sản xuất.",
            "Nỗi sợ hãi trước sự khắc nghiệt của thiên tai trong đời sống con người.",
            "Tâm trạng chán chường, muốn trốn chạy khỏi thực tại để tìm về cõi mộng.",
            "Khát vọng táo bạo muốn níu giữ thời gian, lưu giữ trọn vẹn vẻ đẹp và hương sắc của mùa xuân trần thế."
          ],
          "answer": 3,
          "explanation": "Mong muốn 'tắt nắng', 'buộc gió' là ước muốn phi lý nhưng nồng nàn của cái tôi Xuân Diệu — muốn đoạt quyền tạo hóa để giữ mãi hương sắc thanh xuân trước bước đi vội vã của thời gian."
        }
      ]
    },
    {
      "unitId": "U-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Thơ Hồ Chí Minh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-009",
          "number": 9,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Chiều tối</em> (<em>Mộ</em> — tập <em>Nhật ký trong tù</em>) của Hồ Chí Minh, hình ảnh <em>“lò than đã rực hồng”</em> ở câu thơ cuối cùng mang giá trị biểu đạt nào sau đây?",
          "options": [
            "Làm sáng bừng bức tranh chiều muộn, gợi hơi ấm sự sống và tinh thần lạc quan hướng về ánh sáng.",
            "Khắc sâu nỗi cô đơn lạnh lẽo và sự bế tắc của người tù trên đường chuyển lao.",
            "Tái hiện quy mô phát triển của nghề thủ công tại miền sơn cước Quảng Tây.",
            "Đối lập gay gắt giữa sự sung túc của người dân địa phương với hoàn cảnh tù đày."
          ],
          "answer": 0,
          "explanation": "Chữ 'hồng' là nhãn tự của bài thơ, làm thay đổi toàn bộ sắc thái từ lạnh lẽo, mệt mỏi sang ấm áp, rực sáng — thể hiện sự vận động hướng về sự sống và ánh sáng đặc trưng trong thơ Hồ Chí Minh."
        }
      ]
    },
    {
      "unitId": "U-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Kịch Lưu Quang Vũ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Trong đoạn trích kịch <em>Hồn Trương Ba, da hàng thịt</em> của Lưu Quang Vũ, lời thoại của Hồn Trương Ba với Đế Thích: <em>“Không thể bên trong một đằng, bên ngoài một nẻo được. Tôi muốn được là tôi toàn vẹn”</em> gửi gắm thông điệp nhân sinh cốt lõi nào?",
          "options": [
            "Con người cần đặt lợi ích vật chất lên trên mọi giá trị tinh thần để tồn tại.",
            "Con người nên chấp nhận đánh mất nhân cách miễn là kéo dài được sự sống.",
            "Mọi sự giúp đỡ từ thế lực siêu nhiên đều mang lại hậu quả tích cực cho con người.",
            "Được sống đúng với bản chất, hài hòa giữa tâm hồn và thể xác mới là cuộc sống có ý nghĩa thực sự."
          ],
          "answer": 3,
          "explanation": "Tác phẩm đặt ra bi kịch sống nhờ, sống gửi và khẳng định giá trị làm người: con người chỉ thực sự có hạnh phúc và phẩm giá khi được sống là chính mình một cách toàn vẹn."
        }
      ]
    },
    {
      "unitId": "U-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Ký & Tùy bút",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Trong tùy bút <em>Người lái đò Sông Đà</em> của Nguyễn Tuân và bút ký <em>Ai đã đặt tên cho dòng sông?</em> của Hoàng Phủ Ngọc Tường, điểm gặp gỡ nổi bật về thể loại ký nghệ thuật là gì?",
          "options": [
            "Xây dựng cốt truyện kịch tính với hệ thống nhân vật phản diện đối đầu gay gắt.",
            "Tập trung kể lại tiểu sử cá nhân của tác giả theo trình tự thời gian nghiêm ngặt.",
            "Sử dụng hoàn toàn ngôn ngữ hành chính khách quan, tuyệt đối tránh cảm xúc cá nhân.",
            "Ghi chép sự thật đời sống kết hợp cái tôi trữ tình tài hoa, giàu vốn tri thức liên ngành."
          ],
          "answer": 3,
          "explanation": "Cả tùy bút và bút ký văn học đều kết hợp yếu tố phi hư cấu (cảnh sắc, con người có thật) với dấu ấn cái tôi tài hoa, uyên bác, huy động kiến thức lịch sử, địa lí, văn hóa, âm nhạc, điện ảnh..."
        }
      ]
    },
    {
      "unitId": "U-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Thể loại và tiếp nhận",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-012",
          "number": 12,
          "difficulty": 3,
          "prompt": "Điền cặp cụm từ thích hợp nhất vào hai chỗ trống trong nhận định lí luận văn học sau:<br><em>“Nếu ______ tái hiện đời sống thông qua hệ thống sự kiện, cốt truyện và nhân vật gắn với người kể chuyện, thì ______ lại chủ yếu bộc lộ trực tiếp thế giới nội tâm, cảm xúc của chủ thể trước cuộc đời bằng ngôn ngữ giàu nhạc tính và hàm súc.”</em>",
          "options": [
            "truyện (tự sự) – thơ (trữ tình).",
            "thơ (trữ tình) – kịch.",
            "văn nghị luận – truyện (tự sự).",
            "kịch – văn bản thông tin."
          ],
          "answer": 0,
          "explanation": "Tự sự (truyện) tổ chức tác phẩm dựa trên chuỗi sự kiện, cốt truyện, nhân vật và người kể chuyện; còn trữ tình (thơ) lấy việc biểu đạt trực tiếp cảm xúc, tâm trạng bằng ngôn ngữ cô đọng, giàu nhịp điệu làm trung tâm."
        }
      ]
    },
    {
      "unitId": "U-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-013",
          "number": 13,
          "difficulty": 1,
          "prompt": "Dòng nào sau đây gồm toàn các từ viết <strong>đúng chính tả</strong>?",
          "options": [
            "Chẩn đoán, xán lạn, giấu giếm.",
            "Chuẩn đoán, xán lạn, giấu giếm.",
            "Chẩn đoán, sáng lạng, giấu diếm.",
            "Chuẩn đoán, xáng lạn, dấu giếm."
          ],
          "answer": 0,
          "explanation": "Các cách viết chuẩn theo Từ điển tiếng Việt là: 'chẩn đoán' (chẩn = khám xét, không phải 'chuẩn'), 'xán lạn' (tươi sáng, rực rỡ), và 'giấu giếm' (cùng phụ âm đầu gi-)."
        }
      ]
    },
    {
      "unitId": "U-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Dùng từ chuẩn xác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-014",
          "number": 14,
          "difficulty": 2,
          "prompt": "Câu nào sau đây sử dụng từ ngữ <strong>đúng</strong> cả về chính tả lẫn ý nghĩa?",
          "options": [
            "Anh ấy luôn giữ thái độ bàng quang trước những khó khăn của đồng nghiệp.",
            "Ban giám khảo đặt ra những tiêu chuẩn vô cùng khắt khe cho vòng chung kết.",
            "Cả lớp sẽ tổ chức chuyến thăm quan bảo tàng lịch sử vào cuối tuần này.",
            "Đội tuyển đã nổ lực hết mình để giành chiến thắng trong trận đấu quyết định."
          ],
          "answer": 1,
          "explanation": "A sai vì phải là 'bàng quan' (thờ ơ, đứng ngoài nhìn; 'bàng quang' là cơ quan chứa nước tiểu). C sai chuẩn chính tả ('tham quan' mới đúng). D sai thanh điệu ('nỗ lực' mới đúng). Chỉ có B dùng chuẩn 'khắt khe'."
        }
      ]
    },
    {
      "unitId": "U-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ Hán Việt",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-015",
          "number": 15,
          "difficulty": 3,
          "prompt": "Trong câu: <em>“Với nhiều nhà khoa học, tri thức không phải là phương tiện để mưu cầu danh lợi mà chính là <strong>cứu cánh</strong> của cả cuộc đời nghiên cứu”</em>, từ <strong>“cứu cánh”</strong> có nghĩa là gì?",
          "options": [
            "Giải pháp tình thế cuối cùng để thoát khỏi tình huống hiểm nghèo.",
            "Nguyên nhân sâu xa dẫn đến thành công của một công trình.",
            "Sự hỗ trợ kịp thời giúp hoàn thành công việc đúng thời hạn.",
            "Mục đích cuối cùng, đích đến cao nhất mà con người hướng tới."
          ],
          "answer": 3,
          "explanation": "Theo nghĩa Hán Việt chuẩn, 'cứu cánh' (究竟) có nghĩa là mục đích cuối cùng, đích đến tối hậu (thường bị dùng nhầm với 'cứu nguy' hay 'phao cứu sinh')."
        }
      ]
    },
    {
      "unitId": "U-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ trong ngữ cảnh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Từ <strong>“đến”</strong> trong câu nào sau đây được dùng để nhấn mạnh mức độ cao, vượt quá giới hạn thông thường của sự việc?",
          "options": [
            "Chuyến tàu từ Huế vào Đà Nẵng sẽ đến ga lúc mười giờ sáng.",
            "Từ nhà tôi đến thư viện thành phố chỉ mất khoảng mười phút đi xe.",
            "Cậu ấy bận đến nỗi cả buổi trưa không kịp ăn cơm.",
            "Mỗi khi mùa thu đến, hàng cây bên đường lại bắt đầu thay lá."
          ],
          "answer": 2,
          "explanation": "Ở câu A và D, 'đến' là động từ chỉ sự di chuyển/xuất hiện theo không gian hoặc thời gian; câu B là giới từ chỉ đích không gian; chỉ câu C ('đến nỗi') dùng 'đến' biểu thị mức độ cao dẫn đến hệ quả bất thường."
        }
      ]
    },
    {
      "unitId": "U-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi ngữ pháp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-017",
          "number": 17,
          "difficulty": 2,
          "prompt": "Xét câu sau: <em>“Mặc dù thời tiết hôm nay mưa rất to nhưng mà toàn bộ thành viên trong câu lạc bộ vẫn có mặt đầy đủ đúng giờ.”</em><br>Câu trên mắc lỗi diễn đạt nào?",
          "options": [
            "Thiếu thành phần chủ ngữ.",
            "Thiếu thành phần vị ngữ.",
            "Dùng thừa từ liên kết không cần thiết ('nhưng mà' mang tính khẩu ngữ, rườm rà trong cặp quan hệ từ).",
            "Sắp xếp sai trật tự các vế câu nhân – quả."
          ],
          "answer": 2,
          "explanation": "Trong văn viết chuẩn mực, cặp quan hệ từ tương phản là 'Mặc dù... nhưng...'; dùng 'nhưng mà' vừa thừa từ 'mà' vừa mang sắc thái khẩu ngữ thiếu chuẩn xác."
        }
      ]
    },
    {
      "unitId": "U-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Sửa lỗi câu sai cấu trúc",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Câu <em>“Qua đợt thực tập kéo dài hai tháng tại doanh nghiệp đã giúp sinh viên rèn luyện nhiều kỹ năng thực tiễn.”</em> mắc lỗi thiếu chủ ngữ. Cách sửa nào sau đây <strong>đúng và tự nhiên nhất</strong>?",
          "options": [
            "Đợt thực tập kéo dài hai tháng tại doanh nghiệp đã giúp sinh viên rèn luyện nhiều kỹ năng thực tiễn.",
            "Qua đợt thực tập kéo dài hai tháng tại doanh nghiệp mà đã giúp sinh viên rèn luyện nhiều kỹ năng thực tiễn.",
            "Sinh viên qua đợt thực tập kéo dài hai tháng tại doanh nghiệp đã giúp rèn luyện nhiều kỹ năng thực tiễn.",
            "Với đợt thực tập kéo dài hai tháng tại doanh nghiệp đã giúp sinh viên rèn luyện nhiều kỹ năng thực tiễn."
          ],
          "answer": 0,
          "explanation": "Bỏ quan hệ từ 'Qua' ở đầu câu để cụm danh từ 'Đợt thực tập kéo dài hai tháng tại doanh nghiệp' đảm nhận đúng chức năng chủ ngữ. Các phương án B, D vẫn thiếu chủ ngữ; phương án C sai logic hành động ('sinh viên... đã giúp')."
        }
      ]
    },
    {
      "unitId": "U-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phong cách ngôn ngữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-019",
          "number": 19,
          "difficulty": 2,
          "prompt": "Câu nào sau đây mang đặc trưng rõ nét nhất của <strong>phong cách ngôn ngữ hành chính</strong>?",
          "options": [
            "Cơn mưa bất chợt đổ xuống làm con phố nhỏ như khoác lên mình tấm áo bạc.",
            "Ôi trời ơi, sao hôm nay đường kẹt xe khủng khiếp thế này không biết!",
            "Theo các nhà nghiên cứu, việc ngủ đủ giấc giúp cải thiện đáng kể khả năng ghi nhớ dài hạn của não bộ.",
            "Thí sinh phải có mặt tại phòng thi đúng giờ quy định và xuất trình giấy tờ tùy thân hợp lệ theo yêu cầu của cán bộ coi thi."
          ],
          "answer": 3,
          "explanation": "Phong cách ngôn ngữ hành chính có đặc trưng khuôn mẫu, chính xác, minh bạch, mang tính quy phạm và bắt buộc (sử dụng các từ ngữ như 'phải', 'đúng quy định', 'xuất trình', 'hợp lệ', 'cán bộ coi thi')."
        }
      ]
    },
    {
      "unitId": "U-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ & Thành phần biệt lập",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-020",
          "number": 20,
          "difficulty": 2,
          "prompt": "Trong câu: <em>“Cố đô Huế — mảnh đất từng chứng kiến bao thăng trầm lịch sử — vẫn giữ được nhịp sống trầm mặc hiếm có giữa thời hiện đại”</em>, cụm từ đặt giữa hai dấu gạch ngang giữ vai trò gì?",
          "options": [
            "Thành phần trạng ngữ chỉ địa điểm.",
            "Thành phần gọi – đáp nhằm thiết lập giao tiếp với người đọc.",
            "Thành phần cảm thán bộc lộ trực tiếp nỗi tiếc nuối của người viết.",
            "Thành phần phụ chú nhằm bổ sung thông tin giải thích và tăng sắc thái biểu cảm cho đối tượng được nói đến."
          ],
          "answer": 3,
          "explanation": "Cụm từ 'mảnh đất từng chứng kiến bao thăng trầm lịch sử' tách biệt bởi hai dấu gạch ngang là thành phần phụ chú (chêm xen), có tác dụng bổ sung thông tin giải thích và gợi cảm xúc về 'Cố đô Huế'."
        }
      ]
    },
    {
      "unitId": "U-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - văn hóa",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Nằm dọc theo nhánh sông Cần Thơ, chợ nổi Cái Răng từ lâu đã trở thành biểu tượng văn hóa sông nước đặc sắc của vùng Đồng bằng sông Cửu Long. Hình thành vào đầu thế kỷ XX, khu chợ ra đời nhằm đáp ứng nhu cầu trao đổi nông sản của cư dân trong bối cảnh hệ thống đường bộ còn chưa phát triển, còn kênh rạch lại chằng chịt và thuận tiện cho ghe xuồng đi lại.</p><p class='mb-2'><strong>(2)</strong> Nét độc đáo nhất trong phương thức mua bán tại chợ nổi là văn hóa <em>“cây bẹo”</em>. Giữa không gian sông nước mênh mông đầy tiếng máy nổ và tiếng sóng vỗ, người bán khó lòng rao hàng như trên bờ. Vì vậy, họ cắm một cây sào tre dài trước mũi ghe rồi treo lên đó đúng loại nông sản mình bán: từ dứa, dưa hấu, bí đỏ đến khoai lang. Nhìn lên cây bẹo, khách mua từ xa đã nhận biết ngay chiếc ghe ấy chuyên bán mặt hàng gì mà không cần hỏi nhiều.</p><p class='mb-2'><strong>(3)</strong> Tuy nhiên, luật <em>“treo gì bán nấy”</em> vẫn có những ngoại lệ thú vị phản ánh sự tinh tế của người miền Tây. Chẳng hạn, những ghe bán đồ ăn sáng hay cà phê không thể treo tô hủ tiếu lên sào nên họ dùng tiếng rao hoặc tiếng gõ đặc trưng; còn nếu một chiếc ghe treo một tấm lá lợp nhà lên đầu sào, người trong vùng lập tức hiểu rằng chủ ghe đang muốn bán chính chiếc ghe ấy.</p><p class='mb-2'><strong>(4)</strong> Chợ thường nhóm họp từ rất sớm, khoảng bốn giờ sáng khi sương còn bảng lảng trên mặt sông, và sôi động nhất vào lúc bình minh lên. Đến khoảng tám đến chín giờ sáng, khi nắng bắt đầu gắt, hàng trăm chiếc ghe lớn nhỏ dần tản đi theo các ngả kênh để phân phối hàng hóa về các chợ đầu mối và vùng lân cận.</p><p><strong>(5)</strong> Ngày nay, cùng với sự phát triển nhanh chóng của mạng lưới cầu đường bộ và thương mại điện tử, vai trò trung chuyển nông sản bằng đường thủy của chợ nổi không còn giữ vị thế độc tôn như trước. Nhiều tiểu thương đã lên bờ mở vựa hoặc chuyển nghề, khiến số lượng ghe hàng giảm dần qua từng năm. Giữ gìn chợ nổi Cái Răng vì thế không chỉ là bảo tồn một điểm đến du lịch, mà còn là bài toán khó về cách tạo sinh kế bền vững để thương hồ thực sự gắn bó với mặt sông.</p>",
      "questions": [
        {
          "id": "VACT27-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), nguyên nhân trực tiếp thúc đẩy sự hình thành chợ nổi Cái Răng vào đầu thế kỷ XX là gì?",
          "options": [
            "Chính sách phát triển du lịch đường sông của vùng Đồng bằng sông Cửu Long.",
            "Quy hoạch tập trung các vựa trái cây xuất khẩu dọc sông Cần Thơ.",
            "Sự xuất hiện của các loại ghe máy công suất lớn có thể chở hàng đi xa.",
            "Nhu cầu giao thương nông sản khi đường bộ còn hạn chế còn hệ thống kênh rạch lại thuận lợi."
          ],
          "answer": 3,
          "explanation": "Đoạn (1) nêu rõ chợ ra đời để đáp ứng nhu cầu trao đổi nông sản khi đường bộ chưa phát triển, trong khi kênh rạch chằng chịt thuận tiện cho ghe xuồng."
        },
        {
          "id": "VACT27-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Thông tin trong đoạn (2) được triển khai chủ yếu theo quan hệ nào?",
          "options": [
            "Quan hệ nhân – quả (nêu điều kiện không gian sông nước dẫn đến sự ra đời và công dụng của cây bẹo).",
            "Quan hệ so sánh đối chiếu giữa chợ nổi miền Tây với chợ truyền thống miền Bắc.",
            "Trật tự thời gian theo các mốc lịch sử phát triển của cây bẹo.",
            "Quan hệ tăng tiến nhằm nhấn mạnh giá trị kinh tế của từng loại nông sản."
          ],
          "answer": 0,
          "explanation": "Đoạn (2) chỉ ra nguyên nhân (không gian rộng, tiếng máy nổ, sóng vỗ khiến khó rao hàng) → kết quả ('Vì vậy, họ cắm một cây sào tre...' để khách nhìn từ xa là biết hàng bán)."
        },
        {
          "id": "VACT27-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "Việc tác giả đưa ra chi tiết <em>“treo một tấm lá lợp nhà lên đầu sào”</em> ở đoạn (3) nhằm làm rõ điều gì?",
          "options": [
            "Sự thiếu thốn vật liệu dựng sào tre của cư dân vùng sông nước.",
            "Sự mai một của các hình thức rao hàng truyền thống trên sông.",
            "Thói quen bán vật liệu xây dựng phổ biến nhất tại chợ nổi Cái Răng.",
            "Một quy ước giao tiếp ngầm tinh tế, cho thấy tính linh hoạt của văn hóa cây bẹo ngoài nguyên tắc 'treo gì bán nấy'."
          ],
          "answer": 3,
          "explanation": "Đoạn (3) nêu rõ đây là một trong những 'ngoại lệ thú vị phản ánh sự tinh tế của người miền Tây': treo lá lợp nhà là quy ước ngầm báo hiệu muốn bán chính chiếc ghe đó."
        },
        {
          "id": "VACT27-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Thái độ và thông điệp chính của tác giả thể hiện ở đoạn (5) là gì?",
          "options": [
            "Phản đối việc xây dựng cầu đường bộ vì làm ảnh hưởng đến cảnh quan sông nước.",
            "Lạc quan cho rằng du lịch tự phát sẽ sớm khôi phục số lượng ghe hàng như xưa.",
            "Trăn trở trước sự thu hẹp của chợ nổi và nhấn mạnh cần gắn bảo tồn di sản với sinh kế bền vững của thương hồ.",
            "Khẳng định chợ nổi đã hoàn toàn mất hết giá trị văn hóa trong thời đại thương mại điện tử."
          ],
          "answer": 2,
          "explanation": "Đoạn (5) thể hiện nỗi trăn trở khách quan khi ghe hàng giảm dần và nhấn mạnh cốt lõi của bảo tồn là giải quyết sinh kế bền vững cho người buôn bán trên sông."
        },
        {
          "id": "VACT27-025",
          "number": 25,
          "difficulty": 2,
          "prompt": "Nhan đề nào sau đây khái quát phù hợp nhất nội dung toàn bộ văn bản?",
          "options": [
            "Nghệ thuật rao hàng và ẩm thực bình minh trên sông Cần Thơ.",
            "Lịch sử phát triển giao thông đường bộ tại miền Tây Nam Bộ.",
            "Tác động của thương mại điện tử đến nông nghiệp Đồng bằng sông Cửu Long.",
            "Chợ nổi Cái Răng: Nét văn hóa sông nước đặc sắc và thách thức bảo tồn hiện nay."
          ],
          "answer": 3,
          "explanation": "Toàn bài giới thiệu nguồn gốc, nét đặc sắc (cây bẹo, nhịp sinh hoạt bình minh) và đặt ra thách thức bảo tồn chợ nổi Cái Răng trong bối cảnh mới."
        }
      ]
    },
    {
      "unitId": "U-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản nghị luận",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-2'><strong>(1)</strong> Trong thế giới số nơi mỗi giây đều có hàng triệu dòng tin lướt qua màn hình, chúng ta đang quen dần với kiểu đọc lướt: quét nhanh tiêu đề, dừng lại ba giây ở một đoạn tóm tắt rồi lập tức vuốt sang nội dung khác. Kiểu đọc ấy giúp ta cập nhật thông tin tức thời, nhưng nếu trở thành thói quen duy nhất, nó sẽ âm thầm bào mòn khả năng tập trung sâu của tâm trí.</p><p class='mb-2'><strong>(2)</strong> Đọc chậm không có nghĩa là đọc một cách uể oải hay lạc hậu trước nhịp sống hiện đại. Đọc chậm là chủ động dành cho văn bản một khoảng lặng đủ rộng để suy ngẫm, chất vấn và đối thoại với tác giả. Khi ta dừng lại trước một lập luận sắc sảo hoặc một chi tiết gợi nhiều liên tưởng, trang sách không còn là dòng dữ liệu trôi tuột qua mắt mà trở thành “phòng thí nghiệm của tư duy”, nơi mỗi ý tưởng được kiểm nghiệm và kết nối với vốn sống riêng của người đọc.</p><p class='mb-2'><strong>(3)</strong> Nhiều nghiên cứu khoa học thần kinh chỉ ra rằng đọc sâu giúp kích hoạt đồng thời các vùng não phụ trách ngôn ngữ, tư duy phản biện và sự thấu cảm. Trái lại, việc tiếp nhận liên tục những mảnh thông tin rời rạc chỉ kích thích cảm giác hưng phấn ngắn hạn, dễ khiến người đọc nhầm lẫn giữa việc “đã thấy qua” với việc “thực sự hiểu rõ”.</p><p><strong>(4)</strong> Vì thế, biết chọn lọc để đọc nhanh những thông tin bề mặt và kiên nhẫn đọc chậm những tri thức nền tảng là năng lực thiết yếu của người trẻ hôm nay. Giữ được tốc độ của riêng mình giữa dòng chảy vội vã mới là cách để con người làm chủ công nghệ, thay vì để những cú vuốt màn hình dẫn dắt nhận thức của bản thân.</p>",
      "questions": [
        {
          "id": "VACT27-026",
          "number": 26,
          "difficulty": 1,
          "prompt": "Câu nào trong đoạn (2) nêu trực tiếp định nghĩa mang tính luận điểm về <strong>“đọc chậm”</strong>?",
          "options": [
            "Đọc chậm không có nghĩa là đọc một cách uể oải hay lạc hậu trước nhịp sống hiện đại.",
            "Trang sách không còn là dòng dữ liệu trôi tuột qua mắt...",
            "Khi ta dừng lại trước một lập luận sắc sảo hoặc một chi tiết gợi nhiều liên tưởng...",
            "Đọc chậm là chủ động dành cho văn bản một khoảng lặng đủ rộng để suy ngẫm, chất vấn và đối thoại với tác giả."
          ],
          "answer": 3,
          "explanation": "Câu thứ hai của đoạn (2) trực tiếp định nghĩa bản chất tích cực của đọc chậm ('chủ động dành cho văn bản một khoảng lặng... để suy ngẫm, chất vấn và đối thoại')."
        },
        {
          "id": "VACT27-027",
          "number": 27,
          "difficulty": 2,
          "prompt": "Hình ảnh <strong>“phòng thí nghiệm của tư duy”</strong> ở đoạn (2) sử dụng biện pháp tu từ nào?",
          "options": [
            "Nhân hóa.",
            "Hoán dụ.",
            "Ẩn dụ.",
            "Nói giảm nói tránh."
          ],
          "answer": 2,
          "explanation": "Tác giả gọi trang sách (khi đọc chậm) là 'phòng thí nghiệm của tư duy' dựa trên nét tương đồng về chức năng kiểm nghiệm, phân tích ý tưởng — đây là biện pháp ẩn dụ."
        },
        {
          "id": "VACT27-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Việc tác giả dẫn chứng các <em>“nghiên cứu khoa học thần kinh”</em> ở đoạn (3) chủ yếu nhằm mục đích gì?",
          "options": [
            "Bác bỏ hoàn toàn mọi lợi ích của thiết bị điện tử trong học tập.",
            "Kêu gọi người đọc chỉ nên đọc sách chuyên ngành khoa học thần kinh.",
            "Giải thích cấu tạo sinh học chi tiết của các vùng vỏ não người.",
            "Tăng tính thuyết phục, cung cấp cơ sở khoa học để chứng minh lợi ích của đọc sâu so với đọc lướt."
          ],
          "answer": 3,
          "explanation": "Dẫn chứng khoa học thần kinh được dùng làm luận cứ khách quan để củng cố và chứng minh cho luận điểm về giá trị của việc đọc sâu."
        },
        {
          "id": "VACT27-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Quan điểm nào sau đây phản ánh đúng nhất thái độ của tác giả đối với hai kiểu đọc?",
          "options": [
            "Cần loại bỏ tuyệt đối thói quen đọc lướt vì nó hoàn toàn vô ích trong thời đại số.",
            "Chỉ cần đọc nhanh và tóm tắt ý chính là đủ để làm chủ tri thức hiện đại.",
            "Cần kết hợp linh hoạt: đọc nhanh thông tin bề mặt và kiên nhẫn đọc chậm tri thức nền tảng.",
            "Đọc chậm chỉ phù hợp với người lớn tuổi không quen dùng mạng xã hội."
          ],
          "answer": 2,
          "explanation": "Đoạn (1) thừa nhận đọc lướt giúp cập nhật tức thời, và đoạn (4) chốt rõ quan điểm cân bằng: chọn lọc đọc nhanh thông tin bề mặt, đồng thời kiên nhẫn đọc chậm tri thức nền tảng."
        },
        {
          "id": "VACT27-030",
          "number": 30,
          "difficulty": 2,
          "prompt": "Ý nào sau đây <strong>không được đề cập</strong> trong văn bản?",
          "options": [
            "Đọc lướt liên tục có thể làm suy giảm khả năng tập trung sâu.",
            "Đọc sâu hỗ trợ kích hoạt tư duy phản biện và sự thấu cảm.",
            "Tiếp nhận thông tin rời rạc dễ tạo ảo giác rằng bản thân đã hiểu rõ vấn đề.",
            "Đọc sách giấy truyền thống luôn mang lại hiệu quả cao gấp đôi đọc sách điện tử."
          ],
          "answer": 3,
          "explanation": "Văn bản tập trung phân tích cách đọc (đọc lướt vs đọc chậm/sâu), không hề đưa ra so sánh định lượng 'gấp đôi' giữa sách giấy và sách điện tử."
        }
      ]
    },
    {
      "unitId": "U-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Verb Tenses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-031",
          "number": 31,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>By the time the rescue team arrived at the coastal village, the local residents ______ to higher ground.",
          "options": [
            "moved",
            "have moved",
            "had moved",
            "were moving"
          ],
          "answer": 2,
          "explanation": "Cấu trúc 'By the time + S + V (quá khứ đơn), S + had + V3/ed (quá khứ hoàn thành)' diễn tả một hành động đã hoàn tất trước một thời điểm/hành động khác trong quá khứ."
        }
      ]
    },
    {
      "unitId": "U-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Phrasal Verbs",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-032",
          "number": 32,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Because of the sudden power outage, the university had to put ______ the online entrance exam until next Monday.",
          "options": [
            "off",
            "out",
            "up",
            "away"
          ],
          "answer": 0,
          "explanation": "Cụm động từ 'put off' = postpone (hoãn lại). 'put out' (dập tắt), 'put up' (dựng lên/cho ở nhờ), 'put away' (cất đi) đều không hợp nghĩa."
        }
      ]
    },
    {
      "unitId": "U-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Quantifiers",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Preparing effectively for a standardized exam requires ______ patience and consistent daily practice.",
          "options": [
            "a large number of",
            "many",
            "a great deal of",
            "several"
          ],
          "answer": 2,
          "explanation": "'patience' (sự kiên nhẫn) là danh từ không đếm được, nên chỉ dùng được với 'a great deal of'. Ba phương án còn lại đều chỉ đi với danh từ đếm được số nhiều."
        }
      ]
    },
    {
      "unitId": "U-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Comparisons",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The more carefully you analyze the data table, ______ likely you are to avoid calculation mistakes.",
          "options": [
            "the less",
            "the fewer",
            "less",
            "the more"
          ],
          "answer": 3,
          "explanation": "So sánh kép 'The + so sánh hơn + S + V, the + so sánh hơn + S + V'. Về ngữ nghĩa: phân tích bảng số liệu càng kỹ → càng CÓ KHẢ NĂNG ('the more likely') tránh sai sót tính toán."
        }
      ]
    },
    {
      "unitId": "U-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Word Formation",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-035",
          "number": 35,
          "difficulty": 1,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Solar panels have become a much more ______ energy source for households over the past decade.",
          "options": [
            "afford",
            "affordably",
            "affordability",
            "affordable"
          ],
          "answer": 3,
          "explanation": "Trước cụm danh từ 'energy source' và sau 'more' cần một tính từ → 'affordable' (có giá cả phải chăng)."
        }
      ]
    },
    {
      "unitId": "U-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Subject-Verb Agreement",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br><u>The number</u> (A) of high school students <u>who register</u> (B) for competency exams <u>have increased</u> (C) sharply <u>in recent years</u> (D).",
          "options": [
            "(A) The number",
            "(B) who register",
            "(C) have increased",
            "(D) in recent years"
          ],
          "answer": 2,
          "explanation": "Chủ ngữ chính là 'The number of + N số nhiều' luôn đi với động từ chia số ít → phải sửa 'have increased' thành 'has increased'."
        }
      ]
    },
    {
      "unitId": "U-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Relative Clauses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Renewable energy, <u>that</u> (A) includes solar and wind power, <u>plays</u> (B) a vital role <u>in reducing</u> (C) global carbon <u>emissions</u> (D).",
          "options": [
            "(A) that",
            "(B) plays",
            "(C) in reducing",
            "(D) emissions"
          ],
          "answer": 0,
          "explanation": "Trong mệnh đề quan hệ không xác định (có dấu phẩy ngăn cách), không được dùng đại từ quan hệ 'that' → phải sửa thành 'which'."
        }
      ]
    },
    {
      "unitId": "U-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Parallel Structure",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-038",
          "number": 38,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>A successful team leader <u>needs</u> (A) to listen <u>attentively</u> (B), communicate <u>clearly</u> (C), and <u>making</u> (D) fair decisions.",
          "options": [
            "(A) needs",
            "(B) attentively",
            "(C) clearly",
            "(D) making"
          ],
          "answer": 3,
          "explanation": "Cấu trúc song song với 'needs to': 'listen..., communicate..., and make...' → phải sửa 'making' thành 'make'."
        }
      ]
    },
    {
      "unitId": "U-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Pronouns",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-039",
          "number": 39,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Neither the project manager <u>nor</u> (A) the two engineers <u>expected</u> (B) the client <u>to ask</u> (C) <u>theirselves</u> (D) for a complete redesign.",
          "options": [
            "(A) nor",
            "(B) expected",
            "(C) to ask",
            "(D) theirselves"
          ],
          "answer": 3,
          "explanation": "Không tồn tại từ 'theirselves' trong tiếng Anh chuẩn, và ở vị trí tân ngữ sau 'ask' (khi chủ ngữ của 'ask' là 'the client', khác với nhóm quản lý/kỹ sư) phải dùng đại từ tân ngữ 'them'."
        }
      ]
    },
    {
      "unitId": "U-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Possessive & Nouns",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The professor <u>praised</u> (A) the <u>researchers's</u> (B) detailed analysis <u>of</u> (C) coastal erosion <u>patterns</u> (D).",
          "options": [
            "(A) praised",
            "(B) researchers's",
            "(C) of",
            "(D) patterns"
          ],
          "answer": 1,
          "explanation": "Với danh từ số nhiều kết thúc bằng '-s' ('researchers'), sở hữu cách chỉ thêm dấu nháy đơn phía sau: 'researchers'' (không viết 'researchers's')."
        }
      ]
    },
    {
      "unitId": "U-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Modals of Possibility",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-041",
          "number": 41,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The library is unusually busy today possibly because final exams start next week.</em>",
          "options": [
            "The upcoming final exams are definitely the only reason the library is busy today.",
            "The library must be closed next week because final exams are starting.",
            "Students always visit the library only one week before their final exams begin.",
            "The approach of next week's final exams might be causing the unusual crowd at the library today."
          ],
          "answer": 3,
          "explanation": "'possibly because' biểu thị khả năng chưa chắc chắn, tương đương trực tiếp với động từ khuyết thiếu 'might be causing'. A ('definitely') và C ('always/only') làm sai lệch mức độ chắc chắn."
        }
      ]
    },
    {
      "unitId": "U-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Conditional Sentences",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-042",
          "number": 42,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The flight was canceled because the storm grew stronger unexpectedly.</em>",
          "options": [
            "If the storm had not grown stronger unexpectedly, the flight would not have been canceled.",
            "If the storm did not grow stronger unexpectedly, the flight would not be canceled.",
            "Unless the storm had grown stronger unexpectedly, the flight would have been canceled.",
            "The flight would have been delayed if the storm had grown stronger."
          ],
          "answer": 0,
          "explanation": "Sự việc xảy ra trong quá khứ ('was canceled', 'grew') → viết lại bằng câu điều kiện loại 3 trái với quá khứ: 'If + S + had (not) + V3, S + would (not) have + V3'."
        }
      ]
    },
    {
      "unitId": "U-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Comparisons",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>This laptop is lightweight, but the other two models are much lighter.</em>",
          "options": [
            "This laptop is heavier than the other two models, making it the heaviest of the three.",
            "None of the three models is as light as this laptop.",
            "This laptop is the lightest among the three models.",
            "The other two models are not as lightweight as this laptop."
          ],
          "answer": 0,
          "explanation": "Nếu 2 mẫu kia đều nhẹ hơn nhiều so với chiếc laptop này, suy ra chiếc laptop này nặng hơn cả 2 mẫu kia — tức là chiếc nặng nhất trong 3 mẫu ('the heaviest of the three')."
        }
      ]
    },
    {
      "unitId": "U-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Purpose & Passive",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-044",
          "number": 44,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Back up your project files regularly to prevent important data from being lost.</em>",
          "options": [
            "Your project files should be backed up regularly so that important data is not lost.",
            "Important data would be lost even if your project files were backed up regularly.",
            "If you back up your project files once, you will never need to save data again.",
            "Backing up project files regularly prevents you from opening important data."
          ],
          "answer": 0,
          "explanation": "Câu mệnh lệnh chỉ mục đích 'Do X to prevent Y from being...' tương đương với câu bị động lời khuyên 'X should be done so that Y is not...'."
        }
      ]
    },
    {
      "unitId": "U-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The coach said to the runners, “Don’t forget to stretch properly before the race starts.”</em>",
          "options": [
            "The runners reminded the coach to stretch properly before the race started.",
            "The coach asked whether the runners had forgotten to stretch after the race.",
            "The coach ordered the runners not to stretch before the race started.",
            "The coach reminded the runners to stretch properly before the race started."
          ],
          "answer": 3,
          "explanation": "'Don't forget to V' khi chuyển sang câu tường thuật dùng cấu trúc 'remind sb to V', đồng thời lùi thì 'starts' → 'started'."
        }
      ]
    },
    {
      "unitId": "U-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Urban Life",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> In many dense cities around the world, empty concrete lots and unused rooftops are quietly turning into vibrant green spaces. Known as urban community gardens, these shared plots allow city residents to grow vegetables, herbs, and flowers together. In Melbourne, for instance, a group of apartment dwellers transformed a neglected parking lot behind their building into a thriving garden with forty raised beds. For people who had never owned a backyard, it offered a refreshing escape from traffic and concrete.</p><p class='mb-2'><strong>[2]</strong> Setting up such a garden is often more collaborative than residents first imagine. Many municipal councils now run small-grant initiatives that lease unused public land to neighborhood associations at symbolic fees. Under these schemes, councils typically supply basic water connections and fencing, while residents organize maintenance schedules and share tools. This partnership lowers start-up barriers and encourages local groups to revitalize neglected corners of their neighborhoods.</p><p class='mb-2'><strong>[3]</strong> Once planting begins, the benefits quickly extend beyond fresh produce. Gardening demands regular physical effort—digging soil, watering beds, and harvesting crops—which helps office workers stay active without paying for gym memberships. Even more importantly, working side by side breaks down urban isolation. Retired seniors often teach younger neighbors how to compost kitchen waste, while young volunteers help carry heavy bags of soil.</p><p><strong>[4]</strong> Of course, community gardens cannot replace large-scale farms, nor do they feed entire cities on their own. Their true value lies in reconnecting urban residents with where food comes from and strengthening neighborhood ties. When people care for a shared patch of land, they tend to care more deeply about the streets and neighbors surrounding it.</p>",
      "questions": [
        {
          "id": "VACT27-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the passage mainly about?",
          "options": [
            "How urban community gardens are created and how they benefit city residents.",
            "Why municipal councils are replacing public parking lots with apartment buildings.",
            "Step-by-step instructions for composting kitchen waste in small apartments.",
            "Why community gardens will soon replace large-scale rural farms."
          ],
          "answer": 0,
          "explanation": "Toàn bài giới thiệu xu hướng vườn cộng đồng đô thị (đoạn 1), cách phối hợp xây dựng (đoạn 2), lợi ích về sức khỏe & gắn kết xã hội (đoạn 3) và giá trị cốt lõi của mô hình này (đoạn 4)."
        },
        {
          "id": "VACT27-047",
          "number": 47,
          "difficulty": 1,
          "prompt": "In paragraph 1, what does the word <strong>it</strong> refer to?",
          "options": [
            "the building",
            "traffic",
            "the thriving garden",
            "Melbourne"
          ],
          "answer": 2,
          "explanation": "Câu trước nhắc tới 'a thriving garden with forty raised beds'; câu sau nói 'it offered a refreshing escape...' → 'it' chỉ khu vườn cộng đồng đó."
        },
        {
          "id": "VACT27-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "According to paragraph 2, which of the following is <strong>NOT</strong> mentioned as part of municipal grant schemes?",
          "options": [
            "Leasing unused public land at very low fees.",
            "Providing basic water connections and fencing.",
            "Allowing residents to manage maintenance schedules.",
            "Paying residents a monthly salary to grow organic crops."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 nhắc đến cho thuê đất công giá tượng trưng (A), cấp đường nước và hàng rào cơ bản (B), cư dân tự sắp xếp lịch chăm sóc (C). Không hề có việc trả lương hằng tháng cho cư dân (D)."
        },
        {
          "id": "VACT27-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "In paragraph 2, the word <strong>revitalize</strong> is closest in meaning to ______.",
          "options": [
            "abandon completely",
            "measure accurately",
            "sell for profit",
            "bring new life to"
          ],
          "answer": 3,
          "explanation": "'revitalize neglected corners' nghĩa là hồi sinh, mang lại sức sống mới ('bring new life to') cho những góc phố bị bỏ quên."
        },
        {
          "id": "VACT27-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "What can be inferred from paragraph 3 about urban community gardens?",
          "options": [
            "They foster mutual support across different age groups.",
            "They are only open to retired seniors and gym members.",
            "Office workers usually avoid heavy gardening tasks.",
            "They eliminate the need for grocery stores in the neighborhood."
          ],
          "answer": 0,
          "explanation": "Ví dụ người cao tuổi hướng dẫn ủ phân trong khi tình nguyện viên trẻ phụ khiêng bao đất nặng cho thấy vườn cộng đồng thúc đẩy sự hỗ trợ qua lại giữa các thế hệ."
        },
        {
          "id": "VACT27-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "According to paragraph 3, why is gardening helpful for office workers?",
          "options": [
            "It gives them free physical exercise through routine garden tasks.",
            "It teaches them how to design modern municipal parks.",
            "It allows them to sell vegetables for extra income.",
            "It reduces the cost of commuting to their offices."
          ],
          "answer": 0,
          "explanation": "Đoạn 3 nêu rõ các công việc đào đất, tưới cây, thu hoạch giúp nhân viên văn phòng vận động thể chất mà không phải tốn tiền thẻ phòng gym."
        },
        {
          "id": "VACT27-052",
          "number": 52,
          "difficulty": 2,
          "prompt": "In paragraph 4, what is the author's realistic view regarding the role of community gardens?",
          "options": [
            "They should receive more funding than rural agriculture.",
            "They fail to make any noticeable impact on city neighborhoods.",
            "Although they cannot supply all of a city's food, they build stronger community awareness and connection.",
            "They are mainly useful for teaching farmers how to grow flowers."
          ],
          "answer": 2,
          "explanation": "Đoạn 4 nhận định thực tế: vườn cộng đồng không thể thay thế nông trại quy mô lớn, nhưng giá trị đích thực là kết nối cư dân với nguồn thực phẩm và thắt chặt tình làng nghĩa xóm."
        }
      ]
    },
    {
      "unitId": "U-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Science & Environment",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Microplastics—plastic fragments smaller than five millimeters in length—have been detected almost everywhere on Earth, from deep ocean trenches to mountain snow. Some are manufactured intentionally at microscopic sizes for industrial abrasives, while most form when larger plastic items such as bottles, packaging, and fishing nets gradually break down under sunlight and wave action. Because conventional plastics resist biological decomposition, these tiny particles persist in ecosystems for decades.</p><p class='mb-2'><strong>[2]</strong> One major concern is how easily microplastics enter aquatic food webs. Plankton, shellfish, and small fish frequently mistake colorful plastic fibers for food particles. Once ingested, the fragments can block digestive tracts and create a false sense of fullness, reducing the animals' actual nutrient intake and slowing their growth. As larger predators consume contaminated prey, microplastics move steadily upward through the food chain.</p><p class='mb-2'><strong>[3]</strong> A second risk involves chemical transport. The surfaces of microplastic particles tend to attract and absorb toxic pollutants already present in seawater, including pesticides and heavy metals. In 2024, marine chemists analyzed coastal mussel populations and found that specimens exposed to polluted microplastics accumulated significantly higher concentrations of industrial toxins than those kept in clean water. Thus, microplastics act not only as physical debris but also as tiny carriers of chemical contaminants.</p><p class='mb-2'><strong>[4]</strong> Microplastics also pose economic challenges for coastal communities. Aquaculture farms that raise oysters and shrimp face stricter safety inspections and potential export rejections if contamination levels exceed international standards. Cleaning microscopic particles from open seawater is virtually impossible with current technology, making post-pollution cleanup far more expensive and less effective than prevention.</p><p class='mb-2'><strong>[5]</strong> Consequently, scientists and policymakers increasingly focus on upstream solutions. Installing fine-mesh filters in household washing machines can capture synthetic clothing fibers before they reach rivers, while redesigning single-use packaging with truly biodegradable alternatives reduces plastic leakage at the source.</p><p><strong>[6]</strong> Addressing microplastic pollution will require coordinated action across manufacturers, governments, and consumers before these invisible fragments accumulate even further.</p>",
      "questions": [
        {
          "id": "VACT27-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "What would be the best title for the passage?",
          "options": [
            "Microplastics: Hidden Threats and Preventive Solutions",
            "How Washing Machines Destroy Marine Ecosystems",
            "The History of Plastic Bottle Manufacturing",
            "Why Mussels Cannot Survive in Deep Ocean Trenches"
          ],
          "answer": 0,
          "explanation": "Bài đọc trình bày tổng quan về vi nhựa, các mối nguy sinh học – hóa học – kinh tế (đoạn 2–4) và giải pháp ngăn chặn từ nguồn (đoạn 5–6)."
        },
        {
          "id": "VACT27-054",
          "number": 54,
          "difficulty": 1,
          "prompt": "In paragraph 1, the word <strong>Some</strong> refers to ______.",
          "options": [
            "ocean trenches",
            "fishing nets",
            "microplastics",
            "ecosystems"
          ],
          "answer": 2,
          "explanation": "Câu 1 giới thiệu 'Microplastics'; câu 2 giải thích hai nguồn gốc của chúng ('Some are manufactured intentionally..., while most form when larger plastic items...')."
        },
        {
          "id": "VACT27-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "In paragraph 1, the word <strong>persist</strong> is closest in meaning to ______.",
          "options": [
            "dissolve rapidly",
            "remain for a long time",
            "sink immediately",
            "change color"
          ],
          "answer": 1,
          "explanation": "Do nhựa thông thường khó phân hủy sinh học, các hạt vi nhựa 'persist' = tồn tại lâu dài ('remain for a long time') trong hệ sinh thái hàng thập kỷ."
        },
        {
          "id": "VACT27-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "According to paragraph 2, why do microplastics slow the growth of small marine animals?",
          "options": [
            "They make the animals feel full even though they provide no real nutrition.",
            "They increase the temperature of coastal seawater.",
            "They prevent plankton from receiving enough sunlight.",
            "They force small fish to migrate into deep ocean trenches."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 nêu rõ khi nuốt phải mảnh nhựa, chúng làm tắc ống tiêu hóa và tạo cảm giác no giả ('false sense of fullness'), làm giảm lượng dinh dưỡng thực tế và chậm tăng trưởng."
        },
        {
          "id": "VACT27-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "In paragraph 3, why does the author mention the 2024 study on coastal mussels?",
          "options": [
            "To prove that mussels can safely clean polluted seawater.",
            "To provide scientific evidence supporting the claim that microplastics carry toxic chemicals.",
            "To argue that heavy metals are harmless when attached to plastic.",
            "To compare mussel farming techniques in two different countries."
          ],
          "answer": 1,
          "explanation": "Nghiên cứu năm 2024 của các nhà hóa học biển được trích dẫn để chứng minh luận điểm ở đầu đoạn 3: vi nhựa hấp phụ và vận chuyển chất độc hóa học vào sinh vật."
        },
        {
          "id": "VACT27-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "Which of the following is <strong>NOT</strong> stated in paragraph 4?",
          "options": [
            "Seafood farms may face export rejections due to microplastic contamination.",
            "Removing microplastics from open seawater is nearly impossible today.",
            "Preventing plastic pollution is more practical than cleaning it up afterward.",
            "Aquaculture farmers have already invented nets that filter out all microplastics."
          ],
          "answer": 3,
          "explanation": "Đoạn 4 khẳng định việc lọc vi nhựa từ nước biển mở gần như bất khả thi với công nghệ hiện nay; hoàn toàn không nói người nuôi trồng đã phát minh lưới lọc sạch vi nhựa."
        },
        {
          "id": "VACT27-059",
          "number": 59,
          "difficulty": 3,
          "prompt": "What can be inferred from paragraph 5 about <strong>“upstream solutions”</strong>?",
          "options": [
            "They aim to stop plastic fibers and waste from entering waterways in the first place.",
            "They rely exclusively on cleaning rivers after floods occur.",
            "They require banning all household washing machines worldwide.",
            "They are only effective in mountainous regions near river sources."
          ],
          "answer": 0,
          "explanation": "Qua hai ví dụ (lắp màng lọc sợi vải trong máy giặt trước khi ra sông và thiết kế lại bao bì phân hủy sinh học để giảm rò rỉ tại nguồn), có thể suy ra 'upstream solutions' là giải pháp chặn ô nhiễm ngay từ đầu nguồn."
        },
        {
          "id": "VACT27-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "Paragraphs 2, 3, 4, and 5 discuss ______ respectively.",
          "options": [
            "economic costs, chemical risks, food-web impacts, and preventive measures",
            "food-web impacts, chemical transport risks, economic challenges, and preventive measures",
            "preventive measures, food-web impacts, chemical transport risks, and economic challenges",
            "food-web impacts, economic challenges, preventive measures, and chemical transport risks"
          ],
          "answer": 1,
          "explanation": "Thứ tự trình bày chính xác: Đoạn 2 (tác động chuỗi thức ăn thủy sinh) → Đoạn 3 (rủi ro mang chất độc hóa học) → Đoạn 4 (thách thức kinh tế nuôi trồng thủy sản) → Đoạn 5 (giải pháp ngăn ngừa từ nguồn)."
        }
      ]
    },
    {
      "unitId": "U-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Đại số - Hình phẳng thực tế",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-061",
          "number": 61,
          "difficulty": 2,
          "prompt": "Một khu vườn hình chữ nhật và một sân hình vuông có cùng chu vi là 36 m. Biết diện tích sân hình vuông lớn hơn diện tích khu vườn hình chữ nhật là 9 m<sup>2</sup>. Hiệu giữa chiều dài và chiều rộng của khu vườn hình chữ nhật bằng:",
          "options": [
            "4 m.",
            "6 m.",
            "8 m.",
            "9 m."
          ],
          "answer": 1,
          "explanation": "Cạnh sân hình vuông là 36 : 4 = 9 m ⇒ S<sub>vuông</sub> = 81 m<sup>2</sup>. Gọi chiều dài và chiều rộng khu vườn là a, b (a > b > 0). Ta có a + b = 18 và ab = 81 − 9 = 72. Suy ra (a − b)<sup>2</sup> = (a + b)<sup>2</sup> − 4ab = 324 − 288 = 36 ⇒ a − b = 6 m."
        }
      ]
    },
    {
      "unitId": "U-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình bậc hai chứa tham số",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Cho phương trình x<sup>2</sup> − 2mx + 2m + 3 = 0 với m là tham số thực. Có bao nhiêu giá trị nguyên của m để phương trình đã cho vô nghiệm?",
          "options": [
            "2.",
            "4.",
            "3.",
            "5."
          ],
          "answer": 2,
          "explanation": "Phương trình vô nghiệm ⇔ Δ' = m<sup>2</sup> − 2m − 3 < 0 ⇔ −1 < m < 3. Vì m ∈ ℤ nên m ∈ {0; 1; 2}, có đúng 3 giá trị nguyên."
        }
      ]
    },
    {
      "unitId": "U-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Bài toán lãi kép gửi định kỳ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-063",
          "number": 63,
          "difficulty": 3,
          "prompt": "Chị Lan đặt mục tiêu tích lũy được 500 triệu đồng sau đúng 2 năm bằng cách gửi vào ngân hàng một số tiền cố định A vào đầu mỗi tháng. Biết lãi suất ổn định ở mức 0,5%/tháng và tiền lãi được nhập gốc hằng tháng. Số tiền A chị Lan cần gửi mỗi tháng gần nhất với giá trị nào sau đây?",
          "options": [
            "19.562.000 đồng.",
            "19.462.000 đồng.",
            "19.660.000 đồng.",
            "19.760.000 đồng."
          ],
          "answer": 0,
          "explanation": "Số kỳ gửi n = 24 tháng, lãi suất r = 0,005. Với hình thức gửi đều vào đầu mỗi tháng: T = A · [((1 + r)<sup>n</sup> − 1) / r] · (1 + r) ⇒ A = (500.000.000 × 0,005) / [(1,005<sup>24</sup> − 1) × 1,005] ≈ 19.562.493 đồng."
        }
      ]
    },
    {
      "unitId": "U-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Lũy thừa - Logarit",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-064",
          "number": 64,
          "difficulty": 2,
          "prompt": "Cho a = log<sub>2</sub> 3 và b = log<sub>3</sub> 5. Biết log<sub>12</sub> 45 = (ma + nab) / (a + p) với m, n, p là các số nguyên. Giá trị của biểu thức T = m + n + p bằng:",
          "options": [
            "4.",
            "6.",
            "7.",
            "5."
          ],
          "answer": 3,
          "explanation": "Ta có log<sub>2</sub> 5 = log<sub>2</sub> 3 · log<sub>3</sub> 5 = ab. Đổi sang cơ số 2: log<sub>12</sub> 45 = log<sub>2</sub>(3<sup>2</sup> · 5) / log<sub>2</sub>(2<sup>2</sup> · 3) = (2log<sub>2</sub> 3 + log<sub>2</sub> 5) / (2 + log<sub>2</sub> 3) = (2a + ab) / (a + 2). Suy ra m = 2, n = 1, p = 2 ⇒ T = 5."
        }
      ]
    },
    {
      "unitId": "U-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Ma trận kề",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-065",
          "number": 65,
          "difficulty": 1,
          "prompt": "Một khu du lịch có 5 điểm tham quan A, B, C, D, E được kết nối theo bảng ma trận kề sau:<div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng độ dài (km) các tuyến đường hai chiều giữa 5 điểm tham quan (0 = không nối trực tiếp)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Điểm</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">A</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">B</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">C</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">D</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">E</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">A</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">2</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">3</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">4</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">B</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">2</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">5</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">1</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">0</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">C</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">3</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">5</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">2</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">6</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">D</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">1</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">2</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">3</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">E</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">4</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">6</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">3</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">0</td></tr></tbody></table></div></div>Tổng số tuyến đường nối trực tiếp và số đỉnh bậc lẻ của đồ thị tương ứng lần lượt là:",
          "options": [
            "8 tuyến đường và 2 đỉnh bậc lẻ.",
            "8 tuyến đường và 4 đỉnh bậc lẻ.",
            "16 tuyến đường và 4 đỉnh bậc lẻ.",
            "9 tuyến đường và 2 đỉnh bậc lẻ."
          ],
          "answer": 1,
          "explanation": "Bậc từng đỉnh lần lượt là deg(A) = 3, deg(B) = 3, deg(C) = 4, deg(D) = 3, deg(E) = 3. Tổng bậc = 16 ⇒ số cạnh (tuyến đường) = 16 : 2 = 8; có 4 đỉnh bậc lẻ là A, B, D, E."
        }
      ]
    },
    {
      "unitId": "U-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Cây khung nhỏ nhất",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-066",
          "number": 66,
          "difficulty": 3,
          "prompt": "Một mạng lưới gồm 5 trạm phát sóng A, B, C, D, E với chi phí lắp cáp quang hai chiều (triệu đồng) giữa các cặp trạm như sau: AB = 12, AC = 18, AD = 25, BC = 10, BD = 14, CD = 16, CE = 22, DE = 11. Chi phí tối thiểu (triệu đồng) để kết nối liên thông cả 5 trạm phát sóng là:",
          "options": [
            "45.",
            "49.",
            "47.",
            "51."
          ],
          "answer": 2,
          "explanation": "Áp dụng thuật toán Kruskal chọn 5 − 1 = 4 cạnh có trọng số nhỏ nhất không tạo chu trình: BC (10), DE (11), AB (12), BD (14). Tổng chi phí tối thiểu = 10 + 11 + 12 + 14 = 47 triệu đồng."
        }
      ]
    },
    {
      "unitId": "U-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình lượng giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-067",
          "number": 67,
          "difficulty": 2,
          "prompt": "Số nghiệm của phương trình cos 2x + 3cos x + 2 = 0 trên đoạn [0; 2π] là:",
          "options": [
            "3.",
            "2.",
            "4.",
            "5."
          ],
          "answer": 0,
          "explanation": "Biến đổi cos 2x = 2cos<sup>2</sup>x − 1 ⇒ 2cos<sup>2</sup>x + 3cos x + 1 = 0 ⇔ cos x = −1 hoặc cos x = −1/2. Trên [0; 2π], phương trình có đúng 3 nghiệm là x = π, x = 2π/3 và x = 4π/3."
        }
      ]
    },
    {
      "unitId": "U-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ thức lượng trong tam giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-068",
          "number": 68,
          "difficulty": 2,
          "prompt": "Cho tam giác ABC có độ dài các cạnh đối diện với các đỉnh A, B, C lần lượt là a, b, c. Biết a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup> + bc. Số đo của góc A bằng:",
          "options": [
            "60°.",
            "90°.",
            "120°.",
            "150°."
          ],
          "answer": 2,
          "explanation": "Theo định lí côsin: a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup> − 2bc·cos A. Đối chiếu với giả thiết suy ra −2bc·cos A = bc ⇒ cos A = −1/2 ⇒ A = 120°."
        }
      ]
    },
    {
      "unitId": "U-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Giới hạn và hàm số liên tục",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-069",
          "number": 69,
          "difficulty": 2,
          "prompt": "Cho hàm số f(x) xác định bởi f(x) = [√(x + 3) − 2] / (x − 1) khi x ≠ 1 và f(1) = 2m − 3/4, với m là tham số thực. Giá trị của m để hàm số liên tục tại x<sub>0</sub> = 1 là:",
          "options": [
            "m = 1/4.",
            "m = 3/4.",
            "m = 1.",
            "m = 1/2."
          ],
          "answer": 3,
          "explanation": "Khử dạng 0/0 bằng nhân liên hợp: lim<sub>x→1</sub> f(x) = lim<sub>x→1</sub> 1 / [√(x + 3) + 2] = 1 / (2 + 2) = 1/4. Để hàm số liên tục tại x<sub>0</sub> = 1 thì 2m − 3/4 = 1/4 ⇔ 2m = 1 ⇔ m = 1/2."
        }
      ]
    },
    {
      "unitId": "U-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Đạo hàm cấp cao & Hàm số mũ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-070",
          "number": 70,
          "difficulty": 3,
          "prompt": "Cho hàm số y = (2x − 1)e<sup>x</sup>. Tập nghiệm của bất phương trình y'' − y' − y > 0 là:",
          "options": [
            "(−∞; 3/2).",
            "(3/2; +∞).",
            "(−∞; 1/2).",
            "(1/2; +∞)."
          ],
          "answer": 0,
          "explanation": "Ta có y' = (2x + 1)e<sup>x</sup> và y'' = (2x + 3)e<sup>x</sup>. Thay vào bất phương trình: y'' − y' − y = [(2x + 3) − (2x + 1) − (2x − 1)]e<sup>x</sup> = (3 − 2x)e<sup>x</sup> > 0. Vì e<sup>x</sup> > 0 với mọi x nên 3 − 2x > 0 ⇔ x < 3/2."
        }
      ]
    },
    {
      "unitId": "U-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Tính chất tích phân",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-071",
          "number": 71,
          "difficulty": 1,
          "prompt": "Cho hàm số f(x) liên tục trên [1; 4] thỏa mãn ∫<sub>1</sub><sup>4</sup> f(x)dx = 6. Giá trị của tích phân I = ∫<sub>1</sub><sup>4</sup> [2f(x) − 3x<sup>2</sup>]dx bằng:",
          "options": [
            "−57.",
            "51.",
            "75.",
            "−51."
          ],
          "answer": 3,
          "explanation": "I = 2∫<sub>1</sub><sup>4</sup> f(x)dx − ∫<sub>1</sub><sup>4</sup> 3x<sup>2</sup>dx = 2·6 − (x<sup>3</sup> |<sub>1</sub><sup>4</sup>) = 12 − (64 − 1) = 12 − 63 = −51."
        }
      ]
    },
    {
      "unitId": "U-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Diện tích hình phẳng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-072",
          "number": 72,
          "difficulty": 3,
          "prompt": "Cho hàm số y = f(x) có đạo hàm f'(x) = 2x − 4 và đồ thị (C) đi qua điểm A(2; −1). Diện tích hình phẳng giới hạn bởi đồ thị (C) và trục hoành bằng:",
          "options": [
            "2/3.",
            "4/3.",
            "8/3.",
            "4."
          ],
          "answer": 1,
          "explanation": "f(x) = ∫(2x − 4)dx = x<sup>2</sup> − 4x + C. Vì f(2) = −1 ⇒ 4 − 8 + C = −1 ⇒ C = 3 ⇒ f(x) = x<sup>2</sup> − 4x + 3. Giao điểm với trục hoành: x = 1 và x = 3. Diện tích S = ∫<sub>1</sub><sup>3</sup> |x<sup>2</sup> − 4x + 3|dx = ∫<sub>1</sub><sup>3</sup> (−x<sup>2</sup> + 4x − 3)dx = 4/3."
        }
      ]
    },
    {
      "unitId": "U-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ bất phương trình bậc nhất hai ẩn - Quy hoạch tuyến tính",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Một xưởng mộc thủ công sản xuất hai mẫu bàn gỗ loại A và loại B. Để hoàn thiện mỗi chiếc bàn loại A cần 2 giờ chạy máy và 1 kg gỗ; để hoàn thiện mỗi chiếc bàn loại B cần 1 giờ chạy máy và 2 kg gỗ. Trong một tuần, xưởng có tối đa 24 giờ chạy máy và 30 kg gỗ nguyên liệu.</p>",
      "questions": [
        {
          "id": "VACT27-073",
          "number": 73,
          "difficulty": 1,
          "prompt": "Gọi x là số chiếc bàn loại A và y là số chiếc bàn loại B xưởng sản xuất trong tuần. Hệ bất phương trình biểu diễn đầy đủ các ràng buộc về nguồn lực là:",
          "options": [
            "2x + y ≤ 24; x + 2y ≤ 30; x ≥ 0; y ≥ 0.",
            "2x + y ≤ 30; x + 2y ≤ 24; x ≥ 0; y ≥ 0.",
            "x + 2y ≤ 24; 2x + y ≤ 30; x ≥ 0; y ≥ 0.",
            "2x + 2y ≤ 24; x + y ≤ 30; x ≥ 0; y ≥ 0."
          ],
          "answer": 0,
          "explanation": "Tổng số giờ chạy máy là 2x + y ≤ 24; tổng lượng gỗ sử dụng là x + 2y ≤ 30; cùng điều kiện không âm x ≥ 0, y ≥ 0."
        },
        {
          "id": "VACT27-074",
          "number": 74,
          "difficulty": 2,
          "prompt": "Biết lợi nhuận thu được từ mỗi chiếc bàn loại A là 300 nghìn đồng và từ mỗi chiếc bàn loại B là 250 nghìn đồng. Lợi nhuận tối đa (nghìn đồng) xưởng có thể thu được trong tuần là:",
          "options": [
            "3.600.",
            "3.750.",
            "4.800.",
            "5.200."
          ],
          "answer": 2,
          "explanation": "Miền nghiệm là tứ giác có các đỉnh O(0; 0), P(12; 0), Q(0; 15) và giao điểm I(6; 12) của hệ 2x + y = 24 và x + 2y = 30. Tính hàm mục tiêu L = 300x + 250y tại các đỉnh: L(O) = 0; L(P) = 3.600; L(Q) = 3.750; L(I) = 300·6 + 250·12 = 4.800 nghìn đồng."
        }
      ]
    },
    {
      "unitId": "U-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Cấp số cộng & Giới hạn dãy số",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Cho cấp số cộng (u<sub>n</sub>) xác định bởi hệ điều kiện: u<sub>1</sub> + u<sub>4</sub> = 13 và u<sub>2</sub> + u<sub>6</sub> = 22.</p>",
      "questions": [
        {
          "id": "VACT27-075",
          "number": 75,
          "difficulty": 2,
          "prompt": "Công sai d của cấp số cộng (u<sub>n</sub>) bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 1,
          "explanation": "Ta có u<sub>1</sub> + (u<sub>1</sub> + 3d) = 2u<sub>1</sub> + 3d = 13 và (u<sub>1</sub> + d) + (u<sub>1</sub> + 5d) = 2u<sub>1</sub> + 6d = 22. Lấy phương trình sau trừ phương trình đầu được 3d = 9 ⇒ d = 3 (và u<sub>1</sub> = 2)."
        },
        {
          "id": "VACT27-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Giá trị của giới hạn L = lim<sub>n→+∞</sub> (2u<sub>n</sub> + 5) / (3n − 1) bằng:",
          "options": [
            "2/3.",
            "1.",
            "2.",
            "3."
          ],
          "answer": 2,
          "explanation": "Số hạng tổng quát u<sub>n</sub> = u<sub>1</sub> + (n − 1)d = 2 + 3(n − 1) = 3n − 1. Do đó L = lim (6n + 3) / (3n − 1) = 6/3 = 2."
        }
      ]
    },
    {
      "unitId": "U-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ không gian Oxyz",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Trong không gian tọa độ Oxyz, cho điểm A(1; −2; 3) và hai mặt phẳng (P): x − 2y + 2z − 5 = 0, (Q): x + y + z − 2 = 0.</p>",
      "questions": [
        {
          "id": "VACT27-077",
          "number": 77,
          "difficulty": 1,
          "prompt": "Khoảng cách từ điểm A đến mặt phẳng (P) bằng:",
          "options": [
            "1.",
            "2.",
            "3.",
            "6."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức khoảng cách: d(A, (P)) = |1 − 2(−2) + 2(3) − 5| / √(1<sup>2</sup> + (−2)<sup>2</sup> + 2<sup>2</sup>) = |1 + 4 + 6 − 5| / 3 = 6 / 3 = 2."
        },
        {
          "id": "VACT27-078",
          "number": 78,
          "difficulty": 2,
          "prompt": "Phương trình mặt phẳng (R) đi qua điểm A đồng thời vuông góc với cả hai mặt phẳng (P) và (Q) là:",
          "options": [
            "4x − y − 3z + 3 = 0.",
            "4x + y − 3z + 7 = 0.",
            "4x − y + 3z − 15 = 0.",
            "4x − y − 3z − 3 = 0."
          ],
          "answer": 0,
          "explanation": "Vectơ pháp tuyến của (R) là tích có hướng [n<sub>P</sub>, n<sub>Q</sub>] với n<sub>P</sub> = (1; −2; 2), n<sub>Q</sub> = (1; 1; 1) ⇒ [n<sub>P</sub>, n<sub>Q</sub>] = (−4; 1; 3). Chọn n<sub>R</sub> = (4; −1; −3). Mặt phẳng qua A(1; −2; 3) có phương trình 4(x − 1) − 1(y + 2) − 3(z − 3) = 0 ⇔ 4x − y − 3z + 3 = 0."
        }
      ]
    },
    {
      "unitId": "U-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Khảo sát hàm bậc ba",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số y = x<sup>3</sup> − 3x<sup>2</sup> + m (với m là tham số thực).</p>",
      "questions": [
        {
          "id": "VACT27-079",
          "number": 79,
          "difficulty": 2,
          "prompt": "Với m = 5, giá trị lớn nhất của hàm số trên đoạn [−1; 2] bằng:",
          "options": [
            "1.",
            "3.",
            "5.",
            "7."
          ],
          "answer": 2,
          "explanation": "Đạo hàm y' = 3x<sup>2</sup> − 6x = 0 ⇔ x = 0 hoặc x = 2 (đều thuộc [−1; 2]). Tính giá trị: y(−1) = 1, y(0) = 5, y(2) = 1. Vậy giá trị lớn nhất trên [−1; 2] là 5."
        },
        {
          "id": "VACT27-080",
          "number": 80,
          "difficulty": 1,
          "prompt": "Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
          "options": [
            "(−∞; 0).",
            "(0; 2).",
            "(2; +∞).",
            "(−2; 0)."
          ],
          "answer": 1,
          "explanation": "Ta có y' = 3x(x − 2) < 0 ⇔ 0 < x < 2. Vì vậy hàm số nghịch biến trên khoảng (0; 2) với mọi tham số thực m."
        },
        {
          "id": "VACT27-081",
          "number": 81,
          "difficulty": 3,
          "prompt": "Tổng tất cả các giá trị nguyên của tham số m sao cho phương trình x<sup>3</sup> − 3x<sup>2</sup> + m = 0 có 3 nghiệm thực phân biệt bằng:",
          "options": [
            "3.",
            "5.",
            "6.",
            "10."
          ],
          "answer": 2,
          "explanation": "Phương trình tương đương x<sup>3</sup> − 3x<sup>2</sup> = −m. Hàm g(x) = x<sup>3</sup> − 3x<sup>2</sup> có giá trị cực đại g(0) = 0 và cực tiểu g(2) = −4. Để có 3 nghiệm thực phân biệt thì −4 < −m < 0 ⇔ 0 < m < 4. Các giá trị nguyên của m là {1; 2; 3}, có tổng bằng 1 + 2 + 3 = 6."
        }
      ]
    },
    {
      "unitId": "U-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp - Xác suất toàn phần & Công thức Bayes",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Có hai hộp đựng bi giống hệt nhau về kích thước. Hộp I có 8 viên bi gồm 5 bi trắng và 3 bi đen; Hộp II có 10 viên bi gồm 6 bi trắng và 4 bi đen.</p>",
      "questions": [
        {
          "id": "VACT27-082",
          "number": 82,
          "difficulty": 2,
          "prompt": "Từ Hộp I lấy ngẫu nhiên đồng thời 2 viên bi. Xác suất để cả 2 viên bi lấy ra đều là bi trắng bằng:",
          "options": [
            "5/14.",
            "3/14.",
            "5/28.",
            "10/21."
          ],
          "answer": 0,
          "explanation": "Số cách chọn 2 bi từ 8 bi là C(8, 2) = 28. Số cách chọn 2 bi trắng từ 5 bi trắng là C(5, 2) = 10. Xác suất là 10/28 = 5/14."
        },
        {
          "id": "VACT27-083",
          "number": 83,
          "difficulty": 3,
          "prompt": "Chọn ngẫu nhiên một trong hai hộp (khả năng chọn mỗi hộp như nhau), rồi từ hộp đó lấy ngẫu nhiên đồng thời 2 viên bi. Xác suất để lấy được 2 viên bi trắng bằng:",
          "options": [
            "11/28.",
            "29/84.",
            "29/42.",
            "17/42."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức xác suất toàn phần: P(2 trắng) = (1/2)·[C(5,2)/C(8,2)] + (1/2)·[C(6,2)/C(10,2)] = (1/2)·(5/14) + (1/2)·(15/45) = (1/2)·(5/14 + 1/3) = (1/2)·(29/42) = 29/84."
        },
        {
          "id": "VACT27-084",
          "number": 84,
          "difficulty": 4,
          "prompt": "Chọn ngẫu nhiên một trong hai hộp, rồi từ hộp đó lấy ra 1 viên bi. Biết rằng viên bi lấy ra là bi đen, xác suất để hộp được chọn là Hộp II bằng:",
          "options": [
            "15/31.",
            "16/31.",
            "4/7.",
            "1/2."
          ],
          "answer": 1,
          "explanation": "Gọi H<sub>1</sub>, H<sub>2</sub> là biến cố chọn Hộp I, Hộp II; B là biến cố lấy được bi đen. Ta có P(B|H<sub>1</sub>) = 3/8, P(B|H<sub>2</sub>) = 4/10 = 2/5. Theo công thức Bayes: P(H<sub>2</sub>|B) = [(1/2)·(2/5)] / [(1/2)·(3/8) + (1/2)·(2/5)] = (2/5) / (31/40) = 16/31."
        }
      ]
    },
    {
      "unitId": "U-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Trong mặt phẳng tọa độ Oxy, cho tam giác ABC có tọa độ các đỉnh A(1; 0), B(1; 10), C(7; 2).</p>",
      "questions": [
        {
          "id": "VACT27-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Gọi G là trọng tâm của tam giác ABC. Độ dài đoạn thẳng OG bằng:",
          "options": [
            "4.",
            "5.",
            "6.",
            "√17."
          ],
          "answer": 1,
          "explanation": "Tọa độ trọng tâm G = ((1 + 1 + 7)/3 ; (0 + 10 + 2)/3) = (3; 4). Suy ra OG = √(3<sup>2</sup> + 4<sup>2</sup>) = 5."
        },
        {
          "id": "VACT27-086",
          "number": 86,
          "difficulty": 2,
          "prompt": "Gọi M là trung điểm của cạnh AC và N là điểm sao cho tứ giác BMCN là hình bình hành. Tổng hoành độ và tung độ của điểm N bằng:",
          "options": [
            "12.",
            "14.",
            "15.",
            "17."
          ],
          "answer": 2,
          "explanation": "Trung điểm M của AC là M(4; 1). Tứ giác BMCN là hình bình hành ⇔ vectơ BM = vectơ NC ⇒ N = B + C − M = (1 + 7 − 4 ; 10 + 2 − 1) = (4; 11). Vậy x<sub>N</sub> + y<sub>N</sub> = 4 + 11 = 15."
        },
        {
          "id": "VACT27-087",
          "number": 87,
          "difficulty": 4,
          "prompt": "Gọi K là điểm nằm trên đoạn thẳng BC sao cho đường tròn đường kính KB tiếp xúc với trục tung Oy. Tổng hoành độ và tung độ của điểm K bằng:",
          "options": [
            "8.",
            "9.",
            "10.",
            "11."
          ],
          "answer": 2,
          "explanation": "Vectơ BC = (6; −8) có độ dài BC = 10. Điểm K thuộc đoạn BC có dạng K(1 + 6t; 10 − 8t) với t ∈ (0; 1]. Tâm đường tròn đường kính KB là trung điểm I(1 + 3t; 10 − 4t) và bán kính R = KB/2 = 5t. Đường tròn tiếp xúc trục tung Oy (x = 0) ⇔ x<sub>I</sub> = R ⇔ 1 + 3t = 5t ⇔ t = 1/2. Khi đó K(4; 6) ⇒ x<sub>K</sub> + y<sub>K</sub> = 10."
        }
      ]
    },
    {
      "unitId": "U-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian cổ điển",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh a. Cạnh bên SA vuông góc với mặt phẳng đáy (ABCD) và SA = a√2. Gọi M là trung điểm của cạnh BC.</p>",
      "questions": [
        {
          "id": "VACT27-088",
          "number": 88,
          "difficulty": 2,
          "prompt": "Thể tích của khối chóp S.ABM bằng:",
          "options": [
            "(a<sup>3</sup>√2) / 6.",
            "(a<sup>3</sup>√2) / 12.",
            "(a<sup>3</sup>√2) / 4.",
            "(a<sup>3</sup>√2) / 3."
          ],
          "answer": 1,
          "explanation": "Tam giác ABM vuông tại B có AB = a, BM = a/2 ⇒ S<sub>ABM</sub> = (1/2)·a·(a/2) = a<sup>2</sup>/4. Thể tích V<sub>S.ABM</sub> = (1/3)·S<sub>ABM</sub>·SA = (1/3)·(a<sup>2</sup>/4)·a√2 = (a<sup>3</sup>√2)/12."
        },
        {
          "id": "VACT27-089",
          "number": 89,
          "difficulty": 2,
          "prompt": "Diện tích tam giác SBC bằng:",
          "options": [
            "(a<sup>2</sup>√2) / 2.",
            "(a<sup>2</sup>√3) / 2.",
            "a<sup>2</sup>√3.",
            "(a<sup>2</sup>√6) / 2."
          ],
          "answer": 1,
          "explanation": "Vì BC ⊥ AB và BC ⊥ SA nên BC ⊥ (SAB) ⇒ BC ⊥ SB (tam giác SBC vuông tại B). Ta có SB = √(SA<sup>2</sup> + AB<sup>2</sup>) = √(2a<sup>2</sup> + a<sup>2</sup>) = a√3. Do đó S<sub>SBC</sub> = (1/2)·BC·SB = (a<sup>2</sup>√3)/2."
        },
        {
          "id": "VACT27-090",
          "number": 90,
          "difficulty": 3,
          "prompt": "Khoảng cách từ điểm A đến mặt phẳng (SBD) bằng:",
          "options": [
            "(a√10) / 5.",
            "(a√5) / 5.",
            "(a√2) / 2.",
            "(a√6) / 3."
          ],
          "answer": 0,
          "explanation": "Tứ diện A.SBD có 3 cạnh AS, AB, AD đôi một vuông góc tại A. Áp dụng hệ thức khoảng cách từ đỉnh góc tam diện vuông: 1/d<sup>2</sup> = 1/SA<sup>2</sup> + 1/AB<sup>2</sup> + 1/AD<sup>2</sup> = 1/(2a<sup>2</sup>) + 1/a<sup>2</sup> + 1/a<sup>2</sup> = 5/(2a<sup>2</sup>) ⇒ d = a√(2/5) = (a√10)/5."
        }
      ]
    },
    {
      "unitId": "U-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Sắp xếp thứ tự",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Trong một hội thảo công nghệ, ban tổ chức lên lịch trình bày lần lượt 5 tham luận khác nhau theo thứ tự từ vị trí thứ nhất đến vị trí thứ năm: <strong>A</strong> (Trí tuệ nhân tạo), <strong>B</strong> (Chuỗi khối), <strong>C</strong> (Điện toán đám mây), <strong>D</strong> (Khoa học dữ liệu) và <strong>E</strong> (Năng lượng xanh). Lịch trình phải tuân thủ các ràng buộc sau:</p><ul class='list-disc pl-5 space-y-1'><li>Tham luận <strong>A</strong> phải được trình bày trước tham luận <strong>D</strong>.</li><li>Tham luận <strong>B</strong> phải được trình bày trước tham luận <strong>E</strong>.</li><li>Tham luận <strong>C</strong> và tham luận <strong>B</strong> phải được trình bày liền kề nhau.</li></ul>",
      "questions": [
        {
          "id": "VACT27-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Có tối đa bao nhiêu tham luận khác nhau có thể được xếp ở vị trí thứ hai?",
          "options": [
            "2.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 1,
          "explanation": "Kiểm tra từng tham luận ở vị trí 2: (1) B có thể ở vị trí 2 (C–B–A–D–E); (2) C có thể ở vị trí 2 (B–C–A–D–E); (3) D có thể ở vị trí 2 (A–D–B–C–E). A không thể ở vị trí 2 vì vị trí 1 không thể là D (A trước D), không thể là E (B trước E), cũng không thể là B hay C (do B và C phải liền kề nhau). E cũng không thể ở vị trí 2 vì khi đó B phải ở vị trí 1, không còn chỗ liền kề cho C. Vậy có đúng 3 tham luận (B, C, D)."
        },
        {
          "id": "VACT27-092",
          "number": 92,
          "difficulty": 3,
          "prompt": "Nếu tham luận <strong>E</strong> được trình bày trước tham luận <strong>D</strong> thì điều nào sau đây <strong>không thể</strong> đúng?",
          "options": [
            "Tham luận B được trình bày đầu tiên.",
            "Tham luận C được trình bày đầu tiên.",
            "Tham luận E được trình bày ở vị trí thứ ba.",
            "Tham luận D được trình bày ở vị trí thứ tư."
          ],
          "answer": 3,
          "explanation": "Vì B và C đi liền nhau và cả hai đều không thể đứng sau E (nếu E đứng trước C mà B trước E thì B và C bị tách bởi E → vô lý), nên cả B và C phải đứng trước E. Do đó có ít nhất 2 tham luận (B, C) trước E. Nếu E đứng trước D, đồng thời A cũng phải đứng trước D, suy ra cả 4 tham luận (A, B, C, E) đều đứng trước D ⇒ D bắt buộc phải ở vị trí thứ 5, không thể ở vị trí thứ 4."
        },
        {
          "id": "VACT27-093",
          "number": 93,
          "difficulty": 3,
          "prompt": "Nếu tham luận <strong>D</strong> và tham luận <strong>E</strong> không được trình bày liền kề nhau thì điều nào sau đây <strong>có thể</strong> đúng?",
          "options": [
            "Tham luận C được trình bày cuối cùng.",
            "Tham luận D được trình bày ở vị trí thứ tư.",
            "Tham luận A được trình bày ở vị trí thứ ba.",
            "Tham luận E được trình bày ở vị trí thứ ba."
          ],
          "answer": 3,
          "explanation": "Khi D và E không liền kề nhau, chỉ có 4 lịch trình hợp lệ: (A, D, B, C, E), (A, D, C, B, E), (B, C, E, A, D), (C, B, E, A, D). Trong đó E có thể ở vị trí thứ 3 (như B–C–E–A–D); còn C không bao giờ đứng cuối, D chỉ đứng vị trí 2 hoặc 5, và A chỉ đứng vị trí 1 hoặc 4."
        }
      ]
    },
    {
      "unitId": "U-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Chọn nhóm có điều kiện",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Một công ty công nghệ thành lập đội dự án gồm đúng 5 thành viên (trong đó có 1 người làm Đội trưởng) được chọn từ 2 bộ phận: bộ phận Kỹ thuật gồm 5 người (<strong>H, K, L, M, N</strong>) và bộ phận Thiết kế gồm 4 người (<strong>T, U, V, W</strong>). Việc lựa chọn phải thỏa mãn các quy tắc sau:</p><ul class='list-disc pl-5 space-y-1'><li>Mỗi bộ phận phải có ít nhất 2 người được chọn.</li><li>Đội trưởng phải thuộc bộ phận có đúng 2 người trong đội dự án.</li><li>Nếu <strong>H</strong> được chọn thì <strong>T</strong> cũng phải được chọn.</li><li>Nếu <strong>K</strong> được chọn thì <strong>L</strong> cũng phải được chọn.</li><li><strong>M</strong> và <strong>N</strong> hoặc cùng được chọn, hoặc cùng không được chọn.</li><li><strong>N</strong> và <strong>U</strong> không thể cùng được chọn.</li></ul>",
      "questions": [
        {
          "id": "VACT27-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Tổ hợp 5 thành viên nào dưới đây là một đội dự án <strong>hợp lệ</strong>?",
          "options": [
            "H, K, T, V, W.",
            "H, T, U, V, W.",
            "L, M, N, T, V.",
            "M, N, U, V, W."
          ],
          "answer": 2,
          "explanation": "Kiểm tra các phương án: A sai vì có K nhưng thiếu L; B sai vì bộ phận Kỹ thuật chỉ có 1 người (H); D sai vì N và U cùng được chọn. C (L, M, N thuộc Kỹ thuật; T, V thuộc Thiết kế) thỏa mãn toàn bộ 6 quy tắc."
        },
        {
          "id": "VACT27-095",
          "number": 95,
          "difficulty": 3,
          "prompt": "Nếu cả <strong>H</strong> và <strong>L</strong> đều không được chọn thì điều nào sau đây <strong>có thể</strong> đúng?",
          "options": [
            "K được chọn.",
            "U được chọn.",
            "M là Đội trưởng.",
            "T là Đội trưởng."
          ],
          "answer": 2,
          "explanation": "Vì L không được chọn ⇒ K cũng không được chọn. Với H, L, K đều bị loại, bộ phận Kỹ thuật chỉ còn lại đúng 2 người là M và N ⇒ bắt buộc chọn cả M và N. Vì N được chọn nên loại U ⇒ bộ phận Thiết kế bắt buộc chọn đủ 3 người còn lại (T, V, W). Vậy đội duy nhất là {M, N, T, V, W}, trong đó Kỹ thuật có đúng 2 người ⇒ Đội trưởng phải là M hoặc N."
        },
        {
          "id": "VACT27-096",
          "number": 96,
          "difficulty": 4,
          "prompt": "Nếu Đội trưởng là một nhân sự thuộc bộ phận <strong>Thiết kế</strong> thì điều nào sau đây <strong>phải</strong> đúng?",
          "options": [
            "Nếu K được chọn thì T cũng được chọn.",
            "Nếu K được chọn thì V cũng được chọn.",
            "Nếu M được chọn thì H cũng được chọn.",
            "Nếu M được chọn thì T cũng được chọn."
          ],
          "answer": 0,
          "explanation": "Đội trưởng thuộc Thiết kế ⇒ Thiết kế có đúng 2 người và Kỹ thuật phải có đúng 3 người. Nếu K được chọn thì L cũng được chọn (được 2 người Kỹ thuật). Để đủ 3 người Kỹ thuật, không thể chọn thêm M hay N (vì M và N phải đi thành cặp, sẽ thành 4 người) ⇒ bắt buộc phải chọn H. Mà H được chọn kéo theo T phải được chọn. Vậy 'Nếu K được chọn thì T cũng được chọn' luôn đúng."
        }
      ]
    },
    {
      "unitId": "U-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Tăng trưởng & Thị phần",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Bảng sau thống kê thị phần theo số lượng xe điện bán ra của các hãng tại thị trường Z trong năm 2020 và năm 2025. Biết tổng số xe điện tiêu thụ trên toàn thị trường Z năm 2020 là <strong>400.000 chiếc</strong> và năm 2025 là <strong>1.000.000 chiếc</strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng thị phần (%) xe điện của các hãng tại thị trường Z năm 2020 và năm 2025</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Hãng xe</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Thị phần năm 2020 (%)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Thị phần năm 2025 (%)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Hãng Alpha</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">20%</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">28%</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Hãng Beta</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">30%</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">24%</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Hãng Gamma</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">25%</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">30%</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Các hãng khác</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">25%</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">18%</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-097",
          "number": 97,
          "difficulty": 2,
          "prompt": "Số lượng xe điện do <strong>Hãng Alpha</strong> bán ra năm 2025 tăng bao nhiêu phần trăm so với năm 2020?",
          "options": [
            "140%.",
            "200%.",
            "250%.",
            "350%."
          ],
          "answer": 2,
          "explanation": "Sản lượng Alpha năm 2020: 20% × 400.000 = 80.000 chiếc. Sản lượng Alpha năm 2025: 28% × 1.000.000 = 280.000 chiếc. Tỷ lệ tăng = (280.000 − 80.000) / 80.000 × 100% = 250%."
        },
        {
          "id": "VACT27-098",
          "number": 98,
          "difficulty": 3,
          "prompt": "Giả sử số lượng xe điện bán ra của Hãng Alpha tăng theo tốc độ tăng trưởng kép hằng năm (CAGR) không đổi giai đoạn 2020–2025. Biết công thức CAGR = (Giá trị cuối / Giá trị đầu)<sup>1/n</sup> − 1 với n là số năm. Giá trị CAGR của Hãng Alpha xấp xỉ:",
          "options": [
            "24,6%/năm.",
            "28,5%/năm.",
            "32,0%/năm.",
            "50,0%/năm."
          ],
          "answer": 1,
          "explanation": "Với n = 2025 − 2020 = 5 năm: CAGR = (280.000 / 80.000)<sup>1/5</sup> − 1 = (3,5)<sup>0,2</sup> − 1 ≈ 1,2847 − 1 = 28,47%/năm (xấp xỉ 28,5%/năm)."
        },
        {
          "id": "VACT27-099",
          "number": 99,
          "difficulty": 3,
          "prompt": "Giả sử từ năm 2024 đến năm 2025, tổng số xe điện tiêu thụ trên toàn thị trường Z tăng 25%, còn số lượng xe điện do <strong>Hãng Beta</strong> bán ra tăng 20%. Thị phần của Hãng Beta trong năm 2024 bằng:",
          "options": [
            "22,5%.",
            "24,0%.",
            "25,0%.",
            "26,4%."
          ],
          "answer": 2,
          "explanation": "Tổng thị trường năm 2024 = 1.000.000 / 1,25 = 800.000 chiếc. Sản lượng Beta năm 2025 = 24% × 1.000.000 = 240.000 chiếc ⇒ sản lượng Beta năm 2024 = 240.000 / 1,20 = 200.000 chiếc. Thị phần Beta năm 2024 = 200.000 / 800.000 = 25,0%."
        }
      ]
    },
    {
      "unitId": "U-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Thống kê mẫu ghép nhóm",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Khảo sát thời gian tự học trung bình mỗi ngày (tính bằng phút) của 200 học sinh lớp 12 đang ôn thi Đánh giá năng lực thu được bảng tần số ghép nhóm sau:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng tần số ghép nhóm thời gian tự học mỗi ngày (phút) của 200 học sinh lớp 12</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Khoảng thời gian (phút)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Số học sinh (tần số f)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[30; 60)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">14</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[60; 90)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">36</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[90; 120)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">70</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[120; 150)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">54</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[150; 180)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">26</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-100",
          "number": 100,
          "difficulty": 1,
          "prompt": "Nhóm chứa trung vị (M<sub>e</sub>) của mẫu số liệu ghép nhóm trên là:",
          "options": [
            "[60; 90).",
            "[90; 120).",
            "[120; 150).",
            "[150; 180)."
          ],
          "answer": 1,
          "explanation": "Cỡ mẫu N = 200 ⇒ vị trí trung vị là N/2 = 100. Tần số tích lũy lần lượt: 14, 50, 120, 174, 200. Vì 50 < 100 ≤ 120 nên nhóm chứa trung vị là [90; 120)."
        },
        {
          "id": "VACT27-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Ước lượng trung vị M<sub>e</sub> (phút) của thời gian tự học mỗi ngày xấp xỉ bằng:",
          "options": [
            "105,0 phút.",
            "111,4 phút.",
            "115,2 phút.",
            "118,6 phút."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức trung vị mẫu ghép nhóm: M<sub>e</sub> = 90 + [(100 − 50) / 70] × 30 = 90 + 150/7 ≈ 111,43 phút."
        },
        {
          "id": "VACT27-102",
          "number": 102,
          "difficulty": 3,
          "prompt": "Gọi x̄ là số trung bình và s là độ lệch chuẩn của mẫu số liệu ghép nhóm trên. Giá trị (x̄ − s) gần nhất với số nào sau đây?",
          "options": [
            "74,2 phút.",
            "78,3 phút.",
            "82,5 phút.",
            "86,1 phút."
          ],
          "answer": 1,
          "explanation": "Giá trị đại diện các nhóm là 45, 75, 105, 135, 165. Trung bình x̄ = (45·14 + 75·36 + 105·70 + 135·54 + 165·26) / 200 = 22.260 / 200 = 111,3 phút. Độ lệch chuẩn s ≈ 33,0 phút (cả mẫu và tổng thể đều xấp xỉ 32,9–33,0). Suy ra x̄ − s ≈ 111,3 − 33,0 = 78,3 phút."
        }
      ]
    },
    {
      "unitId": "U-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Tính chất dung dịch)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Khi hòa tan một chất tan không bay hơi, không điện li vào dung môi tinh khiết, nhiệt độ đông đặc của dung dịch thu được luôn thấp hơn nhiệt độ đông đặc của dung môi tinh khiết. Độ hạ nhiệt độ đông đặc ΔT<sub>f</sub> (°C) của dung dịch loãng được tính theo công thức:</p><p class='mb-2 text-center font-semibold'>ΔT<sub>f</sub> = K<sub>f</sub> × m</p><p>Trong đó K<sub>f</sub> là hằng số nghiệm đông của dung môi (với nước tinh khiết, K<sub>f</sub> = 1,86 °C·kg/mol và nhiệt độ đông đặc ở áp suất 1 atm là 0 °C); m = n<sub>chất tan</sub> / m<sub>dung môi (kg)</sub> là nồng độ molan (mol/kg). Một kỹ thuật viên hòa tan 18,6 gam ethylene glycol C<sub>2</sub>H<sub>6</sub>O<sub>2</sub> (chất chống đông, không điện li, M = 62 g/mol) vào 250 gam nước thu được dung dịch X.</p>",
      "questions": [
        {
          "id": "VACT27-103",
          "number": 103,
          "difficulty": 2,
          "prompt": "Nhận xét nào sau đây là <strong>sai</strong> về dung dịch X?",
          "options": [
            "Nồng độ molan của dung dịch X là 1,2 mol/kg.",
            "Nhiệt độ đông đặc của dung dịch X ở áp suất 1 atm là −2,232 °C.",
            "Khi hòa tan thêm ethylene glycol vào dung dịch X, nhiệt độ đông đặc của dung dịch sẽ tăng lên.",
            "Dung dịch X đông đặc ở nhiệt độ thấp hơn nước tinh khiết."
          ],
          "answer": 2,
          "explanation": "Ta có n = 18,6 / 62 = 0,3 mol; m = 0,3 / 0,25 = 1,2 mol/kg; ΔT<sub>f</sub> = 1,86 × 1,2 = 2,232 °C ⇒ T<sub>f</sub> = −2,232 °C. Khi tăng thêm lượng chất tan, nồng độ molan m tăng ⇒ ΔT<sub>f</sub> tăng ⇒ nhiệt độ đông đặc càng GIẢM xuống chứ không tăng lên."
        },
        {
          "id": "VACT27-104",
          "number": 104,
          "difficulty": 3,
          "prompt": "Pha bốn dung dịch loãng X<sub>1</sub>, X<sub>2</sub>, X<sub>3</sub>, X<sub>4</sub> bằng cách hòa tan <strong>cùng một khối lượng</strong> các chất tan không điện li lần lượt là: glucose (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, M = 180), fructose (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, M = 180), urea ((NH<sub>2</sub>)<sub>2</sub>CO, M = 60) và saccharose (C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>, M = 342) vào cùng một lượng nước. Gọi T<sub>1</sub>, T<sub>2</sub>, T<sub>3</sub>, T<sub>4</sub> lần lượt là nhiệt độ đông đặc của bốn dung dịch. Thứ tự đúng là:",
          "options": [
            "T<sub>3</sub> < T<sub>1</sub> = T<sub>2</sub> < T<sub>4</sub>.",
            "T<sub>4</sub> < T<sub>1</sub> = T<sub>2</sub> < T<sub>3</sub>.",
            "T<sub>1</sub> = T<sub>2</sub> = T<sub>3</sub> = T<sub>4</sub>.",
            "T<sub>3</sub> < T<sub>4</sub> < T<sub>1</sub> = T<sub>2</sub>."
          ],
          "answer": 0,
          "explanation": "Với cùng khối lượng chất tan và cùng lượng nước, chất có phân tử khối M càng nhỏ thì số mol n càng lớn ⇒ ΔT<sub>f</sub> càng lớn ⇒ nhiệt độ đông đặc T<sub>f</sub> = −ΔT<sub>f</sub> càng THẤP. Vì M(urea) = 60 < M(glucose) = M(fructose) = 180 < M(saccharose) = 342 nên T<sub>3</sub> < T<sub>1</sub> = T<sub>2</sub> < T<sub>4</sub>."
        },
        {
          "id": "VACT27-105",
          "number": 105,
          "difficulty": 2,
          "prompt": "Cần hòa tan bao nhiêu gam glycerol C<sub>3</sub>H<sub>8</sub>O<sub>3</sub> (chất tan không điện li, M = 92 g/mol) vào 250 gam nước để thu được dung dịch có cùng nhiệt độ đông đặc với dung dịch X?",
          "options": [
            "18,6 gam.",
            "23,0 gam.",
            "27,6 gam.",
            "31,0 gam."
          ],
          "answer": 2,
          "explanation": "Cùng lượng dung môi (250 g nước) và cùng là chất không điện li, để có cùng nhiệt độ đông đặc thì số mol chất tan phải bằng nhau: n<sub>glycerol</sub> = n<sub>ethylene glycol</sub> = 0,3 mol ⇒ khối lượng cần dùng = 0,3 × 92 = 27,6 gam."
        }
      ]
    },
    {
      "unitId": "U-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Phóng xạ hạt nhân)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Đồng vị phóng xạ Carbon-14 (<sup>14</sup>C) được tạo ra liên tục ở tầng khí quyển trên cao do tương tác của tia vũ trụ với khí Nitơ và nhanh chóng kết hợp với oxygen tạo thành CO<sub>2</sub>. Thực vật hấp thụ CO<sub>2</sub> khi quang hợp, qua đó đưa <sup>14</sup>C vào chuỗi thức ăn. Khi sinh vật còn sống, quá trình trao đổi chất giữ tỷ lệ <sup>14</sup>C so với tổng lượng carbon trong cơ thể gần như không đổi, ứng với độ phóng xạ riêng khoảng H<sub>0</sub> = 15,3 phân rã/phút trên mỗi gam carbon.</p><p>Khi sinh vật chết đi, sự hấp thụ <sup>14</sup>C dừng lại và lượng <sup>14</sup>C sẵn có bắt đầu phân rã β<sup>−</sup> thành hạt nhân bền <sup>14</sup>N với chu kì bán rã T = 5.730 năm. Độ phóng xạ H tại thời điểm t kể từ lúc sinh vật chết tuân theo định luật phóng xạ: <strong>H(t) = H<sub>0</sub> · 2<sup>−t/T</sup></strong>. Nhờ phương pháp này, các nhà khảo cổ có thể xác định niên đại của mẫu gỗ, xương hoặc vải sợi cổ có tuổi tối đa khoảng 50.000 năm (vượt mốc này, lượng <sup>14</sup>C còn lại quá nhỏ nên sai số đo rất lớn).</p>",
      "questions": [
        {
          "id": "VACT27-106",
          "number": 106,
          "difficulty": 1,
          "prompt": "Phát biểu nào sau đây <strong>đúng</strong> theo nội dung đoạn thông tin trên?",
          "options": [
            "Khi sinh vật chết đi, tốc độ hấp thụ <sup>14</sup>C tăng mạnh nhờ quá trình phân hủy.",
            "Đồng vị <sup>14</sup>C phân rã β<sup>−</sup> tạo thành hạt nhân bền <sup>14</sup>N với chu kì bán rã 5.730 năm.",
            "Phương pháp Carbon-14 có thể xác định chính xác niên đại của hóa thạch khủng long 65 triệu năm tuổi.",
            "Khi sinh vật còn sống, hạt nhân <sup>14</sup>C trong cơ thể hoàn toàn không bị phân rã."
          ],
          "answer": 1,
          "explanation": "Đoạn văn nêu rõ <sup>14</sup>C phân rã β<sup>−</sup> thành <sup>14</sup>N với T = 5.730 năm (B đúng). A sai vì khi chết quá trình hấp thụ dừng lại; C sai vì giới hạn chỉ khoảng 50.000 năm; D sai vì khi sống <sup>14</sup>C vẫn phân rã nhưng được bù liên tục nhờ trao đổi chất."
        },
        {
          "id": "VACT27-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Một mảnh gỗ cổ khai quật tại di chỉ khảo cổ có độ phóng xạ riêng của <sup>14</sup>C đo được là 3,825 phân rã/phút trên mỗi gam carbon. Tuổi ước tính của mảnh gỗ cổ này là:",
          "options": [
            "5.730 năm.",
            "8.595 năm.",
            "11.460 năm.",
            "17.190 năm."
          ],
          "answer": 2,
          "explanation": "Ta có H / H<sub>0</sub> = 3,825 / 15,3 = 1/4 = 2<sup>−2</sup> ⇒ t / T = 2 ⇒ t = 2 × 5.730 = 11.460 năm."
        },
        {
          "id": "VACT27-108",
          "number": 108,
          "difficulty": 3,
          "prompt": "Xét các nhận định sau:<br>(1) Sau 17.190 năm kể từ khi cây bị đốn hạ, lượng <sup>14</sup>C còn lại trong mẫu gỗ bằng 12,5% so với ban đầu.<br>(2) Phương pháp định tuổi bằng <sup>14</sup>C phù hợp nhất với các mẫu vật có nguồn gốc hữu cơ như gỗ, than củi, xương.<br>(3) Độ phóng xạ của một mẫu vật chứa <sup>14</sup>C giảm tuyến tính đều đặn theo thời gian.<br>(4) Có thể dùng <sup>14</sup>C để định tuổi trực tiếp một bức tượng đá granite nguyên khối không dính tạp chất hữu cơ.<br>Các nhận định <strong>đúng</strong> là:",
          "options": [
            "(1) và (2).",
            "(1), (2) và (3).",
            "(2) và (4).",
            "(1) và (4)."
          ],
          "answer": 0,
          "explanation": "(1) Đúng vì 17.190 / 5.730 = 3 chu kì bán rã ⇒ còn lại (1/2)<sup>3</sup> = 1/8 = 12,5%. (2) Đúng vì sinh vật sống mới hấp thụ <sup>14</sup>C từ chuỗi thức ăn/quang hợp. (3) Sai vì độ phóng xạ giảm theo hàm mũ chứ không tuyến tính. (4) Sai vì đá granite vô cơ không tham gia trao đổi carbon sinh học."
        }
      ]
    },
    {
      "unitId": "U-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Thí nghiệm Enzyme)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Một nhóm học sinh tiến hành thí nghiệm khảo sát ảnh hưởng của độ pH đến hoạt tính của enzyme amylase chiết xuất từ nước bọt người trong phản ứng thủy phân tinh bột thành đường maltose. Nhóm chuẩn bị 5 ống nghiệm giống hệt nhau, mỗi ống chứa 5 mL dung dịch tinh bột 1% và 1 mL dung dịch enzyme amylase có cùng nồng độ, sau đó điều chỉnh pH bằng các dung dịch đệm khác nhau và ủ ở nhiệt độ không đổi 37°C trong 10 phút. Thí nghiệm được lặp lại 5 lần độc lập và thu được bảng số liệu sau:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng tốc độ phân giải tinh bột của enzyme amylase theo pH ở 37°C (trung bình ± sai số của 5 lần đo)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Nghiệm thức (NT)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Giá trị pH dung dịch đệm</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Tốc độ phản ứng (mg tinh bột/phút)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">NT 1</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">pH = 3,0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">0,12 ± 0,02</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">NT 2</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">pH = 5,0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">1,45 ± 0,08</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">NT 3</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">pH = 7,0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">3,80 ± 0,09</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">NT 4</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">pH = 8,5</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">2,10 ± 0,15</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">NT 5</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">pH = 10,5</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">0,18 ± 0,03</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-109",
          "number": 109,
          "difficulty": 1,
          "prompt": "Trong điều kiện thí nghiệm trên, enzyme amylase nước bọt hoạt động mạnh nhất ở nghiệm thức nào?",
          "options": [
            "NT 1.",
            "NT 2.",
            "NT 3.",
            "NT 4."
          ],
          "answer": 2,
          "explanation": "Ở NT 3 (pH = 7,0), tốc độ phân giải tinh bột đạt cao nhất là 3,80 ± 0,09 mg/phút — phù hợp với pH tối ưu trung tính của amylase nước bọt."
        },
        {
          "id": "VACT27-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Tại sao trong thí nghiệm trên, nhóm học sinh phải giữ cố định nhiệt độ ở 37°C, thể tích tinh bột và nồng độ enzyme giống hệt nhau ở cả 5 ống nghiệm?",
          "options": [
            "Để rút ngắn thời gian chuẩn bị hóa chất cho thí nghiệm.",
            "Để đảm bảo sự khác biệt về tốc độ phản ứng giữa các ống nghiệm chỉ do biến độc lập là độ pH gây ra.",
            "Vì ở nhiệt độ dưới 37°C tinh bột sẽ bị đông cứng hoàn toàn.",
            "Để làm tăng sai số giữa các lần lặp lại thí nghiệm."
          ],
          "answer": 1,
          "explanation": "Trong thiết kế thí nghiệm khoa học, các yếu tố khác (nhiệt độ, nồng độ cơ chất, nồng độ enzyme) phải được kiểm soát cố định (biến kiểm soát) để cô lập chính xác tác động của biến độc lập đang khảo sát (độ pH)."
        },
        {
          "id": "VACT27-111",
          "number": 111,
          "difficulty": 3,
          "prompt": "Xét các nhận định sau dựa trên kết quả thí nghiệm và kiến thức sinh học:<br>I. Ở môi trường acid mạnh (pH = 3,0) hoặc kiềm mạnh (pH = 10,5), hoạt tính của amylase nước bọt suy giảm nghiêm trọng do cấu trúc không gian của enzyme bị biến đổi.<br>II. Khi thức ăn đi từ khoang miệng xuống dạ dày (nơi dịch vị có pH khoảng 1,5–2,0), amylase nước bọt sẽ tăng tốc độ thủy phân tinh bột mạnh hơn.<br>III. Độ phân tán kết quả giữa 5 lần đo ở NT 4 (±0,15) lớn hơn so với ở NT 3 (±0,09).<br>IV. Nếu đun sôi dung dịch enzyme amylase ở 100°C trong 10 phút trước khi làm thí nghiệm tại pH = 7,0, tốc độ phản ứng sẽ giảm về gần bằng 0.<br>Những nhận định <strong>đúng</strong> là:",
          "options": [
            "I và III.",
            "I, III và IV.",
            "I, II và IV.",
            "II, III và IV."
          ],
          "answer": 1,
          "explanation": "I đúng (pH quá thấp/cao làm biến tính trung tâm hoạt động của enzyme). II sai (môi trường acid mạnh của dạ dày ức chế/bất hoạt amylase nước bọt). III đúng (so trực tiếp sai số ±0,15 > ±0,09 trong bảng). IV đúng (nhiệt độ 100°C làm biến tính không thuận nghịch bản chất protein của enzyme)."
        }
      ]
    },
    {
      "unitId": "U-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Kinh tế & Chuyển dịch năng lượng)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Trong một thập kỷ gần đây, cơ cấu nguồn điện của Việt Nam chứng kiến sự chuyển dịch mạnh mẽ theo hướng giảm dần sự phụ thuộc tuyệt đối vào nhiệt điện than và mở rộng nhanh các nguồn năng lượng tái tạo như điện mặt trời, điện gió trên bờ và gần bờ. Các tỉnh duyên hải Nam Trung Bộ và Tây Nguyên nổi lên thành trung tâm năng lượng tái tạo lớn nhờ sở hữu số giờ nắng trung bình cao (trên 2.000 giờ/năm) và tốc độ gió ổn định theo mùa.</p><p>Tuy nhiên, quá trình chuyển dịch này cũng đặt ra những thách thức lớn về hạ tầng truyền tải và vận hành hệ thống. Công suất phát của điện mặt trời và điện gió biến động mạnh theo thời tiết và thời điểm trong ngày, trong khi các trung tâm phụ tải tiêu thụ điện lớn nhất lại tập trung ở vùng Đông Nam Bộ và Đồng bằng sông Hồng. Khi đường dây truyền tải cao áp chưa theo kịp tốc độ lắp đặt nguồn điện mới, tình trạng nghẽn lưới cục bộ từng buộc nhiều nhà máy năng lượng tái tạo phải cắt giảm công suất phát vào giờ cao điểm bức xạ mặt trời. Vì vậy, nâng cấp lưới điện thông minh, xây dựng thêm các tuyến truyền tải liên vùng và phát triển hệ thống pin lưu trữ năng lượng (BESS) được xem là giải pháp then chốt trong giai đoạn tới.</p>",
      "questions": [
        {
          "id": "VACT27-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Theo đoạn thông tin, lợi thế tự nhiên chủ yếu giúp duyên hải Nam Trung Bộ và Tây Nguyên trở thành trung tâm phát triển điện mặt trời và điện gió là gì?",
          "options": [
            "Có trữ lượng than đá và khí tự nhiên lớn nhất cả nước.",
            "Có số giờ nắng trung bình cao và tốc độ gió ổn định theo mùa.",
            "Tập trung mật độ dân số và khu công nghiệp cao nhất cả nước.",
            "Có hệ thống sông ngòi dày đặc với lưu lượng nước lớn quanh năm."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu rõ hai điều kiện tự nhiên nổi bật của Nam Trung Bộ và Tây Nguyên là số giờ nắng trung bình cao (trên 2.000 giờ/năm) và tốc độ gió ổn định theo mùa."
        },
        {
          "id": "VACT27-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Nguyên nhân nào dẫn đến tình trạng một số nhà máy điện mặt trời phải cắt giảm công suất phát dù bức xạ mặt trời đang cao?",
          "options": [
            "Do sự mất cân đối giữa nơi tập trung nguồn phát với nơi tập trung phụ tải tiêu thụ và hạ tầng truyền tải chưa theo kịp.",
            "Do giá thành sản xuất điện mặt trời cao hơn nhiệt điện than vào buổi trưa.",
            "Do nhu cầu tiêu thụ điện tại Đông Nam Bộ và Đồng bằng sông Hồng giảm mạnh.",
            "Do các tấm pin mặt trời không thể hoạt động khi trời nắng mạnh."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 phân tích rõ sự lệch pha không gian (nguồn phát ở Nam Trung Bộ/Tây Nguyên, phụ tải lớn ở Đông Nam Bộ/ĐB sông Hồng) cộng với đường dây truyền tải chưa kịp mở rộng gây nghẽn lưới cục bộ."
        },
        {
          "id": "VACT27-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Giải pháp nào sau đây giúp khắc phục trực tiếp nhất nhược điểm <strong>biến động công suất theo thời tiết và thời điểm trong ngày</strong> của năng lượng tái tạo?",
          "options": [
            "Chỉ lắp đặt điện mặt trời tại các khu vực nhiều mây.",
            "Phát triển hệ thống pin lưu trữ năng lượng (BESS) kết hợp lưới điện thông minh.",
            "Đóng cửa toàn bộ các nhà máy thủy điện hiện có.",
            "Ngừng mở rộng các đường dây truyền tải điện liên vùng."
          ],
          "answer": 1,
          "explanation": "Hệ thống pin lưu trữ năng lượng (BESS) tích trữ điện dư lúc nắng/gió mạnh để phát bù lúc trời tối hoặc lặng gió, kết hợp lưới điện thông minh giúp ổn định vận hành hệ thống."
        }
      ]
    },
    {
      "unitId": "U-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Hiệp hội ASEAN)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Ngày 8/8/1967, Hiệp hội các quốc gia Đông Nam Á (ASEAN) chính thức được thành lập tại Băng Cốc (Thái Lan) với sự tham gia của 5 nước sáng lập gồm Indonesia, Malaysia, Philippines, Singapore và Thái Lan. Ra đời trong bối cảnh Chiến tranh lạnh diễn biến phức tạp, các nước sáng lập mong muốn tăng cường hợp tác kinh tế, xã hội, văn hóa và hạn chế ảnh hưởng của các cường quốc bên ngoài đối với khu vực.</p><p>Trong thập niên đầu tiên, ASEAN phát triển còn chậm và sự hợp tác khá lỏng lẻo. Bước ngoặt quan trọng diễn ra vào tháng 2/1976 khi các nước ký <em>Hiệp ước Thân thiện và Hợp tác ở Đông Nam Á</em> (Hiệp ước Bali), xác lập các nguyên tắc cơ bản trong quan hệ giữa các nước thành viên như tôn trọng độc lập, chủ quyền, không can thiệp vào công việc nội bộ và giải quyết tranh chấp bằng biện pháp hòa bình. Sau khi Chiến tranh lạnh kết thúc và vấn đề Campuchia được giải quyết (1991), ASEAN mở rộng kết nạp thêm các thành viên mới — trong đó Việt Nam gia nhập ngày 28/7/1995 — từng bước tiến tới xây dựng Cộng đồng ASEAN (chính thức thành lập cuối năm 2015) trên ba trụ cột: Chính trị – An ninh, Kinh tế và Văn hóa – Xã hội.</p>",
      "questions": [
        {
          "id": "VACT27-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Sự kiện nào được đánh giá là bước ngoặt xác lập các nguyên tắc cơ bản trong quan hệ giữa các quốc gia thành viên ASEAN?",
          "options": [
            "Hội nghị thành lập ASEAN tại Băng Cốc năm 1967.",
            "Việc ký kết Hiệp ước Bali tháng 2/1976.",
            "Sự kiện Việt Nam chính thức gia nhập ASEAN năm 1995.",
            "Sự ra đời của Cộng đồng ASEAN cuối năm 2015."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 chỉ rõ: bước ngoặt quan trọng diễn ra tháng 2/1976 với việc ký Hiệp ước Bali, xác lập các nguyên tắc cơ bản trong quan hệ giữa các nước thành viên."
        },
        {
          "id": "VACT27-116",
          "number": 116,
          "difficulty": 2,
          "prompt": "Điều kiện quốc tế và khu vực thuận lợi trực tiếp thúc đẩy ASEAN mở rộng thành viên từ thập niên 1990 là gì?",
          "options": [
            "Sự bùng nổ của Chiến tranh lạnh giữa hai siêu cường Xô – Mỹ.",
            "Chiến tranh lạnh kết thúc và vấn đề Campuchia được giải quyết.",
            "Sự giải thể hoàn toàn các tổ chức kinh tế khu vực trên thế giới.",
            "Tất cả các nước Đông Nam Á đều đạt trình độ công nghiệp phát triển như nhau."
          ],
          "answer": 1,
          "explanation": "Chiến tranh lạnh chấm dứt cùng với việc giải quyết vấn đề Campuchia năm 1991 đã xóa bỏ rào cản đối đầu giữa nhóm nước Đông Dương và nhóm nước ASEAN, mở đường cho quá trình mở rộng ASEAN (Việt Nam gia nhập năm 1995...)."
        },
        {
          "id": "VACT27-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Nhận định nào sau đây phản ánh đúng đặc điểm tổ chức và định hướng phát triển của Cộng đồng ASEAN (từ năm 2015)?",
          "options": [
            "Là một liên minh quân sự chung thay thế hoàn toàn quân đội quốc gia của các nước thành viên.",
            "Chỉ tập trung duy nhất vào hợp tác văn hóa và du lịch, không đề cập đến kinh tế hay an ninh.",
            "Hướng tới sự liên kết toàn diện trên ba trụ cột: Chính trị – An ninh, Kinh tế và Văn hóa – Xã hội trên cơ sở tôn trọng chủ quyền quốc gia.",
            "Chỉ cho phép 5 nước sáng lập ban đầu tham gia điều hành các trụ cột hợp tác."
          ],
          "answer": 2,
          "explanation": "Cộng đồng ASEAN xây dựng trên 3 trụ cột (Chính trị – An ninh, Kinh tế, Văn hóa – Xã hội), không phải liên minh quân sự và luôn giữ nguyên tắc tôn trọng chủ quyền, không can thiệp nội bộ."
        }
      ]
    },
    {
      "unitId": "U-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Chị Mai vừa tốt nghiệp đại học và bắt đầu làm việc tại một công ty thiết kế đồ họa với mức lương khởi điểm 12 triệu đồng/tháng. Chị lập kế hoạch chi tiêu hằng tháng theo nguyên tắc phân bổ: 55% cho nhu cầu thiết yếu (tiền thuê nhà, ăn uống, đi lại), 20% cho học tập nâng cao kỹ năng và dự phòng khẩn cấp, 15% gửi tiết kiệm ngân hàng kỳ hạn 12 tháng với lãi suất danh nghĩa 6%/năm, và 10% cho giải trí cá nhân.</p><p>Cuối năm, báo cáo kinh tế vĩ mô công bố tỷ lệ lạm phát trung bình trong năm là 4%/năm. Đồng thời, chị Mai nhận thêm hợp đồng thiết kế logo tự do ngoài giờ cho một cửa hàng thời trang và hai bên thỏa thuận ký hợp đồng dịch vụ rõ ràng về thời hạn bàn giao, thù lao và quyền sở hữu trí tuệ đối với bản thiết kế sau khi thanh toán. Chị Mai cũng chủ động kê khai và thực hiện đầy đủ nghĩa vụ thuế thu nhập cá nhân đối với khoản thu nhập tăng thêm theo quy định pháp luật.</p>",
      "questions": [
        {
          "id": "VACT27-118",
          "number": 118,
          "difficulty": 2,
          "prompt": "Xét khoản tiền gửi tiết kiệm kỳ hạn 12 tháng của chị Mai (lãi suất danh nghĩa 6%/năm, tỷ lệ lạm phát 4%/năm), nhận định nào sau đây đúng về <strong>lãi suất thực</strong> (sức mua thực tế) của khoản tiền gửi đó?",
          "options": [
            "Lãi suất thực khoảng +2%/năm, sức mua của khoản tiền tiết kiệm vẫn tăng nhẹ.",
            "Lãi suất thực là +10%/năm do cộng gộp lãi suất danh nghĩa và lạm phát.",
            "Lãi suất thực là −2%/năm, sức mua của khoản tiền tiết kiệm bị sụt giảm.",
            "Lạm phát không ảnh hưởng gì đến sức mua của tiền gửi ngân hàng."
          ],
          "answer": 0,
          "explanation": "Lãi suất thực xấp xỉ = Lãi suất danh nghĩa − Tỷ lệ lạm phát = 6% − 4% = +2%/năm (dương), nghĩa là sức mua thực tế của khoản tiết kiệm vẫn tăng khoảng 2%."
        },
        {
          "id": "VACT27-119",
          "number": 119,
          "difficulty": 2,
          "prompt": "Hành động chị Mai lập bảng phân bổ 12 triệu đồng/tháng thành các nhóm chi tiêu thiết yếu, dự phòng, tiết kiệm và giải trí phản ánh nội dung nào trong quản lý tài chính cá nhân?",
          "options": [
            "Đầu tư mạo hiểm toàn bộ thu nhập để tìm kiếm siêu lợi nhuận.",
            "Lập kế hoạch tài chính cá nhân có kiểm soát nhằm cân bằng tiêu dùng hiện tại và an toàn tài chính tương lai.",
            "Cắt giảm hoàn toàn nhu cầu giải trí và học tập để tích trữ tiền mặt.",
            "Sử dụng đòn bẩy tín dụng ngân hàng cho mọi chi tiêu hằng ngày."
          ],
          "answer": 1,
          "explanation": "Việc chia tỷ lệ thu nhập vào các quỹ rõ ràng (thiết yếu, dự phòng/phát triển bản thân, tiết kiệm, giải trí) là nguyên tắc cốt lõi của lập kế hoạch tài chính cá nhân bền vững."
        },
        {
          "id": "VACT27-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Việc chị Mai ký hợp đồng quy định rõ quyền sở hữu trí tuệ và chủ động kê khai nộp thuế thu nhập cá nhân thể hiện điều gì theo pháp luật Việt Nam?",
          "options": [
            "Chỉ là thủ tục hình thức, không có giá trị pháp lý khi xảy ra tranh chấp.",
            "Ý thức bảo vệ quyền lợi hợp pháp của các bên giao kết hợp đồng và tuân thủ đầy đủ nghĩa vụ công dân về nộp thuế.",
            "Người làm công việc tự do ngoài giờ không bắt buộc phải kê khai thuế dù có thu nhập chịu thuế.",
            "Quyền sở hữu trí tuệ chỉ áp dụng cho các công ty lớn, không áp dụng cho cá nhân thiết kế."
          ],
          "answer": 1,
          "explanation": "Hợp đồng dịch vụ ghi rõ điều khoản giúp bảo vệ quyền và lợi ích hợp pháp của cả hai bên (tránh tranh chấp bản quyền, thù lao), còn kê khai nộp thuế thể hiện nghĩa vụ hiến định của công dân."
        }
      ]
    }
  ]
};

  /**
   * Chuyển danh sách Units thành mảng câu hỏi phẳng (120 câu) kèm passage dùng chung cho câu chùm.
   */
  function flattenExamUnits(units) {
    const result = [];
    let runningIndex = 1;
    for (const unit of units) {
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
          options: q.options.slice(),
          answer: q.answer,
          explanation: q.explanation
        });
      }
    }
    return result;
  }

  /**
   * Bốc đề cân bằng theo từng khe kiến thức (Slot-based Balanced Sampling).
   * Khi kho có nhiều bộ đề (nhiều Unit cho cùng một slot), hàm này bốc đúng 1 Unit/slot
   * để đảm bảo 100% các đề sinh ra không bị lệch mảng kiến thức hay mất ngữ liệu câu chùm.
   */
  function buildBalancedExam(customUnits) {
    const pool = Array.isArray(customUnits) && customUnits.length ? customUnits : BANK_DATA.UNITS;
    const bySlot = new Map();
    for (const u of pool) {
      if (!bySlot.has(u.slot)) bySlot.set(u.slot, []);
      bySlot.get(u.slot).push(u);
    }
    const pickedUnits = [];
    for (const bp of BANK_DATA.SLOT_BLUEPRINT) {
      const candidates = bySlot.get(bp.slot) || [];
      if (candidates.length === 0) continue;
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      pickedUnits.push(chosen);
    }
    return {
      meta: BANK_DATA.meta,
      units: pickedUnits,
      questions: flattenExamUnits(pickedUnits)
    };
  }

  global.VACT_QUESTION_BANK_V2 = {
    meta: BANK_DATA.meta,
    SLOT_BLUEPRINT: BANK_DATA.SLOT_BLUEPRINT,
    UNITS: BANK_DATA.UNITS,
    flattenExamUnits: flattenExamUnits,
    buildBalancedExam: buildBalancedExam
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = global.VACT_QUESTION_BANK_V2;
  }
})(typeof window !== "undefined" ? window : globalThis);
