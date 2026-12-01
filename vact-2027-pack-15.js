/*
 * V-ACT 2027 — Full 120-Question Verified Pack 15 (Unit + Slot Architecture)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 60 Ngôn ngữ (30 Việt + 30 Anh), 30 Toán, 30 Tư duy khoa học (12 Logic/Số liệu + 18 Suy luận KH).
 * Toàn bộ 120 câu biên soạn mới hoàn toàn, đã kiểm định toán học, logic vét cạn, số liệu, đồ thị SVG và cân bằng thẻ HTML bằng Python.
 * Gắn sẵn meta.releasedAt để bảo toàn đề miễn phí chu kỳ 10 ngày đang chạy; tự động đăng ký vào window.VACT_QUESTION_PACKS và hỗ trợ module.exports.
 */
(function (global) {
  "use strict";

  const PACK_DATA = {
  "packId": "pack-15",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank (Full 120-Question Set 15)",
    "packId": "pack-15",
    "packOrder": 15,
    "releasedAt": "2026-12-01T15:05:00+07:00",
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
      "level1_nhanBiet": 24,
      "level2_thongHieu": 80,
      "level3_vanDung": 15,
      "level4_vanDungCao": 1
    },
    "hasSvgCharts": true,
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "P15-U-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Truyền thuyết",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-001",
          "number": 1,
          "difficulty": 1,
          "prompt": "Trong truyền thuyết <em>Thánh Gióng</em>, chi tiết cả làng góp gạo nuôi cậu bé Gióng lớn nhanh như thổi và chi tiết Gióng nhổ cả bụi tre ngà bên đường quật giặc khi roi sắt gãy thể hiện tư tưởng sâu sắc nào?",
          "options": [
            "Khẳng định vũ khí bằng tre luôn bền chắc hơn mọi loại vũ khí bằng kim loại.",
            "Lý giải nguồn gốc lịch sử của nghề rèn sắt tại vùng núi Sóc Sơn.",
            "Chỉ cần một cá nhân có phép màu siêu nhiên là đủ đánh thắng ngoại xâm mà không cần nhân dân góp sức.",
            "Sức mạnh đánh giặc cứu nước bắt nguồn từ sự đùm bọc, đồng lòng của toàn dân và mọi vật bình dị của quê hương đều có thể trở thành vũ khí giữ nước."
          ],
          "answer": 3,
          "explanation": "Gióng được nuôi lớn bằng gạo cà của cả làng xóm (sức mạnh cộng đồng) và khi roi sắt gãy vẫn dùng ngay tre ngà quê hương đánh tan giặc Ân — biểu trưng cho sức mạnh toàn dân tộc và lòng yêu nước bất khuất."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Ca dao phẩm chất",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Đọc bài ca dao quen thuộc sau:<br><em>“Trong đầm gì đẹp bằng sen,<br>Lá xanh bông trắng lại chen nhị vàng.<br>Nhị vàng bông trắng lá xanh,<br>Gần bùn mà chẳng hôi tanh mùi bùn.”</em><br>Nghệ thuật điệp vòng và câu kết <em>“Gần bùn mà chẳng hôi tanh mùi bùn”</em> ca ngợi vẻ đẹp triết lí nào của con người Việt Nam?",
          "options": [
            "Thái độ xa lánh hoàn toàn cuộc sống lao động lam lũ ở nông thôn.",
            "Quan niệm cho rằng hoàn cảnh sống luôn quyết định và làm tha hóa tuyệt đối nhân cách con người.",
            "Sự so sánh thuần túy về giá trị kinh tế giữa hoa sen và các loài thực vật thủy sinh khác.",
            "Phẩm chất thanh cao, trong sạch, kiên định giữ vững bản lĩnh đạo đức dù phải sống trong hoàn cảnh khó khăn hay môi trường phức tạp."
          ],
          "answer": 3,
          "explanation": "Từ vẻ đẹp hài hòa của hoa sen ('lá xanh bông trắng nhị vàng'), câu kết nâng tầm thành biểu tượng đạo đức cao đẹp: sống giữa hoàn cảnh ô trọc ('gần bùn') nhưng vẫn giữ trọn tâm hồn thanh khiết, không bị vấy bẩn."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ chữ Hán thời Lý",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Bài thơ <em>Sông núi nước Nam</em> (<em>Nam quốc sơn hà</em>) được coi là <strong>bản Tuyên ngôn Độc lập đầu tiên</strong> của dân tộc Việt Nam chủ yếu vì lý do nào?",
          "options": [
            "Là bài thơ đầu tiên trong lịch sử văn học nước ta được viết bằng chữ Quốc ngữ.",
            "Khẳng định đanh thép chủ quyền lãnh thổ bất khả xâm phạm của nước Nam đã được định rõ trong 'sách trời' và cảnh báo kết cục thất bại tất yếu của mọi kẻ xâm lược.",
            "Miêu tả chi tiết địa hình sông Như Nguyệt và diễn biến từng trận đánh chống quân Tống.",
            "Kêu gọi thiết lập quan hệ giao thương hàng hải với các quốc gia phương Nam."
          ],
          "answer": 1,
          "explanation": "Với 28 chữ cô đọng, bài thơ tuyên bố nước Nam là của vua Nam, ranh giới lãnh thổ là chân lí hiển nhiên ('Tiệt nhiên định phận tại thiên thư') và mọi hành động xâm phạm đều chuốc lấy thất bại thảm hại."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Nguyễn Khuyến",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Câu cá mùa thu</em> (<em>Thu điếu</em>) của Nguyễn Khuyến, câu thơ kết <em>“Cá đâu đớp động dưới chân bèo”</em> sử dụng thủ pháp nghệ thuật cổ điển đặc sắc nào?",
          "options": [
            "So sánh tương đồng giữa tiếng cá đớp mồi và tiếng sóng biển dồn dập.",
            "Phóng đại âm thanh nhằm miêu tả khung cảnh chợ cá đông đúc, nhộn nhịp.",
            "Nhân hóa đàn cá để thể hiện niềm vui trúng mùa của người nông dân.",
            "Lấy động tả tĩnh (dùng một âm thanh rất khẽ ở dưới chân bèo để càng tô đậm sự tĩnh lặng tuyệt đối của không gian làng quê và nỗi suy tư sâu lắng của thi sĩ)."
          ],
          "answer": 3,
          "explanation": "Tiếng 'cá đâu đớp động dưới chân bèo' cực nhỏ, mơ hồ không làm phá vỡ mà trái lại càng làm nổi bật không gian vắng lặng, tĩnh mịch của ao thu đồng bằng Bắc Bộ và tâm trạng thời thế trầm tư của Nguyễn Khuyến."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Truyện Kiều",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Trong đoạn trích <em>Chí khí anh hùng</em> (<em>Truyện Kiều</em> — Nguyễn Du), hình tượng nhân vật <strong>Từ Hải</strong> được xây dựng bằng bút pháp lí tưởng hóa, sánh ngang tầm vóc vũ trụ nhằm gửi gắm điều gì của đại thi hào?",
          "options": [
            "Ý định miêu tả chân thực đời sống sinh hoạt bình thường của tầng lớp thương nhân thời Minh.",
            "Ước mơ về một bậc anh hùng phi thường, sống tự do phóng khoáng, dám đứng lên phá vỡ trật tự bất công để thực thi công lí cho những kiếp người nhỏ bé.",
            "Sự phê phán thái độ thiếu trách nhiệm của Từ Hải khi rời bỏ Thúy Kiều đi gây dựng sự nghiệp.",
            "Mong muốn khẳng định mọi nhân vật trong Truyện Kiều đều phải tuân phục tuyệt đối triều đình phong kiến."
          ],
          "answer": 1,
          "explanation": "Qua tầm vóc 'Thanh gươm yên ngựa lên đường thẳng rong' và khát vọng 'Bốn phương phẳng lặng', Nguyễn Du gửi gắm giấc mơ công lí, tự do và khát vọng đổi đời trước xã hội phong kiến mục nát."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Văn tế Nguyễn Đình Chiểu",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Đóng góp mới mẻ và mang ý nghĩa bước ngoặt của bài <em>Văn tế nghĩa sĩ Cần Giuộc</em> (Nguyễn Đình Chiểu) đối với tiến trình văn học Việt Nam là gì?",
          "options": [
            "Tập trung ca ngợi vẻ đẹp phong cảnh thiên nhiên yên bình của vùng sông nước Cần Giuộc.",
            "Sử dụng hoàn toàn điển cố bác học chữ Hán, tránh dùng ngôn ngữ đời sống Nam Bộ.",
            "Lần đầu tiên trong văn học Việt Nam, hình tượng người nông dân lao động chân lấm tay bùn chống ngoại xâm được đặt ở vị trí trung tâm và tạc thành bức tượng đài bi tráng bất tử.",
            "Là tác phẩm đầu tiên viết về các vị tướng lĩnh xuất thân từ tầng lớp quý tộc cung đình."
          ],
          "answer": 2,
          "explanation": "Trước Nguyễn Đình Chiểu, hình tượng anh hùng giữ nước thường gắn với vua chúa, danh tướng; ở 'Văn tế nghĩa sĩ Cần Giuộc', những người 'cui cút làm ăn' lần đầu bước lên đài vinh quang lịch sử như những anh hùng bi tráng thực thụ."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn 1930-1945",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Hai đứa trẻ</em> của Thạch Lam, việc hai chị em Liên và An đêm nào cũng cố thức khuya để chờ ngắm <strong>đoàn tàu đêm từ Hà Nội chạy qua phố huyện</strong> biểu trưng sâu sắc nhất cho điều gì?",
          "options": [
            "Mong muốn bán được thêm thật nhiều hàng tạp hóa để nhanh chóng làm giàu.",
            "Sự hiếu kì thuần túy của trẻ nhỏ đối với tốc độ vận hành của đầu máy hơi nước.",
            "Nỗi sợ hãi tiếng còi tàu phá vỡ giấc ngủ yên bình của cư dân phố huyện.",
            "Khát khao hướng về một thế giới khác tươi sáng, rực rỡ hơn, vượt thoát khỏi nhịp sống tù đọng, mờ tối nơi phố huyện nghèo."
          ],
          "answer": 3,
          "explanation": "Đoàn tàu mang theo ánh sáng rực rỡ và ký ức Hà Nội xa xăm cắt ngang màn đêm dày đặc của phố huyện; việc đợi tàu là nhu cầu tinh thần thiết tha, biểu hiện ước mơ đổi đời âm ỉ nhưng dai dẳng của những kiếp người nhỏ bé."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Phong trào Thơ Mới",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-008",
          "number": 8,
          "difficulty": 2,
          "prompt": "Đọc khổ thơ đầu bài <em>Đây thôn Vĩ Dạ</em> của Hàn Mặc Tử:<br><em>“Sao anh không về chơi thôn Vĩ?<br>Nhìn nắng hàng cau nắng mới lên.<br>Vườn ai mướt quá xanh như ngọc,<br>Lá trúc che ngang mặt chữ điền.”</em><br>Bức tranh thiên nhiên và con người thôn Vĩ trong khổ thơ trên hiện lên với vẻ đẹp nổi bật nào?",
          "options": [
            "U ám, lạnh lẽo và thấm đẫm cảm giác chia lìa, tuyệt vọng ngay từ câu mở đầu.",
            "Trong trẻo, tinh khôi, tràn đầy sức sống dưới ánh nắng mai hài hòa cùng nét phúc hậu, kín đáo của con người xứ Huế.",
            "Hùng vĩ, dữ dội với núi đá dựng đứng và thác ghềnh hiểm trở.",
            "Ồn ào, tấp nập nhịp sống thương mại của phố thị hiện đại."
          ],
          "answer": 1,
          "explanation": "'Nắng hàng cau nắng mới lên', khu vườn 'mướt quá xanh như ngọc' và gương mặt chữ điền phúc hậu ẩn sau lá trúc tạo nên bức tranh ban mai xứ Huế trong trẻo, tinh khôi và đằm thắm tình người."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Thơ kháng chiến chống Pháp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-009",
          "number": 9,
          "difficulty": 2,
          "prompt": "Hình ảnh kết thúc bài thơ <em>Đồng chí</em> của Chính Hữu: <strong>“Đầu súng trăng treo”</strong> được xem là một sáng tạo nghệ thuật đặc sắc nhất của thơ ca kháng chiến vì lý do nào?",
          "options": [
            "Chỉ nhằm miêu tả ảo giác quang học xảy ra khi sương muối giăng dày đặc trên rừng.",
            "Kết hợp hài hòa giữa chất hiện thực (khẩu súng chiến đấu, cảnh phục kích đêm rừng) và chất lãng mạn bay bổng (vầng trăng hòa bình, tình đồng chí thiêng liêng).",
            "Khẳng định người lính hoàn toàn không phải đối mặt với nguy hiểm nơi chiến trường.",
            "Tạo ra hình ảnh tương phản gay gắt nhằm tố cáo sự vô tình của thiên nhiên."
          ],
          "answer": 1,
          "explanation": "'Súng' gợi chiến tranh và nhiệm vụ chiến đấu thực tế, 'trăng' gợi vẻ đẹp thanh bình, lãng mạn; hai hình ảnh tưởng chừng đối cực lại hòa quyện tự nhiên, trở thành biểu tượng tuyệt đẹp của người chiến sĩ cầm súng bảo vệ hòa bình."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn 1945-1975",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Lặng lẽ Sa Pa</em> của Nguyễn Thành Long, nhân vật <strong>anh thanh niên làm công tác khí tượng trên đỉnh Yên Sơn</strong> tiêu biểu cho vẻ đẹp nào của thế hệ trẻ Việt Nam thời kỳ xây dựng đất nước?",
          "options": [
            "Thường xuyên than vãn về sự vất vả của công việc đo gió, đo mưa nửa đêm.",
            "Sống có lý tưởng, yêu nghề, cần mẫn cống hiến thầm lặng giữa gian khó mà vẫn lạc quan, yêu đời và vô cùng khiêm tốn.",
            "Chỉ làm việc trên đỉnh núi cao với mong muốn sớm được các họa sĩ nổi tiếng vẽ chân dung.",
            "Ưa thích sự cô độc tuyệt đối, khép kín và từ chối giao tiếp với mọi người xung quanh."
          ],
          "answer": 1,
          "explanation": "Anh thanh niên 27 tuổi sống một mình trên đỉnh núi cao 2.600 m vẫn giữ nếp sống ngăn nắp, trồng hoa, đọc sách, tận tụy đo đạc đúng giờ báo về trung tâm và chân thành giới thiệu những người cống hiến thầm lặng khác xứng đáng hơn mình."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Thơ sau 1975",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Ánh trăng</em> của Nguyễn Duy, hai câu thơ kết:<br><em>“Trăng cứ tròn vành vạnh<br>kể chi người vô tình<br>ánh trăng im phăng phắc<br>đủ cho ta giật mình.”</em><br>Cái <strong>“giật mình”</strong> của nhân vật trữ tình mang giá trị nhân văn sâu sắc nào?",
          "options": [
            "Cảm giác hoảng sợ bất ngờ khi thành phố bị mất điện đột ngột vào ban đêm.",
            "Thái độ thờ ơ, nhanh chóng quên đi sự cố mất điện ngay khi ánh đèn sáng trở lại.",
            "Niềm vui sướng khi nhận ra vầng trăng thành phố sáng đẹp hơn vầng trăng nơi chiến khu.",
            "Sự thức tỉnh lương tâm đầy ăn năn của con người trước quá khứ nghĩa tình, nhắc nhở đạo lí 'uống nước nhớ nguồn' và sự thủy chung trước sau."
          ],
          "answer": 3,
          "explanation": "Vầng trăng 'tròn vành vạnh' (nghĩa tình thủy chung, bao dung) và 'im phăng phắc' (sự nhắc nhở không lời nghiêm khắc) khiến con người tự soi lại mình và 'giật mình' thức tỉnh khỏi sự vô tình trong cuộc sống đủ đầy."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Tình huống truyện & Nhân vật điển hình",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-012",
          "number": 12,
          "difficulty": 3,
          "prompt": "Điền cặp cụm từ thích hợp nhất vào hai chỗ trống trong nhận định lí luận văn học sau:<br><em>“Trong nghệ thuật viết truyện ngắn, ______ là hoàn cảnh đặc biệt giàu kịch tính giúp bộc lộ sâu sắc bản chất nhân vật và tư tưởng tác phẩm, còn ______ là nhân vật vừa mang những nét cá tính sinh động không lặp lại, vừa khái quát được đặc điểm chung của một tầng lớp xã hội.”</em>",
          "options": [
            "nhịp thơ tự do – nhân vật trữ tình.",
            "tình huống truyện – nhân vật điển hình.",
            "lời đề từ – người đọc lí tưởng.",
            "tiểu sử tác giả – cốt truyện tuyến tính."
          ],
          "answer": 1,
          "explanation": "Tình huống truyện là 'lát cắt đời sống' giàu kịch tính tạo sức bật cho truyện ngắn (như tình huống nhặt vợ của Tràng, cảnh cho chữ của Huấn Cao); nhân vật điển hình thống nhất giữa tính cá thể sắc nét và tính khái quát xã hội cao."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-013",
          "number": 13,
          "difficulty": 1,
          "prompt": "Dòng nào sau đây gồm toàn các từ viết <strong>đúng chính tả</strong>?",
          "options": [
            "Chẩn đoán, xán lạn, lãng mạn.",
            "Chuẩn đoán, xán lạn, lãng mạng.",
            "Chẩn đoán, sáng lạng, lãng mạng.",
            "Chuẩn đoán, xán lạn, lãng mạn."
          ],
          "answer": 0,
          "explanation": "Cách viết chuẩn theo Từ điển tiếng Việt: 'chẩn đoán' (khám và kết luận bệnh/tình trạng, không phải 'chuẩn đoán'), 'xán lạn' (rực rỡ tươi sáng) và 'lãng mạn' (vần -an, không có -g)."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Dùng từ chuẩn xác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-014",
          "number": 14,
          "difficulty": 2,
          "prompt": "Câu nào sau đây sử dụng từ Hán Việt <strong>đúng nghĩa</strong>?",
          "options": [
            "Cô ấy có năng lực ngoại giao xuất sắc và luôn xử lí các tình huống phát sinh rất linh hoạt.",
            "Nhờ sự hỗ trợ tận tình của bác sĩ, sức khỏe của bệnh nhân đang có những chuyển biến rất khả ái.",
            "Bức tranh phong cảnh quê hương được vẽ bằng những nét cọ vô cùng tinh xảo và cẩu thả.",
            "Sau khi thắng giải nhất toàn quốc, nhóm nghiên cứu tỏ ra rất mặc cảm về thành tích của mình."
          ],
          "answer": 0,
          "explanation": "B dùng sai 'khả ái' (đáng yêu — phải dùng 'khả quan'); C tự mâu thuẫn giữa 'tinh xảo' và 'cẩu thả'; D dùng ngược nghĩa 'mặc cảm' (tự ti, xấu hổ — không hợp ngữ cảnh thắng giải nhất). Chỉ A hoàn toàn chuẩn xác."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ Hán Việt",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-015",
          "number": 15,
          "difficulty": 3,
          "prompt": "Trong câu: <em>“Những đóng góp <strong>đột xuất</strong> và thầm lặng của đội ngũ kỹ sư trẻ đã giúp nhà máy khắc phục sự cố ngay trong đêm”</em>, nếu xét theo nghĩa chuẩn xác của tiếng Việt, cách hiểu nào đúng nhất về từ <strong>“đột xuất”</strong>?",
          "options": [
            "Xảy ra bất ngờ, vượt ra ngoài kế hoạch hay diễn biến thông thường.",
            "Diễn ra đều đặn theo lịch trình cố định hằng tuần.",
            "Hoàn toàn giống nghĩa với từ 'xuất sắc' chỉ trình độ cao nhất.",
            "Có chất lượng kém hơn nhiều so với mức trung bình."
          ],
          "answer": 0,
          "explanation": "'Đột xuất' (突 xuất) nghĩa là nảy sinh bất ngờ, ngoài dự kiến thông thường (ví dụ 'kiểm tra đột xuất', 'thành tích đột xuất'), không đồng nghĩa thuần túy với 'xuất sắc'."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ trong ngữ cảnh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Từ <strong>“đứng”</strong> trong câu nào sau đây được dùng theo <strong>nghĩa gốc</strong>?",
          "options": [
            "Học sinh toàn trường đứng nghiêm trang làm lễ chào cờ vào sáng thứ Hai.",
            "Giữa trưa hè oi bức, gió đứng lặng khiến hàng cây bên đường không hề lay động.",
            "Chiếc đồng hồ treo tường đã đứng kim từ tối qua vì hết pin.",
            "Thị trường bất động sản khu vực ngoại ô đang có dấu hiệu đứng giá."
          ],
          "answer": 0,
          "explanation": "Nghĩa gốc của 'đứng' là tư thế thân thẳng, đặt chân trên mặt phẳng của người hoặc động vật ('đứng nghiêm trang làm lễ chào cờ'). Các câu B, C, D dùng theo nghĩa chuyển (ngừng thổi, ngừng chạy, ngừng biến động)."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi ngữ pháp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-017",
          "number": 17,
          "difficulty": 2,
          "prompt": "Xét câu sau: <em>“Qua đợt kiểm tra đánh giá năng lực lần này đã giúp học sinh lớp 12 nhận ra rõ những mảng kiến thức còn hổng.”</em><br>Câu trên mắc lỗi ngữ pháp nào?",
          "options": [
            "Sắp xếp sai trật tự thời gian của hai hành động.",
            "Dùng sai dấu câu cuối câu trần thuật.",
            "Thiếu thành phần chủ ngữ do dùng giới từ 'Qua' đứng đầu biến chủ ngữ thành trạng ngữ.",
            "Thiếu thành phần vị ngữ."
          ],
          "answer": 2,
          "explanation": "Cụm 'Qua đợt kiểm tra đánh giá năng lực lần này' là thành phần trạng ngữ, theo sau là vị ngữ 'đã giúp...' nên câu bị thiếu chủ ngữ. Chỉ cần bỏ từ 'Qua' (hoặc thêm chủ ngữ trước 'đã giúp') là đúng ngữ pháp."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Logic sắp xếp & Phân loại",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Câu nào sau đây mắc lỗi <strong>kết hợp sai quan hệ ngữ nghĩa (lỗi logic đồng loại)</strong>?",
          "options": [
            "Kỳ thi Đánh giá năng lực kiểm tra đồng thời kỹ năng ngôn ngữ, toán học và tư duy khoa học.",
            "Đoàn thiện nguyện đã trao tặng người dân vùng cao nhiều quần áo ấm, sách vở, mì tôm và lương thực.",
            "Trong giờ thực hành, học sinh sử dụng kính hiển vi, ống nghiệm và nhiệt kế rất cẩn thận.",
            "Thư viện mới trang bị thêm nhiều sách tham khảo Toán học, Vật lí, Hóa học và Sinh học."
          ],
          "answer": 1,
          "explanation": "Trong câu B, 'mì tôm' vốn là một loại thuộc tập hợp lớn hơn là 'lương thực'; đặt đẳng lập 'mì tôm và lương thực' phạm lỗi logic bao hàm (cần sửa thành '...mì tôm và các loại lương thực khác')."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phong cách ngôn ngữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-019",
          "number": 19,
          "difficulty": 2,
          "prompt": "Đoạn văn nào sau đây mang đặc trưng rõ nét nhất của <strong>phong cách ngôn ngữ hành chính</strong>?",
          "options": [
            "Điều 4. Thí sinh dự thi phải có mặt tại phòng thi đúng giờ quy định và xuất trình Căn cước công dân hợp lệ trước khi nhận đề thi.",
            "Hôm nay trời mát mẻ quá, cậu có định ra công viên chạy bộ cùng tớ không?",
            "Dòng sông Hương về chiều ánh lên sắc tím dịu dàng như dải lụa mềm vắt ngang cố đô.",
            "Tốc độ truyền sóng cơ học phụ thuộc vào bản chất và mật độ của môi trường truyền sóng."
          ],
          "answer": 0,
          "explanation": "Phong cách ngôn ngữ hành chính có tính khuôn mẫu, minh xác, công vụ cao, thường phân chia theo Điều, Khoản và dùng các từ ngữ quy phạm ('Điều 4', 'quy định', 'xuất trình', 'hợp lệ')."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-020",
          "number": 20,
          "difficulty": 2,
          "prompt": "Trong hai câu thơ của nhà thơ Xuân Quỳnh (bài <em>Thuyền và biển</em>):<br><em>“Chỉ có thuyền mới hiểu<br>Biển mênh mông nhường nào<br>Chỉ có biển mới biết<br>Thuyền đi đâu, về đâu”</em><br>Việc lặp cấu trúc <strong>“Chỉ có... mới...”</strong> kết hợp hình tượng <em>thuyền – biển</em> sử dụng những biện pháp tu từ nào?",
          "options": [
            "Chơi chữ đồng âm kết hợp câu hỏi tu từ.",
            "Điệp cấu trúc kết hợp ẩn dụ (biểu trưng cho sự thấu hiểu sâu sắc và gắn bó không thể tách rời trong tình yêu).",
            "Nói quá nhằm phóng đại kích thước của tàu biển hiện đại.",
            "Nói giảm nói tránh kết hợp liệt kê."
          ],
          "answer": 1,
          "explanation": "Điệp cấu trúc 'Chỉ có... mới...' nhấn mạnh sự duy nhất, thấu hiểu tuyệt đối; cặp hình tượng 'thuyền' và 'biển' là ẩn dụ giàu chất thơ cho đôi lứa yêu nhau."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - văn hóa",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Được UNESCO công nhận là Kiệt tác truyền khẩu và di sản văn hóa phi vật thể của nhân loại vào tháng 11 năm 2003, <strong>Nhã nhạc cung đình Huế</strong> là di sản văn hóa phi vật thể đầu tiên của Việt Nam được vinh danh ở tầm thế giới. Trải qua nhiều triều đại từ thời Lý – Trần – Lê đến đỉnh cao hoàn thiện dưới triều Nguyễn (1802–1945), Nhã nhạc từng là biểu tượng trang nghiêm của vương triều và quốc gia trong các đại lễ như tế Nam Giao, lễ đăng quang hay đón tiếp sứ thần.</p><p class='mb-2'><strong>(2)</strong> Về mặt tổ chức, Nhã nhạc cung đình triều Nguyễn có hệ thống quy chuẩn chặt chẽ cả về biên chế dàn nhạc, trang phục lẫn nghi thức trình tấu. Hai dàn nhạc tiêu biểu nhất là <strong>Đại nhạc</strong> (gồm các nhạc cụ hơi và gõ có âm lượng vang rền như kèn bóp, trống chiến, thanh la, chập chõa — thường dùng ngoài sân lớn tạo khí thế uy nghiêm) và <strong>Tiểu nhạc</strong> (gồm các nhạc cụ dây, sáo và gõ nhỏ như đàn tỳ bà, đàn nguyệt, đàn nhị, sáo trúc, sinh tiền — hòa tấu âm sắc thanh tao, tinh tế trong không gian cung điện hoặc tiệc yến).</p><p class='mb-2'><strong>(3)</strong> Khác với âm nhạc dân gian phóng khoáng, Nhã nhạc đòi hỏi kỷ luật trình tấu nghiêm cẩn: từng nhịp phách, thế ngồi, ánh mắt đến thứ tự các bản nhạc đều gắn liền với từng nghi tiết lễ nghi cụ thể, thể hiện triết lí hài hòa giữa thiên nhiên, con người và trời đất. Chính vì gắn bó chặt chẽ với thiết chế cung đình, sau khi triều Nguyễn chấm dứt vào năm 1945 và trải qua nhiều thập kỷ chiến tranh, Nhã nhạc từng đứng trước nguy cơ thất truyền nghiêm trọng khi nhiều nhạc công hoàng gia tuổi cao qua đời mà chưa kịp truyền nghề.</p><p class='mb-2'><strong>(4)</strong> Bước ngoặt hồi sinh bắt đầu từ cuối thế kỷ XX khi Trung tâm Bảo tồn Di tích Cố đô Huế phối hợp cùng các nghệ nhân cao tuổi như nghệ nhân Lữ Hữu Thi, Trần Kích dày công sưu tầm, phục dựng hàng chục bài bản cổ, chế tác lại nhạc cụ truyền thống và mở các lớp đào tạo chính quy tại Học viện Âm nhạc Huế.</p><p><strong>(5)</strong> Ngày nay, Nhã nhạc không còn bị đóng khung trong ký ức lịch sử mà vang lên hằng ngày tại Nhà hát Duyệt Thị Đường trong Đại Nội Huế, đồng thời xuất hiện trong các sự kiện đối ngoại cấp cao của Nhà nước. Hành trình từ bờ vực mai một đến sức sống hôm nay cho thấy một di sản cung đình bác học hoàn toàn có thể hòa nhập với đời sống hiện đại nếu được bảo tồn bài bản và trao truyền nghiêm túc cho thế hệ nghệ sĩ trẻ.</p>",
      "questions": [
        {
          "id": "VACT27-P15-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), dấu mốc lịch sử đặc biệt nào của <strong>Nhã nhạc cung đình Huế</strong> diễn ra vào tháng 11 năm 2003?",
          "options": [
            "Được chuyển đổi hoàn toàn sang phong cách âm nhạc dân gian đường phố.",
            "Chính thức được sáng tác lần đầu tiên dưới thời nhà Lý.",
            "Chấm dứt toàn bộ các hoạt động biểu diễn tại Nhà hát Duyệt Thị Đường.",
            "Trở thành di sản văn hóa phi vật thể đầu tiên của Việt Nam được UNESCO ghi danh ở tầm thế giới."
          ],
          "answer": 3,
          "explanation": "Đoạn (1) khẳng định Nhã nhạc cung đình Huế được UNESCO công nhận vào tháng 11/2003 và là di sản văn hóa phi vật thể đầu tiên của Việt Nam được vinh danh ở tầm thế giới."
        },
        {
          "id": "VACT27-P15-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Theo đoạn (2), điểm khác biệt cơ bản giữa dàn <strong>Đại nhạc</strong> và dàn <strong>Tiểu nhạc</strong> của Nhã nhạc triều Nguyễn là gì?",
          "options": [
            "Đại nhạc chỉ biểu diễn vào ban đêm còn Tiểu nhạc chỉ biểu diễn vào sáng sớm.",
            "Đại nhạc dùng nhạc cụ hơi – gõ âm lượng vang rền trình diễn ngoài sân lớn uy nghiêm; Tiểu nhạc dùng nhạc cụ dây – sáo – gõ nhỏ mang âm sắc thanh tao trong cung điện, tiệc yến.",
            "Đại nhạc dành riêng cho dân gian còn Tiểu nhạc chỉ dành cho sứ thần nước ngoài.",
            "Đại nhạc sử dụng hoàn toàn nhạc cụ dây còn Tiểu nhạc chỉ sử dụng trống chiến và kèn bóp."
          ],
          "answer": 1,
          "explanation": "Đoạn (2) phân biệt rõ biên chế và không gian biểu diễn: Đại nhạc (kèn bóp, trống chiến, thanh la... vang rền ngoài sân lớn) và Tiểu nhạc (tỳ bà, nguyệt, nhị, sáo trúc... thanh tao trong cung điện)."
        },
        {
          "id": "VACT27-P15-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "Theo đoạn (3), nguyên nhân chủ yếu khiến Nhã nhạc từng đứng trước nguy cơ thất truyền nghiêm trọng sau năm 1945 là gì?",
          "options": [
            "Nhã nhạc không có quy chuẩn rõ ràng về biên chế dàn nhạc và nghi thức trình tấu.",
            "Toàn bộ nhạc cụ truyền thống đều được làm bằng vật liệu nhập khẩu từ châu Âu.",
            "Các bản nhạc cổ bị cấm lưu hành trên toàn thế giới ngay sau năm 1945.",
            "Gắn chặt với thiết chế cung đình đã chấm dứt, trải qua nhiều thập kỷ chiến tranh và nhiều nhạc công hoàng gia qua đời khi chưa kịp truyền nghề."
          ],
          "answer": 3,
          "explanation": "Đoạn (3) nêu 3 yếu tố dẫn đến nguy cơ thất truyền: thiết chế cung đình triều Nguyễn kết thúc năm 1945, chiến tranh kéo dài và lớp nhạc công hoàng gia tuổi cao qua đời chưa kịp truyền nghề."
        },
        {
          "id": "VACT27-P15-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Thông tin nào sau đây <strong>không đúng</strong> theo nội dung các đoạn (4) và (5)?",
          "options": [
            "Nhã nhạc hiện nay được biểu diễn thường xuyên tại Nhà hát Duyệt Thị Đường trong Đại Nội Huế.",
            "Nhã nhạc chỉ được phép phát qua băng ghi âm cũ chứ không còn nghệ sĩ trẻ biểu diễn trực tiếp.",
            "Các nghệ nhân cao tuổi đã tham gia sưu tầm, phục dựng hàng chục bài bản cổ.",
            "Học viện Âm nhạc Huế mở các lớp đào tạo chính quy về Nhã nhạc."
          ],
          "answer": 1,
          "explanation": "Đoạn (4) và (5) nêu rõ Nhã nhạc đã được đào tạo chính quy cho thế hệ nghệ sĩ trẻ, vang lên hằng ngày tại Duyệt Thị Đường và các sự kiện đối ngoại cấp cao."
        },
        {
          "id": "VACT27-P15-025",
          "number": 25,
          "difficulty": 2,
          "prompt": "Bài học chung nào về công tác bảo tồn di sản văn hóa được rút ra ở cuối đoạn (5)?",
          "options": [
            "Chỉ các loại hình nghệ thuật dân gian mới có thể tồn tại trong xã hội hiện đại.",
            "Bảo tồn di sản đồng nghĩa với việc không bao giờ đưa di sản ra biểu diễn trước công chúng.",
            "Việc đào tạo nghệ sĩ trẻ tại các học viện âm nhạc không cần thiết đối với di sản cổ truyền.",
            "Ngay cả những di sản cung đình bác học vẫn có thể tìm thấy sức sống bền vững trong thời đại mới nếu được phục dựng bài bản và trao truyền nghiêm túc cho thế hệ trẻ."
          ],
          "answer": 3,
          "explanation": "Câu kết đoạn (5) khái quát rõ: một di sản cung đình bác học hoàn toàn có thể hòa nhập với đời sống hiện đại nếu được bảo tồn bài bản và trao truyền nghiêm túc cho thế hệ nghệ sĩ trẻ."
        }
      ]
    },
    {
      "unitId": "P15-U-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản nghị luận",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-2'><strong>(1)</strong> Nhiều người thường chờ đợi một “nguồn cảm hứng bùng nổ” trước khi ngồi vào bàn học hay bắt tay thực hiện một kế hoạch lớn. Họ tin rằng chỉ khi tâm trạng thật phấn chấn, công việc mới đạt hiệu quả cao. Nhưng thực tế phũ phàng là cảm hứng giống như thời tiết — thất thường, khó đoán và hiếm khi xuất hiện đúng lúc ta cần nhất. Nếu phó mặc tiến độ học tập cho cảm hứng, phần lớn mục tiêu tốt đẹp sẽ dừng lại ở những dòng dự định trên giấy.</p><p class='mb-2'><strong>(2)</strong> Ngược lại, <strong>kỷ luật tự giác</strong> không dựa vào tâm trạng nhất thời mà dựa trên hệ thống những thói quen nhỏ được lặp lại đều đặn mỗi ngày. Một học sinh dành trọn vẹn 45 phút tập trung giải đề và phân tích lỗi sai vào cùng một khung giờ mỗi tối có vẻ chẳng tạo ra kỳ tích gì trong tuần đầu tiên. Thế nhưng, sau sáu tháng kiên trì, hiệu ứng tích lũy kép sẽ tạo nên một khoảng cách năng lực khổng lồ so với người chỉ học dồn thâu đêm vài ngày trước kỳ thi.</p><p class='mb-2'><strong>(3)</strong> Một điều thú vị ít người để ý là cảm hứng thực ra thường đến <em>sau</em> hành động, chứ không phải đi trước hành động. Khi bạn vượt qua năm phút trì hoãn đầu tiên để mở sách, viết dòng đầu tiên hoặc giải xong bài toán mở màn, bộ não bắt đầu vào guồng và tự sản sinh động lực để tiếp tục. Kỷ luật không phải là chiếc lồng giam cứng nhắc bóp nghẹt tự do; trái lại, chính những khuôn khổ lành mạnh do ta tự đặt ra mới giải phóng ta khỏi sự lo âu, dằn vặt vì trì hoãn.</p><p><strong>(4)</strong> Tài năng thiên bẩm có thể giúp ai đó khởi đầu ấn tượng, cảm hứng có thể thắp sáng một vài buổi tối rực rỡ, nhưng chỉ có kỷ luật bền bỉ và những bước tiến nhỏ mỗi ngày mới đủ sức đưa con người đi trọn đường dài đến đích.</p>",
      "questions": [
        {
          "id": "VACT27-P15-026",
          "number": 26,
          "difficulty": 1,
          "prompt": "Ở đoạn (1), tác giả so sánh “cảm hứng” với “thời tiết” nhằm nhấn mạnh đặc điểm nào?",
          "options": [
            "Chỉ những người có năng khiếu nghệ thuật mới biết cách nắm bắt cảm hứng.",
            "Cảm hứng luôn ổn định và có thể dự báo chính xác tuyệt đối theo từng mùa trong năm.",
            "Thời tiết mát mẻ là điều kiện duy nhất giúp học sinh đạt điểm cao.",
            "Cảm hứng rất thất thường, khó đoán và hiếm khi xuất hiện đúng thời điểm ta cần làm việc nhất."
          ],
          "answer": 3,
          "explanation": "Đoạn (1) so sánh trực tiếp: 'cảm hứng giống như thời tiết — thất thường, khó đoán và hiếm khi xuất hiện đúng lúc ta cần nhất', nên không thể phó mặc mục tiêu cho nó."
        },
        {
          "id": "VACT27-P15-027",
          "number": 27,
          "difficulty": 2,
          "prompt": "Trong đoạn (2), bằng chứng thực tế nào được tác giả nêu ra để minh họa sức mạnh của <strong>hiệu ứng tích lũy kép</strong>?",
          "options": [
            "Ngừng làm bài tập hằng ngày để dành thời gian viết thêm nhiều bản kế hoạch trên giấy.",
            "Thức trắng nhiều đêm liên tiếp ngay trước ngày thi sẽ mang lại kết quả bền vững nhất.",
            "Chỉ cần học thật chăm trong tuần đầu tiên là đã tạo ra kỳ tích thay đổi hoàn toàn năng lực.",
            "Duy trì đều đặn 45 phút tập trung giải đề và phân tích lỗi sai mỗi tối suốt sáu tháng tạo ra khoảng cách năng lực vượt trội so với lối học dồn trước kỳ thi."
          ],
          "answer": 3,
          "explanation": "Đoạn (2) đối chiếu hình ảnh học sinh kiên trì 45 phút mỗi tối suốt 6 tháng (hiệu ứng tích lũy kép) với người chỉ học dồn thâu đêm vài ngày trước kỳ thi."
        },
        {
          "id": "VACT27-P15-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Theo phát hiện được nêu ở đoạn (3), mối quan hệ thực sự giữa <strong>hành động</strong> và <strong>cảm hứng / động lực</strong> diễn ra như thế nào?",
          "options": [
            "Con người tuyệt đối không thể bắt đầu học nếu chưa có sẵn cảm hứng bùng nổ từ trước.",
            "Hành động và động lực hoàn toàn tách rời, không có sự tác động qua lại.",
            "Cảm hứng thường đến sau hành động: vượt qua 5 phút trì hoãn đầu tiên và bắt tay vào làm sẽ giúp não bộ vào guồng, tự sản sinh động lực tiếp bước.",
            "Càng trì hoãn lâu thì cảm hứng học tập tự nhiên càng mạnh mẽ hơn."
          ],
          "answer": 2,
          "explanation": "Đoạn (3) đảo ngược định kiến thông thường: cảm hứng thường xuất hiện sau khi ta vượt qua 5 phút trì hoãn đầu tiên để bắt tay vào hành động."
        },
        {
          "id": "VACT27-P15-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Vì sao tác giả khẳng định ở cuối đoạn (3) rằng kỷ luật tự giác <em>“không phải là chiếc lồng giam cứng nhắc bóp nghẹt tự do”</em>?",
          "options": [
            "Bởi tự do thực sự nghĩa là muốn làm gì thì làm theo cảm xúc nhất thời.",
            "Bởi người có kỷ luật không cần phải tuân theo bất kỳ lịch trình hay mục tiêu nào.",
            "Bởi những khuôn khổ lành mạnh do chính ta thiết lập giúp giải phóng bản thân khỏi cảm giác lo âu, dằn vặt vì thói quen trì hoãn.",
            "Bởi kỷ luật chỉ áp dụng cho người đi làm chứ không áp dụng cho học sinh."
          ],
          "answer": 2,
          "explanation": "Tác giả nhìn kỷ luật như công cụ giải phóng tinh thần: làm chủ thời gian giúp tránh được sự lo âu, áp lực dồn ứ và dằn vặt do trì hoãn gây ra."
        },
        {
          "id": "VACT27-P15-030",
          "number": 30,
          "difficulty": 2,
          "prompt": "Luận điểm bao trùm toàn bộ văn bản (được chốt lại ở đoạn 4) là gì?",
          "options": [
            "Cảm hứng là yếu tố quan trọng nhất quyết định mọi thành tựu dài hạn.",
            "Tài năng hay cảm hứng chỉ tạo khởi đầu nhất thời; chính kỷ luật bền bỉ và sự tích lũy từng bước nhỏ mỗi ngày mới đưa con người đi trọn đường dài đến thành công.",
            "Tài năng thiên bẩm hoàn toàn vô nghĩa nếu không thức khuya học dồn trước kỳ thi.",
            "Mỗi ngày con người nên thay đổi mục tiêu học tập một lần để tránh nhàm chán."
          ],
          "answer": 1,
          "explanation": "Đoạn (4) tổng kết mạch lập luận toàn bài: tài năng giúp khởi đầu ấn tượng, cảm hứng thắp sáng vài khoảnh khắc, còn kỷ luật bền bỉ và bước tiến nhỏ mỗi ngày mới quyết định hành trình dài hạn."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Past Perfect",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-031",
          "number": 31,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Hardly ______ the laboratory when the automatic fire alarm went off because of a faulty sensor.",
          "options": [
            "had the students left",
            "the students had left",
            "did the students leaving",
            "have the students left"
          ],
          "answer": 0,
          "explanation": "Cấu trúc đảo ngữ quá khứ 'Hardly + had + S + V3/ed + when + S + V(quá khứ đơn)' → 'had the students left'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Phrasal Verbs",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-032",
          "number": 32,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>During our expedition in the central highlands, we unexpectedly ran ______ an old biology professor from Hue.",
          "options": [
            "into",
            "out",
            "over",
            "away"
          ],
          "answer": 0,
          "explanation": "Cụm động từ 'run into sb' = tình cờ gặp ai đó ('unexpectedly'). 'run out (of)' là hết sạch, 'run over' là cán qua/lướt qua, 'run away' là bỏ chạy."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Prepositions & Collocations",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Although the two software interfaces look similar at first glance, the newer version is far superior ______ the older one in speed.",
          "options": [
            "to",
            "than",
            "from",
            "with"
          ],
          "answer": 0,
          "explanation": "Tính từ so sánh gốc Latin như 'superior', 'inferior', 'prior', 'senior' luôn đi với giới từ 'to' (không dùng 'than') → 'superior to'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Participle Reduction",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>______ in the early seventeenth century, the wooden bridge has survived countless typhoons and remains a beloved landmark.",
          "options": [
            "Built",
            "Building",
            "Having built",
            "To building"
          ],
          "answer": 0,
          "explanation": "Chủ ngữ mệnh đề chính là 'the wooden bridge' mang nghĩa bị động (được xây dựng vào đầu thế kỷ XVII) → dùng quá khứ phân từ rút gọn 'Built'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Word Formation",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-035",
          "number": 35,
          "difficulty": 1,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Switching from coal plants to offshore wind turbines will ______ reduce the region's annual carbon emissions.",
          "options": [
            "substance",
            "substantial",
            "substantially",
            "substantiate"
          ],
          "answer": 2,
          "explanation": "Đứng giữa trợ động từ 'will' và động từ thường 'reduce' để bổ nghĩa cho động từ cần một trạng từ → 'substantially' (một cách đáng kể)."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Subject-Verb Agreement",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Neither the project manager <u>nor</u> (A) the two junior programmers <u>was</u> (B) aware <u>of</u> (C) the security flaw in the <u>database</u> (D).",
          "options": [
            "(A) nor",
            "(B) was",
            "(C) of",
            "(D) database"
          ],
          "answer": 1,
          "explanation": "Với cấu trúc 'Neither S1 nor S2 + V', động từ chia theo chủ ngữ gần nó nhất là S2 ('the two junior programmers' — số nhiều) → phải sửa 'was' thành 'were'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Verb Patterns",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The strict coach made all the athletes <u>to run</u> (A) three extra laps <u>around</u> (B) the track <u>despite</u> (C) the light <u>drizzle</u> (D).",
          "options": [
            "(A) to run",
            "(B) around",
            "(C) despite",
            "(D) drizzle"
          ],
          "answer": 0,
          "explanation": "Cấu trúc chủ động 'make + sb + V nguyên mẫu không to' → phải sửa 'to run' thành 'run'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Comparisons",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-038",
          "number": 38,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The annual rainfall in Hue is <u>much</u> (A) higher than <u>Ninh Thuan</u> (B) because of <u>seasonal</u> (C) monsoon <u>winds</u> (D).",
          "options": [
            "(A) much",
            "(B) Ninh Thuan",
            "(C) seasonal",
            "(D) winds"
          ],
          "answer": 1,
          "explanation": "Lỗi so sánh khập khiễng (so sánh 'lượng mưa ở Huế' với 'tỉnh Ninh Thuận'). Phải sửa 'Ninh Thuan' thành 'that in Ninh Thuan'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Relative Clauses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-039",
          "number": 39,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The young pianist <u>who</u> (A) concerto won the national prize <u>has been</u> (B) invited to perform <u>in</u> (C) Vienna next <u>month</u> (D).",
          "options": [
            "(A) who",
            "(B) has been",
            "(C) in",
            "(D) month"
          ],
          "answer": 0,
          "explanation": "Danh từ 'concerto' thuộc sở hữu của 'The young pianist' → cần đại từ quan hệ sở hữu 'whose', không dùng 'who'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Prepositions",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Before signing the lease, tenants should <u>discuss about</u> (A) all maintenance <u>responsibilities</u> (B) clearly <u>with</u> (C) the <u>landlord</u> (D).",
          "options": [
            "(A) discuss about",
            "(B) responsibilities",
            "(C) with",
            "(D) landlord"
          ],
          "answer": 0,
          "explanation": "'discuss' là ngoại động từ đi trực tiếp với tân ngữ, không có giới từ 'about' theo sau → phải sửa 'discuss about' thành 'discuss'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Past Possibility / Impossibility",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-041",
          "number": 41,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>It is impossible that Tuan attended the concert in Da Nang yesterday evening because he was taking an exam in Hue at that exact time.</em>",
          "options": [
            "Tuan needn't have taken the exam in Hue yesterday evening.",
            "Tuan can't have attended the concert in Da Nang yesterday evening because he was taking an exam in Hue at that exact time.",
            "Tuan must have attended the concert in Da Nang right after his exam in Hue.",
            "Tuan should have attended the concert in Da Nang instead of taking the exam."
          ],
          "answer": 1,
          "explanation": "Suy đoán chắc chắn một việc không thể nào đã xảy ra trong quá khứ ('It is impossible that... attended') được diễn đạt bằng 'can't have + V3/ed' → 'can't have attended'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Inversion with Only By",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-042",
          "number": 42,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Coastal towns can protect their mangrove forests from erosion only by strictly regulating industrial waste.</em>",
          "options": [
            "Unless coastal towns erode their mangrove forests, industrial waste will not be regulated.",
            "Never have coastal towns regulated industrial waste to protect their mangrove forests.",
            "Only by strictly regulating industrial waste coastal towns can protect their mangrove forests from erosion.",
            "Only by strictly regulating industrial waste can coastal towns protect their mangrove forests from erosion."
          ],
          "answer": 3,
          "explanation": "Khi đưa 'Only by + V-ing' lên đầu câu để nhấn mạnh, mệnh đề chính bắt buộc đảo ngữ: 'Only by + V-ing + trợ động từ (can) + S + V'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Mixed Conditionals",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-043",
          "number": 43,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Because Minh practiced mental math every morning last year, he solves data tables effortlessly today.</em>",
          "options": [
            "Unless Minh practiced mental math last year, he will solve data tables effortlessly.",
            "If Minh did not practice mental math today, he would not have solved data tables last year.",
            "If Minh had not practiced mental math every morning last year, he would not solve data tables so effortlessly today.",
            "Had Minh practiced mental math last year, he would solve data tables effortlessly today."
          ],
          "answer": 2,
          "explanation": "Nguyên nhân trong quá khứ ('last year') dẫn đến kết quả ở hiện tại ('today') → dùng câu điều kiện hỗn hợp (loại 3 ở vế If: 'had not practiced', loại 2 ở mệnh đề chính: 'would not solve... today')."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Concession",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-044",
          "number": 44,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Even though the prototype solar drone had a tiny battery, it completed the entire coastline survey without recharging.</em>",
          "options": [
            "The prototype solar drone had such a large battery that it surveyed the coastline easily.",
            "In spite of completing the coastline survey, the prototype solar drone needed frequent recharging.",
            "Because of its tiny battery, the prototype solar drone failed to complete the coastline survey.",
            "Despite its tiny battery, the prototype solar drone completed the entire coastline survey without recharging."
          ],
          "answer": 3,
          "explanation": "Chuyển mệnh đề nhượng bộ 'Even though + S + V' sang cụm danh từ bằng 'Despite / In spite of + N' → 'Despite its tiny battery...'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>“I broke the glass beaker while rinsing the titration stand,” Khoa admitted to the lab instructor.</em>",
          "options": [
            "The lab instructor admitted breaking the glass beaker for Khoa.",
            "Khoa promised to break the glass beaker while rinsing the titration stand.",
            "Khoa admitted breaking the glass beaker while rinsing the titration stand.",
            "Khoa denied breaking the glass beaker while rinsing the titration stand."
          ],
          "answer": 2,
          "explanation": "Động từ thừa nhận 'admit' đi với danh động từ (V-ing / having V3) → 'admitted breaking the glass beaker...'."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Mycorrhizal Networks",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> Walk through an old-growth forest and every tree appears to be a solitary individual competing with its neighbors for sunlight and soil moisture. Beneath the forest floor, however, lies a vast, microscopic web of fungal threads—called mycorrhizal networks—that physically link the roots of hundreds of trees together. Popularly nicknamed the “Wood Wide Web,” this underground partnership has existed for more than 400 million years.</p><p class='mb-2'><strong>[2]</strong> The relationship is fundamentally an economic exchange. Trees capture carbon dioxide and sunlight through photosynthesis to produce sugars, pumping up to 30 percent of those carbohydrates down to fungi wrapped around their roots. In return, fungal filaments—far thinner and more extensive than plant roots—mine hard-to-reach phosphorus, nitrogen, and water from tiny soil pores and deliver them directly into the trees.</p><p class='mb-2'><strong>[3]</strong> Isotopic tracing experiments in forest ecosystems revealed an even more intriguing phenomenon: carbon and chemical defense signals can travel from one tree to another through shared fungal strands. When a Douglas fir is attacked by bark beetles, for instance, it releases chemical stress compounds that travel through the fungal mesh, prompting nearby trees to boost their own defensive enzymes before the insects arrive.</p><p><strong>[4]</strong> Recently, however, forest ecologists have warned against romanticizing these networks as proof that trees consciously “nurture” or “talk” to their offspring like human families. Many transfers appear to be driven by simple source-to-sink chemistry or by the fungi themselves hoarding nutrients for their own survival rather than tree generosity. Even without human-like altruism, understanding mycorrhizal webs is vital: clear-cutting whole forests breaks these fragile underground links, making it far harder for newly planted saplings to thrive.</p>",
      "questions": [
        {
          "id": "VACT27-P15-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the main focus of the passage?",
          "options": [
            "A comparison between human internet cables and underground water pipes.",
            "How bark beetles destroy 30 percent of all old-growth Douglas fir forests.",
            "Why newly planted saplings no longer require sunlight or photosynthesis to grow.",
            "The biological workings, chemical exchanges, and scientific debate surrounding underground fungal networks connecting forest trees."
          ],
          "answer": 3,
          "explanation": "Bài đọc giới thiệu mạng lưới nấm rễ ('Wood Wide Web'), cơ chế trao đổi dinh dưỡng (đoạn 2), tín hiệu hóa học cảnh báo (đoạn 3), cùng góc nhìn khoa học thận trọng và ý nghĩa bảo tồn rừng (đoạn 4)."
        },
        {
          "id": "VACT27-P15-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "According to paragraph 2, what do mycorrhizal fungi provide to forest trees in exchange for sugars?",
          "options": [
            "Sunlight and carbon dioxide captured above the forest canopy.",
            "Thick woody shells that protect tree trunks from clear-cutting.",
            "Chemical pesticides manufactured exclusively by bark beetles.",
            "Minerals such as phosphorus and nitrogen as well as water extracted from tiny soil pores."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 mô tả cây cung cấp đường (carbohydrate) cho nấm, đổi lại sợi nấm siêu mảnh khai thác phốt pho, nitơ và nước từ các khe đất nhỏ đưa vào cây."
        },
        {
          "id": "VACT27-P15-048",
          "number": 48,
          "difficulty": 1,
          "prompt": "In paragraph 2, what does the word <strong>them</strong> refer to?",
          "options": [
            "fungal filaments",
            "forest trees",
            "tiny soil pores",
            "phosphorus, nitrogen, and water"
          ],
          "answer": 3,
          "explanation": "Câu văn nêu sợi nấm khai thác 'phosphorus, nitrogen, and water' từ các khe đất nhỏ và chuyển chúng ('deliver them') trực tiếp vào cây."
        },
        {
          "id": "VACT27-P15-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "In paragraph 3, what happens when a Douglas fir is attacked by bark beetles?",
          "options": [
            "Stress compounds travel through the fungal network and trigger neighboring trees to increase defensive enzymes.",
            "Nearby trees transfer 30 percent of their beetles back to the damaged fir.",
            "Photosynthesis stops permanently across the entire old-growth forest.",
            "The fungi immediately sever all connections with the surrounding forest soil."
          ],
          "answer": 0,
          "explanation": "Đoạn 3 nêu rõ cây linh sam Douglas bị bọ cánh cứng tấn công sẽ tiết hợp chất hóa học truyền qua mạng nấm, kích thích cây lân cận tăng cường enzyme phòng vệ trước khi sâu hại tới."
        },
        {
          "id": "VACT27-P15-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "In paragraph 4, the word <strong>hoarding</strong> is closest in meaning to ______.",
          "options": [
            "storing up for oneself",
            "giving away freely",
            "destroying completely",
            "measuring accurately"
          ],
          "answer": 0,
          "explanation": "Nấm tự 'hoarding nutrients for their own survival' = tích trữ chất dinh dưỡng cho sự sống còn của chính nó (trái ngược với sự vị tha hào phóng)."
        },
        {
          "id": "VACT27-P15-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "Why do forest ecologists caution against describing mycorrhizal networks as human-like family nurturing in paragraph 4?",
          "options": [
            "Because fungi prevent Douglas firs from producing defensive enzymes.",
            "Because mycorrhizal partnerships have only existed for a few decades.",
            "Because nutrient movement may result from basic chemical gradients or fungi acting in their own self-interest rather than conscious tree altruism.",
            "Because isotopic tracing experiments proved that carbon never moves underground."
          ],
          "answer": 2,
          "explanation": "Đoạn 4 lưu ý sự vận chuyển dinh dưỡng có thể chỉ do chênh lệch hóa học đơn thuần (source-to-sink) hoặc do chính nấm tích trữ vì lợi ích sinh tồn của nấm, chứ không phải sự 'yêu thương có ý thức' kiểu con người."
        },
        {
          "id": "VACT27-P15-052",
          "number": 52,
          "difficulty": 2,
          "prompt": "What practical forestry lesson is highlighted at the end of paragraph 4?",
          "options": [
            "Clear-cutting is the fastest way to stimulate new mycorrhizal networks.",
            "Clear-cutting entire forests destroys underground fungal connections, making it much harder for young replanted trees to succeed.",
            "Removing all fungi from soil helps newly planted saplings absorb phosphorus faster.",
            "Replanted saplings grow best when isolated from mature trees."
          ],
          "answer": 1,
          "explanation": "Cuối đoạn 4 nhấn mạnh khai thác trắng toàn bộ rừng sẽ phá vỡ mạng lưới nấm rễ mỏng manh này, khiến cây non mới trồng khó sống và phát triển hơn rất nhiều."
        }
      ]
    },
    {
      "unitId": "P15-U-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Desalination & Freshwater Security",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Although oceans cover roughly 71 percent of Earth’s surface, less than one percent of the planet’s water is readily accessible freshwater in rivers, lakes, and shallow aquifers. As growing populations, prolonged droughts, and groundwater depletion intensify water stress across arid regions, more than 170 countries have turned to desalination—the industrial removal of salt and minerals from seawater—to secure drinking supplies.</p><p class='mb-2'><strong>[2]</strong> Modern coastal facilities rely overwhelmingly on a technique called reverse osmosis. Seawater is pre-filtered to remove sand and algae, then forced at tremendous pressure through semi-permeable synthetic membranes whose microscopic pores let pure water molecules pass while blocking dissolved salt ions. Countries such as Israel, Singapore, and the United Arab Emirates now meet a substantial share of their municipal freshwater demand through large-scale reverse osmosis plants.</p><p class='mb-2'><strong>[3]</strong> Yet turning ocean water into tap water carries hefty energy and environmental costs. Pushing seawater at pressures exceeding 60 atmospheres demands large amounts of electricity—often generated by fossil fuels—making desalinated water significantly more expensive than conventional river or reservoir supplies. Consequently, many low-income coastal nations struggle to afford the capital and operating expenses of mega-plants.</p><p class='mb-2'><strong>[4]</strong> A second ecological hurdle is brine—the super-salty, chemically treated wastewater left behind after freshwater is extracted. For every liter of drinking water produced, a typical plant discharges roughly 1.5 liters of dense brine back into the sea. If released carelessly near shallow bays, this heavy layer sinks to the seafloor, lowering dissolved oxygen levels and threatening bottom-dwelling seagrass and shellfish.</p><p class='mb-2'><strong>[5]</strong> Fortunately, rapid engineering advances are beginning to curb both drawbacks. Energy-recovery devices now recapture pressure from outgoing brine to pre-pressurize incoming seawater, cutting power use by up to 40 percent compared with plants built in the 1990s. Meanwhile, coastal solar-powered desalination hubs are lowering carbon footprints, and chemical companies are piloting “brine mining” technologies that extract valuable magnesium, lithium, and industrial salt from what was once pure waste.</p><p><strong>[6]</strong> Water planners emphasize that desalination works best as one pillar of a broader strategy—never as an excuse to waste freshwater. Pairing clean-energy desalination with leak-free urban pipelines, wastewater recycling, and smart drip irrigation offers arid regions a resilient path toward long-term water security.</p>",
      "questions": [
        {
          "id": "VACT27-P15-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "What is the most suitable title for the passage?",
          "options": [
            "Seawater Desalination: Technology, Environmental Trade-Offs, and Emerging Innovations",
            "A History of Drip Irrigation in Ancient Desert Kingdoms",
            "Why Reverse Osmosis Has Completely Replaced Rivers and Lakes Worldwide",
            "How Seagrass Beds Produce Freshwater Without Electricity"
          ],
          "answer": 0,
          "explanation": "Bài đọc trình bày bối cảnh khan hiếm nước ngọt (đoạn 1), công nghệ thẩm thấu ngược (đoạn 2), hai rào cản về năng lượng và nước muối thải brine (đoạn 3–4) cùng các cải tiến mới và chiến lược tổng thể (đoạn 5–6)."
        },
        {
          "id": "VACT27-P15-054",
          "number": 54,
          "difficulty": 1,
          "prompt": "According to paragraph 2, how does reverse osmosis separate freshwater from seawater?",
          "options": [
            "By mixing algae and sand into municipal pipelines to absorb salt.",
            "By boiling ocean water with solar mirrors until only magnesium remains.",
            "By freezing seawater in shallow bays so salt sinks naturally to the bottom.",
            "By forcing pre-filtered seawater under high pressure through semi-permeable membranes that block dissolved salt ions."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 giải thích quy trình thẩm thấu ngược: lọc thô cát, tảo rồi ép nước biển dưới áp suất cực lớn qua màng bán thấm cho phân tử nước tinh khiết đi qua và giữ lại ion muối."
        },
        {
          "id": "VACT27-P15-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "According to paragraph 3, why is desalinated water hard for many low-income coastal nations to adopt on a large scale?",
          "options": [
            "Their coastlines lack enough seawater to run reverse osmosis membranes.",
            "Reverse osmosis cannot remove sand or algae from tropical ocean water.",
            "International laws prohibit more than 170 countries from building desalination facilities.",
            "High electricity demands and expensive construction and operating costs make it much pricier than conventional freshwater sources."
          ],
          "answer": 3,
          "explanation": "Đoạn 3 nêu rõ áp suất trên 60 atm đòi hỏi điện năng rất lớn khiến chi phí đầu tư và vận hành đắt đỏ hơn nhiều so với nước sông/hồ chứa truyền thống."
        },
        {
          "id": "VACT27-P15-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "What ecological risk is associated with discharging dense brine into shallow coastal bays in paragraph 4?",
          "options": [
            "It evaporates immediately into clouds, causing prolonged inland droughts.",
            "It turns freshwater rivers into high-pressure pipelines.",
            "It increases oxygen concentrations so rapidly that algae disappear.",
            "It sinks to the seabed, reduces dissolved oxygen levels, and endangers bottom-dwelling marine organisms such as seagrass and shellfish."
          ],
          "answer": 3,
          "explanation": "Đoạn 4 chỉ rõ lớp nước muối đậm đặc chìm xuống đáy biển, làm giảm oxy hòa tan và đe dọa cỏ biển cùng động vật có vỏ sống tầng đáy."
        },
        {
          "id": "VACT27-P15-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "In paragraph 5, the word <strong>curb</strong> is closest in meaning to ______.",
          "options": [
            "restrain and reduce",
            "rapidly multiply",
            "completely ignore",
            "financially subsidize"
          ],
          "answer": 0,
          "explanation": "Các tiến bộ kỹ thuật đang giúp 'curb both drawbacks' = kiềm chế, giảm thiểu cả hai nhược điểm (điện năng và nước muối thải)."
        },
        {
          "id": "VACT27-P15-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "According to paragraph 5, how does “brine mining” turn an environmental problem into an economic opportunity?",
          "options": [
            "By shipping dense brine inland to water desert crops directly.",
            "By replacing synthetic membranes with solid blocks of salt.",
            "By burning discharged brine in fossil-fuel power stations.",
            "By extracting useful minerals such as magnesium, lithium, and industrial salt from desalination wastewater."
          ],
          "answer": 3,
          "explanation": "Đoạn 5 giải thích công nghệ 'khai thác từ nước muối thải' (brine mining) tách chiết magiê, lithi và muối công nghiệp có giá trị từ thứ từng bị coi là chất thải."
        },
        {
          "id": "VACT27-P15-059",
          "number": 59,
          "difficulty": 1,
          "prompt": "According to paragraph 5, how much electricity can modern energy-recovery devices save compared with plants from the 1990s?",
          "options": [
            "Up to 40 percent.",
            "Up to 60 percent.",
            "Exactly 71 percent.",
            "Less than 1.5 percent."
          ],
          "answer": 0,
          "explanation": "Đoạn 5 nêu trực tiếp thiết bị thu hồi năng lượng áp suất giúp giảm lượng điện tiêu thụ tới 40% ('cutting power use by up to 40 percent') so với các nhà máy thập niên 1990."
        },
        {
          "id": "VACT27-P15-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "What overall recommendation do water planners make in the final paragraph?",
          "options": [
            "Halt all desalination projects until graphene membranes eliminate brine completely.",
            "Combine renewable-powered desalination with conservation measures like fixing leaky pipes, recycling wastewater, and drip irrigation.",
            "Rely exclusively on seawater desalination so cities no longer need to repair leaky pipelines.",
            "Use desalinated seawater only for industrial salt production rather than drinking water."
          ],
          "answer": 1,
          "explanation": "Đoạn 6 chốt lại khử mặn chỉ là một trụ cột trong chiến lược tổng hợp, cần kết hợp với đường ống chống rò rỉ, tái chế nước thải và tưới nhỏ giọt thông minh."
        }
      ]
    },
    {
      "unitId": "P15-U-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Đại số - Tối ưu diện tích bể chứa",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-061",
          "number": 61,
          "difficulty": 2,
          "prompt": "Người ta cần xây một bể chứa nước hình hộp chữ nhật không nắp có đáy là hình vuông cạnh x (m) và chiều cao h (m) sao cho thể tích bể đúng bằng 32 m<sup>3</sup>. Tổng diện tích phần vật liệu xây dựng (gồm diện tích đáy và 4 mặt xung quanh) nhỏ nhất có thể bằng:",
          "options": [
            "36 m<sup>2</sup>.",
            "44 m<sup>2</sup>.",
            "48 m<sup>2</sup>.",
            "54 m<sup>2</sup>."
          ],
          "answer": 2,
          "explanation": "Ta có V = x<sup>2</sup>h = 32 ⇒ h = 32 / x<sup>2</sup>. Diện tích vật liệu S(x) = x<sup>2</sup> + 4xh = x<sup>2</sup> + 128/x (x > 0). Đạo hàm S'(x) = 2x − 128/x<sup>2</sup> = 0 ⇔ x<sup>3</sup> = 64 ⇔ x = 4 m (khi đó h = 2 m). Vậy S<sub>min</sub> = 4<sup>2</sup> + 128/4 = 16 + 32 = 48 m<sup>2</sup>."
        }
      ]
    },
    {
      "unitId": "P15-U-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình bậc hai chứa tham số",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Cho phương trình x<sup>2</sup> − 2mx + m<sup>2</sup> − 2m − 3 = 0 (với m là tham số thực). Giá trị của m để phương trình có hai nghiệm thực phân biệt x<sub>1</sub>, x<sub>2</sub> thỏa mãn x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> + x<sub>1</sub>x<sub>2</sub> = 19 là:",
          "options": [
            "m = −8 / 3.",
            "m = 1.",
            "m = 2.",
            "m = 3."
          ],
          "answer": 2,
          "explanation": "Điều kiện có 2 nghiệm phân biệt: Δ' = m<sup>2</sup> − (m<sup>2</sup> − 2m − 3) = 2m + 3 > 0 ⇔ m > −3/2. Theo Vi-ét: x<sub>1</sub> + x<sub>2</sub> = 2m, x<sub>1</sub>x<sub>2</sub> = m<sup>2</sup> − 2m − 3. Ta có (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − x<sub>1</sub>x<sub>2</sub> = 19 ⇔ 4m<sup>2</sup> − (m<sup>2</sup> − 2m − 3) = 19 ⇔ 3m<sup>2</sup> + 2m − 16 = 0 ⇔ m = 2 (nhận) hoặc m = −8/3 (loại vì nhỏ hơn −3/2)."
        }
      ]
    },
    {
      "unitId": "P15-U-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Hàm số mũ - Khấu hao thiết bị",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-063",
          "number": 63,
          "difficulty": 2,
          "prompt": "Một nhà xưởng mua mới một máy cắt CNC với giá 800 triệu đồng. Biết giá trị còn lại của máy sau mỗi năm sử dụng giảm đi 10% so với giá trị của năm liền trước đó, theo công thức V(n) = 800·(0,9)<sup>n</sup> (triệu đồng). Sau ít nhất bao nhiêu năm tròn thì giá trị còn lại của máy giảm xuống dưới 500 triệu đồng?",
          "options": [
            "4 năm.",
            "5 năm.",
            "6 năm.",
            "7 năm."
          ],
          "answer": 1,
          "explanation": "Giải bất phương trình 800·(0,9)<sup>n</sup> < 500 ⇔ (0,9)<sup>n</sup> < 0,625 ⇔ n > log<sub>0,9</sub>(0,625) ≈ 4,46 (chú ý cơ số 0,9 < 1 nên đổi chiều). Kiểm tra: sau 4 năm còn ≈ 524,9 triệu; sau 5 năm còn ≈ 472,4 triệu < 500 triệu. Vậy cần ít nhất 5 năm."
        }
      ]
    },
    {
      "unitId": "P15-U-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Bất phương trình mũ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-064",
          "number": 64,
          "difficulty": 2,
          "prompt": "Số nghiệm nguyên của bất phương trình (1/2)<sup>x² − 4x</sup> ≥ 1/32 là:",
          "options": [
            "5.",
            "6.",
            "7.",
            "8."
          ],
          "answer": 2,
          "explanation": "Ta có 1/32 = (1/2)<sup>5</sup>. Do cơ số 1/2 < 1 nên bất phương trình tương đương x<sup>2</sup> − 4x ≤ 5 ⇔ x<sup>2</sup> − 4x − 5 ≤ 0 ⇔ −1 ≤ x ≤ 5. Các nghiệm nguyên là x ∈ {−1; 0; 1; 2; 3; 4; 5}, gồm đúng 7 nghiệm."
        }
      ]
    },
    {
      "unitId": "P15-U-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Ma trận kề & Chu trình Euler",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-065",
          "number": 65,
          "difficulty": 2,
          "prompt": "Cho đồ thị vô hướng liên thông biểu diễn mạng lưới đường sắt hai chiều giữa 5 ga A, B, C, D, E qua ma trận kề sau:<div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Ma trận kề biểu diễn mạng lưới đường sắt hai chiều giữa 5 ga A, B, C, D, E (1 = có tuyến nối trực tiếp, 0 = không nối trực tiếp)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Ga</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">A</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">B</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">C</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">D</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">E</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">A</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">B</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">C</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">D</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">E</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr></tbody></table></div></div>Kết luận nào sau đây là <strong>đúng</strong> về đồ thị trên?",
          "options": [
            "Đồ thị có 7 cạnh, tất cả các đỉnh đều có bậc chẵn nên tồn tại chu trình Euler.",
            "Đồ thị có 7 cạnh và có đúng 2 đỉnh bậc lẻ nên chỉ có đường đi Euler.",
            "Đồ thị có 14 cạnh và không tồn tại chu trình Euler.",
            "Có đường sắt nối trực tiếp giữa hai ga C và D."
          ],
          "answer": 0,
          "explanation": "Tổng các hàng cho bậc từng đỉnh: deg(A) = 4, deg(B) = 4, deg(C) = 2, deg(D) = 2, deg(E) = 2. Tổng bậc = 14 ⇒ số cạnh = 14 : 2 = 7. Vì đồ thị liên thông và mọi đỉnh đều có bậc chẵn nên tồn tại chu trình Euler."
        }
      ]
    },
    {
      "unitId": "P15-U-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Đường đi ngắn nhất (Dijkstra)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-066",
          "number": 66,
          "difficulty": 3,
          "prompt": "Một mạng lưới giao hàng gồm 6 kho A, B, C, D, E, F nối bằng các tuyến đường hai chiều có chiều dài (km) là: AB = 4, AC = 2, BC = 1, BD = 5, CD = 8, CE = 10, DE = 2, DF = 6, EF = 3. Độ dài quãng đường ngắn nhất đi từ kho A đến kho F bằng:",
          "options": [
            "12 km.",
            "13 km.",
            "14 km.",
            "15 km."
          ],
          "answer": 1,
          "explanation": "Áp dụng Dijkstra từ A: d(C) = 2; d(B) = min(4, d(C) + 1) = 3 (đi qua C ngắn hơn đi thẳng!); d(D) = min(d(B) + 5, d(C) + 8) = 8; d(E) = min(d(C) + 10, d(D) + 2) = 10; d(F) = min(d(D) + 6, d(E) + 3) = min(14, 13) = 13 km (lộ trình A → C → B → D → E → F)."
        }
      ]
    },
    {
      "unitId": "P15-U-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình lượng giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-067",
          "number": 67,
          "difficulty": 2,
          "prompt": "Tổng tất cả các nghiệm của phương trình 2cos<sup>2</sup>x − cos x − 1 = 0 trên đoạn [0; 2π] bằng:",
          "options": [
            "2π.",
            "3π.",
            "4π.",
            "5π."
          ],
          "answer": 2,
          "explanation": "Giải phương trình bậc hai theo cos x: cos x = 1 hoặc cos x = −1/2. Trên đoạn [0; 2π]: cos x = 1 cho x = 0 và x = 2π; cos x = −1/2 cho x = 2π/3 và x = 4π/3. Tổng 4 nghiệm = 0 + 2π/3 + 4π/3 + 2π = 4π."
        }
      ]
    },
    {
      "unitId": "P15-U-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ thức lượng trong tam giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-068",
          "number": 68,
          "difficulty": 2,
          "prompt": "Cho tam giác ABC có AB = 8 cm, AC = 15 cm và góc ∠BAC = 60°. Độ dài cạnh BC và diện tích tam giác ABC lần lượt bằng:",
          "options": [
            "13 cm và 60√3 cm<sup>2</sup>.",
            "14 cm và 30√3 cm<sup>2</sup>.",
            "17 cm và 30√3 cm<sup>2</sup>.",
            "13 cm và 30√3 cm<sup>2</sup>."
          ],
          "answer": 3,
          "explanation": "Theo định lí côsin: BC<sup>2</sup> = 8<sup>2</sup> + 15<sup>2</sup> − 2·8·15·cos 60° = 64 + 225 − 120 = 169 ⇒ BC = 13 cm. Diện tích S = (1/2)·AB·AC·sin 60° = (1/2)·8·15·(√3/2) = 30√3 cm<sup>2</sup>."
        }
      ]
    },
    {
      "unitId": "P15-U-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Giới hạn dạng 0/0 chứa căn thức",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-069",
          "number": 69,
          "difficulty": 2,
          "prompt": "Giá trị của giới hạn L = lim<sub>x→3</sub> (x<sup>2</sup> − 5x + 6) / [√(x + 1) − 2] bằng:",
          "options": [
            "1.",
            "2.",
            "4.",
            "8."
          ],
          "answer": 2,
          "explanation": "Phân tích tử số x<sup>2</sup> − 5x + 6 = (x − 2)(x − 3) và nhân lượng liên hợp mẫu số [√(x + 1) + 2]: mẫu trở thành (x + 1) − 4 = x − 3. Rút gọn (x − 3): L = lim<sub>x→3</sub> (x − 2)[√(x + 1) + 2] = (3 − 2)(2 + 2) = 4."
        }
      ]
    },
    {
      "unitId": "P15-U-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm trong bài toán chuyển động",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-070",
          "number": 70,
          "difficulty": 2,
          "prompt": "Một chất điểm chuyển động thẳng với phương trình quãng đường s(t) = −t<sup>3</sup> + 6t<sup>2</sup> + 15t (trong đó s tính bằng mét, t ≥ 0 tính bằng giây). Vận tốc lớn nhất mà chất điểm đạt được trong quá trình chuyển động bằng:",
          "options": [
            "15 m/s.",
            "24 m/s.",
            "27 m/s.",
            "30 m/s."
          ],
          "answer": 2,
          "explanation": "Vận tốc tức thời là v(t) = s'(t) = −3t<sup>2</sup> + 12t + 15. Ta có v'(t) = −6t + 12 = 0 ⇔ t = 2 giây. Do hệ số bậc hai âm nên v(t) đạt cực đại tại t = 2 s với v<sub>max</sub> = −3(4) + 12(2) + 15 = 27 m/s."
        }
      ]
    },
    {
      "unitId": "P15-U-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Tính chất tích phân xác định",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Cho hàm số f(x) liên tục trên đoạn [1; 5] thỏa mãn ∫<sub>1</sub><sup>5</sup> f(x)dx = 10 và ∫<sub>1</sub><sup>3</sup> f(x)dx = 4. Giá trị của tích phân I = ∫<sub>3</sub><sup>5</sup> [3f(x) − 2x + 1]dx bằng:",
          "options": [
            "4.",
            "6.",
            "14.",
            "18."
          ],
          "answer": 0,
          "explanation": "Ta có ∫<sub>3</sub><sup>5</sup> f(x)dx = ∫<sub>1</sub><sup>5</sup> f(x)dx − ∫<sub>1</sub><sup>3</sup> f(x)dx = 10 − 4 = 6. Ngoài ra ∫<sub>3</sub><sup>5</sup> (−2x + 1)dx = (−x<sup>2</sup> + x) |<sub>3</sub><sup>5</sup> = (−25 + 5) − (−9 + 3) = −14. Do đó I = 3·6 − 14 = 4."
        }
      ]
    },
    {
      "unitId": "P15-U-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Diện tích hình phẳng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P15-072",
          "number": 72,
          "difficulty": 2,
          "prompt": "Cho hình phẳng S (phần tô đậm) giới hạn bởi đồ thị hàm số y = √x và đường thẳng y = x/2 như minh họa trong hình dưới đây:<div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><svg viewBox=\"0 0 365 225\" class=\"w-full max-w-[365px] mx-auto block\" role=\"img\" aria-label=\"Đồ thị hàm số y = căn bậc hai của x và đường thẳng y = x/2\"><defs><linearGradient id=\"p15AreaGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#2563EB\" stop-opacity=\"0.34\"/><stop offset=\"100%\" stop-color=\"#2563EB\" stop-opacity=\"0.10\"/></linearGradient></defs><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"56\" y1=\"124\" x2=\"340\" y2=\"124\"/><line x1=\"56\" y1=\"62\" x2=\"340\" y2=\"62\"/><line x1=\"121\" y1=\"28\" x2=\"121\" y2=\"186\"/><line x1=\"186\" y1=\"28\" x2=\"186\" y2=\"186\"/><line x1=\"251\" y1=\"28\" x2=\"251\" y2=\"186\"/><line x1=\"316\" y1=\"28\" x2=\"316\" y2=\"186\"/></g><path d=\"M 56.0,186.0 L 62.5,166.39 L 69.0,158.27 L 75.5,152.04 L 82.0,146.79 L 88.5,142.16 L 95.0,137.98 L 101.5,134.13 L 108.0,130.55 L 114.5,127.18 L 121.0,124.0 L 127.5,120.97 L 134.0,118.08 L 140.5,115.31 L 147.0,112.64 L 153.5,110.07 L 160.0,107.58 L 166.5,105.16 L 173.0,102.82 L 179.5,100.54 L 186.0,98.32 L 192.5,96.15 L 199.0,94.04 L 205.5,91.97 L 212.0,89.95 L 218.5,87.97 L 225.0,86.03 L 231.5,84.12 L 238.0,82.25 L 244.5,80.42 L 251.0,78.61 L 257.5,76.84 L 264.0,75.09 L 270.5,73.37 L 277.0,71.68 L 283.5,70.01 L 290.0,68.36 L 296.5,66.74 L 303.0,65.14 L 309.5,63.56 L 316.0,62.0 L 56,186 Z\" fill=\"url(#p15AreaGrad)\"/><line x1=\"38\" y1=\"186\" x2=\"348\" y2=\"186\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"348,186 340,182 340,190\" fill=\"#334155\"/><line x1=\"56\" y1=\"206\" x2=\"56\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"56,18 52,26 60,26\" fill=\"#334155\"/><path d=\"M 56.0,186.0 L 62.5,166.39 L 69.0,158.27 L 75.5,152.04 L 82.0,146.79 L 88.5,142.16 L 95.0,137.98 L 101.5,134.13 L 108.0,130.55 L 114.5,127.18 L 121.0,124.0 L 127.5,120.97 L 134.0,118.08 L 140.5,115.31 L 147.0,112.64 L 153.5,110.07 L 160.0,107.58 L 166.5,105.16 L 173.0,102.82 L 179.5,100.54 L 186.0,98.32 L 192.5,96.15 L 199.0,94.04 L 205.5,91.97 L 212.0,89.95 L 218.5,87.97 L 225.0,86.03 L 231.5,84.12 L 238.0,82.25 L 244.5,80.42 L 251.0,78.61 L 257.5,76.84 L 264.0,75.09 L 270.5,73.37 L 277.0,71.68 L 283.5,70.01 L 290.0,68.36 L 296.5,66.74 L 303.0,65.14 L 309.5,63.56 L 316.0,62.0 L 322.5,60.46 L 329.0,58.94 L 335.5,57.43\" fill=\"none\" stroke=\"#1E3A8A\" stroke-width=\"2.5\"/><line x1=\"56\" y1=\"186\" x2=\"338.75\" y2=\"51.15\" stroke=\"#EA580C\" stroke-width=\"2.2\"/><line x1=\"316\" y1=\"62\" x2=\"316\" y2=\"186\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><line x1=\"56\" y1=\"62\" x2=\"316\" y2=\"62\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><circle cx=\"56\" cy=\"186\" r=\"3.8\" fill=\"#DC2626\"/><circle cx=\"316\" cy=\"62\" r=\"4.2\" fill=\"#DC2626\"/><g font-family=\"system-ui, sans-serif\" font-size=\"11\" fill=\"#334155\"><text x=\"352\" y=\"190\" font-weight=\"700\">x</text><text x=\"63\" y=\"22\" font-weight=\"700\">y</text><text x=\"43\" y=\"201\">O</text><text x=\"118\" y=\"202\">1</text><text x=\"183\" y=\"202\">2</text><text x=\"248\" y=\"202\">3</text><text x=\"313\" y=\"202\" font-weight=\"700\">4</text><text x=\"43\" y=\"128\">1</text><text x=\"43\" y=\"66\" font-weight=\"700\">2</text><text x=\"148\" y=\"84\" fill=\"#1E3A8A\" font-weight=\"700\">y = √x</text><text x=\"234\" y=\"144\" fill=\"#EA580C\" font-weight=\"700\">y = x / 2</text><text x=\"174\" y=\"114\" fill=\"#1D4ED8\" font-weight=\"700\" font-size=\"13.5\">S</text></g></svg></div>Diện tích của hình phẳng S bằng:",
          "options": [
            "2 / 3.",
            "4 / 3.",
            "8 / 3.",
            "2."
          ],
          "answer": 1,
          "explanation": "Hoành độ giao điểm thỏa mãn √x = x/2 (x ≥ 0) ⇔ x = x<sup>2</sup>/4 ⇔ x = 0 hoặc x = 4. Trên [0; 4], đường cong y = √x nằm trên đường thẳng y = x/2 nên S = ∫<sub>0</sub><sup>4</sup> (√x − x/2)dx = [(2/3)x<sup>3/2</sup> − x<sup>2</sup>/4] |<sub>0</sub><sup>4</sup> = 16/3 − 4 = 4/3."
        }
      ]
    },
    {
      "unitId": "P15-U-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ bất phương trình bậc nhất hai ẩn - Quy hoạch tuyến tính",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Một xưởng mộc thủ công sản xuất hai mặt hàng là bàn học loại A và kệ sách loại B. Để hoàn thiện 1 chiếc bàn học loại A cần 4 giờ đóng mộc và 1 giờ sơn phủ; để hoàn thiện 1 chiếc kệ sách loại B cần 2 giờ đóng mộc và 3 giờ sơn phủ. Mỗi tuần, xưởng có quỹ thời gian tối đa 24 giờ cho khâu đóng mộc và 21 giờ cho khâu sơn phủ.</p>",
      "questions": [
        {
          "id": "VACT27-P15-073",
          "number": 73,
          "difficulty": 1,
          "prompt": "Gọi x là số bàn học loại A và y là số kệ sách loại B xưởng sản xuất trong một tuần (x, y ≥ 0). Hệ bất phương trình biểu diễn đúng các ràng buộc thời gian là:",
          "options": [
            "4x + 2y ≤ 21; x + 3y ≤ 24; x ≥ 0; y ≥ 0.",
            "2x + 4y ≤ 24; 3x + y ≤ 21; x ≥ 0; y ≥ 0.",
            "4x + y ≤ 24; 2x + 3y ≤ 21; x ≥ 0; y ≥ 0.",
            "4x + 2y ≤ 24; x + 3y ≤ 21; x ≥ 0; y ≥ 0."
          ],
          "answer": 3,
          "explanation": "Tổng giờ đóng mộc là 4x + 2y ≤ 24 (tức 2x + y ≤ 12); tổng giờ sơn phủ là x + 3y ≤ 21; cùng điều kiện không âm x ≥ 0, y ≥ 0."
        },
        {
          "id": "VACT27-P15-074",
          "number": 74,
          "difficulty": 2,
          "prompt": "Biết lợi nhuận thu được từ mỗi bàn học loại A là 300 nghìn đồng và từ mỗi kệ sách loại B là 400 nghìn đồng. Lợi nhuận lớn nhất xưởng mộc có thể thu được mỗi tuần là:",
          "options": [
            "2,8 triệu đồng.",
            "3,0 triệu đồng.",
            "3,3 triệu đồng.",
            "3,6 triệu đồng."
          ],
          "answer": 2,
          "explanation": "Miền nghiệm có các đỉnh O(0; 0), M(6; 0), N(0; 7) và giao điểm K(3; 6) của hệ 2x + y = 12 và x + 3y = 21. Tính L = 300x + 400y tại các đỉnh: L(M) = 1.800; L(N) = 2.800; L(K) = 300·3 + 400·6 = 3.300 nghìn đồng = 3,3 triệu đồng."
        }
      ]
    },
    {
      "unitId": "P15-U-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Cấp số nhân ứng dụng thực tế",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Một dây chuyền khởi nghiệp sản xuất linh kiện cảm biến đặt mục tiêu mở rộng quy mô nhanh trong 8 tuần đầu ra mắt: tuần thứ nhất dây chuyền sản xuất được 100 linh kiện, và kể từ tuần thứ hai, sản lượng mỗi tuần đều tăng gấp đôi so với tuần ngay trước đó.</p>",
      "questions": [
        {
          "id": "VACT27-P15-075",
          "number": 75,
          "difficulty": 1,
          "prompt": "Sản lượng linh kiện cảm biến dây chuyền sản xuất được riêng trong tuần thứ 6 bằng:",
          "options": [
            "1.600 linh kiện.",
            "3.200 linh kiện.",
            "6.400 linh kiện.",
            "12.800 linh kiện."
          ],
          "answer": 1,
          "explanation": "Sản lượng mỗi tuần lập thành cấp số nhân với u<sub>1</sub> = 100, công bội q = 2. Tuần thứ 6 có u<sub>6</sub> = u<sub>1</sub>·q<sup>5</sup> = 100 × 2<sup>5</sup> = 3.200 linh kiện."
        },
        {
          "id": "VACT27-P15-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Tổng số linh kiện cảm biến dây chuyền sản xuất được trong suốt 8 tuần đầu tiên bằng:",
          "options": [
            "12.700 linh kiện.",
            "25.500 linh kiện.",
            "25.600 linh kiện.",
            "51.100 linh kiện."
          ],
          "answer": 1,
          "explanation": "Tổng 8 số hạng đầu của cấp số nhân: S<sub>8</sub> = u<sub>1</sub>·(q<sup>8</sup> − 1) / (q − 1) = 100 × (256 − 1) / 1 = 25.500 linh kiện."
        }
      ]
    },
    {
      "unitId": "P15-U-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ không gian Oxyz - Hai mặt phẳng song song & Mặt cầu",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Trong không gian tọa độ Oxyz, cho hai mặt phẳng song song (P): 2x − y + 2z − 3 = 0 và (Q): 2x − y + 2z + 9 = 0.</p>",
      "questions": [
        {
          "id": "VACT27-P15-077",
          "number": 77,
          "difficulty": 1,
          "prompt": "Khoảng cách giữa hai mặt phẳng song song (P) và (Q) bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "6."
          ],
          "answer": 2,
          "explanation": "Khoảng cách giữa hai mặt phẳng song song d((P), (Q)) = |9 − (−3)| / √(2<sup>2</sup> + (−1)<sup>2</sup> + 2<sup>2</sup>) = 12 / 3 = 4."
        },
        {
          "id": "VACT27-P15-078",
          "number": 78,
          "difficulty": 3,
          "prompt": "Mặt cầu (S) có tâm I nằm trên trục tung Oy và tiếp xúc với cả hai mặt phẳng (P) và (Q). Phương trình chính tắc của mặt cầu (S) là:",
          "options": [
            "x<sup>2</sup> + (y + 3)<sup>2</sup> + z<sup>2</sup> = 4.",
            "x<sup>2</sup> + (y − 3)<sup>2</sup> + z<sup>2</sup> = 4.",
            "(x − 3)<sup>2</sup> + y<sup>2</sup> + z<sup>2</sup> = 4.",
            "x<sup>2</sup> + (y − 3)<sup>2</sup> + z<sup>2</sup> = 16."
          ],
          "answer": 1,
          "explanation": "Vì (S) tiếp xúc cả hai mặt phẳng song song cách nhau 4 nên bán kính R = 4 / 2 = 2 và tâm I(0; b; 0) ∈ Oy cách đều (P) và (Q): |−b − 3| / 3 = |−b + 9| / 3 = 2 ⇔ b = 3 ⇒ I(0; 3; 0). Phương trình: x<sup>2</sup> + (y − 3)<sup>2</sup> + z<sup>2</sup> = 4."
        }
      ]
    },
    {
      "unitId": "P15-U-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Hàm phân thức bậc nhất trên bậc nhất",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số phân thức y = (2x + 1) / (x − 1) có đồ thị (C).</p>",
      "questions": [
        {
          "id": "VACT27-P15-079",
          "number": 79,
          "difficulty": 1,
          "prompt": "Tâm đối xứng I (giao điểm của đường tiệm cận đứng và đường tiệm cận ngang) của đồ thị (C) có tọa độ là:",
          "options": [
            "I(1; 2).",
            "I(2; 1).",
            "I(−1; 2).",
            "I(1; −1)."
          ],
          "answer": 0,
          "explanation": "Đồ thị có tiệm cận đứng x = 1 và tiệm cận ngang y = 2 ⇒ tâm đối xứng là giao điểm I(1; 2)."
        },
        {
          "id": "VACT27-P15-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Tổng giữa giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn [2; 4] bằng:",
          "options": [
            "6.",
            "7.",
            "8.",
            "10."
          ],
          "answer": 2,
          "explanation": "Đạo hàm y' = (−2 − 1) / (x − 1)<sup>2</sup> = −3 / (x − 1)<sup>2</sup> < 0 trên [2; 4] nên hàm số nghịch biến liên tục trên [2; 4]. Do đó Max = y(2) = 5 và Min = y(4) = 9/3 = 3 ⇒ Max + Min = 8."
        },
        {
          "id": "VACT27-P15-081",
          "number": 81,
          "difficulty": 3,
          "prompt": "Trên đồ thị (C) có tất cả bao nhiêu điểm M(x; y) mà cả hoành độ x và tung độ y đều là <strong>số nguyên</strong>?",
          "options": [
            "2.",
            "4.",
            "6.",
            "8."
          ],
          "answer": 1,
          "explanation": "Viết lại y = 2 + 3 / (x − 1). Với x ∈ ℤ, để y ∈ ℤ thì (x − 1) phải là ước nguyên của 3 ⇒ x − 1 ∈ {−3; −1; 1; 3} ⇒ x ∈ {−2; 0; 2; 4}. Có đúng 4 điểm tọa độ nguyên là (−2; 1), (0; −1), (2; 5) và (4; 3)."
        }
      ]
    },
    {
      "unitId": "P15-U-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp - Xác suất toàn phần & Công thức Bayes",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Trên một dây chuyền sản xuất vi mạch, tỉ lệ vi mạch bị lỗi kỹ thuật chiếm 5%. Hệ thống cảm biến quang học tự động kiểm tra từng sản phẩm có khả năng phát hiện đúng 92% số vi mạch bị lỗi (báo cảnh báo đỏ), nhưng đồng thời cũng báo nhầm cảnh báo đỏ đối với 4% số vi mạch đạt chuẩn.</p>",
      "questions": [
        {
          "id": "VACT27-P15-082",
          "number": 82,
          "difficulty": 2,
          "prompt": "Chọn ngẫu nhiên một vi mạch đi qua cảm biến quang học. Xác suất để vi mạch đó bị hệ thống <strong>báo cảnh báo đỏ</strong> bằng:",
          "options": [
            "4,6%.",
            "8,4%.",
            "9,0%.",
            "9,6%."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức xác suất toàn phần: P(Đỏ) = 0,05 × 0,92 + 0,95 × 0,04 = 0,046 + 0,038 = 0,084 = 8,4%."
        },
        {
          "id": "VACT27-P15-083",
          "number": 83,
          "difficulty": 3,
          "prompt": "Biết rằng một vi mạch vừa bị cảm biến báo cảnh báo đỏ, xác suất để vi mạch đó <strong>thực sự bị lỗi kỹ thuật</strong> bằng:",
          "options": [
            "19 / 42.",
            "23 / 42.",
            "25 / 42.",
            "46 / 95."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức Bayes: P(Lỗi | Đỏ) = (0,05 × 0,92) / 0,084 = 0,046 / 0,084 = 46 / 84 = 23 / 42 (≈ 54,8%)."
        },
        {
          "id": "VACT27-P15-084",
          "number": 84,
          "difficulty": 2,
          "prompt": "Một khay kiểm tra chứa 10 vi mạch gồm 8 vi mạch đạt chuẩn và 2 vi mạch bị lỗi. Kỹ thuật viên chọn ngẫu nhiên đồng thời 3 vi mạch từ khay. Xác suất để chọn được <strong>đúng 1 vi mạch bị lỗi</strong> bằng:",
          "options": [
            "7 / 15.",
            "8 / 15.",
            "7 / 30.",
            "14 / 45."
          ],
          "answer": 0,
          "explanation": "Tổng số cách chọn 3 vi mạch từ 10 vi mạch là C(10, 3) = 120. Số cách chọn đúng 1 vi mạch lỗi và 2 vi mạch đạt chuẩn là C(2, 1)·C(8, 2) = 2 × 28 = 56. Xác suất = 56 / 120 = 7 / 15."
        }
      ]
    },
    {
      "unitId": "P15-U-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Đường Parabol",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Trong mặt phẳng tọa độ Oxy, cho đường parabol (P) có phương trình chính tắc y<sup>2</sup> = 8x với tiêu điểm F và đường chuẩn Δ.</p>",
      "questions": [
        {
          "id": "VACT27-P15-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Tọa độ tiêu điểm F và phương trình đường chuẩn Δ của parabol (P) lần lượt là:",
          "options": [
            "F(2; 0) và Δ: x = −2.",
            "F(4; 0) và Δ: x = −4.",
            "F(2; 0) và Δ: x = 2.",
            "F(0; 2) và Δ: y = −2."
          ],
          "answer": 0,
          "explanation": "Từ y<sup>2</sup> = 2px = 8x suy ra p = 4 ⇒ p/2 = 2. Do đó tiêu điểm là F(2; 0) và đường chuẩn Δ: x = −2."
        },
        {
          "id": "VACT27-P15-086",
          "number": 86,
          "difficulty": 2,
          "prompt": "Gọi M(x<sub>0</sub>; y<sub>0</sub>) là điểm thuộc parabol (P) có tung độ dương (y<sub>0</sub> > 0) sao cho khoảng cách MF = 10. Giá trị của tổng x<sub>0</sub> + y<sub>0</sub> bằng:",
          "options": [
            "12.",
            "14.",
            "16.",
            "18."
          ],
          "answer": 2,
          "explanation": "Theo bán kính qua tiêu của parabol: MF = x<sub>0</sub> + p/2 = x<sub>0</sub> + 2 = 10 ⇒ x<sub>0</sub> = 8. Thay vào y<sub>0</sub><sup>2</sup> = 8x<sub>0</sub> = 64 và y<sub>0</sub> > 0 ⇒ y<sub>0</sub> = 8. Vậy x<sub>0</sub> + y<sub>0</sub> = 8 + 8 = 16."
        },
        {
          "id": "VACT27-P15-087",
          "number": 87,
          "difficulty": 2,
          "prompt": "Đường thẳng đi qua tiêu điểm F và vuông góc với trục Ox cắt parabol (P) tại hai điểm phân biệt A và B. Diện tích của tam giác OAB bằng:",
          "options": [
            "4.",
            "8.",
            "12.",
            "16."
          ],
          "answer": 1,
          "explanation": "Đường thẳng qua F(2; 0) vuông góc Ox là x = 2 ⇒ y<sup>2</sup> = 16 ⇒ y = ±4 ⇒ A(2; 4), B(2; −4) nên AB = 8. Chiều cao từ O(0; 0) đến AB là OF = 2 ⇒ S<sub>OAB</sub> = (1/2)·OF·AB = (1/2)·2·8 = 8."
        }
      ]
    },
    {
      "unitId": "P15-U-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Hình nón tròn xoay & Hình nón cụt",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho một hình nón tròn xoay có bán kính đáy r = 6 cm và chiều cao h = 8 cm.</p>",
      "questions": [
        {
          "id": "VACT27-P15-088",
          "number": 88,
          "difficulty": 1,
          "prompt": "Diện tích xung quanh (S<sub>xq</sub>) của hình nón trên bằng:",
          "options": [
            "48π cm<sup>2</sup>.",
            "60π cm<sup>2</sup>.",
            "80π cm<sup>2</sup>.",
            "96π cm<sup>2</sup>."
          ],
          "answer": 1,
          "explanation": "Độ dài đường sinh l = √(r<sup>2</sup> + h<sup>2</sup>) = √(6<sup>2</sup> + 8<sup>2</sup>) = 10 cm. Diện tích xung quanh S<sub>xq</sub> = πrl = π·6·10 = 60π cm<sup>2</sup>."
        },
        {
          "id": "VACT27-P15-089",
          "number": 89,
          "difficulty": 1,
          "prompt": "Thể tích của khối nón trên bằng:",
          "options": [
            "48π cm<sup>3</sup>.",
            "72π cm<sup>3</sup>.",
            "96π cm<sup>3</sup>.",
            "288π cm<sup>3</sup>."
          ],
          "answer": 2,
          "explanation": "Thể tích khối nón V = (1/3)πr<sup>2</sup>h = (1/3)π·6<sup>2</sup>·8 = 96π cm<sup>3</sup>."
        },
        {
          "id": "VACT27-P15-090",
          "number": 90,
          "difficulty": 3,
          "prompt": "Cắt khối nón trên bởi một mặt phẳng song song với đáy và đi qua <strong>trung điểm của trục chiều cao</strong>, ta thu được một khối nón nhỏ ở phía trên và một khối nón cụt ở phía dưới. Thể tích của <strong>khối nón cụt</strong> bằng:",
          "options": [
            "48π cm<sup>3</sup>.",
            "72π cm<sup>3</sup>.",
            "84π cm<sup>3</sup>.",
            "88π cm<sup>3</sup>."
          ],
          "answer": 2,
          "explanation": "Khối nón nhỏ ở trên đồng dạng với khối nón lớn theo tỉ số k = 1/2 ⇒ V<sub>nhỏ</sub> = (1/2)<sup>3</sup>·V = (1/8)·96π = 12π cm<sup>3</sup>. Thể tích khối nón cụt ở dưới là V<sub>cụt</sub> = 96π − 12π = 84π cm<sup>3</sup>."
        }
      ]
    },
    {
      "unitId": "P15-U-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Sắp xếp dãy vị trí",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Một phòng trưng bày bảo tàng bố trí 6 hiện vật cổ <strong>T, V, W, X, Y, Z</strong> vào 6 tủ kính xếp thành một hàng ngang đánh số từ <strong>Tủ 1</strong> (ngoài cùng bên trái) đến <strong>Tủ 6</strong> (ngoài cùng bên phải), mỗi tủ chứa đúng 1 hiện vật. Việc sắp xếp phải thỏa mãn đủ 6 điều kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li>Hiện vật <strong>W</strong> phải đặt ngay bên phải hiện vật <strong>V</strong> (số tủ của W lớn hơn số tủ của V đúng 1).</li><li>Hiện vật <strong>X</strong> phải đặt ở bên trái hiện vật <strong>Y</strong>.</li><li>Hiện vật <strong>Z</strong> chỉ được đặt ở <strong>Tủ 2</strong> hoặc <strong>Tủ 5</strong>.</li><li>Hiện vật <strong>T</strong> phải đặt ở bên trái hiện vật <strong>V</strong>.</li><li>Hiện vật <strong>Y</strong> phải đặt ở bên phải hiện vật <strong>W</strong>.</li><li>Hiện vật <strong>X</strong> không được đặt ở <strong>Tủ 1</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P15-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Thứ tự trưng bày từ Tủ 1 đến Tủ 6 nào dưới đây là <strong>hợp lệ</strong>?",
          "options": [
            "T, Z, V, W, X, Y.",
            "X, Z, T, V, W, Y.",
            "T, V, X, W, Z, Y.",
            "T, V, W, Z, Y, X."
          ],
          "answer": 0,
          "explanation": "Kiểm tra các thứ tự: X–Z–T–V–W–Y sai vì X ở Tủ 1 (bị cấm); T–V–X–W–Z–Y sai vì W không đứng ngay bên phải V; T–V–W–Z–Y–X sai vì X ở bên phải Y. Thứ tự T, Z, V, W, X, Y thỏa mãn đủ 6 quy tắc."
        },
        {
          "id": "VACT27-P15-092",
          "number": 92,
          "difficulty": 3,
          "prompt": "Cặp hiện vật nào sau đây <strong>bắt buộc luôn phải nằm cố định</strong> lần lượt tại <strong>Tủ 1</strong> và <strong>Tủ 6</strong> trong mọi cách sắp xếp hợp lệ?",
          "options": [
            "Tủ 1 là T và Tủ 6 là Y.",
            "Tủ 1 là T và Tủ 6 là Z.",
            "Tủ 1 là V và Tủ 6 là Y.",
            "Tủ 1 là Z và Tủ 6 là Y."
          ],
          "answer": 0,
          "explanation": "Xét Tủ 1: V đứng sau T ⇒ V ≠ 1; W ngay sau V ⇒ W ≠ 1; Y sau W ⇒ Y ≠ 1; Z chỉ ở Tủ 2 hoặc 5 ⇒ Z ≠ 1; X bị cấm ở Tủ 1 ⇒ duy nhất T bắt buộc ở Tủ 1. Xét Tủ 6: T < V < W < Y ⇒ T, V, W đều ≠ 6; X < Y ⇒ X ≠ 6; Z chỉ ở Tủ 2 hoặc 5 ⇒ Z ≠ 6 ⇒ duy nhất Y bắt buộc ở Tủ 6."
        },
        {
          "id": "VACT27-P15-093",
          "number": 93,
          "difficulty": 3,
          "prompt": "Nếu hiện vật <strong>W</strong> được đặt ở <strong>Tủ 5</strong> thì hiện vật nào sau đây <strong>bắt buộc</strong> phải đặt ở <strong>Tủ 3</strong>?",
          "options": [
            "T.",
            "V.",
            "X.",
            "Z."
          ],
          "answer": 2,
          "explanation": "Khi W ở Tủ 5: ta đã biết T luôn ở Tủ 1 và Y luôn ở Tủ 6. Vì W ngay bên phải V nên V bắt buộc ở Tủ 4. Vì Z chỉ được ở Tủ 2 hoặc Tủ 5 mà Tủ 5 đã là W nên Z bắt buộc ở Tủ 2. Vậy vị trí duy nhất còn lại là Tủ 3 bắt buộc phải thuộc về X (thứ tự duy nhất: T, Z, X, V, W, Y)."
        }
      ]
    },
    {
      "unitId": "P15-U-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Lựa chọn học phần có điều kiện",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Một sinh viên năm nhất phải đăng ký đúng 4 học phần tự chọn từ 4 học phần Kỹ thuật (<strong>E, F, G, H</strong>) và 3 học phần Xã hội (<strong>K, L, M</strong>). Kế hoạch đăng ký phải tuân thủ đầy đủ 6 quy tắc sau:</p><ul class='list-disc pl-5 space-y-1'><li>Phải chọn ít nhất 2 học phần Kỹ thuật và ít nhất 1 học phần Xã hội.</li><li><strong>E</strong> và <strong>F</strong> hoặc cùng được chọn, hoặc cùng không được chọn.</li><li><strong>G</strong> và <strong>K</strong> không thể cùng được chọn.</li><li>Nếu chọn <strong>L</strong> thì bắt buộc phải chọn <strong>H</strong>.</li><li><strong>K</strong> và <strong>L</strong> không thể cùng được chọn.</li><li>Phải chọn ít nhất một trong hai học phần <strong>K</strong> hoặc <strong>M</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P15-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Danh sách 4 học phần nào dưới đây là kế hoạch đăng ký <strong>hợp lệ</strong>?",
          "options": [
            "E, F, G, M.",
            "E, F, G, K.",
            "E, F, K, L.",
            "G, H, K, M."
          ],
          "answer": 0,
          "explanation": "Kiểm tra: {E, F, G, K} sai vì chọn cả G và K; {E, F, K, L} sai vì chọn cả K và L (và chọn L mà không có H); {G, H, K, M} sai vì chọn cả G và K. Chỉ có {E, F, G, M} thỏa mãn đủ 6 quy tắc."
        },
        {
          "id": "VACT27-P15-095",
          "number": 95,
          "difficulty": 3,
          "prompt": "Nếu sinh viên đó <strong>không chọn học phần M</strong> thì bốn học phần sinh viên đó <strong>bắt buộc</strong> phải đăng ký là:",
          "options": [
            "E, F, H và K.",
            "E, F, G và K.",
            "E, F, H và L.",
            "G, H, K và L."
          ],
          "answer": 0,
          "explanation": "Vì không chọn M ⇒ bắt buộc phải chọn K (quy tắc 6). Do chọn K ⇒ không được chọn G (quy tắc 3) và không được chọn L (quy tắc 5). Sau khi loại M, G, L thì cả 7 môn chỉ còn đúng 4 học phần là {E, F, H, K} — buộc phải chọn toàn bộ 4 học phần này."
        },
        {
          "id": "VACT27-P15-096",
          "number": 96,
          "difficulty": 4,
          "prompt": "Nếu sinh viên chọn cả hai học phần <strong>G</strong> và <strong>L</strong> thì hai học phần còn lại trong kế hoạch đăng ký <strong>bắt buộc</strong> phải là:",
          "options": [
            "E và F.",
            "H và K.",
            "H và M.",
            "F và H."
          ],
          "answer": 2,
          "explanation": "Vì chọn L ⇒ bắt buộc chọn H (quy tắc 4) và loại K (quy tắc 5). Vì không chọn K ⇒ bắt buộc chọn M (quy tắc 6). Như vậy 4 học phần đã được xác định duy nhất là {G, H, L, M} ⇒ hai học phần còn lại bắt buộc là H và M."
        }
      ]
    },
    {
      "unitId": "P15-U-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Thị trường xe điện hóa & Giảm phát thải CO₂",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Biểu đồ đường dưới đây thống kê doanh số bán ra hằng năm (đơn vị: nghìn xe) của hai dòng xe điện hóa là <strong>ô tô thuần điện (BEV)</strong> và <strong>ô tô lai xăng–điện (HEV)</strong> tại thị trường Z trong giai đoạn 2021–2025.</p><div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><div class=\"text-xs sm:text-sm font-bold text-slate-700 mb-2 text-center\">Biểu đồ doanh số ô tô thuần điện (BEV) và ô tô lai xăng–điện (HEV) tại thị trường Z giai đoạn 2021–2025 (nghìn xe)</div><svg viewBox=\"0 0 440 250\" class=\"w-full max-w-[440px] mx-auto block\" role=\"img\" aria-label=\"Biểu đồ đường doanh số xe thuần điện BEV và xe lai HEV từ 2021 đến 2025\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"52\" y1=\"175.3\" x2=\"416\" y2=\"175.3\"/><line x1=\"52\" y1=\"148.7\" x2=\"416\" y2=\"148.7\"/><line x1=\"52\" y1=\"122.0\" x2=\"416\" y2=\"122.0\"/><line x1=\"52\" y1=\"95.3\" x2=\"416\" y2=\"95.3\"/><line x1=\"52\" y1=\"68.7\" x2=\"416\" y2=\"68.7\"/><line x1=\"52\" y1=\"42.0\" x2=\"416\" y2=\"42.0\"/><line x1=\"76\" y1=\"42\" x2=\"76\" y2=\"202\"/><line x1=\"154\" y1=\"42\" x2=\"154\" y2=\"202\"/><line x1=\"232\" y1=\"42\" x2=\"232\" y2=\"202\"/><line x1=\"310\" y1=\"42\" x2=\"310\" y2=\"202\"/><line x1=\"388\" y1=\"42\" x2=\"388\" y2=\"202\"/></g><line x1=\"52\" y1=\"202\" x2=\"416\" y2=\"202\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"52\" y1=\"36\" x2=\"52\" y2=\"202\" stroke=\"#334155\" stroke-width=\"1.4\"/><g font-family=\"system-ui, sans-serif\" font-size=\"10\" fill=\"#475569\"><text x=\"46\" y=\"205.5\" text-anchor=\"end\">0</text><text x=\"46\" y=\"178.8\" text-anchor=\"end\">20</text><text x=\"46\" y=\"152.2\" text-anchor=\"end\">40</text><text x=\"46\" y=\"125.5\" text-anchor=\"end\">60</text><text x=\"46\" y=\"98.8\" text-anchor=\"end\">80</text><text x=\"46\" y=\"72.2\" text-anchor=\"end\">100</text><text x=\"46\" y=\"45.5\" text-anchor=\"end\">120</text><text x=\"12\" y=\"29\" font-weight=\"700\" fill=\"#1E3A8A\">Nghìn xe</text></g><polyline points=\"76,186.0 154,170.0 232,142.0 310,98.0 388,58.0\" fill=\"none\" stroke=\"#2563EB\" stroke-width=\"2.6\"/><polyline points=\"76,178.0 154,167.3 232,155.3 310,146.0 388,132.7\" fill=\"none\" stroke=\"#EA580C\" stroke-width=\"2.6\"/><g font-family=\"system-ui, sans-serif\"><circle cx=\"76\" cy=\"186.0\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#2563EB\" stroke-width=\"2.5\"/><text x=\"76\" y=\"201.0\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1D4ED8\">12</text><circle cx=\"76\" cy=\"178.0\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2.5\"/><text x=\"76\" y=\"169.0\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#C2410C\">18</text><text x=\"76\" y=\"220\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2021</text><circle cx=\"154\" cy=\"170.0\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#2563EB\" stroke-width=\"2.5\"/><text x=\"154\" y=\"185.0\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1D4ED8\">24</text><circle cx=\"154\" cy=\"167.3\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2.5\"/><text x=\"154\" y=\"158.3\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#C2410C\">26</text><text x=\"154\" y=\"220\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2022</text><circle cx=\"232\" cy=\"142.0\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#2563EB\" stroke-width=\"2.5\"/><text x=\"232\" y=\"133.0\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1D4ED8\">45</text><circle cx=\"232\" cy=\"155.3\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2.5\"/><text x=\"232\" y=\"170.3\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#C2410C\">35</text><text x=\"232\" y=\"220\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2023</text><circle cx=\"310\" cy=\"98.0\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#2563EB\" stroke-width=\"2.5\"/><text x=\"310\" y=\"89.0\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1D4ED8\">78</text><circle cx=\"310\" cy=\"146.0\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2.5\"/><text x=\"310\" y=\"161.0\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#C2410C\">42</text><text x=\"310\" y=\"220\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2024</text><circle cx=\"388\" cy=\"58.0\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#2563EB\" stroke-width=\"2.5\"/><text x=\"388\" y=\"49.0\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1D4ED8\">108</text><circle cx=\"388\" cy=\"132.7\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2.5\"/><text x=\"388\" y=\"147.7\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#C2410C\">52</text><text x=\"388\" y=\"220\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2025</text></g><g font-family=\"system-ui, sans-serif\" font-size=\"10.5\" fill=\"#334155\"><line x1=\"88\" y1=\"238\" x2=\"108\" y2=\"238\" stroke=\"#2563EB\" stroke-width=\"2.6\"/><circle cx=\"98\" cy=\"238\" r=\"3.2\" fill=\"#FFFFFF\" stroke=\"#2563EB\" stroke-width=\"2\"/><text x=\"114\" y=\"242\">Xe thuần điện (BEV)</text><line x1=\"242\" y1=\"238\" x2=\"262\" y2=\"238\" stroke=\"#EA580C\" stroke-width=\"2.6\"/><circle cx=\"252\" cy=\"238\" r=\"3.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2\"/><text x=\"268\" y=\"242\">Xe lai xăng–điện (HEV)</text></g></svg></div>",
      "questions": [
        {
          "id": "VACT27-P15-097",
          "number": 97,
          "difficulty": 1,
          "prompt": "Tổng doanh số xe điện hóa (gồm cả BEV và HEV) tại thị trường Z năm 2025 tăng bao nhiêu phần trăm so với năm 2023?",
          "options": [
            "75,0%.",
            "87,5%.",
            "100,0%.",
            "120,0%."
          ],
          "answer": 2,
          "explanation": "Tổng doanh số năm 2023 = 45 + 35 = 80 nghìn xe. Tổng doanh số năm 2025 = 108 + 52 = 160 nghìn xe. Tỉ lệ tăng = (160 − 80) / 80 × 100% = 100,0% (tăng đúng gấp đôi)."
        },
        {
          "id": "VACT27-P15-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "Tỉ trọng của dòng <strong>ô tô thuần điện (BEV)</strong> trong tổng doanh số xe điện hóa năm 2025 đã tăng thêm bao nhiêu điểm phần trăm so với năm 2021?",
          "options": [
            "20,0 điểm phần trăm.",
            "25,0 điểm phần trăm.",
            "27,5 điểm phần trăm.",
            "32,5 điểm phần trăm."
          ],
          "answer": 2,
          "explanation": "Năm 2021: tổng = 12 + 18 = 30 nghìn xe ⇒ tỉ trọng BEV = 12 / 30 = 40,0%. Năm 2025: tổng = 108 + 52 = 160 nghìn xe ⇒ tỉ trọng BEV = 108 / 160 = 67,5%. Mức tăng = 67,5% − 40,0% = 27,5 điểm phần trăm."
        },
        {
          "id": "VACT27-P15-099",
          "number": 99,
          "difficulty": 2,
          "prompt": "Giả sử trung bình mỗi năm vận hành, 1 chiếc xe thuần điện (BEV) giúp cắt giảm <strong>2,5 tấn CO<sub>2</sub></strong> và 1 chiếc xe lai (HEV) giúp cắt giảm <strong>1,0 tấn CO<sub>2</sub></strong> so với xe xăng truyền thống. Toàn bộ lượng xe điện hóa bán ra riêng trong năm 2025 giúp cắt giảm bao nhiêu nghìn tấn CO<sub>2</sub> mỗi năm?",
          "options": [
            "270 nghìn tấn.",
            "304 nghìn tấn.",
            "322 nghìn tấn.",
            "350 nghìn tấn."
          ],
          "answer": 2,
          "explanation": "Tổng lượng CO<sub>2</sub> cắt giảm = 108 × 2,5 + 52 × 1,0 = 270 + 52 = 322 nghìn tấn CO<sub>2</sub> mỗi năm."
        }
      ]
    },
    {
      "unitId": "P15-U-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Thống kê mẫu ghép nhóm",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Thống kê sản lượng điện năng tiêu thụ trong một tháng (đơn vị: kWh) của 80 hộ gia đình tại khu dân cư T cho kết quả như bảng phân bố tần số ghép nhóm dưới đây:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng phân bố điện năng tiêu thụ trong tháng (kWh) của 80 hộ gia đình tại khu dân cư T</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Điện năng tiêu thụ (kWh)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Số hộ gia đình (tần số f)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[100; 150)</td><td class=\"py-2 px-2.5 sm:px-3\">8</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[150; 200)</td><td class=\"py-2 px-2.5 sm:px-3\">16</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[200; 250)</td><td class=\"py-2 px-2.5 sm:px-3\">28</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[250; 300)</td><td class=\"py-2 px-2.5 sm:px-3\">20</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[300; 350)</td><td class=\"py-2 px-2.5 sm:px-3\">8</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P15-100",
          "number": 100,
          "difficulty": 1,
          "prompt": "Điện năng tiêu thụ trung bình (x̄) ước lượng của mỗi hộ gia đình trong tháng bằng:",
          "options": [
            "220,0 kWh.",
            "225,0 kWh.",
            "227,5 kWh.",
            "230,0 kWh."
          ],
          "answer": 2,
          "explanation": "Giá trị đại diện các nhóm là 125, 175, 225, 275, 325. Trung bình x̄ = (125·8 + 175·16 + 225·28 + 275·20 + 325·8) / 80 = (1.000 + 2.800 + 6.300 + 5.500 + 2.600) / 80 = 18.200 / 80 = 227,5 kWh."
        },
        {
          "id": "VACT27-P15-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Mốt (M<sub>o</sub>) của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "225,0 kWh.",
            "227,5 kWh.",
            "230,0 kWh.",
            "235,0 kWh."
          ],
          "answer": 2,
          "explanation": "Nhóm chứa mốt (tần số lớn nhất f<sub>m</sub> = 28) là [200; 250) với f<sub>m−1</sub> = 16, f<sub>m+1</sub> = 20, độ rộng h = 50. Công thức mốt: M<sub>o</sub> = 200 + [(28 − 16) / ((28 − 16) + (28 − 20))] × 50 = 200 + (12 / 20) × 50 = 230,0 kWh."
        },
        {
          "id": "VACT27-P15-102",
          "number": 102,
          "difficulty": 3,
          "prompt": "Khoảng tứ phân vị Δ<sub>Q</sub> = Q<sub>3</sub> − Q<sub>1</sub> của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "75,0 kWh.",
            "80,0 kWh.",
            "82,5 kWh.",
            "87,5 kWh."
          ],
          "answer": 2,
          "explanation": "Tần số tích lũy lần lượt là 8, 24, 52, 72, 80. Vị trí Q<sub>1</sub> = 80/4 = 20 thuộc [150; 200) ⇒ Q<sub>1</sub> = 150 + [(20 − 8)/16]×50 = 187,5 kWh. Vị trí Q<sub>3</sub> = 3·80/4 = 60 thuộc [250; 300) ⇒ Q<sub>3</sub> = 250 + [(60 − 52)/20]×50 = 270,0 kWh. Vậy Δ<sub>Q</sub> = 270,0 − 187,5 = 82,5 kWh."
        }
      ]
    },
    {
      "unitId": "P15-U-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Phản ứng Ester hóa tổng hợp Ethyl Acetate)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Trong phòng thí nghiệm hữu cơ, ethyl acetate (CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>, M = 88 g/mol) — một dung môi có mùi thơm hoa quả đặc trưng — được điều chế bằng phản ứng ester hóa thuận nghịch giữa acetic acid (CH<sub>3</sub>COOH, M = 60 g/mol) và ethanol (C<sub>2</sub>H<sub>5</sub>OH, M = 46 g/mol) có mặt H<sub>2</sub>SO<sub>4</sub> đặc làm xúc tác khi đun nóng:</p><p class='mb-2 text-center font-semibold'>CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH ⇌ CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O &nbsp;&nbsp; (H<sub>2</sub>SO<sub>4</sub> đặc, t°)</p><p>Học sinh tiến hành trộn <strong>18,0 gam CH<sub>3</sub>COOH</strong> với <strong>18,4 gam C<sub>2</sub>H<sub>5</sub>OH</strong>, thêm vài mL H<sub>2</sub>SO<sub>4</sub> đặc rồi đun hồi lưu ở nhiệt độ thích hợp. Sau khi tách chiết bằng dung dịch NaCl bão hòa và tinh chế, lượng ethyl acetate tinh khiết thu được là <strong>18,48 gam</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P15-103",
          "number": 103,
          "difficulty": 1,
          "prompt": "Trong phản ứng điều chế ethyl acetate trên, <strong>H<sub>2</sub>SO<sub>4</sub> đặc</strong> đóng đồng thời hai vai trò quan trọng nào?",
          "options": [
            "Chỉ nhằm hạ nhiệt độ sôi của hỗn hợp xuống dưới 0 °C.",
            "Vừa là chất tham gia chính tạo mùi thơm, vừa trung hòa toàn bộ acetic acid ban đầu.",
            "Ngăn cản hoàn toàn ethanol phản ứng với acetic acid.",
            "Vừa làm chất xúc tác tăng tốc độ đạt cân bằng, vừa hút nước sinh ra để kéo cân bằng chuyển dịch theo chiều thuận tạo thêm ester."
          ],
          "answer": 3,
          "explanation": "H<sub>2</sub>SO<sub>4</sub> đặc cung cấp ion H<sup>+</sup> xúc tác phản ứng và có tính háo nước mạnh nên hút bớt H<sub>2</sub>O sinh ra, theo nguyên lí Le Chatelier giúp đẩy cân bằng sang chiều thuận tăng hiệu suất ester."
        },
        {
          "id": "VACT27-P15-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Hiệu suất của phản ứng ester hóa trong thí nghiệm trên đạt bao nhiêu phần trăm?",
          "options": [
            "52,5%.",
            "60,0%.",
            "70,0%.",
            "75,0%."
          ],
          "answer": 2,
          "explanation": "Số mol ban đầu: n(CH<sub>3</sub>COOH) = 18,0 / 60 = 0,30 mol; n(C<sub>2</sub>H<sub>5</sub>OH) = 18,4 / 46 = 0,40 mol ⇒ hiệu suất tính theo chất hết trước là CH<sub>3</sub>COOH (0,30 mol). Số mol ester thu được: n(ester) = 18,48 / 88 = 0,21 mol ⇒ H = (0,21 / 0,30) × 100% = 70,0%."
        },
        {
          "id": "VACT27-P15-105",
          "number": 105,
          "difficulty": 2,
          "prompt": "Ở bước tách chiết sản phẩm sau phản ứng, tại sao người ta thường đổ hỗn hợp sản phẩm vào cốc chứa <strong>dung dịch NaCl bão hòa</strong>?",
          "options": [
            "Để chuyển toàn bộ ethyl acetate ngược trở lại thành acetic acid.",
            "Để NaCl phản ứng hóa học với ethyl acetate tạo ra kết tủa màu trắng.",
            "Làm giảm độ tan của ester trong nước và tăng khối lượng riêng của lớp nước bên dưới, giúp ethyl acetate (nhẹ hơn và hầu như không tan) tách lớp rõ rệt nổi lên trên.",
            "Để hòa tan hoàn toàn ethyl acetate thành dung dịch đồng nhất duy nhất."
          ],
          "answer": 2,
          "explanation": "Dung dịch NaCl bão hòa làm tăng tỉ trọng pha nước và gây hiệu ứng 'muối kết' (giảm độ tan của ester trong nước), khiến lớp chất lỏng ethyl acetate nhẹ hơn tách hẳn nổi lên phía trên để dễ dàng chiết lấy."
        }
      ]
    },
    {
      "unitId": "P15-U-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Sóng cơ học ngang trên sợi dây)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Một sóng cơ hình sin lan truyền theo chiều dương trục Ox trên một sợi dây đàn hồi rất dài với tần số không đổi <strong>f = 5 Hz</strong>. Hình dưới đây ghi lại hình ảnh sợi dây (đồ thị li độ dao động y theo tọa độ không gian x) tại thời điểm t = 0:</p><div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><div class=\"text-xs sm:text-sm font-bold text-slate-700 mb-2 text-center\">Hình dạng sợi dây đàn hồi có sóng ngang truyền theo chiều dương Ox tại thời điểm t = 0</div><svg viewBox=\"0 0 385 228\" class=\"w-full max-w-[385px] mx-auto block\" role=\"img\" aria-label=\"Đồ thị sóng ngang y(x) biên độ 4 cm và bước sóng 40 cm\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"54\" y1=\"190\" x2=\"356\" y2=\"190\"/><line x1=\"54\" y1=\"154\" x2=\"356\" y2=\"154\"/><line x1=\"54\" y1=\"82\" x2=\"356\" y2=\"82\"/><line x1=\"54\" y1=\"46\" x2=\"356\" y2=\"46\"/><line x1=\"96.0\" y1=\"36\" x2=\"96.0\" y2=\"200\"/><line x1=\"138.0\" y1=\"36\" x2=\"138.0\" y2=\"200\"/><line x1=\"180.0\" y1=\"36\" x2=\"180.0\" y2=\"200\"/><line x1=\"222.0\" y1=\"36\" x2=\"222.0\" y2=\"200\"/><line x1=\"264.0\" y1=\"36\" x2=\"264.0\" y2=\"200\"/><line x1=\"306.0\" y1=\"36\" x2=\"306.0\" y2=\"200\"/><line x1=\"348.0\" y1=\"36\" x2=\"348.0\" y2=\"200\"/></g><line x1=\"40\" y1=\"118\" x2=\"368\" y2=\"118\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"368,118 360,114 360,122\" fill=\"#334155\"/><line x1=\"54\" y1=\"208\" x2=\"54\" y2=\"20\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"54,20 50,28 58,28\" fill=\"#334155\"/><line x1=\"54\" y1=\"46\" x2=\"264.0\" y2=\"46\" stroke=\"#94A3B8\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"54\" y1=\"190\" x2=\"180.0\" y2=\"190\" stroke=\"#94A3B8\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><path d=\"M 54.0,118.0 L 56.1,112.4 L 58.2,106.7 L 60.3,101.2 L 62.4,95.8 L 64.5,90.4 L 66.6,85.3 L 68.7,80.4 L 70.8,75.7 L 72.9,71.2 L 75.0,67.1 L 77.1,63.3 L 79.2,59.8 L 81.3,56.6 L 83.4,53.8 L 85.5,51.5 L 87.6,49.5 L 89.7,48.0 L 91.8,46.9 L 93.9,46.2 L 96.0,46.0 L 98.1,46.2 L 100.2,46.9 L 102.3,48.0 L 104.4,49.5 L 106.5,51.5 L 108.6,53.8 L 110.7,56.6 L 112.8,59.8 L 114.9,63.3 L 117.0,67.1 L 119.1,71.2 L 121.2,75.7 L 123.3,80.4 L 125.4,85.3 L 127.5,90.4 L 129.6,95.8 L 131.7,101.2 L 133.8,106.7 L 135.9,112.4 L 138.0,118.0 L 140.1,123.6 L 142.2,129.3 L 144.3,134.8 L 146.4,140.2 L 148.5,145.6 L 150.6,150.7 L 152.7,155.6 L 154.8,160.3 L 156.9,164.8 L 159.0,168.9 L 161.1,172.7 L 163.2,176.2 L 165.3,179.4 L 167.4,182.2 L 169.5,184.5 L 171.6,186.5 L 173.7,188.0 L 175.8,189.1 L 177.9,189.8 L 180.0,190.0 L 182.1,189.8 L 184.2,189.1 L 186.3,188.0 L 188.4,186.5 L 190.5,184.5 L 192.6,182.2 L 194.7,179.4 L 196.8,176.2 L 198.9,172.7 L 201.0,168.9 L 203.1,164.8 L 205.2,160.3 L 207.3,155.6 L 209.4,150.7 L 211.5,145.6 L 213.6,140.2 L 215.7,134.8 L 217.8,129.3 L 219.9,123.6 L 222.0,118.0 L 224.1,112.4 L 226.2,106.7 L 228.3,101.2 L 230.4,95.8 L 232.5,90.4 L 234.6,85.3 L 236.7,80.4 L 238.8,75.7 L 240.9,71.2 L 243.0,67.1 L 245.1,63.3 L 247.2,59.8 L 249.3,56.6 L 251.4,53.8 L 253.5,51.5 L 255.6,49.5 L 257.7,48.0 L 259.8,46.9 L 261.9,46.2 L 264.0,46.0 L 266.1,46.2 L 268.2,46.9 L 270.3,48.0 L 272.4,49.5 L 274.5,51.5 L 276.6,53.8 L 278.7,56.6 L 280.8,59.8 L 282.9,63.3 L 285.0,67.1 L 287.1,71.2 L 289.2,75.7 L 291.3,80.4 L 293.4,85.3 L 295.5,90.4 L 297.6,95.8 L 299.7,101.2 L 301.8,106.7 L 303.9,112.4 L 306.0,118.0 L 308.1,123.6 L 310.2,129.3 L 312.3,134.8 L 314.4,140.2 L 316.5,145.6 L 318.6,150.7 L 320.7,155.6 L 322.8,160.3 L 324.9,164.8 L 327.0,168.9 L 329.1,172.7 L 331.2,176.2 L 333.3,179.4 L 335.4,182.2 L 337.5,184.5 L 339.6,186.5 L 341.7,188.0 L 343.8,189.1 L 345.9,189.8 L 348.0,190.0\" fill=\"none\" stroke=\"#1E3A8A\" stroke-width=\"2.6\"/><circle cx=\"96.0\" cy=\"46\" r=\"4.2\" fill=\"#DC2626\"/><circle cx=\"180.0\" cy=\"190\" r=\"4.2\" fill=\"#DC2626\"/><circle cx=\"222.0\" cy=\"118\" r=\"3.8\" fill=\"#059669\"/><circle cx=\"264.0\" cy=\"46\" r=\"4.2\" fill=\"#DC2626\"/><g font-family=\"system-ui, sans-serif\" font-size=\"10.5\" fill=\"#334155\"><text x=\"62\" y=\"28\" font-weight=\"700\">y (cm)</text><text x=\"358\" y=\"136\" font-weight=\"700\">x (cm)</text><text x=\"44\" y=\"132\">O</text><text x=\"47\" y=\"50\" text-anchor=\"end\" font-weight=\"700\">+4</text><text x=\"47\" y=\"86\" text-anchor=\"end\">+2</text><text x=\"47\" y=\"158\" text-anchor=\"end\">−2</text><text x=\"47\" y=\"194\" text-anchor=\"end\" font-weight=\"700\">−4</text><text x=\"96.0\" y=\"134\" text-anchor=\"middle\" font-weight=\"600\">10</text><text x=\"138.0\" y=\"134\" text-anchor=\"middle\" font-weight=\"600\">20</text><text x=\"180.0\" y=\"112\" text-anchor=\"middle\" font-weight=\"600\">30</text><text x=\"222.0\" y=\"134\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#047857\">40</text><text x=\"264.0\" y=\"134\" text-anchor=\"middle\" font-weight=\"600\">50</text><text x=\"306.0\" y=\"134\" text-anchor=\"middle\" font-weight=\"600\">60</text><text x=\"348.0\" y=\"112\" text-anchor=\"middle\" font-weight=\"600\">70</text><text x=\"96.0\" y=\"38\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#DC2626\">M</text><text x=\"180.0\" y=\"205\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#DC2626\">N</text><text x=\"264.0\" y=\"38\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#DC2626\">Q</text></g></svg></div>",
      "questions": [
        {
          "id": "VACT27-P15-106",
          "number": 106,
          "difficulty": 1,
          "prompt": "Từ đồ thị hình ảnh sợi dây tại t = 0, biên độ sóng A và bước sóng λ lần lượt bằng:",
          "options": [
            "A = 4 cm và λ = 40 cm.",
            "A = 8 cm và λ = 40 cm.",
            "A = 4 cm và λ = 20 cm.",
            "A = 4 cm và λ = 50 cm."
          ],
          "answer": 0,
          "explanation": "Đỉnh sóng đạt +4 cm và đáy sóng đạt −4 cm ⇒ biên độ A = 4 cm. Một chu kì không gian trọn vẹn kéo dài từ x = 0 đến x = 40 cm (hoặc giữa hai đỉnh sóng liên tiếp M ở 10 cm và Q ở 50 cm) ⇒ bước sóng λ = 40 cm."
        },
        {
          "id": "VACT27-P15-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Chu kì dao động T và tốc độ truyền sóng v trên sợi dây lần lượt bằng:",
          "options": [
            "T = 0,2 s và v = 2,0 m/s.",
            "T = 0,2 s và v = 4,0 m/s.",
            "T = 0,5 s và v = 2,0 m/s.",
            "T = 0,2 s và v = 0,8 m/s."
          ],
          "answer": 0,
          "explanation": "Chu kì T = 1 / f = 1 / 5 = 0,2 s. Đổi λ = 40 cm = 0,4 m ⇒ tốc độ truyền sóng v = λ·f = 0,4 × 5 = 2,0 m/s."
        },
        {
          "id": "VACT27-P15-108",
          "number": 108,
          "difficulty": 2,
          "prompt": "Xét hai phần tử dây tại <strong>M (x = 10 cm)</strong> và <strong>N (x = 30 cm)</strong> trên hình vẽ. Độ lệch pha dao động giữa M và N cùng tốc độ dao động cực đại (v<sub>max</sub>) của mỗi phần tử dây lần lượt là:",
          "options": [
            "Vuông pha (Δφ = π/2 rad) và v<sub>max</sub> = 20π cm/s.",
            "Ngược pha (Δφ = π rad) và v<sub>max</sub> = 20π cm/s.",
            "Cùng pha (Δφ = 2π rad) và v<sub>max</sub> = 40π cm/s.",
            "Ngược pha (Δφ = π rad) và v<sub>max</sub> = 40π cm/s."
          ],
          "answer": 3,
          "explanation": "Khoảng cách theo phương truyền sóng d = 30 − 10 = 20 cm = λ / 2 ⇒ độ lệch pha Δφ = 2πd / λ = π rad (M và N luôn dao động ngược pha nhau). Tần số góc ω = 2πf = 10π rad/s ⇒ tốc độ dao động cực đại của phần tử dây v<sub>max</sub> = ω·A = 10π × 4 = 40π cm/s."
        }
      ]
    },
    {
      "unitId": "P15-U-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Hoạt tính Enzyme tiêu hóa theo pH)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Enzyme là các chất xúc tác sinh học có bản chất chủ yếu là protein, giúp tăng mạnh tốc độ các phản ứng sinh hóa trong cơ thể ở nhiệt độ sinh lí. Do cấu trúc không gian của trung tâm hoạt động rất nhạy cảm với nồng độ ion H<sup>+</sup>, mỗi loại enzyme chỉ hoạt động tối ưu trong một khoảng pH đặc trưng; khi pH lệch quá xa giá trị tối ưu, cấu trúc không gian bị biến tính làm enzyme mất hoạt tính. Bảng dưới đây trình bày hoạt tính tương đối (%) của ba loại enzyme tiêu hóa chính ở người theo pH ở 37 °C:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng hoạt tính tương đối (%) của ba loại enzyme tiêu hóa ở người theo độ pH của môi trường (ở 37 °C)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Enzyme</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">pH = 2</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">pH = 5</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">pH = 7</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">pH = 8</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">pH = 10</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Pepsin (dạ dày)</td><td class=\"py-2 px-2.5 sm:px-3\">100%</td><td class=\"py-2 px-2.5 sm:px-3\">12%</td><td class=\"py-2 px-2.5 sm:px-3\">0%</td><td class=\"py-2 px-2.5 sm:px-3\">0%</td><td class=\"py-2 px-2.5 sm:px-3\">0%</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Amylase (nước bọt)</td><td class=\"py-2 px-2.5 sm:px-3\">0%</td><td class=\"py-2 px-2.5 sm:px-3\">40%</td><td class=\"py-2 px-2.5 sm:px-3\">100%</td><td class=\"py-2 px-2.5 sm:px-3\">45%</td><td class=\"py-2 px-2.5 sm:px-3\">0%</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Trypsin (ruột non)</td><td class=\"py-2 px-2.5 sm:px-3\">0%</td><td class=\"py-2 px-2.5 sm:px-3\">5%</td><td class=\"py-2 px-2.5 sm:px-3\">68%</td><td class=\"py-2 px-2.5 sm:px-3\">100%</td><td class=\"py-2 px-2.5 sm:px-3\">20%</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P15-109",
          "number": 109,
          "difficulty": 1,
          "prompt": "Từ bảng số liệu, giá trị pH tối ưu của <strong>Pepsin</strong>, <strong>Amylase nước bọt</strong> và <strong>Trypsin</strong> lần lượt là:",
          "options": [
            "pH = 2; pH = 7; pH = 8.",
            "pH = 7; pH = 2; pH = 8.",
            "pH = 2; pH = 8; pH = 10.",
            "pH = 5; pH = 7; pH = 10."
          ],
          "answer": 0,
          "explanation": "Hoạt tính đạt cực đại (100%) của Pepsin ở pH = 2 (môi trường acid mạnh dạ dày), Amylase nước bọt ở pH = 7 (trung tính khoang miệng) và Trypsin ở pH = 8 (kiềm nhẹ ruột non)."
        },
        {
          "id": "VACT27-P15-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Khi thức ăn trộn lẫn enzyme <strong>Amylase nước bọt</strong> được nuốt xuống dạ dày (nơi dịch vị chứa HCl có pH ≈ 2), điều gì xảy ra với hoạt động phân giải tinh bột của Amylase nước bọt?",
          "options": [
            "Amylase nước bọt tăng gấp đôi tốc độ phân giải tinh bột nhờ có HCl xúc tác.",
            "Amylase nước bọt tự chuyển hóa thành enzyme Pepsin để tiêu hóa protein.",
            "Hoạt tính của Amylase nước bọt giữ nguyên 100% ở mọi độ pH.",
            "Amylase nước bọt bị mất hoạt tính (hoạt tính giảm về 0%) do môi trường acid mạnh ở dạ dày làm biến đổi cấu trúc không gian trung tâm hoạt động."
          ],
          "answer": 3,
          "explanation": "Theo bảng số liệu, tại pH = 2 hoạt tính của Amylase nước bọt bằng 0% vì pH acid mạnh làm biến tính cấu trúc không gian của phân tử protein enzyme này."
        },
        {
          "id": "VACT27-P15-111",
          "number": 111,
          "difficulty": 2,
          "prompt": "Trong hệ tiêu hóa người, dịch tụy tiết vào tá tràng (đầu ruột non) rất giàu ion <strong>HCO<sub>3</sub><sup>−</sup></strong> có tính kiềm nhẹ. Vai trò sinh lí quan trọng nhất của HCO<sub>3</sub><sup>−</sup> đối với hoạt động của enzyme <strong>Trypsin</strong> là gì?",
          "options": [
            "Làm đông đặc toàn bộ thức ăn trước khi hấp thụ qua lông ruột.",
            "Thay thế hoàn toàn vai trò xúc tác của mọi enzyme tiêu hóa ở ruột non.",
            "Hạ pH của ruột non xuống pH = 2 để Trypsin và Pepsin hoạt động mạnh cùng lúc.",
            "Trung hòa lượng acid HCl từ dạ dày chuyển xuống và tạo môi trường kiềm nhẹ (pH ≈ 8) để Trypsin đạt hoạt tính tối ưu, đồng thời bất hoạt Pepsin."
          ],
          "answer": 3,
          "explanation": "Thức ăn từ dạ dày xuống ruột non mang theo acid (pH ≈ 2) khiến Trypsin không thể hoạt động (0%). Ion HCO<sub>3</sub><sup>−</sup> trung hòa acid, nâng pH lên khoảng 8 giúp Trypsin đạt 100% hoạt tính và dừng hoạt động của Pepsin."
        }
      ]
    },
    {
      "unitId": "P15-U-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Tây Nguyên - Cây công nghiệp lâu năm & Bảo vệ rừng)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Tây Nguyên là vùng chuyên canh cây công nghiệp lâu năm trọng điểm của cả nước, đứng đầu Việt Nam về diện tích và sản lượng cà phê (chiếm hơn 90% tổng sản lượng cà phê quốc gia), đồng thời phát triển mạnh hồ tiêu, cao su, chè và cây ăn quả giá trị cao như sầu riêng, bơ. Lợi thế tự nhiên nổi bật của vùng là các cao nguyên xếp tầng rộng lớn phủ lớp <strong>đất đỏ badan</strong> giàu dinh dưỡng, tầng phong hóa dày kết hợp khí hậu cận xích đạo có hai mùa mưa – khô phân hóa rõ rệt (mùa khô thuận lợi cho việc phơi sấy, thu hoạch và bảo quản nông sản).</p><p>Tuy nhiên, quá trình mở rộng diện tích cây trồng ồ ạt trong nhiều năm trước đã gây áp lực lớn lên tài nguyên rừng tự nhiên và nguồn nước ngầm mùa khô. Do mùa khô kéo dài từ 4 đến 5 tháng với độ bốc hơi cao, nhiều diện tích cà phê đối mặt tình trạng thiếu nước tưới nghiêm trọng vào những năm El Niño. Hiện nay, Tây Nguyên đang chuyển dịch mạnh sang canh tác nông nghiệp bền vững: trồng cây che bóng kết hợp tưới nước tiết kiệm nhỏ giọt, tái canh giống cà phê năng suất cao, đầu tư chế biến sâu (cà phê rang xay, hòa tan) gắn chỉ dẫn địa lí và khôi phục rừng đầu nguồn để giữ ẩm, điều tiết nguồn nước cho cả Tây Nguyên lẫn vùng hạ lưu Duyên hải Nam Trung Bộ và Đông Nam Bộ.</p>",
      "questions": [
        {
          "id": "VACT27-P15-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Theo đoạn 1, hai điều kiện tự nhiên nền tảng tạo lợi thế nổi bật cho vùng chuyên canh cà phê ở Tây Nguyên là gì?",
          "options": [
            "Địa hình đồng bằng châu thổ thấp phẳng và lượng mưa phân bố đều cả 12 tháng không có mùa khô.",
            "Các cao nguyên xếp tầng phủ đất đỏ badan màu mỡ giàu dinh dưỡng và khí hậu cận xích đạo có mùa mưa – khô phân hóa rõ rệt.",
            "Đất cát ven biển nghèo dinh dưỡng và hệ thống cảng nước sâu trải dài dọc biên giới.",
            "Đất phù sa ngập mặn ven biển và khí hậu ôn đới lạnh quanh năm."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu rõ hai lợi thế cốt lõi: cao nguyên xếp tầng phủ đất đỏ badan tầng dày màu mỡ và khí hậu cận xích đạo hai mùa mưa – khô rõ rệt (mùa khô rất thuận tiện phơi sấy, bảo quản)."
        },
        {
          "id": "VACT27-P15-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Thách thức tự nhiên lớn nhất vào mùa khô ở Tây Nguyên đối với cây công nghiệp lâu năm là gì?",
          "options": [
            "Tình trạng xâm nhập mặn từ Biển Đông tràn ngập các cao nguyên.",
            "Băng tuyết phủ dày kéo dài suốt 5 tháng làm đóng băng rễ cây cà phê.",
            "Lũ quét xảy ra liên tục trong suốt 5 tháng mùa khô.",
            "Mùa khô kéo dài 4–5 tháng, độ bốc hơi cao gây thiếu nước tưới nghiêm trọng và suy giảm mực nước ngầm, nhất là vào các năm El Niño."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 chỉ rõ mùa khô kéo dài 4–5 tháng với độ bốc hơi cao kết hợp khai thác nước ngầm khiến nhiều vùng cà phê thiếu nước tưới nghiêm trọng, đặc biệt trong những năm El Niño."
        },
        {
          "id": "VACT27-P15-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Theo đoạn 2, việc <strong>khôi phục và bảo vệ rừng đầu nguồn ở Tây Nguyên</strong> có ý nghĩa liên vùng quan trọng nào?",
          "options": [
            "Chỉ có ý nghĩa cung cấp gỗ nguyên liệu cho ngành xây dựng địa phương.",
            "Ngăn cản hoàn toàn dòng chảy của các con sông đổ về vùng hạ lưu.",
            "Làm giảm chất lượng hạt cà phê do che khuất ánh nắng mặt trời.",
            "Giúp giữ ẩm, bổ cập nước ngầm và điều tiết nguồn nước không chỉ cho Tây Nguyên mà còn cho vùng hạ lưu Duyên hải Nam Trung Bộ và Đông Nam Bộ."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 nêu rõ Tây Nguyên là thượng nguồn nhiều hệ thống sông lớn nên bảo vệ rừng đầu nguồn giúp giữ ẩm, điều tiết nguồn nước cho cả Tây Nguyên lẫn Duyên hải Nam Trung Bộ và Đông Nam Bộ."
        }
      ]
    },
    {
      "unitId": "P15-U-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Công cuộc Đổi mới từ 1986 & Hội nhập quốc tế)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Sau khi thống nhất đất nước năm 1975, do hậu quả nặng nề của nhiều thập kỷ chiến tranh, chính sách bao vây cấm vận từ bên ngoài cùng những hạn chế của cơ chế quản lí tập trung quan liêu bao cấp kéo dài, nền kinh tế Việt Nam đầu thập niên 1980 rơi vào khủng hoảng kinh tế – xã hội nghiêm trọng với lạm phát có lúc lên tới hàng trăm phần trăm và tình trạng thiếu lương thực triền miên. Trước tình thế cấp bách ấy, <strong>Đại hội đại biểu toàn quốc lần thứ VI của Đảng Cộng sản Việt Nam (tháng 12/1986)</strong> đã đề ra đường lối <strong>Đổi mới toàn diện</strong>, lấy đổi mới kinh tế làm trọng tâm.</p><p>Đường lối Đổi mới chủ trương xóa bỏ cơ chế bao cấp, chuyển sang phát triển nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lí của Nhà nước, đồng thời thực hiện chính sách đối ngoại rộng mở, đa phương hóa, đa dạng hóa quan hệ quốc tế. Nhờ đó, Việt Nam đã nhanh chóng kiềm chế lạm phát, từ nước thiếu ăn trở thành một trong những cường quốc xuất khẩu gạo hàng đầu thế giới, bình thường hóa quan hệ với Mỹ và gia nhập <strong>ASEAN (1995)</strong>, gia nhập Tổ chức Thương mại Thế giới <strong>WTO (2007)</strong>, vươn lên nhóm các nền kinh tế tăng trưởng năng động và hội nhập sâu rộng bậc nhất khu vực.</p>",
      "questions": [
        {
          "id": "VACT27-P15-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Sự kiện lịch sử nào chính thức mở đầu công cuộc <strong>Đổi mới toàn diện</strong> đất nước ở Việt Nam?",
          "options": [
            "Sự kiện Việt Nam gia nhập Tổ chức Thương mại Thế giới WTO (năm 2007).",
            "Hội nghị Hiệp thương chính trị thống nhất đất nước (năm 1975).",
            "Sự kiện Việt Nam chính thức gia nhập Hiệp hội các quốc gia Đông Nam Á ASEAN (năm 1995).",
            "Đại hội đại biểu toàn quốc lần thứ VI của Đảng Cộng sản Việt Nam (tháng 12/1986)."
          ],
          "answer": 3,
          "explanation": "Đoạn 1 nêu rõ Đại hội đại biểu toàn quốc lần thứ VI (tháng 12/1986) là dấu mốc lịch sử đề ra đường lối Đổi mới toàn diện, lấy đổi mới kinh tế làm trọng tâm."
        },
        {
          "id": "VACT27-P15-116",
          "number": 116,
          "difficulty": 2,
          "prompt": "Bước ngoặt cơ bản nhất trong tư duy quản lí kinh tế của đường lối Đổi mới từ năm 1986 là gì?",
          "options": [
            "Loại bỏ hoàn toàn vai trò điều tiết vĩ mô của Nhà nước đối với nền kinh tế.",
            "Xóa bỏ cơ chế tập trung quan liêu bao cấp, chuyển sang phát triển nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lí của Nhà nước.",
            "Tiếp tục duy trì và siết chặt hơn nữa cơ chế bao cấp bằng tem phiếu.",
            "Đóng cửa hoàn toàn thị trường trong nước, ngừng mọi hoạt động xuất nhập khẩu."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 chỉ rõ cốt lõi đổi mới kinh tế là xóa bỏ bao cấp, xây dựng nền kinh tế hàng hóa nhiều thành phần theo cơ chế thị trường có sự quản lí của Nhà nước."
        },
        {
          "id": "VACT27-P15-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Hai dấu mốc quan trọng tiêu biểu cho tiến trình chủ động hội nhập khu vực và toàn cầu của Việt Nam được đề cập trong đoạn 2 là:",
          "options": [
            "Gia nhập ASEAN năm 1995 và gia nhập Tổ chức Thương mại Thế giới (WTO) năm 2007.",
            "Gia nhập ASEAN năm 1975 và ký Hiệp định Giơ-ne-vơ năm 1986.",
            "Gia nhập WTO năm 1995 và gia nhập ASEAN năm 2007.",
            "Gia nhập ASEAN năm 1986 và gia nhập WTO năm 1995."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 nêu chính xác hai mốc hội nhập: Việt Nam gia nhập ASEAN (1995) và trở thành thành viên chính thức của WTO (2007)."
        }
      ]
    },
    {
      "unitId": "P15-U-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Thuế & Ngân sách nhà nước)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Thuế là một khoản nộp ngân sách nhà nước bắt buộc của tổ chức, hộ kinh doanh và cá nhân theo quy định của các luật thuế. Trong hệ thống tài chính quốc gia, thuế là nguồn thu chủ yếu và ổn định nhất của <strong>Ngân sách nhà nước</strong>, giúp Nhà nước có nguồn lực đầu tư xây dựng hạ tầng giao thông, trường học công lập, bệnh viện, bảo đảm quốc phòng – an ninh và thực hiện các chính sách an sinh xã hội cho người yếu thế. Đồng thời, thông qua việc điều chỉnh thuế suất (như áp thuế tiêu thụ đặc biệt cao với thuốc lá, rượu bia hoặc miễn giảm thuế thu nhập doanh nghiệp cho các dự án công nghệ xanh), Nhà nước định hướng tiêu dùng và điều tiết sản xuất vĩ mô.</p><p>Tại quận M, anh Minh mở một doanh nghiệp phần mềm khởi nghiệp và thực hiện nghiêm túc việc xuất hóa đơn điện tử, kê khai minh bạch doanh thu và nộp thuế đúng hạn nên đủ điều kiện hưởng chính sách miễn, giảm thuế thu nhập doanh nghiệp dành cho doanh nghiệp công nghệ mới thành lập. Ngược lại, hộ kinh doanh của ông H cố tình lập hai hệ thống sổ sách kế toán khác nhau nhằm che giấu doanh thu thực tế để trốn thuế; sau đợt thanh tra thuế, ông H bị truy thu toàn bộ số tiền thuế thiếu, phạt hành chính nặng và mất uy tín với đối tác ngân hàng.</p>",
      "questions": [
        {
          "id": "VACT27-P15-118",
          "number": 118,
          "difficulty": 1,
          "prompt": "Theo đoạn 1, vai trò cơ bản nhất của <strong>thuế</strong> đối với Ngân sách nhà nước và đời sống xã hội là gì?",
          "options": [
            "Chỉ nhằm mục đích duy nhất là tăng giá bán tất cả các mặt hàng thiết yếu.",
            "Là nguồn thu chủ yếu, ổn định nhất của Ngân sách nhà nước để đầu tư hạ tầng, giáo dục, y tế, quốc phòng và an sinh xã hội, đồng thời giúp điều tiết kinh tế vĩ mô.",
            "Là khoản đóng góp tự nguyện không bắt buộc chỉ dành cho các doanh nghiệp nhà nước.",
            "Là quỹ tài chính riêng phục vụ trực tiếp cho lợi nhuận của từng cá nhân nộp thuế."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu rõ thuế là khoản nộp bắt buộc, là nguồn thu chủ yếu của Ngân sách nhà nước phục vụ phúc lợi công cộng, hạ tầng, an sinh xã hội và là công cụ điều tiết sản xuất – tiêu dùng."
        },
        {
          "id": "VACT27-P15-119",
          "number": 119,
          "difficulty": 2,
          "prompt": "Chính sách áp <strong>thuế tiêu thụ đặc biệt cao với thuốc lá, rượu bia</strong> và <strong>miễn giảm thuế cho dự án công nghệ xanh</strong> minh họa chức năng nào của thuế?",
          "options": [
            "Chức năng xóa bỏ hoàn toàn mọi hoạt động kinh doanh tư nhân.",
            "Chức năng khuyến khích người dân tăng cường tiêu thụ thuốc lá và rượu bia.",
            "Chức năng thay thế hoàn toàn vai trò của hợp đồng mua bán dân sự.",
            "Chức năng điều tiết, định hướng sản xuất và tiêu dùng theo hướng tích cực, bảo vệ sức khỏe cộng đồng và môi trường."
          ],
          "answer": 3,
          "explanation": "Đánh thuế cao để hạn chế sản phẩm gây hại (thuốc lá, rượu bia) và miễn giảm thuế để khuyến khích lĩnh vực có ích (công nghệ xanh) là công cụ điều tiết vĩ mô, định hướng sản xuất – tiêu dùng."
        },
        {
          "id": "VACT27-P15-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "So sánh cách hành xử của anh Minh và ông H ở đoạn 2, nhận định nào sau đây là <strong>đúng</strong> theo quy định pháp luật về nghĩa vụ nộp thuế?",
          "options": [
            "Ông H chỉ thực hiện quyền tối ưu lợi nhuận kinh doanh hợp pháp của hộ cá thể.",
            "Doanh nghiệp khởi nghiệp phần mềm không cần kê khai doanh thu hay xuất hóa đơn điện tử.",
            "Chỉ cần nộp phạt hành chính là ông H không phải nộp bù số tiền thuế đã trốn.",
            "Anh Minh tuân thủ đúng nghĩa vụ kê khai, nộp thuế minh bạch nên được hưởng ưu đãi hợp pháp; ông H lập hai sổ sách che giấu doanh thu là hành vi trốn thuế vi phạm pháp luật nên bị truy thu và xử phạt."
          ],
          "answer": 3,
          "explanation": "Công dân và doanh nghiệp có nghĩa vụ kê khai trung thực, nộp thuế đầy đủ đúng hạn; hành vi lập hai hệ thống sổ sách che giấu doanh thu là hành vi trốn thuế bị pháp luật nghiêm cấm, phải truy thu đủ thuế và xử phạt theo quy định."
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
