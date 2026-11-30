/*
 * V-ACT 2027 — Verified Question Pack 09 (120 câu mới hoàn toàn, chuẩn phân hóa cao + 2 biểu đồ SVG)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 30 Tiếng Việt (so sánh Ánh trăng & Ngắm trăng) + 30 Tiếng Anh + 30 Toán + 12 Logic/Số liệu (biểu đồ đường SVG & cột chồng 100% SVG) + 18 Suy luận KH.
 * Tự động đăng ký vào window.VACT_QUESTION_PACKS để ghép kho Multi-Pack (nâng tổng kho lên 1.080 câu / 9 bộ gốc độc lập).
 */
(function (global) {
  "use strict";

  const PACK_09 = {
  "packId": "pack-09",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank — Pack 09 (120 câu mới chuẩn phân hóa & 2 biểu đồ SVG)",
    "version": "2.8.0",
    "standard": "V-ACT ĐHQG-HCM 2026-2027 (GDPT 2018)",
    "totalQuestions": 120,
    "durationMinutes": 150,
    "answerDistribution": {
      "A": 30,
      "B": 30,
      "C": 30,
      "D": 30
    },
    "difficultyDistribution": {
      "level1_nhanBiet": 21,
      "level2_thongHieu": 81,
      "level3_vanDung": 18,
      "level4_vanDungCao": 0
    },
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "U9-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ thất ngôn bát cú Đường luật - Kết cấu Đề, Thực, Luận, Kết & Cặp câu đối",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-001",
          "number": 1,
          "difficulty": 3,
          "prompt": "Đọc bài thơ thất ngôn bát cú Đường luật <em>Qua Đèo Ngang</em> của Bà Huyện Thanh Quan:<br><em>(1) Bước tới Đèo Ngang, bóng xế tà,<br>(2) Cỏ cây chen đá, lá chen hoa.<br>(3) Lom khom dưới núi, tiều vài chú,<br>(4) Lác đác bên sông, chợ mấy nhà.<br>(5) Nhớ nước đau lòng, con quốc quốc,<br>(6) Thương nhà mỏi miệng, cái gia gia.<br>(7) Dừng chân đứng lại, trời, non, nước,<br>(8) Một mảnh tình riêng, ta với ta.</em><br>Theo niêm luật chặt chẽ của thể thất ngôn bát cú Đường luật, <strong>hai cặp câu đối chỉnh</strong> nằm ở vị trí nào?",
          "options": [
            "Cặp Luận (5) – (6) và cặp Kết (7) – (8).",
            "Cặp Đề (1) – (2) và cặp Kết (7) – (8).",
            "Cặp Đề (1) – (2) và cặp Thực (3) – (4).",
            "Cặp Thực (3) – (4) và cặp Luận (5) – (6)."
          ],
          "answer": 3,
          "explanation": "Trong thơ thất ngôn bát cú Đường luật (kết cấu Đề – Thực – Luận – Kết), quy định bắt buộc về phép đối áp dụng cho hai câu Thực (3–4: 'Lom khom dưới núi, tiều vài chú' / 'Lác đác bên sông, chợ mấy nhà') và hai câu Luận (5–6: 'Nhớ nước đau lòng, con quốc quốc' / 'Thương nhà mỏi miệng, cái gia gia')."
        }
      ]
    },
    {
      "unitId": "U9-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ trung đại - Thu vịnh (Nguyễn Khuyến)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Thu vịnh</em> của Nguyễn Khuyến, hai câu mở đầu:<br><em>“Trời thu xanh ngắt mấy từng cao,<br>Cần trúc lơ phơ gió hắt hiu.”</em><br>đã phác họa không gian mùa thu đồng bằng Bắc Bộ với đặc trưng thẩm mỹ nổi bật nào?",
          "options": [
            "Cảnh sinh hoạt mùa màng rộn rã tiếng cười nói của nông dân ngày gặt hái.",
            "Không gian ngột ngạt, tù túng, đầy âm thanh ồn ã của phố thị phồn hoa.",
            "Bức tranh thiên nhiên dữ dội, bão tố với những hình ảnh mạnh mẽ, gân guốc.",
            "Không gian cao rộng, thanh sạch, nhẹ nhàng và có chút tiêu sơ, man mác buồn qua sắc xanh sâu thẳm cùng dáng trúc mảnh mai."
          ],
          "answer": 3,
          "explanation": "Sắc 'xanh ngắt mấy từng cao' mở ra chiều sâu vời vợi, còn 'cần trúc lơ phơ gió hắt hiu' gợi nét mảnh mai, thanh tao — toát lên cái hồn dịu nhẹ, trong trẻo đặc trưng của mùa thu làng cảnh Việt Nam."
        }
      ]
    },
    {
      "unitId": "U9-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Truyện thơ dân tộc thiểu số - Tiễn dặn người yêu (Dân tộc Thái)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Trong trích đoạn <em>Lời tiễn dặn</em> (truyện thơ <em>Tiễn dặn người yêu</em> của dân tộc Thái), câu thơ <em>“Không lấy được nhau mùa hạ, ta sẽ lấy nhau mùa đông / Không lấy được nhau thời trẻ, ta sẽ lấy nhau khi goá bụa về già”</em> bộc lộ giá trị tư tưởng sâu sắc nào?",
          "options": [
            "Lời khuyên các cặp đôi không nên kết hôn vào mùa hạ vì thời tiết nóng nực.",
            "Thái độ buông xuôi, chấp nhận chia ly vĩnh viễn ngay từ khi còn trẻ.",
            "Quan niệm coi trọng của cải sính lễ hơn tình cảm chân thành giữa đôi lứa.",
            "Khát vọng tình yêu tự do mãnh liệt, thủy chung son sắt, thách thức mọi rào cản khắc nghiệt của tập tục hôn nhân môn đăng hộ đối."
          ],
          "answer": 3,
          "explanation": "Lời thề nguyền vượt qua bốn mùa và cả tuổi tác thể hiện ý chí bền bỉ, lòng chung thủy tuyệt đối cùng tinh thần phản kháng nhân văn chống lại lễ giáo ép duyên của người dân tộc Thái."
        }
      ]
    },
    {
      "unitId": "U9-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Truyện cổ tích Thạch Sanh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Trong truyện cổ tích <em>Thạch Sanh</em>, hai chi tiết thần kỳ ở phần cuối là <strong>tiếng đàn thần</strong> (khiến quân 18 nước chư hầu bủn rủn xin hàng) và <strong>niêu cơm ăn mãi không hết</strong> thể hiện ước mơ nhân văn cao đẹp nào của nhân dân ta?",
          "options": [
            "Phản ánh thái độ khinh thường và trừng phạt tàn khốc đối với binh lính ngoại bang.",
            "Mong muốn mở rộng chiến tranh xâm chiếm lãnh thổ của tất cả 18 nước chư hầu.",
            "Đề cao tài năng nấu nướng ẩm thực và nghệ thuật chế tác nhạc cụ cung đình.",
            "Ước mơ về công lý, lòng yêu chuộng hòa bình (đánh giặc bằng chính nghĩa – nhân tâm thay vì tàn sát) và tinh thần nhân đạo bao dung đối với kẻ bại trận."
          ],
          "answer": 3,
          "explanation": "Tiếng đàn giải oan, cảm hóa quân giặc không cần đổ máu và niêu cơm đãi quân thua trận là đỉnh cao tinh thần yêu hòa bình, nhân ái và khát vọng 'ở hiền gặp lành' của nhân dân lao động."
        }
      ]
    },
    {
      "unitId": "U9-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Truyện ngắn sau 1975 - Bến quê (Nguyễn Minh Châu)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-005",
          "number": 5,
          "difficulty": 3,
          "prompt": "Trong truyện ngắn <em>Bến quê</em> của Nguyễn Minh Châu, chi tiết nhân vật Nhĩ khi đã liệt giường vào cuối đời mới lần đầu rung động sâu sắc trước vẻ đẹp của bãi bồi bên kia sông Hồng (ngay trước cửa sổ nhà mình) nhưng lại nhờ con trai đi thay và cậu con mải chơi cờ thế bỏ lỡ chuyến đò mang triết lý nhân sinh nào?",
          "options": [
            "Miêu tả thuần túy quá trình bồi tụ phù sa tự nhiên của sông Hồng vào mùa thu.",
            "Phê phán gay gắt thói quen chơi cờ tướng giải trí của thế hệ trẻ hiện đại.",
            "Khẳng định rằng con người không nên đi du lịch hay công tác xa quê hương trong suốt cuộc đời.",
            "Con người trên đường đời thường mải miết chạy theo những điều xa vời mà dễ bỏ qua những giá trị bền vững, thân thuộc ngay bên cạnh; nhận thức sâu sắc đôi khi chỉ đến khi đã muộn màng."
          ],
          "answer": 3,
          "explanation": "Bãi bồi bên kia sông là biểu tượng cho những giá trị bình dị, gần gũi của gia đình và quê hương; sự 'vòng vèo, chùng chình' của cậu con trai lặp lại chính quy luật nghịch lý đời người mà Nhĩ từng trải qua."
        }
      ]
    },
    {
      "unitId": "U9-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Tiểu thuyết sau 1975 - Mùa lá rụng trong vườn (Ma Văn Kháng)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Tiểu thuyết <em>Mùa lá rụng trong vườn</em> (1985) của Ma Văn Kháng giữ vị trí tiêu biểu trong văn học Việt Nam thời kỳ đầu đổi mới nhờ trực diện phản ánh vấn đề xã hội nào?",
          "options": [
            "Bức tranh khoa học viễn tưởng về xã hội đô thị trong thế kỷ XXII.",
            "Diễn biến các chiến dịch quân sự quy mô lớn trên tuyến đường Trường Sơn thời chống Mỹ.",
            "Cuộc sống cơ cực của người nông dân bị áp bức bởi địa chủ thực dân trước năm 1945.",
            "Những rạn nứt, va chạm đạo đức trong một gia đình truyền thống Hà Nội trước làn sóng thực dụng của cơ chế thị trường mới manh nha, qua đó gióng lên tiếng chuông gìn giữ nền nếp nhân văn."
          ],
          "answer": 3,
          "explanation": "Thông qua gia đình ông Bằng và những biến động của các người con (Đông, Lý, Luận, Phượng), Ma Văn Kháng cảnh báo sự lung lay của gia phong trước sức cám dỗ vật chất và khẳng định sức sống của những giá trị đạo đức tốt đẹp."
        }
      ]
    },
    {
      "unitId": "U9-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ chống Mỹ - Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Nét độc đáo mới mẻ nhất trong hình tượng nghệ thuật của <em>Bài thơ về tiểu đội xe không kính</em> (Phạm Tiến Duật) là gì?",
          "options": [
            "Viết theo thể thơ thất ngôn tứ tuyệt với giọng điệu trầm buồn, thương cảm.",
            "Sử dụng bút pháp ước lệ cổ điển tránh hoàn toàn mọi chi tiết hiện thực khốc liệt của chiến tranh.",
            "Tập trung phàn nàn về sự thiếu thốn vật tư kỹ thuật ở tuyến đường vận tải hậu phương.",
            "Đưa hình ảnh những chiếc xe vận tải bị bom giật vỡ kính đầy trần trụi, bụi bặm vào thơ bằng giọng điệu ngang tàng, hóm hỉnh để làm nổi bật bản lĩnh hiên ngang, lạc quan của người lính lái xe Trường Sơn."
          ],
          "answer": 3,
          "explanation": "Phạm Tiến Duật biến cái 'không' (không kính, không đèn, không mui) đầy gian khổ thành cái 'có' kiêu hãnh ('chỉ cần trong xe có một trái tim'), tạo chất thơ trẻ trung, sôi nổi đậm tinh thần tuổi trẻ chống Mỹ."
        }
      ]
    },
    {
      "unitId": "U9-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Truyện ngắn chống Mỹ - Những ngôi sao xa xôi (Lê Minh Khuê)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-008",
          "number": 8,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Những ngôi sao xa xôi</em> (Lê Minh Khuê), việc đặt nhân vật Phương Định — một cô gái Hà Nội hồn nhiên, hay hát, thích ngắm mình trong gương — vào công việc phá bom nổ chậm đầy hiểm nguy trên cao điểm Trường Sơn nhằm làm nổi bật vẻ đẹp nào?",
          "options": [
            "Tính chất nhàn nhã, thơ mộng của công việc trinh sát mặt đường thời chiến.",
            "Sự mâu thuẫn không thể dung hòa khiến Phương Định sớm xin chuyển công tác về hậu phương.",
            "Tâm lý chủ quan, xem nhẹ nguy hiểm của những cô gái trẻ lần đầu ra chiến trường.",
            "Sự thống nhất kỳ diệu giữa tâm hồn nữ tính, trong sáng, giàu mộng mơ với lòng dũng cảm phi thường và tinh thần trách nhiệm cao cả của thế hệ nữ thanh niên xung phong."
          ],
          "answer": 3,
          "explanation": "Lê Minh Khuê khắc họa vẻ đẹp rất đời và rất anh hùng: trên cao điểm đầy bom đạn, ba cô gái (Thao, Nho, Phương Định) vẫn giữ vẹn nguyên sự nhạy cảm, hồn nhiên và tình đồng đội trong trẻo."
        }
      ]
    },
    {
      "unitId": "U9-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ Thiền thời Lý - Cáo tật thị chúng (Mãn Giác thiền sư)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-009",
          "number": 9,
          "difficulty": 3,
          "prompt": "Trong bài kệ <em>Cáo tật thị chúng (Cáo bệnh, bảo mọi người)</em> của Mãn Giác thiền sư, hai câu kết:<br><em>“Chớ bảo xuân tàn hoa rụng hết,<br>Đêm qua sân trước một cành mai.”</em><br>gửi gắm triết lý sống lạc quan sâu sắc nào?",
          "options": [
            "Khuyên mọi người nên trồng thật nhiều cây mai trước sân để thay thế các loài hoa khác.",
            "Khẳng định rằng hoa mai chỉ nở vào đúng ban đêm mùa hạ chứ không bao giờ nở vào mùa xuân.",
            "Bộc lộ nỗi bi quan, sợ hãi tuyệt đối của tác giả trước sự tàn phai của thiên nhiên và tuổi già.",
            "Vượt lên quy luật sinh – lão – bệnh – tử khắc nghiệt, sự sống và cái đẹp chân chính vẫn luôn hồi sinh, bất diệt nếu con người giữ được tâm thế tỉnh thức và niềm tin."
          ],
          "answer": 3,
          "explanation": "Bốn câu đầu thừa nhận quy luật vô thường (xuân đi hoa rụng, đầu bạc), nhưng hai câu kết bừng sáng hình ảnh 'một cành mai' nở giữa đêm xuân tàn — biểu tượng cho sức sống vĩnh hằng và tinh thần tự tại vượt lên mọi biến dịch."
        }
      ]
    },
    {
      "unitId": "U9-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ trung đại - Bánh trôi nước (Hồ Xuân Hương)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Tính <strong>đa nghĩa</strong> đặc sắc của bài thơ <em>Bánh trôi nước</em> (Hồ Xuân Hương) thể hiện trọn vẹn nhất ở hai tầng nghĩa song hành nào?",
          "options": [
            "Nghĩa thực tả cảnh thiên nhiên bốn mùa; nghĩa ẩn dụ khuyên con người sống ẩn dật nơi rừng núi.",
            "Nghĩa thực hướng dẫn nghề làm bánh cổ truyền; nghĩa ẩn dụ phê phán tệ nạn tham nhũng chốn quan trường.",
            "Nghĩa thực miêu tả cảnh sông nước mùa lũ; nghĩa ẩn dụ ca ngợi chiến công chống giặc ngoại xâm.",
            "Nghĩa thực miêu tả hình dáng, cách luộc chiếc bánh trôi dân dã; nghĩa ẩn dụ ngợi ca vẻ đẹp, phẩm hạnh son sắt và cảm thương cho thân phận chìm nổi, phụ thuộc của người phụ nữ xưa."
          ],
          "answer": 3,
          "explanation": "Từ chiếc bánh trắng tròn 'bảy nổi ba chìm', 'rắn nát mặc dầu tay kẻ nặn' mà vẫn 'giữ tấm lòng son', Hồ Xuân Hương gửi trọn niềm trân trọng vẻ đẹp – tiết hạnh và nỗi xót thương số phận người phụ nữ trong xã hội phụ quyền."
        }
      ]
    },
    {
      "unitId": "U9-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Độc thoại nội tâm",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Trong nghệ thuật xây dựng nhân vật văn xuôi hiện đại, thủ pháp <strong>độc thoại nội tâm</strong> mang lại ưu thế nổi bật nào?",
          "options": [
            "Chỉ xuất hiện trong các văn bản hành chính – công vụ và biên bản hội nghị.",
            "Chỉ dùng để ghi lại nguyên văn các cuộc cãi vã công khai giữa nhiều nhân vật cùng lúc.",
            "Giúp nhà văn lược bỏ hoàn toàn phần miêu tả tâm lý để chỉ tập trung vào hành động bên ngoài.",
            "Cho phép tái hiện trực tiếp dòng suy nghĩ, giằng xé, tự vấn thầm kín diễn ra bên trong tâm hồn nhân vật mà không cần nói thành lời với người khác."
          ],
          "answer": 3,
          "explanation": "Độc thoại nội tâm là tiếng nói thầm lặng bên trong nhân vật (không phát ra thành lời giao tiếp ngoài), giúp nhà văn đào sâu những diễn biến tâm lý phức tạp, mâu thuẫn nội tại."
        }
      ]
    },
    {
      "unitId": "U9-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Điểm nhìn trần thuật",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-012",
          "number": 12,
          "difficulty": 2,
          "prompt": "Trong lí luận văn học, sự khác biệt cơ bản giữa <strong>người kể chuyện ngôi thứ ba toàn tri</strong> và <strong>người kể chuyện ngôi thứ nhất (xưng “tôi”)</strong> là gì?",
          "options": [
            "Cả hai ngôi kể đều bắt buộc phải trùng khớp tuyệt đối với cuộc đời thật của nhà văn.",
            "Ngôi thứ ba toàn tri không bao giờ biết suy nghĩ của nhân vật; còn ngôi thứ nhất luôn biết trước tương lai của mọi nhân vật khác.",
            "Ngôi thứ ba toàn tri chỉ được dùng trong thơ lục bát; còn ngôi thứ nhất chỉ được dùng trong kịch cổ điển.",
            "Ngôi thứ ba toàn tri đứng ngoài câu chuyện, có thể thấu suốt suy nghĩ và hành động của nhiều nhân vật ở nhiều không gian; còn ngôi thứ nhất tham gia câu chuyện với góc nhìn chủ quan, chân thực nhưng giới hạn trong trải nghiệm cá nhân."
          ],
          "answer": 3,
          "explanation": "Ngôi thứ ba toàn tri tạo độ bao quát khách quan rộng mở; ngôi thứ nhất ('tôi') tạo sự gần gũi, giàu sắc thái tâm tình, chân thực nhưng bị giới hạn bởi tầm quan sát và nhận thức của nhân vật kể chuyện."
        }
      ]
    },
    {
      "unitId": "U9-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biệt ngữ xã hội & Khẩu ngữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-013",
          "number": 13,
          "difficulty": 2,
          "prompt": "Trong câu giao tiếp đời thường của học sinh: <em>“Hôm nay cả nhóm ôn tập cực căng nhưng đến lúc vào phòng thi lại <strong>trúng tủ</strong> đúng chuyên đề xác suất nên ai cũng mừng rơn.”</em>, cụm từ in đậm <strong>“trúng tủ”</strong> thuộc lớp từ vựng nào xét theo phạm vi sử dụng?",
          "options": [
            "Từ mượn nguyên dạng từ tiếng Anh chuyên ngành công nghệ thông tin.",
            "Thuật ngữ khoa học chuyên ngành của bộ môn toán học đại cương.",
            "Từ ngữ cổ điển Hán Việt chỉ dùng trong văn bản hành chính nhà nước.",
            "Biệt ngữ xã hội (từ ngữ mang sắc thái khẩu ngữ thường dùng trong cộng đồng học sinh, sinh viên để chỉ việc đề thi rơi đúng phần đã ôn kỹ)."
          ],
          "answer": 3,
          "explanation": "'Trúng tủ' (hay 'học tủ', 'cháy giáo án') là biệt ngữ xã hội / khẩu ngữ gắn với cộng đồng học đường, chỉ phù hợp trong giao tiếp thân mật, không dùng trong văn bản khoa học hay hành chính trang trọng."
        }
      ]
    },
    {
      "unitId": "U9-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Cấp độ khái quát nghĩa của từ & Trường từ vựng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-014",
          "number": 14,
          "difficulty": 1,
          "prompt": "Trong nhóm năm từ: <em>“cá chép, cá thu, động vật, cá, cá ngừ”</em>, từ nào có <strong>cấp độ khái quát nghĩa rộng nhất</strong> (bao hàm nghĩa của tất cả các từ còn lại)?",
          "options": [
            "Cá ngừ.",
            "Cá.",
            "Cá chép.",
            "Động vật."
          ],
          "answer": 3,
          "explanation": "Theo hệ thống cấp độ khái quát nghĩa giảm dần: 'động vật' (rộng nhất) → 'cá' (bao hàm các loài cá) → 'cá chép, cá thu, cá ngừ' (hẹp nhất)."
        }
      ]
    },
    {
      "unitId": "U9-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Điển cố & Chiết tự lịch sử ('Đông A')",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-015",
          "number": 15,
          "difficulty": 3,
          "prompt": "Trong văn học và lịch sử Việt Nam, cụm từ <strong>“hào khí Đông A”</strong> được tạo nên bằng lối chiết tự chữ Hán (chữ Đông 東 ghép với chữ A 阿 thành chữ Trần 陳) dùng để tôn vinh triều đại lịch sử nào?",
          "options": [
            "Triều đại nhà Lý.",
            "Triều đại nhà Hồ.",
            "Triều đại nhà Trần (gắn liền với ba lần chiến thắng quân xâm lược Nguyên – Mông).",
            "Triều đại nhà Nguyễn."
          ],
          "answer": 2,
          "explanation": "Lối chiết tự chữ Trần (陳) thành hai bộ Đông (東) và A (阿) tạo nên cách gọi trang trọng 'Đông A' — biểu tượng cho tinh thần quyết chiến, đoàn kết quật cường của quân dân thời nhà Trần."
        }
      ]
    },
    {
      "unitId": "U9-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Điền cặp từ học thuật – thời sự",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Chọn cặp từ thích hợp nhất điền vào hai chỗ trống trong câu sau:<br><em>“Viện nghiên cứu vừa ______ một báo cáo chuyên sâu nhằm ______ mối liên hệ giữa chất lượng giấc ngủ và hiệu suất ghi nhớ của thanh thiếu niên.”</em>",
          "options": [
            "bào chế / bác bỏ.",
            "tuyên án / che giấu.",
            "khởi tố / phỏng đoán.",
            "công bố / làm sáng tỏ."
          ],
          "answer": 3,
          "explanation": "'Công bố báo cáo chuyên sâu' và 'làm sáng tỏ mối liên hệ' là hai kết hợp từ học thuật chuẩn xác và đồng nhất về sắc thái nghĩa."
        }
      ]
    },
    {
      "unitId": "U9-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả bẫy (chí/trí và chuyền/truyền)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-017",
          "number": 17,
          "difficulty": 2,
          "prompt": "Dòng nào sau đây chứa <strong>tất cả các từ viết đúng chính tả</strong> tiếng Việt?",
          "options": [
            "Đắc trí, yên trí, chuyền cành.",
            "Đắc trí, yên chí, truyền cành.",
            "Đắc chí, yên chí, truyền cành.",
            "Đắc chí, yên trí, chuyền cành."
          ],
          "answer": 3,
          "explanation": "Phân biệt chuẩn: 'đắc chí' (chí: ý chí, thỏa chí), 'yên trí' (trí: tâm trí, tin chắc trong đầu), và 'chuyền cành' (chuyền: di chuyển/trao qua tay nhau; khác với 'truyền đạt / truyền thống')."
        }
      ]
    },
    {
      "unitId": "U9-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phá vỡ quy tắc ngôn ngữ (Tách thành phần câu)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-018",
          "number": 18,
          "difficulty": 3,
          "prompt": "Đọc hai câu văn: <em>“Cả đội tuyển đã miệt mài giải bài suốt ba tháng trời không nghỉ một ngày nào. <strong>Chỉ vì một ước mơ duy nhất.</strong>”</em><br>Việc tác giả tách cụm trạng ngữ chỉ mục đích <em>“Chỉ vì một ước mơ duy nhất.”</em> thành một câu độc lập là biểu hiện của thủ pháp nào?",
          "options": [
            "Lỗi lặp nghĩa thừa từ giữa hai câu liên tiếp.",
            "Lỗi thiếu cả chủ ngữ lẫn vị ngữ nghiêm trọng không thể chấp nhận trong văn nghị luận – nghệ thuật.",
            "Lỗi câu mơ hồ về nghĩa do dùng sai cặp quan hệ từ nhượng bộ.",
            "Phá vỡ quy tắc cấu tạo câu thông thường có chủ ý (tách thành phần phụ thành câu riêng) nhằm tạo điểm nhấn xúc cảm, buộc người đọc dừng lại suy ngẫm về động lực cao đẹp."
          ],
          "answer": 3,
          "explanation": "Tách một thành phần phụ (trạng ngữ/định ngữ) sau dấu chấm thành câu độc lập là một trong các hình thức phá vỡ quy tắc ngôn ngữ giàu sức nhấn mạnh về nhịp điệu và cảm xúc."
        }
      ]
    },
    {
      "unitId": "U9-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi dùng từ sai sắc thái nghĩa ('truyền tụng' vs 'truyền tải')",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-019",
          "number": 19,
          "difficulty": 2,
          "prompt": "Câu văn: <em>“Nhờ hạ tầng cáp quang hiện đại, bản tin thời sự buổi tối có thể <strong>truyền tụng</strong> kịp thời các thông tin dự báo thời tiết đến người dân vùng bão.”</em> mắc lỗi nào và cần sửa từ in đậm thành từ nào?",
          "options": [
            "Câu đã dùng từ hoàn toàn chuẩn xác, không cần chỉnh sửa.",
            "Lỗi thiếu chủ ngữ — cần bỏ cụm từ 'Nhờ hạ tầng cáp quang hiện đại'.",
            "Lỗi sai chính tả — sửa 'truyền tụng' thành 'chuyền tụng'.",
            "Lỗi dùng từ sai nghĩa — sửa 'truyền tụng' thành 'truyền tải' (hoặc 'chuyển tải')."
          ],
          "answer": 3,
          "explanation": "'Truyền tụng' nghĩa là lưu truyền rộng rãi trong dân gian qua nhiều đời với thái độ ca ngợi (ví dụ: truyền tụng giai thoại, thơ ca), không dùng cho việc phát sóng tin tức kỹ thuật → sửa thành 'truyền tải'."
        }
      ]
    },
    {
      "unitId": "U9-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ liệt kê tăng tiến",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-020",
          "number": 20,
          "difficulty": 2,
          "prompt": "Trong câu văn: <em>“Cơn gió ban đầu chỉ khẽ lay ngọn cỏ, rồi rít lên qua kẽ lá, gầm gào quật đổ hàng cây ven đường và cuối cùng cuốn phăng cả những mái tôn cũ kỹ.”</em>, biện pháp tu từ nổi bật nào được tác giả sử dụng?",
          "options": [
            "Hoán dụ lấy vật chứa đựng để gọi vật bị chứa đựng.",
            "Nói giảm nói tránh nhằm làm dịu bớt mức độ nghiêm trọng của thiên tai.",
            "Chơi chữ đồng âm để tạo sắc thái hài hước, nhẹ nhàng.",
            "Liệt kê tăng tiến (sắp xếp các biểu hiện theo mức độ dữ dội tăng dần để khắc họa sức tàn phá của cơn bão)."
          ],
          "answer": 3,
          "explanation": "Chuỗi động từ nối tiếp từ nhẹ đến cực mạnh ('khẽ lay' → 'rít lên' → 'gầm gào quật đổ' → 'cuốn phăng') tạo hiệu quả liệt kê tăng tiến đầy kịch tính."
        }
      ]
    },
    {
      "unitId": "U9-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - Số hóa di sản văn hóa bằng công nghệ 3D",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Trải qua hàng thế kỷ dưới tác động của khí hậu nhiệt đới ẩm, thiên tai và đô thị hóa, nhiều công trình kiến trúc cổ, bia đá khắc chữ Hán – Nôm và hiện vật khảo cổ quý giá đang đứng trước nguy cơ xuống cấp, mờ nhòe vĩnh viễn. Trong khi phương pháp bảo tồn vật lý truyền thống đòi hỏi kinh phí trùng tu rất lớn và luôn bị giới hạn bởi không gian trưng bày cố định, sự kết hợp giữa <strong>công nghệ quét laser 3D (LiDAR)</strong> và <strong>ảnh trắc địa độ phân giải cao (photogrammetry)</strong> đang mở ra một kỷ nguyên mới cho ngành bảo tàng học: <strong>bảo tồn di sản số</strong>.</p><p class='mb-2'><strong>(2)</strong> Thay vì tiếp xúc cơ học trực tiếp có thể làm trầy xước bề mặt cổ vật dễ vỡ, thiết bị quét 3D chiếu hàng triệu tia sáng mỗi giây để thu thập “đám mây điểm” chính xác đến từng phần mười milimét. Từ dữ liệu đó, các chuyên gia dựng nên “bản sao số” (digital twin) tái hiện trọn vẹn từng vết chạm khắc, hoa văn gốm hay nét chữ mòn trên văn bia. Khi Nhà thờ Đức Bà Paris gặp hỏa hoạn năm 2019, chính bộ dữ liệu quét laser 3D do sử gia kiến trúc Andrew Tallon thực hiện từ trước đã trở thành bản thiết kế vô giá giúp các nghệ nhân phục dựng vòm mái chính xác gần như nguyên bản.</p><p class='mb-2'><strong>(3)</strong> So với bảo tàng truyền thống nơi du khách chỉ có thể quan sát hiện vật sau lớp tủ kính ở khoảng cách nhất định, bảo tàng ảo và nền tảng thực tế tăng cường (AR/VR) cho phép học sinh, nhà nghiên cứu ở bất kỳ đâu trên thế giới xoay 360 độ, phóng to chi tiết ẩn hoặc “bước vào” không gian di tích đã từng bị thời gian xóa nhòa. Tại Việt Nam, nhiều khu di sản như Hoàng thành Thăng Long, Quần thể di tích Cố đô Huế và Phố cổ Hội An đã bước đầu số hóa hàng nghìn cổ vật và công trình kiến trúc nhằm phục vụ đồng thời công tác lưu trữ khoa học và giáo dục lịch sử trực quan.</p><p><strong>(4)</strong> Tuy nhiên, giới chuyên gia di sản cũng nhấn mạnh rằng bản sao số không bao giờ có thể thay thế hoàn toàn giá trị nguyên gốc của di sản vật lý; đồng thời dữ liệu số cũng cần được sao lưu định kỳ và chuẩn hóa định dạng mở để tránh nguy cơ “lỗi thời công nghệ” sau vài thập kỷ. Bảo tồn vật lý và bảo tồn số vì thế cần song hành như hai cánh tay bổ trợ lẫn nhau.</p>",
      "questions": [
        {
          "id": "VACT27-P9-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (2), ưu thế kỹ thuật nổi bật của thiết bị <strong>quét laser 3D</strong> khi ghi nhận hiện trạng cổ vật dễ vỡ là gì?",
          "options": [
            "Thay thế hoàn toàn vai trò của nghệ nhân trùng tu trong các công trình kiến trúc.",
            "Tự động phủ một lớp sơn hóa học dày lên bề mặt bia đá để ngăn nước mưa.",
            "Làm tăng khối lượng và độ cứng vật lý của các mảnh gốm cổ sau khi quét.",
            "Không cần tiếp xúc cơ học trực tiếp gây trầy xước, nhưng vẫn thu thập dữ liệu bề mặt chính xác đến từng phần mười milimét."
          ],
          "answer": 3,
          "explanation": "Đoạn (2) nêu rõ: không tiếp xúc cơ học trực tiếp (tránh làm trầy xước cổ vật dễ vỡ), chiếu hàng triệu tia sáng/giây để thu đám mây điểm chính xác đến 0,1 mm."
        },
        {
          "id": "VACT27-P9-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Tác giả dẫn sự kiện phục dựng <strong>Nhà thờ Đức Bà Paris sau vụ hỏa hoạn năm 2019</strong> ở đoạn (2) nhằm chứng minh điều gì?",
          "options": [
            "Cho thấy mọi di sản sau khi quét 3D đều không cần trùng tu vật lý nữa.",
            "Chứng minh rằng công nghệ quét laser 3D có thể dập tắt hỏa hoạn tại các di tích lịch sử.",
            "Khẳng định chỉ các công trình kiến trúc châu Âu mới cần áp dụng công nghệ LiDAR.",
            "Giá trị thực tiễn vô giá của dữ liệu bản sao số 3D trong việc hỗ trợ phục dựng chính xác di sản khi gặp biến cố bất ngờ."
          ],
          "answer": 3,
          "explanation": "Dữ liệu quét 3D của Andrew Tallon lưu giữ trước vụ cháy đã trở thành bản thiết kế chuẩn xác giúp phục dựng vòm mái gần như nguyên bản — minh chứng thuyết phục nhất cho giá trị 'bảo hiểm số' của di sản."
        },
        {
          "id": "VACT27-P9-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "Dựa vào đoạn (3), phép <strong>so sánh – đối chiếu</strong> giữa bảo tàng truyền thống và bảo tàng ảo (AR/VR) làm nổi bật ưu điểm tương tác nào của bảo tàng ảo?",
          "options": [
            "Rút ngắn thời gian xây dựng các tòa nhà bảo tàng bằng đá xuống còn một ngày.",
            "Giúp người xem cầm nắm trực tiếp hiện vật khảo cổ bằng tay trần tại nhà.",
            "Xóa bỏ hoàn toàn nhu cầu đến tham quan du lịch tại Huế, Hội An hay Hà Nội.",
            "Cho phép người xem ở bất cứ đâu xoay 360 độ, phóng to chi tiết ẩn và trải nghiệm không gian di tích thay vì chỉ đứng nhìn từ xa qua tủ kính cố định."
          ],
          "answer": 3,
          "explanation": "Đoạn (3) đối chiếu trực tiếp: thay vì chỉ nhìn hiện vật sau lớp kính ở khoảng cách nhất định, bảo tàng ảo cho phép xoay 360°, phóng to chi tiết và 'bước vào' không gian di tích từ xa."
        },
        {
          "id": "VACT27-P9-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Theo đoạn (4), nguy cơ kỹ thuật nào mà các kho dữ liệu di sản số cần đề phòng trong dài hạn?",
          "options": [
            "Nguy cơ khí hậu nhiệt đới ẩm làm mốc các tập tin kỹ thuật số.",
            "Nguy cơ 'lỗi thời công nghệ' sau vài thập kỷ nếu không được sao lưu định kỳ và chuẩn hóa theo định dạng mở.",
            "Nguy cơ du khách làm vỡ kính trưng bày khi sử dụng kính thực tế ảo.",
            "Nguy cơ mất quyền sở hữu tên gọi của các khu di sản vật lý."
          ],
          "answer": 1,
          "explanation": "Đoạn (4) cảnh báo dữ liệu số cần sao lưu định kỳ và chuẩn hóa định dạng mở để tránh 'lỗi thời công nghệ' sau vài thập kỷ."
        },
        {
          "id": "VACT27-P9-025",
          "number": 25,
          "difficulty": 2,
          "prompt": "Thông điệp chốt lại mối quan hệ giữa <strong>bảo tồn vật lý</strong> và <strong>bảo tồn số</strong> ở cuối văn bản là gì?",
          "options": [
            "Bảo tồn số sẽ sớm thay thế hoàn toàn bảo tồn vật lý trong vòng mười năm tới.",
            "Hai phương thức không thay thế nhau mà cần song hành, bổ trợ chặt chẽ để vừa giữ gìn nguyên gốc vừa lan tỏa và lưu giữ bền vững di sản.",
            "Chỉ nên tập trung vào bảo tồn vật lý truyền thống vì bản sao số không có giá trị khoa học.",
            "Bảo tồn số chỉ phục vụ mục đích giải trí thương mại, không hỗ trợ nghiên cứu lịch sử."
          ],
          "answer": 1,
          "explanation": "Câu cuối đoạn (4) khẳng định rõ: bản sao số không thay thế giá trị nguyên gốc; bảo tồn vật lý và bảo tồn số cần song hành như 'hai cánh tay bổ trợ lẫn nhau'."
        }
      ]
    },
    {
      "unitId": "U9-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu so sánh hai văn bản thơ - Hình tượng Vầng trăng (Nguyễn Duy & Hồ Chí Minh)",
      "passage": "<p class='mb-2'><strong>Đọc hai đoạn thơ sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-1'><strong>Đoạn trích 1 (Trích <em>Ánh trăng</em> – Nguyễn Duy):</strong></p><p class='mb-2 italic pl-3 border-l-2 border-slate-300'>Thình lình đèn điện tắt<br>phòng buyn-đinh tối om<br>vội bật tung cửa sổ<br>đột ngột vầng trăng tròn.<br>Ngửa mặt lên nhìn mặt<br>có cái gì rưng rưng<br>như là đồng là bể<br>như là sông là rừng.<br>Trăng cứ tròn vành vạnh<br>kể chi người vô tình<br>ánh trăng im phăng phắc<br>đủ cho ta giật mình.</p><p class='mb-1'><strong>Đoạn trích 2 (<em>Ngắm trăng / Vọng nguyệt</em> – Hồ Chí Minh, bản dịch của Nam Trân):</strong></p><p class='italic pl-3 border-l-2 border-slate-300'>Trong tù không rượu cũng không hoa,<br>Cảnh đẹp đêm nay, khó hững hờ;<br>Người ngắm trăng soi ngoài cửa sổ,<br>Trăng nhòm khe cửa ngắm nhà thơ.</p>",
      "questions": [
        {
          "id": "VACT27-P9-026",
          "number": 26,
          "difficulty": 2,
          "prompt": "Điểm tương đồng giàu ý nghĩa nhất về <strong>hình tượng trung tâm</strong> giữa hai đoạn thơ trên là gì?",
          "options": [
            "Cả hai đều sử dụng thể thơ thất ngôn tứ tuyệt Đường luật với niêm luật cổ điển nghiêm ngặt.",
            "Cả hai đều miêu tả cảnh ngắm trăng trong một đêm hội rước đèn rộn ràng giữa phố thị hiện đại.",
            "Cả hai đều xây dựng hình tượng vầng trăng qua thủ pháp nhân hóa sống động như một người bạn tri kỷ có tâm hồn, đối diện trực tiếp với con người qua khung cửa.",
            "Cả hai đều thể hiện nỗi ân hận, day dứt của nhân vật trữ tình vì đã lãng quên quá khứ."
          ],
          "answer": 2,
          "explanation": "Trong cả hai bài, vầng trăng đều được nhân hóa đầy linh hồn và giao cảm trực tiếp với nhân vật trữ tình qua khung cửa sổ ('Ngửa mặt lên nhìn mặt' ở Nguyễn Duy; 'Trăng nhòm khe cửa ngắm nhà thơ' ở Hồ Chí Minh)."
        },
        {
          "id": "VACT27-P9-027",
          "number": 27,
          "difficulty": 3,
          "prompt": "Điểm khác biệt cốt lõi về <strong>hoàn cảnh sáng tác và thông điệp cảm xúc</strong> mà vầng trăng gợi lên giữa hai đoạn thơ là gì?",
          "options": [
            "Đoạn 1 chỉ miêu tả thiên nhiên thuần túy không gửi gắm triết lý; còn đoạn 2 nhằm phê phán thói quen sống tiện nghi.",
            "Ở đoạn 1, nhân vật trữ tình bị giam cầm trong nhà lao thiếu thốn; ở đoạn 2, nhân vật sống trong căn phòng buyn-đinh đầy ánh đèn điện.",
            "Đoạn 1 hoàn toàn mang giọng điệu vui tươi, hân hoan; còn đoạn 2 thấm đẫm nỗi xót xa, ân hận.",
            "Ở đoạn 1, trăng hiện ra giữa tiện nghi thành phố lúc mất điện để đánh thức lương tâm, nhắc nhở đạo lý 'uống nước nhớ nguồn' trước sự vô tình của con người; ở đoạn 2, trăng hiện ra ngoài song sắt nhà tù làm bừng sáng phong thái ung dung, tinh thần tự do vượt lên cảnh ngộ của người chiến sĩ – thi sĩ."
          ],
          "answer": 3,
          "explanation": "'Ánh trăng' (1978, sau hòa bình) gửi lời tự nhắc thấm thía về lòng thủy chung với quá khứ nghĩa tình; còn 'Ngắm trăng' (1942–1943, trong nhà tù Tưởng Giới Thạch) ngời sáng cuộc 'vượt ngục tinh thần' đầy lạc quan, yêu thiên nhiên của Bác Hồ."
        },
        {
          "id": "VACT27-P9-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Trong đoạn trích 1, cái <strong>“giật mình”</strong> ở câu thơ cuối cùng (<em>“ánh trăng im phăng phắc / đủ cho ta giật mình”</em>) mang ý nghĩa nhân văn sâu sắc nhất là gì?",
          "options": [
            "Sự hoảng sợ vật lý đơn thuần khi căn phòng bỗng nhiên mất điện tối om.",
            "Cái giật mình của lương tâm thức tỉnh, sự tự vấn chân thành khi con người nhận ra sự bạc bẽo, vô tình của mình trước vầng trăng thủy chung, tròn đầy nghĩa tình quá khứ.",
            "Sự ngạc nhiên khi thấy đèn điện đột ngột sáng trở lại trong tòa nhà.",
            "Phản ứng giận dữ của nhân vật trữ tình trước ánh trăng im lặng."
          ],
          "answer": 1,
          "explanation": "Vầng trăng không hề trách móc mà chỉ 'im phăng phắc' nhưng lại có sức lay động dữ dội nhất — đó là cái giật mình tự nhận thức, ăn năn và thức tỉnh đạo lý 'uống nước nhớ nguồn'."
        },
        {
          "id": "VACT27-P9-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Hai câu cuối của đoạn trích 2: <em>“Người ngắm trăng soi ngoài cửa sổ / Trăng nhòm khe cửa ngắm nhà thơ”</em> sử dụng cấu trúc đối xứng kết hợp biện pháp nhân hóa nhằm thể hiện điều gì?",
          "options": [
            "Sự cô đơn tuyệt đối của người tù khi không có rượu và hoa để thưởng trăng.",
            "Bức tường nhà tù ngăn cản hoàn toàn khiến nhà thơ không thể nhìn thấy ánh trăng.",
            "Song sắt nhà tù trở nên vô nghĩa trước sự giao hòa song phương, chủ động và tri âm tri kỷ giữa con người và thiên nhiên.",
            "Khẳng định rằng ánh trăng chỉ chiếu sáng ở bên ngoài chứ không lọt qua được khe cửa."
          ],
          "answer": 2,
          "explanation": "Người chủ động vượt qua song sắt ngắm trăng, trăng cũng vượt qua khe cửa tìm ngắm nhà thơ — cấu trúc đối xứng đặc sắc biến nhà tù khắc nghiệt thành không gian thi ca tự do, hòa hợp."
        },
        {
          "id": "VACT27-P9-030",
          "number": 30,
          "difficulty": 3,
          "prompt": "Trong đoạn trích 1, việc Nguyễn Duy cố ý <strong>không viết hoa chữ cái đầu dòng</strong> ở nhiều câu thơ (<em>phòng buyn-đinh, vội bật tung, đột ngột, kể chi...</em>) là một thủ pháp hình thức tạo hiệu quả gì?",
          "options": [
            "Tạo dòng chảy cảm xúc liền mạch, tự nhiên như lời tâm sự thủ thỉ, tự vấn thầm kín đang cuộn trào liên tục trong nội tâm nhân vật.",
            "Do lỗi in ấn ngẫu nhiên khi bản thảo bài thơ lần đầu được đăng báo năm 1978.",
            "Nhằm tuân thủ quy tắc viết hoa nghiêm ngặt của thể thơ thất ngôn bát cú cổ điển.",
            "Nhằm nhấn mạnh nhịp điệu hành khúc dồn dập, đứt quãng của lời kêu gọi chiến đấu."
          ],
          "answer": 0,
          "explanation": "Việc chỉ viết hoa đầu mỗi khổ thơ (chủ ý phá vỡ quy tắc viết hoa từng dòng thơ) giúp mạch kể – mạch tự sự tâm tình trôi chảy liền lạc, trầm lắng và sâu sắc."
        }
      ]
    },
    {
      "unitId": "U9-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Phrasal Verbs (put forward)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-031",
          "number": 31,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>During the urban transport summit, three graduate architects ______ a bold proposal to convert abandoned railway tracks into elevated bicycle lanes.",
          "options": [
            "washed out",
            "turned away",
            "cut back on",
            "put forward"
          ],
          "answer": 3,
          "explanation": "'put forward a proposal / plan' = đề xuất, đưa ra một kế hoạch/ý tưởng để thảo luận. 'Turn away' (từ chối cho vào), 'cut back on' (cắt giảm), 'wash out' (hủy do mưa)."
        }
      ]
    },
    {
      "unitId": "U9-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Fixed Preposition (compliant with)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-032",
          "number": 32,
          "difficulty": 3,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>All medical devices exported to European clinics must be fully compliant ______ strict electromagnetic safety directives.",
          "options": [
            "to",
            "for",
            "with",
            "of"
          ],
          "answer": 2,
          "explanation": "Cụm tính từ + giới từ học thuật chuẩn: 'be compliant with sth' (tuân thủ đầy đủ quy định/tiêu chuẩn nào đó)."
        }
      ]
    },
    {
      "unitId": "U9-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Quantifiers (None of vs Neither of for 3+ items)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The expedition team tested four different waterproof battery casings in sub-zero conditions, yet ______ of them survived the full seventy-two-hour trial.",
          "options": [
            "neither",
            "none",
            "no",
            "either"
          ],
          "answer": 1,
          "explanation": "Phủ định toàn bộ từ 3 đối tượng trở lên ('four different waterproof battery casings') kèm 'of them' phải dùng 'none' (không dùng 'neither' vốn chỉ dùng cho 2 đối tượng, và 'no' không đi trực tiếp với 'of')."
        }
      ]
    },
    {
      "unitId": "U9-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Preposition + Relative Pronoun (from which)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-034",
          "number": 34,
          "difficulty": 3,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The alpine glacier ______ two major agricultural rivers draw their summer meltwater has shrunk by nearly thirty percent since 1995.",
          "options": [
            "which",
            "from which",
            "that",
            "from that"
          ],
          "answer": 1,
          "explanation": "Cấu trúc gốc là 'draw meltwater FROM the alpine glacier' → khi đưa giới từ lên trước đại từ quan hệ phải dùng 'from which' (không dùng giới từ trước 'that')."
        }
      ]
    },
    {
      "unitId": "U9-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Tense Sequence with 'By the time' (Future)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-035",
          "number": 35,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>By the time the new desalination plant begins full-scale operation next spring, engineers ______ over two hundred kilometers of distribution pipelines.",
          "options": [
            "had laid",
            "will have laid",
            "laid",
            "are laying"
          ],
          "answer": 1,
          "explanation": "Phối thì tương lai chuẩn: 'By the time + S + V(hiện tại đơn chỉ tương lai), S + will have + V3/ed (tương lai hoàn thành)'."
        }
      ]
    },
    {
      "unitId": "U9-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - 'The + Adjective' Plural Agreement",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>In rapidly aging societies, <u>the elderly</u> (A) often <u>requires</u> (B) accessible public transit and barrier-free <u>sidewalks</u> (C) to stay <u>independent</u> (D).",
          "options": [
            "(A) the elderly",
            "(B) requires",
            "(C) sidewalks",
            "(D) independent"
          ],
          "answer": 1,
          "explanation": "Cấu trúc 'the + tính từ' ('the elderly', 'the disabled', 'the unemployed') chỉ cả một nhóm người nên luôn là chủ ngữ số nhiều → sửa 'requires' thành 'require'."
        }
      ]
    },
    {
      "unitId": "U9-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Subject-Verb Agreement (along with)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The lead marine biologist, along with four postdoctoral fellows, <u>have</u> (A) published an <u>extensive</u> (B) atlas of deep-sea hydrothermal <u>vents</u> (C) in the Pacific <u>Ocean</u> (D).",
          "options": [
            "(A) have",
            "(B) extensive",
            "(C) vents",
            "(D) Ocean"
          ],
          "answer": 0,
          "explanation": "Với cụm chen giữa 'S1, along with S2, + V', động từ chia theo chủ ngữ chính S1 ('The lead marine biologist' — số ít) → sửa 'have' thành 'has'."
        }
      ]
    },
    {
      "unitId": "U9-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Demonstrative Reference (that vs those)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-038",
          "number": 38,
          "difficulty": 3,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The battery life of the newest ultra-thin tablet is significantly <u>longer</u> (A) than <u>those</u> (B) of the <u>previous</u> (C) generation released two years <u>ago</u> (D).",
          "options": [
            "(A) longer",
            "(B) those",
            "(C) previous",
            "(D) ago"
          ],
          "answer": 1,
          "explanation": "Đại từ chỉ định thay thế cho danh từ số ít 'The battery life' phải là 'that' ('than that of the previous generation'), không dùng số nhiều 'those'."
        }
      ]
    },
    {
      "unitId": "U9-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Confused Adjectives (historic vs historical)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-039",
          "number": 39,
          "difficulty": 3,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Before writing her novel set in seventeenth-century Hoi An, the author spent three years examining <u>historic</u> (A) shipping logs, maps, and tax <u>records</u> (B) in <u>provincial</u> (C) <u>archives</u> (D).",
          "options": [
            "(A) historic",
            "(B) records",
            "(C) provincial",
            "(D) archives"
          ],
          "answer": 0,
          "explanation": "'historic' mang nghĩa mang tính bước ngoặt, nổi tiếng trong lịch sử ('a historic victory'); còn 'thuộc về lịch sử / tư liệu lịch sử' phải dùng 'historical' ('historical shipping logs, maps, and tax records')."
        }
      ]
    },
    {
      "unitId": "U9-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Adjective after Linking Verb (remain)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Even when the laboratory's main cooling pump shut down <u>unexpectedly</u> (A), the temperature inside the insulated chamber remained <u>remarkably</u> (B) <u>stably</u> (C) for two <u>hours</u> (D).",
          "options": [
            "(A) unexpectedly",
            "(B) remarkably",
            "(C) stably",
            "(D) hours"
          ],
          "answer": 2,
          "explanation": "'remain' là động từ nối (linking verb) nên theo sau phải là tính từ (có thể đứng sau trạng từ chỉ mức độ 'remarkably') → sửa 'stably' thành 'stable'."
        }
      ]
    },
    {
      "unitId": "U9-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Conditional Type 1 Inversion (Should...)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-041",
          "number": 41,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>If any participant experiences technical trouble during the online mock exam, please contact our support desk immediately.</em>",
          "options": [
            "Had any participant experienced technical trouble during the online mock exam, please contact our support desk.",
            "Were any participant to experience technical trouble during the online mock exam, our support desk would have helped.",
            "Should any participant experience technical trouble during the online mock exam, please contact our support desk immediately.",
            "Should any participant experiences technical trouble during the online mock exam, please contact our support desk."
          ],
          "answer": 2,
          "explanation": "Đảo ngữ câu điều kiện loại 1 chuẩn: 'Should + S + V (nguyên mẫu không chia), mệnh đề chính' → 'Should any participant experience...'."
        }
      ]
    },
    {
      "unitId": "U9-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Past Criticism (should have V3)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-042",
          "number": 42,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>It was careless of the construction contractor not to check the drainage pipes before pouring the concrete foundation.</em>",
          "options": [
            "The construction contractor can't have poured the concrete foundation without checking the drainage pipes.",
            "The construction contractor must have checked the drainage pipes before pouring the concrete foundation.",
            "The construction contractor needn't have checked the drainage pipes before pouring the concrete foundation.",
            "The construction contractor should have checked the drainage pipes before pouring the concrete foundation."
          ],
          "answer": 3,
          "explanation": "Phê bình một việc đáng lẽ nên làm trong quá khứ nhưng đã không làm ('It was careless of sb not to V') dùng 'should have + V3/ed'."
        }
      ]
    },
    {
      "unitId": "U9-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech (congratulate sb on V-ing)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>“Congratulations on winning the first prize at the national mathematical modeling contest, Minh!” said the dean.</em>",
          "options": [
            "The dean congratulated Minh on winning the first prize at the national mathematical modeling contest.",
            "The dean congratulated Minh for he won the first prize at the national mathematical modeling contest.",
            "The dean thanked Minh for winning the first prize at the national mathematical modeling contest.",
            "The dean insisted on Minh winning the first prize at the national mathematical modeling contest."
          ],
          "answer": 0,
          "explanation": "Cấu trúc tường thuật lời chúc mừng chuẩn: 'congratulate sb ON + V-ing / N'."
        }
      ]
    },
    {
      "unitId": "U9-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Emphatic Comparison (not nearly as...as)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-044",
          "number": 44,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The newly launched fiber-optic network is far more reliable than the older copper-wire system.</em>",
          "options": [
            "The older copper-wire system is not nearly as reliable as the newly launched fiber-optic network.",
            "The older copper-wire system is almost as reliable as the newly launched fiber-optic network.",
            "The newly launched fiber-optic network is not nearly as reliable as the older copper-wire system.",
            "Both the copper-wire system and the fiber-optic network are equally reliable."
          ],
          "answer": 0,
          "explanation": "'A is far more adj than B' (A vượt trội hơn hẳn B) tương đương 'B is not nearly as adj as A' (B kém xa so với A)."
        }
      ]
    },
    {
      "unitId": "U9-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Causative Structure (get sth done)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>We should ask a licensed electrician to inspect the school auditorium's wiring before the graduation ceremony.</em>",
          "options": [
            "We should get the school auditorium's wiring inspected by a licensed electrician before the graduation ceremony.",
            "We should get a licensed electrician inspected the school auditorium's wiring before the graduation ceremony.",
            "We should inspect the school auditorium's wiring ourselves instead of calling a licensed electrician.",
            "A licensed electrician should get us to inspect the school auditorium's wiring before the ceremony."
          ],
          "answer": 0,
          "explanation": "Thể sai khiến bị động với 'get': 'get + sth + V3/ed (by sb)'."
        }
      ]
    },
    {
      "unitId": "U9-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Biomimicry & Engineering Design",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> Over 3.8 billion years of natural selection, living organisms have evolved extraordinarily efficient solutions to aerodynamics, adhesion, and energy conservation. Rather than inventing mechanical fixes from scratch, a growing field called <strong>biomimicry</strong> studies these time-tested biological strategies and adapts their underlying principles into modern engineering.</p><p class='mb-2'><strong>[2]</strong> One celebrated breakthrough occurred in Japan during the 1990s. When early Shinkansen bullet trains raced out of narrow mountain tunnels at 300 kilometers per hour, compressed air built up in front of their blunt noses and erupted at the tunnel exit with a thunderous sonic boom audible hundreds of meters away. Chief engineer Eiji Nakatsu—an avid birdwatcher—realized that the kingfisher dives from low-density air into dense water at high speed with barely a splash thanks to its sleek, wedge-shaped beak. Redesigning the train's nose cone after the kingfisher's bill eliminated the tunnel boom, cut electricity usage by 15 percent, and boosted cruising speed by 10 percent.</p><p class='mb-2'><strong>[3]</strong> Similar bio-inspired insights are transforming robotics and materials science. Geckos sprint effortlessly across glass ceilings without sticky glue because their toe pads are covered in millions of microscopic hairs that exploit weak intermolecular attractions known as van der Waals forces. Robotics labs have replicated these micro-structures on synthetic pads, allowing robotic grippers to lift delicate silicon wafers and glass panels without leaving chemical residue or requiring suction pumps.</p><p><strong>[4]</strong> Practitioners stress that true biomimicry is not superficial imitation—bolting plastic bird wings onto a machine rarely works. Instead, it requires biologists and engineers to collaborate closely, translating the physical geometry and material mechanics of nature into scalable industrial designs that consume fewer raw materials and less energy.</p>",
      "questions": [
        {
          "id": "VACT27-P9-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the primary topic explored in the passage?",
          "options": [
            "How engineers translate natural biological mechanisms into practical breakthroughs in transport and robotics through biomimicry.",
            "Why birdwatching became a required hobby for Japanese railway engineers in the 1990s.",
            "How geckos hunt insects inside mountain railway tunnels.",
            "Why conventional airplanes consume more electricity than high-speed bullet trains."
          ],
          "answer": 0,
          "explanation": "Bài đọc giới thiệu khoa học phỏng sinh học (biomimicry — đoạn 1), ví dụ tàu Shinkansen lấy cảm hứng từ mỏ chim bói cá (đoạn 2), tay gắp robot mô phỏng chân tắc kè (đoạn 3), và bản chất cộng tác liên ngành của phỏng sinh học (đoạn 4)."
        },
        {
          "id": "VACT27-P9-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "According to paragraph 2, what caused the loud sonic boom when early Shinkansen trains exited narrow tunnels?",
          "options": [
            "Compressed air pushed ahead of the train's blunt nose suddenly erupted upon leaving the tunnel.",
            "Metal wheels scraped loudly against wet railway tracks inside the mountain.",
            "Electrical engines overheated whenever the train slowed down below 300 kilometers per hour.",
            "Flocks of kingfishers collided with the train's front windshield."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 nêu rõ: không khí bị nén phía trước mũi tàu tù đầu phun bật ra tại cửa hầm tạo tiếng nổ siêu thanh vang xa hàng trăm mét."
        },
        {
          "id": "VACT27-P9-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "Besides eliminating the tunnel sonic boom, what two operational improvements resulted from modeling the train's nose after a kingfisher's beak (paragraph 2)?",
          "options": [
            "Lower electricity consumption (down 15 percent) and higher cruising speed (up 10 percent).",
            "Shorter mountain tunnels and cheaper steel manufacturing costs.",
            "Double passenger seating capacity and quieter interior air conditioning.",
            "Complete elimination of railway friction during heavy rainstorms."
          ],
          "answer": 0,
          "explanation": "Câu cuối đoạn 2 nêu trực tiếp: thiết kế mũi tàu hình mỏ chim bói cá giúp xóa tiếng nổ hầm, giảm 15% điện năng tiêu thụ và tăng 10% tốc độ hành trình."
        },
        {
          "id": "VACT27-P9-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "According to paragraph 3, what enables geckos—and gecko-inspired robotic grippers—to cling to smooth glass surfaces?",
          "options": [
            "A strong liquid adhesive secreted from glands on their toes.",
            "Millions of microscopic hair-like structures that harness intermolecular van der Waals forces.",
            "Miniature vacuum suction pumps built into the underside of their feet.",
            "Sharp metallic claws that scratch tiny grooves into glass panels."
          ],
          "answer": 1,
          "explanation": "Đoạn 3 giải thích: bàn chân tắc kè (và đệm tổng hợp phỏng sinh học) có hàng triệu lông siêu nhỏ khai thác lực hút giữa các phân tử (lực van der Waals), không cần keo dính hay bơm hút chân không."
        },
        {
          "id": "VACT27-P9-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "In paragraph 4, the word <strong>superficial</strong> is closest in meaning to ______.",
          "options": [
            "surface-level and lacking deeper understanding",
            "scientifically verified",
            "structurally indestructible",
            "economically profitable"
          ],
          "answer": 0,
          "explanation": "'not superficial imitation—bolting plastic bird wings onto a machine rarely works' → 'superficial' = hời hợt, bề ngoài ('surface-level and lacking deeper understanding')."
        },
        {
          "id": "VACT27-P9-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "Why are gecko-inspired synthetic pads especially valuable for handling silicon wafers in factories (paragraph 3)?",
          "options": [
            "They grip delicate flat objects securely without leaving chemical residue or needing suction pumps.",
            "They heat silicon wafers automatically during assembly.",
            "They are made entirely from natural feathers and glass fibers.",
            "They work exclusively underwater at high speeds."
          ],
          "answer": 0,
          "explanation": "Câu cuối đoạn 3 nêu trực tiếp: đệm tổng hợp cho phép tay gắp robot nâng tấm silicon mỏng và kính mà không để lại cặn hóa chất hay cần máy bơm hút."
        },
        {
          "id": "VACT27-P9-052",
          "number": 52,
          "difficulty": 3,
          "prompt": "According to paragraph 4, what is essential for successful biomimicry in industry?",
          "options": [
            "Close collaboration between biologists and engineers to translate nature's underlying geometry and mechanics into scalable designs.",
            "Copying the exact outward appearance of animals using cheap plastic parts.",
            "Replacing all modern industrial machinery with living organisms.",
            "Focusing exclusively on ocean mammals rather than birds or reptiles."
          ],
          "answer": 0,
          "explanation": "Đoạn 4 chốt lại: phỏng sinh học thực thụ đòi hỏi nhà sinh học và kỹ sư hợp tác chặt chẽ để chuyển hóa hình học vật lý và cơ chế vật liệu tự nhiên thành thiết kế công nghiệp khả thi."
        }
      ]
    },
    {
      "unitId": "U9-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Urban Economics & Future of Work",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> For over a century, the daily rhythm of major metropolitan areas revolved around a single predictable pulse: millions of white-collar employees commuting inward to downtown office towers every Monday through Friday and streaming back to residential suburbs at dusk. The rapid rise of hybrid and remote work in the 2020s has permanently disrupted that pattern, triggering what urban economists call the “donut effect.”</p><p class='mb-2'><strong>[2]</strong> Just like a ring-shaped pastry with a hollow center, many traditional central business districts (CBDs) have experienced falling weekday foot traffic and rising office vacancy rates, while outer residential neighborhoods and mid-sized satellite towns have surged in daytime vitality. Neighborhood cafés, local gyms, and coworking studios that previously stood quiet until 6 p.m. now bustle with laptop-toting residents throughout the workday.</p><p class='mb-2'><strong>[3]</strong> For individual employees, working from home two or three days a week saves an average of 50 to 70 minutes of commuting daily—time frequently reinvested in sleep, family meals, or personal exercise. Employers adopting well-structured hybrid policies also report higher staff retention and access to wider talent pools beyond the immediate commuting radius of headquarters.</p><p class='mb-2'><strong>[4]</strong> Yet the shift also creates acute fiscal and social dilemmas for city planners. Public transit networks funded largely by weekday commuter fares face steep revenue shortfalls, and thousands of small downtown lunch restaurants and dry cleaners have struggled to survive on Tuesday-to-Thursday crowds alone. At the same time, sociologists warn that fully remote newcomers can miss out on spontaneous mentorship and informal hallway conversations that help young professionals build career networks.</p><p class='mb-2'><strong>[5]</strong> Rather than trying to force workers back into rigid five-day office mandates, forward-looking cities are reimagining their downtown cores as vibrant mixed-use districts. Empty aging office blocks are being converted into residential apartments, cultural hubs, and university campuses, ensuring city centers remain lively seven days a week instead of emptying out every weekend.</p><p><strong>[6]</strong> Ultimately, remote work is not spelling the death of cities; it is accelerating a historic redesign from single-purpose commuting hubs into more balanced, human-scaled communities.</p>",
      "questions": [
        {
          "id": "VACT27-P9-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "Which statement best captures the central idea of the passage?",
          "options": [
            "Remote work has caused the irreversible collapse of all modern metropolitan areas.",
            "Hybrid and remote work are reshaping urban geography and economies, creating new benefits and challenges that push downtowns toward mixed-use redesign.",
            "Public transit agencies are earning record profits thanks to increased weekday commuting.",
            "Young professionals build stronger mentorship networks when working exclusively from home."
          ],
          "answer": 1,
          "explanation": "Bài đọc trình bày tác động toàn diện của làm việc từ xa/kết hợp tới đô thị: hiệu ứng 'bánh donut' (đoạn 1–2), lợi ích cho nhân viên/doanh nghiệp (đoạn 3), thách thức ngân sách giao thông/hàng quán trung tâm & cố vấn nghề nghiệp (đoạn 4), và giải pháp chuyển đổi lõi đô thị đa chức năng (đoạn 5–6)."
        },
        {
          "id": "VACT27-P9-054",
          "number": 54,
          "difficulty": 2,
          "prompt": "In paragraphs 1 and 2, what does the term <strong>“donut effect”</strong> describe?",
          "options": [
            "A decline in weekday activity inside traditional downtown cores alongside a boom in daytime vitality across outer residential neighborhoods and satellite towns.",
            "The rapid growth of bakery chains inside central business districts after 6 p.m.",
            "A trend in which suburban residents stop visiting neighborhood cafés and gyms.",
            "The construction of circular high-rise office towers around public parks."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 giải thích rõ phép ví von: lõi trung tâm (CBD) vắng khách và tỷ lệ trống văn phòng tăng (như lỗ rỗng giữa chiếc bánh), trong khi các khu dân cư vòng ngoài và đô thị vệ tinh lại nhộn nhịp hẳn lên vào ban ngày."
        },
        {
          "id": "VACT27-P9-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "According to paragraph 3, what benefits do employers gain from well-structured hybrid work policies?",
          "options": [
            "Higher employee retention and the ability to recruit talent from a broader geographic area.",
            "Complete exemption from municipal property taxes on headquarters buildings.",
            "Guaranteed 70-minute reductions in daily software development times.",
            "Elimination of all office electricity and Internet costs."
          ],
          "answer": 0,
          "explanation": "Câu cuối đoạn 3 nêu trực tiếp: doanh nghiệp áp dụng chính sách hybrid bài bản ghi nhận tỷ lệ giữ chân nhân sự cao hơn và tiếp cận nguồn nhân lực rộng lớn hơn ngoài bán kính đi làm hằng ngày."
        },
        {
          "id": "VACT27-P9-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "According to paragraph 4, what concern do sociologists raise about employees who work <strong>fully remotely</strong> early in their careers?",
          "options": [
            "They spend too much money eating at downtown lunch restaurants.",
            "They may lose opportunities for informal mentorship and spontaneous workplace interactions that build professional networks.",
            "They are forced to commute five days a week on overcrowded public transit.",
            "They have less time for family meals and personal exercise."
          ],
          "answer": 1,
          "explanation": "Câu cuối đoạn 4 chỉ rõ cảnh báo của các nhà xã hội học: nhân sự mới làm việc từ xa hoàn toàn dễ bỏ lỡ cơ hội được kèm cặp tự phát và những cuộc trò chuyện hành lang giúp xây dựng mạng lưới nghề nghiệp."
        },
        {
          "id": "VACT27-P9-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "In paragraph 4, the word <strong>acute</strong> is closest in meaning to ______.",
          "options": [
            "severe and urgent",
            "mild and harmless",
            "purely theoretical",
            "easily forgotten"
          ],
          "answer": 0,
          "explanation": "'creates acute fiscal and social dilemmas' = tạo ra những bài toán tài chính và xã hội gay gắt, cấp bách ('severe and urgent')."
        },
        {
          "id": "VACT27-P9-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "According to paragraph 5, how are forward-looking cities responding to vacant downtown office buildings?",
          "options": [
            "By enforcing strict laws requiring every company to mandate five-day office attendance.",
            "By converting aging office blocks into apartments, cultural venues, and university campuses to create lively seven-day mixed-use districts.",
            "By demolishing all downtown buildings to construct suburban parking lots.",
            "By raising public transit fares sharply on Tuesdays through Thursdays."
          ],
          "answer": 1,
          "explanation": "Đoạn 5 nêu rõ hướng tái thiết chủ động: chuyển đổi các tòa văn phòng cũ bỏ trống thành căn hộ, trung tâm văn hóa và cơ sở đại học để khu trung tâm sống động suốt 7 ngày/tuần."
        },
        {
          "id": "VACT27-P9-059",
          "number": 59,
          "difficulty": 2,
          "prompt": "Why have downtown lunch restaurants and dry cleaners struggled in the hybrid-work era (paragraph 4)?",
          "options": [
            "Because reduced Monday and Friday office attendance leaves them trying to survive mainly on midweek (Tuesday-to-Thursday) foot traffic.",
            "Because city governments banned restaurants from operating in central business districts.",
            "Because neighborhood gyms have taken over all commercial kitchen spaces.",
            "Because remote workers no longer eat lunch during the workday."
          ],
          "answer": 0,
          "explanation": "Đoạn 4 giải thích: hàng quán ăn trưa và tiệm giặt ủi trung tâm chật vật vì lượng khách chỉ tập trung ngắn ngủi từ Thứ Ba đến Thứ Năm thay vì đủ cả 5 ngày."
        },
        {
          "id": "VACT27-P9-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "What is the author's overall tone regarding the future of cities in the final paragraph?",
          "options": [
            "Constructively optimistic, viewing the change as an evolution toward more balanced, livable communities rather than urban decline.",
            "Deeply pessimistic, predicting that downtown neighborhoods will remain permanently deserted.",
            "Sarcastic toward employees who prefer hybrid schedules over five-day commuting.",
            "Indifferent to the fiscal challenges facing public transit networks."
          ],
          "answer": 0,
          "explanation": "Đoạn 6 mang giọng điệu lạc quan mang tính xây dựng: làm việc từ xa không phải 'cái chết của đô thị' mà đang thúc đẩy quá trình tái thiết lịch sử hướng tới cộng đồng cân bằng và nhân bản hơn."
        }
      ]
    },
    {
      "unitId": "U9-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ phương trình bậc nhất ba ẩn (GDPT 2018)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-061",
          "number": 61,
          "difficulty": 2,
          "prompt": "Một tiệm bánh bán ba loại bánh A, B, C với đơn giá lần lượt là x, y, z (nghìn đồng/chiếc). Ba khách hàng mua như sau: khách 1 mua 2 bánh A, 1 bánh B, 1 bánh C hết 110 nghìn đồng; khách 2 mua 1 bánh A, 2 bánh B, 1 bánh C hết 115 nghìn đồng; khách 3 mua 1 bánh A, 1 bánh B, 2 bánh C hết 135 nghìn đồng. Đơn giá của 1 chiếc bánh loại C bằng:",
          "options": [
            "25 nghìn đồng.",
            "35 nghìn đồng.",
            "40 nghìn đồng.",
            "45 nghìn đồng."
          ],
          "answer": 3,
          "explanation": "Lập hệ: 2x + y + z = 110; x + 2y + z = 115; x + y + 2z = 135. Cộng cả 3 phương trình: 4(x + y + z) = 360 ⇒ x + y + z = 90. Lấy phương trình thứ ba trừ đi (x + y + z = 90) thu được z = 135 − 90 = 45 nghìn đồng."
        }
      ]
    },
    {
      "unitId": "U9-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Hàm số mũ - Định luật làm nguội Newton",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Một tách cà phê nóng ở nhiệt độ ban đầu 90°C được đặt trong phòng điều hòa có nhiệt độ không đổi 26°C. Biết nhiệt độ T (°C) của tách cà phê sau t phút tuân theo công thức T(t) = 26 + 64·(1/2)<sup>t/10</sup>. Sau bao nhiêu phút thì nhiệt độ của tách cà phê hạ xuống đúng 34°C?",
          "options": [
            "20 phút.",
            "25 phút.",
            "30 phút.",
            "40 phút."
          ],
          "answer": 2,
          "explanation": "Giải phương trình 26 + 64·(1/2)<sup>t/10</sup> = 34 ⇔ 64·(1/2)<sup>t/10</sup> = 8 ⇔ (1/2)<sup>t/10</sup> = 1/8 = (1/2)<sup>3</sup> ⇔ t/10 = 3 ⇔ t = 30 phút."
        }
      ]
    },
    {
      "unitId": "U9-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình logarit đặt ẩn phụ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-063",
          "number": 63,
          "difficulty": 2,
          "prompt": "Tích tất cả các nghiệm thực của phương trình (log<sub>2</sub> x)<sup>2</sup> − 5log<sub>2</sub> x + 6 = 0 bằng:",
          "options": [
            "6.",
            "12.",
            "32.",
            "64."
          ],
          "answer": 2,
          "explanation": "Điều kiện x > 0. Đặt t = log<sub>2</sub> x ⇒ t<sup>2</sup> − 5t + 6 = 0 ⇔ t = 2 (x = 2<sup>2</sup> = 4) hoặc t = 3 (x = 2<sup>3</sup> = 8). Tích hai nghiệm = 4 × 8 = 32."
        }
      ]
    },
    {
      "unitId": "U9-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp có điều kiện 'ít nhất'",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-064",
          "number": 64,
          "difficulty": 2,
          "prompt": "Một hộp chứa 5 viên bi đỏ và 4 viên bi xanh khác nhau. Có bao nhiêu cách lấy ra đồng thời 3 viên bi sao cho có <strong>ít nhất 2 viên bi đỏ</strong>?",
          "options": [
            "40.",
            "45.",
            "50.",
            "60."
          ],
          "answer": 2,
          "explanation": "Chia 2 trường hợp: (1) 2 đỏ và 1 xanh có C<sub>5</sub><sup>2</sup>·C<sub>4</sub><sup>1</sup> = 10 × 4 = 40 cách; (2) cả 3 đỏ có C<sub>5</sub><sup>3</sup> = 10 cách. Tổng cộng 40 + 10 = 50 cách."
        }
      ]
    },
    {
      "unitId": "U9-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Đồ thị đầy đủ Kn",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-065",
          "number": 65,
          "difficulty": 1,
          "prompt": "Trong một giải cờ vua thi đấu theo thể thức vòng tròn một lượt (mỗi cặp kỳ thủ gặp nhau đúng 1 ván — tương ứng với đồ thị đầy đủ K<sub>n</sub>), ban tổ chức ghi nhận có tổng cộng <strong>45 ván đấu</strong>. Số kỳ thủ n tham gia giải đấu là:",
          "options": [
            "8.",
            "9.",
            "10.",
            "11."
          ],
          "answer": 2,
          "explanation": "Số cạnh của đồ thị đầy đủ K<sub>n</sub> là n(n − 1)/2 = 45 ⇔ n(n − 1) = 90 ⇔ n = 10 kỳ thủ."
        }
      ]
    },
    {
      "unitId": "U9-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lượng giác - Công thức cộng góc",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-066",
          "number": 66,
          "difficulty": 1,
          "prompt": "Cho hai góc nhọn α, β thỏa mãn tan α = 1/2 và tan β = 1/3. Giá trị của tan(α + β) bằng:",
          "options": [
            "5/6.",
            "1.",
            "7/6.",
            "5/3."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức cộng: tan(α + β) = (tan α + tan β) / (1 − tan α · tan β) = (1/2 + 1/3) / (1 − 1/6) = (5/6) / (5/6) = 1."
        }
      ]
    },
    {
      "unitId": "U9-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Tiếp tuyến của đường tròn",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-067",
          "number": 67,
          "difficulty": 2,
          "prompt": "Trong mặt phẳng tọa độ Oxy, phương trình tiếp tuyến của đường tròn (C): (x − 1)<sup>2</sup> + (y + 2)<sup>2</sup> = 25 tại điểm M(4; 2) là:",
          "options": [
            "3x + 4y − 20 = 0.",
            "3x − 4y − 4 = 0.",
            "4x + 3y − 22 = 0.",
            "3x + 4y + 20 = 0."
          ],
          "answer": 0,
          "explanation": "Đường tròn (C) có tâm I(1; −2). Tiếp tuyến tại M(4; 2) nhận vectơ IM = (3; 4) làm vectơ pháp tuyến ⇒ phương trình: 3(x − 4) + 4(y − 2) = 0 ⇔ 3x + 4y − 20 = 0."
        }
      ]
    },
    {
      "unitId": "U9-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Vectơ Oxyz - Góc giữa hai vectơ trong không gian",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-068",
          "number": 68,
          "difficulty": 1,
          "prompt": "Trong không gian tọa độ Oxyz, góc giữa hai vectơ u = (1; 0; −1) và v = (−1; 1; 0) bằng:",
          "options": [
            "30°.",
            "60°.",
            "120°.",
            "150°."
          ],
          "answer": 2,
          "explanation": "Ta có u·v = 1(−1) + 0·1 + (−1)·0 = −1; |u| = √2; |v| = √2 ⇒ cos(u, v) = −1 / (√2 · √2) = −1/2 ⇒ góc bằng 120°."
        }
      ]
    },
    {
      "unitId": "U9-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Khảo sát hàm số - Tổng số tiệm cận của đồ thị chứa căn thức",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-069",
          "number": 69,
          "difficulty": 3,
          "prompt": "Đồ thị của hàm số y = √(x<sup>2</sup> + 3) / (x − 2) có tổng cộng bao nhiêu <strong>đường tiệm cận đứng và tiệm cận ngang</strong>?",
          "options": [
            "1.",
            "2.",
            "3.",
            "4."
          ],
          "answer": 2,
          "explanation": "Mẫu số bằng 0 tại x = 2 (tử số √7 ≠ 0) ⇒ có 1 tiệm cận đứng x = 2. Xét giới hạn vô cực: khi x → +∞ thì y → +1 (tiệm cận ngang y = 1); khi x → −∞ thì √(x<sup>2</sup>) = −x nên y → −1 (tiệm cận ngang y = −1). Tổng cộng có 3 đường tiệm cận."
        }
      ]
    },
    {
      "unitId": "U9-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Lưu lượng nước chảy vào bể",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-070",
          "number": 70,
          "difficulty": 2,
          "prompt": "Nước được bơm vào một bể chứa rỗng với tốc độ chảy thay đổi theo thời gian r(t) = 3t<sup>2</sup> + 4t + 2 (lít/phút). Tổng thể tích nước chảy vào bể trong 5 phút đầu tiên (từ t = 0 đến t = 5) bằng:",
          "options": [
            "150 lít.",
            "175 lít.",
            "185 lít.",
            "195 lít."
          ],
          "answer": 2,
          "explanation": "Tổng thể tích nước V = ∫<sub>0</sub><sup>5</sup> (3t<sup>2</sup> + 4t + 2)dt = (t<sup>3</sup> + 2t<sup>2</sup> + 2t)|<sub>0</sub><sup>5</sup> = 125 + 50 + 10 = 185 lít."
        }
      ]
    },
    {
      "unitId": "U9-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Thể tích vật thể theo diện tích thiết diện S(x)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Một vật thể nằm giữa hai mặt phẳng x = 0 và x = 3. Khi cắt vật thể bởi mặt phẳng vuông góc với trục Ox tại điểm có hoành độ x (0 ≤ x ≤ 3), thiết diện thu được là một hình vuông có cạnh bằng 2√(x + 1). Thể tích của vật thể này bằng:",
          "options": [
            "18.",
            "24.",
            "30.",
            "36."
          ],
          "answer": 2,
          "explanation": "Diện tích thiết diện hình vuông S(x) = [2√(x + 1)]<sup>2</sup> = 4(x + 1). Áp dụng công thức thể tích V = ∫<sub>0</sub><sup>3</sup> 4(x + 1)dx = (2x<sup>2</sup> + 4x)|<sub>0</sub><sup>3</sup> = 18 + 12 = 30."
        }
      ]
    },
    {
      "unitId": "U9-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Tối ưu thời gian di chuyển qua hai môi trường",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P9-072",
          "number": 72,
          "difficulty": 3,
          "prompt": "Một nhân viên cứu hộ đứng tại điểm A trên bờ biển thẳng phát hiện người cần cứu tại điểm B ngoài mặt nước, cách bờ biển một khoảng vuông góc BH = 30 m (với H thuộc bờ biển và AH = 100 m). Nhân viên này chạy dọc bờ biển đến điểm M (nằm giữa A và H) với vận tốc <strong>5 m/s</strong> rồi bơi thẳng từ M đến B với vận tốc <strong>4 m/s</strong>. Để đến chỗ người cần cứu trong <strong>thời gian ngắn nhất</strong>, khoảng cách MH bằng:",
          "options": [
            "30 m.",
            "40 m.",
            "50 m.",
            "60 m."
          ],
          "answer": 1,
          "explanation": "Đặt MH = x (0 ≤ x ≤ 100) ⇒ AM = 100 − x và MB = √(x<sup>2</sup> + 900). Tổng thời gian T(x) = (100 − x)/5 + √(x<sup>2</sup> + 900)/4. Đạo hàm T'(x) = −1/5 + x / [4√(x<sup>2</sup> + 900)] = 0 ⇔ 5x = 4√(x<sup>2</sup> + 900) ⇔ 25x<sup>2</sup> = 16x<sup>2</sup> + 14.400 ⇔ 9x<sup>2</sup> = 14.400 ⇔ x = 40 m (thời gian ngắn nhất 24,5 s)."
        }
      ]
    },
    {
      "unitId": "U9-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Tương giao và tiếp xúc của đồ thị hàm bậc ba",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Cho hàm số bậc ba y = x<sup>3</sup> − 3x<sup>2</sup> + 4 có đồ thị là (C).</p>",
      "questions": [
        {
          "id": "VACT27-P9-073",
          "number": 73,
          "difficulty": 1,
          "prompt": "Số giao điểm phân biệt của đồ thị (C) với trục hoành Ox là:",
          "options": [
            "1.",
            "2.",
            "3.",
            "0."
          ],
          "answer": 1,
          "explanation": "Phương trình hoành độ giao điểm x<sup>3</sup> − 3x<sup>2</sup> + 4 = 0 ⇔ (x + 1)(x − 2)<sup>2</sup> = 0 ⇔ x = −1 hoặc x = 2 (nghiệm kép tiếp xúc). Do đó (C) có đúng 2 giao điểm phân biệt với Ox."
        },
        {
          "id": "VACT27-P9-074",
          "number": 74,
          "difficulty": 2,
          "prompt": "Tổng tất cả các giá trị của tham số m để đường thẳng nằm ngang y = m <strong>tiếp xúc</strong> với đồ thị (C) bằng:",
          "options": [
            "0.",
            "2.",
            "4.",
            "6."
          ],
          "answer": 2,
          "explanation": "Đường thẳng y = m nằm ngang (hệ số góc 0) tiếp xúc với (C) khi đi qua các điểm cực trị của (C). Giải y' = 3x<sup>2</sup> − 6x = 0 ⇔ x = 0 (y = 4) hoặc x = 2 (y = 0) ⇒ m ∈ {0; 4}. Tổng các giá trị m = 0 + 4 = 4."
        }
      ]
    },
    {
      "unitId": "U9-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học Oxyz - Tích có hướng & Khoảng cách hai đường thẳng chéo nhau",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Trong không gian tọa độ Oxyz, cho hai đường thẳng chéo nhau d<sub>1</sub> đi qua M<sub>1</sub>(1; 0; 1) có vectơ chỉ phương u<sub>1</sub> = (1; −1; 0) và d<sub>2</sub> đi qua M<sub>2</sub>(2; 3; 2) có vectơ chỉ phương u<sub>2</sub> = (1; 0; −2).</p>",
      "questions": [
        {
          "id": "VACT27-P9-075",
          "number": 75,
          "difficulty": 2,
          "prompt": "Tọa độ của vectơ tích có hướng [u<sub>1</sub>, u<sub>2</sub>] là:",
          "options": [
            "(2; 2; 1).",
            "(2; −2; 1).",
            "(−2; 2; 1).",
            "(2; 2; −1)."
          ],
          "answer": 0,
          "explanation": "Tính tích có hướng [u<sub>1</sub>, u<sub>2</sub>] = ((−1)(−2) − 0·0; 0·1 − 1(−2); 1·0 − (−1)·1) = (2; 2; 1)."
        },
        {
          "id": "VACT27-P9-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Khoảng cách d(d<sub>1</sub>, d<sub>2</sub>) giữa hai đường thẳng chéo nhau đã cho bằng:",
          "options": [
            "1.",
            "2.",
            "3.",
            "9."
          ],
          "answer": 2,
          "explanation": "Vectơ M<sub>1</sub>M<sub>2</sub> = (1; 3; 1). Áp dụng công thức d(d<sub>1</sub>, d<sub>2</sub>) = |[u<sub>1</sub>, u<sub>2</sub>] · M<sub>1</sub>M<sub>2</sub>| / |[u<sub>1</sub>, u<sub>2</sub>]| = |2·1 + 2·3 + 1·1| / √(2<sup>2</sup> + 2<sup>2</sup> + 1<sup>2</sup>) = 9 / 3 = 3."
        }
      ]
    },
    {
      "unitId": "U9-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Nhị thức Newton - Số hạng không chứa biến x",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Xét khai triển nhị thức Newton của biểu thức (x<sup>2</sup> + 2/x)<sup>6</sup> với x ≠ 0.</p>",
      "questions": [
        {
          "id": "VACT27-P9-077",
          "number": 77,
          "difficulty": 2,
          "prompt": "Số hạng <strong>không chứa x</strong> trong khai triển trên bằng:",
          "options": [
            "60.",
            "160.",
            "240.",
            "480."
          ],
          "answer": 2,
          "explanation": "Số hạng tổng quát C<sub>6</sub><sup>k</sup>·(x<sup>2</sup>)<sup>6−k</sup>·(2/x)<sup>k</sup> = C<sub>6</sub><sup>k</sup>·2<sup>k</sup>·x<sup>12 − 3k</sup>. Để không chứa x cần 12 − 3k = 0 ⇔ k = 4 ⇒ số hạng bằng C<sub>6</sub><sup>4</sup>·2<sup>4</sup> = 15 × 16 = 240."
        },
        {
          "id": "VACT27-P9-078",
          "number": 78,
          "difficulty": 2,
          "prompt": "Hệ số của số hạng chứa <strong>x<sup>6</sup></strong> trong khai triển trên bằng:",
          "options": [
            "30.",
            "60.",
            "120.",
            "160."
          ],
          "answer": 1,
          "explanation": "Để có x<sup>6</sup> cần 12 − 3k = 6 ⇔ k = 2 ⇒ hệ số bằng C<sub>6</sub><sup>2</sup>·2<sup>2</sup> = 15 × 4 = 60."
        }
      ]
    },
    {
      "unitId": "U9-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Hàm phân thức 1/1 - Tâm đối xứng & Khoảng cách tới hai tiệm cận",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số y = (2x + 2) / (x − 1) có đồ thị là (C). Với điểm M bất kỳ thuộc (C), gọi d<sub>1</sub> và d<sub>2</sub> lần lượt là khoảng cách từ M đến đường tiệm cận đứng và đường tiệm cận ngang của (C).</p>",
      "questions": [
        {
          "id": "VACT27-P9-079",
          "number": 79,
          "difficulty": 1,
          "prompt": "Tọa độ tâm đối xứng I của đồ thị (C) là:",
          "options": [
            "I(1; 2).",
            "I(2; 1).",
            "I(−1; 2).",
            "I(1; −2)."
          ],
          "answer": 0,
          "explanation": "Đồ thị (C) có tiệm cận đứng x = 1 và tiệm cận ngang y = 2 ⇒ tâm đối xứng là giao điểm hai tiệm cận I(1; 2)."
        },
        {
          "id": "VACT27-P9-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Với mọi điểm M thuộc (C), tích hai khoảng cách d<sub>1</sub> · d<sub>2</sub> luôn bằng một hằng số không đổi. Hằng số đó bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "6."
          ],
          "answer": 2,
          "explanation": "Viết lại y = 2 + 4/(x − 1) ⇒ y − 2 = 4/(x − 1). Khi đó d<sub>1</sub> = |x − 1| và d<sub>2</sub> = |y − 2| ⇒ d<sub>1</sub>·d<sub>2</sub> = |x − 1|·|4/(x − 1)| = 4."
        },
        {
          "id": "VACT27-P9-081",
          "number": 81,
          "difficulty": 2,
          "prompt": "Giá trị nhỏ nhất của tổng khoảng cách d<sub>1</sub> + d<sub>2</sub> khi M di chuyển trên đồ thị (C) bằng:",
          "options": [
            "2.",
            "2√2.",
            "4.",
            "8."
          ],
          "answer": 2,
          "explanation": "Áp dụng bất đẳng thức AM–GM (Cô-si) cho hai số dương d<sub>1</sub>, d<sub>2</sub>: d<sub>1</sub> + d<sub>2</sub> ≥ 2√(d<sub>1</sub>·d<sub>2</sub>) = 2√4 = 4 (đạt dấu bằng khi d<sub>1</sub> = d<sub>2</sub> = 2, tức x = 3 hoặc x = −1)."
        }
      ]
    },
    {
      "unitId": "U9-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Biến ngẫu nhiên rời rạc & Kỳ vọng toán học (GDPT 2018)",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Một hãng công nghệ bán gói bảo hành mở rộng 1 năm cho máy tính xách tay với mức phí <strong>500 nghìn đồng/gói</strong>. Thống kê nhiều năm cho thấy xác suất chi trả bảo hành trong năm của mỗi gói như sau: <strong>85%</strong> máy không gặp lỗi nặng (chi trả 0 nghìn đồng); <strong>12%</strong> máy cần sửa chữa linh kiện nhỏ (chi trả <strong>1.500 nghìn đồng</strong>); và <strong>3%</strong> máy cần thay bo mạch chủ (chi trả <strong>6.000 nghìn đồng</strong>). Gọi biến ngẫu nhiên rời rạc X là số tiền hãng phải chi trả (nghìn đồng) cho một gói bảo hành.</p>",
      "questions": [
        {
          "id": "VACT27-P9-082",
          "number": 82,
          "difficulty": 2,
          "prompt": "Kỳ vọng toán học E(X) — tức chi phí chi trả trung bình của hãng cho mỗi gói bảo hành — bằng:",
          "options": [
            "300 nghìn đồng.",
            "340 nghìn đồng.",
            "360 nghìn đồng.",
            "420 nghìn đồng."
          ],
          "answer": 2,
          "explanation": "E(X) = 0,85×0 + 0,12×1.500 + 0,03×6.000 = 0 + 180 + 180 = 360 nghìn đồng."
        },
        {
          "id": "VACT27-P9-083",
          "number": 83,
          "difficulty": 1,
          "prompt": "Lợi nhuận kỳ vọng trung bình hãng thu được trên mỗi gói bảo hành bán ra bằng:",
          "options": [
            "120 nghìn đồng.",
            "140 nghìn đồng.",
            "160 nghìn đồng.",
            "200 nghìn đồng."
          ],
          "answer": 1,
          "explanation": "Lợi nhuận kỳ vọng mỗi gói = Giá bán − Chi phí chi trả kỳ vọng = 500 − 360 = 140 nghìn đồng."
        },
        {
          "id": "VACT27-P9-084",
          "number": 84,
          "difficulty": 2,
          "prompt": "Nếu trong năm hãng bán được <strong>2.000 gói bảo hành</strong> như trên, tổng lợi nhuận kỳ vọng hãng dự kiến thu được bằng:",
          "options": [
            "240 triệu đồng.",
            "280 triệu đồng.",
            "320 triệu đồng.",
            "360 triệu đồng."
          ],
          "answer": 1,
          "explanation": "Tổng lợi nhuận kỳ vọng = 2.000 × 140 nghìn đồng = 280.000 nghìn đồng = 280 triệu đồng."
        }
      ]
    },
    {
      "unitId": "U9-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Hình trụ nội tiếp mặt cầu",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Cho một hình trụ tròn xoay nội tiếp trong mặt cầu (S) có bán kính <strong>R = 5 cm</strong> (hai đường tròn đáy của hình trụ nằm trên mặt cầu). Biết bán kính đáy của hình trụ là <strong>r = 3 cm</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P9-085",
          "number": 85,
          "difficulty": 2,
          "prompt": "Chiều cao h của hình trụ nội tiếp mặt cầu (S) bằng:",
          "options": [
            "4 cm.",
            "6 cm.",
            "8 cm.",
            "10 cm."
          ],
          "answer": 2,
          "explanation": "Theo định lí Pitago trong thiết diện qua trục: (h/2)<sup>2</sup> + r<sup>2</sup> = R<sup>2</sup> ⇒ h/2 = √(5<sup>2</sup> − 3<sup>2</sup>) = 4 cm ⇒ h = 8 cm."
        },
        {
          "id": "VACT27-P9-086",
          "number": 86,
          "difficulty": 1,
          "prompt": "Thể tích V<sub>trụ</sub> của khối trụ đã cho bằng:",
          "options": [
            "36π cm<sup>3</sup>.",
            "54π cm<sup>3</sup>.",
            "72π cm<sup>3</sup>.",
            "96π cm<sup>3</sup>."
          ],
          "answer": 2,
          "explanation": "V<sub>trụ</sub> = πr<sup>2</sup>h = π · 3<sup>2</sup> · 8 = 72π cm<sup>3</sup>."
        },
        {
          "id": "VACT27-P9-087",
          "number": 87,
          "difficulty": 2,
          "prompt": "Thể tích khối trụ chiếm bao nhiêu phần trăm (%) thể tích của khối cầu (S)?",
          "options": [
            "36,0%.",
            "43,2%.",
            "48,5%.",
            "54,0%."
          ],
          "answer": 1,
          "explanation": "Thể tích khối cầu V<sub>cầu</sub> = (4/3)πR<sup>3</sup> = (4/3)π·125 = (500/3)π cm<sup>3</sup>. Tỷ số = 72π / [(500/3)π] = 216 / 500 = 43,2%."
        }
      ]
    },
    {
      "unitId": "U9-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Hình chóp đáy hình thang vuông & Khoảng cách 2 đường chéo nhau",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho hình chóp S.ABCD có đáy ABCD là hình thang vuông tại A và D với AB = 2a, AD = a, CD = a; cạnh bên SA vuông góc với mặt phẳng đáy (ABCD) và SA = a√2.</p>",
      "questions": [
        {
          "id": "VACT27-P9-088",
          "number": 88,
          "difficulty": 1,
          "prompt": "Thể tích V của khối chóp đáy hình thang vuông S.ABCD đã cho bằng:",
          "options": [
            "(a<sup>3</sup>√2) / 3.",
            "(a<sup>3</sup>√2) / 2.",
            "a<sup>3</sup>√2.",
            "(3a<sup>3</sup>√2) / 2."
          ],
          "answer": 1,
          "explanation": "Diện tích đáy hình thang vuông S<sub>ABCD</sub> = (AB + CD)·AD / 2 = (3a·a)/2 = 3a<sup>2</sup>/2. Thể tích V = (1/3)·(3a<sup>2</sup>/2)·(a√2) = (a<sup>3</sup>√2)/2."
        },
        {
          "id": "VACT27-P9-089",
          "number": 89,
          "difficulty": 3,
          "prompt": "Khoảng cách d(SA, BC) giữa hai đường thẳng chéo nhau SA và BC bằng:",
          "options": [
            "a.",
            "a√2.",
            "a√3.",
            "2a."
          ],
          "answer": 1,
          "explanation": "Trong đáy ABCD, dễ tính AC = √(AD<sup>2</sup> + CD<sup>2</sup>) = a√2 và BC = √(a<sup>2</sup> + a<sup>2</sup>) = a√2. Vì AC<sup>2</sup> + BC<sup>2</sup> = 4a<sup>2</sup> = AB<sup>2</sup> ⇒ AC ⊥ BC. Lại có SA ⊥ (ABCD) ⇒ SA ⊥ AC. Vậy AC là đoạn vuông góc chung của SA và BC ⇒ d(SA, BC) = AC = a√2."
        },
        {
          "id": "VACT27-P9-090",
          "number": 90,
          "difficulty": 2,
          "prompt": "Góc nhị diện tạo bởi mặt bên (SBC) và mặt phẳng đáy (ABCD) bằng:",
          "options": [
            "30°.",
            "45°.",
            "60°.",
            "75°."
          ],
          "answer": 1,
          "explanation": "Vì BC ⊥ AC và BC ⊥ SA ⇒ BC ⊥ (SAC) ⇒ BC ⊥ SC. Do đó góc giữa (SBC) và (ABCD) là góc SCA. Trong tam giác vuông SAC: tan(SCA) = SA / AC = (a√2) / (a√2) = 1 ⇒ góc bằng 45°."
        }
      ]
    },
    {
      "unitId": "U9-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Sắp xếp chỗ ngồi bàn tròn 8 người",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Tám vị khách gồm <strong>A, B, C, D, E, F, G, H</strong> ngồi xung quanh một bàn tròn có 8 ghế cách đều nhau đánh số từ <strong>ghế 1 đến ghế 8 theo chiều kim đồng hồ</strong> (các cặp ghế đối diện nhau là 1–5, 2–6, 3–7 và 4–8). Biết <strong>A ngồi ở ghế số 1</strong> và các dữ kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>E</strong> ngồi trực diện (đối diện) với <strong>A</strong>.</li><li><strong>F</strong> ngồi trực diện với <strong>B</strong>.</li><li><strong>C</strong> ngồi ở ghế kế tiếp ngay sau <strong>A</strong> theo chiều kim đồng hồ.</li><li><strong>G</strong> ngồi ở ghế kế tiếp ngay trước <strong>E</strong> theo chiều kim đồng hồ (tức ngược chiều kim đồng hồ từ E).</li><li><strong>D</strong> ngồi cạnh <strong>E</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P9-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Ai là người <strong>chắc chắn</strong> ngồi trực diện (đối diện) với <strong>C</strong>?",
          "options": [
            "B.",
            "D.",
            "F.",
            "H."
          ],
          "answer": 1,
          "explanation": "A = ghế 1 ⇒ E đối diện A nên E = ghế 5. C kế tiếp A theo chiều kim đồng hồ ⇒ C = ghế 2. G ngay trước E theo chiều kim đồng hồ ⇒ G = ghế 4. Vì D ngồi cạnh E (ghế 5) mà ghế 4 đã có G nên D bắt buộc ngồi ở ghế 6 — chính là ghế đối diện với C (ghế 2)."
        },
        {
          "id": "VACT27-P9-092",
          "number": 92,
          "difficulty": 2,
          "prompt": "Ai là người <strong>chắc chắn</strong> ngồi trực diện với <strong>G</strong> (và đồng thời ngồi ngay cạnh A)?",
          "options": [
            "B.",
            "D.",
            "F.",
            "H."
          ],
          "answer": 3,
          "explanation": "Sau khi cố định ghế 1(A), 2(C), 4(G), 5(E), 6(D), chỉ còn lại 3 ghế là {3, 7, 8}. Vì B và F ngồi đối diện nhau nên {B, F} bắt buộc chiếm cặp đối diện duy nhất còn lại là {3, 7}. Ghế số 8 (đối diện G ở ghế 4 và kề A ở ghế 1) bắt buộc thuộc về H."
        },
        {
          "id": "VACT27-P9-093",
          "number": 93,
          "difficulty": 2,
          "prompt": "Nếu <strong>B</strong> ngồi giữa <strong>C</strong> và <strong>G</strong>, thì ai là người ngồi giữa <strong>D</strong> và <strong>H</strong>?",
          "options": [
            "A.",
            "E.",
            "F.",
            "G."
          ],
          "answer": 2,
          "explanation": "Ghế giữa C(2) và G(4) là ghế 3 ⇒ B = ghế 3 ⇒ người đối diện với B là F phải ngồi ở ghế 7 — chính là ghế nằm ngay giữa D(6) và H(8)."
        }
      ]
    },
    {
      "unitId": "U9-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Suy luận chân trị (Người nói thật – Người nói dối)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Trong vòng chung kết Olympic Toán học có 4 thí sinh lọt vào nhóm tranh giải gồm <strong>An, Bình, Châu, Dũng</strong>. Biết rằng chỉ có <strong>duy nhất một người</strong> giành Huy chương Vàng. Trước khi công bố kết quả, bốn thí sinh đưa ra bốn phát biểu sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>An:</strong> “Bình giành Huy chương Vàng.”</li><li><strong>Bình:</strong> “Dũng giành Huy chương Vàng.”</li><li><strong>Châu:</strong> “Tôi không giành Huy chương Vàng.”</li><li><strong>Dũng:</strong> “Bình đang nói dối.”</li></ul>",
      "questions": [
        {
          "id": "VACT27-P9-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Nếu biết trong 4 phát biểu trên có <strong>duy nhất 1 người nói thật</strong> (3 người còn lại đều nói dối), thì ai là người giành <strong>Huy chương Vàng</strong>?",
          "options": [
            "An.",
            "Bình.",
            "Châu.",
            "Dũng."
          ],
          "answer": 2,
          "explanation": "Bình ('Dũng thắng') và Dũng ('Bình nói dối') là hai phát biểu mâu thuẫn hoàn toàn nên chắc chắn có đúng 1 người nói thật và 1 người nói dối trong cặp (Bình, Dũng). Vì cả 4 người chỉ có duy nhất 1 người nói thật nên An và Châu bắt buộc phải nói dối. Châu nói dối ('Tôi không thắng' là sai) ⇒ Châu chính là người giành Huy chương Vàng!"
        },
        {
          "id": "VACT27-P9-095",
          "number": 95,
          "difficulty": 2,
          "prompt": "Vẫn với giả thiết có <strong>duy nhất 1 người nói thật</strong> như ở câu trên, ai là <strong>người duy nhất nói thật</strong>?",
          "options": [
            "An.",
            "Bình.",
            "Châu.",
            "Dũng."
          ],
          "answer": 3,
          "explanation": "Khi Châu là người giành Huy chương Vàng: An nói 'Bình thắng' (Sai); Bình nói 'Dũng thắng' (Sai); Châu nói 'Tôi không thắng' (Sai); Dũng nói 'Bình nói dối' (ĐÚNG). Vậy Dũng là người duy nhất nói thật."
        },
        {
          "id": "VACT27-P9-096",
          "number": 96,
          "difficulty": 3,
          "prompt": "Giả sử đổi điều kiện thành: trong 4 phát biểu trên có <strong>đúng 3 người nói thật và chỉ 1 người nói dối</strong>. Khi đó, ai là người giành <strong>Huy chương Vàng</strong>?",
          "options": [
            "An.",
            "Bình.",
            "Châu.",
            "Dũng."
          ],
          "answer": 1,
          "explanation": "Kiểm tra cả 4 khả năng: nếu An thắng → 2 đúng (Châu, Dũng); nếu Bình thắng → 3 đúng (An, Châu, Dũng) và chỉ Bình nói dối; nếu Châu thắng → 1 đúng; nếu Dũng thắng → 2 đúng (Bình, Châu). Vậy Bình là người duy nhất thỏa mãn điều kiện 3 người nói thật."
        }
      ]
    },
    {
      "unitId": "U9-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Biểu đồ đường đa tuyến (SVG) Doanh thu, Chi phí & Lợi nhuận",
      "passage": "<p class='mb-2'><strong>Dựa vào biểu đồ đường dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Biết <strong>Lợi nhuận = Doanh thu − Chi phí</strong> và <strong>Biên lợi nhuận (%) = (Lợi nhuận / Doanh thu) × 100%</strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-white overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Biểu đồ đường thể hiện Doanh thu và Chi phí 6 tháng đầu năm của Công ty K (đơn vị: tỉ đồng)</div><div class=\"p-3 sm:p-4\"><svg viewBox=\"0 0 550 250\" class=\"w-full h-auto block\" role=\"img\" aria-label=\"Biểu đồ đường doanh thu và chi phí 6 tháng đầu năm của Công ty K\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"55\" y1=\"55\" x2=\"515\" y2=\"55\" /><line x1=\"55\" y1=\"95\" x2=\"515\" y2=\"95\" /><line x1=\"55\" y1=\"135\" x2=\"515\" y2=\"135\" /><line x1=\"55\" y1=\"175\" x2=\"515\" y2=\"175\" /><line x1=\"55\" y1=\"215\" x2=\"515\" y2=\"215\" stroke=\"#94A3B8\" /></g><g fill=\"#64748B\" font-size=\"11\" font-family=\"sans-serif\" text-anchor=\"end\"><text x=\"48\" y=\"59\">80</text><text x=\"48\" y=\"99\">60</text><text x=\"48\" y=\"139\">40</text><text x=\"48\" y=\"179\">20</text><text x=\"48\" y=\"219\">0</text></g><polyline fill=\"none\" stroke=\"#1E3A8A\" stroke-width=\"2.6\" points=\"85,135 165,119 245,115 325,95 405,103 485,55\" /><polyline fill=\"none\" stroke=\"#EA580C\" stroke-width=\"2.6\" stroke-dasharray=\"6,3\" points=\"85,151 165,143 245,135 325,125 405,121 485,103\" /><circle cx=\"85\" cy=\"135\" r=\"4\" fill=\"#1E3A8A\" /><text x=\"85\" y=\"126\" fill=\"#1E3A8A\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">40</text><circle cx=\"85\" cy=\"151\" r=\"4\" fill=\"#EA580C\" /><text x=\"85\" y=\"167\" fill=\"#C2410C\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">32</text><text x=\"85\" y=\"236\" fill=\"#334155\" font-size=\"11\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">Tháng 1</text><circle cx=\"165\" cy=\"119\" r=\"4\" fill=\"#1E3A8A\" /><text x=\"165\" y=\"110\" fill=\"#1E3A8A\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">48</text><circle cx=\"165\" cy=\"143\" r=\"4\" fill=\"#EA580C\" /><text x=\"165\" y=\"159\" fill=\"#C2410C\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">36</text><text x=\"165\" y=\"236\" fill=\"#334155\" font-size=\"11\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">Tháng 2</text><circle cx=\"245\" cy=\"115\" r=\"4\" fill=\"#1E3A8A\" /><text x=\"245\" y=\"106\" fill=\"#1E3A8A\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">50</text><circle cx=\"245\" cy=\"135\" r=\"4\" fill=\"#EA580C\" /><text x=\"245\" y=\"151\" fill=\"#C2410C\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">40</text><text x=\"245\" y=\"236\" fill=\"#334155\" font-size=\"11\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">Tháng 3</text><circle cx=\"325\" cy=\"95\" r=\"4\" fill=\"#1E3A8A\" /><text x=\"325\" y=\"86\" fill=\"#1E3A8A\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">60</text><circle cx=\"325\" cy=\"125\" r=\"4\" fill=\"#EA580C\" /><text x=\"325\" y=\"141\" fill=\"#C2410C\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">45</text><text x=\"325\" y=\"236\" fill=\"#334155\" font-size=\"11\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">Tháng 4</text><circle cx=\"405\" cy=\"103\" r=\"4\" fill=\"#1E3A8A\" /><text x=\"405\" y=\"94\" fill=\"#1E3A8A\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">56</text><circle cx=\"405\" cy=\"121\" r=\"4\" fill=\"#EA580C\" /><text x=\"405\" y=\"137\" fill=\"#C2410C\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">47</text><text x=\"405\" y=\"236\" fill=\"#334155\" font-size=\"11\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">Tháng 5</text><circle cx=\"485\" cy=\"55\" r=\"4\" fill=\"#1E3A8A\" /><text x=\"485\" y=\"46\" fill=\"#1E3A8A\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">80</text><circle cx=\"485\" cy=\"103\" r=\"4\" fill=\"#EA580C\" /><text x=\"485\" y=\"119\" fill=\"#C2410C\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">56</text><text x=\"485\" y=\"236\" fill=\"#334155\" font-size=\"11\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">Tháng 6</text></svg><div class=\"flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 mt-2 pt-2.5 border-t border-slate-100 text-xs text-slate-700 font-medium\"><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-4 h-1 rounded-full\" style=\"background:#1E3A8A\"></span>Doanh thu (tỉ đồng)</span><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-4 h-1 rounded-full\" style=\"background:#EA580C\"></span>Chi phí (tỉ đồng)</span></div></div></div>",
      "questions": [
        {
          "id": "VACT27-P9-097",
          "number": 97,
          "difficulty": 1,
          "prompt": "Lợi nhuận trung bình mỗi tháng của Công ty K trong 6 tháng đầu năm bằng:",
          "options": [
            "11,5 tỉ đồng.",
            "12,5 tỉ đồng.",
            "13,0 tỉ đồng.",
            "14,0 tỉ đồng."
          ],
          "answer": 2,
          "explanation": "Tính lợi nhuận từng tháng (Doanh thu − Chi phí): T1 = 8; T2 = 12; T3 = 10; T4 = 15; T5 = 9; T6 = 24. Tổng lợi nhuận 6 tháng = 8 + 12 + 10 + 15 + 9 + 24 = 78 tỉ đồng ⇒ trung bình = 78 / 6 = 13,0 tỉ đồng/tháng."
        },
        {
          "id": "VACT27-P9-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "Tháng nào Công ty K đạt <strong>biên lợi nhuận (%)</strong> cao nhất và mức biên lợi nhuận đó bằng bao nhiêu?",
          "options": [
            "Tháng 2 với 25,0%.",
            "Tháng 4 với 25,0%.",
            "Tháng 6 với 30,0%.",
            "Tháng 6 với 42,9%."
          ],
          "answer": 2,
          "explanation": "Tính biên lợi nhuận từng tháng: T1 = 8/40 = 20%; T2 = 12/48 = 25%; T3 = 10/50 = 20%; T4 = 15/60 = 25%; T5 = 9/56 ≈ 16,1%; T6 = 24/80 = 30,0% (cao nhất)."
        },
        {
          "id": "VACT27-P9-099",
          "number": 99,
          "difficulty": 1,
          "prompt": "Lợi nhuận Tháng 6 đã tăng bao nhiêu phần trăm (%) so với lợi nhuận Tháng 1?",
          "options": [
            "100%.",
            "150%.",
            "200%.",
            "300%."
          ],
          "answer": 2,
          "explanation": "Lợi nhuận Tháng 1 = 8 tỉ; Tháng 6 = 24 tỉ. Mức tăng phần trăm = (24 − 8) / 8 × 100% = 16 / 8 × 100% = 200%."
        }
      ]
    },
    {
      "unitId": "U9-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Biểu đồ cột chồng 100% (SVG) & Quy ước phân loại – Mô phỏng kịch bản",
      "passage": "<p class='mb-2'><strong>Dựa vào biểu đồ cột chồng 100% và các quy ước dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Biểu đồ dưới đây thống kê tỷ trọng lượt truy cập theo 3 kênh chính của Sàn thương mại điện tử E trong 5 tháng liên tiếp. Biết tổng số lượt truy cập của Sàn E trong mỗi tháng đều đạt mức ổn định <strong>200.000 lượt/tháng</strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-white overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Biểu đồ cột chồng 100% thể hiện cơ cấu nguồn truy cập của Sàn thương mại E qua 5 tháng (đơn vị: %)</div><div class=\"p-3 sm:p-4\"><svg viewBox=\"0 0 560 250\" class=\"w-full h-auto block\" role=\"img\" aria-label=\"Biểu đồ cột chồng 100 phần trăm cơ cấu nguồn truy cập 5 tháng của Sàn thương mại E\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"58\" y1=\"30\" x2=\"528\" y2=\"30\" /><line x1=\"58\" y1=\"68\" x2=\"528\" y2=\"68\" /><line x1=\"58\" y1=\"106\" x2=\"528\" y2=\"106\" /><line x1=\"58\" y1=\"144\" x2=\"528\" y2=\"144\" /><line x1=\"58\" y1=\"182\" x2=\"528\" y2=\"182\" /><line x1=\"58\" y1=\"220\" x2=\"528\" y2=\"220\" stroke=\"#94A3B8\" /></g><g fill=\"#64748B\" font-size=\"11\" font-family=\"sans-serif\" text-anchor=\"end\"><text x=\"50\" y=\"34\">100%</text><text x=\"50\" y=\"72\">80%</text><text x=\"50\" y=\"110\">60%</text><text x=\"50\" y=\"148\">40%</text><text x=\"50\" y=\"186\">20%</text><text x=\"50\" y=\"224\">0%</text></g><rect x=\"85\" y=\"155.4\" width=\"52\" height=\"64.6\" fill=\"#1E3A8A\" /><text x=\"111\" y=\"191.7\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">34%</text><rect x=\"85\" y=\"83.2\" width=\"52\" height=\"72.2\" fill=\"#3B82F6\" /><text x=\"111\" y=\"123.3\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">38%</text><rect x=\"85\" y=\"30.0\" width=\"52\" height=\"53.2\" fill=\"#BFDBFE\" stroke=\"#60A5FA\" stroke-width=\"0.8\" /><text x=\"111\" y=\"60.6\" fill=\"#1E3A8A\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">28%</text><text x=\"111\" y=\"238\" fill=\"#0F172A\" font-size=\"11.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">Tháng 1</text><rect x=\"175\" y=\"153.5\" width=\"52\" height=\"66.5\" fill=\"#1E3A8A\" /><text x=\"201\" y=\"190.8\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">35%</text><rect x=\"175\" y=\"79.4\" width=\"52\" height=\"74.1\" fill=\"#3B82F6\" /><text x=\"201\" y=\"120.5\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">39%</text><rect x=\"175\" y=\"30.0\" width=\"52\" height=\"49.4\" fill=\"#BFDBFE\" stroke=\"#60A5FA\" stroke-width=\"0.8\" /><text x=\"201\" y=\"58.7\" fill=\"#1E3A8A\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">26%</text><text x=\"201\" y=\"238\" fill=\"#0F172A\" font-size=\"11.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">Tháng 2</text><rect x=\"265\" y=\"147.8\" width=\"52\" height=\"72.2\" fill=\"#1E3A8A\" /><text x=\"291\" y=\"187.9\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">38%</text><rect x=\"265\" y=\"79.4\" width=\"52\" height=\"68.4\" fill=\"#3B82F6\" /><text x=\"291\" y=\"117.6\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">36%</text><rect x=\"265\" y=\"30.0\" width=\"52\" height=\"49.4\" fill=\"#BFDBFE\" stroke=\"#60A5FA\" stroke-width=\"0.8\" /><text x=\"291\" y=\"58.7\" fill=\"#1E3A8A\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">26%</text><text x=\"291\" y=\"238\" fill=\"#0F172A\" font-size=\"11.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">Tháng 3</text><rect x=\"355\" y=\"151.6\" width=\"52\" height=\"68.4\" fill=\"#1E3A8A\" /><text x=\"381\" y=\"189.8\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">36%</text><rect x=\"355\" y=\"75.6\" width=\"52\" height=\"76.0\" fill=\"#3B82F6\" /><text x=\"381\" y=\"117.6\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">40%</text><rect x=\"355\" y=\"30.0\" width=\"52\" height=\"45.6\" fill=\"#BFDBFE\" stroke=\"#60A5FA\" stroke-width=\"0.8\" /><text x=\"381\" y=\"56.8\" fill=\"#1E3A8A\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">24%</text><text x=\"381\" y=\"238\" fill=\"#0F172A\" font-size=\"11.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">Tháng 4</text><rect x=\"445\" y=\"149.7\" width=\"52\" height=\"70.3\" fill=\"#1E3A8A\" /><text x=\"471\" y=\"188.8\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">37%</text><rect x=\"445\" y=\"79.4\" width=\"52\" height=\"70.3\" fill=\"#3B82F6\" /><text x=\"471\" y=\"118.5\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">37%</text><rect x=\"445\" y=\"30.0\" width=\"52\" height=\"49.4\" fill=\"#BFDBFE\" stroke=\"#60A5FA\" stroke-width=\"0.8\" /><text x=\"471\" y=\"58.7\" fill=\"#1E3A8A\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">26%</text><text x=\"471\" y=\"238\" fill=\"#0F172A\" font-size=\"11.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">Tháng 5</text></svg><div class=\"flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 mt-2 pt-2.5 border-t border-slate-100 text-xs text-slate-700 font-medium\"><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-3 h-3 rounded-sm\" style=\"background:#1E3A8A\"></span>Tìm kiếm tự nhiên (SEO)</span><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-3 h-3 rounded-sm\" style=\"background:#3B82F6\"></span>Mạng xã hội (Social)</span><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-3 h-3 rounded-sm\" style=\"background:#BFDBFE;border:1px solid #60A5FA\"></span>Quảng cáo trả phí (Ads)</span></div></div></div><p class='mb-2'>Bộ phận phân tích dữ liệu đặt ra <strong>quy ước xếp loại mô hình tăng trưởng</strong> dựa trên <strong>tỷ trọng trung bình 5 tháng</strong> của 3 kênh như sau:</p><ul class='list-disc pl-5 space-y-1 mb-2'><li><strong>Tăng trưởng bền vững:</strong> trung bình SEO từ 40% trở lên <em>và</em> trung bình Ads không quá 25%.</li><li><strong>Phụ thuộc mạng xã hội:</strong> trung bình Social từ 42% trở lên.</li><li><strong>Đẩy mạnh quảng cáo:</strong> trung bình Ads từ 30% trở lên.</li><li><strong>Cân bằng đa kênh:</strong> tất cả các trường hợp còn lại.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P9-100",
          "number": 100,
          "difficulty": 1,
          "prompt": "Trong <strong>Tháng 4</strong>, số lượt truy cập đến từ kênh <strong>Mạng xã hội (Social)</strong> của Sàn thương mại E bằng:",
          "options": [
            "48.000 lượt.",
            "72.000 lượt.",
            "80.000 lượt.",
            "84.000 lượt."
          ],
          "answer": 2,
          "explanation": "Tra biểu đồ Tháng 4: kênh Social chiếm 40% ⇒ số lượt truy cập = 200.000 × 40% = 80.000 lượt."
        },
        {
          "id": "VACT27-P9-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Theo quy ước xếp loại ở trên, mô hình tăng trưởng hiện tại của Sàn thương mại E qua 5 tháng thuộc nhóm nào?",
          "options": [
            "Tăng trưởng bền vững.",
            "Phụ thuộc mạng xã hội.",
            "Đẩy mạnh quảng cáo.",
            "Cân bằng đa kênh."
          ],
          "answer": 3,
          "explanation": "Tính tỷ trọng trung bình 5 tháng: SEO = (34+35+38+36+37)/5 = 36,0%; Social = (38+39+36+40+37)/5 = 38,0%; Ads = (28+26+26+24+26)/5 = 26,0%. Không thỏa mãn 3 ngưỡng đầu (SEO < 40%, Social < 42%, Ads < 30%) ⇒ thuộc nhóm 'Cân bằng đa kênh'."
        },
        {
          "id": "VACT27-P9-102",
          "number": 102,
          "difficulty": 3,
          "prompt": "Quý tới, ban giám đốc muốn chuyển Sàn E sang nhóm <strong>“Tăng trưởng bền vững”</strong> (tức trung bình SEO ≥ 40% và trung bình Ads ≤ 25%) bằng cách áp dụng một trong 4 phương án điều chỉnh dưới đây:<div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Các phương án điều chỉnh ngân sách và tác động dự kiến lên cơ cấu trung bình của Sàn E</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Phương án</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Tác động dự kiến (theo điểm phần trăm)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Phương án 1</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">SEO tăng 3 điểm %, Ads giảm 3 điểm %</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Phương án 2</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">Social tăng 5 điểm %, Ads giảm 5 điểm %</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Phương án 3</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">SEO tăng 5 điểm %, Ads giảm 3 điểm %, Social giảm 2 điểm %</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Phương án 4</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">SEO tăng 4 điểm %, Social giảm 4 điểm %</td></tr></tbody></table></div></div>Phương án nào sau đây <strong>đáp ứng được mục tiêu</strong> của ban giám đốc?",
          "options": [
            "Phương án 1.",
            "Phương án 2.",
            "Phương án 3.",
            "Phương án 4."
          ],
          "answer": 2,
          "explanation": "Từ mức trung bình hiện tại (SEO 36%, Social 38%, Ads 26%): PA 1 cho SEO = 39% (thiếu); PA 2 cho SEO = 36% (thiếu); PA 4 cho SEO = 40% nhưng Ads vẫn 26% (> 25%, không đạt). Chỉ Phương án 3 cho SEO = 41% (≥ 40%) và Ads = 23% (≤ 25%) — thỏa mãn đồng thời cả hai tiêu chuẩn."
        }
      ]
    },
    {
      "unitId": "U9-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Chất béo, Xà phòng hóa & Nước cứng)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Chất béo là trieste của glixerol (C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub>) với các axit béo. Khi đun nóng chất béo với dung dịch kiềm (NaOH hoặc KOH), xảy ra <strong>phản ứng xà phòng hóa</strong> tạo thành glixerol và muối natri (hoặc kali) của axit béo — thành phần chính của xà phòng. Ví dụ với tristearin (C<sub>17</sub>H<sub>35</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> (phân tử khối <strong>M = 890 g/mol</strong>):</p><p class='mb-2 font-semibold text-center'>(C<sub>17</sub>H<sub>35</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> + 3NaOH → 3C<sub>17</sub>H<sub>35</sub>COONa + C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub></p><p>Các phân tử xà phòng (như natri stearat C<sub>17</sub>H<sub>35</sub>COONa, <strong>M = 306 g/mol</strong>) có một đầu ưa nước (nhóm −COO<sup>−</sup>) và một đuôi dài kị nước (gốc hiđrocacbon −C<sub>17</sub>H<sub>35</sub>) giúp kéo vết dầu mỡ ra khỏi vải. Tuy nhiên, khi giặt bằng <strong>nước cứng</strong> (nước chứa nhiều ion Ca<sup>2+</sup>, Mg<sup>2+</sup>), xà phòng bị giảm mạnh tác dụng giặt rửa do tạo kết tủa muối canxi, magie không tan bám lên sợi vải; ngược lại, <strong>chất giặt rửa tổng hợp</strong> (muối ankylsunfat, ankylbenzensunfonat) không tạo kết tủa với Ca<sup>2+</sup>, Mg<sup>2+</sup> nên vẫn giặt sạch tốt trong nước cứng. (Cho biết phân tử khối của glixerol là <strong>92 g/mol</strong>).</p>",
      "questions": [
        {
          "id": "VACT27-P9-103",
          "number": 103,
          "difficulty": 2,
          "prompt": "Đun nóng hoàn toàn <strong>89,0 g tristearin</strong> với lượng vừa đủ dung dịch NaOH. Khối lượng <strong>glixerol</strong> thu được sau phản ứng bằng:",
          "options": [
            "4,6 g.",
            "9,2 g.",
            "18,4 g.",
            "27,6 g."
          ],
          "answer": 1,
          "explanation": "Số mol tristearin = 89,0 / 890 = 0,10 mol. Theo tỉ lệ phương trình 1:1, n(glixerol) = 0,10 mol ⇒ m(glixerol) = 0,10 × 92 = 9,2 g."
        },
        {
          "id": "VACT27-P9-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Trong phản ứng xà phòng hóa hoàn toàn <strong>89,0 g tristearin</strong> nêu trên, khối lượng muối natri stearat (C<sub>17</sub>H<sub>35</sub>COONa) tạo thành bằng:",
          "options": [
            "30,6 g.",
            "61,2 g.",
            "91,8 g.",
            "101,0 g."
          ],
          "answer": 2,
          "explanation": "Theo tỉ lệ phương trình 1:3, n(C<sub>17</sub>H<sub>35</sub>COONa) = 3 × 0,10 = 0,30 mol ⇒ khối lượng muối = 0,30 × 306 = 91,8 g."
        },
        {
          "id": "VACT27-P9-105",
          "number": 105,
          "difficulty": 1,
          "prompt": "Vì sao khi giặt quần áo ở những khu vực sử dụng nguồn <strong>nước cứng</strong> (nhiều ion Ca<sup>2+</sup>, Mg<sup>2+</sup>), người ta ưu tiên dùng chất giặt rửa tổng hợp thay vì xà phòng truyền thống?",
          "options": [
            "Vì xà phòng phản ứng với ion Ca<sup>2+</sup>, Mg<sup>2+</sup> tạo kết tủa không tan làm giảm khả năng giặt rửa và bám cặn lên vải, trong khi chất giặt rửa tổng hợp không tạo kết tủa này.",
            "Vì chất giặt rửa tổng hợp không có phần đầu ưa nước và đuôi kị nước như xà phòng.",
            "Vì xà phòng chỉ hòa tan được trong nước biển mặn chứ không tan trong nước ngọt.",
            "Vì nước cứng phá hủy hoàn toàn các phân tử glixerol có sẵn trong vải sợi."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 giải thích rõ: anion RCOO<sup>−</sup> của xà phòng kết tủa với Ca<sup>2+</sup>, Mg<sup>2+</sup> trong nước cứng thành muối (RCOO)<sub>2</sub>Ca, (RCOO)<sub>2</sub>Mg không tan; còn chất giặt rửa tổng hợp không bị kết tủa nên giữ nguyên hiệu quả làm sạch."
        }
      ]
    },
    {
      "unitId": "U9-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Lực từ tác dụng lên đoạn dây dẫn mang dòng điện)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Khi đặt một đoạn dây dẫn thẳng có chiều dài <strong>l (m)</strong> mang dòng điện không đổi cường độ <strong>I (A)</strong> vào trong một từ trường đều có cảm ứng từ <strong>B (T)</strong>, từ trường sẽ tác dụng lên đoạn dây một <strong>lực từ</strong> có phương vuông góc với cả đoạn dây và vectơ cảm ứng từ B, chiều xác định theo <strong>quy tắc bàn tay trái</strong> và độ lớn tính bởi công thức: <strong>F = B · I · l · sin α</strong>, trong đó <strong>α</strong> là góc hợp bởi chiều dòng điện và chiều của vectơ cảm ứng từ B.</p><p>Trong một thí nghiệm thực hành Vật lí 12 đo lực từ bằng cân điện tử, học sinh đặt một đoạn dây dẫn thẳng dài <strong>l = 20 cm</strong> (= 0,20 m) mang dòng điện cường độ ổn định <strong>I = 5,0 A</strong> nằm trọn trong vùng từ trường đều giữa hai cực nam châm chữ U có độ lớn cảm ứng từ <strong>B = 0,40 T</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P9-106",
          "number": 106,
          "difficulty": 1,
          "prompt": "Khi đặt đoạn dây dẫn <strong>vuông góc</strong> với các đường sức từ (α = 90°), độ lớn lực từ F tác dụng lên đoạn dây bằng:",
          "options": [
            "0,20 N.",
            "0,40 N.",
            "0,80 N.",
            "4,00 N."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức F = B·I·l·sin 90° = 0,40 × 5,0 × 0,20 × 1 = 0,40 N."
        },
        {
          "id": "VACT27-P9-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Nếu xoay khung dây sao cho đoạn dây dẫn hợp với vectơ cảm ứng từ B một góc <strong>α = 30°</strong> (giữ nguyên I = 5,0 A và B = 0,40 T), độ lớn lực từ tác dụng lên đoạn dây lúc này bằng:",
          "options": [
            "0,10 N.",
            "0,20 N.",
            "0,20√3 N.",
            "0,40 N."
          ],
          "answer": 1,
          "explanation": "F = B·I·l·sin 30° = 0,40 × 5,0 × 0,20 × 0,5 = 0,20 N."
        },
        {
          "id": "VACT27-P9-108",
          "number": 108,
          "difficulty": 2,
          "prompt": "Trong thí nghiệm trên (khi α = 90°), nếu học sinh đồng thời <strong>đảo ngược chiều dòng điện</strong> chạy qua dây dẫn và <strong>giữ nguyên chiều cảm ứng từ B</strong>, thì lực từ tác dụng lên đoạn dây sẽ thay đổi như thế nào?",
          "options": [
            "Giữ nguyên độ lớn 0,40 N nhưng đổi ngược chiều hoàn toàn (180°) so với ban đầu.",
            "Giảm độ lớn xuống bằng 0 N ngay lập tức.",
            "Tăng độ lớn lên gấp đôi thành 0,80 N và giữ nguyên chiều cũ.",
            "Giữ nguyên cả độ lớn lẫn phương và chiều như ban đầu."
          ],
          "answer": 0,
          "explanation": "Theo quy tắc bàn tay trái, khi giữ nguyên chiều từ trường B và đảo ngược chiều dòng điện I thì ngón cái chỉ chiều lực từ quay ngược lại 180°, còn độ lớn F = BIl không đổi (0,40 N)."
        }
      ]
    },
    {
      "unitId": "U9-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Các nhân tố tiến hóa & Chọn lọc tự nhiên)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Theo thuyết tiến hóa tổng hợp hiện đại, tiến hóa nhỏ là quá trình biến đổi cấu trúc di truyền (tần số alen và thành phần kiểu gen) của quần thể dưới tác động của 5 nhân tố tiến hóa: <strong>đột biến</strong> (tạo ra các alen mới — nguồn nguyên liệu sơ cấp), <strong>di – nhập gen</strong>, <strong>chọn lọc tự nhiên</strong>, <strong>các yếu tố ngẫu nhiên (phiêu bạt di truyền)</strong> và <strong>giao phối không ngẫu nhiên</strong>. Trong đó, chỉ duy nhất <strong>chọn lọc tự nhiên</strong> quy định chiều hướng tiến hóa bằng cách tác động trực tiếp lên kiểu hình, giữ lại những cá thể có kiểu gen thích nghi hơn với môi trường và loại thải dần kiểu hình kém thích nghi.</p><p>Một ví dụ kinh điển là sự tiến hóa kháng thuốc ở quần thể vi khuẩn tụ cầu vàng (<em>Staphylococcus aureus</em>): ngay cả trước khi tiếp xúc với thuốc kháng sinh, trong quần thể hàng tỉ tế bào vi khuẩn đã xuất hiện ngẫu nhiên một tỷ lệ rất nhỏ tế bào mang đột biến kháng thuốc. Khi môi trường xuất hiện kháng sinh, phần lớn vi khuẩn nhạy cảm bị tiêu diệt nhanh chóng, còn số ít tế bào mang đột biến kháng thuốc sống sót và sinh sản mạnh mẽ, làm tần số alen kháng thuốc tăng vọt qua các thế hệ.</p>",
      "questions": [
        {
          "id": "VACT27-P9-109",
          "number": 109,
          "difficulty": 1,
          "prompt": "Theo thuyết tiến hóa tổng hợp hiện đại được nêu ở đoạn 1, nhân tố tiến hóa nào có vai trò <strong>tạo ra các alen mới</strong> làm nguồn nguyên liệu sơ cấp cho quá trình tiến hóa?",
          "options": [
            "Đột biến.",
            "Giao phối không ngẫu nhiên.",
            "Chọn lọc tự nhiên.",
            "Phiêu bạt di truyền (các yếu tố ngẫu nhiên)."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu trực tiếp: đột biến tạo ra các alen mới (nguồn biến dị di truyền sơ cấp), còn chọn lọc tự nhiên sàng lọc và định hướng tiến hóa."
        },
        {
          "id": "VACT27-P9-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Theo cơ chế tiến hóa hiện đại được giải thích ở đoạn 2, vì sao thuốc kháng sinh lại dẫn đến sự hình thành quần thể vi khuẩn kháng thuốc?",
          "options": [
            "Vì thuốc kháng sinh chủ động làm biến đổi đồng loạt ADN của tất cả vi khuẩn theo hướng có lợi để chúng chống lại thuốc.",
            "Vì các đột biến kháng thuốc đã phát sinh ngẫu nhiên từ trước; thuốc kháng sinh đóng vai trò tác nhân chọn lọc tiêu diệt vi khuẩn nhạy cảm và giúp các cá thể mang đột biến kháng thuốc sống sót, nhân lên áp đảo.",
            "Vì vi khuẩn tụ cầu vàng có khả năng giao phối không ngẫu nhiên để tự loại bỏ thuốc kháng sinh.",
            "Vì thuốc kháng sinh chỉ tiêu diệt các tế bào mang đột biến kháng thuốc và giữ lại tế bào nhạy cảm."
          ],
          "answer": 1,
          "explanation": "Kháng sinh không 'dạy' hay tạo ra đột biến kháng thuốc có định hướng; đột biến vốn phát sinh ngẫu nhiên từ trước và kháng sinh đóng vai trò tác nhân chọn lọc tự nhiên làm tăng tần số alen kháng thuốc."
        },
        {
          "id": "VACT27-P9-111",
          "number": 111,
          "difficulty": 2,
          "prompt": "Nhân tố tiến hóa nào sau đây có thể làm thay đổi đột ngột tần số alen của một quần thể kích thước nhỏ mà <strong>không theo một chiều hướng xác định</strong> (thậm chí loại bỏ ngẫu nhiên cả alen có lợi)?",
          "options": [
            "Chọn lọc tự nhiên.",
            "Các yếu tố ngẫu nhiên (phiêu bạt di truyền).",
            "Giao phối ngẫu nhiên.",
            "Sự ổn định tuyệt đối của môi trường sống."
          ],
          "answer": 1,
          "explanation": "Phiêu bạt di truyền (các yếu tố ngẫu nhiên như thiên tai, dịch bệnh bất ngờ, hiệu ứng kẻ sáng lập) tác động mạnh lên quần thể nhỏ, làm thay đổi tần số alen vô hướng và có thể loại bỏ cả alen có lợi."
        }
      ]
    },
    {
      "unitId": "U9-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Vùng biển Việt Nam theo UNCLOS 1982 & Kinh tế biển)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Việt Nam có đường bờ biển dài hơn <strong>3.260 km</strong>, diện tích vùng biển khoảng <strong>1 triệu km<sup>2</sup></strong> cùng hơn 3.000 hòn đảo lớn nhỏ và hai quần đảo xa bờ <strong>Hoàng Sa, Trường Sa</strong>. Căn cứ Công ước Liên Hợp Quốc về Luật Biển năm 1982 (UNCLOS 1982) và Luật Biển Việt Nam năm 2012, vùng biển nước ta bao gồm 5 bộ phận theo thứ tự từ đất liền ra khơi: <strong>nội thủy</strong> (vùng nước phía trong đường cơ sở, có chế độ pháp lý như lãnh thổ trên đất liền), <strong>lãnh hải</strong> (rộng 12 hải lí tính từ đường cơ sở, ranh giới ngoài là biên giới quốc gia trên biển), <strong>vùng tiếp giáp lãnh hải</strong> (rộng 12 hải lí tiếp theo), <strong>vùng đặc quyền kinh tế</strong> (rộng 200 hải lí tính từ đường cơ sở) và <strong>thềm lục địa</strong>.</p><p>Nằm án ngữ trên tuyến hàng hải quốc tế nhộn nhịp bậc nhất thế giới nối Ấn Độ Dương với Thái Bình Dương, kinh tế biển Việt Nam hội tụ đầy đủ bốn trụ cột: du lịch biển đảo, kinh tế hàng hải – logistics cảng nước sâu (nổi bật với cụm cảng Lạch Huyện ở Hải Phòng và Cái Mép – Thị Vải ở Bà Rịa – Vũng Tàu), khai thác – nuôi trồng thủy sản xa bờ và năng lượng biển (dầu khí cùng điện gió ngoài khơi). Phát triển kinh tế biển bền vững luôn gắn chặt với bảo vệ môi trường đại dương và khẳng định vững chắc chủ quyền, quyền chủ quyền biển đảo thiêng liêng của Tổ quốc.</p>",
      "questions": [
        {
          "id": "VACT27-P9-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Theo UNCLOS 1982 và Luật Biển Việt Nam 2012 được nêu ở đoạn 1, vùng biển nào có chiều rộng <strong>12 hải lí tính từ đường cơ sở</strong> và ranh giới ngoài của nó chính là <strong>biên giới quốc gia trên biển</strong>?",
          "options": [
            "Nội thủy.",
            "Lãnh hải.",
            "Vùng tiếp giáp lãnh hải.",
            "Vùng đặc quyền kinh tế."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu trực tiếp: lãnh hải rộng 12 hải lí tính từ đường cơ sở và ranh giới ngoài của lãnh hải là biên giới quốc gia trên biển."
        },
        {
          "id": "VACT27-P9-113",
          "number": 113,
          "difficulty": 1,
          "prompt": "Theo đoạn 1, chiều rộng của <strong>vùng đặc quyền kinh tế</strong> tính từ đường cơ sở ra phía biển là bao nhiêu hải lí?",
          "options": [
            "12 hải lí.",
            "24 hải lí.",
            "100 hải lí.",
            "200 hải lí."
          ],
          "answer": 3,
          "explanation": "Vùng đặc quyền kinh tế hợp với lãnh hải thành một vùng biển có chiều rộng 200 hải lí tính từ đường cơ sở."
        },
        {
          "id": "VACT27-P9-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Lợi thế địa – kinh tế nổi bật nào được đoạn 2 chỉ ra là nền tảng giúp Việt Nam phát triển mạnh kinh tế hàng hải và các cụm cảng nước sâu quốc tế?",
          "options": [
            "Vị trí nằm án ngữ trên tuyến đường hàng hải quốc tế nhộn nhịp nối Ấn Độ Dương với Thái Bình Dương cùng đường bờ biển dài hơn 3.260 km.",
            "Biển Đông hoàn toàn không có bão nhiệt đới hay gió mùa trong suốt cả năm.",
            "Việt Nam là quốc gia duy nhất ở châu Á có tiếp giáp với biển.",
            "Toàn bộ diện tích vùng biển Việt Nam đều có chế độ pháp lý giống hệt vùng nội thủy."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 chỉ rõ vị trí chiến lược án ngữ tuyến hàng hải quốc tế huyết mạch nối Ấn Độ Dương – Thái Bình Dương cùng bờ biển dài >3.260 km là lợi thế vàng để phát triển cảng nước sâu như Lạch Huyện và Cái Mép – Thị Vải."
        }
      ]
    },
    {
      "unitId": "U9-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Phong trào Tây Sơn & Chiến thắng Ngọc Hồi – Đống Đa 1789)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Giữa thế kỷ XVIII, chế độ phong kiến ở cả Đàng Trong (chúa Nguyễn) và Đàng Ngoài (vua Lê – chúa Trịnh) đều lâm vào khủng hoảng trầm trọng, đất nước bị chia cắt kéo dài hơn hai thế kỷ. Năm 1771, ba anh em <strong>Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ</strong> dựng cờ khởi nghĩa ở ấp Tây Sơn (Bình Định). Từ một cuộc khởi nghĩa nông dân, phong trào Tây Sơn nhanh chóng lớn mạnh, lần lượt đánh đổ chúa Nguyễn ở Đàng Trong (1777), đánh tan 5 vạn quân Xiêm xâm lược trong trận quyết chiến <strong>Rạch Gầm – Xoài Mút (1785)</strong> và tiến ra Bắc lật đổ chính quyền họ Trịnh (1786), bước đầu xóa bỏ ranh giới sông Gianh chia cắt đất nước.</p><p>Cuối năm 1788, nhân lời cầu cứu của Lê Chiêu Thống, 29 vạn quân Thanh do Tôn Sĩ Nghị chỉ huy kéo vào chiếm đóng Thăng Long. Trước vận mệnh hiểm nghèo của dân tộc, ngày 22/12/1788, Nguyễn Huệ lên ngôi Hoàng đế lấy niên hiệu <strong>Quang Trung</strong> rồi lập tức chỉ huy đại quân hành quân thần tốc ra Bắc. Chỉ trong 5 ngày đêm dịp Tết Kỷ Dậu (từ đêm 30 đến sáng mồng 5 Tết, đầu năm 1789), bằng nghệ thuật tác chiến thần tốc, bất ngờ và táo bạo, quân Tây Sơn đã đánh tan toàn bộ quân Thanh qua hai trận quyết chiến vang dội ở <strong>Ngọc Hồi và Đống Đa</strong>, tiến vào giải phóng kinh thành Thăng Long, bảo vệ vững chắc nền độc lập dân tộc.</p>",
      "questions": [
        {
          "id": "VACT27-P9-115",
          "number": 115,
          "difficulty": 2,
          "prompt": "Công lao lịch sử to lớn mang tính toàn diện nhất của <strong>phong trào Tây Sơn</strong> đối với dân tộc Việt Nam cuối thế kỷ XVIII là gì?",
          "options": [
            "Vừa đánh đổ các tập đoàn phong kiến cát cứ (Nguyễn – Trịnh) đặt cơ sở khôi phục nền thống nhất đất nước, vừa đánh tan hai cuộc xâm lược lớn của quân Xiêm (1785) và quân Thanh (1789).",
            "Ký kết hòa ước chia đôi vĩnh viễn Đàng Trong và Đàng Ngoài lấy sông Gianh làm ranh giới.",
            "Chỉ tập trung cải cách nông nghiệp tại Bình Định mà không tiến quân ra Bắc Hà.",
            "Đánh bại quân xâm lược Nguyên – Mông vào thế kỷ XIII trên sông Bạch Đằng."
          ],
          "answer": 0,
          "explanation": "Phong trào Tây Sơn hoàn thành hai nhiệm vụ lịch sử lớn: xóa bỏ tình trạng cát cứ Trịnh – Nguyễn kéo dài hơn 200 năm (đặt nền móng thống nhất) và bảo vệ độc lập dân tộc trước quân Xiêm (1785) và 29 vạn quân Thanh (1789)."
        },
        {
          "id": "VACT27-P9-116",
          "number": 116,
          "difficulty": 1,
          "prompt": "Trận quyết chiến nào vào năm 1785 đã đập tan 5 vạn quân Xiêm xâm lược ở Đàng Trong?",
          "options": [
            "Trận Rạch Gầm – Xoài Mút.",
            "Trận Ngọc Hồi – Đống Đa.",
            "Trận Chi Lăng – Xương Giang.",
            "Trận Tốt Động – Chúc Động."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu trực tiếp: trận Rạch Gầm – Xoài Mút (1785) trên sông Tiền đã tiêu diệt gọn 5 vạn quân Xiêm xâm lược."
        },
        {
          "id": "VACT27-P9-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Đặc trưng nổi bật nhất trong nghệ thuật quân sự của Hoàng đế Quang Trung ở chiến dịch giải phóng Thăng Long mùa xuân Kỷ Dậu (1789) là gì?",
          "options": [
            "Hành quân thần tốc, đánh bất ngờ, táo bạo đúng dịp Tết Nguyên đán khiến 29 vạn quân Thanh không kịp trở tay và tan rã chỉ sau 5 ngày đêm.",
            "Kéo dài chiến tranh phòng ngự cầm cự suốt nhiều năm để chờ quân Thanh tự rút về nước.",
            "Dùng chiến thuật đóng cửa cố thủ hoàn toàn trong các tòa thành kiên cố ở miền Trung.",
            "Dựa hoàn toàn vào viện binh đường biển của các nước phương Tây."
          ],
          "answer": 0,
          "explanation": "Tốc độ hành quân thần tốc từ Phú Xuân ra Bắc, ăn Tết sớm và mở đợt tổng tiến công chớp nhoáng trong 5 ngày đêm Tết Kỷ Dậu là đỉnh cao nghệ thuật tác chiến thần tốc, bất ngờ của Quang Trung."
        }
      ]
    },
    {
      "unitId": "U9-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Quyền sở hữu trí tuệ & Kinh tế số)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Theo Luật Sở hữu trí tuệ Việt Nam, <strong>quyền sở hữu trí tuệ</strong> bảo hộ các thành quả sáng tạo trí tuệ của tổ chức, cá nhân, trong đó có hai nhánh phổ biến nhất trong đời sống hiện đại là <strong>quyền tác giả</strong> (phát sinh tự động kể từ khi tác phẩm văn học, nghệ thuật, khoa học, phần mềm máy tính được sáng tạo và thể hiện dưới một hình thức vật chất nhất định, không phụ thuộc vào việc đã đăng ký hay chưa) và <strong>quyền sở hữu công nghiệp</strong> (đối với sáng chế, kiểu dáng công nghiệp, <strong>nhãn hiệu</strong> — nhìn chung được xác lập trên cơ sở quyết định cấp văn bằng bảo hộ của cơ quan nhà nước có thẩm quyền là Cục Sở hữu trí tuệ).</p><p>Xét tình huống thực tế: Chị Mai là tác giả một cuốn sách luyện thi Toán và đã đăng ký bảo hộ độc quyền nhãn hiệu chuỗi trung tâm học thuật “M-Edu”. Đầu năm 2026, chị phát hiện hai hành vi xâm phạm: (1) Một tài khoản mạng xã hội tự ý chụp lại toàn bộ cuốn sách của chị thành file PDF rồi rao bán tràn lan với giá rẻ mà không xin phép; (2) Một cơ sở khác mở lớp dạy thêm sử dụng tên gọi và logo gần như giống hệt nhãn hiệu “M-Edu” đã được cấp văn bằng bảo hộ của chị, gây nhầm lẫn nghiêm trọng cho phụ huynh.</p>",
      "questions": [
        {
          "id": "VACT27-P9-118",
          "number": 118,
          "difficulty": 2,
          "prompt": "Điểm khác biệt pháp lý quan trọng nhất về <strong>cơ chế xác lập quyền</strong> giữa <strong>quyền tác giả</strong> và <strong>quyền đối với nhãn hiệu (sở hữu công nghiệp)</strong> là gì?",
          "options": [
            "Quyền tác giả phát sinh tự động ngay khi tác phẩm được sáng tạo và thể hiện dưới hình thức vật chất nhất định; còn quyền đối với nhãn hiệu thông thường được xác lập thông qua đăng ký và được cơ quan nhà nước cấp văn bằng bảo hộ.",
            "Cả quyền tác giả và quyền nhãn hiệu đều chỉ có hiệu lực sau khi tác giả qua đời.",
            "Quyền tác giả bắt buộc phải nộp đơn đăng ký mới được bảo hộ; còn nhãn hiệu luôn tự động phát sinh không cần đăng ký.",
            "Phần mềm máy tính và sách khoa học không thuộc phạm vi bảo hộ của quyền tác giả."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 phân biệt rất rõ: quyền tác giả phát sinh tự động từ thời điểm sáng tạo và định hình tác phẩm; quyền sở hữu công nghiệp (như nhãn hiệu, sáng chế) nhìn chung xác lập dựa trên quyết định cấp văn bằng bảo hộ của Cục Sở hữu trí tuệ."
        },
        {
          "id": "VACT27-P9-119",
          "number": 119,
          "difficulty": 1,
          "prompt": "Trong tình huống trên, hành vi (1) tự ý chụp sách bán file PDF trái phép và hành vi (2) nhái tên gọi, logo trung tâm “M-Edu” lần lượt xâm phạm những quyền sở hữu trí tuệ nào của chị Mai?",
          "options": [
            "(1) Xâm phạm quyền tác giả; (2) Xâm phạm quyền sở hữu công nghiệp đối với nhãn hiệu.",
            "(1) Xâm phạm quyền sở hữu công nghiệp đối với sáng chế; (2) Xâm phạm quyền tác giả.",
            "Cả hai hành vi đều hợp pháp vì diễn ra trên không gian mạng xã hội.",
            "Cả hai hành vi chỉ vi phạm nội quy trường học chứ không vi phạm Luật Sở hữu trí tuệ."
          ],
          "answer": 0,
          "explanation": "Sao chép, phân phối trái phép cuốn sách (file PDF) là hành vi xâm phạm quyền tác giả; dùng tên và logo trùng/tương tự gây nhầm lẫn với nhãn hiệu 'M-Edu' đã đăng ký là xâm phạm quyền sở hữu công nghiệp đối với nhãn hiệu."
        },
        {
          "id": "VACT27-P9-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Việc pháp luật bảo hộ nghiêm minh quyền sở hữu trí tuệ và xử lý hàng giả, sách lậu trong kinh tế số mang lại ý nghĩa kinh tế – xã hội cốt lõi nào?",
          "options": [
            "Khuyến khích động lực đầu tư nghiên cứu – sáng tạo chân chính, bảo đảm môi trường cạnh tranh minh bạch và bảo vệ người tiêu dùng khỏi sản phẩm giả mạo.",
            "Ngăn cấm mọi người dân mua sách giáo khoa và sử dụng phần mềm máy tính hợp pháp.",
            "Loại bỏ hoàn toàn hoạt động thương mại điện tử trên mạng xã hội.",
            "Chỉ bảo vệ quyền lợi của các doanh nghiệp nước ngoài mà không áp dụng cho tác giả trong nước."
          ],
          "answer": 0,
          "explanation": "Bảo hộ sở hữu trí tuệ là nền tảng của kinh tế tri thức: bảo vệ thành quả chất xám để nuôi dưỡng sáng tạo, giữ sân chơi cạnh tranh công bằng và giúp người tiêu dùng tiếp cận sản phẩm chính hãng, chất lượng."
        }
      ]
    }
  ]
};

  global.VACT_QUESTION_PACKS = global.VACT_QUESTION_PACKS || [];
  if (!global.VACT_QUESTION_PACKS.some(function (p) { return p && p.packId === PACK_09.packId; })) {
    global.VACT_QUESTION_PACKS.push(PACK_09);
  }
  global.VACT_QUESTION_PACK_09 = PACK_09;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PACK_09;
  }
})(typeof window !== "undefined" ? window : globalThis);
