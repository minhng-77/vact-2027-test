/*
 * V-ACT 2027 — Verified Question Pack 08 (120 câu mới hoàn toàn, chuẩn phân hóa cao + 3 đồ thị/biểu đồ SVG)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 30 Tiếng Việt + 30 Tiếng Anh + 30 Toán (có đồ thị f'(x) SVG) + 12 Logic/Số liệu (biểu đồ tròn kép SVG & tỷ giá ngoại tệ) + 18 Suy luận KH (lưới thức ăn SVG).
 * Tự động đăng ký vào window.VACT_QUESTION_PACKS để ghép kho Multi-Pack (nâng tổng kho lên 960 câu / 8 bộ gốc độc lập).
 */
(function (global) {
  "use strict";

  const PACK_08 = {
  "packId": "pack-08",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank — Pack 08 (120 câu mới chuẩn phân hóa & 3 biểu đồ SVG)",
    "version": "2.7.0",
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
      "level1_nhanBiet": 18,
      "level2_thongHieu": 81,
      "level3_vanDung": 21,
      "level4_vanDungCao": 0
    },
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "U8-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Hài kịch cổ điển Pháp - Trưởng giả học làm sang (Molière)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-001",
          "number": 1,
          "difficulty": 2,
          "prompt": "Trong trích đoạn <em>Ông Giuốc-đanh mặc lễ phục</em> (hài kịch <em>Trưởng giả học làm sang</em> của Molière), tiếng cười châm biếm bật lên mạnh mẽ nhất từ mâu thuẫn trào phúng nào?",
          "options": [
            "Sự đối lập giữa tài năng nghệ thuật xuất chúng của ông Giuốc-đanh với sự ganh ghét của giới quý tộc Pháp.",
            "Mâu thuẫn giữa lòng trung thực của ông Giuốc-đanh với sự nghèo túng không có tiền trả công cho bác phó may.",
            "Mâu thuẫn giai cấp gay gắt dẫn đến cuộc khởi nghĩa vũ trang ngay trong phủ của ông Giuốc-đanh.",
            "Mâu thuẫn giữa bản chất dốt nát, lố bịch của gã tư sản mới giàu với tham vọng rởm đời muốn bắt chước phong cách quý tộc nên dễ dàng bị bọn thợ may nịnh bợ moi tiền."
          ],
          "answer": 3,
          "explanation": "Molière xây dựng nhân vật ông Giuốc-đanh dốt nát nhưng háo danh: chỉ cần nghe thợ phụ tâng bốc lên 'ông lớn', 'cụ lớn', 'đức ông' là sẵn sàng thưởng tiền dù bộ lễ phục bị may ngược hoa."
        }
      ]
    },
    {
      "unitId": "U8-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Hài kịch cổ điển Nga - Quan thanh tra (N. Gô-gôn)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Trong vở hài kịch <em>Quan thanh tra</em> của N. Gô-gôn, tình huống cả bộ máy quan chức tham nhũng ở một thị trấn nhỏ vội vã nịnh bợ, hối lộ nhầm anh công chức quèn Khlét-xta-cốp vì tưởng là quan thanh tra từ thủ đô về mang ý nghĩa phê phán sâu sắc nào?",
          "options": [
            "Khuyên người đọc không nên đến ở trọ tại các thị trấn nhỏ vùng nông thôn nước Nga.",
            "Ca ngợi tài năng quản lý hành chính liêm khiết và sự hiếu khách nồng hậu của viên Thị trưởng thị trấn.",
            "Chứng minh rằng Khlét-xta-cốp là một nhà điều tra bí mật xuất sắc cố tình cải trang để bắt tội phạm.",
            "Phơi bày bản chất thối nát, tham nhũng, dối trá và tâm lý sợ hãi mù quáng của tầng lớp quan lại địa phương trong xã hội Nga hoàng."
          ],
          "answer": 3,
          "explanation": "Chính vì làm nhiều điều mờ ám, tham ô nên bọn quan chức thị trấn hoảng loạn đến mức tự biến một gã công chức quèn rỗng túi thành 'quan thanh tra' — đòn châm biếm sắc lạnh của Gô-gôn vào bộ máy quan liêu."
        }
      ]
    },
    {
      "unitId": "U8-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ chữ Hán Hồ Chí Minh - Chiều tối (Mộ)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-003",
          "number": 3,
          "difficulty": 3,
          "prompt": "Trong bài thơ <em>Chiều tối (Mộ)</em> trích <em>Nhật ký trong tù</em> của Hồ Chí Minh, sự chuyển biến từ hai câu đầu (<em>cánh chim mỏi về rừng, chòm mây lẻ trôi lờ lững</em>) sang hai câu cuối (<em>cô gái xóm núi xay ngô và lò than bỗng rực hồng</em>) thể hiện nét đặc sắc nào của phong cách thơ Người?",
          "options": [
            "Thủ pháp châm biếm trào phúng nhằm đả kích chế độ nhà tù của chính quyền Tưởng Giới Thạch.",
            "Tâm trạng tuyệt vọng, chìm đắm hoàn toàn trong nỗi cô đơn tăm tối của cảnh tù đày.",
            "Miêu tả thuần túy quá trình chế biến nông sản của người dân miền núi mà không ẩn chứa cảm xúc.",
            "Sự kết hợp hài hòa giữa vẻ đẹp cổ điển (thi liệu ước lệ, chấm phá) với tinh thần hiện đại: vận động từ bóng tối sang ánh sáng, hướng về sự sống ấm áp của con người lao động."
          ],
          "answer": 3,
          "explanation": "Bài thơ vừa mang bút pháp chấm phá cổ điển Đường thi, vừa sáng ngời chất thép và tinh thần nhân đạo hiện đại: chữ 'hồng' ở cuối bài xua tan bóng tối, tỏa hơi ấm sự sống và niềm lạc quan cách mạng."
        }
      ]
    },
    {
      "unitId": "U8-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ Đường - Cảm xúc mùa thu (Thu hứng — Đỗ Phủ)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Trong bài thơ thất ngôn bát cú <em>Cảm xúc mùa thu (Thu hứng — bài 1)</em> của Đỗ Phủ, hình ảnh <em>“Khóm cúc tuôn thêm dòng lệ cũ / Con thuyền buộc chặt mối tình nhà”</em> thể hiện chiều sâu tâm trạng nào của nhà thơ?",
          "options": [
            "Lòng tự hào trước cảnh thanh bình, thịnh vượng của kinh đô Trường An vào cuối thu.",
            "Niềm hân hoan khi chuẩn bị lên thuyền du ngoạn ngắm hoa cúc nở bên bến sông Trường Giang.",
            "Thái độ ung dung, thanh thản khi đã quên hết mọi chuyện thế sự nhân tình.",
            "Nỗi nhớ quê hương da diết, niềm xót xa cho thân phận lưu lạc và nỗi lo âu trước thời cuộc loạn lạc của đất nước."
          ],
          "answer": 3,
          "explanation": "Viết trong cảnh loạn lạc lưu lạc ở Quỳ Châu xa kinh đô Trường An, Đỗ Phủ gửi trọn nỗi sầu tha hương ('lệ cũ', 'mối tình nhà') vào hình ảnh khóm cúc và con thuyền cô độc."
        }
      ]
    },
    {
      "unitId": "U8-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Đời thừa (Nam Cao)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-005",
          "number": 5,
          "difficulty": 3,
          "prompt": "Trong truyện ngắn <em>Đời thừa</em>, Nam Cao đã khắc họa bi kịch tinh thần dai dẳng của nhà văn Hộ trước khi cách mạng đến chủ yếu thông qua xung đột nào?",
          "options": [
            "Sự thất vọng của Hộ khi độc giả thời bấy giờ chỉ thích đọc thơ Đường luật cổ điển.",
            "Xung đột giữa Hộ và các nhà xuất bản do Hộ từ chối nhận nhuận bút khi in sách.",
            "Xung đột về quan điểm thẩm mỹ giữa Hộ và người bạn thân Từ trong các cuộc tranh luận văn học.",
            "Xung đột giữa hoài bão sáng tạo tác phẩm nghệ thuật chân chính, nhân đạo với gánh nặng cơm áo buộc anh phải viết cẩu thả để kiếm tiền, khiến anh sa vào bế tắc và dằn vặt lương tâm."
          ],
          "answer": 3,
          "explanation": "Hộ mang lý tưởng văn chương cao đẹp ('phải khơi những nguồn chưa ai khơi') và đạo lý tình thương, nhưng cảnh nghèo túng biến anh thành người viết văn 'cẩu thả', rồi uống rượu làm khổ vợ con — bi kịch 'sống mòn' của người trí thức nghèo."
        }
      ]
    },
    {
      "unitId": "U8-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Làng (Kim Lân)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Làng</em> (Kim Lân), bước chuyển biến mới mẻ trong tình cảm của người nông dân Việt Nam thời kháng chiến chống Pháp được thể hiện rõ nét nhất qua suy nghĩ nào của ông Hai khi nghe tin đồn làng Chợ Dầu theo giặc?",
          "options": [
            "Ông Hai quyết tâm bỏ về ngay làng Chợ Dầu bất chấp tin đồn để giữ gìn ngôi nhà cũ của mình.",
            "Ông Hai lập tức cãi vã với bà chủ nhà và bỏ đi sang một tỉnh khác sinh sống lâu dài.",
            "Ông Hai dứt khoát khẳng định: <em>“Làng thì yêu thật, nhưng làng theo Tây mất rồi thì phải thù”</em> — đặt tình yêu nước và tinh thần kháng chiến cao hơn tình cảm cục bộ với làng quê.",
            "Ông Hai hoàn toàn không tin vào cuộc kháng chiến và trở nên thờ ơ với mọi tin tức ngoài mặt trận."
          ],
          "answer": 2,
          "explanation": "Câu nói gan ruột 'Làng thì yêu thật, nhưng làng theo Tây mất rồi thì phải thù' đánh dấu nét mới trong tâm thức người nông dân cách mạng: tình yêu làng truyền thống đã hòa quyện và thống nhất trong tình yêu Tổ quốc."
        }
      ]
    },
    {
      "unitId": "U8-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Chiếc lược ngà (Nguyễn Quang Sáng)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Chiếc lược ngà</em> của Nguyễn Quang Sáng, chi tiết bé Thu kiên quyết không nhận ông Sáu là cha suốt những ngày ông về phép, rồi chỉ bất ngờ ôm chặt lấy cha lúc chia tay khi hiểu ra nguồn gốc vết sẹo trên má ông, giúp khẳng định phẩm chất nào của nhân vật bé Thu?",
          "options": [
            "Tính cách ương bướng vô lý và sự thiếu lễ phép với người lớn tuổi trong gia đình.",
            "Tâm lý ham thích món quà chiếc lược ngà mà ông Sáu hứa sẽ làm gửi về.",
            "Sự sợ hãi trước vết thương trên khuôn mặt ông Sáu cho đến tận khi ông rời khỏi nhà.",
            "Tình yêu cha sâu sắc, mãnh liệt và trong sáng: em chỉ giữ trọn lòng yêu thương cho người cha duy nhất trong tấm ảnh cũ và bùng vỡ cảm xúc khi nhận ra sự thật."
          ],
          "answer": 3,
          "explanation": "Sự bướng bỉnh của bé Thu thực chất xuất phát từ tình yêu tuyệt đối với hình ảnh người cha trong bức ảnh không có vết thẹo; khi nghe bà ngoại giải thích vết thương do giặc bắn, tình cha con vỡ òa đầy xúc động."
        }
      ]
    },
    {
      "unitId": "U8-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ hiện đại - Sang thu (Hữu Thỉnh)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-008",
          "number": 8,
          "difficulty": 2,
          "prompt": "Hai câu kết bài thơ <em>Sang thu</em> của Hữu Thỉnh:<br><em>“Sấm cũng bớt bất ngờ / Trên hàng cây đứng tuổi”</em><br>mang tầng nghĩa ẩn dụ sâu sắc nào bên cạnh bức tranh giao mùa của thiên nhiên?",
          "options": [
            "Sự tiếc nuối của nhà thơ khi mùa hạ sôi động đã qua đi quá nhanh.",
            "Vào cuối mùa thu, hiện tượng giông sét trong tự nhiên hoàn toàn chấm dứt trên khắp thế giới.",
            "Những cây cổ thụ lâu năm có khả năng thu hút sấm sét mạnh hơn những cây non mới trồng.",
            "Khi con người đã từng trải, trưởng thành ('hàng cây đứng tuổi'), họ sẽ vững vàng, bình tĩnh hơn trước những biến cố, sóng gió bất thường của cuộc đời ('sấm')."
          ],
          "answer": 3,
          "explanation": "Bằng ẩn dụ hai tầng nghĩa, 'sấm' tượng trưng cho những vang động, thử thách bất ngờ của ngoại cảnh, còn 'hàng cây đứng tuổi' tượng trưng cho bản lĩnh chín chắn, điềm tĩnh của con người từng trải."
        }
      ]
    },
    {
      "unitId": "U8-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ hiện đại - Mùa xuân nho nhỏ (Thanh Hải)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-009",
          "number": 9,
          "difficulty": 2,
          "prompt": "Nhan đề <em>“Mùa xuân nho nhỏ”</em> của nhà thơ Thanh Hải (viết trên giường bệnh cuối đời) mang ý nghĩa biểu tượng cốt lõi nào?",
          "options": [
            "Sự miêu tả thuần túy về một khu vườn nhỏ trồng hoa mùa xuân bên dòng sông Hương.",
            "Ước mong khí hậu mùa xuân xứ Huế chỉ kéo dài trong một khoảng thời gian thật ngắn.",
            "Thái độ tự ti cho rằng cá nhân nhỏ bé không thể đóng góp được gì cho cộng đồng.",
            "Khát vọng sống cống hiến khiêm nhường, lặng lẽ: mỗi cá nhân hãy góp phần tinh túy nhất, tươi đẹp nhất của đời mình hòa vào mùa xuân chung rộng lớn của đất nước."
          ],
          "answer": 3,
          "explanation": "Nhan đề là sáng tạo giàu ý nghĩa: 'mùa xuân' gợi sức sống thanh xuân và phần tinh túy nhất, 'nho nhỏ' thể hiện tấm lòng khiêm nhường, chân thành muốn dâng hiến cho cuộc đời chung."
        }
      ]
    },
    {
      "unitId": "U8-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ hiện đại - Nói với con (Y Phương)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Nói với con</em> của Y Phương, lời người cha căn dặn con: <em>“Sống trên đá không chê đá gập ghềnh / Sống trong thung không chê thung nghèo đói”</em> nhằm truyền trao phẩm chất tinh thần quý giá nào của “người đồng mình”?",
          "options": [
            "Mong muốn người con sớm rời bỏ bản làng miền núi để lên thành phố sinh sống.",
            "Thái độ bằng lòng với nghèo đói và không cần tìm cách cải thiện đời sống vật chất.",
            "Kinh nghiệm canh tác lúa nước trên địa hình đồng bằng châu thổ màu mỡ.",
            "Lòng gắn bó thủy chung với quê hương cội nguồn và ý chí kiên cường, tự trọng, không khuất phục trước hoàn cảnh khó khăn gian khổ."
          ],
          "answer": 3,
          "explanation": "Lối nói giàu hình ảnh mộc mạc của người dân tộc Tày ca ngợi tấm lòng son sắt với quê hương khó khăn và nghị lực sống mạnh mẽ, khoáng đạt ('lên thác xuống ghềnh không lo cực nhọc')."
        }
      ]
    },
    {
      "unitId": "U8-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Đặc trưng phong cách cổ điển",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Đâu là đặc trưng thẩm mỹ tiêu biểu nhất của <strong>phong cách cổ điển</strong> trong văn học trung đại phương Đông và Việt Nam?",
          "options": [
            "Tuyệt đối không đề cập tới đạo lý, lý tưởng hay cảnh sắc thiên nhiên bốn mùa.",
            "Phá bỏ hoàn toàn mọi niêm luật, vần điệu để ghi lại dòng ý thức rời rạc của cá nhân.",
            "Chuyên sử dụng ngôn ngữ khẩu ngữ suồng sã và từ lóng đường phố hiện đại.",
            "Đề cao tính quy phạm chặt chẽ, sử dụng hệ thống thi liệu ước lệ – tượng trưng (tùng, cúc, trúc, mai; điển cố, điển tích) và hướng tới vẻ đẹp cao nhã, trang trọng."
          ],
          "answer": 3,
          "explanation": "Phong cách cổ điển nổi bật ở tư duy nghệ thuật theo mẫu mực (tính quy phạm), ưa dùng hình ảnh ước lệ tượng trưng, điển cố và sự đăng đối hài hòa."
        }
      ]
    },
    {
      "unitId": "U8-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Giá trị nhân đạo trong văn học",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-012",
          "number": 12,
          "difficulty": 2,
          "prompt": "Trong lí luận văn học, <strong>giá trị nhân đạo</strong> của một tác phẩm văn chương đích thực được biểu hiện đầy đủ và toàn diện nhất qua những phương diện nào?",
          "options": [
            "Chỉ cần kết thúc tác phẩm thật vui vẻ, có hậu cho mọi nhân vật bất chấp lôgic hiện thực.",
            "Chỉ tập trung kể lại lịch sử chiến tranh mà không cần khắc họa đời sống nội tâm con người.",
            "Đồng cảm, xót thương trước nỗi đau của con người; lên án các thế lực chà đạp con người; đồng thời phát hiện, trân trọng vẻ đẹp phẩm chất và khát vọng sống, hạnh phúc chính đáng của họ.",
            "Thể hiện thái độ thờ ơ, lạnh lùng tuyệt đối trước số phận bi kịch của nhân vật."
          ],
          "answer": 2,
          "explanation": "Giá trị nhân đạo gồm 3 phương diện cốt lõi gắn kết chặt chẽ: thương cảm số phận bất hạnh, tố cáo thế lực tàn bạo, và phát hiện – ngợi ca vẻ đẹp nhân phẩm cùng khát vọng chính đáng của con người."
        }
      ]
    },
    {
      "unitId": "U8-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phân biệt từ ghép và từ láy",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-013",
          "number": 13,
          "difficulty": 3,
          "prompt": "Dòng nào dưới đây chỉ gồm toàn các <strong>từ ghép</strong> (không chứa từ láy, lưu ý phân biệt những từ ghép có hiện tượng trùng âm đầu hoặc vần)?",
          "options": [
            "Tươi tốt, đi đứng, mặt mũi, cỏ cây.",
            "Lung linh, tươi tốt, nhẹ nhàng, đi đứng.",
            "Xanh xao, lấp lánh, rào rào, bồn chồn.",
            "Mặt mũi, thúng mủng, nho nhỏ, rì rào."
          ],
          "answer": 0,
          "explanation": "Trong dòng A, cả hai tiếng của mỗi từ đều có nghĩa độc lập và có quan hệ về nghĩa ('tươi' + 'tốt', 'đi' + 'đứng', 'mặt' + 'mũi', 'cỏ' + 'cây') nên đều là từ ghép đẳng lập (dù 'tươi tốt', 'đi đứng', 'mặt mũi' trùng phụ âm đầu). Ba dòng còn lại đều chứa từ láy ('lung linh', 'nhẹ nhàng', 'xanh xao', 'nho nhỏ', 'rì rào')."
        }
      ]
    },
    {
      "unitId": "U8-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Từ đa nghĩa và nghĩa chuyển ('ăn')",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-014",
          "number": 14,
          "difficulty": 2,
          "prompt": "Từ <strong>“ăn”</strong> trong câu nào dưới đây mang nghĩa chuyển là <strong>“hợp nhau, gắn khít và tạo nên sự hài hòa”</strong>?",
          "options": [
            "Sau buổi tập thể thao kéo dài, cả đội bóng ăn cơm rất ngon miệng.",
            "Màu sơn mới quét lên tường khô rất nhanh và ăn màu đều, không hề bị loang lổ.",
            "Tàu chở hàng đang neo tại cầu cảng số 3 để ăn hàng chuẩn bị ra khơi.",
            "Sóng biển lớn nhiều năm liền đã ăn sâu vào dải đất ven bờ hàng chục mét."
          ],
          "answer": 1,
          "explanation": "'ăn màu' (cũng như 'ăn ảnh', 'ăn khớp') mang nghĩa bám dính tốt, hòa hợp; câu A là nghĩa gốc; câu C nghĩa là tiếp nhận hàng hóa; câu D nghĩa là xâm thực, lan dần vào."
        }
      ]
    },
    {
      "unitId": "U8-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phá vỡ quy tắc ngôn ngữ (Câu đặc biệt & Tỉnh lược)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-015",
          "number": 15,
          "difficulty": 2,
          "prompt": "Đọc đoạn mở đầu một truyện ngắn: <em>“<strong>Chạng vạng tối.</strong> Tiếng còi tàu xa xăm vọng lại từ phía bờ sông. Một bóng người lặng lẽ rẽ vào con hẻm nhỏ.”</em><br>Câu in đậm <strong>“Chạng vạng tối.”</strong> là biểu hiện của kiểu câu nào và tạo hiệu quả nghệ thuật gì?",
          "options": [
            "Câu đặc biệt (không cấu tạo theo mô hình chủ – vị thông thường) được dùng có chủ ý để xác định nhanh bối cảnh thời gian và gợi không khí trầm lắng, u tịch ngay từ đầu đoạn.",
            "Câu mắc lỗi thiếu cả chủ ngữ lẫn vị ngữ do người viết sơ ý đặt dấu chấm quá sớm.",
            "Câu ghép đẳng lập gồm hai vế có quan hệ nguyên nhân – kết quả.",
            "Câu bị động dùng để nhấn mạnh đối tượng chịu tác động của hành động."
          ],
          "answer": 0,
          "explanation": "'Chạng vạng tối.' là câu đặc biệt (một dạng phá vỡ quy tắc cấu tạo câu C–V thông thường có chủ ý nghệ thuật), giúp định vị thời điểm ngắn gọn, cô đọng và tạo nhịp mở đầu giàu sức gợi."
        }
      ]
    },
    {
      "unitId": "U8-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi logic (Đặt đối tượng không cùng cấp độ)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Câu văn: <em>“Nam Cao, Ngô Tất Tố, Vũ Trọng Phụng và ‘Tắt đèn’ là những tên tuổi tiêu biểu của trào lưu văn học hiện thực phê phán Việt Nam 1930 – 1945.”</em> mắc lỗi diễn đạt nào?",
          "options": [
            "Lỗi câu mơ hồ do thiếu dấu phẩy phân cách.",
            "Lỗi thiếu thành phần vị ngữ trong câu đơn.",
            "Lỗi viết sai chính tả ở tên riêng các nhà văn.",
            "Lỗi logic do liệt kê các đối tượng không cùng cấp độ/phạm trù (đặt tên tác phẩm 'Tắt đèn' ngang hàng với tên các nhà văn)."
          ],
          "answer": 3,
          "explanation": "Nam Cao, Ngô Tất Tố, Vũ Trọng Phụng đều là tác giả (nhà văn), còn 'Tắt đèn' là tên tác phẩm (của chính Ngô Tất Tố) — không thể xếp ngang hàng làm thành phần đẳng lập → lỗi logic."
        }
      ]
    },
    {
      "unitId": "U8-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phân biệt lỗi trật tự từ với đảo ngữ nghệ thuật",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-017",
          "number": 17,
          "difficulty": 3,
          "prompt": "Câu nào sau đây mắc <strong>lỗi sai trật tự từ</strong> (làm lệch hoặc ngô nghê về nghĩa) thay vì sử dụng <strong>đảo ngữ nghệ thuật</strong> có chủ ý?",
          "options": [
            "Lom khom dưới núi, tiều vài chú / Lác đác bên sông, chợ mấy nhà.",
            "Đẹp vô cùng, Tổ quốc ta ơi!",
            "Bệnh viện vừa cứu sống thành công một bệnh nhân bị tai nạn giao thông nặng mới mua thêm hai máy chụp cộng hưởng từ.",
            "Xanh um tùm những tán cổ thụ dọc hai bên con đường dẫn vào khu di tích."
          ],
          "answer": 2,
          "explanation": "Các câu A, B, D là đảo ngữ nghệ thuật chuẩn mực để nhấn mạnh hình ảnh/cảm xúc. Riêng câu C đặt cụm 'mới mua thêm hai máy chụp cộng hưởng từ' (vốn bổ nghĩa cho 'Bệnh viện') ra tận cuối câu sau 'bệnh nhân', gây sai trật tự từ nghiêm trọng."
        }
      ]
    },
    {
      "unitId": "U8-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Điền cặp từ/cụm từ học thuật",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Chọn cặp từ thích hợp nhất điền vào hai chỗ trống trong câu sau:<br><em>“Quá trình chuyển đổi xanh không chỉ giúp doanh nghiệp giảm ______ phát thải các-bon mà còn nâng cao năng lực ______ khi xuất khẩu sang các thị trường có tiêu chuẩn môi trường khắt khe.”</em>",
          "options": [
            "tốc độ / xung đột.",
            "nhiệt độ / ganh tị.",
            "khối lượng / khiếu nại.",
            "cường độ / cạnh tranh."
          ],
          "answer": 3,
          "explanation": "'giảm cường độ phát thải các-bon' và 'nâng cao năng lực cạnh tranh' là hai kết hợp từ học thuật – kinh tế chuẩn xác và tự nhiên nhất trong ngữ cảnh."
        }
      ]
    },
    {
      "unitId": "U8-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả bẫy (khúc chiết, trăn trở, giằng xé)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-019",
          "number": 19,
          "difficulty": 2,
          "prompt": "Tổ hợp từ nào sau đây chứa toàn các từ viết <strong>đúng chính tả</strong> tiếng Việt?",
          "options": [
            "Khúc chiếc, chăn trở, giằng xé.",
            "Khúc chiếc, trăn trở, giằng xé.",
            "Khúc chiết, chăn trở, dằng xé.",
            "Khúc chiết, trăn trở, giằng xé."
          ],
          "answer": 3,
          "explanation": "Chính tả chuẩn tiếng Việt: 'khúc chiết' (rõ ràng, mạch lạc, không phải 'khúc chiếc'), 'trăn trở' (không phải 'chăn trở') và 'giằng xé' (không phải 'dằng xé')."
        }
      ]
    },
    {
      "unitId": "U8-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phân biệt 'giả thiết' và 'giả thuyết'",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-020",
          "number": 20,
          "difficulty": 3,
          "prompt": "Câu nào sau đây sử dụng <strong>đúng nghĩa</strong> cặp từ Hán Việt <strong>“giả thiết”</strong> và <strong>“giả thuyết”</strong>?",
          "options": [
            "Nhóm nhà thiên văn vừa công bố một giả thuyết khoa học mới về sự hình thành nước trên các hành tinh đá và đang chờ kiểm chứng qua kính viễn vọng không gian.",
            "Trong bài toán hình học này, em cần đọc kỹ phần giả thuyết đề bài đã cho trước khi chứng minh kết luận.",
            "Các nhà khảo cổ đang tranh luận sôi nổi về giả thiết tiến hóa của loài người cổ đại.",
            "Hai từ 'giả thiết' và 'giả thuyết' hoàn toàn đồng nghĩa tuyệt đối nên có thể thay thế cho nhau trong mọi văn bản toán học."
          ],
          "answer": 0,
          "explanation": "'Giả thuyết' (thuyết: lý thuyết) là nhận định khoa học nêu ra để giải thích hiện tượng và cần được thực nghiệm kiểm chứng; còn 'giả thiết' (thiết: đặt ra) là điều kiện cho sẵn làm cơ sở suy luận (như giả thiết – kết luận của bài toán). Câu A dùng đúng tuyệt đối."
        }
      ]
    },
    {
      "unitId": "U8-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - Kháng kháng sinh & Liệu pháp thực khuẩn thể",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Kể từ khi penicillin được đưa vào điều trị lâm sàng thập niên 1940, thuốc kháng sinh đã cứu sống hàng trăm triệu người và biến những ca phẫu thuật phức tạp trở nên an toàn. Tuy nhiên, việc lạm dụng kháng sinh trong y tế (tự ý mua thuốc không đơn, uống dở chừng) và trong chăn nuôi công nghiệp đang đẩy nhanh tốc độ tiến hóa của các chủng “siêu vi khuẩn” đa kháng thuốc. Theo ước tính của Tổ chức Y tế Thế giới (WHO), kháng kháng sinh hiện liên quan trực tiếp đến hơn một triệu ca tử vong mỗi năm trên toàn cầu và có thể trở thành mối đe dọa y tế hàng đầu vào giữa thế kỷ XXI.</p><p class='mb-2'><strong>(2)</strong> Trong bối cảnh tốc độ bào chế nhóm kháng sinh hóa học mới ngày càng chậm lại, y học hiện đại đang quay lại nghiên cứu sâu một “vũ khí sinh học tự nhiên” từng được phát hiện hơn một thế kỷ trước: <strong>liệu pháp thực khuẩn thể (Phage Therapy)</strong>. Thực khuẩn thể (bacteriophage) là những loại virus siêu nhỏ tồn tại phổ biến trong tự nhiên nhưng <em>chỉ tấn công đặc hiệu vào tế bào vi khuẩn</em> mà hoàn toàn vô hại với tế bào người. Khi bám vào đúng chủng vi khuẩn đích, thực khuẩn thể bơm vật chất di truyền vào bên trong, nhân lên nhanh chóng rồi phá vỡ màng tế bào vi khuẩn gây bệnh.</p><p class='mb-2'><strong>(3)</strong> Một khảo sát tại 35 trung tâm y học châu Âu công bố năm 2024 cho thấy hơn 77% ca nhiễm khuẩn đa kháng nghiêm trọng đã cải thiện lâm sàng rõ rệt khi được điều trị kết hợp thực khuẩn thể với kháng sinh truyền thống. Ưu thế nổi bật của phương pháp này gồm hai điểm: (i) tính đặc hiệu cực cao giúp tiêu diệt đúng mầm bệnh mà không quét sạch hệ vi sinh đường ruột có lợi như kháng sinh phổ rộng; (ii) thực khuẩn thể có khả năng đồng tiến hóa theo vi khuẩn để tiếp tục bám đuổi các chủng đột biến.</p><p><strong>(4)</strong> Dẫu vậy, liệu pháp thực khuẩn thể vẫn chưa thể thay thế hoàn toàn kháng sinh đại trà trong ngày một ngày hai. Chính tính đặc hiệu quá cao đòi hỏi phòng xét nghiệm phải phân lập chính xác chủng vi khuẩn gây bệnh của từng bệnh nhân để “phối đúng khóa – mở đúng ổ”, làm tăng thời gian chuẩn bị và đòi hỏi xây dựng các ngân hàng thực khuẩn thể chuẩn hóa trên quy mô quốc gia.</p>",
      "questions": [
        {
          "id": "VACT27-P8-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), hai nguyên nhân nhân sinh chủ yếu đang thúc đẩy sự xuất hiện nhanh chóng của các chủng “siêu vi khuẩn” đa kháng thuốc là gì?",
          "options": [
            "Việc người dân sử dụng quá nhiều chế phẩm men vi sinh đường ruột hằng ngày.",
            "Việc ngừng hoàn toàn sử dụng thuốc penicillin từ thập niên 1940 và thiếu ngân hàng thực khuẩn thể.",
            "Sự ô nhiễm rác thải nhựa đại dương và tốc độ xây dựng bệnh viện quá nhanh.",
            "Sự lạm dụng thuốc kháng sinh trong y tế (tự mua không đơn, uống không đủ liệu trình) và trong chăn nuôi công nghiệp."
          ],
          "answer": 3,
          "explanation": "Đoạn (1) chỉ rõ 2 nguyên nhân trực tiếp: lạm dụng kháng sinh trong y tế (tự mua không đơn, uống dở chừng) và trong chăn nuôi công nghiệp."
        },
        {
          "id": "VACT27-P8-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Theo đoạn (2), cơ chế tiêu diệt vi khuẩn gây bệnh của <strong>thực khuẩn thể (bacteriophage)</strong> diễn ra như thế nào?",
          "options": [
            "Tiết ra axit mạnh ăn mòn đồng loạt cả tế bào vi khuẩn lẫn tế bào cơ thể người.",
            "Ngăn cản người bệnh hấp thụ mọi loại vi sinh vật có lợi trong hệ tiêu hóa.",
            "Chuyển hóa trực tiếp thành phân tử thuốc kháng sinh hóa học phổ rộng trong máu.",
            "Bám đặc hiệu vào đúng chủng vi khuẩn đích, bơm vật chất di truyền vào trong để nhân lên rồi phá vỡ tế bào vi khuẩn mà không gây hại cho tế bào người."
          ],
          "answer": 3,
          "explanation": "Đoạn (2) mô tả rõ: thực khuẩn thể chỉ tấn công đặc hiệu tế bào vi khuẩn (vô hại với người), bơm vật chất di truyền vào trong, nhân lên và làm vỡ tế bào vi khuẩn."
        },
        {
          "id": "VACT27-P8-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "Việc tác giả mở đầu đoạn (3) bằng kết quả khảo sát tại <strong>35 trung tâm y học châu Âu (2024)</strong> nhằm mục đích chính là gì?",
          "options": [
            "Kêu gọi các bệnh viện đóng cửa phòng xét nghiệm vi sinh để tiết kiệm chi phí.",
            "Chứng minh rằng kháng sinh truyền thống đã hoàn toàn mất tác dụng ở 100% bệnh viện châu Âu.",
            "Bác bỏ số liệu thống kê của Tổ chức Y tế Thế giới (WHO) đã trích dẫn ở đoạn (1).",
            "Cung cấp bằng chứng lâm sàng xác thực về hiệu quả thực tế của liệu pháp kết hợp thực khuẩn thể, đồng thời dẫn dắt tự nhiên vào hai ưu thế nổi bật của phương pháp."
          ],
          "answer": 3,
          "explanation": "Kết quả 77% ca nhiễm khuẩn đa kháng cải thiện rõ rệt tại 35 trung tâm là minh chứng lâm sàng uy tín, tạo đà thuyết phục để triển khai 2 ưu điểm ngay sau đó."
        },
        {
          "id": "VACT27-P8-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Vì sao tính đặc hiệu cực cao của thực khuẩn thể vừa là <strong>ưu điểm</strong> (đoạn 3) lại vừa là <strong>thách thức triển khai</strong> (đoạn 4)?",
          "options": [
            "Ưu điểm là chữa khỏi mọi bệnh virus cảm cúm; nhưng thách thức là không dùng chung được với kháng sinh.",
            "Ưu điểm là giá thành cực rẻ; nhưng thách thức là không thể tiêu diệt được bất kỳ vi khuẩn nào.",
            "Ưu điểm là tự sản xuất tại nhà được; nhưng thách thức là gây hại cho tế bào thần kinh người.",
            "Ưu điểm là bảo vệ được hệ vi sinh đường ruột có lợi; nhưng thách thức là phải xét nghiệm phân lập đúng chủng vi khuẩn của từng bệnh nhân để chọn đúng loại thực khuẩn thể tương thích."
          ],
          "answer": 3,
          "explanation": "Đoạn (3) nêu ưu thế đặc hiệu cao không quét sạch lợi khuẩn; đoạn (4) chỉ mặt trái của chính đặc tính ấy: phải phân lập chính xác chủng vi khuẩn từng ca ('phối đúng khóa – mở đúng ổ') và cần ngân hàng phage chuẩn hóa."
        },
        {
          "id": "VACT27-P8-025",
          "number": 25,
          "difficulty": 2,
          "prompt": "Thông tin nào sau đây <strong>không</strong> được đề cập trong văn bản?",
          "options": [
            "Thực khuẩn thể có khả năng đồng tiến hóa theo các chủng vi khuẩn đột biến.",
            "Kháng sinh từng góp phần làm cho các ca phẫu thuật phức tạp trở nên an toàn hơn.",
            "Chi phí trung bình bằng USD cho một liệu trình thực khuẩn thể tại các bệnh viện châu Âu.",
            "Cần xây dựng các ngân hàng thực khuẩn thể chuẩn hóa trên quy mô quốc gia."
          ],
          "answer": 2,
          "explanation": "Văn bản đề cập đủ A (đoạn 3), B (đoạn 1) và D (đoạn 4), nhưng hoàn toàn không đưa ra con số chi phí bằng USD cho mỗi liệu trình."
        }
      ]
    },
    {
      "unitId": "U8-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản nghị luận xã hội - Chủ nghĩa hoàn hảo & Nỗi sợ thất bại",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-2'><strong>(1)</strong> Nhiều người thường nhầm lẫn giữa “khát vọng vươn tới sự xuất sắc” với “chủ nghĩa hoàn hảo độc hại”. Khát vọng xuất sắc thúc đẩy ta nỗ lực hết mình, đón nhận góp ý và sẵn sàng sửa sai để ngày một tiến bộ. Trái lại, chủ nghĩa hoàn hảo độc hại đặt ra một chuẩn mực tuyệt đối không cho phép bất kỳ vết xước nào — và nghịch lý thay, chính nỗi ám ảnh “hoặc hoàn hảo hoặc không làm gì cả” lại là nguyên nhân phổ biến nhất dẫn đến thói quen trì hoãn.</p><p class='mb-2'><strong>(2)</strong> Điều này dễ thấy ngay trong chuyện học tập hằng ngày. Một thí sinh đặt mục tiêu giải trọn bộ đề thi thử nhưng luôn chờ đến khi thuộc làu 100% lý thuyết mới dám đặt bút làm đề đầu tiên; kết quả là hết tuần này sang tháng khác, cậu vẫn chưa có nổi một lần cọ xát thật sự dưới áp lực thời gian. Trong khi đó, người bạn chọn cách làm bài ngay từ bản nháp còn nhiều lỗ hổng lại sớm phát hiện điểm yếu của mình ở đâu để vá kịp thời. Rõ ràng, một hành động còn chưa hoàn hảo nhưng được thực hiện hôm nay luôn có giá trị hơn một kế hoạch hoàn mỹ mãi nằm trên giấy.</p><p class='mb-2'><strong>(3)</strong> Các nhà tâm lý học gọi trạng thái tê liệt trước sai lầm là “nỗi sợ bị đánh giá”: khi gắn chặt giá trị bản thân với một kết quả không tì vết, mỗi lỗi sai nhỏ bỗng bị phóng đại thành bằng chứng chứng tỏ mình kém cỏi. Để bước ra khỏi chiếc bẫy ấy, người học cần coi bản nháp đầu tiên chỉ là điểm khởi đầu để thu thập dữ liệu phản hồi. Thất bại tạm thời không phải là bản án đóng khung năng lực, mà là học phí tất yếu trên hành trình trưởng thành.</p>",
      "questions": [
        {
          "id": "VACT27-P8-026",
          "number": 26,
          "difficulty": 2,
          "prompt": "Theo đoạn (1), điểm khác biệt bản chất nhất giữa <strong>“khát vọng vươn tới sự xuất sắc”</strong> và <strong>“chủ nghĩa hoàn hảo độc hại”</strong> là gì?",
          "options": [
            "Khát vọng xuất sắc khuyến khích làm việc cẩu thả; còn chủ nghĩa hoàn hảo luôn giúp hoàn thành công việc nhanh nhất.",
            "Khát vọng xuất sắc chỉ xuất hiện ở người trưởng thành; còn chủ nghĩa hoàn hảo chỉ có ở học sinh phổ thông.",
            "Khát vọng xuất sắc khích lệ nỗ lực, cầu thị và sửa sai để tiến bộ; còn chủ nghĩa hoàn hảo độc hại đòi hỏi sự tuyệt đối không tì vết và thường dẫn tới tâm lý trì hoãn.",
            "Hai khái niệm này có bản chất hoàn toàn giống nhau, chỉ khác ở cách gọi tên."
          ],
          "answer": 2,
          "explanation": "Đoạn (1) đối chiếu trực tiếp: khát vọng xuất sắc đi cùng tinh thần cầu thị, sửa sai tiến bộ; còn chủ nghĩa hoàn hảo độc hại đòi hỏi tuyệt đối không sai sót và gây ra trì hoãn."
        },
        {
          "id": "VACT27-P8-027",
          "number": 27,
          "difficulty": 2,
          "prompt": "Bằng chứng đối chiếu giữa <strong>hai thí sinh ôn thi</strong> ở đoạn (2) giữ vai trò gì trong mạch lập luận của văn bản?",
          "options": [
            "So sánh trình độ môn Toán giữa các trường trung học phổ thông khác nhau.",
            "Khuyên học sinh tuyệt đối không cần học lý thuyết trước khi bước vào phòng thi chính thức.",
            "Phê phán việc lập kế hoạch học tập trên giấy là hành động hoàn toàn vô nghĩa.",
            "Chứng minh cụ thể rằng việc chờ đợi sự chuẩn bị hoàn hảo tuyệt đối dễ khiến người học rơi vào trì hoãn, còn bắt tay hành động sớm giúp phát hiện và khắc phục lỗ hổng kịp thời."
          ],
          "answer": 3,
          "explanation": "Cặp dẫn chứng tương phản ở đoạn (2) làm sáng rõ luận điểm cuối đoạn: hành động sớm dù chưa hoàn hảo vẫn giá trị hơn kế hoạch hoàn mỹ nằm yên trên giấy."
        },
        {
          "id": "VACT27-P8-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Theo đoạn (3), gốc rễ tâm lý tạo nên trạng thái <strong>tê liệt trước sai lầm</strong> là gì?",
          "options": [
            "Do thiếu hoàn toàn tài liệu ôn tập và đề thi thử chất lượng.",
            "Do người học quá tự tin vào năng lực của bản thân nên không chịu đọc lại đề bài.",
            "Do gắn chặt giá trị bản thân với một kết quả không tì vết, khiến mỗi lỗi sai nhỏ bị phóng đại thành bằng chứng chứng tỏ mình kém cỏi.",
            "Do sự ảnh hưởng của môi trường tiếng ồn khi ngồi học tại thư viện."
          ],
          "answer": 2,
          "explanation": "Đoạn (3) giải thích rõ nguyên nhân của 'nỗi sợ bị đánh giá': đồng nhất lỗi sai tạm thời với giá trị/năng lực cố định của bản thân."
        },
        {
          "id": "VACT27-P8-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Cách triển khai luận điểm, lý lẽ và bằng chứng trong toàn bộ văn bản đi theo trình tự nào?",
          "options": [
            "Bắt đầu bằng lời khuyên chung chung rồi mới kể tiểu sử của một nhà tâm lý học cổ đại.",
            "Nêu danh sách các cuốn sách tâm lý học nổi tiếng mà không đưa ra bất kỳ luận điểm nào.",
            "Phân biệt khái niệm và nêu nghịch lý của chủ nghĩa hoàn hảo → Chứng minh bằng đối chiếu tình huống thực tế → Lý giải nguyên nhân tâm lý sâu xa và đề xuất thái độ chuyển hóa tích cực.",
            "Chỉ sử dụng phương thức miêu tả phong cảnh để ẩn dụ cho tâm trạng lo âu."
          ],
          "answer": 2,
          "explanation": "Bố cục 3 đoạn rất chặt chẽ: (1) Phân biệt khái niệm & nêu nghịch lý trì hoãn → (2) Dẫn chứng đối chiếu thực tế → (3) Giải mã tâm lý & giải pháp coi bản nháp là dữ liệu phản hồi."
        },
        {
          "id": "VACT27-P8-030",
          "number": 30,
          "difficulty": 3,
          "prompt": "Văn bản khẳng định: <em>“Một hành động còn chưa hoàn hảo nhưng được thực hiện hôm nay luôn có giá trị hơn một kế hoạch hoàn mỹ mãi nằm trên giấy.”</em><br>Đánh giá nào sau đây thể hiện <strong>cách nhìn phản biện đa chiều, thỏa đáng nhất</strong> đối với câu nói trên?",
          "options": [
            "Câu nói hoàn toàn sai vì mọi hành động chưa hoàn hảo đều chắc chắn dẫn tới thất bại nặng nề hơn là không làm gì.",
            "Câu nói đúng trong mọi lĩnh vực tuyệt đối, nên con người cứ hành động vội vàng mà không cần bất kỳ sự chuẩn bị hay kiểm tra an toàn nào.",
            "Câu nói rất hữu ích để phá vỡ sức ỳ và tâm lý trì hoãn trong học tập – sáng tạo, nhưng ở những lĩnh vực đòi hỏi độ chính xác sinh tử (như y khoa, hàng không, xây dựng) vẫn cần sự chuẩn bị và kiểm định nghiêm ngặt trước khi thực thi.",
            "Câu nói chỉ mang tính giải trí, không có giá trị ứng dụng trong thực tiễn cuộc sống."
          ],
          "answer": 2,
          "explanation": "Đánh giá phản biện chuẩn xác ghi nhận giá trị chống trì hoãn của quan điểm trong học tập/sáng tạo, đồng thời chỉ ra giới hạn ứng dụng đối với những ngành đặc thù đòi hỏi độ an toàn tuyệt đối (y khoa, hàng không, kỹ thuật)."
        }
      ]
    },
    {
      "unitId": "U8-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Phrasal Verbs (go back on)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-031",
          "number": 31,
          "difficulty": 3,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Public trust in the developer plummeted after the firm decided to ______ its earlier pledge to preserve the neighborhood's century-old trees.",
          "options": [
            "make up with",
            "keep up with",
            "look forward to",
            "go back on"
          ],
          "answer": 3,
          "explanation": "'go back on a promise / pledge' = thất hứa, nuốt lời, không giữ cam kết ban đầu. 'Keep up with' (theo kịp), 'look forward to' (mong đợi), 'make up with' (làm hòa)."
        }
      ]
    },
    {
      "unitId": "U8-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Fixed Prepositional Phrase (in line with)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-032",
          "number": 32,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The university updated its undergraduate data-science curriculum to bring it fully ______ line with emerging international accreditation standards.",
          "options": [
            "on",
            "at",
            "in",
            "by"
          ],
          "answer": 2,
          "explanation": "Cụm giới từ cố định: 'in line with sth' (phù hợp với, đồng bộ theo tiêu chuẩn/quy định nào đó)."
        }
      ]
    },
    {
      "unitId": "U8-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Quantifiers (Almost vs Most)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>______ every coastal commune in the district has now installed automated salinity sensors along its main irrigation canals.",
          "options": [
            "Most",
            "Most of",
            "Almost",
            "Mostly"
          ],
          "answer": 2,
          "explanation": "Trước từ chỉ định lượng tuyệt đối như 'every / all / nobody / nothing' phải dùng trạng từ 'Almost' ('Almost every coastal commune' = gần như mọi xã ven biển); không dùng 'Most every'."
        }
      ]
    },
    {
      "unitId": "U8-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Future Perfect Tense",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>By the end of the next decade, regional transit agencies ______ more than three hundred kilometers of urban metro lines across the corridor.",
          "options": [
            "will complete",
            "completed",
            "have completed",
            "will have completed"
          ],
          "answer": 3,
          "explanation": "Cụm trạng ngữ chỉ mốc hoàn tất trong tương lai 'By the end of the next decade' đi với thì tương lai hoàn thành: 'will have + V3/ed'."
        }
      ]
    },
    {
      "unitId": "U8-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Contrast Conjunction (whereas)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-035",
          "number": 35,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Conventional silicon solar cells lose efficiency rapidly in overcast conditions, ______ next-generation perovskite tandem cells continue harvesting diffused light effectively.",
          "options": [
            "provided that",
            "because of",
            "whereas",
            "so that"
          ],
          "answer": 2,
          "explanation": "Hai mệnh đề mang sắc thái đối chiếu trực tiếp hai loại pin mặt trời (một loại giảm hiệu suất nhanh, loại kia vẫn thu ánh sáng tán xạ tốt) → dùng liên từ tương phản 'whereas' (trong khi đó)."
        }
      ]
    },
    {
      "unitId": "U8-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Zero Article with Uncountable Noun (advice)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Before choosing a university major, the career counselor offered us <u>a very practical advice</u> (A) on balancing <u>personal</u> (B) strengths <u>with</u> (C) long-term job <u>prospects</u> (D).",
          "options": [
            "(A) a very practical advice",
            "(B) personal",
            "(C) with",
            "(D) prospects"
          ],
          "answer": 0,
          "explanation": "'advice' là danh từ không đếm được nên không dùng mạo từ bất định 'a' trực tiếp trước nó → sửa thành 'very practical advice' hoặc 'a very practical piece of advice'."
        }
      ]
    },
    {
      "unitId": "U8-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Irregular Plural Possessive (women's)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The national <u>womens'</u> (A) robotics squad won first prize <u>in</u> (B) the autonomous navigation challenge <u>held</u> (C) in Tokyo last <u>autumn</u> (D).",
          "options": [
            "(A) womens'",
            "(B) in",
            "(C) held",
            "(D) autumn"
          ],
          "answer": 0,
          "explanation": "'women' là danh từ số nhiều bất quy tắc không có đuôi '-s' ở cuối nên dạng sở hữu cách phải thêm ''s' vào sau 'women' → sửa 'womens'' thành 'women's'."
        }
      ]
    },
    {
      "unitId": "U8-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Sentential Relative Clause (which vs that)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-038",
          "number": 38,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Several regional airlines lowered <u>domestic</u> (A) ticket prices ahead of the festival, <u>that</u> (B) encouraged thousands of <u>families</u> (C) to plan early <u>trips</u> (D).",
          "options": [
            "(A) domestic",
            "(B) that",
            "(C) families",
            "(D) trips"
          ],
          "answer": 1,
          "explanation": "Mệnh đề quan hệ không xác định (sau dấu phẩy) thay thế cho cả mệnh đề phía trước bắt buộc dùng 'which', tuyệt đối không dùng 'that' → sửa 'that' thành 'which'."
        }
      ]
    },
    {
      "unitId": "U8-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Confused Words (principal vs principle)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-039",
          "number": 39,
          "difficulty": 3,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Transparency in publishing clinical data is a fundamental <u>principal</u> (A) that <u>protects</u> (B) patients and <u>strengthens</u> (C) scientific <u>integrity</u> (D).",
          "options": [
            "(A) principal",
            "(B) protects",
            "(C) strengthens",
            "(D) integrity"
          ],
          "answer": 0,
          "explanation": "'principal' nghĩa là hiệu trưởng hoặc chủ yếu/chính; còn 'nguyên tắc cơ bản' phải dùng danh từ 'principle' → sửa 'principal' thành 'principle'."
        }
      ]
    },
    {
      "unitId": "U8-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Dangling Participle",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-040",
          "number": 40,
          "difficulty": 3,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br><u>Walking</u> (A) along the narrow stone alleyways of the ancient quarter, <u>dozens of glowing lanterns</u> (B) immediately <u>caught</u> (C) the visitors' <u>attention</u> (D).",
          "options": [
            "(A) Walking",
            "(B) dozens of glowing lanterns",
            "(C) caught",
            "(D) attention"
          ],
          "answer": 1,
          "explanation": "Lỗi mệnh đề phân từ treo (dangling participle): chủ ngữ thực hiện hành động 'Walking...' phải là 'the visitors' chứ không thể là 'dozens of glowing lanterns' → phải sửa mệnh đề chính thành 'the visitors immediately noticed dozens of glowing lanterns'."
        }
      ]
    },
    {
      "unitId": "U8-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Concession with Modal Verb (Try as he might)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-041",
          "number": 41,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Although the software engineer tried very hard all weekend, he could not trace the hidden memory leak in the legacy code.</em>",
          "options": [
            "Had he tried hard all weekend, the software engineer would have traced the hidden memory leak.",
            "Because he tried very hard all weekend, the software engineer traced the hidden memory leak in the legacy code.",
            "Try as he might all weekend, the software engineer easily traced the hidden memory leak in the legacy code.",
            "Try as he might all weekend, the software engineer could not trace the hidden memory leak in the legacy code."
          ],
          "answer": 3,
          "explanation": "Cấu trúc đảo ngữ nhượng bộ với động từ khuyết thiếu: 'Try as + S + may/might' = 'Although S tries/tried very hard' (dù đã cố gắng hết sức)."
        }
      ]
    },
    {
      "unitId": "U8-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech (accuse sb of V-ing)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-042",
          "number": 42,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>“You altered the quarterly emission figures before sending them to the inspectors,” the auditor told the factory director.</em>",
          "options": [
            "The auditor apologized to the factory director for altering the quarterly emission figures.",
            "The auditor praised the factory director for altering the quarterly emission figures before sending them to the inspectors.",
            "The auditor accused the factory director of having altered the quarterly emission figures before sending them to the inspectors.",
            "The auditor warned the factory director to alter the quarterly emission figures before sending them."
          ],
          "answer": 2,
          "explanation": "Tường thuật lời buộc tội dùng cấu trúc 'accuse sb of + V-ing / having V3/ed'."
        }
      ]
    },
    {
      "unitId": "U8-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Double Comparative",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>As a coastal city expands its public tree canopy further, its summertime street temperatures decline more noticeably.</em>",
          "options": [
            "Further as a coastal city expands its tree canopy, its street temperatures decline less.",
            "The more further a coastal city expands its tree canopy, the less noticeably its street temperatures decline.",
            "The further a coastal city expands its tree canopy, the more high its summertime street temperatures become.",
            "The further a coastal city expands its public tree canopy, the more noticeably its summertime street temperatures decline."
          ],
          "answer": 3,
          "explanation": "Cấu trúc so sánh kép (càng... càng...): 'The + comparative + S1 + V1, the + comparative + S2 + V2'."
        }
      ]
    },
    {
      "unitId": "U8-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Conditional Type 3 with 'But for'",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-044",
          "number": 44,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The fragile mountain bridge would have collapsed during the flash flood if emergency crews had not reinforced its steel cables in time.</em>",
          "options": [
            "But for the flash flood, emergency crews would have reinforced the fragile mountain bridge in time.",
            "Thanks to the collapse of the mountain bridge, emergency crews reinforced its steel cables during the flash flood.",
            "But for the timely reinforcement of its steel cables by emergency crews, the fragile mountain bridge would have collapsed during the flash flood.",
            "Without emergency crews reinforcing its steel cables, the fragile mountain bridge will collapse yesterday."
          ],
          "answer": 2,
          "explanation": "'But for + Noun phrase' (nếu không nhờ có...) thay thế hoàn hảo cho mệnh đề điều kiện loại 3 phủ định ('if ... had not reinforced...')."
        }
      ]
    },
    {
      "unitId": "U8-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Impersonal Passive Reporting",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Local journalists report that the restored botanical garden has attracted over half a million visitors since January.</em>",
          "options": [
            "It is reported that over half a million visitors have restored the botanical garden since January.",
            "The restored botanical garden was reported to attract over half a million visitors next January.",
            "Local journalists are reported to have visited the restored botanical garden since January.",
            "The restored botanical garden is reported to have attracted over half a million visitors since January."
          ],
          "answer": 3,
          "explanation": "Chuyển câu tường thuật bị động khi mệnh đề phụ ở thì hiện tại hoàn thành ('has attracted'): 'S + is reported + to have + V3/ed'."
        }
      ]
    },
    {
      "unitId": "U8-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Environmental Science & Water Filtration",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> Much of the public concern over plastic pollution has focused on vast floating patches of marine debris in the open ocean. However, hydrologists now point out that the story begins far inland: freshwater rivers act as both primary highways carrying plastic waste to the sea and long-term reservoirs trapping microscopic plastic fragments—known as microplastics—in their muddy riverbeds.</p><p class='mb-2'><strong>[2]</strong> Defined as polymer particles smaller than five millimeters across, microplastics enter river basins from surprisingly ordinary sources. Abrasion of rubber vehicle tires along rain-slicked highways, synthetic fibers shed during household laundry cycles, and the gradual breakdown of discarded packaging under ultraviolet sunlight continuously wash tiny granules into municipal storm drains and tributaries.</p><p class='mb-2'><strong>[3]</strong> Once suspended in freshwater, these particles pose dual ecological hazards. Small filter-feeding organisms and juvenile fish frequently mistake brightly colored microplastic flecks for natural plankton, leading to internal blockages and reduced nutrient uptake. Equally troubling, the porous surfaces of aged plastic fragments act like chemical sponges, binding heavy metals and agricultural pesticides from surrounding water and transferring concentrated toxins up the aquatic food chain.</p><p><strong>[4]</strong> Because conventional sand-bed water treatment plants were never engineered to capture microscopic synthetic fibers, environmental engineers are testing multi-layered interception technologies. Promising prototypes include acoustic wave separators that push particles away from clean water channels, specialized washing-machine microfiber traps, and biodegradable plant-based coagulants that clump microplastics together so they settle out easily. Experts emphasize, however, that downstream filtration can only succeed if paired with upstream reductions in single-use plastics and improved tire-material standards.</p>",
      "questions": [
        {
          "id": "VACT27-P8-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the main focus of the passage?",
          "options": [
            "The sources, ecological risks, and emerging engineering solutions for microplastic pollution in freshwater rivers.",
            "Why marine debris in the open ocean is easier to clean up than plastic packaging on land.",
            "How household washing machines can be redesigned to conserve electrical energy.",
            "The chemical process used to manufacture synthetic rubber tires for highways."
          ],
          "answer": 0,
          "explanation": "Bài đọc nêu vai trò của sông nước ngọt với vi nhựa (đoạn 1), nguồn phát sinh vi nhựa (đoạn 2), tác hại sinh thái kép (đoạn 3), và các công nghệ lọc mới cùng giải pháp từ gốc (đoạn 4)."
        },
        {
          "id": "VACT27-P8-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "According to paragraph 2, which of the following is NOT listed as a source of microplastics entering river basins?",
          "options": [
            "Wear and tear of rubber vehicle tires on roads.",
            "Synthetic fibers released during household clothes washing.",
            "Sunlight-driven breakdown of discarded plastic packaging.",
            "Natural mineral erosion from granite mountain cliffs."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 liệt kê 3 nguồn vi nhựa (mài mòn lốp xe, sợi tổng hợp từ máy giặt, bao bì phân rã dưới tia UV); xói mòn đá granit tự nhiên không tạo ra vi nhựa và không được đề cập."
        },
        {
          "id": "VACT27-P8-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "In paragraph 3, why does the author compare aged microplastic fragments to <strong>“chemical sponges”</strong>?",
          "options": [
            "Because their porous surfaces absorb heavy metals and pesticides from river water and carry those concentrated toxins up the food chain.",
            "Because they dissolve harmlessly in freshwater after absorbing excess rainfall.",
            "Because they purify agricultural runoff before fish can swallow plankton.",
            "Because they expand to five times their original size when soaked in laundry water."
          ],
          "answer": 0,
          "explanation": "Đoạn 3 giải thích: bề mặt xốp của mảnh nhựa lão hóa hút bám kim loại nặng và thuốc trừ sâu như miếng bọt biển hóa học, rồi truyền độc chất đậm đặc ngược lên chuỗi thức ăn thủy sinh."
        },
        {
          "id": "VACT27-P8-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "According to paragraph 4, why are conventional sand-bed water treatment plants insufficient for solving the microplastic problem?",
          "options": [
            "Because they were never designed to trap microscopic synthetic fibers.",
            "Because sand beds release additional heavy metals into municipal storm drains.",
            "Because they consume too much acoustic wave energy during operation.",
            "Because they operate only in coastal marine environments rather than inland rivers."
          ],
          "answer": 0,
          "explanation": "Câu đầu đoạn 4 nêu rõ: các nhà máy xử lý nước lọc cát truyền thống chưa bao giờ được thiết kế để giữ lại các sợi tổng hợp siêu nhỏ."
        },
        {
          "id": "VACT27-P8-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "In paragraph 4, how do biodegradable plant-based coagulants help remove microplastics from water?",
          "options": [
            "By using sound waves to deflect plastic fibers into separate pipes.",
            "By melting synthetic fibers directly inside household washing machines.",
            "By binding tiny plastic particles into larger clumps so they sink and can be separated easily.",
            "By converting heavy metals into natural plankton for juvenile fish."
          ],
          "answer": 2,
          "explanation": "Đoạn 4 nêu rõ chất keo tụ nguồn gốc thực vật giúp kết cụm ('clump microplastics together') các hạt vi nhựa để chúng lắng xuống và tách ra dễ dàng."
        },
        {
          "id": "VACT27-P8-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "In paragraph 2, the word <strong>abrasion</strong> is closest in meaning to ______.",
          "options": [
            "gradual wearing away by friction",
            "rapid chemical freezing",
            "industrial recycling",
            "intentional waterproof coating"
          ],
          "answer": 0,
          "explanation": "'Abrasion of rubber vehicle tires along rain-slicked highways' = sự mài mòn lốp xe do ma sát với mặt đường ('gradual wearing away by friction')."
        },
        {
          "id": "VACT27-P8-052",
          "number": 52,
          "difficulty": 3,
          "prompt": "What key takeaway do experts emphasize in the final sentence of the passage?",
          "options": [
            "Water filtration technology alone is not enough unless combined with cutting plastic waste and improving material standards at the source.",
            "Acoustic wave separators have already eliminated microplastics from most major riverbeds.",
            "Upstream plastic reduction is unnecessary once washing-machine filters are widely installed.",
            "Governments should focus solely on ocean cleanup rather than inland river systems."
          ],
          "answer": 0,
          "explanation": "Câu cuối đoạn 4 nhấn mạnh: công nghệ lọc hạ nguồn chỉ thành công khi đi đôi với giảm nhựa dùng một lần và nâng chuẩn vật liệu lốp xe ngay từ thượng nguồn."
        }
      ]
    },
    {
      "unitId": "U8-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Architectural Acoustics & Physics",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Stepping into a world-class symphonic concert hall, listeners rarely notice that the room itself functions as the orchestra's largest musical instrument. Without a single electronic loudspeaker, a solo violin played softly at the front of the stage can ring out with crystalline clarity to a listener seated forty meters away in the top balcony—a feat governed by the subtle physics of architectural acoustics.</p><p class='mb-2'><strong>[2]</strong> When an instrument vibrates, sound waves reach a listener's ears in two distinct phases: <strong>direct sound</strong> traveling in a straight line from the stage, followed milliseconds later by <strong>early reflections</strong> bouncing off side walls, ceilings, and balconies. If those reflections arrive too slowly—more than about 50 milliseconds after the direct wave—the human ear perceives a distracting echo. When timed properly, however, lateral reflections from the side walls blend seamlessly with the direct sound, enveloping the audience in a rich sense of spaciousness.</p><p class='mb-2'><strong>[3]</strong> Acousticians quantify a hall's lingering resonance using <strong>reverberation time (RT60)</strong>—the number of seconds it takes for a loud sound to decay by 60 decibels after the source stops. Different performances demand sharply different values: spoken drama theaters aim for a crisp RT60 under 1.0 second so consonants stay intelligible, whereas grand romantic symphonies flourish around 2.0 seconds, allowing overlapping harmonies to bloom together in midair.</p><p class='mb-2'><strong>[4]</strong> Historically, many revered halls such as Vienna's Musikverein adopted a narrow rectangular “shoebox” geometry, whose parallel side walls naturally deliver strong early lateral reflections. Modern architects, seeking to seat larger audiences closer to the musicians, have popularized “vineyard” halls—like Berlin's Philharmonie—where seating tiers wrap around the stage like terraced hillsides, using angled low walls between sections to bounce lateral sound evenly across every row.</p><p class='mb-2'><strong>[5]</strong> Even the audience's clothing alters the room's acoustic balance, because upholstered seats and winter coats absorb high-frequency energy. To keep rehearsals sounding identical to sold-out concerts, acoustic engineers design seats whose fabric undersides match the sound absorption of a seated human body, and install motorized ceiling canopies or retractable wool banners to tune the hall for everything from chamber recitals to full orchestras.</p><p><strong>[6]</strong> Designing a great concert hall therefore demands an extraordinary marriage of wave physics, materials science, and artistic intuition—turning brick, timber, and air into living sound.</p>",
      "questions": [
        {
          "id": "VACT27-P8-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "Which statement best summarizes the main idea of the passage?",
          "options": [
            "Electronic loudspeakers are gradually replacing traditional architectural acoustics in symphonic venues.",
            "Modern vineyard concert halls have completely failed to match the sound quality of older shoebox venues.",
            "Spoken drama theaters require much longer reverberation times than grand symphonic orchestras.",
            "Concert hall designers apply wave physics, room geometry, and specialized materials to shape reflections and reverberation for optimal natural sound."
          ],
          "answer": 3,
          "explanation": "Toàn bài phân tích cách kiến trúc phòng hòa nhạc định hình âm thanh tự nhiên qua sóng trực tiếp/phản xạ sớm (đoạn 2), thời gian vang RT60 (đoạn 3), hình học phòng shoebox vs vineyard (đoạn 4), và vật liệu ghế/rèm điều chỉnh (đoạn 5)."
        },
        {
          "id": "VACT27-P8-054",
          "number": 54,
          "difficulty": 2,
          "prompt": "According to paragraph 2, what happens if reflected sound waves reach a listener's ears more than roughly 50 milliseconds after the direct sound?",
          "options": [
            "The listener hears a distracting echo rather than a seamless, spacious blend.",
            "The solo violin becomes completely inaudible in the top balcony.",
            "The sound waves merge smoothly to enhance musical warmth.",
            "The orchestra's instruments automatically drop in pitch."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 nêu rõ: nếu sóng phản xạ đến chậm hơn khoảng 50 mili-giây sau sóng trực tiếp, tai người sẽ nghe thành tiếng vọng gây khó chịu ('distracting echo')."
        },
        {
          "id": "VACT27-P8-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "According to paragraph 3, why do spoken drama theaters aim for a much shorter reverberation time (under 1.0 second) than symphonic concert halls (around 2.0 seconds)?",
          "options": [
            "So that spoken consonants remain crisp and easy to understand rather than blurring together.",
            "Because drama theaters are always constructed using narrow rectangular shoebox designs.",
            "Because human voices produce louder decibel levels than full symphony orchestras.",
            "So that actors can rely on electronic loudspeakers instead of natural voice projection."
          ],
          "answer": 0,
          "explanation": "Đoạn 3 giải thích: kịch nói cần RT60 dưới 1 giây để phụ âm sắc nét, rõ lời ('intelligible'), còn giao hưởng cần ~2 giây để các hòa âm ngân vang quyện vào nhau."
        },
        {
          "id": "VACT27-P8-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "How do modern <strong>“vineyard”</strong> concert halls (paragraph 4) compensate for not having close parallel side walls like rectangular “shoebox” halls?",
          "options": [
            "They install hidden electronic amplifiers beneath every row of seats.",
            "They require audiences to sit only in the front half of the auditorium.",
            "They use angled low walls dividing terraced seating sections to bounce early lateral reflections evenly to listeners.",
            "They lower the ceiling to within two meters of the musicians' heads."
          ],
          "answer": 2,
          "explanation": "Đoạn 4 nêu rõ: phòng hòa nhạc kiểu 'vườn nho' (vineyard) chia bậc ghế quanh sân khấu và dùng các bức tường thấp vát góc giữa các khu ghế để phản xạ âm ngang đều khắp các hàng ghế."
        },
        {
          "id": "VACT27-P8-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "In paragraph 3, the word <strong>intelligible</strong> is closest in meaning to ______.",
          "options": [
            "clear and understandable",
            "emotionally overwhelming",
            "extremely quiet",
            "technically complex"
          ],
          "answer": 0,
          "explanation": "'so consonants stay intelligible' = để các phụ âm giữ được sự rõ ràng, dễ nghe hiểu ('clear and understandable')."
        },
        {
          "id": "VACT27-P8-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "According to paragraph 5, why do acoustic engineers craft concert hall seats with fabric undersides that match the sound absorption of a seated person?",
          "options": [
            "To prevent winter coats from slipping off upholstered seats during performances.",
            "To block all low-frequency sound waves from reaching the balconies.",
            "To reduce the manufacturing cost of wooden auditorium chairs.",
            "So that empty-hall rehearsals have the same acoustic balance as full, sold-out concerts."
          ],
          "answer": 3,
          "explanation": "Đoạn 5 giải thích trực tiếp: để buổi tập luyện (khi ghế trống) có âm hưởng giống hệt buổi biểu diễn kín khán giả, mặt dưới ghế khi gập lên được thiết kế hấp thụ âm tương đương một người đang ngồi."
        },
        {
          "id": "VACT27-P8-059",
          "number": 59,
          "difficulty": 2,
          "prompt": "What purpose do motorized ceiling canopies and retractable wool banners serve in modern concert halls (paragraph 5)?",
          "options": [
            "They adjust the hall's acoustics to suit different performance sizes, from small chamber recitals to full orchestras.",
            "They decorate the auditorium walls for seasonal holiday festivals.",
            "They generate artificial echoes longer than 50 milliseconds for dramatic effect.",
            "They circulate warm air through the seating tiers during winter concerts."
          ],
          "answer": 0,
          "explanation": "Cuối đoạn 5 nêu rõ: tán trần cơ giới và rèm len thu gọn giúp 'lên dây' điều chỉnh âm học của khán phòng linh hoạt từ hòa tấu thính phòng nhỏ đến dàn nhạc giao hưởng lớn."
        },
        {
          "id": "VACT27-P8-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "Why does the author call the concert hall <strong>“the orchestra's largest musical instrument”</strong> in paragraph 1?",
          "options": [
            "Because the room's physical shape and surfaces actively shape, amplify, and enrich the sound produced on stage.",
            "Because orchestral musicians physically strike the wooden walls during romantic symphonies.",
            "Because concert halls are built exclusively by violin makers rather than architects.",
            "Because modern halls cannot operate without giant pipes built into their balconies."
          ],
          "answer": 0,
          "explanation": "Toàn bài chứng minh hình khối, tường phản xạ và vật liệu của phòng hòa nhạc trực tiếp cộng hưởng, khuếch đại và định hình chất lượng âm thanh tự nhiên như một nhạc cụ khổng lồ."
        }
      ]
    },
    {
      "unitId": "U8-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Tam thức bậc hai - Điều kiện phương trình có hai nghiệm trái dấu",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-061",
          "number": 61,
          "difficulty": 1,
          "prompt": "Có bao nhiêu giá trị nguyên của tham số m để phương trình bậc hai x<sup>2</sup> − 2mx + (m<sup>2</sup> − 9) = 0 có hai nghiệm thực trái dấu?",
          "options": [
            "3.",
            "4.",
            "5.",
            "6."
          ],
          "answer": 2,
          "explanation": "Phương trình bậc hai ax<sup>2</sup> + bx + c = 0 có hai nghiệm trái dấu ⇔ a·c < 0 ⇔ m<sup>2</sup> − 9 < 0 ⇔ −3 < m < 3. Các giá trị nguyên là {−2; −1; 0; 1; 2}, có đúng 5 giá trị."
        }
      ]
    },
    {
      "unitId": "U8-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Giới hạn tại âm vô cực chứa căn thức",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Giá trị của giới hạn L = lim<sub>x→−∞</sub> [√(4x<sup>2</sup> + 3x − 1) + x] / (2x − 5) bằng:",
          "options": [
            "−3/2.",
            "−1/2.",
            "1/2.",
            "3/2."
          ],
          "answer": 1,
          "explanation": "Khi x → −∞ thì x < 0 nên √(x<sup>2</sup>) = |x| = −x. Chia cả tử và mẫu cho x (âm): tử số tiến về −2 + 1 = −1, mẫu số tiến về 2 ⇒ L = −1/2."
        }
      ]
    },
    {
      "unitId": "U8-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Bất phương trình logarit khác cơ số",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-063",
          "number": 63,
          "difficulty": 2,
          "prompt": "Số nghiệm nguyên của bất phương trình log<sub>2</sub>(x − 1) ≤ log<sub>4</sub>(x + 5) là:",
          "options": [
            "2.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 1,
          "explanation": "Điều kiện x > 1. Đưa về cùng cơ số 4: log<sub>2</sub>(x − 1) = log<sub>4</sub>[(x − 1)<sup>2</sup>] ≤ log<sub>4</sub>(x + 5) ⇔ (x − 1)<sup>2</sup> ≤ x + 5 ⇔ x<sup>2</sup> − 3x − 4 ≤ 0 ⇔ −1 ≤ x ≤ 4. Kết hợp x > 1 thu được 1 < x ≤ 4 ⇒ các nghiệm nguyên là {2; 3; 4} (3 nghiệm)."
        }
      ]
    },
    {
      "unitId": "U8-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng hàm số mũ - Bài toán vay trả góp đều hằng tháng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-064",
          "number": 64,
          "difficulty": 3,
          "prompt": "Một người vay ngân hàng <strong>100 triệu đồng</strong> với lãi suất <strong>1%/tháng</strong> theo thể thức trả góp đều: cuối mỗi tháng trả đúng một khoản tiền cố định m (triệu đồng) liên tiếp trong <strong>12 tháng</strong> thì hết sạch nợ. Biết công thức khoản trả đều là m = A·r·(1 + r)<sup>n</sup> / [(1 + r)<sup>n</sup> − 1]. Số tiền m phải trả mỗi tháng (làm tròn đến hàng phần trăm) là:",
          "options": [
            "8,33 triệu đồng.",
            "8,65 triệu đồng.",
            "8,88 triệu đồng.",
            "9,33 triệu đồng."
          ],
          "answer": 2,
          "explanation": "Thay A = 100, r = 0,01, n = 12 vào công thức: m = 100 · 0,01 · (1,01)<sup>12</sup> / [(1,01)<sup>12</sup> − 1] ≈ 1,126825 / 0,126825 ≈ 8,88 triệu đồng/tháng."
        }
      ]
    },
    {
      "unitId": "U8-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp - Đếm số đường chéo của đa giác lồi",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-065",
          "number": 65,
          "difficulty": 1,
          "prompt": "Một đa giác lồi có đúng 12 đỉnh. Tổng số <strong>đường chéo</strong> của đa giác lồi này bằng:",
          "options": [
            "48.",
            "54.",
            "60.",
            "66."
          ],
          "answer": 1,
          "explanation": "Số đoạn thẳng nối 2 đỉnh bất kỳ là C<sub>12</sub><sup>2</sup> = 66, trừ đi 12 cạnh của đa giác ⇒ số đường chéo = 66 − 12 = 54."
        }
      ]
    },
    {
      "unitId": "U8-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Số cạnh của đồ thị cây và rừng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-066",
          "number": 66,
          "difficulty": 2,
          "prompt": "Một đồ thị vô hướng không có chu trình (đồ thị rừng) gồm <strong>18 đỉnh</strong> và tách thành đúng <strong>4 thành phần liên thông</strong> (tức 4 cây rời nhau). Tổng số cạnh của đồ thị đó bằng:",
          "options": [
            "13.",
            "14.",
            "15.",
            "17."
          ],
          "answer": 1,
          "explanation": "Mỗi cây có v đỉnh thì có đúng v − 1 cạnh. Một rừng gồm n đỉnh và k thành phần liên thông có tổng số cạnh E = n − k = 18 − 4 = 14 cạnh."
        }
      ]
    },
    {
      "unitId": "U8-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Hàm số lượng giác - Chu kì tuần hoàn cơ sở",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-067",
          "number": 67,
          "difficulty": 1,
          "prompt": "Chu kì tuần hoàn cơ sở T của hàm số y = cos(3x − π/4) + 2 là:",
          "options": [
            "π / 3.",
            "π.",
            "2π / 3.",
            "6π."
          ],
          "answer": 2,
          "explanation": "Hàm số y = cos(ax + b) + c có chu kì tuần hoàn cơ sở T = 2π / |a| = 2π / 3."
        }
      ]
    },
    {
      "unitId": "U8-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Góc giữa hai đường thẳng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-068",
          "number": 68,
          "difficulty": 2,
          "prompt": "Trong mặt phẳng tọa độ Oxy, góc giữa hai đường thẳng d<sub>1</sub>: x − 2y + 3 = 0 và d<sub>2</sub>: 3x − y + 1 = 0 bằng:",
          "options": [
            "30°.",
            "45°.",
            "60°.",
            "90°."
          ],
          "answer": 1,
          "explanation": "Hai vectơ pháp tuyến là n<sub>1</sub> = (1; −2) và n<sub>2</sub> = (3; −1). Ta có cos φ = |1·3 + (−2)(−1)| / (√5 · √10) = 5 / (5√2) = 1/√2 ⇒ φ = 45°."
        }
      ]
    },
    {
      "unitId": "U8-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Tương giao đồ thị hàm phân thức 1/1 và đường thẳng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-069",
          "number": 69,
          "difficulty": 2,
          "prompt": "Đường thẳng d: y = x + 1 cắt đồ thị hàm số y = (2x − 1)/(x − 1) tại hai điểm phân biệt A và B. Độ dài đoạn thẳng AB bằng:",
          "options": [
            "2.",
            "4√2.",
            "4.",
            "2√2."
          ],
          "answer": 3,
          "explanation": "Phương trình hoành độ giao điểm (x ≠ 1): (2x − 1)/(x − 1) = x + 1 ⇔ 2x − 1 = x<sup>2</sup> − 1 ⇔ x<sup>2</sup> − 2x = 0 ⇔ x = 0 (y = 1) hoặc x = 2 (y = 3). Khoảng cách AB = √[(2 − 0)<sup>2</sup> + (3 − 1)<sup>2</sup>] = √8 = 2√2."
        }
      ]
    },
    {
      "unitId": "U8-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Tích phân hàm chẵn – hàm lẻ trên đoạn đối xứng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-070",
          "number": 70,
          "difficulty": 2,
          "prompt": "Giá trị của tích phân I = ∫<sub>−2</sub><sup>2</sup> (x<sup>3</sup>cos x + 3x<sup>2</sup> − 1)dx bằng:",
          "options": [
            "6.",
            "10.",
            "12.",
            "16."
          ],
          "answer": 2,
          "explanation": "Vì g(x) = x<sup>3</sup>cos x là hàm số lẻ trên đoạn đối xứng [−2; 2] nên ∫<sub>−2</sub><sup>2</sup> x<sup>3</sup>cos x dx = 0. Phần còn lại là hàm chẵn: I = 2∫<sub>0</sub><sup>2</sup> (3x<sup>2</sup> − 1)dx = 2(x<sup>3</sup> − x)|<sub>0</sub><sup>2</sup> = 2(8 − 2) = 12."
        }
      ]
    },
    {
      "unitId": "U8-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Diện tích hình phẳng giới hạn bởi 3 đường",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Diện tích hình phẳng nằm trong góc phần tư thứ nhất (x ≥ 0, y ≥ 0) giới hạn bởi parabol y = x<sup>2</sup>, đường thẳng y = 2 − x và trục hoành y = 0 bằng:",
          "options": [
            "2/3.",
            "5/6.",
            "7/6.",
            "4/3."
          ],
          "answer": 1,
          "explanation": "Trong góc phần tư thứ nhất, y = x<sup>2</sup> cắt y = 2 − x tại x = 1; đường thẳng y = 2 − x cắt Ox tại x = 2. Chia hai miền: S = ∫<sub>0</sub><sup>1</sup> x<sup>2</sup>dx + ∫<sub>1</sub><sup>2</sup> (2 − x)dx = 1/3 + 1/2 = 5/6."
        }
      ]
    },
    {
      "unitId": "U8-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Tối ưu vật liệu chế tạo vỏ lon hình trụ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P8-072",
          "number": 72,
          "difficulty": 3,
          "prompt": "Một nhà máy cần chế tạo các vỏ lon hình trụ kín hai đáy có thể tích cố định <strong>V = 16π cm<sup>3</sup></strong>. Để lượng vật liệu (diện tích toàn phần S<sub>tp</sub>) làm mỗi vỏ lon là <strong>ít nhất</strong>, bán kính đáy r của vỏ lon phải bằng:",
          "options": [
            "1 cm.",
            "2√2 cm.",
            "2 cm.",
            "4 cm."
          ],
          "answer": 2,
          "explanation": "Từ V = πr<sup>2</sup>h = 16π ⇒ h = 16/r<sup>2</sup>. Diện tích toàn phần S(r) = 2πr<sup>2</sup> + 2πrh = 2πr<sup>2</sup> + 32π/r. Đạo hàm S'(r) = 4πr − 32π/r<sup>2</sup> = 0 ⇔ r<sup>3</sup> = 8 ⇔ r = 2 cm (khi đó h = 4 cm = 2r và S<sub>min</sub> = 24π cm<sup>2</sup>)."
        }
      ]
    },
    {
      "unitId": "U8-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Cực trị hàm bậc ba kết hợp định lí Viète",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Cho hàm số bậc ba y = (1/3)x<sup>3</sup> − (m + 1)x<sup>2</sup> + (m<sup>2</sup> + 2m − 3)x + 5 (với m là tham số thực) có hai điểm cực trị có hoành độ là x<sub>1</sub>, x<sub>2</sub>.</p>",
      "questions": [
        {
          "id": "VACT27-P8-073",
          "number": 73,
          "difficulty": 2,
          "prompt": "Khoảng cách giữa hai hoành độ cực trị |x<sub>1</sub> − x<sub>2</sub>| luôn bằng một hằng số không phụ thuộc vào m. Hằng số đó là:",
          "options": [
            "2.",
            "3.",
            "4.",
            "6."
          ],
          "answer": 2,
          "explanation": "y' = x<sup>2</sup> − 2(m + 1)x + (m<sup>2</sup> + 2m − 3) = 0 có Δ' = (m + 1)<sup>2</sup> − (m<sup>2</sup> + 2m − 3) = 4 > 0 ∀m ⇒ hai nghiệm là x<sub>1</sub> = m − 1 và x<sub>2</sub> = m + 3 ⇒ |x<sub>2</sub> − x<sub>1</sub>| = 4."
        },
        {
          "id": "VACT27-P8-074",
          "number": 74,
          "difficulty": 3,
          "prompt": "Tổng tất cả các giá trị thực của tham số m thỏa mãn x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 26 bằng:",
          "options": [
            "−4.",
            "−2.",
            "2.",
            "4."
          ],
          "answer": 1,
          "explanation": "Thay x<sub>1</sub> = m − 1 và x<sub>2</sub> = m + 3: (m − 1)<sup>2</sup> + (m + 3)<sup>2</sup> = 26 ⇔ 2m<sup>2</sup> + 4m + 10 = 26 ⇔ m<sup>2</sup> + 2m − 8 = 0 ⇔ m = 2 hoặc m = −4. Tổng các giá trị m = 2 + (−4) = −2."
        }
      ]
    },
    {
      "unitId": "U8-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học Oxyz - Mặt cầu tiếp xúc mặt phẳng & Tọa độ tiếp điểm",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Trong không gian tọa độ Oxyz, cho mặt cầu (S) có tâm I(2; −1; 3) và tiếp xúc với mặt phẳng (P): 2x − y + 2z + 7 = 0 tại tiếp điểm H.</p>",
      "questions": [
        {
          "id": "VACT27-P8-075",
          "number": 75,
          "difficulty": 1,
          "prompt": "Bán kính R của mặt cầu (S) bằng:",
          "options": [
            "3.",
            "4.",
            "6.",
            "9."
          ],
          "answer": 2,
          "explanation": "Vì (S) tiếp xúc với (P) nên R = d(I, (P)) = |2(2) − (−1) + 2(3) + 7| / √(2<sup>2</sup> + (−1)<sup>2</sup> + 2<sup>2</sup>) = |4 + 1 + 6 + 7| / 3 = 18 / 3 = 6."
        },
        {
          "id": "VACT27-P8-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Tọa độ tiếp điểm H của mặt cầu (S) và mặt phẳng (P) là:",
          "options": [
            "H(−2; 1; −1).",
            "H(6; −3; 7).",
            "H(0; 0; 1).",
            "H(−2; −1; 1)."
          ],
          "answer": 0,
          "explanation": "Đường thẳng IH qua I(2; −1; 3) nhận vectơ pháp tuyến n = (2; −1; 2) làm vectơ chỉ phương: x = 2 + 2t, y = −1 − t, z = 3 + 2t. Thay vào (P): 2(2 + 2t) − (−1 − t) + 2(3 + 2t) + 7 = 0 ⇔ 18 + 9t = 0 ⇔ t = −2 ⇒ H(−2; 1; −1)."
        }
      ]
    },
    {
      "unitId": "U8-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Cấp số nhân lùi vô hạn - Bài toán quả bóng nảy",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Một quả bóng cao su được thả rơi tự do từ độ cao <strong>h<sub>0</sub> = 16 m</strong> xuống sàn phẳng cứng. Giả sử sau mỗi lần chạm sàn, quả bóng lại nảy thẳng đứng lên đến độ cao đúng bằng <strong>3/4</strong> độ cao ngay trước lần chạm sàn đó.</p>",
      "questions": [
        {
          "id": "VACT27-P8-077",
          "number": 77,
          "difficulty": 1,
          "prompt": "Độ cao cực đại h<sub>2</sub> mà quả bóng đạt được sau lần chạm sàn thứ hai bằng:",
          "options": [
            "6 m.",
            "8 m.",
            "9 m.",
            "12 m."
          ],
          "answer": 2,
          "explanation": "Sau lần chạm sàn thứ nhất: h<sub>1</sub> = 16 × (3/4) = 12 m. Sau lần chạm sàn thứ hai: h<sub>2</sub> = 12 × (3/4) = 9 m."
        },
        {
          "id": "VACT27-P8-078",
          "number": 78,
          "difficulty": 3,
          "prompt": "Giả sử quá trình nảy kéo dài vô hạn theo đúng quy luật trên, tổng quãng đường thẳng đứng S mà quả bóng di chuyển cho đến khi dừng hẳn bằng:",
          "options": [
            "64 m.",
            "96 m.",
            "112 m.",
            "128 m."
          ],
          "answer": 2,
          "explanation": "Quãng đường gồm lần rơi đầu h<sub>0</sub> = 16 m cộng với hai lần (lên và xuống) tổng cấp số nhân lùi vô hạn các độ cao nảy h<sub>1</sub> + h<sub>2</sub> + ... = h<sub>1</sub> / (1 − q) = 12 / (1 − 3/4) = 48 m. Tổng S = 16 + 2 × 48 = 112 m."
        }
      ]
    },
    {
      "unitId": "U8-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Đọc đồ thị hàm số đạo hàm y = f'(x) (SVG)",
      "passage": "<p class='mb-2'><strong>Dựa vào đồ thị hàm số đạo hàm y = f'(x) dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p class='mb-2'>Cho hàm số y = f(x) có đạo hàm f'(x) liên tục trên ℝ. Đồ thị hàm số y = f'(x) cắt trục hoành tại hai điểm x = −2 và x = 3, đồng thời <strong>tiếp xúc</strong> với trục hoành tại điểm x = 1 như hình vẽ:</p><div class=\"rounded-2xl border border-slate-200 bg-white overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Đồ thị của hàm số đạo hàm y = f'(x) liên tục trên ℝ</div><div class=\"p-3 sm:p-4\"><svg viewBox=\"0 0 540 220\" class=\"w-full h-auto block\" role=\"img\" aria-label=\"Đồ thị đạo hàm f phẩy cắt Ox tại -2 và 3, tiếp xúc tại 1\"><g stroke=\"#E2E8F0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"><line x1=\"112.9\" y1=\"25\" x2=\"112.9\" y2=\"200\" /><line x1=\"301.4\" y1=\"25\" x2=\"301.4\" y2=\"200\" /><line x1=\"427.1\" y1=\"25\" x2=\"427.1\" y2=\"200\" /></g><g stroke=\"#334155\" stroke-width=\"1.6\"><line x1=\"238.6\" y1=\"20\" x2=\"238.6\" y2=\"205\" /><line x1=\"40\" y1=\"130\" x2=\"505\" y2=\"130\" /></g><polyline fill=\"none\" stroke=\"#2563EB\" stroke-width=\"2.8\" points=\"87.7,36.4 90.9,51.2 94.0,65.1 97.1,78.0 100.3,90.1 103.4,101.3 106.6,111.6 109.7,121.2 112.9,130.0 116.0,138.1 119.1,145.5 122.3,152.2 125.4,158.2 128.6,163.7 131.7,168.5 134.9,172.9 138.0,176.6 141.1,179.9 144.3,182.7 147.4,185.1 150.6,187.0 153.7,188.6 156.9,189.7 160.0,190.5 163.1,191.0 166.3,191.1 169.4,191.0 172.6,190.6 175.7,190.0 178.9,189.1 182.0,188.1 185.1,186.8 188.3,185.4 191.4,183.8 194.6,182.1 197.7,180.3 200.9,178.4 204.0,176.4 207.1,174.3 210.3,172.2 213.4,170.0 216.6,167.8 219.7,165.6 222.9,163.3 226.0,161.1 229.1,158.9 232.3,156.7 235.4,154.6 238.6,152.5 241.7,150.5 244.9,148.5 248.0,146.6 251.1,144.8 254.3,143.1 257.4,141.4 260.6,139.9 263.7,138.4 266.9,137.1 270.0,135.9 273.1,134.7 276.3,133.7 279.4,132.9 282.6,132.1 285.7,131.5 288.9,130.9 292.0,130.5 295.1,130.2 298.3,130.1 301.4,130.0 304.6,130.1 307.7,130.2 310.9,130.5 314.0,130.9 317.1,131.3 320.3,131.9 323.4,132.5 326.6,133.3 329.7,134.1 332.9,134.9 336.0,135.8 339.1,136.8 342.3,137.8 345.4,138.8 348.6,139.9 351.7,140.9 354.9,142.0 358.0,143.0 361.1,144.0 364.3,145.0 367.4,145.9 370.6,146.7 373.7,147.5 376.9,148.1 380.0,148.7 383.1,149.1 386.3,149.3 389.4,149.4 392.6,149.3 395.7,149.0 398.9,148.4 402.0,147.7 405.1,146.6 408.3,145.3 411.4,143.6 414.6,141.7 417.7,139.3 420.9,136.6 424.0,133.5 427.1,130.0 430.3,126.0 433.4,121.6 436.6,116.6 439.7,111.1 442.9,105.1 446.0,98.5 449.1,91.2 452.3,83.3 455.4,74.8 458.6,65.5 461.7,55.6\" /><circle cx=\"112.9\" cy=\"130\" r=\"4\" fill=\"#1E3A8A\" /><circle cx=\"301.4\" cy=\"130\" r=\"4\" fill=\"#DC2626\" /><circle cx=\"427.1\" cy=\"130\" r=\"4\" fill=\"#1E3A8A\" /><g fill=\"#0F172A\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\"><text x=\"246.6\" y=\"28\">y = f'(x)</text><text x=\"512\" y=\"134\">x</text><text x=\"228.6\" y=\"146\" text-anchor=\"end\">O</text><text x=\"104.9\" y=\"148\" text-anchor=\"end\">−2</text><text x=\"301.4\" y=\"118\" text-anchor=\"middle\" fill=\"#DC2626\">1</text><text x=\"435.1\" y=\"148\" text-anchor=\"start\">3</text></g></svg></div></div>",
      "questions": [
        {
          "id": "VACT27-P8-079",
          "number": 79,
          "difficulty": 2,
          "prompt": "Hàm số y = f(x) đã cho có tất cả bao nhiêu <strong>điểm cực trị</strong>?",
          "options": [
            "1.",
            "2.",
            "3.",
            "4."
          ],
          "answer": 1,
          "explanation": "Điểm cực trị là điểm mà tại đó f'(x) đổi dấu. Đồ thị f'(x) đổi dấu từ (+) sang (−) tại x = −2 (cực đại) và từ (−) sang (+) tại x = 3 (cực tiểu); tại điểm tiếp xúc x = 1, f'(x) không đổi dấu (vẫn âm hai bên) nên không phải cực trị. Vậy có đúng 2 điểm cực trị."
        },
        {
          "id": "VACT27-P8-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Hàm số y = f(x) <strong>nghịch biến</strong> trên khoảng nào dưới đây?",
          "options": [
            "(−∞; −2).",
            "(−2; 3).",
            "(1; +∞).",
            "(3; +∞)."
          ],
          "answer": 1,
          "explanation": "Trên toàn khoảng (−2; 3), đồ thị y = f'(x) nằm hoàn toàn phía dưới trục hoành (chỉ bằng 0 tại đúng 1 điểm x = 1), tức f'(x) ≤ 0 ∀x ∈ (−2; 3) ⇒ hàm số y = f(x) nghịch biến trên (−2; 3)."
        },
        {
          "id": "VACT27-P8-081",
          "number": 81,
          "difficulty": 2,
          "prompt": "Xét hàm số y = f(x) trên đoạn [−2; 3], bất đẳng thức nào sau đây là <strong>đúng</strong>?",
          "options": [
            "f(−2) > f(0) > f(3).",
            "f(−2) < f(1) < f(3).",
            "f(1) > f(−2) > f(3).",
            "f(3) > f(2) > f(−2)."
          ],
          "answer": 0,
          "explanation": "Vì y = f(x) nghịch biến trên toàn đoạn [−2; 3] và −2 < 0 < 3 nên ta có thứ tự giảm dần: f(−2) > f(0) > f(3)."
        }
      ]
    },
    {
      "unitId": "U8-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Quy tắc cộng – nhân xác suất hệ thống máy chủ dự phòng",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Một trung tâm dữ liệu vận hành đồng thời <strong>3 máy chủ độc lập</strong> S<sub>1</sub>, S<sub>2</sub>, S<sub>3</sub> để phục vụ kỳ thi trực tuyến. Xác suất hoạt động ổn định trong suốt ca thi của S<sub>1</sub>, S<sub>2</sub>, S<sub>3</sub> lần lượt là <strong>0,9</strong>; <strong>0,8</strong> và <strong>0,7</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P8-082",
          "number": 82,
          "difficulty": 1,
          "prompt": "Xác suất để <strong>cả 3 máy chủ</strong> cùng hoạt động ổn định trong suốt ca thi bằng:",
          "options": [
            "48,0%.",
            "50,4%.",
            "56,0%.",
            "72,0%."
          ],
          "answer": 1,
          "explanation": "Do 3 máy chủ độc lập: P(cả 3 ổn định) = 0,9 × 0,8 × 0,7 = 0,504 = 50,4%."
        },
        {
          "id": "VACT27-P8-083",
          "number": 83,
          "difficulty": 2,
          "prompt": "Hệ thống thi trực tuyến vẫn duy trì hoạt động bình thường miễn là có <strong>ít nhất 1 máy chủ</strong> hoạt động ổn định. Xác suất để hệ thống duy trì hoạt động bình thường bằng:",
          "options": [
            "98,4%.",
            "99,0%.",
            "99,4%.",
            "99,8%."
          ],
          "answer": 2,
          "explanation": "Dùng biến cố đối (cả 3 máy chủ đều gặp sự cố: 0,1 × 0,2 × 0,3 = 0,006): P(ít nhất 1 máy ổn định) = 1 − 0,006 = 0,994 = 99,4%."
        },
        {
          "id": "VACT27-P8-084",
          "number": 84,
          "difficulty": 3,
          "prompt": "Xác suất để trong ca thi có <strong>đúng 2 máy chủ</strong> hoạt động ổn định (và đúng 1 máy gặp sự cố) bằng:",
          "options": [
            "36,2%.",
            "39,8%.",
            "42,4%.",
            "45,0%."
          ],
          "answer": 1,
          "explanation": "Xét 3 trường hợp xung khắc: (S<sub>1</sub>, S<sub>2</sub> tốt, S<sub>3</sub> lỗi) + (S<sub>1</sub>, S<sub>3</sub> tốt, S<sub>2</sub> lỗi) + (S<sub>2</sub>, S<sub>3</sub> tốt, S<sub>1</sub> lỗi) = 0,9·0,8·0,3 + 0,9·0,2·0,7 + 0,1·0,8·0,7 = 0,216 + 0,126 + 0,056 = 0,398 = 39,8%."
        }
      ]
    },
    {
      "unitId": "U8-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Lăng trụ xiên & Góc cạnh bên với mặt đáy",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Cho hình lăng trụ xiên ABC.A'B'C' có đáy ABC là tam giác đều cạnh 2a. Cạnh bên AA' = 4a và tạo với mặt phẳng đáy (ABC) một góc bằng 60°.</p>",
      "questions": [
        {
          "id": "VACT27-P8-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Chiều cao h (khoảng cách giữa hai mặt phẳng đáy) của hình lăng trụ ABC.A'B'C' bằng:",
          "options": [
            "2a.",
            "2a√2.",
            "2a√3.",
            "4a."
          ],
          "answer": 2,
          "explanation": "Gọi H là hình chiếu vuông góc của A' lên (ABC) ⇒ góc giữa AA' và (ABC) là góc A'AH = 60° ⇒ chiều cao h = A'H = AA' · sin 60° = 4a · (√3 / 2) = 2a√3."
        },
        {
          "id": "VACT27-P8-086",
          "number": 86,
          "difficulty": 2,
          "prompt": "Thể tích V của khối lăng trụ xiên ABC.A'B'C' bằng:",
          "options": [
            "2a<sup>3</sup>.",
            "3a<sup>3</sup>.",
            "6a<sup>3</sup>.",
            "12a<sup>3</sup>."
          ],
          "answer": 2,
          "explanation": "Diện tích đáy tam giác đều cạnh 2a: S<sub>ABC</sub> = (2a)<sup>2</sup>·√3 / 4 = a<sup>2</sup>√3. Thể tích V = S<sub>ABC</sub> · h = (a<sup>2</sup>√3) · (2a√3) = 6a<sup>3</sup>."
        },
        {
          "id": "VACT27-P8-087",
          "number": 87,
          "difficulty": 1,
          "prompt": "Thể tích của khối tứ diện A'.ABC bằng:",
          "options": [
            "a<sup>3</sup>.",
            "2a<sup>3</sup>.",
            "3a<sup>3</sup>.",
            "4a<sup>3</sup>."
          ],
          "answer": 1,
          "explanation": "Khối chóp A'.ABC có cùng đáy ABC và cùng chiều cao h với khối lăng trụ nên V<sub>A'.ABC</sub> = (1/3)·V = (1/3)·6a<sup>3</sup> = 2a<sup>3</sup>."
        }
      ]
    },
    {
      "unitId": "U8-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Quy hoạch tuyến tính - Tối thiểu hóa chi phí khẩu phần dinh dưỡng",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Một bếp ăn vận động viên phối hợp hai loại thực phẩm dinh dưỡng X (x đơn vị) và Y (y đơn vị) để chuẩn bị khẩu phần hằng ngày. Mỗi đơn vị X cung cấp <strong>2 g đạm</strong> và <strong>4 mg vitamin</strong>; mỗi đơn vị Y cung cấp <strong>3 g đạm</strong> và <strong>1 mg vitamin</strong>. Khẩu phần mỗi ngày cần đạt tối thiểu <strong>18 g đạm</strong> và <strong>16 mg vitamin</strong>. Biết giá mua thực phẩm X là <strong>40 nghìn đồng/đơn vị</strong> và thực phẩm Y là <strong>30 nghìn đồng/đơn vị</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P8-088",
          "number": 88,
          "difficulty": 1,
          "prompt": "Hệ bất phương trình mô tả các điều kiện ràng buộc về dinh dưỡng của khẩu phần là:",
          "options": [
            "2x + 3y ≥ 18; 4x + y ≥ 16; x ≥ 0; y ≥ 0.",
            "2x + 3y ≤ 18; 4x + y ≤ 16; x ≥ 0; y ≥ 0.",
            "4x + 3y ≥ 18; 2x + y ≥ 16; x ≥ 0; y ≥ 0.",
            "40x + 30y ≥ 18; x + y ≥ 16; x ≥ 0; y ≥ 0."
          ],
          "answer": 0,
          "explanation": "Tổng lượng đạm: 2x + 3y ≥ 18; tổng lượng vitamin: 4x + y ≥ 16; điều kiện không âm: x ≥ 0, y ≥ 0."
        },
        {
          "id": "VACT27-P8-089",
          "number": 89,
          "difficulty": 2,
          "prompt": "Tọa độ đỉnh giao điểm M của hai đường thẳng biên 2x + 3y = 18 và 4x + y = 16 là:",
          "options": [
            "M(2; 8).",
            "M(3; 4).",
            "M(4; 3).",
            "M(6; 2)."
          ],
          "answer": 1,
          "explanation": "Giải hệ: nhân phương trình đầu với 2 được 4x + 6y = 36, trừ đi 4x + y = 16 ⇒ 5y = 20 ⇒ y = 4 ⇒ x = 3. Vậy M(3; 4)."
        },
        {
          "id": "VACT27-P8-090",
          "number": 90,
          "difficulty": 2,
          "prompt": "Chi phí thấp nhất để chuẩn bị một khẩu phần đạt đủ yêu cầu dinh dưỡng bằng:",
          "options": [
            "210 nghìn đồng.",
            "240 nghìn đồng.",
            "360 nghìn đồng.",
            "480 nghìn đồng."
          ],
          "answer": 1,
          "explanation": "Kiểm tra hàm chi phí C = 40x + 30y tại 3 đỉnh miền nghiệm: A(0; 16) cho 480; B(9; 0) cho 360; M(3; 4) cho 40·3 + 30·4 = 240 nghìn đồng (thấp nhất)."
        }
      ]
    },
    {
      "unitId": "U8-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Chọn tổ hợp 4/6 chuyên đề bằng mệnh đề kéo theo & bắc cầu",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Một sinh viên cần đăng ký đúng <strong>4 trong số 6 chuyên đề tự chọn</strong> gồm: <strong>AI (A), Blockchain (B), Cybersecurity (C), Data (D), Energy (E), FinTech (F)</strong>. Việc lựa chọn phải tuân thủ đầy đủ 5 quy định sau:</p><ul class='list-disc pl-5 space-y-1'><li>(1) Nếu chọn <strong>A</strong> thì bắt buộc phải chọn <strong>C</strong>.</li><li>(2) Nếu chọn <strong>B</strong> thì không được chọn <strong>E</strong>.</li><li>(3) Phải chọn ít nhất một trong hai chuyên đề <strong>D</strong> hoặc <strong>F</strong>.</li><li>(4) Nếu chọn đồng thời cả <strong>C</strong> và <strong>D</strong> thì không được chọn <strong>F</strong>.</li><li>(5) Nếu không chọn <strong>E</strong> thì bắt buộc phải chọn <strong>A</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P8-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Tổ hợp 4 chuyên đề nào sau đây là <strong>hợp lệ</strong>?",
          "options": [
            "A, B, C, E.",
            "A, C, D, F.",
            "B, C, D, F.",
            "A, C, D, E."
          ],
          "answer": 3,
          "explanation": "Kiểm tra: A vi phạm (2) (chọn cả B và E); B vi phạm (4) (chọn cả C, D và F); C vi phạm (5) (không chọn E nhưng lại không chọn A). Chỉ D (A, C, D, E) thỏa mãn trọn vẹn 5 quy định."
        },
        {
          "id": "VACT27-P8-092",
          "number": 92,
          "difficulty": 3,
          "prompt": "Hai chuyên đề nào sau đây <strong>bắt buộc luôn có mặt</strong> trong mọi tổ hợp 4 chuyên đề hợp lệ?",
          "options": [
            "A và C.",
            "B và D.",
            "C và E.",
            "D và F."
          ],
          "answer": 0,
          "explanation": "Biện luận theo E: nếu không chọn E thì theo (5) phải chọn A, rồi theo (1) phải chọn C. Nếu có chọn E thì theo phản đảo (2) không chọn B ⇒ còn lại đúng 5 môn {A, C, D, E, F}; mà vì phải chọn 4 trong 5 môn (tức bỏ đúng 1 môn), nếu bỏ A sẽ phải chọn cả {C, D, E, F} — vi phạm (4) (có cả C, D, F)! Suy ra khi chọn E cũng buộc phải chọn A và theo (1) phải chọn C. Vậy A và C luôn có mặt trong cả 4 tổ hợp hợp lệ."
        },
        {
          "id": "VACT27-P8-093",
          "number": 93,
          "difficulty": 2,
          "prompt": "Nếu sinh viên quyết định chọn chuyên đề <strong>B</strong> và không chọn chuyên đề <strong>D</strong>, thì danh sách đầy đủ 4 chuyên đề sinh viên đó đăng ký là:",
          "options": [
            "A, B, C, E.",
            "A, B, C, F.",
            "B, C, E, F.",
            "A, B, E, F."
          ],
          "answer": 1,
          "explanation": "Chọn B ⇒ theo (2) loại E ⇒ theo (5) bắt buộc chọn A ⇒ theo (1) bắt buộc chọn C. Không chọn D ⇒ theo (3) bắt buộc chọn F. Danh sách duy nhất là {A, B, C, F}."
        }
      ]
    },
    {
      "unitId": "U8-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Lưới 2 chiều (4 đại biểu – 4 quốc gia – 4 khung giờ)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Tại một hội nghị quốc tế, 4 trưởng đoàn gồm <strong>Anh, Bảo, Chi, Dũng</strong> đại diện cho 4 quốc gia khác nhau là <strong>Nhật Bản, Hàn Quốc, Đức, Pháp</strong>, lần lượt phát biểu ở 4 khung giờ khác nhau: <strong>8h, 9h, 10h, 11h</strong>. Biết các dữ kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li>Đại diện của <strong>Nhật Bản</strong> phát biểu lúc <strong>8h</strong> và người đó không phải là <strong>Anh</strong>.</li><li><strong>Chi</strong> đại diện cho nước <strong>Pháp</strong> và phát biểu <strong>ngay sau</strong> khung giờ của <strong>Bảo</strong>.</li><li>Đại diện của nước <strong>Đức</strong> phát biểu lúc <strong>11h</strong>.</li><li><strong>Anh</strong> không đại diện cho nước <strong>Đức</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P8-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Trưởng đoàn <strong>Anh</strong> đại diện cho quốc gia nào?",
          "options": [
            "Nhật Bản.",
            "Hàn Quốc.",
            "Đức.",
            "Pháp."
          ],
          "answer": 1,
          "explanation": "Chi đại diện Pháp; Anh không đại diện Nhật Bản (dữ kiện 1) và không đại diện Đức (dữ kiện 4) ⇒ Anh bắt buộc đại diện cho Hàn Quốc."
        },
        {
          "id": "VACT27-P8-095",
          "number": 95,
          "difficulty": 2,
          "prompt": "Trưởng đoàn <strong>Chi</strong> phát biểu vào khung giờ nào?",
          "options": [
            "8h.",
            "9h.",
            "10h.",
            "11h."
          ],
          "answer": 1,
          "explanation": "Hai quốc gia còn lại là Nhật Bản (8h) và Đức (11h) thuộc về Bảo và Dũng. Vì Chi phát biểu ngay sau Bảo nên Bảo không thể phát biểu lúc 11h ⇒ Bảo phải là đại diện Nhật Bản (8h), Dũng là đại diện Đức (11h). Khi đó Chi phát biểu ngay sau Bảo tức là lúc 9h (và Anh phát biểu lúc 10h)."
        },
        {
          "id": "VACT27-P8-096",
          "number": 96,
          "difficulty": 2,
          "prompt": "Ai là đại diện của nước <strong>Đức</strong> và phát biểu lúc <strong>11h</strong>?",
          "options": [
            "Anh.",
            "Bảo.",
            "Chi.",
            "Dũng."
          ],
          "answer": 3,
          "explanation": "Từ bảng lưới duy nhất đã giải: Bảo (Nhật Bản – 8h), Chi (Pháp – 9h), Anh (Hàn Quốc – 10h) và Dũng (Đức – 11h)."
        }
      ]
    },
    {
      "unitId": "U8-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Biểu đồ tròn kép (SVG) khi tổng quy mô thay đổi",
      "passage": "<p class='mb-2'><strong>Dựa vào biểu đồ tròn kép dưới đây để trả lời các câu từ 97 đến 99:</strong></p><div class=\"rounded-2xl border border-slate-200 bg-white overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Biểu đồ tròn kép thể hiện cơ cấu doanh thu 4 mảng dịch vụ của Công ty công nghệ T năm 2023 và 2025</div><div class=\"p-3 sm:p-4\"><svg viewBox=\"0 0 560 225\" class=\"w-full h-auto block\" role=\"img\" aria-label=\"Biểu đồ tròn kép cơ cấu doanh thu năm 2023 tổng 200 tỉ đồng và năm 2025 tổng 300 tỉ đồng\"><text x=\"145\" y=\"24\" fill=\"#0F172A\" font-size=\"13\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">Năm 2023 (Tổng: 200 tỉ đồng)</text><text x=\"415\" y=\"24\" fill=\"#0F172A\" font-size=\"13\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">Năm 2025 (Tổng: 300 tỉ đồng)</text><path d=\"M 145.0 118.0 L 145.0 46.0 A 72.0 72.0 0 0 1 217.0 118.0 Z\" fill=\"#1E3A8A\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" /><path d=\"M 145.0 118.0 L 217.0 118.0 A 72.0 72.0 0 0 1 86.8 160.3 Z\" fill=\"#2563EB\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" /><path d=\"M 145.0 118.0 L 86.8 160.3 A 72.0 72.0 0 0 1 86.8 75.7 Z\" fill=\"#60A5FA\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" /><path d=\"M 145.0 118.0 L 86.8 75.7 A 72.0 72.0 0 0 1 145.0 46.0 Z\" fill=\"#DBEAFE\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" /><text x=\"177.1\" y=\"89.9\" fill=\"#FFFFFF\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">25%</text><text x=\"159.0\" y=\"165.1\" fill=\"#FFFFFF\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">40%</text><text x=\"99.6\" y=\"122.0\" fill=\"#FFFFFF\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">20%</text><text x=\"124.4\" y=\"81.6\" fill=\"#1E3A8A\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">15%</text><path d=\"M 415.0 118.0 L 415.0 40.0 A 78.0 78.0 0 0 1 460.8 181.1 Z\" fill=\"#1E3A8A\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" /><path d=\"M 415.0 118.0 L 460.8 181.1 A 78.0 78.0 0 0 1 340.8 142.1 Z\" fill=\"#2563EB\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" /><path d=\"M 415.0 118.0 L 340.8 142.1 A 78.0 78.0 0 0 1 351.9 72.2 Z\" fill=\"#60A5FA\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" /><path d=\"M 415.0 118.0 L 351.9 72.2 A 78.0 78.0 0 0 1 415.0 40.0 Z\" fill=\"#DBEAFE\" stroke=\"#FFFFFF\" stroke-width=\"1.8\" /><text x=\"461.7\" y=\"106.8\" fill=\"#FFFFFF\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">40%</text><text x=\"399.8\" y=\"168.7\" fill=\"#FFFFFF\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">30%</text><text x=\"366.5\" y=\"114.3\" fill=\"#FFFFFF\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">15%</text><text x=\"392.7\" y=\"78.2\" fill=\"#1E3A8A\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">15%</text></svg><div class=\"flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 mt-2 pt-2.5 border-t border-slate-100 text-xs text-slate-700 font-medium\"><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-3 h-3 rounded-sm\" style=\"background:#1E3A8A\"></span>Điện toán đám mây (Cloud)</span><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-3 h-3 rounded-sm\" style=\"background:#2563EB\"></span>Phần mềm doanh nghiệp</span><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-3 h-3 rounded-sm\" style=\"background:#60A5FA\"></span>Thiết bị hạ tầng</span><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-3 h-3 rounded-sm\" style=\"background:#DBEAFE;border:1px solid #93C5FD\"></span>Tư vấn &amp; Đào tạo</span></div></div></div>",
      "questions": [
        {
          "id": "VACT27-P8-097",
          "number": 97,
          "difficulty": 2,
          "prompt": "So với năm 2023, doanh thu thực tế (tỉ đồng) của mảng <strong>Điện toán đám mây (Cloud)</strong> năm 2025 đã tăng bao nhiêu phần trăm (%)?",
          "options": [
            "60%.",
            "100%.",
            "120%.",
            "140%."
          ],
          "answer": 3,
          "explanation": "Doanh thu Cloud năm 2023 = 200 × 25% = 50 tỉ đồng; năm 2025 = 300 × 40% = 120 tỉ đồng. Mức tăng trưởng = (120 − 50) / 50 × 100% = 70 / 50 × 100% = 140%."
        },
        {
          "id": "VACT27-P8-098",
          "number": 98,
          "difficulty": 3,
          "prompt": "Mặc dù tỷ trọng giảm từ 40% xuống 30%, nhưng doanh thu thực tế (tỉ đồng) của mảng <strong>Phần mềm doanh nghiệp</strong> năm 2025 đã biến động như thế nào so với năm 2023?",
          "options": [
            "Giảm 10,0%.",
            "Giảm 25,0%.",
            "Tăng 12,5%.",
            "Tăng 20,0%."
          ],
          "answer": 2,
          "explanation": "Bẫy cơ cấu vs giá trị tuyệt đối: năm 2023 Phần mềm đạt 200 × 40% = 80 tỉ; năm 2025 đạt 300 × 30% = 90 tỉ ⇒ doanh thu thực tế TĂNG (90 − 80) / 80 × 100% = +12,5%."
        },
        {
          "id": "VACT27-P8-099",
          "number": 99,
          "difficulty": 1,
          "prompt": "Doanh thu mảng <strong>Điện toán đám mây (Cloud) năm 2025</strong> gấp bao nhiêu lần doanh thu mảng <strong>Phần mềm doanh nghiệp năm 2023</strong>?",
          "options": [
            "1,25 lần.",
            "1,50 lần.",
            "1,75 lần.",
            "2,00 lần."
          ],
          "answer": 1,
          "explanation": "Cloud năm 2025 đạt 120 tỉ đồng; Phần mềm năm 2023 đạt 80 tỉ đồng ⇒ tỷ số = 120 / 80 = 1,50 lần."
        }
      ]
    },
    {
      "unitId": "U8-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Bảng tỷ giá ngoại tệ kèm phí giao dịch & thuế VAT trên phí",
      "passage": "<p class='mb-2'><strong>Dựa vào bảng tỷ giá ngoại tệ dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Biết quy định giao dịch tại Ngân hàng M: khi khách hàng mang ngoại tệ đến <strong>bán cho ngân hàng</strong> (áp dụng tỷ giá Mua vào) thì được miễn phí; khi khách hàng <strong>mua ngoại tệ từ ngân hàng</strong> (áp dụng tỷ giá Bán ra) thì phải trả thêm <strong>phí giao dịch bằng 0,4%</strong> giá trị giao dịch quy đổi sang VND, cộng thêm <strong>thuế VAT bằng 10% tính trên tiền phí giao dịch đó</strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng tỷ giá ngoại tệ niêm yết tại Ngân hàng thương mại M (đơn vị: VND / 1 đơn vị ngoại tệ)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Loại ngoại tệ</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Tỷ giá Ngân hàng MUA VÀO</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Tỷ giá Ngân hàng BÁN RA</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Đô la Mỹ (USD)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">24.500</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">25.000</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Euro (EUR)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">27.000</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">27.800</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Yên Nhật (JPY)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">165</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">175</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P8-100",
          "number": 100,
          "difficulty": 1,
          "prompt": "Anh Nam mang <strong>1.000 EUR</strong> tiền mặt đến bán cho Ngân hàng M để đổi lấy VND. Số tiền VND anh Nam nhận về bằng:",
          "options": [
            "27.000.000 VND.",
            "27.400.000 VND.",
            "27.800.000 VND.",
            "26.881.200 VND."
          ],
          "answer": 0,
          "explanation": "Khách hàng bán ngoại tệ cho ngân hàng áp dụng cột tỷ giá 'Ngân hàng MUA VÀO' (27.000 VND/EUR) và được miễn phí ⇒ nhận về 1.000 × 27.000 = 27.000.000 VND."
        },
        {
          "id": "VACT27-P8-101",
          "number": 101,
          "difficulty": 3,
          "prompt": "Chị Hoa đến Ngân hàng M để <strong>mua 2.000 USD</strong> phục vụ chuyến công tác. Tính cả tiền mua ngoại tệ, phí giao dịch 0,4% và thuế VAT 10% trên phí, tổng số tiền VND chị Hoa phải thanh toán bằng:",
          "options": [
            "50.000.000 VND.",
            "50.200.000 VND.",
            "50.220.000 VND.",
            "55.200.000 VND."
          ],
          "answer": 2,
          "explanation": "Khách hàng mua ngoại tệ áp dụng tỷ giá 'Ngân hàng BÁN RA' (25.000 VND/USD) ⇒ giá trị gốc = 2.000 × 25.000 = 50.000.000 VND. Phí giao dịch = 0,4% × 50.000.000 = 200.000 VND. Thuế VAT (10% trên phí) = 10% × 200.000 = 20.000 VND. Tổng thanh toán = 50.000.000 + 200.000 + 20.000 = 50.220.000 VND."
        },
        {
          "id": "VACT27-P8-102",
          "number": 102,
          "difficulty": 2,
          "prompt": "Giả sử một khách hàng thân thiết được miễn hoàn toàn phí và thuế khi mua ngoại tệ. Người này bán <strong>1.400 USD</strong> cho Ngân hàng M rồi dùng toàn bộ số VND vừa thu được để mua <strong>Yên Nhật (JPY)</strong>. Số Yên Nhật người đó nhận được là:",
          "options": [
            "196.000 JPY.",
            "200.000 JPY.",
            "207.878 JPY.",
            "212.121 JPY."
          ],
          "answer": 0,
          "explanation": "Bán 1.400 USD theo tỷ giá Mua vào (24.500): thu về 1.400 × 24.500 = 34.300.000 VND. Dùng 34.300.000 VND mua JPY theo tỷ giá Bán ra (175): nhận được 34.300.000 / 175 = 196.000 JPY."
        }
      ]
    },
    {
      "unitId": "U8-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Điện phân dung dịch CuSO4 & Định luật Faraday)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Điện phân dung dịch là quá trình oxi hóa – khử xảy ra trên bề mặt các điện cực dưới tác dụng của dòng điện một chiều. Khi điện phân dung dịch <strong>CuSO<sub>4</sub> dư</strong> với hai điện cực trơ (graphit), tại <strong>cathode (cực âm)</strong> xảy ra quá trình khử ion Cu<sup>2+</sup> thành kim loại đồng bám lên điện cực: <strong>Cu<sup>2+</sup> + 2e → Cu</strong>; tại <strong>anode (cực dương)</strong> xảy ra quá trình oxi hóa nước giải phóng khí oxi: <strong>2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e</strong>.</p><p>Theo định luật Faraday, số mol electron trao đổi ở mỗi điện cực được tính bằng <strong>n<sub>e</sub> = (I · t) / F</strong>, với I là cường độ dòng điện (A), t là thời gian điện phân (s) và hằng số Faraday <strong>F = 96.500 C/mol</strong>. Trong một thí nghiệm, người ta tiến hành điện phân dung dịch CuSO<sub>4</sub> dư bằng dòng điện một chiều có cường độ không đổi <strong>I = 5,0 A</strong> trong thời gian <strong>t = 3.860 giây</strong> (biết nguyên tử khối Cu = 64 và thể tích 1 mol khí ở điều kiện chuẩn 25°C, 1 bar là 24,79 L).</p>",
      "questions": [
        {
          "id": "VACT27-P8-103",
          "number": 103,
          "difficulty": 2,
          "prompt": "Khối lượng kim loại đồng (Cu) thu được bám trên cathode sau 3.860 giây điện phân bằng:",
          "options": [
            "3,2 g.",
            "6,4 g.",
            "9,6 g.",
            "12,8 g."
          ],
          "answer": 1,
          "explanation": "Số mol electron trao đổi: n<sub>e</sub> = (I·t) / F = (5,0 × 3.860) / 96.500 = 19.300 / 96.500 = 0,20 mol. Vì Cu<sup>2+</sup> + 2e → Cu nên n(Cu) = n<sub>e</sub> / 2 = 0,10 mol ⇒ m(Cu) = 0,10 × 64 = 6,4 g."
        },
        {
          "id": "VACT27-P8-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Số mol và thể tích khí O<sub>2</sub> (đkc, làm tròn đến chữ số thập phân thứ hai) thoát ra ở anode trong thời gian trên lần lượt là:",
          "options": [
            "0,05 mol và 1,24 L.",
            "0,10 mol và 2,48 L.",
            "0,20 mol và 4,96 L.",
            "0,025 mol và 0,62 L."
          ],
          "answer": 0,
          "explanation": "Theo bán phản ứng 2H<sub>2</sub>O → O<sub>2</sub> + 4H<sup>+</sup> + 4e, số mol O<sub>2</sub> = n<sub>e</sub> / 4 = 0,20 / 4 = 0,05 mol ⇒ V(O<sub>2</sub>) = 0,05 × 24,79 ≈ 1,24 L."
        },
        {
          "id": "VACT27-P8-105",
          "number": 105,
          "difficulty": 2,
          "prompt": "Trong suốt quá trình điện phân dung dịch CuSO<sub>4</sub> dư trên (trước khi hết Cu<sup>2+</sup>), giá trị <strong>pH của dung dịch</strong> thay đổi như thế nào?",
          "options": [
            "Giảm dần vì tại anode liên tục sinh ra ion H<sup>+</sup> (tạo H<sub>2</sub>SO<sub>4</sub> trong dung dịch).",
            "Tăng dần vì tại cathode liên tục sinh ra ion OH<sup>−</sup>.",
            "Hoàn toàn không thay đổi vì chỉ có nước bay hơi.",
            "Tăng vọt lên trên 12 ngay khi bắt đầu đóng mạch điện."
          ],
          "answer": 0,
          "explanation": "Phương trình điện phân tổng quát: 2CuSO<sub>4</sub> + 2H<sub>2</sub>O → 2Cu + O<sub>2</sub> + 2H<sub>2</sub>SO<sub>4</sub>. Lượng ion H<sup>+</sup> tăng dần làm tính axit mạnh lên ⇒ pH của dung dịch giảm dần."
        }
      ]
    },
    {
      "unitId": "U8-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Thí nghiệm giao thoa ánh sáng khe Y-âng)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Trong thí nghiệm Y-âng về giao thoa ánh sáng đơn sắc có bước sóng <strong>λ</strong>, hai khe hẹp song song cách nhau một khoảng <strong>a</strong> và đặt cách màn quan sát một khoảng <strong>D</strong>. Trên màn xuất hiện hệ vân sáng, vân tối xen kẽ đều đặn đối xứng qua vân sáng trung tâm O. Khoảng vân (khoảng cách giữa hai vân sáng liên tiếp hoặc hai vân tối liên tiếp) được tính theo công thức <strong>i = (λ·D) / a</strong>. Tọa độ vân sáng bậc k là <strong>x<sub>s</sub> = k·i</strong> (k ∈ ℤ); tọa độ vân tối thứ n (tính từ vân trung tâm ra một phía, n = 1, 2, 3...) là <strong>x<sub>t</sub> = (n − 0,5)·i</strong>.</p><p>Xét thí nghiệm Y-âng sử dụng ánh sáng đơn sắc màu cam có bước sóng <strong>λ = 0,60 μm</strong>, khoảng cách giữa hai khe <strong>a = 1,2 mm</strong> và khoảng cách từ mặt phẳng hai khe đến màn quan sát <strong>D = 2,0 m</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P8-106",
          "number": 106,
          "difficulty": 1,
          "prompt": "Khoảng vân i đo được trên màn quan sát trong thí nghiệm trên bằng:",
          "options": [
            "0,5 mm.",
            "1,0 mm.",
            "1,2 mm.",
            "2,0 mm."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức (với λ tính theo μm, D theo m, a theo mm thì i ra trực tiếp đơn vị mm): i = (0,60 × 2,0) / 1,2 = 1,0 mm."
        },
        {
          "id": "VACT27-P8-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Khoảng cách từ vân sáng trung tâm O đến <strong>vân tối thứ 5</strong> trên màn bằng:",
          "options": [
            "4,0 mm.",
            "4,5 mm.",
            "5,0 mm.",
            "5,5 mm."
          ],
          "answer": 1,
          "explanation": "Vân tối thứ 5 ứng với n = 5 ⇒ |x<sub>t5</sub>| = (5 − 0,5)·i = 4,5 × 1,0 = 4,5 mm."
        },
        {
          "id": "VACT27-P8-108",
          "number": 108,
          "difficulty": 2,
          "prompt": "Trên vùng giao thoa đối xứng qua vân trung tâm có bề rộng <strong>L = 11 mm</strong> (tức đoạn từ −5,5 mm đến +5,5 mm), tổng số <strong>vân sáng</strong> quan sát được là:",
          "options": [
            "9 vân sáng.",
            "10 vân sáng.",
            "11 vân sáng.",
            "12 vân sáng."
          ],
          "answer": 2,
          "explanation": "Điều kiện vân sáng trong đoạn [−5,5; 5,5]: −5,5 ≤ k·1,0 ≤ 5,5 ⇒ k ∈ {−5; −4; ...; 0; ...; 4; 5}. Tổng số vân sáng = 2 × 5 + 1 = 11 vân sáng."
        }
      ]
    },
    {
      "unitId": "U8-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Lưới thức ăn & Hiệu suất sinh thái)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin và sơ đồ lưới thức ăn dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Trong hệ sinh thái, năng lượng ánh sáng mặt trời được sinh vật sản xuất (thực vật) cố định qua quang hợp rồi truyền một chiều qua các bậc dinh dưỡng trong lưới thức ăn; ở mỗi bước chuyển bậc, phần lớn năng lượng (~90%) bị thất thoát qua hô hấp, nhiệt và chất thải. <strong>Hiệu suất sinh thái</strong> giữa bậc dinh dưỡng k+1 so với bậc dinh dưỡng liền trước k được tính bằng <strong>H = (Năng lượng bậc k+1 / Năng lượng bậc k) × 100%</strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-white overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Sơ đồ lưới thức ăn đơn giản hóa của một hệ sinh thái đồng cỏ tự nhiên</div><div class=\"p-3 sm:p-4\"><svg viewBox=\"0 0 540 165\" class=\"w-full h-auto block\" role=\"img\" aria-label=\"Sơ đồ lưới thức ăn từ Cỏ đến Châu chấu, Thỏ, Ếch, Rắn và Diều hâu\"><defs><marker id=\"arrBio\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\" /></marker></defs><g stroke=\"#475569\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#arrBio)\"><line x1=\"96\" y1=\"74\" x2=\"162\" y2=\"44\" /><line x1=\"96\" y1=\"90\" x2=\"162\" y2=\"120\" /><line x1=\"258\" y1=\"40\" x2=\"318\" y2=\"40\" /><line x1=\"258\" y1=\"124\" x2=\"318\" y2=\"124\" /><line x1=\"365\" y1=\"60\" x2=\"365\" y2=\"102\" /><line x1=\"412\" y1=\"46\" x2=\"452\" y2=\"70\" /><line x1=\"412\" y1=\"118\" x2=\"452\" y2=\"94\" /></g><rect x=\"16\" y=\"64\" width=\"80\" height=\"36\" rx=\"10\" fill=\"#DCFCE7\" stroke=\"#16A34A\" stroke-width=\"1.5\" /><text x=\"56\" y=\"86\" fill=\"#14532D\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">Cỏ</text><rect x=\"166\" y=\"22\" width=\"92\" height=\"36\" rx=\"10\" fill=\"#DBEAFE\" stroke=\"#2563EB\" stroke-width=\"1.5\" /><text x=\"212\" y=\"44\" fill=\"#1E3A8A\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">Châu chấu</text><rect x=\"166\" y=\"106\" width=\"92\" height=\"36\" rx=\"10\" fill=\"#DBEAFE\" stroke=\"#2563EB\" stroke-width=\"1.5\" /><text x=\"212\" y=\"128\" fill=\"#1E3A8A\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">Thỏ</text><rect x=\"322\" y=\"22\" width=\"88\" height=\"36\" rx=\"10\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"1.5\" /><text x=\"366\" y=\"44\" fill=\"#78350F\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">Ếch</text><rect x=\"322\" y=\"106\" width=\"88\" height=\"36\" rx=\"10\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"1.5\" /><text x=\"366\" y=\"128\" fill=\"#78350F\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">Rắn</text><rect x=\"454\" y=\"64\" width=\"76\" height=\"36\" rx=\"10\" fill=\"#FEE2E2\" stroke=\"#DC2626\" stroke-width=\"1.5\" /><text x=\"492\" y=\"86\" fill=\"#7F1D1D\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">Diều hâu</text></svg></div></div><p>Khảo sát năng lượng tích lũy theo bậc dinh dưỡng trên một khu đồng cỏ chuẩn ghi nhận: bậc 1 (<strong>Cỏ</strong>) tích lũy <strong>2.000.000 kcal</strong>; bậc 2 (<strong>Châu chấu &amp; Thỏ</strong>) tích lũy <strong>200.000 kcal</strong>; bậc 3 (<strong>Ếch &amp; Rắn</strong>) tích lũy <strong>20.000 kcal</strong>; bậc 4 (<strong>Diều hâu</strong>) tích lũy <strong>1.600 kcal</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P8-109",
          "number": 109,
          "difficulty": 2,
          "prompt": "Từ sơ đồ lưới thức ăn trên, có tất cả bao nhiêu <strong>chuỗi thức ăn</strong> kết thúc ở loài <strong>Diều hâu</strong>, và chuỗi thức ăn dài nhất gồm mấy mắt xích?",
          "options": [
            "2 chuỗi thức ăn; chuỗi dài nhất gồm 4 mắt xích.",
            "3 chuỗi thức ăn; chuỗi dài nhất gồm 5 mắt xích.",
            "4 chuỗi thức ăn; chuỗi dài nhất gồm 5 mắt xích.",
            "3 chuỗi thức ăn; chuỗi dài nhất gồm 4 mắt xích."
          ],
          "answer": 1,
          "explanation": "Liệt kê theo mũi tên từ Cỏ đến Diều hâu: (1) Cỏ → Châu chấu → Ếch → Diều hâu (4 mắt xích); (2) Cỏ → Châu chấu → Ếch → Rắn → Diều hâu (5 mắt xích); (3) Cỏ → Thỏ → Rắn → Diều hâu (4 mắt xích). Tổng cộng có 3 chuỗi và dài nhất gồm 5 mắt xích."
        },
        {
          "id": "VACT27-P8-110",
          "number": 110,
          "difficulty": 1,
          "prompt": "Hiệu suất sinh thái từ bậc dinh dưỡng thứ 3 (20.000 kcal) sang bậc dinh dưỡng thứ 4 (1.600 kcal) bằng:",
          "options": [
            "6%.",
            "8%.",
            "10%.",
            "12,5%."
          ],
          "answer": 1,
          "explanation": "H = (1.600 / 20.000) × 100% = 8%."
        },
        {
          "id": "VACT27-P8-111",
          "number": 111,
          "difficulty": 2,
          "prompt": "Vì sao trong các hệ sinh thái tự nhiên, chuỗi thức ăn hiếm khi kéo dài quá 5–6 mắt xích và sinh vật tiêu thụ bậc cao nhất (như Diều hâu) luôn có số lượng cá thể rất ít?",
          "options": [
            "Vì năng lượng truyền qua mỗi bậc dinh dưỡng bị thất thoát khoảng 90% qua hô hấp, tỏa nhiệt và chất thải, nên càng lên bậc cao năng lượng còn lại càng ít không đủ duy trì thêm nhiều bậc tiếp theo.",
            "Vì năng lượng được tái tuần hoàn 100% không hao hụt từ Diều hâu quay ngược về Cỏ.",
            "Vì thực vật (sinh vật sản xuất) chỉ hấp thụ được năng lượng từ động vật ăn thịt.",
            "Vì Diều hâu chỉ sống được ở những hệ sinh thái không có thực vật."
          ],
          "answer": 0,
          "explanation": "Năng lượng chảy một chiều và hao hụt ~90% qua mỗi bậc dinh dưỡng (tháp năng lượng thu hẹp rất nhanh từ đáy lên đỉnh), nên đến bậc 4–5 năng lượng còn lại quá nhỏ để nuôi thêm bậc cao hơn."
        }
      ]
    },
    {
      "unitId": "U8-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Vùng Tây Nguyên & Cây công nghiệp lâu năm)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Tây Nguyên là vùng duy nhất ở Việt Nam <strong>không giáp biển</strong>, nổi bật với địa hình các cao nguyên xếp tầng rộng lớn (Kon Tum, Pleiku, Đắk Lắk, Mơ Nông, Lâm Viên, Di Linh) được phủ bởi tầng <strong>đất đỏ badan</strong> dày, tơi xốp và giàu dinh dưỡng (chiếm hơn 66% diện tích đất badan cả nước). Kết hợp với khí hậu cận xích đạo có hai mùa mưa – khô rõ rệt và sự phân hóa mát mẻ theo độ cao, Tây Nguyên trở thành vùng chuyên canh cây công nghiệp lâu năm lớn nhất Việt Nam — dẫn đầu cả nước về diện tích và sản lượng <strong>cà phê</strong> (chiếm hơn 90% sản lượng cà phê cả nước), đồng thời giữ vị trí trọng điểm về hồ tiêu, cao su, sầu riêng và rau hoa ôn đới ở Đà Lạt.</p><p>Tuy vậy, mùa khô kéo dài 4–5 tháng (từ tháng 11 đến tháng 4 năm sau) gây thiếu nước tưới nghiêm trọng cho cây trồng và tăng nguy cơ cháy rừng; bên cạnh đó, việc phát triển nóng diện tích cây nông sản thiếu quy hoạch từng gây suy giảm diện tích rừng tự nhiên và lệ thuộc mạnh vào biến động giá nông sản thô thế giới. Để phát triển bền vững, Tây Nguyên đang ưu tiên mở rộng công nghiệp chế biến sâu cà phê – hồ tiêu, ứng dụng tưới tiết kiệm nước công nghệ cao, khôi phục độ che phủ rừng đầu nguồn và đầu tư các tuyến cao tốc kết nối trực tiếp xuống cảng biển Duyên hải Nam Trung Bộ và Đông Nam Bộ.</p>",
      "questions": [
        {
          "id": "VACT27-P8-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Đặc điểm vị trí địa lý và thổ nhưỡng nổi bật nhất của vùng Tây Nguyên được đề cập trong đoạn 1 là gì?",
          "options": [
            "Là vùng duy nhất không giáp biển ở Việt Nam và sở hữu diện tích đất đỏ badan màu mỡ rộng lớn nhất cả nước (trên 66% cả nước).",
            "Có đường bờ biển dài nhất cả nước với nhiều bãi cát trắng và vùng đất ngập mặn ven biển.",
            "Chủ yếu là đồng bằng phù sa ven sông thấp dưới 2 m so với mực nước biển.",
            "Không có sự phân hóa khí hậu theo độ cao nên không thể trồng rau hoa ôn đới."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu trực tiếp: Tây Nguyên là vùng duy nhất ở nước ta không giáp biển và chiếm >66% diện tích đất đỏ badan màu mỡ cả nước trên các cao nguyên xếp tầng."
        },
        {
          "id": "VACT27-P8-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Theo đoạn 2, thách thức tự nhiên đặc trưng nhất ảnh hưởng trực tiếp tới hoạt động sản xuất cây công nghiệp lâu năm ở Tây Nguyên là gì?",
          "options": [
            "Hiện tượng xâm nhập mặn từ nước biển dâng lấn sâu vào các cao nguyên.",
            "Mùa khô kéo dài 4–5 tháng gây thiếu nước tưới nghiêm trọng và làm tăng nguy cơ cháy rừng.",
            "Rét đậm, rét hại kèm băng giá kéo dài suốt 6 tháng mùa đông trên toàn vùng.",
            "Độ ẩm không khí luôn đạt 100% quanh năm không có mùa khô."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 chỉ rõ thách thức tự nhiên đặc thù của khí hậu cận xích đạo Tây Nguyên là mùa khô kéo dài 4–5 tháng gây thiếu nước tưới và nguy cơ cháy rừng."
        },
        {
          "id": "VACT27-P8-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Việc đầu tư các tuyến cao tốc kết nối Tây Nguyên xuống cảng biển Duyên hải Nam Trung Bộ và Đông Nam Bộ giải quyết trực tiếp hạn chế nào của vùng?",
          "options": [
            "Khắc phục hạn chế vùng không giáp biển, rút ngắn chi phí và thời gian logistics đưa nông sản chế biến sâu ra cảng xuất khẩu.",
            "Thay thế hoàn toàn nhu cầu sử dụng nước tưới vào mùa khô cho cây cà phê.",
            "Làm tăng diện tích đất đỏ badan tự nhiên trên các cao nguyên.",
            "Chuyển toàn bộ vùng Tây Nguyên thành khu vực đánh bắt thủy sản xa bờ."
          ],
          "answer": 0,
          "explanation": "Vì Tây Nguyên không giáp biển và nông sản chủ lực hướng mạnh ra xuất khẩu, các tuyến cao tốc nối xuống cảng biển Duyên hải Nam Trung Bộ & Đông Nam Bộ tháo gỡ nút thắt logistics xuất khẩu."
        }
      ]
    },
    {
      "unitId": "U8-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Liên Hợp Quốc & Trật tự thế giới sau 1945)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Tháng 2/1945, khi Chiến tranh thế giới thứ hai bước vào giai đoạn kết thúc, nguyên thủ ba cường quốc Liên Xô, Mỹ và Anh đã họp <strong>Hội nghị Ianta</strong> nhằm thống nhất mục tiêu tiêu diệt tận gốc chủ nghĩa phát xít, phân chia phạm vi ảnh hưởng và thỏa thuận thành lập tổ chức quốc tế duy trì hòa bình là <strong>Liên Hợp Quốc</strong> (chính thức thành lập ngày 24/10/1945). Từ những quyết định của Hội nghị Ianta cùng các thỏa thuận sau đó đã hình thành <strong>Trật tự thế giới hai cực Ianta</strong>, đặc trưng bởi sự đối đầu căng thẳng kéo dài hơn bốn thập kỷ giữa hai siêu cường Liên Xô và Mỹ (thời kỳ Chiến tranh lạnh).</p><p>Trong cơ cấu Liên Hợp Quốc, <strong>Hội đồng Bảo an</strong> giữ vai trò trọng yếu trong việc duy trì hòa bình và an ninh quốc tế, hoạt động theo nguyên tắc nhất trí giữa 5 nước Ủy viên thường trực (Liên Xô/Nga, Mỹ, Anh, Pháp, Trung Quốc). Đến giai đoạn 1989–1991, với sự tan rã của chế độ xã hội chủ nghĩa ở Đông Âu và Liên Xô, Trật tự hai cực Ianta chính thức sụp đổ, Chiến tranh lạnh chấm dứt. Từ sau năm 1991 đến nay, cục diện thế giới từng bước chuyển dịch mạnh mẽ theo <strong>xu thế đa cực, nhiều trung tâm</strong>, đặt trọng tâm vào phát triển kinh tế, hợp tác toàn cầu hóa và giải quyết tranh chấp bằng biện pháp hòa bình dựa trên Hiến chương Liên Hợp Quốc.</p>",
      "questions": [
        {
          "id": "VACT27-P8-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Cơ quan nào của Liên Hợp Quốc giữ vai trò trọng yếu trong việc duy trì hòa bình và an ninh quốc tế, hoạt động theo nguyên tắc nhất trí giữa 5 nước Ủy viên thường trực?",
          "options": [
            "Đại hội đồng.",
            "Hội đồng Bảo an.",
            "Tòa án Quốc tế.",
            "Ban Thư ký."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 nêu trực tiếp: Hội đồng Bảo an giữ vai trò trọng yếu duy trì hòa bình – an ninh quốc tế với nguyên tắc nhất trí của 5 Ủy viên thường trực (Nga, Mỹ, Anh, Pháp, Trung Quốc)."
        },
        {
          "id": "VACT27-P8-116",
          "number": 116,
          "difficulty": 2,
          "prompt": "Sự kiện lịch sử nào trong giai đoạn 1989–1991 đánh dấu sự sụp đổ chính thức của <strong>Trật tự thế giới hai cực Ianta</strong>?",
          "options": [
            "Chiến tranh thế giới thứ hai chính thức bùng nổ tại châu Âu.",
            "Sự tan rã của chế độ xã hội chủ nghĩa ở Đông Âu và Liên Xô.",
            "Sự kiện Hội nghị Ianta được triệu tập giữa Liên Xô, Mỹ và Anh.",
            "Việc Hiến chương Liên Hợp Quốc bắt đầu có hiệu lực ngày 24/10/1945."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 khẳng định: sự tan rã của chế độ XHCN ở Đông Âu và Liên Xô (1989–1991) làm một cực bị xóa sổ, đánh dấu Trật tự hai cực Ianta chính thức sụp đổ và Chiến tranh lạnh kết thúc."
        },
        {
          "id": "VACT27-P8-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Xu thế chủ đạo trong quan hệ quốc tế và cục diện thế giới kể từ sau khi Trật tự hai cực Ianta sụp đổ (1991) đến nay là gì?",
          "options": [
            "Chuyển dịch dần sang trật tự đa cực, nhiều trung tâm, lấy phát triển kinh tế, hợp tác toàn cầu hóa và đối thoại hòa bình làm trọng tâm.",
            "Quay trở lại hệ thống thuộc địa kiểu cũ của các đế quốc châu Âu thế kỷ XIX.",
            "Chấm dứt hoàn toàn hoạt động của Liên Hợp Quốc và đóng cửa giao thương quốc tế.",
            "Hình thành cuộc đối đầu quân sự hai cực mới giữa Anh và Pháp."
          ],
          "answer": 0,
          "explanation": "Câu cuối đoạn 2 nêu rõ: thế giới sau 1991 chuyển dịch theo xu thế đa cực, nhiều trung tâm, ưu tiên phát triển kinh tế, toàn cầu hóa và giải quyết tranh chấp hòa bình."
        }
      ]
    },
    {
      "unitId": "U8-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Doanh nghiệp & Hợp đồng lao động)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Theo Luật Doanh nghiệp Việt Nam hiện hành, công dân có thể thành lập nhiều mô hình sản xuất kinh doanh khác nhau tùy quy mô vốn và mức độ chịu trách nhiệm pháp lý. Trong đó, <strong>doanh nghiệp tư nhân</strong> do một cá nhân làm chủ và phải <em>tự chịu trách nhiệm bằng toàn bộ tài sản của mình</em> về mọi hoạt động của doanh nghiệp (trách nhiệm vô hạn); ngược lại, trong <strong>công ty trách nhiệm hữu hạn (TNHH)</strong> và <strong>công ty cổ phần</strong>, các thành viên hoặc cổ đông chỉ <em>chịu trách nhiệm về các khoản nợ và nghĩa vụ tài sản khác trong phạm vi số vốn đã góp</em> vào doanh nghiệp (trách nhiệm hữu hạn), đồng thời chỉ công ty cổ phần mới có quyền phát hành cổ phiếu để huy động vốn rộng rãi từ công chúng.</p><p>Về quan hệ tuyển dụng, Bộ luật Lao động quy định <strong>hợp đồng lao động</strong> phải được giao kết trên nguyên tắc tự nguyện, bình đẳng, thiện chí, hợp tác và trung thực; người sử dụng lao động <strong>không được phép giữ bản chính giấy tờ tùy thân, văn bằng, chứng chỉ</strong> của người lao động hoặc yêu cầu người lao động đặt cọc tiền mặt để đảm bảo thực hiện hợp đồng. Xét tình huống: Ba kỹ sư trẻ cùng góp vốn thành lập Công ty cổ phần Công nghệ S (vốn điều lệ 3 tỉ đồng); khi tuyển nhân viên lập trình mới, phòng nhân sự đề xuất giữ bản gốc bằng đại học của nhân viên trong 1 năm đầu để tránh nghỉ việc sớm.</p>",
      "questions": [
        {
          "id": "VACT27-P8-118",
          "number": 118,
          "difficulty": 2,
          "prompt": "Điểm khác biệt pháp lý quan trọng nhất về <strong>trách nhiệm tài sản</strong> giữa chủ <strong>doanh nghiệp tư nhân</strong> và cổ đông của <strong>công ty cổ phần</strong> là gì?",
          "options": [
            "Chủ doanh nghiệp tư nhân chịu trách nhiệm vô hạn bằng toàn bộ tài sản cá nhân; còn cổ đông công ty cổ phần chỉ chịu trách nhiệm hữu hạn trong phạm vi số vốn đã góp.",
            "Chủ doanh nghiệp tư nhân không phải trả bất kỳ khoản nợ nào; còn cổ đông công ty cổ phần phải chịu trách nhiệm bằng toàn bộ tài sản gia đình.",
            "Cả doanh nghiệp tư nhân và công ty cổ phần đều được tự do phát hành cổ phiếu trên sàn chứng khoán.",
            "Công ty cổ phần chỉ được phép có duy nhất một cá nhân làm chủ sở hữu."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 đối chiếu rõ: chủ doanh nghiệp tư nhân chịu trách nhiệm vô hạn bằng toàn bộ tài sản của mình; cổ đông công ty cổ phần chỉ chịu trách nhiệm hữu hạn trong phạm vi vốn góp."
        },
        {
          "id": "VACT27-P8-119",
          "number": 119,
          "difficulty": 1,
          "prompt": "Trong tình huống trên, đề xuất <em>“giữ bản gốc bằng đại học của nhân viên trong 1 năm đầu để tránh nghỉ việc sớm”</em> của phòng nhân sự Công ty S là đúng hay sai theo Bộ luật Lao động?",
          "options": [
            "Đúng pháp luật vì công ty có quyền bảo vệ lợi ích đào tạo ban đầu bằng mọi cách.",
            "Trái pháp luật vì người sử dụng lao động bị nghiêm cấm giữ bản chính giấy tờ tùy thân, văn bằng, chứng chỉ của người lao động.",
            "Đúng pháp luật nếu công ty trả lương cao hơn mức lương tối thiểu vùng.",
            "Chỉ trái pháp luật đối với doanh nghiệp tư nhân, còn công ty cổ phần được phép áp dụng."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 nêu rõ hành vi bị nghiêm cấm trong Bộ luật Lao động: người sử dụng lao động không được giữ bản chính giấy tờ tùy thân, văn bằng, chứng chỉ của người lao động."
        },
        {
          "id": "VACT27-P8-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Ưu thế nổi bật nhất về khả năng <strong>huy động vốn</strong> của Công ty cổ phần Công nghệ S so với mô hình công ty TNHH là gì?",
          "options": [
            "Có quyền phát hành cổ phiếu để huy động vốn rộng rãi từ nhiều nhà đầu tư và công chúng.",
            "Được miễn toàn bộ thuế thu nhập doanh nghiệp trong suốt quá trình hoạt động.",
            "Không cần đăng ký kinh doanh với cơ quan quản lý nhà nước.",
            "Các cổ đông được phép yêu cầu nhân viên đóng tiền đặt cọc khi ký hợp đồng lao động."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu rõ đặc quyền về vốn của mô hình công ty cổ phần: chỉ công ty cổ phần mới có quyền phát hành cổ phiếu để huy động vốn rộng rãi."
        }
      ]
    }
  ]
};

  global.VACT_QUESTION_PACKS = global.VACT_QUESTION_PACKS || [];
  if (!global.VACT_QUESTION_PACKS.some(function (p) { return p && p.packId === PACK_08.packId; })) {
    global.VACT_QUESTION_PACKS.push(PACK_08);
  }
  global.VACT_QUESTION_PACK_08 = PACK_08;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PACK_08;
  }
})(typeof window !== "undefined" ? window : globalThis);
