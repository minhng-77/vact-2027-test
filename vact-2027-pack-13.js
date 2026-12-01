/*
 * V-ACT 2027 — Full 120-Question Verified Pack 13 (Unit + Slot Architecture)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 60 Ngôn ngữ (30 Việt + 30 Anh), 30 Toán, 30 Tư duy khoa học (12 Logic/Số liệu + 18 Suy luận KH).
 * Toàn bộ 120 câu biên soạn mới hoàn toàn, đã kiểm định toán học, logic vét cạn, số liệu, đồ thị SVG và cân bằng thẻ HTML bằng Python.
 * Gắn sẵn meta.releasedAt để bảo toàn đề miễn phí chu kỳ 10 ngày đang chạy; tự động đăng ký vào window.VACT_QUESTION_PACKS và hỗ trợ module.exports.
 */
(function (global) {
  "use strict";

  const PACK_DATA = {
  "packId": "pack-13",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank (Full 120-Question Set 13)",
    "packId": "pack-13",
    "packOrder": 13,
    "releasedAt": "2026-12-01T14:48:00+07:00",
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
      "level1_nhanBiet": 23,
      "level2_thongHieu": 78,
      "level3_vanDung": 18,
      "level4_vanDungCao": 1
    },
    "hasSvgCharts": true,
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "P13-U-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Truyền thuyết",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-001",
          "number": 1,
          "difficulty": 1,
          "prompt": "Trong truyền thuyết <em>Sơn Tinh, Thủy Tinh</em>, chi tiết hằng năm Thủy Tinh dâng nước đánh Sơn Tinh nhưng lần nào cũng thất bại trước sức mạnh nâng núi của Sơn Tinh phản ánh trực tiếp khát vọng nào của người Việt cổ?",
          "options": [
            "Thái độ sợ hãi, chấp nhận đầu hàng hoàn toàn trước các hiện tượng thời tiết khắc nghiệt.",
            "Quan niệm đề cao cuộc sống du mục trên vùng núi cao hơn nghề trồng lúa nước.",
            "Khát vọng chinh phục tự nhiên, đắp đê trị thủy và niềm tin vào sức mạnh chiến thắng lũ lụt của cộng đồng cư dân nông nghiệp.",
            "Ước mơ mở rộng giao thương đường biển sang các nước phương Tây từ thời Hùng Vương."
          ],
          "answer": 2,
          "explanation": "Cuộc giao tranh lặp đi lặp lại mỗi năm giữa Sơn Tinh và Thủy Tinh lý giải hiện tượng lũ lụt hằng năm ở lưu vực sông Hồng, đồng thời thể hiện ý chí kiên cường đắp đê chế ngự thiên tai của người Việt cổ."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Ca dao quê hương",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Đọc bài ca dao sau:<br><em>“Đứng bên ni đồng, ngó bên tê đồng, mênh mông bát ngát,<br>Đứng bên tê đồng, ngó bên ni đồng, bát ngát mênh mông.<br>Thân em như chẽn lúa đòng đòng,<br>Phất phơ dưới ngọn nắng hồng ban mai.”</em><br>Sự đối xứng ở hai câu mở đầu kết hợp với hình ảnh <em>“chẽn lúa đòng đòng”</em> ở hai câu sau tạo nên vẻ đẹp đặc sắc nào?",
          "options": [
            "Hòa quyện vẻ đẹp trù phú, rộng lớn của cánh đồng quê hương với sức sống trẻ trung, tươi tắn của cô gái lao động.",
            "Thể hiện nỗi cô đơn lẻ loi của người phụ nữ giữa không gian hoang vu, cằn cỗi.",
            "Phản ánh nỗi nhọc nhằn cực khổ khiến người nông dân muốn rời bỏ ruộng đồng.",
            "Chỉ nhằm miêu tả thời tiết nắng gắt khắc nghiệt của miền Trung vào mùa hạ."
          ],
          "answer": 0,
          "explanation": "Phép đối xứng và điệp ngữ đảo 'mênh mông bát ngát / bát ngát mênh mông' mở ra không gian đồng lúa bát ngát, trên nền đó nổi bật vẻ đẹp căng tràn sức sống, duyên dáng của cô gái ví mình như 'chẽn lúa đòng đòng' dưới nắng ban mai."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Văn chính luận Nguyễn Trãi",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Trong phần mở đầu <em>Bình Ngô đại cáo</em>, Nguyễn Trãi khẳng định nền độc lập vững bền của nước Đại Việt trên cơ sở đầy đủ những yếu tố cốt lõi nào?",
          "options": [
            "Chỉ dựa duy nhất vào ranh giới tự nhiên của các dãy núi cao và hệ thống sông ngòi.",
            "Chỉ dựa vào sức mạnh quân sự và kho vũ khí vượt trội hơn các triều đại phương Bắc.",
            "Dựa vào các hiệp ước ngoại giao ký kết với nhà Minh sau chiến thắng Chi Lăng.",
            "Nền văn hiến lâu đời, cương vực lãnh thổ riêng, phong tục tập quán, lịch sử các triều đại song song với phương Bắc và hào kiệt đời nào cũng có."
          ],
          "answer": 3,
          "explanation": "Nguyễn Trãi phát triển hoàn chỉnh quan niệm về quốc gia độc lập qua 5 yếu tố toàn diện: văn hiến, lãnh thổ (núi sông bờ cõi), phong tục, lịch sử (Triệu, Đinh, Lí, Trần ngang hàng Hán, Đường, Tống, Nguyên) và nhân tài hào kiệt."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Nguyễn Trãi",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Đọc hai câu kết bài thơ <em>Cảnh ngày hè</em> (<em>Bảo kính cảnh giới</em>, bài 43) của Nguyễn Trãi:<br><em>“Dẽ có Ngu cầm đàn một tiếng,<br>Dân giàu đủ khắp đòi phương.”</em><br>Ước nguyện mượn cây đàn của vua Thuấn (<em>Ngu cầm</em>) ở hai câu thơ trên thể hiện vẻ đẹp tâm hồn nào của tác giả?",
          "options": [
            "Sự tiếc nuối vì cảnh ngày hè quá ồn ào bởi tiếng ve và chợ cá làng chài.",
            "Mong muốn rời xa hoàn toàn việc đời để chuyên tâm học đánh đàn và thưởng ngoạn hoa lá.",
            "Khát vọng được trở lại nắm giữ quyền lực cao nhất trong triều đình.",
            "Tấm lòng ưu ái với dân với nước, ngay cả khi sống ẩn dật giữa thiên nhiên vẫn đau đáu mong ước nhân dân ấm no, hạnh phúc."
          ],
          "answer": 3,
          "explanation": "Cây đàn Ngu cầm của vua Thuấn tượng trưng cho thời đại thái bình thịnh trị; Nguyễn Trãi ao ước có cây đàn ấy để gảy khúc Nam phong cầu cho 'dân giàu đủ khắp đòi phương', ngời sáng tư tưởng 'thân nhàn mà tâm không nhàn', luôn hướng về nhân dân."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Hồ Xuân Hương",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Bánh trôi nước</em> của Hồ Xuân Hương, câu thơ kết <em>“Mà em vẫn giữ tấm lòng son”</em> khẳng định điều gì về phẩm chất người phụ nữ trong xã hội phong kiến?",
          "options": [
            "Thể hiện sự cam chịu thụ động, không hề ý thức về giá trị bản thân.",
            "Người phụ nữ thời xưa hoàn toàn có quyền tự quyết định mọi bước ngoặt của cuộc đời mình.",
            "Ca ngợi công thức làm nhân đường phèn đỏ đặc trưng của món bánh truyền thống.",
            "Dù thân phận chìm nổi, phụ thuộc vào người khác, người phụ nữ vẫn giữ trọn vẹn sự thủy chung, trong sáng và bản lĩnh kiên định."
          ],
          "answer": 3,
          "explanation": "Lớp nghĩa ẩn dụ của 'bánh trôi nước' vừa xót xa cho thân phận 'bảy nổi ba chìm', 'rắn nát mặc dầu tay kẻ nặn', vừa kiêu hãnh khẳng định vẻ đẹp tâm hồn son sắt, thủy chung không gì làm vẩn đục của người phụ nữ."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn 1930-1945",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Chí Phèo</em> của Nam Cao, chi tiết <strong>bát cháo hành</strong> mà Thị Nở nấu cho Chí Phèo mang ý nghĩa bước ngoặt nào đối với nhân vật?",
          "options": [
            "Chỉ có tác dụng giải cảm về mặt thể chất, không làm thay đổi nhận thức hay tâm lí nhân vật.",
            "Khiến Chí Phèo lập tức quên sạch mối thù với bá Kiến và chấp nhận tiếp tục làm tay sai.",
            "Là nguyên nhân trực tiếp khiến dân làng Vũ Đại ngay lập tức đón nhận Chí Phèo trở lại cộng đồng.",
            "Là hương vị đầu tiên của tình yêu thương chân thành không vụ lợi, đánh thức bản tính lương thiện và khát khao hoàn lương ở Chí Phèo."
          ],
          "answer": 3,
          "explanation": "Bát cháo hành là biểu tượng của tình người mộc mạc, lần đầu tiên trong đời Chí được chăm sóc mà không phải cướp giật, từ đó hắn thèm lương thiện, muốn làm hòa với mọi người."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Phong trào Thơ Mới",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Vội vàng</em> của Xuân Diệu, quan niệm sống <strong>“vội vàng”</strong> của nhà thơ bắt nguồn từ nhận thức sâu sắc nào về thời gian và tuổi trẻ?",
          "options": [
            "Thái độ sống buông thả, hời hợt không cần quan tâm đến ý nghĩa của từng khoảnh khắc.",
            "Thời gian vận động tuần hoàn lặp lại nên con người luôn có cơ hội tìm lại tuổi thanh xuân đã mất.",
            "Thời gian trôi đi một chiều tuyến tính không bao giờ trở lại, tuổi trẻ rất ngắn ngủi, nên con người phải sống hết mình, tận hiến và tận hưởng trọn vẹn vẻ đẹp cuộc đời.",
            "Cuộc đời trần thế đầy đau khổ nên cần sống gấp gáp để sớm thoát li sang thế giới khác."
          ],
          "answer": 2,
          "explanation": "'Xuân đang tới nghĩa là xuân đang qua / Xuân còn non nghĩa là xuân sẽ già' — nhận thức sâu sắc tính hữu hạn của tuổi trẻ giữa dòng thời gian một chiều thôi thúc Xuân Diệu giục giã sống mãnh liệt, trọn vẹn từng phút giây."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Thơ kháng chiến chống Pháp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-008",
          "number": 8,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Tây Tiến</em> của Quang Dũng, bút pháp kết hợp giữa <strong>cảm hứng lãng mạn</strong> và <strong>tinh thần bi tráng</strong> khi khắc họa hình tượng người lính thể hiện rõ nét nhất ở điểm nào?",
          "options": [
            "Sử dụng thuần túy ngôn ngữ khẩu ngữ sinh hoạt hằng ngày, loại bỏ hoàn toàn từ Hán Việt trang trọng.",
            "Tô đậm nỗi bi lụy, tuyệt vọng trước sự hy sinh của đồng đội trên đường hành quân.",
            "Chỉ miêu tả những chiến thắng dễ dàng, tuyệt đối không nhắc đến sự khắc nghiệt của núi rừng Tây Bắc.",
            "Không né tránh gian khổ, bệnh tật và cái chết nhưng vượt lên trên tất cả bằng khí phách hào hùng, tâm hồn hào hoa và lý tưởng hi sinh cao cả vì Tổ quốc."
          ],
          "answer": 3,
          "explanation": "Quang Dũng miêu tả chân thực cảnh 'đoàn binh không mọc tóc', 'rải rác biên cương mồ viễn xứ', nhưng không bi lụy mà nâng tầm thành vẻ đẹp bi tráng, kiêu hùng ('Chiến trường đi chẳng tiếc đời xanh', 'Áo bào thay chiếu anh về đất')."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Thơ xây dựng CNXH",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-009",
          "number": 9,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Đoàn thuyền đánh cá</em> của Huy Cận, âm hưởng chủ đạo bao trùm toàn bộ tác phẩm là gì?",
          "options": [
            "Giọng điệu châm biếm, phê phán sự lạc hậu của nghề đánh bắt hải sản ven bờ.",
            "Âm hưởng tráng ca lao động khỏe khoắn, vui tươi, ngợi ca vẻ đẹp giàu có của biển cả và tư thế làm chủ thiên nhiên của người lao động mới.",
            "Âm hưởng sầu thương, cô đơn trước không gian mênh mông của sông nước giống thời Thơ Mới.",
            "Nỗi lo âu căng thẳng trước những cơn bão biển đe dọa tính mạng ngư dân."
          ],
          "answer": 1,
          "explanation": "Ra đời năm 1958 trong chuyến đi thực tế vùng mỏ Quảng Ninh, 'Đoàn thuyền đánh cá' là khúc tráng ca rộn rã tiếng hát căng buồm ra khơi, ngợi ca sự hòa hợp kỳ vĩ giữa con người làm chủ và thiên nhiên biển trời giàu đẹp."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn sau 1975",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Tình huống nhận thức mang tính nghịch lí ở truyện ngắn <em>Chiếc thuyền ngoài xa</em> của Nguyễn Minh Châu (cảnh chiếc thuyền trong sương sớm đẹp như bức tranh mực tàu nhưng bên trong lại ẩn chứa bi kịch bạo lực gia đình) gửi gắm bài học sâu sắc nào về nghệ thuật và cuộc sống?",
          "options": [
            "Người nghệ sĩ nhiếp ảnh chỉ nên đứng từ xa chụp phong cảnh và không nên quan tâm đến số phận con người.",
            "Mọi vấn đề phức tạp trong gia đình đều có thể giải quyết ngay lập tức chỉ bằng một bản án hành chính.",
            "Vẻ đẹp bề ngoài của thiên nhiên luôn đối lập hoàn toàn với đạo đức của người lao động.",
            "Cần nhìn nhận con người và cuộc đời bằng cái nhìn đa diện, sâu sắc thay vì đơn giản, phiến diện từ vẻ bề ngoài; nghệ thuật chân chính phải gắn bó với hiện thực đời sống."
          ],
          "answer": 3,
          "explanation": "Qua phát hiện thứ nhất (vẻ đẹp toàn bích nhìn từ xa) và phát hiện thứ hai (sự thật khắc nghiệt khi thuyền cập bờ), Nguyễn Minh Châu nhắn nhủ không được nhìn đời giản đơn một chiều, mà phải đi sâu vào bản chất đầy nghịch lí của đời sống."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Kịch Lưu Quang Vũ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-011",
          "number": 11,
          "difficulty": 3,
          "prompt": "Trong đoạn trích vở kịch <em>Hồn Trương Ba, da hàng thịt</em> của Lưu Quang Vũ, lời tuyên ngôn dứt khoát của Hồn Trương Ba với Đế Thích: <em>“Không thể bên trong một đằng, bên ngoài một nẻo được. Tôi muốn được là tôi toàn vẹn”</em> mang thông điệp triết lí nhân sinh cốt lõi nào?",
          "options": [
            "Con người chỉ cần giữ gìn tâm hồn cao khiết, còn hành động của thể xác bên ngoài ra sao cũng không đáng bận tâm.",
            "Kéo dài sự sống vật lí càng lâu càng tốt là mục tiêu duy nhất của con người.",
            "Thể xác con người hoàn toàn không có khả năng tác động hay làm tha hóa đời sống tinh thần.",
            "Sống thực sự có ý nghĩa là được sống thống nhất, hài hòa giữa tâm hồn và thể xác, sống đúng với bản ngã trong sạch chứ không phải tồn tại bằng mọi giá trong sự giả tạo, vay mượn."
          ],
          "answer": 3,
          "explanation": "Lựa chọn trả lại xác cho anh hàng thịt và chấp nhận cái chết thanh cao của Trương Ba khẳng định triết lí sâu sắc: con người không thể sống chắp vá, 'bên trong một đằng, bên ngoài một nẻo' mà phải đấu tranh để được là chính mình toàn vẹn."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Điểm nhìn trần thuật & Ngôn từ nghệ thuật",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-012",
          "number": 12,
          "difficulty": 3,
          "prompt": "Điền cặp cụm từ thích hợp nhất vào hai chỗ trống trong nhận định lí luận văn học sau:<br><em>“Trong truyện kể hiện đại, việc thay đổi linh hoạt ______ giúp nhà văn soi chiếu sự kiện từ nhiều góc độ tâm lí khác nhau, còn tính đa nghĩa và giàu sức gợi hình, gợi cảm chính là đặc trưng tiêu biểu của ______.”</em>",
          "options": [
            "bố cục chương hồi – chú thích lịch sử.",
            "nhịp điệu âm nhạc – số liệu thống kê.",
            "niêm luật bằng trắc – văn bản hành chính.",
            "điểm nhìn trần thuật – ngôn từ nghệ thuật."
          ],
          "answer": 3,
          "explanation": "Điểm nhìn trần thuật (ngôi thứ nhất, ngôi thứ ba toàn tri, điểm nhìn bên ngoài/bên trong...) quyết định góc độ quan sát và cảm nhận câu chuyện; còn tính đa nghĩa, hàm súc, giàu sức gợi là phẩm chất cốt lõi của ngôn từ nghệ thuật."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-013",
          "number": 13,
          "difficulty": 1,
          "prompt": "Dòng nào sau đây gồm toàn các từ viết <strong>đúng chính tả</strong>?",
          "options": [
            "Chỉn chu, dằng co, chau dồi.",
            "Chỉnh chu, dằng co, trau giồi.",
            "Chỉn chu, giằng co, trau dồi.",
            "Chỉnh chu, giằng co, trau dồi."
          ],
          "answer": 2,
          "explanation": "Theo Từ điển tiếng Việt chuẩn: 'chỉn chu' (vần -in, không phải 'chỉnh chu'), 'giằng co' (âm đầu gi-) và 'trau dồi' (âm đầu tr- và d-)."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Dùng từ chuẩn xác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-014",
          "number": 14,
          "difficulty": 2,
          "prompt": "Câu nào sau đây sử dụng từ Hán Việt <strong>đúng nghĩa</strong>?",
          "options": [
            "Trước những khó khăn của đồng bào vùng lũ, không ai trong chúng ta có thể giữ thái độ bàng quan.",
            "Trước những khó khăn của đồng bào vùng lũ, không ai trong chúng ta có thể giữ thái độ bàng quang.",
            "Yếu điểm lớn nhất khiến đội bóng của anh ấy thua trận là khả năng phòng ngự quá kém.",
            "Cậu ấy là một người rất bảo thủ vì luôn sẵn sàng tiếp thu ý kiến đổi mới của đồng đội."
          ],
          "answer": 0,
          "explanation": "'bàng quan' (đứng ngoài nhìn, thờ ơ) mới đúng, còn 'bàng quang' ở B là một cơ quan trong cơ thể. 'yếu điểm' ở C nghĩa là điểm quan trọng cốt yếu (không phải 'điểm yếu' / nhược điểm). D dùng sai nghĩa từ 'bảo thủ'."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ Hán Việt",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-015",
          "number": 15,
          "difficulty": 3,
          "prompt": "Trong câu: <em>“Để cải cách giáo dục thành công, cần kiên trì tháo gỡ những thói quen học vẹt <strong>cố hữu</strong> đã tồn tại suốt nhiều thập kỷ”</em>, từ <strong>“cố hữu”</strong> có nghĩa là gì?",
          "options": [
            "Được hình thành nhờ sự hợp tác giữa bạn bè thân thiết.",
            "Mới xuất hiện gần đây và chỉ mang tính tạm thời.",
            "Có ích cho quá trình phát triển tư duy sáng tạo.",
            "Vốn có từ lâu đời, ăn sâu và khó thay đổi."
          ],
          "answer": 3,
          "explanation": "Trong tiếng Hán Việt, 'cố' (固) là bền chặt, vốn sẵn, 'hữu' (有) là có → 'cố hữu' nghĩa là vốn có từ lâu, đã ăn sâu thành nếp khó xóa bỏ."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ trong ngữ cảnh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Từ <strong>“chín”</strong> trong câu nào sau đây được dùng theo <strong>nghĩa gốc</strong>?",
          "options": [
            "Vào cuối tháng năm, những chùm vải thiều trong vườn bắt đầu chín đỏ mọng.",
            "Trước khi chọn ngành đại học, học sinh cần suy nghĩ thật chín chắn.",
            "Khi thấy thời cơ khởi nghĩa đã chín muồi, ban chỉ huy lập tức phát lệnh.",
            "Nghe lời khen bất ngờ trước lớp, gương mặt cậu học trò đỏ chín lên vì ngại."
          ],
          "answer": 0,
          "explanation": "Nghĩa gốc của 'chín' là trạng thái quả/hạt đã phát triển đến độ đầy đủ, ăn được ('vải thiều... chín đỏ mọng'). Các câu B, C, D đều dùng theo nghĩa chuyển (thấu đáo, đến độ thuận lợi nhất, đỏ ửng)."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi ngữ pháp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-017",
          "number": 17,
          "difficulty": 2,
          "prompt": "Xét câu sau: <em>“Những học sinh chăm chỉ tự ôn tập theo lộ trình khoa học và thường xuyên rà soát lại các câu làm sai trong Sổ lỗi.”</em><br>Câu trên mắc lỗi ngữ pháp nào?",
          "options": [
            "Thiếu thành phần trạng ngữ chỉ thời gian.",
            "Dùng sai quan hệ từ chỉ quan hệ nguyên nhân – kết quả.",
            "Thiếu thành phần chủ ngữ.",
            "Thiếu thành phần vị ngữ chính (toàn bộ câu mới chỉ là một cụm danh từ làm chủ ngữ kéo dài)."
          ],
          "answer": 3,
          "explanation": "Toàn bộ chuỗi từ 'Những học sinh chăm chỉ tự ôn tập... trong Sổ lỗi' chỉ là một cụm danh từ có định ngữ mở rộng, chưa có vị ngữ chính nêu hành động hay kết quả (ví dụ cần thêm '...thường đạt tiến bộ rất nhanh')."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Sửa lỗi thừa, trùng lặp từ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Câu nào sau đây mắc lỗi <strong>dư thừa từ ngữ (trùng lặp nghĩa)</strong>?",
          "options": [
            "Để phòng chống dịch bệnh, nhà trường thường xuyên tổng vệ sinh toàn bộ khuôn viên vào cuối tuần.",
            "Ngôi đền cổ kính hàng trăm năm tuổi này vẫn lưu giữ nhiều hoa văn chạm khắc tinh xảo.",
            "Mạng lưới thư viện số giúp sinh viên tra cứu tài liệu tham khảo nhanh chóng hơn.",
            "Cuộc họp dự kiến sẽ khai mạc mở đầu vào lúc 8 giờ sáng ngày mai tại hội trường lớn."
          ],
          "answer": 3,
          "explanation": "'khai mạc' bản thân đã mang nghĩa 'mở đầu' (một buổi lễ, hội nghị), nên ghép 'khai mạc mở đầu' bị thừa từ, trùng lặp nghĩa (cần bỏ 'mở đầu')."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phong cách ngôn ngữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-019",
          "number": 19,
          "difficulty": 2,
          "prompt": "Đoạn văn nào sau đây mang đặc trưng rõ nét nhất của <strong>phong cách ngôn ngữ khoa học</strong>?",
          "options": [
            "Quang hợp là quá trình sinh lí ở thực vật xanh sử dụng năng lượng ánh sáng mặt trời để tổng hợp chất hữu cơ từ CO₂ và nước, đồng thời giải phóng khí O₂.",
            "Trân trọng kính mời quý phụ huynh đến dự buổi họp tổng kết học kì I vào lúc 7 giờ 30 phút Chủ nhật.",
            "Mỗi công dân cần nâng cao tinh thần cảnh giác và chung tay bảo vệ chủ quyền biển đảo thiêng liêng của Tổ quốc.",
            "Mùa thu về, từng chiếc lá bàng đỏ ối khẽ chao nghiêng như những bức thư nhỏ gửi xuống mặt phố."
          ],
          "answer": 0,
          "explanation": "Phong cách ngôn ngữ khoa học đặc trưng bởi tính khái quát, trừu tượng, lí trí, khách quan và sử dụng hệ thống thuật ngữ chuyên ngành chính xác ('quang hợp', 'quá trình sinh lí', 'năng lượng ánh sáng', 'chất hữu cơ', 'CO₂', 'O₂')."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-020",
          "number": 20,
          "difficulty": 2,
          "prompt": "Trong hai câu thơ của nhà thơ Hữu Thỉnh (bài <em>Sang thu</em>):<br><em>“Sông được lúc dềnh dàng<br>Chim bắt đầu vội vã”</em><br>Biện pháp tu từ nổi bật nhất được sử dụng trong hai câu thơ trên là gì?",
          "options": [
            "Nói quá nhằm phóng đại sức mạnh của thiên nhiên.",
            "Chơi chữ đồng âm khác nghĩa.",
            "Hoán dụ lấy bộ phận để gọi toàn thể.",
            "Nhân hóa kết hợp tương phản (đối lập giữa dáng vẻ 'dềnh dàng' thư thả của dòng sông và sự 'vội vã' của cánh chim lúc giao mùa)."
          ],
          "answer": 3,
          "explanation": "Các tính từ chỉ trạng thái con người ('dềnh dàng', 'vội vã') được gán cho dòng sông và đàn chim (nhân hóa), đặt cạnh nhau tạo thế tương phản sinh động gợi bước chuyển tinh tế từ hạ sang thu."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - văn hóa",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Nằm ven bờ nam sông Đuống thuộc tỉnh Bắc Ninh, làng tranh dân gian Đông Hồ đã tồn tại khoảng 500 năm, nổi tiếng với dòng tranh khắc gỗ mộc mạc từng hiện diện trong hầu khắp các nếp nhà vùng đồng bằng Bắc Bộ mỗi dịp Tết Nguyên đán. Những bức tranh quen thuộc như <em>Đám cưới chuột</em>, <em>Lợn đàn</em>, <em>Gà đại cát</em> hay <em>Hứng dừa</em> không chỉ trang trí nhà cửa mà còn phản ánh ước vọng sung túc, hóm hỉnh và triết lí nhân sinh của người nông dân Việt.</p><p class='mb-2'><strong>(2)</strong> Sức sống bền bỉ và vẻ đẹp không thể nhầm lẫn của tranh Đông Hồ bắt nguồn từ hai yếu tố đặc trưng: <strong>giấy điệp</strong> và <strong>màu sắc hoàn toàn tự nhiên</strong>. Trên nền giấy dó thủ công bền dai, nghệ nhân quét một lớp hồ trộn bột nghiền mịn từ vỏ con điệp biển lấy ở vùng duyên hải, tạo nên bề mặt lấp lánh ánh xà cừ dịu mắt. Toàn bộ bảng màu in tranh đều chiết xuất từ cỏ cây, khoáng vật quen thuộc quanh làng: màu đen từ than lá tre đốt, màu vàng từ hoa hòe, màu xanh từ lá chàm, màu đỏ từ gỗ vang hoặc sỏi son — nhờ vậy sắc tranh dịu ấm và giữ bền qua hàng chục năm mà không phai gắt như phẩm công nghiệp.</p><p class='mb-2'><strong>(3)</strong> Để hoàn thành một bức tranh nhiều màu, người thợ phải khắc riêng từng bản ván gỗ cho từng màu (một bức năm màu cần đúng năm bản khắc khác nhau), rồi in lần lượt từng lớp màu một cách chuẩn xác trước khi dập bản nét đen cuối cùng định hình bố cục. Kỹ thuật in ván gỗ thủ công này giúp tranh có thể nhân bản với giá bình dân nhưng vẫn giữ được độ nổi gân giấy và nét mộc đầy cảm xúc.</p><p class='mb-2'><strong>(4)</strong> Bước sang thế kỷ XXI, sự phổ biến của lịch in công nghiệp, tranh ảnh kỹ thuật số và thay đổi thị hiếu trang trí Tết khiến số hộ làm nghề tại Đông Hồ giảm mạnh, hiện chỉ còn rất ít gia đình nghệ nhân kiên trì bám trụ với nghề cổ truyền.</p><p><strong>(5)</strong> Trước nguy cơ thất truyền, bên cạnh việc xây dựng hồ sơ trình UNESCO ghi danh di sản cần bảo vệ khẩn cấp, các nghệ nhân Đông Hồ đang chủ động mở xưởng trưng bày – trải nghiệm tự in tranh cho học sinh và du khách quốc tế, đồng thời ứng dụng họa tiết tranh dân gian lên bao bì, sổ tay, lịch nghệ thuật và sản phẩm lưu niệm đương đại để đưa tinh hoa 500 năm tuổi trở lại đời sống hằng ngày.</p>",
      "questions": [
        {
          "id": "VACT27-P13-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (2), bề mặt lấp lánh ánh xà cừ đặc trưng của giấy in tranh Đông Hồ được tạo nên nhờ nguyên liệu nào?",
          "options": [
            "Nhựa cây thông pha với bột than lá tre đốt.",
            "Lớp hồ trộn bột nghiền mịn từ vỏ con điệp biển quét lên nền giấy dó thủ công.",
            "Sáp ong nung chảy trộn với bột hoa hòe.",
            "Một lớp kim tuyến công nghiệp phủ lên bề mặt giấy trắng hiện đại."
          ],
          "answer": 1,
          "explanation": "Đoạn (2) nêu rõ trên nền giấy dó thủ công, nghệ nhân quét một lớp hồ trộn bột nghiền mịn từ vỏ con điệp biển để tạo nên giấy điệp lấp lánh ánh xà cừ dịu mắt."
        },
        {
          "id": "VACT27-P13-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Trong đoạn (2), cặp nguyên liệu – màu sắc nào sau đây được nêu <strong>đúng</strong> theo văn bản?",
          "options": [
            "Hoa hòe tạo màu đỏ; gỗ vang tạo màu đen; lá chàm tạo màu vàng.",
            "Tất cả các màu in tranh Đông Hồ đều nhập khẩu từ phẩm nhuộm hóa học.",
            "Sỏi son tạo màu xanh; than lá tre tạo màu vàng; vỏ điệp tạo màu đỏ.",
            "Than lá tre tạo màu đen; hoa hòe tạo màu vàng; lá chàm tạo màu xanh."
          ],
          "answer": 3,
          "explanation": "Đoạn (2) liệt kê chính xác: đen từ than lá tre đốt, vàng từ hoa hòe, xanh từ lá chàm và đỏ từ gỗ vang hoặc sỏi son."
        },
        {
          "id": "VACT27-P13-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "Theo đoạn (3), một bức tranh Đông Hồ gồm năm màu sắc sẽ cần bao nhiêu bản khắc gỗ riêng biệt và công đoạn nào được thực hiện sau cùng?",
          "options": [
            "Cần 10 bản khắc kim loại in cùng lúc trong máy in công nghiệp.",
            "Cần 5 bản khắc gỗ riêng cho từng màu, và bản nét đen được in sau cùng để định hình bố cục.",
            "Cần 5 bản khắc gỗ và bản nét đen luôn phải in trước tiên ngay trên nền giấy thô.",
            "Chỉ cần duy nhất 1 bản khắc gỗ, sau đó nghệ nhân dùng bút lông tô tay năm màu."
          ],
          "answer": 1,
          "explanation": "Đoạn (3) giải thích rõ mỗi màu có 1 bản ván gỗ riêng (5 màu = 5 bản khắc), in lần lượt từng màu rồi dập bản nét đen cuối cùng để định hình bố cục."
        },
        {
          "id": "VACT27-P13-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Nguyên nhân chính nào ở đoạn (4) khiến số hộ giữ nghề làm tranh Đông Hồ bị thu hẹp mạnh trong thế kỷ XXI?",
          "options": [
            "Sự cạnh tranh của lịch in công nghiệp, tranh ảnh kỹ thuật số và sự thay đổi thị hiếu trang trí ngày Tết.",
            "Làng Đông Hồ bị giải tỏa để xây dựng khu công nghiệp lớn ven sông Đuống.",
            "Chất lượng màu sắc tự nhiên của tranh Đông Hồ nhanh phai hơn tranh in kỹ thuật số.",
            "Nguồn vỏ điệp ngoài biển và hoa hòe trong tự nhiên đã cạn kiệt hoàn toàn."
          ],
          "answer": 0,
          "explanation": "Đoạn (4) chỉ rõ nguyên nhân là sự phổ biến của lịch in công nghiệp, tranh ảnh kỹ thuật số và sự thay đổi thị hiếu trang trí Tết."
        },
        {
          "id": "VACT27-P13-025",
          "number": 25,
          "difficulty": 2,
          "prompt": "Giải pháp bảo tồn ở đoạn (5) mang điểm chung nổi bật nào?",
          "options": [
            "Cấm bán lịch in công nghiệp trên toàn vùng đồng bằng Bắc Bộ vào dịp Tết.",
            "Chuyển hoàn toàn tranh Đông Hồ sang in phun kỹ thuật số để giảm giá thành.",
            "Chỉ trưng bày tranh cổ trong kho lưu trữ kín, không cho du khách tiếp cận.",
            "Gắn việc giữ gìn kỹ thuật khắc in truyền thống với trải nghiệm văn hóa và ứng dụng họa tiết dân gian vào sản phẩm đời sống đương đại."
          ],
          "answer": 3,
          "explanation": "Đoạn (5) kết hợp hồ sơ bảo vệ UNESCO, xưởng trải nghiệm tự in tranh cho học sinh – du khách và ứng dụng họa tiết Đông Hồ vào bao bì, sổ tay, sản phẩm lưu niệm hiện đại."
        }
      ]
    },
    {
      "unitId": "P13-U-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản nghị luận",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-2'><strong>(1)</strong> Một khảo sát gần đây về thói quen tiếp nhận thông tin cho thấy người trẻ ngày nay đọc nhiều chữ hơn bất kỳ thế hệ nào trước đây, nhưng thời lượng tập trung liên tục vào một văn bản dài lại giảm đi rõ rệt. Phần lớn thời gian đọc diễn ra trên màn hình điện thoại: những dòng tiêu đề giật gân, các đoạn tóm tắt vài chục chữ và hàng loạt thông báo nhảy liên tục khiến mắt chúng ta quen lướt theo hình chữ F thay vì đi sâu vào từng lớp lập luận.</p><p class='mb-2'><strong>(2)</strong> Lối đọc lướt giúp ta nắm bắt thông tin nhanh trong môi trường làm việc bận rộn, song nó không thể thay thế <strong>đọc sâu</strong>. Đọc sâu là trạng thái tâm trí hoàn toàn lắng lại trước một cuốn sách hoặc một bài nghiên cứu trọn vẹn: người đọc đối thoại với tác giả, đặt câu hỏi phản biện, kết nối kiến thức mới với trải nghiệm sẵn có và cho phép mình dừng lại suy tư trước một ý tưởng khó. Chính trong nhịp chậm rãi ấy, năng lực phân tích phức tạp và sự thấu cảm tinh tế mới có điều kiện hình thành.</p><p class='mb-2'><strong>(3)</strong> Nhiều người than phiền rằng họ “không có thời gian đọc sách”, nhưng thực tế lại dành hàng giờ mỗi tối để cuộn qua vô số đoạn tin ngắn rời rạc. Vấn đề thường không nằm ở quỹ thời gian thiếu hụt, mà nằm ở sự phân mảnh chú ý: bộ não đã quen nhận những liều kích thích nhanh liên tục nên dễ sinh cảm giác bồn chồn mỗi khi gặp một trang sách không có nút bấm hay hình ảnh chuyển động.</p><p><strong>(4)</strong> Rèn luyện lại thói quen đọc sâu không đòi hỏi ta phải từ bỏ công nghệ, mà bắt đầu từ những cam kết nhỏ bé nhưng đều đặn: đặt điện thoại sang chế độ im lặng hai mươi phút mỗi ngày, cầm bút chì gạch chân và ghi chú bên lề trang giấy. Khi biết bảo vệ những khoảng tĩnh lặng cho việc đọc sâu, ta đang bảo vệ chính chiều sâu trí tuệ của mình giữa dòng chảy thông tin ồn ào.</p>",
      "questions": [
        {
          "id": "VACT27-P13-026",
          "number": 26,
          "difficulty": 1,
          "prompt": "Nghịch lí nào về thói quen đọc của người trẻ hiện nay được tác giả chỉ ra ngay ở đoạn (1)?",
          "options": [
            "Thế hệ trước dành nhiều thời gian lướt tiêu đề trên màn hình hơn thế hệ trẻ ngày nay.",
            "Đọc tổng lượng chữ nhiều hơn các thế hệ trước, nhưng thời lượng tập trung liên tục vào văn bản dài lại sụt giảm rõ rệt.",
            "Số lượng thông báo trên điện thoại ngày càng ít đi nhưng tốc độ đọc lại chậm hơn.",
            "Người trẻ hoàn toàn không còn đọc chữ trên điện thoại mà chỉ đọc sách giấy dài."
          ],
          "answer": 1,
          "explanation": "Đoạn (1) mở đầu bằng nghịch lí: người trẻ đọc nhiều chữ hơn bất kỳ thế hệ nào trước đây, nhưng thời lượng tập trung liên tục vào một văn bản dài lại giảm đi rõ rệt."
        },
        {
          "id": "VACT27-P13-027",
          "number": 27,
          "difficulty": 2,
          "prompt": "Theo đoạn (2), điều gì làm nên bản chất khác biệt của <strong>đọc sâu</strong> so với lối đọc lướt?",
          "options": [
            "Đọc sâu chỉ áp dụng khi đọc các dòng tiêu đề ngắn trên mạng xã hội.",
            "Đọc sâu là kỹ thuật lướt mắt theo hình chữ F càng nhanh càng tốt để đọc xong nhiều bài trong một phút.",
            "Đọc sâu là quá trình tâm trí lắng lại để đối thoại với tác giả, phản biện, kết nối kiến thức và suy tư trước ý tưởng khó, qua đó nuôi dưỡng tư duy phân tích và thấu cảm.",
            "Đọc sâu yêu cầu người đọc chấp nhận hoàn toàn mọi quan điểm của tác giả mà không đặt câu hỏi."
          ],
          "answer": 2,
          "explanation": "Đoạn (2) định nghĩa đọc sâu là trạng thái lắng lại trước văn bản trọn vẹn để đối thoại, phản biện, kết nối và suy tư, hình thành năng lực phân tích phức tạp và thấu cảm."
        },
        {
          "id": "VACT27-P13-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Theo tác giả ở đoạn (3), nguyên nhân thực sự khiến nhiều người cảm thấy khó duy trì việc đọc sách là gì?",
          "options": [
            "Sự phân mảnh chú ý do não bộ đã quen với các liều kích thích nhanh liên tục, chứ không hẳn vì thiếu quỹ thời gian.",
            "Con người hiện đại hoàn toàn không còn phút nào rảnh rỗi vào buổi tối.",
            "Giá thành sách giấy hiện nay quá cao so với thu nhập của người trẻ.",
            "Sách in ngày nay thiếu các dòng tiêu đề ngắn gọn."
          ],
          "answer": 0,
          "explanation": "Đoạn (3) phản biện lý do 'không có thời gian' và chỉ ra gốc rễ thực sự là 'sự phân mảnh chú ý' khiến não bồn chồn khi rời xa các kích thích nhanh trên màn hình."
        },
        {
          "id": "VACT27-P13-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Giải pháp rèn luyện lại thói quen đọc sâu mà tác giả đề xuất ở đoạn (4) là gì?",
          "options": [
            "Từ bỏ hoàn toàn điện thoại thông minh và mọi thiết bị công nghệ trong công việc.",
            "Ép bản thân phải đọc liên tục 5 tiếng mỗi đêm ngay từ ngày đầu tiên.",
            "Chỉ đọc các bản tóm tắt vài chục chữ thay vì cầm sách giấy.",
            "Duy trì cam kết đều đặn mỗi ngày: tắt chuông điện thoại 20 phút và tương tác chủ động với trang sách bằng cách gạch chân, ghi chú bên lề."
          ],
          "answer": 3,
          "explanation": "Đoạn (4) nhấn mạnh không cần từ bỏ công nghệ mà bắt đầu bằng cam kết nhỏ đều đặn: đặt điện thoại im lặng 20 phút mỗi ngày, dùng bút chì gạch chân và ghi chú bên lề."
        },
        {
          "id": "VACT27-P13-030",
          "number": 30,
          "difficulty": 2,
          "prompt": "Nhan đề nào sau đây khái quát sát nhất tinh thần toàn bộ văn bản?",
          "options": [
            "Đọc sâu: Giữ gìn chiều sâu trí tuệ trong kỷ nguyên lướt nhanh.",
            "So sánh doanh số giữa sách giấy và sách điện tử trong thế kỷ XXI.",
            "Hướng dẫn kỹ thuật đọc nhanh 1.000 từ mỗi phút cho người bận rộn.",
            "Tác hại tuyệt đối của điện thoại thông minh đối với thị lực học sinh."
          ],
          "answer": 0,
          "explanation": "Toàn bài bàn về thực trạng đọc lướt, giá trị không thể thay thế của đọc sâu, nguyên nhân phân mảnh chú ý và cách khôi phục thói quen đọc sâu để bảo vệ chiều sâu trí tuệ."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Future Perfect",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-031",
          "number": 31,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>By the time the new coastal highway opens next December, construction crews ______ over twelve kilometers of flood-resistant bridges.",
          "options": [
            "will have built",
            "have built",
            "are building",
            "built"
          ],
          "answer": 0,
          "explanation": "Cụm mốc thời gian tương lai 'By the time + S + V(hiện tại đơn) + next December' đi với thì tương lai hoàn thành ('will have + V3/ed') → 'will have built'."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Phrasal Verbs",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-032",
          "number": 32,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Due to heavy thunderstorms over the airport, the organizers had to put ______ the outdoor astronomy festival until Sunday evening.",
          "options": [
            "off",
            "out",
            "up",
            "away"
          ],
          "answer": 0,
          "explanation": "Cụm động từ 'put off' = postpone (trì hoãn một sự kiện sang thời điểm khác). 'put out' (dập lửa), 'put up' (dựng lên/cho ở nhờ), 'put away' (cất đi)."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Subjunctive & Verb Patterns",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The environmental committee recommended that every industrial park ______ an independent wastewater treatment facility.",
          "options": [
            "install",
            "installs",
            "installed",
            "installing"
          ],
          "answer": 0,
          "explanation": "Cấu trúc giả định sau 'recommend that + S + (should) + V nguyên mẫu không to' → dùng 'install' cho mọi chủ ngữ."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Double Comparatives",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The more carefully students analyze their past mistakes, ______ they become at spotting hidden traps in the exam.",
          "options": [
            "the more skilled",
            "more skilled",
            "the most skilled",
            "as skilled as"
          ],
          "answer": 0,
          "explanation": "Cấu trúc so sánh kép đồng tiến 'The + so sánh hơn + S + V, the + so sánh hơn + S + V' → 'the more skilled'."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Word Formation",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-035",
          "number": 35,
          "difficulty": 1,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Clean drinking water is a basic human ______ that no community should ever be deprived of.",
          "options": [
            "necessary",
            "necessarily",
            "necessitate",
            "necessity"
          ],
          "answer": 3,
          "explanation": "Sau cụm mạo từ + tính từ ('a basic human...') cần một danh từ đếm được số ít → 'necessity' (nhu cầu thiết yếu)."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Subject-Verb Agreement",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br><u>The number</u> (A) of electric buses operating in the city center <u>have</u> (B) doubled <u>significantly</u> (C) since <u>last</u> (D) autumn.",
          "options": [
            "(A) The number",
            "(B) have",
            "(C) significantly",
            "(D) last"
          ],
          "answer": 1,
          "explanation": "'The number of + N số nhiều' luôn đi với động từ chia số ít (khác với 'A number of + N số nhiều' chia số nhiều) → phải sửa 'have' thành 'has'."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Conjunctions",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br><u>Although</u> (A) the severe drought lasted for four months, <u>but</u> (B) the highland farmers still <u>managed</u> (C) to save half of their coffee <u>harvest</u> (D).",
          "options": [
            "(A) Although",
            "(B) but",
            "(C) managed",
            "(D) harvest"
          ],
          "answer": 1,
          "explanation": "Trong tiếng Anh, không dùng đồng thời cả 'Although' và 'but' trong cùng một câu phức → phải bỏ từ 'but'."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Verb Forms",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-038",
          "number": 38,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Every candidate <u>looks forward</u> (A) to <u>receive</u> (B) official feedback from the <u>admissions</u> (C) board next <u>Friday</u> (D).",
          "options": [
            "(A) looks forward",
            "(B) receive",
            "(C) admissions",
            "(D) Friday"
          ],
          "answer": 1,
          "explanation": "Trong cụm 'look forward to', từ 'to' là giới từ nên động từ theo sau phải ở dạng V-ing → phải sửa 'receive' thành 'receiving'."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Relative Pronouns",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-039",
          "number": 39,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Dr. Linh, <u>that</u> (A) led the coral restoration project in Nha Trang, <u>won</u> (B) a prestigious marine conservation <u>award</u> (C) this <u>spring</u> (D).",
          "options": [
            "(A) that",
            "(B) won",
            "(C) award",
            "(D) spring"
          ],
          "answer": 0,
          "explanation": "Trong mệnh đề quan hệ không xác định (có dấu phẩy ngăn cách sau tên riêng 'Dr. Linh'), tuyệt đối không dùng 'that' → phải sửa 'that' thành 'who'."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Confusing Adjectives",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The documentary about ancient <u>shipwrecks</u> (A) was so <u>interested</u> (B) that the entire <u>audience</u> (C) stayed for the Q&amp;A <u>session</u> (D).",
          "options": [
            "(A) shipwrecks",
            "(B) interested",
            "(C) audience",
            "(D) session"
          ],
          "answer": 1,
          "explanation": "Chủ ngữ 'The documentary' chỉ sự vật gây ra cảm giác hứng thú → phải dùng tính từ đuôi '-ing' là 'interesting' (không dùng 'interested')."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Past Deduction",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-041",
          "number": 41,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>I am certain that Nam left his calculator in the exam room because he had it right before the final bell rang.</em>",
          "options": [
            "Nam might not leave his calculator in the exam room before the final bell rings.",
            "Nam shouldn't have brought his calculator into the exam room.",
            "Nam could hardly have had his calculator right before the final bell rang.",
            "Nam must have left his calculator in the exam room because he had it right before the final bell rang."
          ],
          "answer": 3,
          "explanation": "Suy đoán chắc chắn về một sự việc đã xảy ra trong quá khứ ('I am certain that... left') được diễn đạt bằng 'must have + V3/ed' → 'must have left'."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Inversion with Little",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-042",
          "number": 42,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The young violinist had no idea that her street performance was being recorded by a famous conductor.</em>",
          "options": [
            "Never had the famous conductor recorded any street performance before.",
            "Little did the young violinist know that her street performance was being recorded by a famous conductor.",
            "Seldom did the young violinist perform on the street without a famous conductor.",
            "Little the young violinist knew that her street performance was being recorded by a famous conductor."
          ],
          "answer": 1,
          "explanation": "Đảo ngữ với trạng từ phủ định 'Little' ở đầu câu: 'Little + trợ động từ (did) + S + V nguyên mẫu (know) + that...' diễn tả ai đó hoàn toàn không hề hay biết điều gì."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Conditional Type 3",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Thanks to the early flood warning system, thousands of riverside residents evacuated before the dike broke.</em>",
          "options": [
            "Even with the early flood warning system, riverside residents failed to evacuate before the dike broke.",
            "Unless the dike had broken, the early flood warning system would not have existed.",
            "If the early flood warning system works tomorrow, riverside residents will evacuate safely.",
            "Without the early flood warning system, thousands of riverside residents would not have evacuated before the dike broke."
          ],
          "answer": 3,
          "explanation": "Giả định trái với sự thật đã xảy ra trong quá khứ dùng cấu trúc điều kiện loại 3 rút gọn: 'Without + N, S + would (not) have + V3/ed'."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Passive Reporting",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-044",
          "number": 44,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Historians believe that ancient sailors crossed the Indian Ocean using seasonal monsoon winds.</em>",
          "options": [
            "Ancient sailors are believed to have crossed the Indian Ocean using seasonal monsoon winds.",
            "Historians are believed to have crossed the Indian Ocean using seasonal monsoon winds.",
            "Ancient sailors were believed to cross the Indian Ocean next monsoon season.",
            "Seasonal monsoon winds are believed to have been invented by ancient sailors."
          ],
          "answer": 0,
          "explanation": "Câu bị động kép khi động từ tường thuật ở hiện tại ('believe') và hành động được tường thuật xảy ra trong quá khứ ('crossed'): 'S + is/are believed + to have + V3/ed'."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>“Why don't we organize a weekend book swap to raise funds for the village library?” Mai asked her classmates.</em>",
          "options": [
            "Mai apologized for not organizing a weekend book swap for the village library.",
            "Mai refused to organize a weekend book swap for the village library.",
            "Mai asked her classmates why they had closed the village library on the weekend.",
            "Mai suggested organizing a weekend book swap to raise funds for the village library."
          ],
          "answer": 3,
          "explanation": "Câu đề nghị 'Why don't we + V...' chuyển sang gián tiếp bằng 'suggest + V-ing' → 'suggested organizing...'."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Sponge Cities & Urban Heat",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> As cities expand rapidly, natural soil and vegetation are routinely paved over with dark asphalt roads and concrete rooftops. These impermeable surfaces create two interconnected urban headaches. First, they absorb solar radiation all day and release it slowly after sunset, making densely built neighborhoods up to 5°C warmer than surrounding rural areas—a phenomenon known as the urban heat island effect. Second, when intense tropical downpours strike, rainwater has nowhere to soak in, overwhelming underground storm drains and triggering sudden street floods.</p><p class='mb-2'><strong>[2]</strong> Rather than fighting water solely with ever-larger concrete pipes and seawalls, urban planners are increasingly embracing the “sponge city” concept pioneered by landscape architect Kongjian Yu. A sponge city redesigns streets, parks, and plazas to behave like a living ecosystem that absorbs, filters, and stores rainfall right where it falls.</p><p class='mb-2'><strong>[3]</strong> Key features include permeable pavements that allow water to seep into gravel reservoirs underneath, sunken rain gardens planted with native reeds, and restored urban wetlands. During heavy storms, these green basins hold millions of liters of runoff temporarily, easing pressure on drainage canals. During dry heatwaves, the stored moisture slowly evaporates through plant leaves and soil, naturally cooling the surrounding air and slashing air-conditioning demand.</p><p><strong>[4]</strong> Retrofitting older, crowded metropolises is admittedly complex and requires steady municipal investment. Yet pilot districts in Wuhan, Singapore, and Rotterdam have demonstrated that sponge infrastructure often costs less over its lifetime than repeatedly rebuilding oversized gray concrete drains—while turning flood-prone lots into shaded, livable public parks.</p>",
      "questions": [
        {
          "id": "VACT27-P13-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the passage mainly about?",
          "options": [
            "How asphalt roads help keep densely populated neighborhoods cooler at night.",
            "Why underground concrete storm drains should be banned in every rural village.",
            "The architectural history of public parks in Rotterdam and Singapore.",
            "How sponge city designs use natural water-absorbing features to reduce both urban flooding and extreme heat."
          ],
          "answer": 3,
          "explanation": "Bài đọc phân tích hai hệ lụy của bê tông hóa đô thị (đảo nhiệt và ngập úng), giới thiệu mô hình 'thành phố bọt biển' và lợi ích kép làm mát – trữ nước của nó."
        },
        {
          "id": "VACT27-P13-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "According to paragraph 1, what causes the urban heat island effect?",
          "options": [
            "Urban trees trap tropical downpours above concrete rooftops.",
            "Dark asphalt and concrete surfaces absorb sunlight during the day and release heat slowly at night.",
            "Underground storm drains pump warm water onto city streets after sunset.",
            "Rural areas surrounding major cities receive far less sunlight than city centers."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 giải thích mặt đường nhựa tối màu và mái bê tông hấp thụ bức xạ mặt trời suốt ngày rồi tỏa nhiệt chậm sau hoàng hôn, làm khu đô thị nóng hơn vùng ngoại ô tới 5°C."
        },
        {
          "id": "VACT27-P13-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "In paragraph 1, the word <strong>impermeable</strong> is closest in meaning to ______.",
          "options": [
            "extremely easy to recycle",
            "not allowing liquid to pass through",
            "rapidly growing in height",
            "covered with native plants"
          ],
          "answer": 1,
          "explanation": "'impermeable surfaces' (bề mặt không thấm nước như nhựa đường, bê tông) khiến nước mưa 'has nowhere to soak in' → nghĩa là không cho chất lỏng thấm qua."
        },
        {
          "id": "VACT27-P13-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "How do sponge city features help cities cope with dry heatwaves in paragraph 3?",
          "options": [
            "Urban wetlands power giant outdoor air-conditioning fans.",
            "Sunken rain gardens are drained completely before summer begins.",
            "Permeable pavements reflect sunlight back into space using metal mirrors.",
            "Stored rainwater evaporates gradually through soil and vegetation, cooling the air naturally."
          ],
          "answer": 3,
          "explanation": "Đoạn 3 nêu rõ vào những đợt nắng nóng khô hạn, lượng ẩm được tích trữ bốc hơi chậm qua lá cây và đất, làm mát tự nhiên không khí xung quanh và giảm nhu cầu điều hòa."
        },
        {
          "id": "VACT27-P13-050",
          "number": 50,
          "difficulty": 1,
          "prompt": "In paragraph 3, what does the word <strong>these green basins</strong> refer to?",
          "options": [
            "Underground concrete pipes and coastal seawalls.",
            "Air-conditioning systems in older metropolises.",
            "Crowded downtown shopping plazas.",
            "Permeable pavements, sunken rain gardens, and restored urban wetlands."
          ],
          "answer": 3,
          "explanation": "Câu trước liệt kê vỉa hè thấm nước, vườn mưa trũng và vùng đất ngập nước đô thị phục hồi; câu sau gọi chung chúng là 'these green basins' giữ tạm hàng triệu lít nước mưa."
        },
        {
          "id": "VACT27-P13-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "What do the pilot projects in Wuhan, Singapore, and Rotterdam suggest in paragraph 4?",
          "options": [
            "Older metropolises cannot adopt any form of sponge infrastructure.",
            "Oversized concrete drains create more shaded public parks than wetlands.",
            "Sponge cities require zero municipal investment to build.",
            "Sponge infrastructure can be more cost-effective over time than continually expanding concrete drainage pipes while adding livable green space."
          ],
          "answer": 3,
          "explanation": "Đoạn 4 nêu các khu thí điểm chứng minh hạ tầng bọt biển thường tốn ít chi phí vòng đời hơn so với việc liên tục nâng cấp cống bê tông khổng lồ, đồng thời tạo thêm công viên xanh mát."
        },
        {
          "id": "VACT27-P13-052",
          "number": 52,
          "difficulty": 2,
          "prompt": "What is the author's tone toward the sponge city approach?",
          "options": [
            "Indifferent to the problems of urban flooding and heatwaves.",
            "Critical of landscape architect Kongjian Yu's work.",
            "Supportive yet realistic about implementation challenges in older cities.",
            "Completely skeptical of all ecological approaches to flood control."
          ],
          "answer": 2,
          "explanation": "Tác giả ủng hộ mạnh mẽ lợi ích kép của thành phố bọt biển nhưng vẫn nhìn nhận thực tế rằng cải tạo các siêu đô thị cũ phức tạp và cần đầu tư ổn định."
        }
      ]
    },
    {
      "unitId": "P13-U-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - The Svalbard Global Seed Vault",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Buried 120 meters deep inside a sandstone mountain on the Arctic island of Spitsbergen, Norway, sits the Svalbard Global Seed Vault. Located roughly 1,300 kilometers beyond the Arctic Circle, this fortress-like facility was built in 2008 as humanity’s ultimate backup copy for the world’s agricultural biodiversity. Today, its frozen chambers hold more than 1.2 million seed samples representing thousands of staple crop varieties from almost every nation on Earth.</p><p class='mb-2'><strong>[2]</strong> Why does agriculture need such an insurance policy? Around the globe, over 1,700 regional and national gene banks store priceless varieties of wheat, rice, maize, and legumes—some naturally tolerant to drought, salty soils, or emerging plant diseases. Yet local gene banks remain vulnerable to wars, earthquakes, power outages, and funding cuts. By storing duplicate seed packets inside Svalbard’s black-box system—where only the depositing institution retains legal ownership and the right to withdraw its seeds—countries safeguard their heritage without surrendering control.</p><p class='mb-2'><strong>[3]</strong> The vault’s value ceased to be purely theoretical in 2015. During the Syrian civil war, researchers at the International Center for Agricultural Research in the Dry Areas (ICARDA) lost access to their flagship gene bank in Aleppo. Because ICARDA had wisely deposited backup copies in Svalbard years earlier, scientists were able to make the vault’s first-ever withdrawal, regenerate drought-hardy wheat and barley in Lebanon and Morocco, and later return freshly harvested replacement seeds back to the Arctic.</p><p class='mb-2'><strong>[4]</strong> Svalbard’s location was chosen specifically for its permafrost—permanently frozen ground that keeps the vault naturally cold even if electrical refrigeration units fail. In 2016, however, unusually warm Arctic temperatures and heavy autumn rain melted surface permafrost near the entrance, sending meltwater into the outer access tunnel. Although none of the precious seeds inside the inner chambers were damaged, Norway invested over 20 million dollars to waterproof the tunnel walls and relocate heat-producing electrical equipment outside the mountain.</p><p class='mb-2'><strong>[5]</strong> Even with reinforced engineering, crop scientists stress that the Svalbard vault cannot save every food plant. Certain tropical crops—such as bananas, coconuts, cocoa, and avocados—produce “recalcitrant” seeds that die if dried and frozen to −18°C. Preserving those species requires maintaining living field collections or using specialized liquid-nitrogen cryopreservation labs.</p><p><strong>[6]</strong> Ultimately, the Arctic vault is neither a doomsday bunker nor a standalone cure for climate change. Instead, it serves as a quiet symbol of international cooperation—reminding humanity that future food security depends on protecting the genetic diversity cultivated by generations of farmers.</p>",
      "questions": [
        {
          "id": "VACT27-P13-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "What would be the most suitable title for the passage?",
          "options": [
            "How Norway Replaced All 1,700 Local Gene Banks Worldwide",
            "Why Tropical Fruits Grow Best Inside Frozen Arctic Mountains",
            "The Svalbard Global Seed Vault: Safeguarding Crop Diversity, Real-World Rescues, and Limits",
            "A History of Civil Conflicts and Power Outages in Northern Europe"
          ],
          "answer": 2,
          "explanation": "Bài đọc trình bày mục đích của Kho hạt giống toàn cầu Svalbard (đoạn 1–2), lần rút hạt cứu nguy thực tế năm 2015 (đoạn 3), thử thách tan băng 2016 và giới hạn với cây nhiệt đới (đoạn 4–5)."
        },
        {
          "id": "VACT27-P13-054",
          "number": 54,
          "difficulty": 1,
          "prompt": "According to paragraph 2, how does Svalbard's “black-box” system protect the rights of depositing countries?",
          "options": [
            "Only the institution that deposited a seed sample owns it and has the right to withdraw it.",
            "Deposited seeds are kept in total darkness without any temperature control.",
            "Norway becomes the permanent legal owner of all seeds sent to Spitsbergen.",
            "Any country may freely withdraw seeds deposited by neighboring nations."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 nêu rõ trong cơ chế hộp đen ('black-box system'), chỉ tổ chức gửi hạt mới giữ quyền sở hữu hợp pháp và quyền rút hạt giống của mình."
        },
        {
          "id": "VACT27-P13-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "What happened in 2015 that demonstrated the practical importance of the Svalbard vault?",
          "options": [
            "Scientists discovered a new species of wheat growing naturally on Spitsbergen.",
            "All 1,700 regional gene banks closed down permanently.",
            "An earthquake in Norway destroyed half of the vault's 1.2 million samples.",
            "ICARDA withdrew backup seeds after losing access to its Aleppo gene bank, regrew them, and later returned fresh seeds."
          ],
          "answer": 3,
          "explanation": "Đoạn 3 kể lần rút hạt đầu tiên trong lịch sử kho năm 2015 khi ICARDA mất quyền tiếp cận ngân hàng gen ở Aleppo (Syria), nhờ bản sao lưu ở Svalbard họ đã nhân giống lại và gửi trả hạt mới."
        },
        {
          "id": "VACT27-P13-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "According to paragraph 4, what happened to the seeds during the 2016 meltwater incident?",
          "options": [
            "None of the seeds inside the inner chambers were harmed, though the outer tunnel was subsequently waterproofed and upgraded.",
            "Electrical refrigeration units were permanently removed from the island.",
            "The entire facility was relocated away from the Arctic Circle.",
            "Most of the wheat and rice samples froze solid and became unusable."
          ],
          "answer": 0,
          "explanation": "Đoạn 4 khẳng định nước tan băng chỉ chảy vào hầm dẫn bên ngoài, không một hạt giống nào trong buồng chứa bên trong bị hư hại; sau đó Na Uy đầu tư chống thấm và di dời thiết bị tỏa nhiệt ra ngoài."
        },
        {
          "id": "VACT27-P13-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "In paragraph 5, why can crops such as bananas, cocoa, and avocados NOT be stored in the Svalbard vault?",
          "options": [
            "Their recalcitrant seeds die when dried and frozen to −18°C.",
            "Their seeds are too small to fit inside standard black-box packets.",
            "They do not possess any useful genetic diversity.",
            "Tropical countries refused to participate in international seed sharing."
          ],
          "answer": 0,
          "explanation": "Đoạn 5 giải thích các loại cây nhiệt đới này có hạt 'khó bảo quản' (recalcitrant) sẽ chết nếu bị sấy khô và cấp đông ở −18°C, nên cần vườn gen sống hoặc bảo quản nitơ lỏng."
        },
        {
          "id": "VACT27-P13-058",
          "number": 58,
          "difficulty": 1,
          "prompt": "In paragraph 5, what does the word <strong>those species</strong> refer to?",
          "options": [
            "Drought-hardy wheat and barley regenerated in Lebanon and Morocco.",
            "Regional gene banks vulnerable to power outages.",
            "Specialized liquid-nitrogen cryopreservation laboratories.",
            "Tropical crops with recalcitrant seeds such as bananas, coconuts, cocoa, and avocados."
          ],
          "answer": 3,
          "explanation": "'Preserving those species' nối tiếp ngay sau câu nói về chuối, dừa, ca cao, bơ — các loài cây nhiệt đới có hạt recalcitrant không chịu được cấp đông khô."
        },
        {
          "id": "VACT27-P13-059",
          "number": 59,
          "difficulty": 2,
          "prompt": "In paragraph 2, the word <strong>vulnerable</strong> is closest in meaning to ______.",
          "options": [
            "completely immune to harm",
            "easily exposed to damage or risk",
            "financially profitable",
            "geographically isolated"
          ],
          "answer": 1,
          "explanation": "Các ngân hàng gen địa phương 'remain vulnerable to wars, earthquakes, power outages...' → 'vulnerable' nghĩa là dễ bị tổn thương, dễ chịu rủi ro."
        },
        {
          "id": "VACT27-P13-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "What conclusion does the author draw in the final paragraph?",
          "options": [
            "The Svalbard vault was designed primarily as an underground shelter for humans.",
            "The vault is a cooperative safeguard reminding humanity that future food security relies on preserving agricultural genetic diversity.",
            "Nations should abandon traditional farming diversity and grow only one variety of wheat.",
            "The vault alone is sufficient to solve global climate change without any other measures."
          ],
          "answer": 1,
          "explanation": "Đoạn 6 khẳng định kho hạt giống không phải hầm trú ẩn tận thế hay giải pháp đơn lẻ cho biến đổi khí hậu, mà là biểu tượng hợp tác quốc tế nhắc nhở về vai trò của đa dạng di truyền cây trồng."
        }
      ]
    },
    {
      "unitId": "P13-U-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Đại số - Bất đẳng thức AM-GM thực tế",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-061",
          "number": 61,
          "difficulty": 2,
          "prompt": "Một trang trại dự định xây một khu ao nuôi cá hình chữ nhật có tổng diện tích mặt nước đúng 600 m<sup>2</sup>, sau đó ngăn đôi thành hai ô chữ nhật bằng nhau bằng một bờ ngăn song song với chiều rộng. Tổng chiều dài bờ bao (gồm 4 cạnh ngoài và 1 bờ ngăn ở giữa) ngắn nhất có thể bằng:",
          "options": [
            "100 m.",
            "110 m.",
            "120 m.",
            "130 m."
          ],
          "answer": 2,
          "explanation": "Gọi chiều dài và chiều rộng khu ao là a, b > 0 (ab = 600). Tổng chiều dài bờ bao là L = 2a + 3b. Áp dụng bất đẳng thức AM–GM: L = 2a + 3b ≥ 2√(2a·3b) = 2√(6·600) = 2 × 60 = 120 m (đạt tại 2a = 3b = 60 ⇒ a = 30 m, b = 20 m)."
        }
      ]
    },
    {
      "unitId": "P13-U-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình bậc hai chứa tham số",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Cho phương trình x<sup>2</sup> − 2(m + 1)x + m<sup>2</sup> + 2 = 0 (với m là tham số thực). Giá trị của m để phương trình có hai nghiệm thực phân biệt x<sub>1</sub>, x<sub>2</sub> thỏa mãn x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 24 là:",
          "options": [
            "m = −6.",
            "m = 1.",
            "m = 2.",
            "m = 4."
          ],
          "answer": 2,
          "explanation": "Điều kiện có 2 nghiệm phân biệt: Δ' = (m + 1)<sup>2</sup> − (m<sup>2</sup> + 2) = 2m − 1 > 0 ⇔ m > 1/2. Theo Vi-ét: x<sub>1</sub> + x<sub>2</sub> = 2(m + 1), x<sub>1</sub>x<sub>2</sub> = m<sup>2</sup> + 2. Ta có (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub> = 24 ⇔ 4(m<sup>2</sup> + 2m + 1) − 2(m<sup>2</sup> + 2) = 24 ⇔ 2m<sup>2</sup> + 8m − 24 = 0 ⇔ m = 2 (nhận) hoặc m = −6 (loại vì m > 1/2)."
        }
      ]
    },
    {
      "unitId": "P13-U-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Hàm số mũ - Bài toán phân rã phóng xạ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-063",
          "number": 63,
          "difficulty": 2,
          "prompt": "Một đồng vị phóng xạ dùng trong y học có chu kì bán rã T = 15 ngày, khối lượng còn lại sau t ngày tuân theo công thức m(t) = m<sub>0</sub> · (1/2)<sup>t/T</sup>. Sau đúng bao nhiêu ngày thì <strong>93,75%</strong> khối lượng đồng vị phóng xạ ban đầu đã bị phân rã?",
          "options": [
            "45 ngày.",
            "60 ngày.",
            "75 ngày.",
            "90 ngày."
          ],
          "answer": 1,
          "explanation": "Khi 93,75% khối lượng đã phân rã thì lượng còn lại chiếm 100% − 93,75% = 6,25% = 1/16 = (1/2)<sup>4</sup>. Do đó (1/2)<sup>t/15</sup> = (1/2)<sup>4</sup> ⇒ t / 15 = 4 ⇒ t = 60 ngày."
        }
      ]
    },
    {
      "unitId": "P13-U-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình Logarit",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-064",
          "number": 64,
          "difficulty": 2,
          "prompt": "Tổng tất cả các nghiệm thực của phương trình (log<sub>2</sub>x)<sup>2</sup> − 5log<sub>2</sub>x + 4 = 0 bằng:",
          "options": [
            "5.",
            "10.",
            "18.",
            "32."
          ],
          "answer": 2,
          "explanation": "Điều kiện x > 0. Đặt t = log<sub>2</sub>x, phương trình trở thành t<sup>2</sup> − 5t + 4 = 0 ⇔ t = 1 hoặc t = 4. Từ đó log<sub>2</sub>x = 1 ⇒ x = 2 và log<sub>2</sub>x = 4 ⇒ x = 16. Tổng hai nghiệm bằng 2 + 16 = 18."
        }
      ]
    },
    {
      "unitId": "P13-U-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Ma trận kề & Điều kiện Euler",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-065",
          "number": 65,
          "difficulty": 2,
          "prompt": "Cho đồ thị vô hướng liên thông biểu diễn mạng lưới cáp mạng giữa 5 máy chủ A, B, C, D, E qua ma trận kề sau:<div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Ma trận kề biểu diễn mạng lưới cáp mạng hai chiều giữa 5 máy chủ A, B, C, D, E (1 = có cáp nối trực tiếp, 0 = không nối trực tiếp)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Máy chủ</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">A</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">B</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">C</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">D</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">E</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">A</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">B</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">C</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">D</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">E</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr></tbody></table></div></div>Phát biểu nào sau đây là <strong>đúng</strong> về đồ thị trên?",
          "options": [
            "Đồ thị có 7 cạnh và có đúng 4 đỉnh bậc lẻ nên không tồn tại cả đường đi Euler lẫn chu trình Euler.",
            "Đồ thị có 7 cạnh và có đúng 2 đỉnh bậc lẻ nên tồn tại đường đi Euler.",
            "Đồ thị có 14 cạnh và tồn tại chu trình Euler đi qua mọi cạnh đúng một lần.",
            "Đỉnh A có bậc bằng 3 và là đỉnh có nhiều kết nối nhất."
          ],
          "answer": 0,
          "explanation": "Tổng mỗi hàng cho bậc từng đỉnh: deg(A) = 2, deg(B) = 3, deg(C) = 3, deg(D) = 3, deg(E) = 3. Tổng bậc = 14 ⇒ số cạnh = 14 : 2 = 7. Vì đồ thị có 4 đỉnh bậc lẻ (B, C, D, E) nên không có cả đường đi Euler lẫn chu trình Euler."
        }
      ]
    },
    {
      "unitId": "P13-U-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Cây khung nhỏ nhất",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-066",
          "number": 66,
          "difficulty": 3,
          "prompt": "Một công ty viễn thông cần kéo cáp quang nối liên thông 6 trạm phát sóng A, B, C, D, E, F. Chi phí lắp đặt (tỉ đồng) cho các tuyến cáp khả thi là: AB = 4, AC = 8, AD = 5, BC = 3, BD = 6, BE = 7, CD = 2, CE = 6, CF = 9, DE = 4, EF = 3. Tổng chi phí nhỏ nhất (tỉ đồng) để nối liên thông cả 6 trạm là:",
          "options": [
            "15.",
            "16.",
            "17.",
            "18."
          ],
          "answer": 1,
          "explanation": "Áp dụng thuật toán Kruskal chọn 5 cạnh trọng số nhỏ nhất không tạo chu trình: CD (2), BC (3), EF (3), AB (4) và DE (4). Tổng chi phí tối thiểu = 2 + 3 + 3 + 4 + 4 = 16 tỉ đồng."
        }
      ]
    },
    {
      "unitId": "P13-U-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình lượng giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-067",
          "number": 67,
          "difficulty": 2,
          "prompt": "Số nghiệm và tổng tất cả các nghiệm của phương trình sin 2x + cos x = 0 trên đoạn [0; 2π] lần lượt là:",
          "options": [
            "3 nghiệm và tổng bằng 3π.",
            "4 nghiệm và tổng bằng 4π.",
            "4 nghiệm và tổng bằng 5π.",
            "2 nghiệm và tổng bằng 2π."
          ],
          "answer": 2,
          "explanation": "Biến đổi sin 2x + cos x = cos x·(2sin x + 1) = 0 ⇔ cos x = 0 hoặc sin x = −1/2. Trên [0; 2π]: cos x = 0 cho x = π/2, 3π/2; sin x = −1/2 cho x = 7π/6, 11π/6. Tổng cộng có 4 nghiệm với tổng = (π/2 + 3π/2) + (7π/6 + 11π/6) = 2π + 3π = 5π."
        }
      ]
    },
    {
      "unitId": "P13-U-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ thức lượng trong tam giác - Đo đạc thực tế",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-068",
          "number": 68,
          "difficulty": 2,
          "prompt": "Hai điểm A và B trên mặt đất bằng phẳng cách nhau 40 m và thẳng hàng với chân H của một tháp phát sóng TH (B nằm giữa A và H). Từ A và B, người ta đo được góc nâng nhìn lên đỉnh tháp T lần lượt là 30° và 60°. Chiều cao TH của tháp phát sóng bằng:",
          "options": [
            "20 m.",
            "20√2 m.",
            "20√3 m.",
            "40√3 m."
          ],
          "answer": 2,
          "explanation": "Đặt h = TH. Trong các tam giác vuông THA và THB: AH = h·cot 30° = h√3 và BH = h·cot 60° = h / √3. Ta có AB = AH − BH = h(√3 − 1/√3) = (2h)/√3 = 40 ⇒ h = 20√3 m (≈ 34,6 m)."
        }
      ]
    },
    {
      "unitId": "P13-U-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Giới hạn dãy số chứa lũy thừa",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-069",
          "number": 69,
          "difficulty": 1,
          "prompt": "Giá trị của giới hạn L = lim<sub>n→+∞</sub> (3·5<sup>n+1</sup> − 2<sup>n+2</sup>) / (2·5<sup>n</sup> + 3·2<sup>n</sup>) bằng:",
          "options": [
            "3 / 2.",
            "5 / 2.",
            "15 / 2.",
            "15."
          ],
          "answer": 2,
          "explanation": "Chia cả tử và mẫu cho 5<sup>n</sup>: L = lim [15 − 4·(2/5)<sup>n</sup>] / [2 + 3·(2/5)<sup>n</sup>]. Vì lim (2/5)<sup>n</sup> = 0 nên L = 15 / 2."
        }
      ]
    },
    {
      "unitId": "P13-U-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Đạo hàm và Phương trình tiếp tuyến",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-070",
          "number": 70,
          "difficulty": 2,
          "prompt": "Cho đồ thị hàm số (C): y = x<sup>3</sup> − 3x<sup>2</sup> + 2. Phương trình tiếp tuyến của (C) song song với đường thẳng d: y = 9x − 5 tại tiếp điểm có hoành độ âm là:",
          "options": [
            "y = 9x + 7.",
            "y = 9x − 7.",
            "y = 9x − 25.",
            "y = 9x + 11."
          ],
          "answer": 0,
          "explanation": "Tiếp tuyến song song với d nên có hệ số góc k = 9. Giải y'(x<sub>0</sub>) = 3x<sub>0</sub><sup>2</sup> − 6x<sub>0</sub> = 9 ⇔ x<sub>0</sub><sup>2</sup> − 2x<sub>0</sub> − 3 = 0 ⇔ x<sub>0</sub> = −1 hoặc x<sub>0</sub> = 3. Chọn x<sub>0</sub> = −1 < 0 ⇒ y<sub>0</sub> = (−1)<sup>3</sup> − 3(−1)<sup>2</sup> + 2 = −2. Phương trình tiếp tuyến: y = 9(x + 1) − 2 = 9x + 7."
        }
      ]
    },
    {
      "unitId": "P13-U-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Tích phân đổi biến số",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Cho hàm số f(x) liên tục trên đoạn [0; 4] thỏa mãn ∫<sub>0</sub><sup>4</sup> f(x)dx = 12. Giá trị của tích phân I = ∫<sub>0</sub><sup>2</sup> x·f(x<sup>2</sup>)dx bằng:",
          "options": [
            "3.",
            "6.",
            "12.",
            "24."
          ],
          "answer": 1,
          "explanation": "Đặt u = x<sup>2</sup> ⇒ du = 2x dx ⇒ x dx = du / 2. Đổi cận: x = 0 ⇒ u = 0; x = 2 ⇒ u = 4. Khi đó I = (1/2)∫<sub>0</sub><sup>4</sup> f(u)du = (1/2) × 12 = 6."
        }
      ]
    },
    {
      "unitId": "P13-U-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Diện tích hình phẳng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P13-072",
          "number": 72,
          "difficulty": 2,
          "prompt": "Cho hình phẳng S (phần tô đậm) giới hạn bởi hai đường parabol y = −x<sup>2</sup> + 2x + 3 và y = x<sup>2</sup> − 4x + 3 như minh họa trong hình dưới đây:<div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><svg viewBox=\"0 0 360 225\" class=\"w-full max-w-[360px] mx-auto block\" role=\"img\" aria-label=\"Đồ thị hai parabol y = -x^2 + 2x + 3 và y = x^2 - 4x + 3\"><defs><linearGradient id=\"p13AreaGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#2563EB\" stop-opacity=\"0.30\"/><stop offset=\"100%\" stop-color=\"#2563EB\" stop-opacity=\"0.10\"/></linearGradient></defs><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"42\" y1=\"197\" x2=\"332\" y2=\"197\"/><line x1=\"42\" y1=\"133\" x2=\"332\" y2=\"133\"/><line x1=\"42\" y1=\"101\" x2=\"332\" y2=\"101\"/><line x1=\"42\" y1=\"69\" x2=\"332\" y2=\"69\"/><line x1=\"42\" y1=\"37\" x2=\"332\" y2=\"37\"/><line x1=\"153\" y1=\"24\" x2=\"153\" y2=\"205\"/><line x1=\"221\" y1=\"24\" x2=\"221\" y2=\"205\"/><line x1=\"289\" y1=\"24\" x2=\"289\" y2=\"205\"/></g><path d=\"M 85.0,69.0 L 91.8,62.92 L 98.6,57.48 L 105.4,52.68 L 112.2,48.52 L 119.0,45.0 L 125.8,42.12 L 132.6,39.88 L 139.4,38.28 L 146.2,37.32 L 153.0,37.0 L 159.8,37.32 L 166.6,38.28 L 173.4,39.88 L 180.2,42.12 L 187.0,45.0 L 193.8,48.52 L 200.6,52.68 L 207.4,57.48 L 214.2,62.92 L 221.0,69.0 L 227.8,75.72 L 234.6,83.08 L 241.4,91.08 L 248.2,99.72 L 255.0,109.0 L 261.8,118.92 L 268.6,129.48 L 275.4,140.68 L 282.2,152.52 L 289.0,165.0 L 289.0,165.0 L 282.2,171.08 L 275.4,176.52 L 268.6,181.32 L 261.8,185.48 L 255.0,189.0 L 248.2,191.88 L 241.4,194.12 L 234.6,195.72 L 227.8,196.68 L 221.0,197.0 L 214.2,196.68 L 207.4,195.72 L 200.6,194.12 L 193.8,191.88 L 187.0,189.0 L 180.2,185.48 L 173.4,181.32 L 166.6,176.52 L 159.8,171.08 L 153.0,165.0 L 146.2,158.28 L 139.4,150.92 L 132.6,142.92 L 125.8,134.28 L 119.0,125.0 L 112.2,115.08 L 105.4,104.52 L 98.6,93.32 L 91.8,81.48 L 85.0,69.0 Z\" fill=\"url(#p13AreaGrad)\"/><line x1=\"36\" y1=\"165\" x2=\"342\" y2=\"165\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"342,165 334,161 334,169\" fill=\"#334155\"/><line x1=\"85\" y1=\"210\" x2=\"85\" y2=\"16\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"85,16 81,24 89,24\" fill=\"#334155\"/><path d=\"M 51.0,109.0 L 57.8,99.72 L 64.6,91.08 L 71.4,83.08 L 78.2,75.72 L 85.0,69.0 L 91.8,62.92 L 98.6,57.48 L 105.4,52.68 L 112.2,48.52 L 119.0,45.0 L 125.8,42.12 L 132.6,39.88 L 139.4,38.28 L 146.2,37.32 L 153.0,37.0 L 159.8,37.32 L 166.6,38.28 L 173.4,39.88 L 180.2,42.12 L 187.0,45.0 L 193.8,48.52 L 200.6,52.68 L 207.4,57.48 L 214.2,62.92 L 221.0,69.0 L 227.8,75.72 L 234.6,83.08 L 241.4,91.08 L 248.2,99.72 L 255.0,109.0 L 261.8,118.92 L 268.6,129.48 L 275.4,140.68 L 282.2,152.52 L 289.0,165.0 L 295.8,178.12 L 302.6,191.88 L 309.4,206.28 L 316.2,221.32 L 323.0,237.0\" fill=\"none\" stroke=\"#1E3A8A\" stroke-width=\"2.4\"/><path d=\"M 64.6,27.72 L 71.4,42.12 L 78.2,55.88 L 85.0,69.0 L 91.8,81.48 L 98.6,93.32 L 105.4,104.52 L 112.2,115.08 L 119.0,125.0 L 125.8,134.28 L 132.6,142.92 L 139.4,150.92 L 146.2,158.28 L 153.0,165.0 L 159.8,171.08 L 166.6,176.52 L 173.4,181.32 L 180.2,185.48 L 187.0,189.0 L 193.8,191.88 L 200.6,194.12 L 207.4,195.72 L 214.2,196.68 L 221.0,197.0 L 227.8,196.68 L 234.6,195.72 L 241.4,194.12 L 248.2,191.88 L 255.0,189.0 L 261.8,185.48 L 268.6,181.32 L 275.4,176.52 L 282.2,171.08 L 289.0,165.0 L 295.8,158.28 L 302.6,150.92 L 309.4,142.92 L 316.2,134.28 L 323.0,125.0 L 329.8,115.08 L 336.6,104.52 L 343.4,93.32\" fill=\"none\" stroke=\"#EA580C\" stroke-width=\"2.4\"/><circle cx=\"85\" cy=\"69\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"289\" cy=\"165\" r=\"4\" fill=\"#DC2626\"/><g font-family=\"system-ui, sans-serif\" font-size=\"11\" fill=\"#334155\"><text x=\"346\" y=\"169\" font-weight=\"700\">x</text><text x=\"91\" y=\"20\" font-weight=\"700\">y</text><text x=\"72\" y=\"179\">O</text><text x=\"150\" y=\"181\">1</text><text x=\"218\" y=\"181\">2</text><text x=\"286\" y=\"181\" font-weight=\"700\">3</text><text x=\"72\" y=\"73\" font-weight=\"700\">3</text><text x=\"72\" y=\"41\">4</text><text x=\"67\" y=\"201\">−1</text><text x=\"176\" y=\"34\" fill=\"#1E3A8A\" font-weight=\"700\">y = −x² + 2x + 3</text><text x=\"218\" y=\"212\" fill=\"#EA580C\" font-weight=\"700\">y = x² − 4x + 3</text><text x=\"166\" y=\"122\" fill=\"#1D4ED8\" font-weight=\"700\" font-size=\"13.5\">S</text></g></svg></div>Diện tích của hình phẳng S bằng:",
          "options": [
            "6.",
            "9 / 2.",
            "9.",
            "18."
          ],
          "answer": 2,
          "explanation": "Hoành độ giao điểm thỏa mãn −x<sup>2</sup> + 2x + 3 = x<sup>2</sup> − 4x + 3 ⇔ 2x<sup>2</sup> − 6x = 0 ⇔ x = 0 hoặc x = 3. Trên [0; 3], parabol y = −x<sup>2</sup> + 2x + 3 nằm trên nên S = ∫<sub>0</sub><sup>3</sup> (6x − 2x<sup>2</sup>)dx = (3x<sup>2</sup> − 2x<sup>3</sup>/3) |<sub>0</sub><sup>3</sup> = 27 − 18 = 9."
        }
      ]
    },
    {
      "unitId": "P13-U-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ bất phương trình bậc nhất hai ẩn - Tối ưu lợi nhuận",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Một tiệm bánh thủ công sản xuất hai loại bánh: bánh kem loại A và bánh tart loại B. Để làm mỗi hộp bánh loại A cần 2 kg bột mì và 1 kg bơ lạt; để làm mỗi hộp bánh loại B cần 1 kg bột mì và 2 kg bơ lạt. Trong ngày, kho nguyên liệu của tiệm có tối đa 16 kg bột mì và 14 kg bơ lạt.</p>",
      "questions": [
        {
          "id": "VACT27-P13-073",
          "number": 73,
          "difficulty": 1,
          "prompt": "Gọi x là số hộp bánh loại A và y là số hộp bánh loại B làm được trong ngày (x, y ≥ 0). Hệ bất phương trình biểu diễn đúng các ràng buộc nguyên liệu là:",
          "options": [
            "2x + y ≥ 16; x + 2y ≥ 14; x ≥ 0; y ≥ 0.",
            "x + 2y ≤ 16; 2x + y ≤ 14; x ≥ 0; y ≥ 0.",
            "2x + 2y ≤ 16; x + y ≤ 14; x ≥ 0; y ≥ 0.",
            "2x + y ≤ 16; x + 2y ≤ 14; x ≥ 0; y ≥ 0."
          ],
          "answer": 3,
          "explanation": "Lượng bột mì dùng là 2x + y ≤ 16; lượng bơ lạt dùng là x + 2y ≤ 14; kết hợp điều kiện không âm x ≥ 0, y ≥ 0."
        },
        {
          "id": "VACT27-P13-074",
          "number": 74,
          "difficulty": 2,
          "prompt": "Biết lợi nhuận mỗi hộp bánh loại A là 120 nghìn đồng và mỗi hộp bánh loại B là 150 nghìn đồng. Lợi nhuận tối đa tiệm bánh có thể thu được trong ngày là:",
          "options": [
            "960 nghìn đồng.",
            "1.050 nghìn đồng.",
            "1.260 nghìn đồng.",
            "1.320 nghìn đồng."
          ],
          "answer": 3,
          "explanation": "Miền nghiệm có các đỉnh O(0; 0), M(8; 0), N(0; 7) và giao điểm K(6; 4) của hệ 2x + y = 16 và x + 2y = 14. Tính L = 120x + 150y tại các đỉnh: L(M) = 960; L(N) = 1.050; L(K) = 120·6 + 150·4 = 1.320 nghìn đồng."
        }
      ]
    },
    {
      "unitId": "P13-U-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Cấp số cộng ứng dụng thực tế",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Để mua một chiếc máy tính cầm tay và sách ôn thi, bạn An thực hiện kế hoạch bỏ ống heo đều đặn trong 16 tuần liên tiếp: tuần thứ nhất An tiết kiệm 50 nghìn đồng, và kể từ tuần thứ hai, mỗi tuần An bỏ thêm nhiều hơn tuần liền trước đúng 10 nghìn đồng.</p>",
      "questions": [
        {
          "id": "VACT27-P13-075",
          "number": 75,
          "difficulty": 1,
          "prompt": "Số tiền bạn An bỏ vào ống heo riêng trong tuần thứ 12 là:",
          "options": [
            "150 nghìn đồng.",
            "160 nghìn đồng.",
            "170 nghìn đồng.",
            "180 nghìn đồng."
          ],
          "answer": 1,
          "explanation": "Số tiền tiết kiệm mỗi tuần lập thành cấp số cộng với u<sub>1</sub> = 50, d = 10. Ở tuần thứ 12: u<sub>12</sub> = 50 + 11 × 10 = 160 nghìn đồng."
        },
        {
          "id": "VACT27-P13-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Tổng số tiền bạn An tiết kiệm được sau trọn vẹn 16 tuần bằng:",
          "options": [
            "1.800 nghìn đồng.",
            "1.920 nghìn đồng.",
            "2.000 nghìn đồng.",
            "2.160 nghìn đồng."
          ],
          "answer": 2,
          "explanation": "Tổng 16 số hạng đầu của cấp số cộng: S<sub>16</sub> = [16 · (2·50 + 15·10)] / 2 = 8 × 250 = 2.000 nghìn đồng (2 triệu đồng)."
        }
      ]
    },
    {
      "unitId": "P13-U-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ không gian Oxyz - Mặt cầu & Mặt phẳng",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Trong không gian tọa độ Oxyz, cho mặt cầu (S): (x − 1)<sup>2</sup> + (y + 2)<sup>2</sup> + (z − 3)<sup>2</sup> = 25 có tâm I và mặt phẳng (P): 2x − 2y + z − 18 = 0.</p>",
      "questions": [
        {
          "id": "VACT27-P13-077",
          "number": 77,
          "difficulty": 2,
          "prompt": "Mặt phẳng (P) cắt mặt cầu (S) theo giao tuyến là một đường tròn (C). Diện tích của hình tròn (C) bằng:",
          "options": [
            "9π.",
            "12π.",
            "16π.",
            "25π."
          ],
          "answer": 2,
          "explanation": "Mặt cầu (S) có tâm I(1; −2; 3), bán kính R = 5. Khoảng cách d(I, (P)) = |2·1 − 2(−2) + 3 − 18| / √(4 + 4 + 1) = |−9| / 3 = 3 < R. Bán kính đường tròn giao tuyến r = √(R<sup>2</sup> − d<sup>2</sup>) = √(25 − 9) = 4 ⇒ diện tích S = πr<sup>2</sup> = 16π."
        },
        {
          "id": "VACT27-P13-078",
          "number": 78,
          "difficulty": 3,
          "prompt": "Gọi H(x<sub>0</sub>; y<sub>0</sub>; z<sub>0</sub>) là tâm của đường tròn giao tuyến (C). Giá trị của tổng x<sub>0</sub> + y<sub>0</sub> + z<sub>0</sub> bằng:",
          "options": [
            "1.",
            "2.",
            "3.",
            "5."
          ],
          "answer": 2,
          "explanation": "Tâm H là hình chiếu vuông góc của I(1; −2; 3) lên (P). Đường thẳng IH có dạng x = 1 + 2t, y = −2 − 2t, z = 3 + t. Thay vào (P): 2(1 + 2t) − 2(−2 − 2t) + (3 + t) − 18 = 0 ⇔ 9t − 9 = 0 ⇔ t = 1 ⇒ H(3; −4; 4) ⇒ x<sub>0</sub> + y<sub>0</sub> + z<sub>0</sub> = 3 + (−4) + 4 = 3."
        }
      ]
    },
    {
      "unitId": "P13-U-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Khảo sát hàm bậc ba",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số bậc ba y = x<sup>3</sup> − 3x<sup>2</sup> − 9x + m (với m là tham số thực) có đồ thị (C).</p>",
      "questions": [
        {
          "id": "VACT27-P13-079",
          "number": 79,
          "difficulty": 1,
          "prompt": "Hiệu giữa giá trị cực đại và giá trị cực tiểu (y<sub>CĐ</sub> − y<sub>CT</sub>) của hàm số trên bằng:",
          "options": [
            "27.",
            "30.",
            "32.",
            "36."
          ],
          "answer": 2,
          "explanation": "Đạo hàm y' = 3x<sup>2</sup> − 6x − 9 = 3(x + 1)(x − 3) = 0 ⇔ x = −1 (cực đại) hoặc x = 3 (cực tiểu). Ta có y<sub>CĐ</sub> = y(−1) = m + 5 và y<sub>CT</sub> = y(3) = m − 27 ⇒ y<sub>CĐ</sub> − y<sub>CT</sub> = 32."
        },
        {
          "id": "VACT27-P13-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Với m = 2, tổng giữa giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn [−2; 4] bằng:",
          "options": [
            "−25.",
            "−18.",
            "−11.",
            "7."
          ],
          "answer": 1,
          "explanation": "Với m = 2, hai điểm cực trị x = −1 và x = 3 đều nằm trong [−2; 4]. Tính các giá trị: y(−2) = 0; y(−1) = 7; y(3) = −25; y(4) = −18. Vậy Max = 7, Min = −25 ⇒ Max + Min = −18."
        },
        {
          "id": "VACT27-P13-081",
          "number": 81,
          "difficulty": 3,
          "prompt": "Có bao nhiêu giá trị nguyên của tham số m thuộc đoạn [−10; 10] để phương trình x<sup>3</sup> − 3x<sup>2</sup> − 9x + m = 0 có <strong>3 nghiệm thực phân biệt</strong>?",
          "options": [
            "13.",
            "14.",
            "15.",
            "16."
          ],
          "answer": 2,
          "explanation": "Phương trình có 3 nghiệm thực phân biệt ⇔ y<sub>CĐ</sub>·y<sub>CT</sub> < 0 ⇔ (m + 5)(m − 27) < 0 ⇔ −5 < m < 27. Kết hợp điều kiện m ∈ ℤ và m ∈ [−10; 10] thu được m ∈ {−4; −3; ...; 10}, gồm 10 − (−4) + 1 = 15 giá trị nguyên."
        }
      ]
    },
    {
      "unitId": "P13-U-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp - Xác suất toàn phần & Công thức Bayes",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Một sàn thương mại điện tử hợp tác với hai đơn vị vận chuyển A và B. Đơn vị A phụ trách giao 60% tổng số đơn hàng với tỉ lệ giao đúng hẹn đạt 95%; đơn vị B phụ trách giao 40% số đơn hàng còn lại với tỉ lệ giao đúng hẹn đạt 85%.</p>",
      "questions": [
        {
          "id": "VACT27-P13-082",
          "number": 82,
          "difficulty": 2,
          "prompt": "Chọn ngẫu nhiên một đơn hàng trên sàn. Xác suất để đơn hàng đó được giao <strong>đúng hẹn</strong> bằng:",
          "options": [
            "89%.",
            "90%.",
            "91%.",
            "92%."
          ],
          "answer": 2,
          "explanation": "Theo công thức xác suất toàn phần: P(Đúng hẹn) = 0,60 × 0,95 + 0,40 × 0,85 = 0,57 + 0,34 = 0,91 = 91%."
        },
        {
          "id": "VACT27-P13-083",
          "number": 83,
          "difficulty": 3,
          "prompt": "Biết rằng một đơn hàng được chọn ngẫu nhiên bị giao <strong>trễ hẹn</strong>, xác suất để đơn hàng đó do <strong>đơn vị B</strong> vận chuyển bằng:",
          "options": [
            "1 / 3.",
            "1 / 2.",
            "2 / 3.",
            "3 / 4."
          ],
          "answer": 2,
          "explanation": "Tỉ lệ trễ hẹn của đơn vị A là 5% và của đơn vị B là 15%. Xác suất toàn phần P(Trễ) = 1 − 0,91 = 0,09. Theo Bayes: P(B | Trễ) = (0,40 × 0,15) / 0,09 = 0,06 / 0,09 = 2 / 3."
        },
        {
          "id": "VACT27-P13-084",
          "number": 84,
          "difficulty": 2,
          "prompt": "Trong một lô hàng gồm 10 kiện hàng có 7 kiện hàng thường và 3 kiện hàng dễ vỡ. Nhân viên kho lấy ngẫu nhiên đồng thời 3 kiện hàng để kiểm tra. Xác suất để có <strong>ít nhất 1 kiện hàng dễ vỡ</strong> được chọn bằng:",
          "options": [
            "7 / 24.",
            "15 / 24.",
            "17 / 24.",
            "19 / 24."
          ],
          "answer": 2,
          "explanation": "Biến cố đối là cả 3 kiện đều là hàng thường: C(7, 3) / C(10, 3) = 35 / 120 = 7 / 24. Suy ra xác suất có ít nhất 1 kiện dễ vỡ là 1 − 7 / 24 = 17 / 24."
        }
      ]
    },
    {
      "unitId": "P13-U-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Tam giác & Đường tròn ngoại tiếp",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Trong mặt phẳng tọa độ Oxy, cho tam giác ABC với tọa độ ba đỉnh là A(1; 1), B(9; 1) và C(1; 7).</p>",
      "questions": [
        {
          "id": "VACT27-P13-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Phương trình tổng quát của đường thẳng đi qua hai điểm B và C là:",
          "options": [
            "3x + 4y − 31 = 0.",
            "4x + 3y − 39 = 0.",
            "3x − 4y − 23 = 0.",
            "3x + 4y + 31 = 0."
          ],
          "answer": 0,
          "explanation": "Vectơ chỉ phương BC = (−8; 6) cùng phương với u = (−4; 3) ⇒ vectơ pháp tuyến n = (3; 4). Đường thẳng qua B(9; 1) có phương trình 3(x − 9) + 4(y − 1) = 0 ⇔ 3x + 4y − 31 = 0."
        },
        {
          "id": "VACT27-P13-086",
          "number": 86,
          "difficulty": 2,
          "prompt": "Độ dài đường cao AH kẻ từ đỉnh A xuống cạnh BC của tam giác ABC bằng:",
          "options": [
            "4,0.",
            "4,5.",
            "4,8.",
            "5,0."
          ],
          "answer": 2,
          "explanation": "Tam giác ABC vuông tại A (do AB // Ox và AC // Oy) với AB = 8, AC = 6 ⇒ cạnh huyền BC = √(8<sup>2</sup> + 6<sup>2</sup>) = 10. Đường cao AH = (AB·AC) / BC = (8 × 6) / 10 = 4,8."
        },
        {
          "id": "VACT27-P13-087",
          "number": 87,
          "difficulty": 2,
          "prompt": "Phương trình đường tròn ngoại tiếp tam giác ABC là:",
          "options": [
            "(x − 4)<sup>2</sup> + (y − 5)<sup>2</sup> = 25.",
            "(x − 5)<sup>2</sup> + (y − 4)<sup>2</sup> = 100.",
            "(x + 5)<sup>2</sup> + (y + 4)<sup>2</sup> = 25.",
            "(x − 5)<sup>2</sup> + (y − 4)<sup>2</sup> = 25."
          ],
          "answer": 3,
          "explanation": "Vì tam giác ABC vuông tại A nên tâm đường tròn ngoại tiếp là trung điểm I của cạnh huyền BC: I((9 + 1)/2; (1 + 7)/2) = (5; 4) và bán kính R = BC / 2 = 5. Phương trình: (x − 5)<sup>2</sup> + (y − 4)<sup>2</sup> = 25."
        }
      ]
    },
    {
      "unitId": "P13-U-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian cổ điển - Hình lăng trụ đứng",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho hình lăng trụ đứng ABC.A'B'C' có đáy ABC là tam giác vuông tại A với AB = a, AC = a√3 (a > 0) và cạnh bên AA' = a√3.</p>",
      "questions": [
        {
          "id": "VACT27-P13-088",
          "number": 88,
          "difficulty": 1,
          "prompt": "Thể tích của khối lăng trụ đứng ABC.A'B'C' bằng:",
          "options": [
            "(a<sup>3</sup>) / 2.",
            "(3a<sup>3</sup>) / 2.",
            "3a<sup>3</sup>.",
            "(a<sup>3</sup>√3) / 2."
          ],
          "answer": 1,
          "explanation": "Diện tích đáy S<sub>ABC</sub> = (1/2)·AB·AC = (a<sup>2</sup>√3)/2. Thể tích khối lăng trụ đứng V = S<sub>ABC</sub>·AA' = [(a<sup>2</sup>√3)/2]·(a√3) = (3a<sup>3</sup>) / 2."
        },
        {
          "id": "VACT27-P13-089",
          "number": 89,
          "difficulty": 2,
          "prompt": "Góc giữa đường thẳng A'B và mặt phẳng đáy (ABC) bằng:",
          "options": [
            "30°.",
            "45°.",
            "60°.",
            "90°."
          ],
          "answer": 2,
          "explanation": "Vì AA' ⊥ (ABC) nên hình chiếu của A'B lên (ABC) là AB ⇒ góc cần tìm là ∠A'BA. Trong tam giác vuông A'AB: tan(∠A'BA) = AA' / AB = (a√3) / a = √3 ⇒ ∠A'BA = 60°."
        },
        {
          "id": "VACT27-P13-090",
          "number": 90,
          "difficulty": 3,
          "prompt": "Khoảng cách giữa hai đường thẳng chéo nhau AA' và BC bằng:",
          "options": [
            "a / 2.",
            "(a√3) / 2.",
            "a.",
            "a√3."
          ],
          "answer": 1,
          "explanation": "Kẻ AH ⊥ BC tại H (H ∈ BC). Vì AA' ⊥ (ABC) nên AA' ⊥ AH ⇒ AH là đoạn vuông góc chung của AA' và BC. Trong tam giác vuông ABC có BC = √(a<sup>2</sup> + 3a<sup>2</sup>) = 2a ⇒ d(AA', BC) = AH = (AB·AC) / BC = (a·a√3) / (2a) = (a√3) / 2."
        }
      ]
    },
    {
      "unitId": "P13-U-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Xếp hạng thứ tự",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Sáu vận động viên điền kinh <strong>P, Q, R, S, T, U</strong> thi đấu vòng chung kết chạy 400 m và lần lượt về đích từ <strong>hạng 1</strong> (nhanh nhất) đến <strong>hạng 6</strong> (chậm nhất), không có hai người đồng hạng. Kết quả thỏa mãn đầy đủ 6 dữ kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>P</strong> về đích ngay trước <strong>Q</strong> (hạng của Q lớn hơn hạng của P đúng 1).</li><li><strong>R</strong> về đích trước cả <strong>S</strong> lẫn <strong>P</strong>.</li><li><strong>T</strong> chỉ có thể về đích ở <strong>hạng 1</strong> hoặc <strong>hạng 4</strong>.</li><li><strong>U</strong> về đích sau <strong>Q</strong>.</li><li><strong>S</strong> và <strong>T</strong> không về đích ở hai hạng liền kề nhau.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P13-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Thứ tự về đích từ hạng 1 đến hạng 6 nào dưới đây là <strong>hợp lệ</strong>?",
          "options": [
            "T, R, S, P, Q, U.",
            "T, S, R, P, Q, U.",
            "R, P, Q, U, T, S.",
            "T, R, P, U, Q, S."
          ],
          "answer": 0,
          "explanation": "Kiểm tra từng phương án: T–S–R–P–Q–U sai vì S trước R và S liền kề T; R–P–Q–U–T–S sai vì T ở hạng 5 (chỉ được hạng 1 hoặc 4) và S liền kề T; T–R–P–U–Q–S sai vì P không ngay trước Q. Thứ tự T, R, S, P, Q, U thỏa mãn đủ các dữ kiện."
        },
        {
          "id": "VACT27-P13-092",
          "number": 92,
          "difficulty": 3,
          "prompt": "Nếu vận động viên <strong>T</strong> về đích ở <strong>hạng 4</strong> thì vận động viên nào sau đây <strong>bắt buộc</strong> phải về đích ở <strong>hạng 6</strong> (cuối cùng)?",
          "options": [
            "Q.",
            "R.",
            "S.",
            "U."
          ],
          "answer": 2,
          "explanation": "Khi T ở hạng 4: vì S không được liền kề T nên S ≠ 3 và S ≠ 5. Ba vị trí đầu {1, 2, 3} có R < P và Q = P + 1; vì U > Q nên Q không thể ở hạng 6 và nếu P–Q nằm sau T (hạng 5–6) thì không còn chỗ cho U! Do đó P–Q bắt buộc ở hạng 2–3 và R ở hạng 1 ⇒ T ở hạng 4. Hai hạng cuối {5, 6} dành cho U và S; vì S ≠ 5 nên bắt buộc U hạng 5 và S hạng 6."
        },
        {
          "id": "VACT27-P13-093",
          "number": 93,
          "difficulty": 3,
          "prompt": "Vận động viên nào sau đây có thể về đích ở <strong>hạng 1</strong>?",
          "options": [
            "Chỉ có T.",
            "Chỉ có R hoặc T.",
            "Chỉ có P, R hoặc T.",
            "Chỉ có R, S hoặc T."
          ],
          "answer": 1,
          "explanation": "Loại trừ: P về sau R ⇒ P ≠ 1; Q ngay sau P ⇒ Q ≠ 1; S về sau R ⇒ S ≠ 1; U về sau Q ⇒ U ≠ 1. Chỉ còn R hoặc T có thể về hạng 1 (ví dụ R–P–Q–T–U–S và T–R–S–P–Q–U đều hợp lệ)."
        }
      ]
    },
    {
      "unitId": "P13-U-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Phân chia 3 nhóm có điều kiện",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Sáu cố vấn chuyên môn <strong>A, B, C, D, E, F</strong> được phân công vào 3 nhóm chấm thi: <strong>Nhóm 1</strong>, <strong>Nhóm 2</strong> và <strong>Nhóm 3</strong> (mỗi nhóm có đúng 2 người). Việc phân công phải thỏa mãn đủ 5 quy tắc sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>A</strong> không được xếp vào <strong>Nhóm 3</strong>.</li><li><strong>B</strong> và <strong>C</strong> phải ở cùng một nhóm.</li><li><strong>D</strong> và <strong>E</strong> phải ở hai nhóm khác nhau.</li><li>Số thứ tự nhóm của <strong>F</strong> phải nhỏ hơn số thứ tự nhóm của <strong>B</strong>.</li><li><strong>A</strong> và <strong>F</strong> phải ở hai nhóm khác nhau.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P13-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Phương án phân công 3 nhóm nào dưới đây là <strong>hợp lệ</strong>?",
          "options": [
            "Nhóm 1: {A, D} — Nhóm 2: {E, F} — Nhóm 3: {B, C}.",
            "Nhóm 1: {A, F} — Nhóm 2: {B, C} — Nhóm 3: {D, E}.",
            "Nhóm 1: {B, C} — Nhóm 2: {A, D} — Nhóm 3: {E, F}.",
            "Nhóm 1: {D, E} — Nhóm 2: {A, F} — Nhóm 3: {B, C}."
          ],
          "answer": 0,
          "explanation": "Kiểm tra: phương án 2 sai vì A và F cùng nhóm, D và E cùng nhóm; phương án 3 sai vì nhóm của F (3) lớn hơn nhóm của B (1); phương án 4 sai vì D và E cùng nhóm, A và F cùng nhóm. Chỉ có Nhóm 1: {A, D}, Nhóm 2: {E, F}, Nhóm 3: {B, C} thỏa mãn đủ 5 quy tắc."
        },
        {
          "id": "VACT27-P13-095",
          "number": 95,
          "difficulty": 4,
          "prompt": "Cặp cố vấn nào sau đây <strong>bắt buộc luôn phải được xếp vào Nhóm 3</strong> trong mọi phương án hợp lệ?",
          "options": [
            "A và D.",
            "B và C.",
            "D và F.",
            "E và F."
          ],
          "answer": 1,
          "explanation": "Vì số thứ tự nhóm của F < nhóm của B nên cặp (B, C) không thể ở Nhóm 1. Giả sử (B, C) ở Nhóm 2 ⇒ F phải ở Nhóm 1. Khi đó A không được ở Nhóm 1 (vì A khác nhóm F), không thể vào Nhóm 2 (đã đủ B và C), và bị cấm ở Nhóm 3 (quy tắc 1) → vô lý! Vậy (B, C) bắt buộc luôn phải ở Nhóm 3."
        },
        {
          "id": "VACT27-P13-096",
          "number": 96,
          "difficulty": 3,
          "prompt": "Nếu cố vấn <strong>A</strong> được xếp vào <strong>Nhóm 2</strong> thì điều nào sau đây <strong>bắt buộc</strong> phải đúng?",
          "options": [
            "F được xếp vào Nhóm 1.",
            "D được xếp vào Nhóm 2.",
            "E được xếp vào Nhóm 1.",
            "D và E cùng ở Nhóm 1."
          ],
          "answer": 0,
          "explanation": "Như đã chứng minh, (B, C) luôn ở Nhóm 3 nên A và F phân bổ vào Nhóm 1 và Nhóm 2 (do A khác nhóm F). Nếu A ở Nhóm 2 thì F bắt buộc phải ở Nhóm 1 (còn D và E chia nhau 1 người ở Nhóm 1, 1 người ở Nhóm 2 nên cả hai khả năng đều hợp lệ)."
        }
      ]
    },
    {
      "unitId": "P13-U-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Kim ngạch xuất khẩu nông sản chủ lực",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Biểu đồ cột ghép dưới đây thống kê kim ngạch xuất khẩu (đơn vị: tỉ USD) của 4 nhóm nông sản chủ lực của một quốc gia trong năm 2022 (tổng 4 nhóm đạt <strong>14,0 tỉ USD</strong>) và năm 2025 (tổng 4 nhóm đạt <strong>24,5 tỉ USD</strong>).</p><div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><div class=\"text-xs sm:text-sm font-bold text-slate-700 mb-2 text-center\">Biểu đồ kim ngạch xuất khẩu 4 nhóm nông sản chủ lực (tỉ USD) năm 2022 và năm 2025</div><svg viewBox=\"0 0 440 250\" class=\"w-full max-w-[440px] mx-auto block\" role=\"img\" aria-label=\"Biểu đồ cột ghép kim ngạch xuất khẩu 4 nhóm nông sản năm 2022 và 2025\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"52\" y1=\"173\" x2=\"422\" y2=\"173\"/><line x1=\"52\" y1=\"141\" x2=\"422\" y2=\"141\"/><line x1=\"52\" y1=\"109\" x2=\"422\" y2=\"109\"/><line x1=\"52\" y1=\"77\" x2=\"422\" y2=\"77\"/><line x1=\"52\" y1=\"45\" x2=\"422\" y2=\"45\"/></g><line x1=\"52\" y1=\"205\" x2=\"422\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"52\" y1=\"38\" x2=\"52\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.4\"/><g font-family=\"system-ui, sans-serif\" font-size=\"10\" fill=\"#475569\"><text x=\"46\" y=\"208.5\" text-anchor=\"end\">0</text><text x=\"46\" y=\"176.5\" text-anchor=\"end\">2</text><text x=\"46\" y=\"144.5\" text-anchor=\"end\">4</text><text x=\"46\" y=\"112.5\" text-anchor=\"end\">6</text><text x=\"46\" y=\"80.5\" text-anchor=\"end\">8</text><text x=\"46\" y=\"48.5\" text-anchor=\"end\">10</text><text x=\"14\" y=\"30\" font-weight=\"700\" fill=\"#047857\">Tỉ USD</text></g><g font-family=\"system-ui, sans-serif\"><rect x=\"77\" y=\"150.6\" width=\"25\" height=\"54.4\" rx=\"3\" fill=\"#64748B\" opacity=\"0.88\"/><text x=\"89.5\" y=\"145.6\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">3,4</text><rect x=\"108\" y=\"69.0\" width=\"25\" height=\"136.0\" rx=\"3\" fill=\"#059669\" opacity=\"0.92\"/><text x=\"120.5\" y=\"64.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">8,5</text><text x=\"105\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">Rau quả</text><rect x=\"167\" y=\"149.0\" width=\"25\" height=\"56.0\" rx=\"3\" fill=\"#64748B\" opacity=\"0.88\"/><text x=\"179.5\" y=\"144.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">3,5</text><rect x=\"198\" y=\"115.4\" width=\"25\" height=\"89.6\" rx=\"3\" fill=\"#059669\" opacity=\"0.92\"/><text x=\"210.5\" y=\"110.4\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">5,6</text><text x=\"195\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">Gạo</text><rect x=\"257\" y=\"141.0\" width=\"25\" height=\"64.0\" rx=\"3\" fill=\"#64748B\" opacity=\"0.88\"/><text x=\"269.5\" y=\"136.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">4,0</text><rect x=\"288\" y=\"102.6\" width=\"25\" height=\"102.4\" rx=\"3\" fill=\"#059669\" opacity=\"0.92\"/><text x=\"300.5\" y=\"97.6\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">6,4</text><text x=\"285\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">Cà phê</text><rect x=\"347\" y=\"155.4\" width=\"25\" height=\"49.6\" rx=\"3\" fill=\"#64748B\" opacity=\"0.88\"/><text x=\"359.5\" y=\"150.4\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">3,1</text><rect x=\"378\" y=\"141.0\" width=\"25\" height=\"64.0\" rx=\"3\" fill=\"#059669\" opacity=\"0.92\"/><text x=\"390.5\" y=\"136.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">4,0</text><text x=\"375\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">Hạt điều</text></g><g font-family=\"system-ui, sans-serif\" font-size=\"10.5\" fill=\"#334155\"><rect x=\"108\" y=\"234\" width=\"12\" height=\"10\" rx=\"2\" fill=\"#64748B\" opacity=\"0.88\"/><text x=\"125\" y=\"243\">Năm 2022 (Tổng: 14,0 tỉ USD)</text><rect x=\"275\" y=\"234\" width=\"12\" height=\"10\" rx=\"2\" fill=\"#059669\" opacity=\"0.92\"/><text x=\"292\" y=\"243\">Năm 2025 (Tổng: 24,5 tỉ USD)</text></g></svg></div>",
      "questions": [
        {
          "id": "VACT27-P13-097",
          "number": 97,
          "difficulty": 1,
          "prompt": "Tổng kim ngạch xuất khẩu của cả 4 nhóm nông sản năm 2025 tăng bao nhiêu phần trăm so với năm 2022?",
          "options": [
            "57,1%.",
            "65,0%.",
            "75,0%.",
            "80,0%."
          ],
          "answer": 2,
          "explanation": "Tốc độ tăng trưởng tổng kim ngạch = (24,5 − 14,0) / 14,0 × 100% = 10,5 / 14,0 × 100% = 75,0%."
        },
        {
          "id": "VACT27-P13-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "Nhóm nông sản nào có <strong>tốc độ tăng trưởng kim ngạch (%) cao nhất</strong> trong giai đoạn 2022–2025 và đạt mức tăng bao nhiêu phần trăm?",
          "options": [
            "Rau quả, tăng 150,0%.",
            "Cà phê, tăng 60,0%.",
            "Gạo, tăng 60,0%.",
            "Rau quả, tăng 125,0%."
          ],
          "answer": 0,
          "explanation": "Tính mức tăng phần trăm từng nhóm: Rau quả = (8,5 − 3,4) / 3,4 = 150,0%; Gạo = (5,6 − 3,5) / 3,5 = 60,0%; Cà phê = (6,4 − 4,0) / 4,0 = 60,0%; Hạt điều = (4,0 − 3,1) / 3,1 ≈ 29,0%. Rau quả cao nhất với 150,0%."
        },
        {
          "id": "VACT27-P13-099",
          "number": 99,
          "difficulty": 2,
          "prompt": "Biết sản lượng cà phê xuất khẩu năm 2025 đạt đúng <strong>1,6 triệu tấn</strong>. Giá xuất khẩu bình quân của mỗi tấn cà phê trong năm 2025 bằng:",
          "options": [
            "3.200 USD/tấn.",
            "3.600 USD/tấn.",
            "4.000 USD/tấn.",
            "4.400 USD/tấn."
          ],
          "answer": 2,
          "explanation": "Kim ngạch xuất khẩu cà phê năm 2025 là 6,4 tỉ USD (= 6.400 triệu USD). Giá xuất khẩu bình quân = 6.400 triệu USD / 1,6 triệu tấn = 4.000 USD/tấn."
        }
      ]
    },
    {
      "unitId": "P13-U-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Thống kê mẫu ghép nhóm",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Một trường THPT khảo sát thời gian di chuyển một chiều từ nhà đến trường (đơn vị: phút) của 100 học sinh khối 12 và thu được bảng phân bố tần số ghép nhóm sau:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng phân bố thời gian di chuyển từ nhà đến trường (phút) của 100 học sinh THPT</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Thời gian di chuyển (phút)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Số học sinh (tần số f)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[5; 15)</td><td class=\"py-2 px-2.5 sm:px-3\">12</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[15; 25)</td><td class=\"py-2 px-2.5 sm:px-3\">23</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[25; 35)</td><td class=\"py-2 px-2.5 sm:px-3\">30</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[35; 45)</td><td class=\"py-2 px-2.5 sm:px-3\">25</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[45; 55)</td><td class=\"py-2 px-2.5 sm:px-3\">10</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P13-100",
          "number": 100,
          "difficulty": 1,
          "prompt": "Thời gian di chuyển trung bình (x̄) ước lượng của 100 học sinh trên bằng:",
          "options": [
            "28,5 phút.",
            "29,8 phút.",
            "30,0 phút.",
            "31,2 phút."
          ],
          "answer": 1,
          "explanation": "Giá trị đại diện các nhóm lần lượt là 10, 20, 30, 40, 50. Số trung bình x̄ = (10·12 + 20·23 + 30·30 + 40·25 + 50·10) / 100 = (120 + 460 + 900 + 1.000 + 500) / 100 = 2.980 / 100 = 29,8 phút."
        },
        {
          "id": "VACT27-P13-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Trung vị (M<sub>e</sub>) của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "29,0 phút.",
            "29,8 phút.",
            "30,0 phút.",
            "30,8 phút."
          ],
          "answer": 2,
          "explanation": "Cỡ mẫu N = 100 ⇒ vị trí trung vị là N / 2 = 50. Tần số tích lũy lần lượt là 12, 35, 65, 90, 100 ⇒ nhóm chứa trung vị là [25; 35) với tần số tích lũy trước đó là 35, f = 30, độ rộng h = 10. Suy ra M<sub>e</sub> = 25 + [(50 − 35) / 30] × 10 = 25 + 5 = 30,0 phút."
        },
        {
          "id": "VACT27-P13-102",
          "number": 102,
          "difficulty": 2,
          "prompt": "Tứ phân vị thứ ba (Q<sub>3</sub>) của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "37,5 phút.",
            "39,0 phút.",
            "40,0 phút.",
            "41,0 phút."
          ],
          "answer": 1,
          "explanation": "Vị trí Q<sub>3</sub> là 3N / 4 = 75, thuộc nhóm [35; 45) (tần số tích lũy nhóm trước là 65, f = 25, h = 10). Vậy Q<sub>3</sub> = 35 + [(75 − 65) / 25] × 10 = 35 + 4 = 39,0 phút."
        }
      ]
    },
    {
      "unitId": "P13-U-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Pin điện hóa Galvani Zn–Cu)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Một pin điện hóa Galvani Zn–Cu chuẩn được lắp đặt gồm hai bán pin nối với nhau qua cầu muối chứa dung dịch KCl bão hòa: bán pin trái gồm thanh kẽm (Zn) nhúng trong dung dịch ZnSO<sub>4</sub> 1 M; bán pin phải gồm thanh đồng (Cu) nhúng trong dung dịch CuSO<sub>4</sub> 1 M. Cho biết thế điện cực chuẩn ở 25 °C là <strong>E°(Zn<sup>2+</sup>/Zn) = −0,76 V</strong> và <strong>E°(Cu<sup>2+</sup>/Cu) = +0,34 V</strong>; khối lượng mol nguyên tử <strong>Zn = 65 g/mol</strong>, <strong>Cu = 64 g/mol</strong>; hằng số Faraday <strong>F = 96.500 C/mol</strong>.</p><p>Khi nối hai điện cực bằng dây dẫn qua một bóng đèn nhỏ và vôn kế, pin phóng điện tạo dòng electron ổn định theo phản ứng tự diễn biến: <strong>Zn(s) + Cu<sup>2+</sup>(aq) → Zn<sup>2+</sup>(aq) + Cu(s)</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P13-103",
          "number": 103,
          "difficulty": 1,
          "prompt": "Sức điện động chuẩn (E°<sub>pin</sub>) của pin Galvani Zn–Cu trên và chiều chuyển dời của dòng electron ở mạch ngoài lần lượt là:",
          "options": [
            "0,42 V và electron đi từ điện cực Zn sang điện cực Cu.",
            "0,42 V và electron đi từ điện cực Cu sang điện cực Zn.",
            "1,10 V và electron đi từ điện cực Cu sang điện cực Zn.",
            "1,10 V và electron đi từ điện cực Zn (anode) sang điện cực Cu (cathode)."
          ],
          "answer": 3,
          "explanation": "Do E°(Zn<sup>2+</sup>/Zn) < E°(Cu<sup>2+</sup>/Cu) nên Zn là cực âm (anode, bị oxi hóa: Zn → Zn<sup>2+</sup> + 2e) và Cu là cực dương (cathode). Electron chạy ở mạch ngoài từ Zn sang Cu. Sức điện động chuẩn E°<sub>pin</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> = (+0,34) − (−0,76) = 1,10 V."
        },
        {
          "id": "VACT27-P13-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Sau một thời gian pin hoạt động, người ta đo thấy khối lượng thanh kẽm (anode) đã giảm đi đúng <strong>3,25 gam</strong>. Khi đó, khối lượng thanh đồng (cathode) đã thay đổi như thế nào (giả sử toàn bộ Cu sinh ra bám hết lên thanh đồng)?",
          "options": [
            "Tăng thêm 3,20 gam.",
            "Giảm đi 3,20 gam.",
            "Tăng thêm 6,40 gam.",
            "Không thay đổi."
          ],
          "answer": 0,
          "explanation": "Số mol Zn bị oxi hóa tan vào dung dịch là n(Zn) = 3,25 / 65 = 0,05 mol. Theo phương trình phản ứng tỉ lệ 1 : 1, số mol Cu bám vào cathode là n(Cu) = 0,05 mol ⇒ khối lượng thanh đồng tăng thêm 0,05 × 64 = 3,20 gam."
        },
        {
          "id": "VACT27-P13-105",
          "number": 105,
          "difficulty": 3,
          "prompt": "Ứng với lượng thanh kẽm đã tan 3,25 gam như ở câu trên, tổng điện lượng Q đã dịch chuyển qua mạch ngoài bằng:",
          "options": [
            "4.825 C.",
            "9.650 C.",
            "14.475 C.",
            "19.300 C."
          ],
          "answer": 1,
          "explanation": "Mỗi nguyên tử Zn tan nhường 2 electron ⇒ số mol electron trao đổi n<sub>e</sub> = 2 × 0,05 = 0,10 mol. Tổng điện lượng Q = n<sub>e</sub> × F = 0,10 × 96.500 = 9.650 C."
        }
      ]
    },
    {
      "unitId": "P13-U-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Nhiệt học - Chuyển thể & Nhiệt nóng chảy riêng)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Đặt một khối nước đá tinh khiết có khối lượng <strong>m = 500 g</strong> ở nhiệt độ ban đầu −20 °C vào một bình đun cách nhiệt tốt có bếp điện công suất định mức <strong>P = 1.400 W</strong>. Biết nhiệt dung riêng của nước đá là <strong>c<sub>đá</sub> = 2.100 J/(kg·K)</strong>, nhiệt nóng chảy riêng của nước đá ở 0 °C là <strong>λ = 3,36 × 10<sup>5</sup> J/kg</strong>, và nhiệt dung riêng của nước lỏng là <strong>c<sub>nước</sub> = 4.200 J/(kg·K)</strong>. Đồ thị ghi nhận sự thay đổi nhiệt độ T (°C) của mẫu vật theo thời gian đun t (s) trong 380 giây đầu tiên như hình dưới đây:</p><div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><div class=\"text-xs sm:text-sm font-bold text-slate-700 mb-2 text-center\">Đồ thị sự thay đổi nhiệt độ T (°C) theo thời gian đun t (s) của 500 g nước đá tinh khiết</div><svg viewBox=\"0 0 385 232\" class=\"w-full max-w-[385px] mx-auto block\" role=\"img\" aria-label=\"Đồ thị gia nhiệt nước đá từ -20 độ C lên 100 độ C\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"58\" y1=\"201.0\" x2=\"352\" y2=\"201.0\"/><line x1=\"58\" y1=\"149.0\" x2=\"352\" y2=\"149.0\"/><line x1=\"58\" y1=\"123.0\" x2=\"352\" y2=\"123.0\"/><line x1=\"58\" y1=\"97.0\" x2=\"352\" y2=\"97.0\"/><line x1=\"58\" y1=\"71.0\" x2=\"352\" y2=\"71.0\"/><line x1=\"58\" y1=\"45.0\" x2=\"352\" y2=\"45.0\"/><line x1=\"130.0\" y1=\"36\" x2=\"130.0\" y2=\"205\"/><line x1=\"202.0\" y1=\"36\" x2=\"202.0\" y2=\"205\"/><line x1=\"274.0\" y1=\"36\" x2=\"274.0\" y2=\"205\"/><line x1=\"346.0\" y1=\"36\" x2=\"346.0\" y2=\"205\"/></g><line x1=\"46\" y1=\"175.0\" x2=\"366\" y2=\"175.0\" stroke=\"#334155\" stroke-width=\"1.5\"/><polygon points=\"366,175.0 358,171.0 358,179.0\" fill=\"#334155\"/><line x1=\"58\" y1=\"214\" x2=\"58\" y2=\"22\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"58,22 54,30 62,30\" fill=\"#334155\"/><line x1=\"331.6\" y1=\"45.0\" x2=\"331.6\" y2=\"175.0\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><line x1=\"58\" y1=\"45.0\" x2=\"331.6\" y2=\"45.0\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polyline points=\"58.0,201.0 72.4,175.0 187.6,175.0 331.6,45.0\" fill=\"none\" stroke=\"#DC2626\" stroke-width=\"2.6\"/><circle cx=\"58.0\" cy=\"201.0\" r=\"3.8\" fill=\"#1E3A8A\"/><circle cx=\"72.4\" cy=\"175.0\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"187.6\" cy=\"175.0\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"331.6\" cy=\"45.0\" r=\"4\" fill=\"#DC2626\"/><g font-family=\"system-ui, sans-serif\" font-size=\"10.5\" fill=\"#334155\"><text x=\"66\" y=\"29\" font-weight=\"700\">T (°C)</text><text x=\"358\" y=\"192.0\" font-weight=\"700\">t (s)</text><text x=\"50\" y=\"179.0\" text-anchor=\"end\">0</text><text x=\"50\" y=\"205.0\" text-anchor=\"end\" font-weight=\"700\">−20</text><text x=\"50\" y=\"127.0\" text-anchor=\"end\">40</text><text x=\"50\" y=\"75.0\" text-anchor=\"end\">80</text><text x=\"50\" y=\"49.0\" text-anchor=\"end\" font-weight=\"700\">100</text><text x=\"74.4\" y=\"191.0\" text-anchor=\"middle\" font-weight=\"700\">20</text><text x=\"187.6\" y=\"191.0\" text-anchor=\"middle\" font-weight=\"700\">180</text><text x=\"331.6\" y=\"191.0\" text-anchor=\"middle\" font-weight=\"700\">380</text><text x=\"70\" y=\"205.0\" font-weight=\"700\" fill=\"#1E3A8A\">A</text><text x=\"70.4\" y=\"166.0\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#DC2626\">B</text><text x=\"187.6\" y=\"166.0\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#DC2626\">C</text><text x=\"341.6\" y=\"49.0\" font-weight=\"700\" fill=\"#DC2626\">D</text></g></svg></div>",
      "questions": [
        {
          "id": "VACT27-P13-106",
          "number": 106,
          "difficulty": 1,
          "prompt": "Trên đồ thị, đoạn nằm ngang <strong>BC</strong> (từ t = 20 s đến t = 180 s ở nhiệt độ không đổi 0 °C) ứng với quá trình vật lí nào?",
          "options": [
            "Quá trình nước lỏng đang sôi và hóa hơi hoàn toàn.",
            "Quá trình nóng chảy của nước đá (nhiệt lượng cung cấp dùng để phá vỡ liên kết mạng tinh thể, chuyển từ thể rắn sang thể lỏng).",
            "Quá trình bếp điện bị ngắt nguồn hoàn toàn trong 160 giây.",
            "Quá trình nước đá đông đặc lại từ thể lỏng sang thể rắn."
          ],
          "answer": 1,
          "explanation": "Đoạn nằm ngang BC ở 0 °C biểu thị giai đoạn chuyển thể nóng chảy của nước đá tinh khiết: dù vẫn liên tục nhận nhiệt lượng từ bếp, nhiệt độ giữ nguyên 0 °C cho đến khi toàn bộ nước đá tan hết thành nước lỏng."
        },
        {
          "id": "VACT27-P13-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Nhiệt lượng cần thiết để làm nóng chảy hoàn toàn 500 g nước đá ở 0 °C (đoạn BC) và tổng nhiệt lượng mẫu vật hấp thụ suốt từ điểm A (−20 °C) đến điểm D (100 °C) lần lượt là:",
          "options": [
            "168 kJ và 399 kJ.",
            "168 kJ và 378 kJ.",
            "336 kJ và 399 kJ.",
            "210 kJ và 399 kJ."
          ],
          "answer": 0,
          "explanation": "Với m = 0,5 kg: Q<sub>AB</sub> = 0,5 × 2.100 × 20 = 21.000 J = 21 kJ; Q<sub>BC</sub> = 0,5 × 336.000 = 168.000 J = 168 kJ; Q<sub>CD</sub> = 0,5 × 4.200 × 100 = 210.000 J = 210 kJ. Tổng Q = 21 + 168 + 210 = 399 kJ."
        },
        {
          "id": "VACT27-P13-108",
          "number": 108,
          "difficulty": 3,
          "prompt": "Biết bếp điện hoạt động ổn định ở công suất định mức P = 1.400 W suốt 380 giây. Hiệu suất truyền nhiệt (H) của bếp điện cho mẫu vật bằng:",
          "options": [
            "65%.",
            "70%.",
            "75%.",
            "80%."
          ],
          "answer": 2,
          "explanation": "Công suất có ích mà mẫu nước nhận được là P<sub>ci</sub> = Q<sub>tổng</sub> / t = 399.000 / 380 = 1.050 W (kiểm tra từng đoạn đều ra 1.050 W). Hiệu suất H = (P<sub>ci</sub> / P) × 100% = (1.050 / 1.400) × 100% = 75%."
        }
      ]
    },
    {
      "unitId": "P13-U-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Quang hợp & Điểm bù, điểm bão hòa ánh sáng)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Tốc độ hấp thụ CO<sub>2</sub> thuần của lá cây bằng hiệu số giữa tốc độ cố định CO<sub>2</sub> do quang hợp và tốc độ thải CO<sub>2</sub> do hô hấp tế bào. Giá trị âm trong bóng tối (cường độ ánh sáng bằng 0) biểu thị lượng CO<sub>2</sub> lá thải ra do hô hấp. <strong>Điểm bù ánh sáng</strong> là cường độ ánh sáng tại đó tốc độ quang hợp đúng bằng tốc độ hô hấp (hấp thụ CO<sub>2</sub> thuần bằng 0); <strong>điểm bão hòa ánh sáng</strong> là cường độ ánh sáng mà từ đó trở đi nếu tiếp tục tăng ánh sáng thì cường độ quang hợp không tăng thêm nữa. Bảng dưới đây ghi kết quả đo ở hai loài thực vật X và Y ở 25 °C:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng tốc độ hấp thụ CO₂ thuần (μmol CO₂/m²·s) theo cường độ ánh sáng của hai loài thực vật X và Y ở 25 °C</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Cường độ ánh sáng (μmol photon/m²·s)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">0 (Trong tối)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">20</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">50</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">200</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">500</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">1.000</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Loài X</td><td class=\"py-2 px-2.5 sm:px-3\">−2,5</td><td class=\"py-2 px-2.5 sm:px-3\">−1,2</td><td class=\"py-2 px-2.5 sm:px-3\">0,0</td><td class=\"py-2 px-2.5 sm:px-3\">+9,0</td><td class=\"py-2 px-2.5 sm:px-3\">+18,0</td><td class=\"py-2 px-2.5 sm:px-3\">+24,0</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Loài Y</td><td class=\"py-2 px-2.5 sm:px-3\">−0,8</td><td class=\"py-2 px-2.5 sm:px-3\">0,0</td><td class=\"py-2 px-2.5 sm:px-3\">+2,4</td><td class=\"py-2 px-2.5 sm:px-3\">+7,5</td><td class=\"py-2 px-2.5 sm:px-3\">+7,5</td><td class=\"py-2 px-2.5 sm:px-3\">+7,5</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P13-109",
          "number": 109,
          "difficulty": 1,
          "prompt": "Từ bảng số liệu, <strong>điểm bù ánh sáng</strong> của loài X và loài Y lần lượt là:",
          "options": [
            "0 và 20 μmol photon/m²·s.",
            "50 và 20 μmol photon/m²·s.",
            "200 và 500 μmol photon/m²·s.",
            "20 và 50 μmol photon/m²·s."
          ],
          "answer": 1,
          "explanation": "Điểm bù ánh sáng là nơi tốc độ hấp thụ CO<sub>2</sub> thuần bằng 0,0: ở loài X đạt tại 50 μmol photon/m²·s, còn ở loài Y đạt tại 20 μmol photon/m²·s."
        },
        {
          "id": "VACT27-P13-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Nhận định sinh thái nào sau đây là <strong>chính xác nhất</strong> về hai loài thực vật X và Y?",
          "options": [
            "Cả hai loài đều ngừng quang hợp hoàn toàn khi cường độ ánh sáng đạt 200 μmol photon/m²·s.",
            "Loài X là cây ưa bóng vì có tốc độ hô hấp trong tối nhỏ hơn loài Y.",
            "Loài Y là cây ưa sáng vì tốc độ quang hợp của nó tăng mạnh nhất khi ánh sáng lên tới 1.000 μmol photon/m²·s.",
            "Loài X là cây ưa sáng (điểm bù và điểm bão hòa ánh sáng cao, quang hợp mạnh ở nắng gắt); loài Y là cây ưa bóng (điểm bù và điểm bão hòa ánh sáng thấp, thích nghi dưới tán rừng)."
          ],
          "answer": 3,
          "explanation": "Loài Y có điểm bù thấp (20), đạt bão hòa sớm ngay từ 200 (+7,5 không đổi ở 500 và 1.000) và hô hấp thấp (0,8) — đặc trưng điển hình của cây ưa bóng; loài X có điểm bù cao (50) và tiếp tục tăng quang hợp mạnh đến +24,0 ở 1.000 — đặc trưng cây ưa sáng."
        },
        {
          "id": "VACT27-P13-111",
          "number": 111,
          "difficulty": 3,
          "prompt": "Giả sử cường độ hô hấp của lá không thay đổi khi có ánh sáng, tại cường độ ánh sáng <strong>500 μmol photon/m²·s</strong>, tốc độ quang hợp <strong>thực (tổng lượng CO<sub>2</sub> cố định)</strong> của loài X bằng:",
          "options": [
            "15,5 μmol CO₂/m²·s.",
            "18,0 μmol CO₂/m²·s.",
            "20,5 μmol CO₂/m²·s.",
            "26,5 μmol CO₂/m²·s."
          ],
          "answer": 2,
          "explanation": "Tốc độ quang hợp thực = Tốc độ hấp thụ CO<sub>2</sub> thuần + Tốc độ hô hấp. Với loài X, hô hấp trong tối là 2,5 và hấp thụ CO<sub>2</sub> thuần ở 500 là 18,0 ⇒ quang hợp thực = 18,0 + 2,5 = 20,5 μmol CO<sub>2</sub>/m²·s."
        }
      ]
    },
    {
      "unitId": "P13-U-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Đồng bằng sông Cửu Long & Thích ứng xâm nhập mặn)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Đồng bằng sông Cửu Long là vựa lúa, trung tâm cây ăn quả và thủy sản lớn nhất cả nước, đóng góp hơn 50% sản lượng lúa và khoảng 90% lượng gạo xuất khẩu của Việt Nam. Tuy nhiên, do địa hình thấp phẳng (phần lớn chỉ cao hơn mực nước biển từ 0,5 đến 1,5 m), vùng đồng bằng này đang là một trong những khu vực chịu tác động sớm và nặng nề nhất của biến đổi khí hậu.</p><p>Những năm gần đây, sự kết hợp giữa nước biển dâng, sụt lún nền đất do khai thác nước ngầm quá mức và sự suy giảm lượng phù sa, dòng chảy mùa khô từ thượng nguồn sông Mê Kông đã đẩy ranh giới <strong>xâm nhập mặn</strong> lấn sâu vào nội đồng hàng chục kilômét. Thay vì cố gắng đắp đê ngăn mặn cứng nhắc bằng mọi giá để trồng 3 vụ lúa kém hiệu quả, tư duy quy hoạch mới theo Nghị quyết 120 của Chính phủ nhấn mạnh chiến lược <em>“thuận thiên”</em>: phân vùng sinh thái rõ ràng (vùng ngọt, vùng lợ, vùng mặn), chuyển đổi đất lúa ven biển nhiễm mặn sang mô hình <strong>lúa – tôm luân canh</strong>, trồng rừng ngập mặn bảo vệ bờ biển và áp dụng giống cây trồng chịu hạn, chịu mặn có giá trị kinh tế cao.</p>",
      "questions": [
        {
          "id": "VACT27-P13-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Theo đoạn 2, đâu là ba nguyên nhân phối hợp khiến tình trạng xâm nhập mặn ở Đồng bằng sông Cửu Long ngày càng lấn sâu vào nội đồng?",
          "options": [
            "Nước biển dâng, sụt lún nền đất do khai thác nước ngầm quá mức và suy giảm dòng chảy mùa khô từ thượng nguồn sông Mê Kông.",
            "Băng tan trực tiếp trên các đỉnh núi cao tại vùng đồng bằng.",
            "Việc trồng rừng ngập mặn ven biển quá dày và mô hình luân canh lúa – tôm.",
            "Lượng mưa mùa khô tăng đột biến, địa hình đồi núi dốc và lượng phù sa từ thượng nguồn tăng gấp đôi."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 liệt kê chính xác 3 tác nhân kết hợp: nước biển dâng, sụt lún đất do khai thác nước ngầm quá mức và suy giảm phù sa, dòng chảy mùa khô từ thượng nguồn sông Mê Kông."
        },
        {
          "id": "VACT27-P13-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Cốt lõi của chiến lược phát triển <em>“thuận thiên”</em> tại Đồng bằng sông Cửu Long được đề cập trong văn bản là gì?",
          "options": [
            "Từ bỏ hoàn toàn sản xuất nông nghiệp và di dời toàn bộ dân cư khỏi vùng đồng bằng.",
            "Phân vùng sinh thái ngọt – lợ – mặn phù hợp với quy luật tự nhiên và chuyển đổi cơ cấu sản xuất thích ứng như mô hình lúa – tôm thay vì ngăn mặn cứng nhắc bằng mọi giá.",
            "Tăng mạnh khai thác nước ngầm vào mùa khô để rửa mặn cho toàn bộ đất ven biển.",
            "Đắp tường bê tông kín toàn bộ cửa sông để giữ ngọt tuyệt đối nhằm trồng đủ 3 vụ lúa ở mọi xã ven biển."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 giải thích rõ tư duy 'thuận thiên' là tôn trọng quy luật tự nhiên qua phân vùng sinh thái ngọt – lợ – mặn, chuyển sang mô hình lúa – tôm, giống chịu mặn và trồng rừng ngập mặn."
        },
        {
          "id": "VACT27-P13-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Việc chuyển một phần diện tích trồng lúa ven biển kém hiệu quả sang mô hình <strong>lúa – tôm luân canh</strong> (mùa mưa trồng lúa, mùa khô nước lợ nuôi tôm) mang lại ý nghĩa thiết thực nào?",
          "options": [
            "Làm tăng nhu cầu khai thác nước ngầm để pha loãng nước biển quanh năm.",
            "Biến nước lợ mùa khô từ thách thức thành lợi thế sinh kế, đồng thời giúp cải tạo đất và nâng cao thu nhập bền vững cho nông dân.",
            "Khiến đất ven biển không bao giờ còn phù hợp với bất kỳ loài thủy sản nào.",
            "Loại bỏ hoàn toàn sản lượng gạo xuất khẩu của vùng Đồng bằng sông Cửu Long."
          ],
          "answer": 1,
          "explanation": "Mô hình lúa – tôm tận dụng linh hoạt cả hai mùa nước ngọt và nước lợ, không chống lại tự nhiên mà biến điều kiện lợ/mặn mùa khô thành nguồn thu nhập cao và thân thiện môi trường."
        }
      ]
    },
    {
      "unitId": "P13-U-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Chiến thắng Điện Biên Phủ 1954 & Hiệp định Giơ-ne-vơ)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Cuối năm 1953, với sự viện trợ của Mỹ, thực dân Pháp triển khai Kế hoạch Na-va và xây dựng <strong>Điện Biên Phủ</strong> thành một tập đoàn cứ điểm mạnh nhất Đông Dương gồm 49 cứ điểm chia làm 3 phân khu, nhằm thu hút và tiêu diệt bộ đội chủ lực của ta. Nhận rõ đây là điểm quyết chiến chiến lược, Bộ Chính trị quyết định mở <strong>Chiến dịch Điện Biên Phủ</strong>; đặc biệt, Đại tướng Võ Nguyên Giáp đã đưa ra quyết định lịch sử chuyển phương châm tác chiến từ <em>“đánh nhanh, thắng nhanh”</em> sang <em>“đánh chắc, tiến chắc”</em> để bảo đảm chắc thắng.</p><p>Trải qua <strong>56 ngày đêm</strong> chiến đấu kiên cường qua 3 đợt tiến công (từ 13/3 đến <strong>7/5/1954</strong>), quân và dân ta đã tiêu diệt hoàn toàn tập đoàn cứ điểm Điện Biên Phủ, bắt sống tướng Đờ Ca-xtơ-ri cùng toàn bộ Bộ Tham mưu địch. Chiến thắng “lừng lẫy năm châu, chấn động địa cầu” này đã đập tan hoàn toàn Kế hoạch Na-va, trực tiếp tạo bước ngoặt quyết định dẫn tới việc ký kết <strong>Hiệp định Giơ-ne-vơ</strong> (21/7/1954) công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của ba nước Đông Dương, giải phóng hoàn toàn miền Bắc Việt Nam.</p>",
      "questions": [
        {
          "id": "VACT27-P13-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Sự thay đổi phương châm tác chiến mang tính quyết định do Đại tướng Võ Nguyên Giáp thực hiện ngay trước giờ nổ súng Chiến dịch Điện Biên Phủ là gì?",
          "options": [
            "Chuyển từ “đánh nhanh, thắng nhanh” sang “đánh chắc, tiến chắc”.",
            "Chuyển từ “đánh chắc, tiến chắc” sang “đánh nhanh, thắng nhanh”.",
            "Rút toàn bộ bộ đội chủ lực về vùng đồng bằng Bắc Bộ để phòng ngự.",
            "Chỉ sử dụng lực lượng du kích địa phương thay cho pháo binh chủ lực."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu rõ Đại tướng Võ Nguyên Giáp đã đưa ra quyết định lịch sử chuyển từ phương châm 'đánh nhanh, thắng nhanh' sang 'đánh chắc, tiến chắc' để bảo đảm chắc thắng."
        },
        {
          "id": "VACT27-P13-116",
          "number": 116,
          "difficulty": 2,
          "prompt": "Chiến thắng Điện Biên Phủ (7/5/1954) có tác động trực tiếp nhất nào đối với mặt trận ngoại giao tại Hội nghị Giơ-ne-vơ năm 1954?",
          "options": [
            "Đập tan hoàn toàn Kế hoạch Na-va và ý chí xâm lược của thực dân Pháp, tạo bước ngoặt quyết định buộc Pháp phải ký Hiệp định Giơ-ne-vơ chấm dứt chiến tranh ở Đông Dương.",
            "Chỉ tác động về mặt quân sự tại Tây Bắc, không liên quan đến hội nghị quốc tế.",
            "Buộc Việt Nam phải nhượng lại quyền quản lí miền Bắc cho thực dân Pháp.",
            "Khiến Hội nghị Giơ-ne-vơ phải hủy bỏ và không ký kết được bất kỳ văn bản nào."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 khẳng định thắng lợi quân sự ngày 7/5/1954 đập tan Kế hoạch Na-va và trực tiếp tạo thế áp đảo dẫn tới việc ký Hiệp định Giơ-ne-vơ (21/7/1954)."
        },
        {
          "id": "VACT27-P13-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Hiệp định Giơ-ne-vơ (21/7/1954) xác nhận nguyên tắc pháp lí quốc tế quan trọng nào đối với ba nước Đông Dương?",
          "options": [
            "Công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, Lào và Cam-pu-chia, đồng thời giải phóng hoàn toàn miền Bắc Việt Nam.",
            "Thiết lập lại chế độ bảo hộ của thực dân Pháp trên toàn bán đảo Đông Dương.",
            "Cho phép quân đội Pháp tiếp tục đóng quân vô thời hạn tại Hà Nội và Hải Phòng.",
            "Chia cắt vĩnh viễn Việt Nam thành hai quốc gia độc lập hoàn toàn khác nhau."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 nêu rõ Hiệp định Giơ-ne-vơ công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của ba nước Đông Dương, đưa miền Bắc tiến lên xây dựng chủ nghĩa xã hội."
        }
      ]
    },
    {
      "unitId": "P13-U-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Cung – Cầu, Cạnh tranh & Đạo đức kinh doanh)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Trên thị trường nông sản sạch tại thành phố H, vào mùa nắng nóng kéo dài, nhu cầu tiêu thụ rau hữu cơ của người dân tăng mạnh trong khi nguồn cung từ các nông trại ngoại thành giảm nhẹ do thời tiết bất lợi, khiến giá bán lẻ rau hữu cơ trên thị trường có xu hướng tăng. Trước tình hình đó, hai doanh nghiệp bán lẻ lớn áp dụng hai chiến lược trái ngược nhau:</p><p>Doanh nghiệp <strong>An Lành</strong> đầu tư hệ thống nhà lưới làm mát và ký hợp đồng bao tiêu ổn định với nông dân địa phương để chủ động nguồn cung, minh bạch mã QR truy xuất nguồn gốc từng bó rau và chỉ điều chỉnh giá bán hợp lí đúng theo biến động chi phí thực tế. Ngược lại, doanh nghiệp <strong>Tốc Đạt</strong> thu mua rau trôi nổi không rõ quy trình chăm sóc ngoài chợ đầu mối, dán giả tem chứng nhận hữu cơ rồi tung tin đồn thất thiệt bôi nhọ chất lượng rau của doanh nghiệp An Lành trên mạng xã hội nhằm lôi kéo khách hàng.</p>",
      "questions": [
        {
          "id": "VACT27-P13-118",
          "number": 118,
          "difficulty": 1,
          "prompt": "Theo quy luật cung – cầu trong kinh tế thị trường, nguyên nhân trực tiếp làm giá rau hữu cơ tại thành phố H có xu hướng tăng vào mùa nắng nóng là gì?",
          "options": [
            "Doanh nghiệp An Lành áp dụng mã QR truy xuất nguồn gốc.",
            "Cả cung và cầu đều giữ nguyên tuyệt đối không thay đổi.",
            "Cầu tăng mạnh trong khi cung giảm nhẹ (tạo trạng thái cầu lớn hơn cung).",
            "Cung tăng đột biến trong khi cầu giảm xuống mức bằng không."
          ],
          "answer": 2,
          "explanation": "Đoạn 1 mô tả đúng quan hệ cung – cầu: nhu cầu tiêu thụ tăng mạnh (cầu tăng) trong khi nguồn cung bị thu hẹp do thời tiết (cung giảm) dẫn tới cầu > cung, đẩy giá thị trường tăng lên."
        },
        {
          "id": "VACT27-P13-119",
          "number": 119,
          "difficulty": 2,
          "prompt": "Chiến lược của doanh nghiệp <strong>An Lành</strong> (đầu tư nhà lưới, ký hợp đồng bao tiêu với nông dân, minh bạch mã QR truy xuất nguồn gốc) thể hiện hình thức nào trong nền kinh tế thị trường?",
          "options": [
            "Hành vi đầu cơ tích trữ hàng hóa gây khan hiếm giả tạo.",
            "Cạnh tranh lành mạnh gắn liền với đạo đức kinh doanh và trách nhiệm xã hội của doanh nghiệp.",
            "Cạnh tranh không lành mạnh nhằm độc quyền tuyệt đối thị trường nông sản.",
            "Vi phạm quyền tự do lựa chọn nguồn cung của người tiêu dùng."
          ],
          "answer": 1,
          "explanation": "An Lành nâng cao năng lực cạnh tranh bằng cải tiến công nghệ (nhà lưới), hợp tác công bằng với nông dân và minh bạch chất lượng — đây là cạnh tranh lành mạnh và giữ vững đạo đức kinh doanh."
        },
        {
          "id": "VACT27-P13-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Hành vi của doanh nghiệp <strong>Tốc Đạt</strong> (dán giả tem hữu cơ và tung tin đồn thất thiệt bôi nhọ đối thủ) thuộc loại hành vi nào và phải chịu hậu quả pháp lí nào?",
          "options": [
            "Là hành vi cạnh tranh không lành mạnh, gian lận thương mại và xâm phạm uy tín doanh nghiệp khác; bị pháp luật nghiêm cấm và xử phạt theo quy định.",
            "Là chiến lược tiếp thị sáng tạo hợp pháp giúp đa dạng hóa lựa chọn cho khách hàng.",
            "Được phép thực hiện miễn là giá bán rau thấp hơn doanh nghiệp An Lành.",
            "Chỉ vi phạm đạo đức nghề nghiệp, không bị xử phạt theo pháp luật hiện hành."
          ],
          "answer": 0,
          "explanation": "Gian lận nhãn mác chứng nhận hữu cơ và tung thông tin không trung thực gây thiệt hại uy tín đối thủ đều là hành vi cạnh tranh không lành mạnh, vi phạm Luật Cạnh tranh và Luật Bảo vệ quyền lợi người tiêu dùng."
        }
      ]
    }
  ]
};

  global.VACT_QUESTION_PACKS = global.VACT_QUESTION_PACKS || [];
  if (!global.VACT_QUESTION_PACKS.some(function (p) { return p && p.packId === PACK_DATA.packId; })) {
    global.VACT_QUESTION_PACKS.push(PACK_DATA);
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PACK_DATA;
  }
})(typeof window !== "undefined" ? window : globalThis);
