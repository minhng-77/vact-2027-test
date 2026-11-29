/*
 * V-ACT 2027 — Verified Question Pack 04 (120 câu mới hoàn toàn, chuẩn phân hóa cao)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 30 Tiếng Việt (có đọc hiểu so sánh 2 văn bản) + 30 Tiếng Anh + 30 Toán + 12 Logic/Số liệu + 18 Suy luận KH.
 * Tự động đăng ký vào window.VACT_QUESTION_PACKS để ghép kho Multi-Pack và tự động cập nhật 10 đề cố định + 40 đề từng phần + đề ngẫu nhiên.
 */
(function (global) {
  "use strict";

  const PACK_04 = {
  "packId": "pack-04",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank — Pack 04 (120 câu mới chuẩn nâng cao)",
    "version": "2.3.0",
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
      "level1_nhanBiet": 20,
      "level2_thongHieu": 81,
      "level3_vanDung": 19,
      "level4_vanDungCao": 0
    },
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "U4-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Thần thoại suy nguyên",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-001",
          "number": 1,
          "difficulty": 2,
          "prompt": "Trong truyện thần thoại <em>Thần Trụ trời</em>, hình tượng vị thần khổng lồ tự tay đắp cột chống trời rồi phá cột ném đất đá tạo nên núi non, gò đống và biển cả phản ánh đặc trưng cốt lõi nào của thể loại thần thoại?",
          "options": [
            "Ghi chép chính xác niên đại và diễn biến các cuộc chiến tranh mở cõi thời Hùng Vương.",
            "Đúc kết kinh nghiệm dự báo thời tiết và kỹ thuật canh tác lúa nước qua những câu vần ngắn gọn.",
            "Phê phán những thói hư tật xấu trong đời sống sinh hoạt thường ngày của tầng lớp tiểu nông.",
            "Lý giải nguồn gốc vũ trụ và địa hình tự nhiên bằng trí tưởng tượng bay bổng, giàu yếu tố kỳ ảo của con người cổ đại."
          ],
          "answer": 3,
          "explanation": "Thần thoại suy nguyên giải thích sự hình thành vũ trụ, trời đất, núi sông và muôn loài thông qua các vị thần mang sức mạnh phi thường, thể hiện nhận thức sơ khai nhưng giàu sức tưởng tượng của người xưa."
        }
      ]
    },
    {
      "unitId": "U4-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Nghệ thuật sân khấu - Đặc trưng Tuồng đồ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "So với dòng tuồng cung đình (tuồng thầy), dòng <strong>tuồng đồ</strong> dân gian Việt Nam (tiêu biểu như vở <em>Nghêu, Sò, Ốc, Hến</em>) có đặc điểm nổi bật nào sau đây?",
          "options": [
            "Chuyên khai thác đề tài trung quân ái quốc với hệ thống nhân vật vua chúa, tướng lĩnh trang nghiêm.",
            "Chỉ biểu diễn trong phạm vi hoàng cung và không sử dụng các thủ pháp hóa trang ước lệ.",
            "Tuân thủ tuyệt đối cấu trúc bi kịch cổ điển phương Tây và loại bỏ hoàn toàn yếu tố hát nói.",
            "Lấy đề tài từ đời sống thôn dã bình dân, thiên về tiếng cười hài hước châm biếm các thói xấu xã hội bằng ngôn ngữ mộc mạc."
          ],
          "answer": 3,
          "explanation": "Tuồng đồ khai thác đề tài đời sống làng quê bình dân, dùng ngôn ngữ mộc mạc, lối diễn phóng khoáng và tiếng cười trào phúng để châm biếm quan lại tham lam, thầy bói dởm, trưởng giả keo kiệt."
        }
      ]
    },
    {
      "unitId": "U4-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Truyện cổ tích thần kỳ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Trong truyện cổ tích <em>Tấm Cám</em>, chuỗi chi tiết Tấm liên tiếp hóa thân thành chim vàng anh, cây xoan đào, khung cửi và quả thị rồi trở lại làm người mang ý nghĩa biểu tượng sâu sắc nhất là gì?",
          "options": [
            "Phản ánh thái độ cam chịu, nhẫn nhục và chờ đợi hoàn toàn vào sự ban phát của thế lực thần linh.",
            "Minh họa cho quy luật luân hồi tự nhiên không liên quan đến mâu thuẫn thiện – ác trong gia đình phụ quyền.",
            "Thể hiện sức sống mãnh liệt, tinh thần đấu tranh bền bỉ không khuất phục trước cái ác để giành lại hạnh phúc chính đáng.",
            "Chứng tỏ nhân vật Tấm muốn rời bỏ hoàn toàn thế giới loài người để sống hòa mình vào thiên nhiên."
          ],
          "answer": 2,
          "explanation": "Từ chỗ thụ động khóc chờ Bụt giúp đỡ ở nửa đầu truyện, các lần hóa thân liên tiếp ở nửa sau cho thấy Tấm đã chủ động, kiên cường chống lại cái ác tới cùng — biểu tượng cho sức sống bất diệt của cái thiện."
        }
      ]
    },
    {
      "unitId": "U4-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Bình Ngô đại cáo (Nguyễn Trãi)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Trong phần mở đầu <em>Bình Ngô đại cáo</em>: <em>“Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo”</em>, điểm mới mẻ và tiến bộ nhất trong tư tưởng <strong>nhân nghĩa</strong> của Nguyễn Trãi so với quan niệm Nho giáo truyền thống là gì?",
          "options": [
            "Thu hẹp khái niệm nhân nghĩa vào quan hệ lễ nghi giữa vua và các quan đại thần trong triều đình.",
            "Đề cao lối sống ẩn dật xa lánh thế sự để giữ trọn sự thanh cao của cá nhân.",
            "Tách rời hoàn toàn đạo lý làm người khỏi nhiệm vụ đấu tranh chống giặc ngoại xâm.",
            "Gắn chặt tư tưởng nhân nghĩa với mục tiêu yên dân, trừ bạo và bảo vệ nền độc lập chủ quyền dân tộc."
          ],
          "answer": 3,
          "explanation": "Nguyễn Trãi chắt lọc hạt nhân tích cực của Nho giáo và nâng lên tầm cao mới: nhân nghĩa trước hết phải là 'yên dân', mà muốn yên dân trước hết phải 'trừ bạo' (đánh đuổi giặc Minh xâm lược)."
        }
      ]
    },
    {
      "unitId": "U4-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Nghệ thuật tả cảnh ngụ tình (Nguyễn Du)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Trong tám câu cuối đoạn trích <em>Kiều ở lầu Ngưng Bích</em> (<em>Truyện Kiều</em>), điệp ngữ <strong>“Buồn trông”</strong> kết hợp bốn bức tranh thiên nhiên khép lại bằng hình ảnh <em>“Gió cuốn mặt duềnh / Ầm ầm tiếng sóng kêu quanh ghế ngồi”</em> thể hiện sự vận động tâm trạng như thế nào của Thúy Kiều?",
          "options": [
            "Đi từ nỗi nhớ quê hương êm đềm đến niềm vui thanh thản khi hòa mình vào cảnh biển rộng lớn.",
            "Duy trì một trạng thái bình lặng, khách quan khi quan sát sự biến đổi của thời tiết vùng cửa biển.",
            "Đi từ sự oán trách gia đình sang thái độ lạnh lùng, dứt khoát từ bỏ mọi ký ức quá khứ.",
            "Đi từ nỗi cô đơn, thương nhớ, lo âu mơ hồ tăng tiến dần đến cảm giác hãi hùng, bế tắc trước giông bão số phận đang ập tới."
          ],
          "answer": 3,
          "explanation": "Bốn cặp câu 'Buồn trông' là đỉnh cao tả cảnh ngụ tình: cảm xúc dâng cao theo cấp độ tăng tiến từ nỗi nhớ mờ xa (cánh buồm), thân phận trôi nổi (hoa trôi), nỗi chán ngán (nội cỏ rầu rầu) đến tiếng sóng dữ dội báo hiệu bão tố cuộc đời."
        }
      ]
    },
    {
      "unitId": "U4-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Văn tế nghĩa sĩ Cần Giuộc (Nguyễn Đình Chiểu)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Đóng góp mang tính bước ngoặt của tác phẩm <em>Văn tế nghĩa sĩ Cần Giuộc</em> (Nguyễn Đình Chiểu) đối với tiến trình văn học Việt Nam là gì?",
          "options": [
            "Tập trung ca ngợi công lao của các vị tướng lĩnh triều đình nhà Nguyễn trong kháng chiến chống Pháp.",
            "Lần đầu tiên sử dụng thể thơ tự do không vần để phản ánh cuộc sống đô thị hiện đại.",
            "Chấm dứt hoàn toàn ảnh hưởng của thể văn biền ngẫu trong văn học yêu nước thế kỷ XIX.",
            "Lần đầu tiên xây dựng thành công bức tượng đài bi tráng về người nông dân nghĩa sĩ yêu nước ở vị trí trung tâm văn học."
          ],
          "answer": 3,
          "explanation": "Trước Nguyễn Đình Chiểu, hình tượng anh hùng trong văn học trung đại thường là vua chúa, tướng soái; Văn tế nghĩa sĩ Cần Giuộc lần đầu tạc nên tượng đài bất tử về người nông dân 'cui cút làm ăn' đứng lên đánh giặc bằng gậy tầm vông."
        }
      ]
    },
    {
      "unitId": "U4-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Tuyên ngôn Độc lập (Hồ Chí Minh)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-007",
          "number": 7,
          "difficulty": 3,
          "prompt": "Trong phần mở đầu <em>Tuyên ngôn Độc lập</em> (1945), việc Chủ tịch Hồ Chí Minh trích dẫn <em>Tuyên ngôn Độc lập của Mỹ (1776)</em> và <em>Tuyên ngôn Nhân quyền và Dân quyền của Cách mạng Pháp (1791)</em> thể hiện nghệ thuật lập luận sắc sảo nào?",
          "options": [
            "Khẳng định Việt Nam sẽ sao chép nguyên mẫu thể chế chính trị của nước Mỹ và nước Pháp.",
            "Nhấn mạnh tính chất trữ tình, giàu cảm xúc cá nhân thay cho lập luận lý trí chặt chẽ.",
            "Chứng minh rằng nhân dân Việt Nam trước năm 1945 chưa từng có ý thức về quyền độc lập tự do.",
            "Dùng chính những chân lý phổ quát do tổ tiên đối phương thừa nhận để tạo cơ sở pháp lý vững chắc, đặt cách mạng Việt Nam ngang hàng với các nền dân chủ thế giới."
          ],
          "answer": 3,
          "explanation": "Lối lập luận 'gậy ông đập lưng ông' vừa khéo léo tôn trọng những giá trị bất hủ của nhân loại, vừa khóa chặt mọi lý lẽ xâm lược của thực dân Pháp và mở rộng quyền con người thành quyền tự quyết của tất cả các dân tộc."
        }
      ]
    },
    {
      "unitId": "U4-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Chữ người tử tù (Nguyễn Tuân)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-008",
          "number": 8,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Chữ người tử tù</em> của Nguyễn Tuân, cảnh Huấn Cao cho chữ viên quản ngục được gọi là <strong>“một cảnh tượng xưa nay chưa từng có”</strong> chủ yếu vì sự đảo ngược kỳ diệu nào?",
          "options": [
            "Buổi cho chữ diễn ra trong phòng khách sang trọng của dinh tổng đốc với sự chứng kiến của đông đảo quan khách.",
            "Huấn Cao chấp nhận đánh đổi khí phách cá nhân để nhận bổng lộc và sự bảo hộ từ viên quản ngục.",
            "Viên quản ngục đã giải thoát Huấn Cao khỏi nhà lao ngay trong đêm trước ngày ra pháp trường.",
            "Cái Đẹp và thiên lương cao cả được sáng tạo ngay giữa chốn ngục tù tối tăm, nơi kẻ tử tù mang gông lại ở thế uy nghi ban phát ánh sáng còn người coi ngục khúm núm cúi đầu tôn kính."
          ],
          "answer": 3,
          "explanation": "Cảnh cho chữ phá vỡ mọi trật tự thông thường của nhà tù: không gian bẩn thỉu nhưng thơm mùi mực, người tù bị xiềng xích lại là người tự do tỏa sáng, còn kẻ nắm quyền hành lại khúm núm bái phục trước cái Đẹp và thiên lương."
        }
      ]
    },
    {
      "unitId": "U4-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Chiếc thuyền ngoài xa (Nguyễn Minh Châu)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-009",
          "number": 9,
          "difficulty": 3,
          "prompt": "Qua hai phát hiện đối lập của nghệ sĩ nhiếp ảnh Phùng (cảnh chiếc thuyền trong sương sớm đẹp như bức tranh mực tàu cổ và cảnh bạo hành gia đình ngay khi thuyền cập bờ) trong <em>Chiếc thuyền ngoài xa</em>, nhà văn Nguyễn Minh Châu muốn gửi gắm thông điệp cốt lõi nào về nghệ thuật và đời sống?",
          "options": [
            "Nghệ thuật chân chính chỉ nên đứng từ xa ghi lại những khoảnh khắc hoàn mỹ, tuyệt đối tránh chạm vào mặt trái cuộc đời.",
            "Bạo lực gia đình ở vùng biển chỉ có thể giải quyết triệt để bằng cách cấm nghề đánh bắt cá xa bờ.",
            "Mọi bức ảnh phong cảnh thiên nhiên đều giả tạo và không còn giá trị thẩm mỹ trong xã hội hiện đại.",
            "Không thể nhìn nhận cuộc đời và con người một cách đơn giản, phiến diện từ vẻ ngoài; nghệ thuật phải gắn bó sâu sắc với hiện thực đa chiều và số phận con người."
          ],
          "answer": 3,
          "explanation": "Phát hiện nghịch lý buộc Phùng (và người đọc) nhận ra cần cái nhìn đa diện, sâu sắc về hiện thực nhân sinh; nghệ thuật chân chính trước hết phải vị nhân sinh, thấu cảm với nỗi nhọc nhằn của con người."
        }
      ]
    },
    {
      "unitId": "U4-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Việt Bắc (Tố Hữu)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Tính dân tộc đậm đà trong đoạn trích <em>Việt Bắc</em> của Tố Hữu được tạo nên nổi bật nhất thông qua sự kết hợp nghệ thuật nào?",
          "options": [
            "Thể thơ tự do không vần, nhịp điệu gấp gáp với hàng loạt thuật ngữ khoa học hiện đại.",
            "Thể thơ thất ngôn bát cú Đường luật trang nghiêm kết hợp nhiều điển cố cổ điển Trung Hoa.",
            "Thể thơ lục bát truyền thống, kết cấu đối đáp quen thuộc của ca dao cùng cách xưng hô ngọt ngào “mình – ta”.",
            "Lối tự sự khách quan bằng văn xuôi kết hợp đối thoại kịch căng thẳng giữa nhiều tuyến nhân vật."
          ],
          "answer": 2,
          "explanation": "Tố Hữu chuyển hóa tình nghĩa cách mạng – chính trị thành tình cảm ân tình tha thiết nhờ vận dụng nhuần nhuyễn thể lục bát, lối đối đáp giao duyên và cặp đại từ 'mình – ta' đậm chất ca dao dân gian."
        }
      ]
    },
    {
      "unitId": "U4-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Không gian & Thời gian nghệ thuật",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Trong lí luận văn học, phát biểu nào sau đây nêu <strong>đúng bản chất</strong> của <strong>thời gian nghệ thuật</strong> trong tác phẩm văn chương?",
          "options": [
            "Là thời gian vật lý đo chính xác bằng đồng hồ và luôn trôi đều một chiều không thể thay đổi nhịp độ.",
            "Là tổng thời lượng cần thiết để một độc giả đọc hết toàn bộ tác phẩm từ đầu đến cuối.",
            "Là năm xuất bản lần đầu tiên của tác phẩm được ghi trên trang bìa của nhà xuất bản.",
            "Là hình thức tổ chức thời gian mang tính chủ quan sáng tạo (có thể kéo giãn, nén lại, đảo ngược quá khứ – hiện tại) nhằm bộc lộ tâm lý nhân vật và tư tưởng tác giả."
          ],
          "answer": 3,
          "explanation": "Khác với thời gian vật lý khách quan, thời gian nghệ thuật do nhà văn kiến tạo theo quy luật cảm xúc và cấu trúc tác phẩm (có thể hồi cố, đồng hiện, kéo dài khoảnh khắc hoặc lướt nhanh hàng chục năm)."
        }
      ]
    },
    {
      "unitId": "U4-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Chủ nghĩa Lãng mạn & Hiện thực (1930-1945)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-012",
          "number": 12,
          "difficulty": 2,
          "prompt": "Điểm khác biệt cốt lõi giữa trào lưu <strong>văn học Lãng mạn</strong> và <strong>văn học Hiện thực phê phán</strong> Việt Nam giai đoạn 1930 – 1945 là gì?",
          "options": [
            "Văn học Lãng mạn hoàn toàn không có giá trị nhân đạo; còn văn học Hiện thực chỉ miêu tả thiên nhiên thơ mộng.",
            "Văn học Lãng mạn chỉ viết bằng chữ Hán cổ điển; còn văn học Hiện thực chỉ sáng tác bằng thể thơ lục bát.",
            "Văn học Lãng mạn ra đời sau năm 1945; còn văn học Hiện thực kết thúc hoàn toàn từ cuối thế kỷ XIX.",
            "Văn học Lãng mạn đề cao cảm xúc, cái tôi cá nhân và khát vọng thoát ly thực tại tù túng; còn văn học Hiện thực tập trung phơi bày tỉnh táo mâu thuẫn giai cấp và bi kịch xã hội."
          ],
          "answer": 3,
          "explanation": "Cùng phát triển rực rỡ giai đoạn 1930–1945, văn học Lãng mạn (Thơ Mới, Tự Lực Văn Đoàn) giải phóng cái tôi cảm xúc và mộng tưởng, còn văn học Hiện thực phê phán (Nam Cao, Ngô Tất Tố, Vũ Trọng Phụng) phản ánh khách quan, sắc lạnh bi kịch của người nông dân và trí thức nghèo."
        }
      ]
    },
    {
      "unitId": "U4-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi câu mơ hồ về nghĩa",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-013",
          "number": 13,
          "difficulty": 2,
          "prompt": "Câu văn: <em>“Nam bắt gặp người bạn cũ đang đi dạo trong công viên khi vừa bước ra khỏi nhà sách.”</em> mắc lỗi diễn đạt nào?",
          "options": [
            "Thiếu thành phần chủ ngữ trong vế chính.",
            "Lỗi lặp nghĩa thừa từ giữa các tính từ cùng chức vụ.",
            "Lỗi dùng từ sai chính tả ở vị ngữ chính.",
            "Lỗi câu mơ hồ (không rõ ai là người vừa bước ra khỏi nhà sách: Nam hay người bạn cũ)."
          ],
          "answer": 3,
          "explanation": "Mệnh đề phụ 'khi vừa bước ra khỏi nhà sách' không rõ chủ ngữ ngầm là Nam hay người bạn cũ, tạo ra hai cách hiểu khác nhau → lỗi câu mơ hồ về nghĩa."
        }
      ]
    },
    {
      "unitId": "U4-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi sai logic quan hệ từ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-014",
          "number": 14,
          "difficulty": 1,
          "prompt": "Câu văn: <em>“Mặc dù đội tuyển đã ôn luyện vô cùng nghiêm túc suốt ba tháng liền nên cả nhóm đều đạt giải Nhất toàn quốc.”</em> mắc lỗi nào sau đây?",
          "options": [
            "Lỗi sử dụng khẩu ngữ sinh hoạt không phù hợp ngữ cảnh.",
            "Lỗi thiếu cả chủ ngữ lẫn vị ngữ ở vế đầu tiên.",
            "Lỗi sai logic do kết hợp sai cặp quan hệ từ (dùng 'Mặc dù' chỉ nhượng bộ đi với 'nên' chỉ kết quả thuận chiều).",
            "Lỗi viết sai chính tả ở danh từ chỉ thời gian."
          ],
          "answer": 2,
          "explanation": "Hai vế có quan hệ nguyên nhân – kết quả thuận chiều nên phải dùng 'Vì... nên...', không thể dùng 'Mặc dù... nên...'."
        }
      ]
    },
    {
      "unitId": "U4-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phép liên kết văn bản",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-015",
          "number": 15,
          "difficulty": 2,
          "prompt": "Đọc hai câu văn sau: <em>“GS. Tôn Thất Tùng là một trong những nhà phẫu thuật gan lừng danh thế giới. <strong>Ông</strong> đã sáng tạo ra phương pháp cắt gan khô giúp rút ngắn thời gian mổ từ nhiều giờ xuống chỉ còn vài phút.”</em><br>Từ in đậm <strong>“Ông”</strong> ở câu thứ hai thực hiện phép liên kết hình thức nào?",
          "options": [
            "Phép lặp từ ngữ.",
            "Phép trái nghĩa.",
            "Phép nối bằng quan hệ từ.",
            "Phép thế (dùng đại từ thay thế cho đối tượng đã nêu ở câu trước)."
          ],
          "answer": 3,
          "explanation": "Đại từ 'Ông' thay thế trực tiếp cho 'GS. Tôn Thất Tùng' ở câu trước để tránh lặp từ mà vẫn đảm bảo mạch liên kết chặt chẽ → phép thế."
        }
      ]
    },
    {
      "unitId": "U4-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Thao tác lập luận",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Đọc đoạn trích sau: <em>“Có ý kiến cho rằng việc đọc sách giấy đang trở nên lỗi thời hoàn toàn trong kỷ nguyên video ngắn. Quan điểm này thật phiến diện, bởi nhiều nghiên cứu khoa học thần kinh chỉ ra rằng đọc sâu trên văn bản dài giúp duy trì khả năng tập trung bền bỉ và tư duy hệ thống — điều mà các đoạn video vài chục giây không thể thay thế.”</em><br>Thao tác lập luận <strong>chủ đạo</strong> được sử dụng trong đoạn trích là gì?",
          "options": [
            "Thao tác lập luận biểu cảm.",
            "Thao tác lập luận kể chuyện.",
            "Thao tác lập luận miêu tả.",
            "Thao tác lập luận bác bỏ."
          ],
          "answer": 3,
          "explanation": "Người viết nêu ra quan điểm sai lệch ('đọc sách giấy lỗi thời hoàn toàn'), trực tiếp phê phán tính phiến diện và đưa lý lẽ, bằng chứng khoa học để phủ định → thao tác lập luận bác bỏ."
        }
      ]
    },
    {
      "unitId": "U4-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả tiếng Việt",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-017",
          "number": 17,
          "difficulty": 1,
          "prompt": "Dòng nào dưới đây gồm toàn các từ viết <strong>đúng chính tả</strong> tiếng Việt?",
          "options": [
            "Xúc tích, chẩn đoán, xoay xở.",
            "Xúc tích, chuẩn đoán, xoay sở.",
            "Súc tích, chuẩn đoán, xoay sở.",
            "Súc tích, chẩn đoán, xoay xở."
          ],
          "answer": 3,
          "explanation": "Các từ viết đúng chuẩn là 'súc tích' (cô đọng, chặt chẽ), 'chẩn đoán' (không phải 'chuẩn đoán') và 'xoay xở' (không phải 'xoay sở')."
        }
      ]
    },
    {
      "unitId": "U4-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa gốc từ Hán Việt (Cứu cánh)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-018",
          "number": 18,
          "difficulty": 3,
          "prompt": "Trong tiếng Việt chuẩn mực, từ Hán Việt <strong>“cứu cánh”</strong> (chữ Hán: 究竟) mang nghĩa đúng là gì và câu nào sau đây sử dụng từ này <strong>đúng nghĩa</strong>?",
          "options": [
            "Nghĩa là 'biện pháp cứu giúp khẩn cấp' — dùng đúng trong câu: 'Khoản vay này là cứu cánh giúp công ty thoát phá sản.'",
            "Nghĩa là 'kết cục thất bại' — dùng đúng trong câu: 'Dự án rơi vào cứu cánh không lối thoát sau hai năm.'",
            "Nghĩa là 'cánh tay cứu trợ' — dùng đúng trong câu: 'Đội cứu hộ là cứu cánh duy nhất của người dân vùng lũ.'",
            "Nghĩa là 'mục đích cuối cùng, đích đến tối hậu' — dùng đúng trong câu: 'Điểm số chỉ là phương tiện, còn năng lực tự học bền vững mới là cứu cánh của giáo dục.'"
          ],
          "answer": 3,
          "explanation": "'Cứu cánh' (究: xét đến cùng; 竟: cuối cùng) có nghĩa gốc chuẩn xác là 'mục đích cuối cùng' (đối lập với 'phương tiện'), thường bị dùng nhầm trong đời sống thành 'phao cứu sinh / giải pháp tình thế'."
        }
      ]
    },
    {
      "unitId": "U4-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phong cách ngôn ngữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-019",
          "number": 19,
          "difficulty": 1,
          "prompt": "Đoạn văn bản: <em>“Căn cứ Quy chế tuyển sinh đại học hiện hành; Xét đề nghị của Trưởng phòng Đào tạo; Hiệu trưởng quyết định ban hành danh mục tổ hợp xét tuyển năm 2027 kèm theo Quyết định này.”</em> thuộc <strong>phong cách ngôn ngữ</strong> nào?",
          "options": [
            "Phong cách ngôn ngữ nghệ thuật.",
            "Phong cách ngôn ngữ sinh hoạt.",
            "Phong cách ngôn ngữ hành chính.",
            "Phong cách ngôn ngữ báo chí."
          ],
          "answer": 2,
          "explanation": "Văn bản sử dụng cấu trúc khuôn mẫu pháp lý ('Căn cứ...', 'Xét đề nghị...', 'Quyết định ban hành...'), ngôn ngữ minh xác, công vụ → phong cách ngôn ngữ hành chính."
        }
      ]
    },
    {
      "unitId": "U4-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ (Hoán dụ)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-020",
          "number": 20,
          "difficulty": 2,
          "prompt": "Trong hai câu thơ của Tố Hữu: <em>“Áo chàm đưa buổi phân ly / Cầm tay nhau biết nói gì hôm nay”</em>, hình ảnh <strong>“Áo chàm”</strong> sử dụng biện pháp tu từ nào?",
          "options": [
            "Nói quá (phóng đại số lượng người ra tiễn đoàn cán bộ về xuôi).",
            "So sánh (đối chiếu màu áo của người dân với màu xanh của núi rừng).",
            "Hoán dụ (lấy dấu hiệu trang phục đặc trưng để chỉ đồng bào các dân tộc vùng chiến khu Việt Bắc).",
            "Chơi chữ (khai thác hiện tượng đồng âm khác nghĩa trong tiếng Việt)."
          ],
          "answer": 2,
          "explanation": "'Áo chàm' là trang phục truyền thống gắn liền với đồng bào Việt Bắc — dựa trên quan hệ tương cận (dấu hiệu sự vật để gọi tên chính đối tượng) → biện pháp hoán dụ."
        }
      ]
    },
    {
      "unitId": "U4-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - AI tạo sinh & Bản quyền sáng tạo",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Sự bùng nổ của trí tuệ nhân tạo tạo sinh (Generative AI) trong vài năm gần đây đã làm thay đổi tận gốc quy trình sản xuất nội dung trong nhiều ngành công nghiệp sáng tạo — từ thiết kế đồ họa, soạn nhạc, lập trình đến báo chí và biên kịch. Chỉ từ vài dòng mô tả ngắn, các mô hình ngôn ngữ và hình ảnh lớn có thể tạo ra bản phác thảo, đoạn mã hay bức minh họa hoàn chỉnh trong tích tắc, giúp rút ngắn đáng kể thời gian thử nghiệm ý tưởng.</p><p class='mb-2'><strong>(2)</strong> Tuy nhiên, năng lực ấn tượng đó không xuất hiện từ hư không: để “học” được cách viết hay vẽ, các mô hình AI phải được huấn luyện trên hàng tỉ văn bản, bức tranh, bản nhạc và bức ảnh thu thập từ Internet — trong đó có vô số tác phẩm đang được bảo hộ quyền tác giả. Thực tế này làm bùng lên làn sóng tranh chấp pháp lý toàn cầu giữa các nghệ sĩ, nhà xuất bản với các tập đoàn công nghệ về ranh giới giữa “học hỏi hợp pháp” (fair use) và “khai thác trái phép chất xám”.</p><p class='mb-2'><strong>(3)</strong> Một câu hỏi pháp lý phức tạp khác là sản phẩm do AI tạo ra có được bảo hộ bản quyền hay không. Theo quan điểm hiện hành của nhiều cơ quan bản quyền lớn như Văn phòng Bản quyền Hoa Kỳ và các tòa án châu Âu, quyền tác giả chỉ bảo hộ thành quả sáng tạo có dấu ấn trí tuệ trực tiếp của con người. Do đó, một tác phẩm sinh ra hoàn toàn tự động từ một câu lệnh đơn giản không được cấp bản quyền; ngược lại, phần nội dung do con người tự biên tập, sắp đặt và sáng tạo thêm trên nền gợi ý của AI vẫn có thể được xem xét bảo hộ.</p><p><strong>(4)</strong> Trước áp lực đó, nhiều nền tảng công nghệ đang bắt đầu chuyển hướng sang mô hình minh bạch hơn: ký kết thỏa thuận cấp phép dữ liệu huấn luyện với các tòa soạn, kho ảnh, đồng thời tích hợp cơ chế gắn nhãn định danh nội dung (Content Credentials) để người dùng nhận biết rõ đâu là tác phẩm thuần túy của con người và đâu là sản phẩm có sự hỗ trợ của AI.</p>",
      "questions": [
        {
          "id": "VACT27-P4-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), lợi ích trực tiếp nổi bật nhất mà trí tuệ nhân tạo tạo sinh mang lại cho các ngành công nghiệp sáng tạo là gì?",
          "options": [
            "Thay thế hoàn toàn vai trò định hướng thẩm mỹ và pháp lý của con người.",
            "Loại bỏ hoàn toàn chi phí hạ tầng máy chủ cho các tập đoàn công nghệ.",
            "Tự động đăng ký bản quyền quốc tế cho mọi văn bản xuất bản trên Internet.",
            "Tạo nhanh bản phác thảo, đoạn mã hay minh họa từ mô tả ngắn, giúp rút ngắn đáng kể thời gian thử nghiệm ý tưởng."
          ],
          "answer": 3,
          "explanation": "Đoạn (1) nêu trực tiếp: từ vài dòng mô tả ngắn, AI tạo ra bản phác thảo, đoạn mã hay minh họa trong tích tắc, giúp rút ngắn đáng kể thời gian thử nghiệm ý tưởng."
        },
        {
          "id": "VACT27-P4-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Theo đoạn (2), nguyên nhân cốt lõi làm bùng phát các tranh chấp pháp lý giữa nghệ sĩ, nhà xuất bản với các tập đoàn công nghệ là gì?",
          "options": [
            "Các nghệ sĩ yêu cầu cấm hoàn toàn việc sử dụng Internet trong trường học.",
            "Các mô hình AI không có khả năng xử lý văn bản tiếng Anh và âm nhạc cổ điển.",
            "Các tập đoàn công nghệ từ chối cho nghệ sĩ sử dụng phần mềm thiết kế đồ họa.",
            "Dữ liệu huấn luyện AI chứa vô số tác phẩm đang được bảo hộ bản quyền, gây tranh cãi về ranh giới giữa 'học hỏi hợp pháp' và 'khai thác trái phép'."
          ],
          "answer": 3,
          "explanation": "Đoạn (2) chỉ rõ: quá trình huấn luyện AI sử dụng hàng tỉ tác phẩm từ Internet (gồm nhiều tác phẩm có bản quyền), dẫn đến tranh chấp về ranh giới 'fair use' và khai thác trái phép chất xám."
        },
        {
          "id": "VACT27-P4-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "Theo quan điểm pháp lý được đề cập ở đoạn (3), trường hợp nào dưới đây <strong>có thể được xem xét bảo hộ quyền tác giả</strong>?",
          "options": [
            "Một bức tranh sinh ra hoàn toàn tự động từ một câu lệnh ngắn mà không có sự chỉnh sửa nào.",
            "Bất kỳ dữ liệu nào thu thập công khai trên Internet mà không cần xin phép tác giả gốc.",
            "Mọi đoạn văn bản do phần mềm tự động xuất ra ngay cả khi không có dấu ấn sáng tạo của con người.",
            "Phần nội dung do con người trực tiếp biên tập, sắp đặt và sáng tạo thêm trên nền gợi ý của AI."
          ],
          "answer": 3,
          "explanation": "Đoạn (3) nêu rõ nguyên tắc: bản quyền chỉ bảo hộ dấu ấn trí tuệ trực tiếp của con người; sản phẩm tự động hoàn toàn không được cấp bản quyền, nhưng phần con người biên tập, sắp đặt và sáng tạo thêm vẫn có thể được xem xét bảo hộ."
        },
        {
          "id": "VACT27-P4-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Cơ chế <strong>gắn nhãn định danh nội dung (Content Credentials)</strong> ở đoạn (4) nhằm phục vụ mục đích chính nào?",
          "options": [
            "Miễn trừ hoàn toàn nghĩa vụ trả phí bản quyền cho các tập đoàn công nghệ.",
            "Ngăn chặn người dùng tải xuống bất kỳ hình ảnh nào từ các kho ảnh trực tuyến.",
            "Tăng tốc độ sinh hình ảnh của các mô hình AI lên gấp nhiều lần.",
            "Giúp người dùng phân biệt minh bạch giữa tác phẩm thuần túy của con người và sản phẩm có sự hỗ trợ của AI."
          ],
          "answer": 3,
          "explanation": "Đoạn (4) giải thích rõ: gắn nhãn định danh nội dung giúp người dùng nhận biết rõ đâu là tác phẩm thuần túy của con người và đâu là sản phẩm có sự hỗ trợ của AI."
        },
        {
          "id": "VACT27-P4-025",
          "number": 25,
          "difficulty": 3,
          "prompt": "Cấu trúc triển khai ý của toàn bộ văn bản trên đi theo trình tự logic nào?",
          "options": [
            "Định nghĩa luật dân sự cổ đại → So sánh họa sĩ châu Âu và châu Á → Dự báo sự biến mất của ngành báo chí.",
            "Phê phán gay gắt công nghệ AI → Kể lại lịch sử ra đời máy tính → Kêu gọi đóng cửa các nền tảng số.",
            "Nêu tác động tích cực của AI tạo sinh → Chỉ ra xung đột bản quyền dữ liệu và quyền tác giả sản phẩm AI → Giới thiệu hướng giải quyết minh bạch đang hình thành.",
            "Quảng cáo một công cụ viết mã AI mới → Hướng dẫn cách viết câu lệnh → Báo giá gói bản quyền doanh nghiệp."
          ],
          "answer": 2,
          "explanation": "Mạch văn triển khai rất mạch lạc: (1) Lợi ích/tác động → (2-3) Hai bài toán pháp lý về dữ liệu huấn luyện & bản quyền đầu ra → (4) Giải pháp hướng tới sự minh bạch."
        }
      ]
    },
    {
      "unitId": "U4-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu so sánh hai văn bản thơ - Hình tượng người lính",
      "passage": "<p class='mb-2'><strong>Đọc hai đoạn thơ sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-1'><strong>Đoạn trích 1 (Trích <em>Đồng chí</em> – Chính Hữu):</strong></p><p class='mb-2 italic pl-3 border-l-2 border-slate-300'>Áo anh rách vai<br>Quần tôi có vài mảnh vá<br>Miệng cười buốt giá<br>Chân không giày<br>Thương nhau tay nắm lấy bàn tay.<br>Đêm nay rừng hoang sương muối<br>Đứng cạnh bên nhau chờ giặc tới<br>Đầu súng trăng treo.</p><p class='mb-1'><strong>Đoạn trích 2 (Trích <em>Tây Tiến</em> – Quang Dũng):</strong></p><p class='italic pl-3 border-l-2 border-slate-300'>Tây Tiến đoàn binh không mọc tóc<br>Quân xanh màu lá dữ oai hùm<br>Mắt trừng gửi mộng qua biên giới<br>Đêm mơ Hà Nội dáng kiều thơm<br>Rải rác biên cương mồ viễn xứ<br>Chiến trường đi chẳng tiếc đời xanh<br>Áo bào thay chiếu anh về đất<br>Sông Mã gầm lên khúc độc hành.</p>",
      "questions": [
        {
          "id": "VACT27-P4-026",
          "number": 26,
          "difficulty": 2,
          "prompt": "Điểm gặp gỡ sâu sắc nhất về nội dung giữa hai đoạn thơ trên là gì?",
          "options": [
            "Cả hai đều thể hiện tâm trạng bi quan, chán nản trước sự hy sinh mất mát nơi núi rừng biên giới.",
            "Cả hai đều tập trung miêu tả cảnh đoàn quân chiến thắng trở về tiếp quản thủ đô trong không khí lễ hội.",
            "Cả hai đều né tránh hiện thực khắc nghiệt của chiến tranh để chỉ viết về tình yêu đôi lứa nơi hậu phương.",
            "Cả hai đều khắc họa hình tượng người lính thời kỳ đầu kháng chiến chống Pháp với hiện thực gian khổ, thiếu thốn nhưng ngời sáng tinh thần lạc quan và lý tưởng cao đẹp."
          ],
          "answer": 3,
          "explanation": "Cả Chính Hữu và Quang Dũng đều viết về người lính chống Pháp (1948), không hề né tránh sự thiếu thốn, bệnh tật, hy sinh, nhưng đều làm bừng sáng vẻ đẹp tâm hồn, tình đồng đội và khí phách anh hùng."
        },
        {
          "id": "VACT27-P4-027",
          "number": 27,
          "difficulty": 3,
          "prompt": "Sự khác biệt nổi bật nhất về <strong>bút pháp và cảm hứng thẩm mỹ</strong> khi xây dựng chân dung người lính giữa hai đoạn thơ là gì?",
          "options": [
            "Đoạn 1 chỉ miêu tả những người lính xuất thân từ học sinh, sinh viên Hà Nội; còn đoạn 2 chỉ miêu tả những người lính xuất thân từ nông thôn.",
            "Đoạn 1 sử dụng dày đặc từ Hán Việt cổ kính, trang trọng; còn đoạn 2 thuần túy dùng ngôn ngữ khẩu ngữ đời thường.",
            "Đoạn 1 thiên về bút pháp tả thực mộc mạc, bình dị, ấm áp tình đồng đội nông dân; còn đoạn 2 đậm cảm hứng lãng mạn và chất bi tráng hào hoa của người lính trí thức trẻ.",
            "Đoạn 1 mang giọng điệu bi thương nặng nề; còn đoạn 2 hoàn toàn mang âm hưởng châm biếm trào phúng."
          ],
          "answer": 2,
          "explanation": "Chính Hữu khắc họa người lính xuất thân nông dân bằng chi tiết chân thực, giản dị ('áo rách vai', 'quần mảnh vá', 'chân không giày'); Quang Dũng vẽ chân dung đoàn binh Tây Tiến (nhiều học sinh, sinh viên Hà Nội) bằng bút pháp lãng mạn, hào hoa và bi tráng ('dữ oai hùm', 'dáng kiều thơm', 'áo bào thay chiếu')."
        },
        {
          "id": "VACT27-P4-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Hình ảnh kết thúc <em>“Đầu súng trăng treo”</em> trong đoạn trích 1 mang ý nghĩa biểu tượng đặc sắc nào?",
          "options": [
            "Gợi lên sự kết hợp hài hòa giữa hiện thực chiến đấu khắc nghiệt ('súng') và vẻ đẹp lãng mạn, khát vọng hòa bình ('trăng').",
            "Miêu tả thuần túy một hiện tượng quang học khi người lính ngắm trăng tròn giữa ban ngày.",
            "Ám chỉ sự kết thúc hoàn toàn của cuộc kháng chiến ngay trong đêm phục kích đó.",
            "Thể hiện nỗi cô đơn lẻ loi của người chiến sĩ khi phải đứng gác một mình giữa rừng hoang."
          ],
          "answer": 0,
          "explanation": "'Súng' tượng trưng cho chiến đấu, hiện thực khốc liệt; 'trăng' tượng trưng cho hòa bình, mơ mộng trữ tình — hai hình ảnh kề sát nhau tạo nên biểu tượng tuyệt đẹp của người lính cầm súng bảo vệ bình yên."
        },
        {
          "id": "VACT27-P4-029",
          "number": 29,
          "difficulty": 3,
          "prompt": "Trong hai câu thơ ở đoạn trích 2: <em>“Áo bào thay chiếu anh về đất / Sông Mã gầm lên khúc độc hành”</em>, tác giả đã sử dụng biện pháp tu từ nào để biến sự hy sinh thành vẻ đẹp <strong>bi tráng</strong> (đau thương mà không bi lụy)?",
          "options": [
            "Nói giảm nói tránh ('về đất'), mỹ lệ hóa ('áo bào thay chiếu') kết hợp nhân hóa thiên nhiên ('Sông Mã gầm lên') tạo âm hưởng sử thi trang nghiêm.",
            "Chơi chữ đồng âm kết hợp câu hỏi tu từ nhằm bộc lộ sự nghi ngờ về ý nghĩa của cuộc chiến.",
            "Liệt kê liên tiếp các địa danh miền xuôi để gợi nỗi nhớ gia đình bình dị.",
            "Phép điệp vòng tròn và đảo ngữ nhằm nhấn mạnh sự nhỏ bé của con người trước dòng sông."
          ],
          "answer": 0,
          "explanation": "Thực tế người lính hy sinh chỉ có manh chiếu bó thân, nhưng Quang Dũng gọi là 'áo bào' (mỹ lệ hóa), gọi cái chết là 'về đất' (nói giảm), để dòng Sông Mã tấu lên khúc tráng ca tiễn biệt — nâng sự mất mát lên tầm bi tráng."
        },
        {
          "id": "VACT27-P4-030",
          "number": 30,
          "difficulty": 2,
          "prompt": "Chi tiết <em>“Miệng cười buốt giá”</em> (đoạn 1) và <em>“Đêm mơ Hà Nội dáng kiều thơm”</em> (đoạn 2) cùng làm nổi bật phẩm chất tinh thần chung nào của người lính cách mạng?",
          "options": [
            "Tâm hồn lạc quan, giàu mộng mơ và đời sống nội tâm phong phú bất chấp hoàn cảnh chiến trường gian khổ.",
            "Sự chủ quan, coi thường mọi nguy hiểm và kỷ luật của cuộc chiến đấu nơi tiền tuyến.",
            "Mong muốn nhanh chóng rời bỏ mặt trận để trở về cuộc sống an nhàn chốn thị thành.",
            "Nỗi sợ hãi trước khí hậu khắc nghiệt của núi rừng miền Bắc vào mùa đông."
          ],
          "answer": 0,
          "explanation": "Dù giữa giá rét rừng hoang hay cơn sốt rét biên cương, cả hai hình ảnh đều cho thấy vẻ đẹp lạc quan, trẻ trung và sức sống nội tâm mãnh liệt vượt lên mọi gian khổ của người lính."
        }
      ]
    },
    {
      "unitId": "U4-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Past Participle Clause",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-031",
          "number": 31,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>______ in the 17th century, the ancient wooden bridge in Hoi An still attracts thousands of visitors each week.",
          "options": [
            "Constructing",
            "To construct",
            "Having constructed",
            "Constructed"
          ],
          "answer": 3,
          "explanation": "Chủ ngữ mệnh đề chính là 'the ancient wooden bridge' (vật, mang nghĩa bị động — được xây dựng) → rút gọn mệnh đề trạng ngữ bằng quá khứ phân từ (V3/ed): 'Constructed'."
        }
      ]
    },
    {
      "unitId": "U4-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Mixed Conditional",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-032",
          "number": 32,
          "difficulty": 3,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>If Minh had accepted the scholarship in Singapore three years ago, he ______ as a junior researcher at that institute now.",
          "options": [
            "would be working",
            "will be working",
            "would have worked",
            "worked"
          ],
          "answer": 0,
          "explanation": "Câu điều kiện hỗn hợp (loại 3 + loại 2): giả thiết trái quá khứ ('had accepted... three years ago') dẫn đến kết quả trái hiện tại ('now') → dùng 'would + V / would be V-ing'."
        }
      ]
    },
    {
      "unitId": "U4-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Idiomatic Expressions",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>When the new software crashed right before the demo, the lead engineer kept a cool ______ and restored the backup within minutes.",
          "options": [
            "mind",
            "face",
            "brain",
            "head"
          ],
          "answer": 3,
          "explanation": "Thành ngữ chuẩn: 'keep a cool head' (giữ bình tĩnh, giữ cái đầu lạnh trong tình huống căng thẳng)."
        }
      ]
    },
    {
      "unitId": "U4-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Prepositional Collocations",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The regional meteorological center issued a warning that coastal farms are particularly vulnerable ______ saltwater intrusion during the dry season.",
          "options": [
            "for",
            "with",
            "to",
            "from"
          ],
          "answer": 2,
          "explanation": "Cấu trúc tính từ + giới từ chuẩn: 'be vulnerable to sth' (dễ bị tổn thương/dễ chịu tác động bởi điều gì)."
        }
      ]
    },
    {
      "unitId": "U4-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Word Choice in Context",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-035",
          "number": 35,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>To make the statistical findings more ______ to non-specialists, the authors replaced complex equations with clear visual charts.",
          "options": [
            "accessible",
            "excessive",
            "aggressive",
            "successive"
          ],
          "answer": 0,
          "explanation": "'accessible to non-specialists' (dễ tiếp cận, dễ hiểu đối với người không chuyên). 'Excessive' (quá mức), 'aggressive' (hung hăng), 'successive' (liên tiếp)."
        }
      ]
    },
    {
      "unitId": "U4-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Neither...nor Agreement",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Neither the project manager nor the lead designer <u>were</u> (A) aware <u>of</u> (B) the sudden change in the client's <u>delivery</u> (C) <u>schedule</u> (D).",
          "options": [
            "(A) were",
            "(B) of",
            "(C) delivery",
            "(D) schedule"
          ],
          "answer": 0,
          "explanation": "Với cấu trúc 'Neither S1 nor S2 + V', động từ chia theo chủ ngữ gần nó nhất (S2 = 'the lead designer' — số ít) → sửa 'were' thành 'was'."
        }
      ]
    },
    {
      "unitId": "U4-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Confused Words (Affect vs Effect)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Prolonged exposure to <u>excessive</u> (A) traffic noise can negatively <u>effect</u> (B) both sleep quality <u>and</u> (C) daytime <u>concentration</u> (D).",
          "options": [
            "(A) excessive",
            "(B) effect",
            "(C) and",
            "(D) concentration"
          ],
          "answer": 1,
          "explanation": "Sau động từ khuyết thiếu 'can' và trạng từ 'negatively' cần động từ mang nghĩa 'tác động/ảnh hưởng đến' → phải dùng 'affect', không dùng danh từ 'effect'."
        }
      ]
    },
    {
      "unitId": "U4-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Comparative Redundancy",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-038",
          "number": 38,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The revised electric bus route is <u>much</u> (A) <u>more faster</u> (B) and quieter than the old diesel service that <u>operated</u> (C) along the <u>same</u> (D) corridor.",
          "options": [
            "(A) much",
            "(B) more faster",
            "(C) operated",
            "(D) same"
          ],
          "answer": 1,
          "explanation": "'fast' là tính từ ngắn nên dạng so sánh hơn là 'faster', không dùng kép 'more faster' → sửa thành 'faster'."
        }
      ]
    },
    {
      "unitId": "U4-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Verb Pattern (Suggest)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-039",
          "number": 39,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Our mentor suggested <u>us to revise</u> (A) the methodology section <u>carefully</u> (B) before <u>submitting</u> (C) the paper to the <u>journal</u> (D).",
          "options": [
            "(A) us to revise",
            "(B) carefully",
            "(C) submitting",
            "(D) journal"
          ],
          "answer": 0,
          "explanation": "Động từ 'suggest' không đi với cấu trúc 'sb to V' → phải sửa thành 'that we revise' hoặc 'revising'."
        }
      ]
    },
    {
      "unitId": "U4-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Preposition with Despite",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-040",
          "number": 40,
          "difficulty": 1,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br><u>Despite of</u> (A) the heavy rainstorm, the outdoor charity concert <u>attracted</u> (B) more than two thousand <u>enthusiastic</u> (C) spectators from neighboring <u>districts</u> (D).",
          "options": [
            "(A) Despite of",
            "(B) attracted",
            "(C) enthusiastic",
            "(D) districts"
          ],
          "answer": 0,
          "explanation": "'Despite' không đi kèm giới từ 'of' (chỉ có 'In spite of' hoặc 'Despite + N/V-ing') → sửa 'Despite of' thành 'Despite'."
        }
      ]
    },
    {
      "unitId": "U4-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Inversion (No sooner...than)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-041",
          "number": 41,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Immediately after the train pulled out of the station, the announcement about the platform change was broadcast.</em>",
          "options": [
            "No sooner had the train pulled out of the station than the announcement about the platform change was broadcast.",
            "Hardly had the train pulled out of the station than the announcement about the platform change was broadcast.",
            "No sooner did the train pulled out of the station when the announcement about the platform change was broadcast.",
            "Before the train pulled out of the station, the announcement about the platform change had already been broadcast."
          ],
          "answer": 0,
          "explanation": "Cấu trúc đảo ngữ 'vừa mới... thì ngay lập tức...': 'No sooner + had + S + V3/ed + than + S + V-ed' (còn 'Hardly/Scarcely' đi với 'when', không đi với 'than')."
        }
      ]
    },
    {
      "unitId": "U4-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Passive Reporting Verb",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-042",
          "number": 42,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Historians believe that ancient merchants used this coastal harbor as a major trading post centuries ago.</em>",
          "options": [
            "Ancient merchants are believed to use this coastal harbor as a major trading post right now.",
            "Historians are believed to have traded at this coastal harbor centuries ago.",
            "This coastal harbor was believed to have built by ancient merchants centuries ago.",
            "Ancient merchants are believed to have used this coastal harbor as a major trading post centuries ago."
          ],
          "answer": 3,
          "explanation": "Bị động tường thuật khi hành động ở mệnh đề sau xảy ra trước động từ tường thuật hiện tại ('believe' → 'used'): 'S + is/are believed + to have + V3/ed'."
        }
      ]
    },
    {
      "unitId": "U4-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Regret in the Past (Wish)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Khoa regrets not practicing enough timed mock tests before the national aptitude exam.</em>",
          "options": [
            "Khoa wishes he didn't practice timed mock tests before the national aptitude exam.",
            "Khoa regrets to practice timed mock tests for the national aptitude exam.",
            "Khoa wishes he would practice timed mock tests before the national aptitude exam.",
            "Khoa wishes he had practiced more timed mock tests before the national aptitude exam."
          ],
          "answer": 3,
          "explanation": "Diễn tả sự hối tiếc về một việc đã không làm trong quá khứ dùng cấu trúc 'wish + S + had + V3/ed'."
        }
      ]
    },
    {
      "unitId": "U4-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Concession (Although -> Despite)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-044",
          "number": 44,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Although the startup had very limited initial funding, its founders successfully launched the educational app on schedule.</em>",
          "options": [
            "Because of its very limited initial funding, the startup successfully launched the educational app on schedule.",
            "Unless the startup had limited initial funding, its founders would have launched the educational app on schedule.",
            "In spite of the startup had very limited initial funding, its founders launched the educational app on schedule.",
            "Despite its very limited initial funding, the startup's founders successfully launched the educational app on schedule."
          ],
          "answer": 3,
          "explanation": "Chuyển mệnh đề nhượng bộ 'Although + S + V' sang cụm danh từ dùng 'Despite + Noun phrase' ('Despite its very limited initial funding')."
        }
      ]
    },
    {
      "unitId": "U4-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Too...to / Not...enough",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The newly discovered cave system was too unstable for amateur explorers to enter safely.</em>",
          "options": [
            "The newly discovered cave system was not stable enough for amateur explorers to enter safely.",
            "The newly discovered cave system was stable enough for amateur explorers to enter safely.",
            "Amateur explorers were too experienced to enter the newly discovered cave system safely.",
            "So stable was the newly discovered cave system that amateur explorers could not enter it."
          ],
          "answer": 0,
          "explanation": "Chuyển đổi tương đương giữa 'too + adj (tiêu cực) + for sb + to V' và 'not + adj (tích cực) + enough + for sb + to V'."
        }
      ]
    },
    {
      "unitId": "U4-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Urban Planning & Environment",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> On a clear summer evening, temperatures in a densely built city center can remain three to five degrees Celsius warmer than in surrounding rural farmland. Environmental scientists call this phenomenon the “urban heat island” (UHI) effect. Dark asphalt roads, concrete high-rises, and tarred rooftops absorb solar radiation throughout the afternoon and slowly release that trapped heat long after sunset, while waste heat from vehicles and air-conditioning units intensifies the warming.</p><p class='mb-2'><strong>[2]</strong> The same impermeable concrete surfaces that trap heat also worsen urban flooding. When intense tropical downpours strike a conventional city, rainwater cannot soak into the soil; instead, it races across paved streets, overwhelming underground storm drains within minutes and carrying oil and litter directly into local rivers.</p><p class='mb-2'><strong>[3]</strong> To tackle both extreme heat and flash flooding simultaneously, urban planners across Asia and Europe are adopting the “sponge city” concept. Rather than fighting rainwater solely with bigger concrete pipes, a sponge city integrates permeable pavements, sunken rain gardens, restored wetlands, and vegetated rooftops. These blue-green features absorb rainfall where it lands, filter pollutants naturally through soil layers, and store water underground for dry spells.</p><p><strong>[4]</strong> Crucially, these water-absorbing landscapes also act as natural air conditioners. As stored moisture evaporates from soil and transpires through tree canopies, it draws heat away from the surrounding air, lowering street-level temperatures and reducing peak electricity demand for indoor cooling. While retrofitting older districts requires substantial upfront investment, municipal studies indicate that the long-term savings from reduced flood damage and lower energy bills far outweigh the initial cost.</p>",
      "questions": [
        {
          "id": "VACT27-P4-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the main topic of the passage?",
          "options": [
            "How the sponge city approach addresses both urban heat islands and city flooding.",
            "Why rural farmland experiences heavier tropical rainfall than coastal cities.",
            "The manufacturing process of modern air-conditioning units for high-rise buildings.",
            "How underground storm drains purify drinking water for urban residents."
          ],
          "answer": 0,
          "explanation": "Bài đọc trình bày hai vấn đề của đô thị bê tông (hiệu ứng đảo nhiệt đô thị ở đoạn 1 và ngập lụt ở đoạn 2), sau đó giới thiệu giải pháp 'thành phố bọt biển' giúp xử lý đồng thời cả hai (đoạn 3–4)."
        },
        {
          "id": "VACT27-P4-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "According to paragraph 1, why do densely built city centers stay warmer than rural areas after sunset?",
          "options": [
            "Because rural farmland lacks sufficient vegetation to cool the evening air.",
            "Because solar radiation only reaches urban rooftops during the late evening.",
            "Because underground storm drains trap warm river water beneath city streets.",
            "Because dark roads and concrete buildings absorb solar heat during the day and release it slowly at night, compounded by heat from traffic and air conditioners."
          ],
          "answer": 3,
          "explanation": "Đoạn 1 giải thích rõ: mặt đường nhựa tối màu, nhà bê tông và mái nhà hấp thụ bức xạ mặt trời ban ngày và tỏa nhiệt chậm sau khi mặt trời lặn, cộng thêm nhiệt thải từ xe cộ và điều hòa."
        },
        {
          "id": "VACT27-P4-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "In paragraph 2, the word <strong>impermeable</strong> is closest in meaning to ______.",
          "options": [
            "waterproof and non-absorbing",
            "easily cracked",
            "naturally shaded",
            "economically affordable"
          ],
          "answer": 0,
          "explanation": "Câu tiếp theo giải thích trực tiếp: 'rainwater cannot soak into the soil' (nước mưa không thể thấm xuống đất) → 'impermeable' = không thấm nước ('waterproof and non-absorbing')."
        },
        {
          "id": "VACT27-P4-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "According to paragraph 3, how does a sponge city differ from a conventional city in managing heavy rainfall?",
          "options": [
            "It relies exclusively on wider concrete pipes to pump rainwater out to sea.",
            "It diverts storm water directly into air-conditioning cooling towers.",
            "It bans asphalt roads and replaces all buildings with elevated wooden structures.",
            "It uses permeable pavements, rain gardens, wetlands, and green roofs to absorb, filter, and store rainwater locally."
          ],
          "answer": 3,
          "explanation": "Đoạn 3 nêu rõ: thay vì chỉ chống mưa bằng ống bê tông lớn hơn, thành phố bọt biển tích hợp vỉa hè thấm nước, vườn mưa trũng, vùng đất ngập nước và mái nhà xanh để thấm, lọc và trữ nước tại chỗ."
        },
        {
          "id": "VACT27-P4-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "According to paragraph 4, how do sponge-city features help lower street-level temperatures?",
          "options": [
            "By reflecting all sunlight back into space using metallic pavement coatings.",
            "By installing underground cooling fans beneath sunken rain gardens.",
            "Through evaporation of stored moisture and transpiration from tree canopies, which absorb heat from surrounding air.",
            "By requiring commercial offices to shut down air-conditioning systems at noon."
          ],
          "answer": 2,
          "explanation": "Đoạn 4 giải thích cơ chế làm mát tự nhiên: nước trữ trong đất bốc hơi và thoát hơi qua tán cây, hút nhiệt từ không khí xung quanh giúp giảm nhiệt độ mặt đường."
        },
        {
          "id": "VACT27-P4-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "In paragraph 4, what does the pronoun <strong>it</strong> in <em>“it draws heat away from the surrounding air”</em> refer to?",
          "options": [
            "the process of moisture evaporating and transpiring",
            "peak electricity demand",
            "an older urban district",
            "indoor cooling equipment"
          ],
          "answer": 0,
          "explanation": "'As stored moisture evaporates from soil and transpires through tree canopies, it draws heat away...' → 'it' chỉ quá trình bay hơi và thoát hơi nước này."
        },
        {
          "id": "VACT27-P4-052",
          "number": 52,
          "difficulty": 3,
          "prompt": "What can be inferred from the final sentence of paragraph 4 about converting older districts into sponge cities?",
          "options": [
            "Although initial remodeling is expensive, it makes strong financial sense over the long run.",
            "Older districts cannot physically install rain gardens or permeable pavements.",
            "Municipal governments have abandoned sponge city projects due to rising energy bills.",
            "Flood damage costs have remained unchanged even in cities with restored wetlands."
          ],
          "answer": 0,
          "explanation": "Câu cuối nêu rõ: dù cải tạo khu phố cũ đòi hỏi vốn đầu tư ban đầu lớn, khoản tiết kiệm dài hạn từ giảm thiệt hại ngập lụt và giảm hóa đơn điện vượt xa chi phí ban đầu."
        }
      ]
    },
    {
      "unitId": "U4-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Neuroscience & Learning",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Before major exams, many students sacrifice sleep to squeeze in a few extra hours of late-night cramming. Yet sleep researchers warn that pulling an all-nighter often backfires. Far from being a passive shutdown state, sleep is an intensely active biological period during which the brain organizes, stabilizes, and integrates newly acquired knowledge—a process called memory consolidation.</p><p class='mb-2'><strong>[2]</strong> When you study a new vocabulary list or solve a calculus problem during the day, the information is initially stored in the hippocampus, a seahorse-shaped structure deep inside the brain. Think of the hippocampus as a temporary notepad with limited storage capacity: it captures fresh details rapidly, but those fragile traces can easily fade or be overwritten unless transferred elsewhere.</p><p class='mb-2'><strong>[3]</strong> During deep non-REM (slow-wave) sleep, which dominates the first half of the night, the brain performs a remarkable nighttime transfer. Slow electrical waves synchronize neural activity between the hippocampus and the neocortex—the brain's vast long-term hard drive. Memory traces are replayed at high speed, shifting factual knowledge from fragile short-term storage into durable cortical networks.</p><p class='mb-2'><strong>[4]</strong> Later in the night, rapid eye movement (REM) sleep takes a larger share of each cycle and serves a complementary role. While deep sleep strengthens individual facts and formulas, REM sleep weaves those new memories together with older experiences, fostering creative problem-solving and helping learners spot hidden patterns across different subjects. This explains why a puzzling problem that felt impossible at midnight sometimes appears surprisingly clear the next morning.</p><p class='mb-2'><strong>[5]</strong> Sleep deprivation disrupts both stages simultaneously. Even a single night of sleeping fewer than five hours sharply impairs the hippocampus's ability to encode new material the following day by up to 40 percent, while cutting off the late-night REM cycles needed for flexible reasoning.</p><p><strong>[6]</strong> For students preparing for high-stakes exams, the practical takeaway is straightforward: consistent seven-to-nine-hour nights are not wasted study time—they are the biological mechanism that locks daytime studying into lasting mastery.</p>",
      "questions": [
        {
          "id": "VACT27-P4-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "Which of the following best summarizes the main idea of the passage?",
          "options": [
            "Late-night cramming is the fastest way to expand the storage capacity of the hippocampus.",
            "Human memory relies exclusively on daytime repetition rather than nighttime brain activity.",
            "REM sleep is the only stage of sleep that contributes to academic performance in mathematics.",
            "Adequate sleep is essential for learning because distinct sleep stages transfer, stabilize, and integrate new memories."
          ],
          "answer": 3,
          "explanation": "Toàn bài giải thích vai trò tích cực của giấc ngủ trong củng cố trí nhớ: ngủ sâu (slow-wave) chuyển kiến thức từ hồi hải mã sang vỏ não dài hạn, còn REM kết nối kiến thức để giải quyết vấn đề sáng tạo."
        },
        {
          "id": "VACT27-P4-054",
          "number": 54,
          "difficulty": 2,
          "prompt": "In paragraph 2, why does the author compare the hippocampus to a <strong>“temporary notepad”</strong>?",
          "options": [
            "Because it records new information quickly but has limited capacity and holds memories in a fragile state.",
            "Because it can permanently store every fact a person learns throughout an entire lifetime.",
            "Because it only functions when students take handwritten notes on paper.",
            "Because it shuts down completely during daytime vocabulary study."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 ví hồi hải mã như sổ ghi chép tạm: dung lượng giới hạn, ghi nhận chi tiết mới rất nhanh nhưng dấu vết mong manh, dễ mờ hoặc bị ghi đè nếu không chuyển đi."
        },
        {
          "id": "VACT27-P4-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "According to paragraph 3, what primarily occurs during deep non-REM (slow-wave) sleep?",
          "options": [
            "Factual memories are replayed and transferred from the hippocampus to durable long-term storage in the neocortex.",
            "The brain erases all vocabulary learned earlier that day to prevent overload.",
            "Rapid eye movements disconnect the hippocampus from the neocortex.",
            "Students consciously rehearse exam formulas while half awake."
          ],
          "answer": 0,
          "explanation": "Đoạn 3 nêu rõ: trong giấc ngủ sâu non-REM, sóng điện chậm đồng bộ hồi hải mã với tân vỏ não, phát lại dấu vết ký ức tốc độ cao để chuyển kiến thức thực tế sang lưu trữ bền vững dài hạn."
        },
        {
          "id": "VACT27-P4-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "How does the role of REM sleep in paragraph 4 differ from that of deep non-REM sleep?",
          "options": [
            "REM sleep dominates the first half of the night, whereas deep sleep occurs only right before waking.",
            "While deep sleep consolidates individual facts, REM sleep links new information with existing knowledge to support pattern recognition and creative insight.",
            "REM sleep focuses exclusively on physical muscle recovery rather than cognitive processing.",
            "REM sleep prevents new memories from interacting with older personal experiences."
          ],
          "answer": 1,
          "explanation": "Đoạn 4 đối chiếu: giấc ngủ sâu củng cố từng dữ kiện và công thức riêng lẻ, còn giấc ngủ REM đan kết ký ức mới với kinh nghiệm cũ, thúc đẩy giải quyết vấn đề sáng tạo và nhận ra quy luật ẩn."
        },
        {
          "id": "VACT27-P4-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "In paragraph 1, the word <strong>backfires</strong> is closest in meaning to ______.",
          "options": [
            "produces the opposite of the intended result",
            "guarantees immediate academic success",
            "requires minimal mental effort",
            "improves long-term concentration"
          ],
          "answer": 0,
          "explanation": "Thức trắng đêm ôn thi tưởng giúp học thêm nhưng lại 'backfires' (phản tác dụng, gây ra kết quả trái ngược với mong muốn)."
        },
        {
          "id": "VACT27-P4-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "According to paragraph 5, what happens after a single night of getting fewer than five hours of sleep?",
          "options": [
            "The hippocampus doubles its encoding efficiency to compensate for lost rest.",
            "The brain's capacity to encode new information the next day drops by up to 40 percent, and late-night REM cycles are cut short.",
            "Deep non-REM sleep automatically replaces the need for REM sleep.",
            "Only physical athletic performance is affected while memory remains intact."
          ],
          "answer": 1,
          "explanation": "Đoạn 5 nêu trực tiếp: chỉ 1 đêm ngủ ít hơn 5 tiếng đã làm giảm khả năng mã hóa kiến thức mới của hồi hải mã ngày hôm sau tới 40% và cắt mất các chu kỳ REM cuối đêm."
        },
        {
          "id": "VACT27-P4-059",
          "number": 59,
          "difficulty": 2,
          "prompt": "Why does the author mention a puzzling problem appearing clearer the next morning in paragraph 4?",
          "options": [
            "To illustrate how REM sleep connects ideas and aids creative problem-solving.",
            "To argue that students should never study mathematics after sunset.",
            "To show that exam questions are usually easier when read in natural daylight.",
            "To prove that the hippocampus only works during early morning hours."
          ],
          "answer": 0,
          "explanation": "Ví dụ này minh họa trực tiếp cho tác dụng của giấc ngủ REM vừa nêu ở câu trước: kết nối kiến thức mới với kinh nghiệm cũ giúp phát hiện quy luật ẩn và giải quyết vấn đề sáng tạo."
        },
        {
          "id": "VACT27-P4-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "Which of the following study habits would the author most strongly endorse based on the passage?",
          "options": [
            "Staying awake all night before an exam to review every textbook chapter twice.",
            "Getting seven to nine hours of consistent sleep each night alongside regular daytime study.",
            "Sleeping only four hours on weekdays and trying to catch up exclusively during holidays.",
            "Avoiding difficult subjects entirely until the morning of the examination."
          ],
          "answer": 1,
          "explanation": "Đoạn kết (đoạn 6) khẳng định: ngủ đều đặn 7–9 tiếng mỗi đêm không phải lãng phí thời gian học mà chính là cơ chế sinh học khóa chặt kiến thức học ban ngày thành sự thành thạo bền vững."
        }
      ]
    },
    {
      "unitId": "U4-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Đại số - Bài toán hai vòi nước chảy vào bể",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-061",
          "number": 61,
          "difficulty": 2,
          "prompt": "Một bể nước cạn có hai vòi cấp nước. Nếu mở riêng vòi thứ nhất thì sau 12 giờ đầy bể; nếu mở riêng vòi thứ hai thì sau 18 giờ đầy bể. Người ta mở riêng vòi thứ nhất chảy trong 4 giờ, sau đó mở thêm vòi thứ hai cùng chảy cho đến khi đầy bể. Hỏi kể từ lúc mở thêm vòi thứ hai, cần thêm bao lâu nữa thì bể đầy?",
          "options": [
            "4 giờ 12 phút.",
            "4 giờ 30 phút.",
            "4 giờ 48 phút.",
            "5 giờ 15 phút."
          ],
          "answer": 2,
          "explanation": "Trong 4 giờ đầu, vòi 1 chảy được 4/12 = 1/3 bể ⇒ còn lại 2/3 bể. Khi cả hai vòi cùng chảy, mỗi giờ được 1/12 + 1/18 = 5/36 bể. Thời gian cần thêm = (2/3) / (5/36) = 24/5 = 4,8 giờ = 4 giờ 48 phút."
        }
      ]
    },
    {
      "unitId": "U4-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Định lí Viète & Biểu thức đối xứng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Gọi x<sub>1</sub>, x<sub>2</sub> là hai nghiệm thực của phương trình bậc hai x<sup>2</sup> − 5x + 3 = 0. Giá trị của biểu thức A = x<sub>1</sub><sup>3</sup> + x<sub>2</sub><sup>3</sup> bằng:",
          "options": [
            "65.",
            "80.",
            "95.",
            "110."
          ],
          "answer": 1,
          "explanation": "Theo định lí Viète: S = x<sub>1</sub> + x<sub>2</sub> = 5 và P = x<sub>1</sub>x<sub>2</sub> = 3. Ta có A = x<sub>1</sub><sup>3</sup> + x<sub>2</sub><sup>3</sup> = S<sup>3</sup> − 3PS = 5<sup>3</sup> − 3·3·5 = 125 − 45 = 80."
        }
      ]
    },
    {
      "unitId": "U4-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Hàm số mũ - Bài toán lãi kép ngân hàng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-063",
          "number": 63,
          "difficulty": 2,
          "prompt": "Một người gửi tiết kiệm 200 triệu đồng vào ngân hàng với lãi suất cố định 6%/năm theo thể thức lãi kép (tiền lãi cuối mỗi năm được nhập vào vốn gốc để tính lãi năm sau). Sau đúng 4 năm không rút tiền, tổng số tiền cả gốc lẫn lãi người đó nhận được (làm tròn đến hàng phần trăm) là:",
          "options": [
            "248,00 triệu đồng.",
            "252,50 triệu đồng.",
            "256,12 triệu đồng.",
            "260,45 triệu đồng."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức lãi kép: T<sub>4</sub> = 200 · (1 + 0,06)<sup>4</sup> = 200 · (1,06)<sup>4</sup> ≈ 252,4954 ≈ 252,50 triệu đồng."
        }
      ]
    },
    {
      "unitId": "U4-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình mũ - Đặt ẩn phụ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-064",
          "number": 64,
          "difficulty": 2,
          "prompt": "Tổng tất cả các nghiệm thực của phương trình 4<sup>x</sup> − 5·2<sup>x+1</sup> + 16 = 0 bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 2,
          "explanation": "Đặt t = 2<sup>x</sup> > 0 ⇒ phương trình trở thành t<sup>2</sup> − 10t + 16 = 0 ⇔ t = 2 hoặc t = 8. Với 2<sup>x</sup> = 2 ⇒ x = 1; với 2<sup>x</sup> = 8 ⇒ x = 3. Tổng các nghiệm = 1 + 3 = 4."
        }
      ]
    },
    {
      "unitId": "U4-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp - Đếm số tự nhiên thỏa điều kiện",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-065",
          "number": 65,
          "difficulty": 2,
          "prompt": "Từ tập hợp các chữ số {1; 2; 3; 4; 5; 6}, có thể lập được bao nhiêu số tự nhiên <strong>chẵn</strong> gồm 4 chữ số đôi một khác nhau?",
          "options": [
            "120.",
            "180.",
            "240.",
            "360."
          ],
          "answer": 1,
          "explanation": "Chữ số hàng đơn vị phải là số chẵn nên có 3 cách chọn từ {2; 4; 6}. Ba vị trí còn lại chọn và sắp xếp từ 5 chữ số còn lại có A<sub>5</sub><sup>3</sup> = 5 × 4 × 3 = 60 cách. Tổng số lập được = 3 × 60 = 180 số."
        }
      ]
    },
    {
      "unitId": "U4-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Đường đi ngắn nhất (Dijkstra)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-066",
          "number": 66,
          "difficulty": 3,
          "prompt": "Một mạng lưới giao thông hai chiều nối 5 địa điểm A, B, C, D, E có độ dài (km) các đoạn đường trực tiếp như sau: AB = 4, AC = 2, BC = 1, BD = 5, CD = 8, CE = 10, DE = 2. Độ dài của đường đi ngắn nhất từ A đến E bằng:",
          "options": [
            "9 km.",
            "10 km.",
            "11 km.",
            "12 km."
          ],
          "answer": 1,
          "explanation": "Kiểm tra các tuyến từ A đến E theo thuật toán Dijkstra: A → C (2) → B (2+1 = 3) → D (3+5 = 8) → E (8+2 = 10 km). Các tuyến khác đều dài hơn: A–B–D–E = 11 km; A–C–E = 12 km; A–C–D–E = 12 km. Ngắn nhất là 10 km."
        }
      ]
    },
    {
      "unitId": "U4-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Lượng giác - Công thức góc nhân đôi",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-067",
          "number": 67,
          "difficulty": 2,
          "prompt": "Cho sin α = 3/5 với π/2 < α < π. Giá trị của sin 2α bằng:",
          "options": [
            "−24/25.",
            "−12/25.",
            "12/25.",
            "24/25."
          ],
          "answer": 0,
          "explanation": "Vì π/2 < α < π (góc phần tư thứ II) nên cos α < 0 ⇒ cos α = −√(1 − 9/25) = −4/5. Áp dụng công thức nhân đôi: sin 2α = 2sin α cos α = 2·(3/5)·(−4/5) = −24/25."
        }
      ]
    },
    {
      "unitId": "U4-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Phương trình đường tròn",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-068",
          "number": 68,
          "difficulty": 1,
          "prompt": "Trong mặt phẳng tọa độ Oxy, đường tròn (C): x<sup>2</sup> + y<sup>2</sup> − 6x + 8y − 11 = 0 có tâm I và bán kính R lần lượt là:",
          "options": [
            "I(3; −4) và R = 6.",
            "I(−3; 4) và R = 6.",
            "I(3; −4) và R = 36.",
            "I(6; −8) và R = 6."
          ],
          "answer": 0,
          "explanation": "Từ phương trình tổng quát x<sup>2</sup> + y<sup>2</sup> − 2ax − 2by + c = 0 ta có a = 3, b = −4, c = −11 ⇒ tâm I(3; −4) và bán kính R = √(a<sup>2</sup> + b<sup>2</sup> − c) = √(9 + 16 + 11) = √36 = 6."
        }
      ]
    },
    {
      "unitId": "U4-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Khảo sát hàm số - Tiệm cận đồ thị hàm phân thức",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-069",
          "number": 69,
          "difficulty": 1,
          "prompt": "Đường tiệm cận đứng và đường tiệm cận ngang của đồ thị hàm số y = (2x − 3) / (x + 1) lần lượt có phương trình là:",
          "options": [
            "x = 1 và y = 2.",
            "x = −1 và y = 2.",
            "x = 2 và y = −1.",
            "x = −1 và y = −3."
          ],
          "answer": 1,
          "explanation": "Mẫu số x + 1 = 0 ⇔ x = −1 (không là nghiệm tử số) ⇒ tiệm cận đứng x = −1. Giới hạn khi x → ±∞ bằng 2/1 = 2 ⇒ tiệm cận ngang y = 2."
        }
      ]
    },
    {
      "unitId": "U4-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Tích phân xác định cơ bản",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-070",
          "number": 70,
          "difficulty": 2,
          "prompt": "Giá trị của tích phân I = ∫<sub>0</sub><sup>1</sup> (3x<sup>2</sup> + 2e<sup>x</sup>)dx bằng:",
          "options": [
            "2e − 1.",
            "2e + 1.",
            "2e − 2.",
            "e − 1."
          ],
          "answer": 0,
          "explanation": "Nguyên hàm của 3x<sup>2</sup> + 2e<sup>x</sup> là x<sup>3</sup> + 2e<sup>x</sup>. Do đó I = (x<sup>3</sup> + 2e<sup>x</sup>)|<sub>0</sub><sup>1</sup> = (1 + 2e) − (0 + 2·1) = 2e − 1."
        }
      ]
    },
    {
      "unitId": "U4-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Thể tích khối tròn xoay",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Cho hình phẳng (H) giới hạn bởi đồ thị hàm số y = √x, trục hoành Ox và đường thẳng x = 4. Thể tích khối tròn xoay tạo thành khi quay (H) quanh trục Ox bằng:",
          "options": [
            "4π.",
            "6π.",
            "8π.",
            "16π."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức V = π∫<sub>0</sub><sup>4</sup> (√x)<sup>2</sup>dx = π∫<sub>0</sub><sup>4</sup> x dx = π·(x<sup>2</sup>/2)|<sub>0</sub><sup>4</sup> = 8π."
        }
      ]
    },
    {
      "unitId": "U4-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Bài toán chuyển động thẳng biến đổi",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P4-072",
          "number": 72,
          "difficulty": 2,
          "prompt": "Một ô tô bắt đầu chuyển động thẳng từ trạng thái đứng yên (v<sub>0</sub> = 0) với gia tốc thay đổi theo thời gian a(t) = 2t + 1 (m/s<sup>2</sup>). Quãng đường ô tô đi được trong 6 giây đầu tiên kể từ lúc xuất phát bằng:",
          "options": [
            "72 m.",
            "84 m.",
            "90 m.",
            "108 m."
          ],
          "answer": 2,
          "explanation": "Vận tốc tại thời điểm t: v(t) = ∫(2t + 1)dt = t<sup>2</sup> + t + C. Vì v(0) = 0 ⇒ C = 0 ⇒ v(t) = t<sup>2</sup> + t. Quãng đường đi được trong 6 giây đầu: S = ∫<sub>0</sub><sup>6</sup> (t<sup>2</sup> + t)dt = (t<sup>3</sup>/3 + t<sup>2</sup>/2)|<sub>0</sub><sup>6</sup> = 72 + 18 = 90 m."
        }
      ]
    },
    {
      "unitId": "U4-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Cấp số nhân",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Cho cấp số nhân (u<sub>n</sub>) có tất cả các số hạng đều dương, thỏa mãn u<sub>2</sub> = 6 và u<sub>5</sub> = 48.</p>",
      "questions": [
        {
          "id": "VACT27-P4-073",
          "number": 73,
          "difficulty": 1,
          "prompt": "Số hạng đầu u<sub>1</sub> và công bội q của cấp số nhân (u<sub>n</sub>) lần lượt là:",
          "options": [
            "u<sub>1</sub> = 3 và q = 2.",
            "u<sub>1</sub> = 2 và q = 3.",
            "u<sub>1</sub> = 4 và q = 2.",
            "u<sub>1</sub> = 3 và q = 4."
          ],
          "answer": 0,
          "explanation": "Ta có u<sub>5</sub> / u<sub>2</sub> = q<sup>3</sup> = 48 / 6 = 8 ⇒ q = 2. Từ u<sub>2</sub> = u<sub>1</sub>·q = 6 ⇒ u<sub>1</sub> = 3."
        },
        {
          "id": "VACT27-P4-074",
          "number": 74,
          "difficulty": 2,
          "prompt": "Tổng 8 số hạng đầu tiên S<sub>8</sub> của cấp số nhân (u<sub>n</sub>) bằng:",
          "options": [
            "381.",
            "510.",
            "765.",
            "768."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức S<sub>8</sub> = u<sub>1</sub>·(q<sup>8</sup> − 1) / (q − 1) = 3·(2<sup>8</sup> − 1) / (2 − 1) = 3 × 255 = 765."
        }
      ]
    },
    {
      "unitId": "U4-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học Oxyz - Mặt cầu & Thiết diện mặt phẳng",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Trong không gian tọa độ Oxyz, cho mặt cầu (S) có tâm I(1; −2; 3) và đi qua điểm A(3; 0; 2).</p>",
      "questions": [
        {
          "id": "VACT27-P4-075",
          "number": 75,
          "difficulty": 1,
          "prompt": "Phương trình chính tắc của mặt cầu (S) là:",
          "options": [
            "(x − 1)<sup>2</sup> + (y + 2)<sup>2</sup> + (z − 3)<sup>2</sup> = 9.",
            "(x + 1)<sup>2</sup> + (y − 2)<sup>2</sup> + (z + 3)<sup>2</sup> = 9.",
            "(x − 1)<sup>2</sup> + (y + 2)<sup>2</sup> + (z − 3)<sup>2</sup> = 3.",
            "(x − 3)<sup>2</sup> + y<sup>2</sup> + (z − 2)<sup>2</sup> = 9."
          ],
          "answer": 0,
          "explanation": "Bán kính R = IA = √[(3 − 1)<sup>2</sup> + (0 + 2)<sup>2</sup> + (2 − 3)<sup>2</sup>] = √(4 + 4 + 1) = 3 ⇒ R<sup>2</sup> = 9. Phương trình (S): (x − 1)<sup>2</sup> + (y + 2)<sup>2</sup> + (z − 3)<sup>2</sup> = 9."
        },
        {
          "id": "VACT27-P4-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Mặt phẳng (P): 2x − y + 2z − 4 = 0 cắt mặt cầu (S) theo giao tuyến là một đường tròn (C). Bán kính r của đường tròn (C) bằng:",
          "options": [
            "√3.",
            "2.",
            "√5.",
            "√7."
          ],
          "answer": 2,
          "explanation": "Khoảng cách từ tâm I(1; −2; 3) đến (P): d = |2(1) − (−2) + 2(3) − 4| / √(2<sup>2</sup> + (−1)<sup>2</sup> + 2<sup>2</sup>) = |2 + 2 + 6 − 4| / 3 = 6 / 3 = 2. Bán kính đường tròn giao tuyến r = √(R<sup>2</sup> − d<sup>2</sup>) = √(9 − 4) = √5."
        }
      ]
    },
    {
      "unitId": "U4-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ thức lượng trong tam giác",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Cho tam giác ABC có độ dài hai cạnh AB = 5, AC = 8 và góc BAC = 60°.</p>",
      "questions": [
        {
          "id": "VACT27-P4-077",
          "number": 77,
          "difficulty": 1,
          "prompt": "Độ dài cạnh BC của tam giác ABC bằng:",
          "options": [
            "6.",
            "7.",
            "√57.",
            "8."
          ],
          "answer": 1,
          "explanation": "Áp dụng định lí côsin: BC<sup>2</sup> = AB<sup>2</sup> + AC<sup>2</sup> − 2·AB·AC·cos 60° = 25 + 64 − 2·5·8·(1/2) = 89 − 40 = 49 ⇒ BC = 7."
        },
        {
          "id": "VACT27-P4-078",
          "number": 78,
          "difficulty": 1,
          "prompt": "Diện tích S của tam giác ABC bằng:",
          "options": [
            "10√2.",
            "10√3.",
            "20.",
            "20√3."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức diện tích: S = (1/2)·AB·AC·sin 60° = (1/2)·5·8·(√3/2) = 10√3."
        }
      ]
    },
    {
      "unitId": "U4-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Khảo sát hàm phân thức bậc hai trên bậc nhất (Tiệm cận xiên)",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số y = (x<sup>2</sup> − 2x + 5) / (x − 1) có đồ thị là (C).</p>",
      "questions": [
        {
          "id": "VACT27-P4-079",
          "number": 79,
          "difficulty": 2,
          "prompt": "Đường tiệm cận xiên của đồ thị (C) có phương trình là:",
          "options": [
            "y = x + 1.",
            "y = x − 1.",
            "y = x − 2.",
            "y = 2x − 1."
          ],
          "answer": 1,
          "explanation": "Chia đa thức: y = (x<sup>2</sup> − 2x + 1 + 4) / (x − 1) = (x − 1) + 4/(x − 1). Khi x → ±∞ thì 4/(x − 1) → 0 nên tiệm cận xiên là y = x − 1."
        },
        {
          "id": "VACT27-P4-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Giá trị cực tiểu y<sub>CT</sub> của hàm số đã cho bằng:",
          "options": [
            "−4.",
            "2.",
            "4.",
            "5."
          ],
          "answer": 2,
          "explanation": "Đạo hàm y' = 1 − 4/(x − 1)<sup>2</sup> = 0 ⇔ (x − 1)<sup>2</sup> = 4 ⇔ x = −1 (cực đại y = −4) hoặc x = 3 (cực tiểu y = 3 − 1 + 4/2 = 4). Vậy y<sub>CT</sub> = 4."
        },
        {
          "id": "VACT27-P4-081",
          "number": 81,
          "difficulty": 3,
          "prompt": "Khoảng cách giữa hai điểm cực trị A và B của đồ thị (C) bằng:",
          "options": [
            "2√5.",
            "4√3.",
            "4√5.",
            "8√2."
          ],
          "answer": 2,
          "explanation": "Hai điểm cực trị là A(−1; −4) và B(3; 4). Khoảng cách AB = √[(3 − (−1))<sup>2</sup> + (4 − (−4))<sup>2</sup>] = √(4<sup>2</sup> + 8<sup>2</sup>) = √80 = 4√5."
        }
      ]
    },
    {
      "unitId": "U4-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Xác suất có điều kiện & Công thức Bayes (GDPT 2018)",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Một nhà máy linh kiện điện tử có hai dây chuyền sản xuất M<sub>1</sub> và M<sub>2</sub>. Dây chuyền M<sub>1</sub> sản xuất <strong>60%</strong> tổng sản lượng với tỉ lệ sản phẩm lỗi là <strong>2%</strong>; dây chuyền M<sub>2</sub> sản xuất <strong>40%</strong> tổng sản lượng với tỉ lệ sản phẩm lỗi là <strong>5%</strong>. Kiểm tra ngẫu nhiên 1 sản phẩm từ kho tổng hợp của nhà máy.</p>",
      "questions": [
        {
          "id": "VACT27-P4-082",
          "number": 82,
          "difficulty": 2,
          "prompt": "Xác suất để sản phẩm lấy ra là sản phẩm <strong>bị lỗi</strong> bằng:",
          "options": [
            "2,8%.",
            "3,2%.",
            "3,5%.",
            "7,0%."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức xác suất toàn phần: P(Lỗi) = P(M<sub>1</sub>)·P(Lỗi|M<sub>1</sub>) + P(M<sub>2</sub>)·P(Lỗi|M<sub>2</sub>) = 0,60×0,02 + 0,40×0,05 = 0,012 + 0,020 = 0,032 = 3,2%."
        },
        {
          "id": "VACT27-P4-083",
          "number": 83,
          "difficulty": 3,
          "prompt": "Giả sử sản phẩm lấy ra <strong>bị lỗi</strong>. Xác suất để sản phẩm đó do dây chuyền <strong>M<sub>2</sub></strong> sản xuất bằng:",
          "options": [
            "37,5%.",
            "50,0%.",
            "62,5%.",
            "75,0%."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức Bayes: P(M<sub>2</sub> | Lỗi) = [P(M<sub>2</sub>)·P(Lỗi|M<sub>2</sub>)] / P(Lỗi) = 0,020 / 0,032 = 20 / 32 = 5 / 8 = 62,5%."
        },
        {
          "id": "VACT27-P4-084",
          "number": 84,
          "difficulty": 2,
          "prompt": "Xác suất để sản phẩm lấy ra vừa <strong>đạt chuẩn (không lỗi)</strong> vừa do dây chuyền <strong>M<sub>1</sub></strong> sản xuất bằng:",
          "options": [
            "56,0%.",
            "58,8%.",
            "60,0%.",
            "96,8%."
          ],
          "answer": 1,
          "explanation": "P(M<sub>1</sub> và Không lỗi) = P(M<sub>1</sub>)·P(Không lỗi | M<sub>1</sub>) = 0,60 × (1 − 0,02) = 0,60 × 0,98 = 0,588 = 58,8%."
        }
      ]
    },
    {
      "unitId": "U4-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Khối trụ tròn xoay",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Cho hình trụ tròn xoay có bán kính đáy r = 3 cm và chiều cao h = 8 cm.</p>",
      "questions": [
        {
          "id": "VACT27-P4-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Diện tích xung quanh S<sub>xq</sub> của hình trụ đã cho bằng:",
          "options": [
            "24π cm<sup>2</sup>.",
            "36π cm<sup>2</sup>.",
            "48π cm<sup>2</sup>.",
            "66π cm<sup>2</sup>."
          ],
          "answer": 2,
          "explanation": "S<sub>xq</sub> = 2πrh = 2π · 3 · 8 = 48π cm<sup>2</sup>."
        },
        {
          "id": "VACT27-P4-086",
          "number": 86,
          "difficulty": 1,
          "prompt": "Thể tích V của khối trụ đã cho bằng:",
          "options": [
            "24π cm<sup>3</sup>.",
            "48π cm<sup>3</sup>.",
            "72π cm<sup>3</sup>.",
            "96π cm<sup>3</sup>."
          ],
          "answer": 2,
          "explanation": "V = πr<sup>2</sup>h = π · 3<sup>2</sup> · 8 = 72π cm<sup>3</sup>."
        },
        {
          "id": "VACT27-P4-087",
          "number": 87,
          "difficulty": 2,
          "prompt": "Thiết diện đi qua trục của hình trụ là một hình chữ nhật. Độ dài đường chéo của hình chữ nhật thiết diện này bằng:",
          "options": [
            "8 cm.",
            "10 cm.",
            "12 cm.",
            "14 cm."
          ],
          "answer": 1,
          "explanation": "Thiết diện qua trục là hình chữ nhật có hai kích thước là đường kính đáy 2r = 6 cm và chiều cao h = 8 cm ⇒ đường chéo = √(6<sup>2</sup> + 8<sup>2</sup>) = 10 cm."
        }
      ]
    },
    {
      "unitId": "U4-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Lăng trụ đứng tam giác",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho hình lăng trụ đứng ABC.A'B'C' có đáy ABC là tam giác vuông tại B với AB = 3a, BC = 4a và cạnh bên AA' = 5a.</p>",
      "questions": [
        {
          "id": "VACT27-P4-088",
          "number": 88,
          "difficulty": 1,
          "prompt": "Thể tích V của khối lăng trụ đứng ABC.A'B'C' bằng:",
          "options": [
            "10a<sup>3</sup>.",
            "20a<sup>3</sup>.",
            "30a<sup>3</sup>.",
            "60a<sup>3</sup>."
          ],
          "answer": 2,
          "explanation": "Diện tích đáy S<sub>ABC</sub> = (1/2)·AB·BC = (1/2)·3a·4a = 6a<sup>2</sup>. Thể tích khối lăng trụ V = S<sub>ABC</sub> · AA' = 6a<sup>2</sup> · 5a = 30a<sup>3</sup>."
        },
        {
          "id": "VACT27-P4-089",
          "number": 89,
          "difficulty": 2,
          "prompt": "Góc giữa đường thẳng A'C và mặt phẳng đáy (ABC) bằng:",
          "options": [
            "30°.",
            "45°.",
            "60°.",
            "75°."
          ],
          "answer": 1,
          "explanation": "Vì AA' ⊥ (ABC) nên hình chiếu của A'C lên (ABC) là AC ⇒ góc cần tìm là góc A'CA. Trong tam giác vuông ABC có AC = √(3a<sup>2</sup> + 4a<sup>2</sup>) = 5a. Khi đó tan(A'CA) = AA' / AC = 5a / 5a = 1 ⇒ góc bằng 45°."
        },
        {
          "id": "VACT27-P4-090",
          "number": 90,
          "difficulty": 3,
          "prompt": "Khoảng cách từ điểm B đến mặt phẳng (ACC'A') bằng:",
          "options": [
            "6a / 5.",
            "12a / 5.",
            "15a / 4.",
            "3a."
          ],
          "answer": 1,
          "explanation": "Trong mặt phẳng đáy (ABC), kẻ BH ⊥ AC (H ∈ AC). Vì AA' ⊥ (ABC) ⇒ AA' ⊥ BH ⇒ BH ⊥ (ACC'A'). Vậy d(B, (ACC'A')) = BH = (AB·BC) / AC = (3a·4a) / 5a = 12a / 5."
        }
      ]
    },
    {
      "unitId": "U4-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Lập lịch ôn tập 5 ngày trong tuần",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Một trung tâm tổ chức 5 buổi chuyên đề ôn thi gồm <strong>Toán, Lý, Hóa, Sinh, Anh</strong> vào 5 ngày liên tiếp từ <strong>Thứ Hai đến Thứ Sáu</strong> (mỗi ngày đúng 1 môn). Lịch học phải thỏa mãn các điều kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li>Môn <strong>Toán</strong> học trước môn <strong>Hóa</strong> và giữa hai môn này có ít nhất 1 ngày khác (không học hai ngày liên tiếp).</li><li>Môn <strong>Lý</strong> học ngay sau ngày học môn <strong>Anh</strong>.</li><li>Môn <strong>Sinh</strong> không học vào Thứ Hai và không học vào Thứ Sáu.</li><li>Môn <strong>Hóa</strong> chỉ được xếp vào Thứ Năm hoặc Thứ Sáu.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P4-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Lịch học nào sau đây (từ Thứ Hai đến Thứ Sáu) là <strong>hợp lệ</strong>?",
          "options": [
            "Toán – Anh – Lý – Hóa – Sinh.",
            "Anh – Lý – Toán – Sinh – Hóa.",
            "Sinh – Anh – Lý – Toán – Hóa.",
            "Toán – Hóa – Sinh – Anh – Lý."
          ],
          "answer": 1,
          "explanation": "Kiểm tra: A sai (Sinh vào Thứ Sáu); C sai (Sinh vào Thứ Hai và Toán kề Hóa); D sai (Toán kề Hóa và Hóa vào Thứ Ba). Chỉ B (Anh – Lý – Toán – Sinh – Hóa) thỏa mãn đủ 4 điều kiện."
        },
        {
          "id": "VACT27-P4-092",
          "number": 92,
          "difficulty": 2,
          "prompt": "Nếu môn <strong>Toán</strong> được xếp vào <strong>Thứ Tư</strong>, thì môn nào <strong>bắt buộc</strong> phải học vào <strong>Thứ Hai</strong>?",
          "options": [
            "Anh.",
            "Lý.",
            "Sinh.",
            "Hóa."
          ],
          "answer": 0,
          "explanation": "Toán = Thứ Tư ⇒ Hóa bắt buộc = Thứ Sáu (vì không kề Toán). Cặp liền kề (Anh – Lý) chỉ còn thể xếp vào (Thứ Hai – Thứ Ba), còn Sinh vào Thứ Năm. Vậy Thứ Hai bắt buộc là môn Anh."
        },
        {
          "id": "VACT27-P4-093",
          "number": 93,
          "difficulty": 3,
          "prompt": "Nếu môn <strong>Anh</strong> được xếp vào <strong>Thứ Tư</strong>, thì môn nào <strong>bắt buộc</strong> phải học vào <strong>Thứ Ba</strong>?",
          "options": [
            "Toán.",
            "Lý.",
            "Sinh.",
            "Hóa."
          ],
          "answer": 2,
          "explanation": "Anh = Thứ Tư ⇒ Lý = Thứ Năm ⇒ Hóa bắt buộc = Thứ Sáu. Hai ngày đầu (Thứ Hai, Thứ Ba) dành cho Toán và Sinh; vì Sinh không học Thứ Hai nên Sinh bắt buộc = Thứ Ba (và Toán = Thứ Hai)."
        }
      ]
    },
    {
      "unitId": "U4-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Ghép cặp đối tượng (Chọn ngành đại học)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Bốn học sinh <strong>Huy, Kiên, Mai, Vy</strong> mỗi người đăng ký vào đúng một ngành đại học khác nhau trong 4 ngành: <strong>CNTT, Y khoa, Kinh tế, Kiến trúc</strong>. Biết các thông tin sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>Huy</strong> không học ngành <strong>CNTT</strong> và cũng không học <strong>Y khoa</strong>.</li><li><strong>Mai</strong> học một trong hai ngành là <strong>Y khoa</strong> hoặc <strong>Kiến trúc</strong>.</li><li>Cả <strong>Kiên</strong> và <strong>Vy</strong> đều không học ngành <strong>Kiến trúc</strong>.</li><li><strong>Kiên</strong> không học ngành <strong>CNTT</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P4-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Ai là người <strong>chắc chắn</strong> đăng ký ngành <strong>CNTT</strong>?",
          "options": [
            "Huy.",
            "Kiên.",
            "Mai.",
            "Vy."
          ],
          "answer": 3,
          "explanation": "Theo các dữ kiện: Huy không học CNTT (1), Mai chỉ học Y khoa hoặc Kiến trúc nên không học CNTT (2), Kiên không học CNTT (4). Do đó người duy nhất có thể học CNTT là Vy."
        },
        {
          "id": "VACT27-P4-095",
          "number": 95,
          "difficulty": 2,
          "prompt": "Nếu <strong>Huy</strong> đăng ký ngành <strong>Kinh tế</strong>, thì <strong>Kiên</strong> và <strong>Mai</strong> lần lượt đăng ký những ngành nào?",
          "options": [
            "Y khoa và Kiến trúc.",
            "Kiến trúc và Y khoa.",
            "CNTT và Y khoa.",
            "Y khoa và Kinh tế."
          ],
          "answer": 0,
          "explanation": "Đã biết Vy = CNTT; thêm Huy = Kinh tế ⇒ còn 2 ngành là Y khoa và Kiến trúc cho Kiên và Mai. Vì Kiên không học Kiến trúc (điều kiện 3) nên Kiên = Y khoa và Mai = Kiến trúc."
        },
        {
          "id": "VACT27-P4-096",
          "number": 96,
          "difficulty": 3,
          "prompt": "Khẳng định nào sau đây <strong>không thể xảy ra</strong>?",
          "options": [
            "Huy học ngành Kiến trúc và Kiên học ngành Kinh tế.",
            "Huy học ngành Kinh tế và Mai học ngành Kiến trúc.",
            "Mai học ngành Y khoa và Vy học ngành CNTT.",
            "Cả Huy và Kiên đều không học ngành Kinh tế."
          ],
          "answer": 3,
          "explanation": "Chỉ có đúng 2 phương án hợp lệ: (Huy–Kinh tế, Kiên–Y khoa, Mai–Kiến trúc, Vy–CNTT) hoặc (Huy–Kiến trúc, Kiên–Kinh tế, Mai–Y khoa, Vy–CNTT). Trong cả hai trường hợp, ngành Kinh tế luôn thuộc về Huy hoặc Kiên nên không thể cả hai cùng không học Kinh tế."
        }
      ]
    },
    {
      "unitId": "U4-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Cơ cấu sản lượng điện quốc gia",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Bảng số liệu dưới đây thống kê sản lượng điện phát theo các nhóm nguồn chính của một hệ thống điện quốc gia vào hai năm 2020 và 2025 (đơn vị: tỉ kWh):</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Sản lượng điện phát theo cơ cấu nguồn của một hệ thống điện quốc gia năm 2020 và 2025 (đơn vị: tỉ kWh)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Nguồn điện</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Năm 2020 (tỉ kWh)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Năm 2025 (tỉ kWh)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Thủy điện</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">72</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">84</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Nhiệt điện (than & khí)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">144</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">150</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Năng lượng tái tạo (gió & mặt trời)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">24</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">66</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Tổng cộng</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">240</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">300</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P4-097",
          "number": 97,
          "difficulty": 1,
          "prompt": "Tổng sản lượng điện toàn hệ thống năm 2025 tăng bao nhiêu phần trăm (%) so với năm 2020?",
          "options": [
            "20,0%.",
            "25,0%.",
            "30,0%.",
            "60,0%."
          ],
          "answer": 1,
          "explanation": "Mức tăng phần trăm tổng sản lượng = (300 − 240) / 240 × 100% = 60 / 240 × 100% = 25,0%."
        },
        {
          "id": "VACT27-P4-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "Giai đoạn 2020 – 2025, sản lượng điện từ <strong>Năng lượng tái tạo (gió & mặt trời)</strong> tăng bao nhiêu phần trăm (%)?",
          "options": [
            "142,0%.",
            "160,0%.",
            "175,0%.",
            "275,0%."
          ],
          "answer": 2,
          "explanation": "Tốc độ tăng trưởng năng lượng tái tạo = (66 − 24) / 24 × 100% = 42 / 24 × 100% = 175,0%."
        },
        {
          "id": "VACT27-P4-099",
          "number": 99,
          "difficulty": 2,
          "prompt": "So với năm 2020, <strong>tỷ trọng (%)</strong> của Năng lượng tái tạo trong tổng sản lượng điện năm 2025 đã tăng thêm bao nhiêu điểm phần trăm?",
          "options": [
            "10 điểm phần trăm.",
            "12 điểm phần trăm.",
            "14 điểm phần trăm.",
            "22 điểm phần trăm."
          ],
          "answer": 1,
          "explanation": "Tỷ trọng năm 2020 = 24 / 240 = 10%. Tỷ trọng năm 2025 = 66 / 300 = 22%. Mức tăng thêm = 22% − 10% = 12 điểm phần trăm."
        }
      ]
    },
    {
      "unitId": "U4-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Tứ phân vị & Khoảng tứ phân vị ghép nhóm (GDPT 2018)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Kết quả điểm kiểm tra (thang 100 điểm) của 80 thí sinh tham gia đợt khảo sát năng lực được thống kê trong bảng tần số ghép nhóm sau:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng phân bố điểm kiểm tra (thang 100 điểm) của 80 thí sinh tham gia đợt khảo sát</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Khoảng điểm</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Số thí sinh (tần số f)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[40; 50)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">8</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[50; 60)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">16</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[60; 70)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">26</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[70; 80)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">20</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[80; 90)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">10</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P4-100",
          "number": 100,
          "difficulty": 2,
          "prompt": "Tứ phân vị thứ nhất Q<sub>1</sub> của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "55,0.",
            "57,5.",
            "58,5.",
            "60,0."
          ],
          "answer": 1,
          "explanation": "Cỡ mẫu N = 80 ⇒ N/4 = 20. Tần số tích lũy: 8, 24, 50, 70, 80 ⇒ nhóm chứa Q<sub>1</sub> là [50; 60). Công thức: Q<sub>1</sub> = 50 + [(20 − 8) / 16] × 10 = 50 + 7,5 = 57,5."
        },
        {
          "id": "VACT27-P4-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Tứ phân vị thứ ba Q<sub>3</sub> của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "72,5.",
            "74,0.",
            "75,0.",
            "77,5."
          ],
          "answer": 2,
          "explanation": "Vị trí 3N/4 = 60 thuộc nhóm [70; 80) (tần số tích lũy trước đó là 50, tần số nhóm là 20). Công thức: Q<sub>3</sub> = 70 + [(60 − 50) / 20] × 10 = 70 + 5,0 = 75,0."
        },
        {
          "id": "VACT27-P4-102",
          "number": 102,
          "difficulty": 2,
          "prompt": "Khoảng tứ phân vị Δ<sub>Q</sub> = Q<sub>3</sub> − Q<sub>1</sub> (đo độ phân tán của 50% số liệu ở giữa) bằng:",
          "options": [
            "15,0.",
            "16,5.",
            "17,5.",
            "20,0."
          ],
          "answer": 2,
          "explanation": "Từ hai câu trên ta có Δ<sub>Q</sub> = Q<sub>3</sub> − Q<sub>1</sub> = 75,0 − 57,5 = 17,5."
        }
      ]
    },
    {
      "unitId": "U4-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Chuẩn độ axit – bazơ)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Chuẩn độ axit – bazơ là phương pháp phân tích thể tích dùng dung dịch đã biết chính xác nồng độ (dung dịch chuẩn) để xác định nồng độ chưa biết của dung dịch khác thông qua phản ứng trung hòa. Để xác định nồng độ mol của dung dịch HCl chưa biết, một học sinh lấy chính xác <strong>20,0 mL dung dịch HCl</strong> cho vào bình tam giác, thêm 2 giọt chất chỉ thị <strong>phenolphtalein</strong> (không màu trong môi trường axit/trung tính, chuyển sang màu hồng nhạt bền khi pH > 8,3).</p><p>Sau đó, học sinh nhỏ từ từ dung dịch chuẩn <strong>NaOH 0,10 M</strong> từ buret xuống bình tam giác và lắc đều cho đến khi xuất hiện màu hồng nhạt bền trong 30 giây thì dừng lại. Phản ứng xảy ra theo phương trình: <strong>HCl + NaOH → NaCl + H<sub>2</sub>O</strong>. Lặp lại thí nghiệm 3 lần, thể tích dung dịch NaOH 0,10 M đã tiêu tốn lần lượt là <strong>24,8 mL</strong>; <strong>25,0 mL</strong> và <strong>25,2 mL</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P4-103",
          "number": 103,
          "difficulty": 1,
          "prompt": "Trước khi bắt đầu nhỏ dung dịch NaOH từ buret xuống, dung dịch trong bình tam giác (chứa HCl và 2 giọt phenolphtalein) có màu gì?",
          "options": [
            "Không màu.",
            "Màu hồng đậm.",
            "Màu xanh lam.",
            "Màu vàng cam."
          ],
          "answer": 0,
          "explanation": "Phenolphtalein không màu trong môi trường axit (HCl có pH < 7) và chỉ chuyển hồng khi dung dịch bắt đầu hơi dư kiềm (pH > 8,3)."
        },
        {
          "id": "VACT27-P4-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Dựa vào thể tích trung bình của dung dịch NaOH 0,10 M qua 3 lần chuẩn độ, nồng độ mol của dung dịch HCl ban đầu bằng:",
          "options": [
            "0,080 M.",
            "0,100 M.",
            "0,125 M.",
            "0,150 M."
          ],
          "answer": 2,
          "explanation": "Thể tích trung bình V<sub>NaOH</sub> = (24,8 + 25,0 + 25,2) / 3 = 25,0 mL. Tại điểm tương đương: n<sub>HCl</sub> = n<sub>NaOH</sub> ⇔ C<sub>HCl</sub> · 20,0 = 0,10 · 25,0 ⇒ C<sub>HCl</sub> = 2,5 / 20,0 = 0,125 M."
        },
        {
          "id": "VACT27-P4-105",
          "number": 105,
          "difficulty": 3,
          "prompt": "Nếu trong một lần thao tác, học sinh sơ ý nhỏ dư dung dịch NaOH làm dung dịch trong bình tam giác chuyển sang <strong>màu hồng đậm</strong> rồi mới đọc thể tích trên buret, thì giá trị nồng độ HCl tính được sẽ bị sai lệch như thế nào?",
          "options": [
            "Cao hơn so với nồng độ thực tế của dung dịch HCl.",
            "Thấp hơn so với nồng độ thực tế của dung dịch HCl.",
            "Không bị ảnh hưởng vì thể tích HCl ban đầu vẫn là 20,0 mL.",
            "Bằng đúng 0 M vì phenolphtalein đã bị phân hủy hoàn toàn."
          ],
          "answer": 0,
          "explanation": "Nhỏ dư NaOH khiến thể tích V<sub>NaOH</sub> đọc được lớn hơn thể tích tương đương thực tế ⇒ theo công thức C<sub>HCl</sub> = (C<sub>NaOH</sub> · V<sub>NaOH</sub>) / V<sub>HCl</sub>, kết quả nồng độ HCl tính ra sẽ cao hơn thực tế."
        }
      ]
    },
    {
      "unitId": "U4-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Nhiệt dung riêng & Nhiệt hóa hơi)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Để làm tăng nhiệt độ của một vật có khối lượng m (kg), nhiệt dung riêng c (J/kg·K) từ nhiệt độ t<sub>1</sub> lên t<sub>2</sub> (khi chưa chuyển thể), nhiệt lượng cần cung cấp là <strong>Q = m·c·(t<sub>2</sub> − t<sub>1</sub>)</strong>. Khi chất lỏng đã đạt nhiệt độ sôi, nhiệt lượng cần cung cấp để hóa hơi hoàn toàn khối lượng Δm chất lỏng đó ở nhiệt độ không đổi là <strong>Q<sub>h</sub> = L·Δm</strong>, trong đó L là nhiệt hóa hơi riêng (J/kg).</p><p>Một ấm siêu tốc có công suất điện tiêu thụ ổn định <strong>P = 1.500 W</strong> và hiệu suất đun nước <strong>H = 80%</strong> (20% điện năng hao phí tỏa ra vỏ ấm và môi trường). Người ta dùng ấm để đun <strong>m = 1,5 kg nước</strong> từ nhiệt độ ban đầu <strong>20°C</strong> đến khi sôi ở <strong>100°C</strong>. Biết nhiệt dung riêng của nước là <strong>c = 4.200 J/(kg·K)</strong> và nhiệt hóa hơi riêng của nước ở 100°C là <strong>L = 2,26 × 10<sup>6</sup> J/kg</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P4-106",
          "number": 106,
          "difficulty": 2,
          "prompt": "Nhiệt lượng có ích Q<sub>ích</sub> cần thiết để đun 1,5 kg nước từ 20°C lên đến 100°C bằng:",
          "options": [
            "336 kJ.",
            "420 kJ.",
            "504 kJ.",
            "630 kJ."
          ],
          "answer": 2,
          "explanation": "Q<sub>ích</sub> = m·c·Δt = 1,5 × 4.200 × (100 − 20) = 1,5 × 4.200 × 80 = 504.000 J = 504 kJ."
        },
        {
          "id": "VACT27-P4-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Thời gian cần thiết để ấm siêu tốc đun sôi lượng nước trên (từ 20°C lên 100°C) là:",
          "options": [
            "5 phút 36 giây.",
            "6 phút 00 giây.",
            "7 phút 00 giây.",
            "8 phút 20 giây."
          ],
          "answer": 2,
          "explanation": "Công suất nhiệt có ích truyền cho nước: P<sub>ích</sub> = P · H = 1.500 × 80% = 1.200 W. Thời gian đun sôi: t = Q<sub>ích</sub> / P<sub>ích</sub> = 504.000 / 1.200 = 420 giây = 7 phút."
        },
        {
          "id": "VACT27-P4-108",
          "number": 108,
          "difficulty": 2,
          "prompt": "Khi nước đang sôi ở 100°C, nếu tiếp tục đun cho đến khi có đúng <strong>0,1 kg nước</strong> hóa thành hơi ở 100°C, thì nhiệt lượng nước đã hấp thụ riêng cho quá trình hóa hơi đó bằng:",
          "options": [
            "42 kJ.",
            "113 kJ.",
            "226 kJ.",
            "452 kJ."
          ],
          "answer": 2,
          "explanation": "Nhiệt lượng hóa hơi ở 100°C: Q<sub>h</sub> = L · Δm = 2,26 × 10<sup>6</sup> × 0,1 = 226.000 J = 226 kJ."
        }
      ]
    },
    {
      "unitId": "U4-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Cân bằng di truyền Hardy – Weinberg)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Theo định luật Hardy – Weinberg, một quần thể giao phối ngẫu nhiên có kích thước lớn và không chịu tác động của các nhân tố tiến hóa (đột biến, chọn lọc tự nhiên, di – nhập gen...) sẽ đạt trạng thái cân bằng di truyền với cấu trúc kiểu gen tuân theo đẳng thức: <strong>p<sup>2</sup> AA + 2pq Aa + q<sup>2</sup> aa = 1</strong>, trong đó <strong>p</strong> là tần số alen trội A, <strong>q</strong> là tần số alen lặn a và <strong>p + q = 1</strong>.</p><p>Xét một quần thể người có quy mô <strong>10.000 cá thể</strong> đang ở trạng thái cân bằng di truyền về một tính trạng do một gen trên nhiễm sắc thể thường quy định (alen A trội hoàn toàn so với alen a). Khảo sát thực tế ghi nhận có đúng <strong>400 cá thể</strong> biểu hiện kiểu hình lặn (kiểu gen aa).</p>",
      "questions": [
        {
          "id": "VACT27-P4-109",
          "number": 109,
          "difficulty": 2,
          "prompt": "Tần số alen trội A (p) và tần số alen lặn a (q) trong quần thể trên lần lượt là:",
          "options": [
            "p = 0,96 và q = 0,04.",
            "p = 0,80 và q = 0,20.",
            "p = 0,60 và q = 0,40.",
            "p = 0,20 và q = 0,80."
          ],
          "answer": 1,
          "explanation": "Tỷ lệ kiểu gen đồng hợp lặn q<sup>2</sup> = 400 / 10.000 = 0,04 ⇒ q = √0,04 = 0,20 ⇒ p = 1 − 0,20 = 0,80."
        },
        {
          "id": "VACT27-P4-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Theo lí thuyết, số cá thể có kiểu gen dị hợp tử (Aa — người mang alen lặn nhưng biểu hiện kiểu hình trội) trong quần thể trên bằng:",
          "options": [
            "1.600 cá thể.",
            "3.200 cá thể.",
            "6.400 cá thể.",
            "9.600 cá thể."
          ],
          "answer": 1,
          "explanation": "Tỷ lệ cá thể dị hợp Aa = 2pq = 2 × 0,80 × 0,20 = 0,32 (32%). Số cá thể Aa = 0,32 × 10.000 = 3.200 cá thể."
        },
        {
          "id": "VACT27-P4-111",
          "number": 111,
          "difficulty": 3,
          "prompt": "Chọn ngẫu nhiên một cá thể có <strong>kiểu hình trội</strong> trong quần thể trên. Xác suất để cá thể đó có kiểu gen <strong>dị hợp tử (Aa)</strong> bằng:",
          "options": [
            "1/4.",
            "1/3.",
            "1/2.",
            "2/3."
          ],
          "answer": 1,
          "explanation": "Tỷ lệ cá thể có kiểu hình trội = AA + Aa = p<sup>2</sup> + 2pq = 0,64 + 0,32 = 0,96. Trong nhóm này, tỷ lệ cá thể dị hợp Aa = 0,32 / 0,96 = 1/3."
        }
      ]
    },
    {
      "unitId": "U4-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Đồng bằng sông Cửu Long & Xâm nhập mặn)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Đồng bằng sông Cửu Long (ĐBSCL) là vựa lúa, trái cây và thủy sản lớn nhất cả nước, đóng góp hơn 50% sản lượng lúa và khoảng 90% lượng gạo xuất khẩu của Việt Nam. Tuy nhiên, với địa hình thấp phẳng (phần lớn có độ cao dưới 2 m so với mực nước biển) cùng hệ thống sông rạch chằng chịt thông ra biển, vùng đất này đang nằm trong nhóm các đồng bằng chịu tổn thương nặng nề nhất trước biến đổi khí hậu toàn cầu.</p><p>Những năm gần đây, tình trạng <strong>xâm nhập mặn</strong> vào mùa khô (từ tháng 12 đến tháng 4 năm sau) ngày càng diễn ra sớm hơn và lấn sâu hơn vào nội đồng (nhiều nơi vượt quá 50–70 km tính từ cửa sông). Nguyên nhân không chỉ đến từ hiện tượng El Niño và nước biển dâng mà còn do lưu lượng nước và lượng phù sa từ thượng nguồn sông Mê Kông suy giảm mạnh sau khi nhiều đập thủy điện được xây dựng, kết hợp tình trạng khai thác nước ngầm quá mức gây sụt lún nền đất. Trước thách thức đó, thay vì chỉ đắp đê cứng ngăn mặn bằng mọi giá, chiến lược “thuận thiên” (Nghị quyết 120/NQ-CP) đang được triển khai: chuyển đổi cơ cấu cây trồng – vật nuôi theo ba vùng sinh thái (ngọt – lợ – mặn), mở rộng mô hình luân canh tôm – lúa và trồng giống lúa chịu mặn, giúp người dân chủ động sống chung và khai thác giá trị kinh tế từ chính nước lợ, nước mặn.</p>",
      "questions": [
        {
          "id": "VACT27-P4-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Theo đoạn thông tin, đặc điểm tự nhiên nào khiến Đồng bằng sông Cửu Long đặc biệt dễ bị tổn thương trước nước biển dâng và xâm nhập mặn?",
          "options": [
            "Địa hình cao nguyên bazan dốc đứng và ít sông ngòi thông ra biển.",
            "Địa hình thấp phẳng (phần lớn dưới 2 m so với mực nước biển) với mạng lưới sông rạch chằng chịt thông ra biển.",
            "Khí hậu cận cực có mùa đông băng giá kéo dài suốt nửa năm.",
            "Vùng hoàn toàn không có hoạt động sản xuất nông nghiệp và thủy sản."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu trực tiếp: ĐBSCL có địa hình thấp phẳng (phần lớn dưới 2 m so với mực nước biển) cùng hệ thống sông rạch chằng chịt thông ra biển."
        },
        {
          "id": "VACT27-P4-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Ngoài yếu tố biến đổi khí hậu và El Niño, hai tác động nhân sinh nào được đoạn 2 chỉ ra là làm trầm trọng thêm tình trạng xâm nhập mặn ở ĐBSCL?",
          "options": [
            "Xây dựng nhiều đập thủy điện ở thượng nguồn sông Mê Kông làm giảm lượng nước – phù sa và khai thác nước ngầm quá mức gây sụt lún nền đất.",
            "Mở rộng mô hình luân canh tôm – lúa và trồng thêm rừng ngập mặn ven biển.",
            "Phát triển hệ thống đường sắt tốc độ cao và giảm lượng gạo xuất khẩu.",
            "Ban hành Nghị quyết 120/NQ-CP và phát triển du lịch sinh thái miệt vườn."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 chỉ rõ 2 nguyên nhân nhân sinh: xây đập thủy điện ở thượng nguồn sông Mê Kông làm suy giảm lưu lượng nước/phù sa, kết hợp khai thác nước ngầm quá mức gây sụt lún đất."
        },
        {
          "id": "VACT27-P4-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Tinh thần cốt lõi của giải pháp <strong>“thuận thiên”</strong> đang được áp dụng tại ĐBSCL là gì?",
          "options": [
            "Chỉ tập trung xây dựng hệ thống tường bê tông kiên cố chặn đứng hoàn toàn mọi cửa sông ra biển.",
            "Quy hoạch chuyển đổi sản xuất linh hoạt theo 3 vùng sinh thái ngọt – lợ – mặn (như mô hình tôm – lúa, giống lúa chịu mặn) để thích ứng và tạo giá trị kinh tế.",
            "Di dời toàn bộ dân cư và ngừng hoàn toàn hoạt động nông nghiệp tại ĐBSCL vào mùa khô.",
            "Tăng cường bơm hút nước ngầm ở độ sâu lớn để đẩy lùi nước mặn ra biển."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 nêu rõ: thay vì chỉ ngăn mặn cứng nhắc bằng mọi giá, chiến lược 'thuận thiên' phân vùng sinh thái ngọt – lợ – mặn, luân canh tôm – lúa và dùng giống chịu mặn để sống chung, khai thác giá trị kinh tế từ nước lợ/mặn."
        }
      ]
    },
    {
      "unitId": "U4-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Công cuộc Đổi mới 1986 & Hội nhập)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Giữa thập niên 1980, Việt Nam rơi vào cuộc khủng hoảng kinh tế – xã hội nghiêm trọng: cơ chế quản lý tập trung quan liêu bao cấp bộc lộ nhiều hạn chế, sản xuất đình trệ, lương thực thiếu hụt và lạm phát phi mã lên tới ba chữ số (có thời điểm trên 700% năm 1986). Trước đòi hỏi sống còn của thực tiễn, <strong>Đại hội đại biểu toàn quốc lần thứ VI của Đảng Cộng sản Việt Nam (tháng 12/1986)</strong> đã đề ra đường lối <strong>Đổi mới</strong> toàn diện, trọng tâm là đổi mới kinh tế: xóa bỏ cơ chế bao cấp, phát triển nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lý của Nhà nước, đồng thời thực hiện chính sách mở cửa, đa phương hóa và đa dạng hóa quan hệ đối ngoại.</p><p>Những quyết sách mang tính bước ngoặt ấy nhanh chóng khơi thông sức sản xuất: chỉ sau 3 năm (1989), từ một nước phải nhập khẩu lương thực, Việt Nam đã đáp ứng đủ nhu cầu trong nước và bắt đầu xuất khẩu gạo. Trên phương diện đối ngoại, Việt Nam bình thường hóa quan hệ với Trung Quốc (1991), bình thường hóa quan hệ với Hoa Kỳ (1995), chính thức gia nhập <strong>ASEAN (28/7/1995)</strong> và trở thành thành viên thứ 150 của <strong>Tổ chức Thương mại Thế giới WTO (2007)</strong>, từng bước khẳng định vị thế ngày càng cao trên trường quốc tế.</p>",
      "questions": [
        {
          "id": "VACT27-P4-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Bối cảnh lịch sử trực tiếp thúc đẩy Đại hội VI (12/1986) đề ra đường lối Đổi mới là gì?",
          "options": [
            "Đất nước rơi vào khủng hoảng kinh tế – xã hội sâu sắc do cơ chế tập trung bao cấp kém hiệu quả, sản xuất đình trệ và lạm phát phi mã.",
            "Việt Nam đã hoàn thành công nghiệp hóa hoàn toàn và đạt thặng dư xuất khẩu lớn nhất châu Á.",
            "Tổ chức Thương mại Thế giới (WTO) yêu cầu Việt Nam phải cải tổ bộ máy hành chính ngay lập tức.",
            "Cuộc kháng chiến chống thực dân Pháp vừa kết thúc sau chiến thắng Điện Biên Phủ."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu trực tiếp bối cảnh giữa thập niên 1980: cơ chế bao cấp kìm hãm sản xuất, thiếu lương thực, lạm phát ba chữ số (>700% năm 1986) tạo nên yêu cầu bức thiết phải Đổi mới."
        },
        {
          "id": "VACT27-P4-116",
          "number": 116,
          "difficulty": 2,
          "prompt": "Nội dung cốt lõi về mặt kinh tế trong đường lối Đổi mới từ Đại hội VI (1986) là gì?",
          "options": [
            "Củng cố và mở rộng triệt để cơ chế kế hoạch hóa tập trung bao cấp trên toàn quốc.",
            "Xóa bỏ cơ chế bao cấp, xây dựng nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lý của Nhà nước và mở cửa hội nhập.",
            "Đóng cửa hoàn toàn giao thương với bên ngoài để tự cung tự cấp mọi mặt hàng công nghiệp.",
            "Chỉ cho phép duy nhất thành phần kinh tế nhà nước tồn tại trong lĩnh vực nông nghiệp."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu rõ trọng tâm đổi mới kinh tế: xóa bỏ bao cấp, phát triển kinh tế hàng hóa nhiều thành phần theo cơ chế thị trường có sự quản lý của Nhà nước và mở cửa đối ngoại."
        },
        {
          "id": "VACT27-P4-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Trình tự thời gian chính xác của các dấu mốc hội nhập quốc tế lớn của Việt Nam được đề cập ở đoạn 2 là:",
          "options": [
            "Gia nhập WTO → Gia nhập ASEAN → Bình thường hóa quan hệ với Trung Quốc.",
            "Bình thường hóa quan hệ với Trung Quốc (1991) → Gia nhập ASEAN & bình thường hóa với Hoa Kỳ (1995) → Gia nhập WTO (2007).",
            "Gia nhập ASEAN (1991) → Bình thường hóa với Hoa Kỳ (2007) → Gia nhập WTO (1995).",
            "Bình thường hóa quan hệ với Hoa Kỳ (1989) → Gia nhập WTO (1995) → Gia nhập ASEAN (2007)."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 liệt kê đúng trình tự lịch sử: bình thường hóa với Trung Quốc (1991) → bình thường hóa với Hoa Kỳ & gia nhập ASEAN (1995) → gia nhập WTO (2007)."
        }
      ]
    },
    {
      "unitId": "U4-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Lạm phát & Sức mua)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Lạm phát là sự tăng mức giá chung các hàng hóa, dịch vụ của nền kinh tế một cách liên tục trong một thời gian nhất định, kéo theo sự suy giảm sức mua của đồng tiền. Căn cứ vào mức độ tăng giá hằng năm (thường đo bằng chỉ số giá tiêu dùng CPI), lạm phát được phân thành ba mức độ: <strong>lạm phát vừa phải</strong> (dưới 10%/năm — giá cả tăng chậm, nền kinh tế tương đối ổn định), <strong>lạm phát phi mã</strong> (từ 10% đến dưới 1.000%/năm — đồng tiền mất giá nhanh, gây bất ổn kinh tế) và <strong>siêu lạm phát</strong> (từ 1.000%/năm trở lên — đồng tiền gần như mất hết giá trị trao đổi).</p><p>Xét tình huống tại quốc gia X: năm 2025, chỉ số giá tiêu dùng CPI tăng <strong>18%</strong> so với năm trước, chủ yếu do giá xăng dầu thế giới tăng vọt làm đội chi phí vận tải và nguyên liệu đầu vào của hầu hết doanh nghiệp sản xuất (lạm phát chi phí đẩy). Thu nhập danh nghĩa của anh Hùng trong năm 2025 tăng <strong>10%</strong> (từ 10 triệu lên 11 triệu đồng/tháng). Để kiềm chế lạm phát, Ngân hàng Trung ương quốc gia X đã quyết định tăng lãi suất điều hành nhằm thu hẹp lượng tiền lưu thông và hạ nhiệt đà tăng giá.</p>",
      "questions": [
        {
          "id": "VACT27-P4-118",
          "number": 118,
          "difficulty": 1,
          "prompt": "Với mức tăng chỉ số giá tiêu dùng CPI đạt <strong>18%/năm</strong>, nền kinh tế quốc gia X năm 2025 đang ở mức độ lạm phát nào?",
          "options": [
            "Lạm phát vừa phải.",
            "Lạm phát phi mã.",
            "Siêu lạm phát.",
            "Giảm phát."
          ],
          "answer": 1,
          "explanation": "Theo phân loại ở đoạn 1, mức tăng giá từ 10% đến dưới 1.000%/năm (ở đây là 18%/năm) thuộc nhóm lạm phát phi mã."
        },
        {
          "id": "VACT27-P4-119",
          "number": 119,
          "difficulty": 2,
          "prompt": "Trong năm 2025, dù tiền lương danh nghĩa của anh Hùng tăng 10% (từ 10 triệu lên 11 triệu đồng/tháng), nhưng <strong>thu nhập thực tế (sức mua)</strong> của anh Hùng đã thay đổi như thế nào?",
          "options": [
            "Tăng mạnh thêm 10% vì số tiền nhận được mỗi tháng nhiều hơn trước 1 triệu đồng.",
            "Tăng đúng 8% nhờ chênh lệch giữa mức tăng CPI và mức tăng lương.",
            "Bị giảm sút vì tốc độ tăng lương danh nghĩa (10%) thấp hơn tốc độ tăng mức giá chung CPI (18%).",
            "Hoàn toàn không thay đổi vì giá xăng dầu chỉ tác động đến doanh nghiệp sản xuất."
          ],
          "answer": 2,
          "explanation": "Lương danh nghĩa chỉ tăng 10% trong khi mức giá hàng hóa chung tăng tới 18% ⇒ cùng khoản tiền lương mới, anh Hùng mua được ít hàng hóa và dịch vụ hơn trước (thu nhập thực tế giảm)."
        },
        {
          "id": "VACT27-P4-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Biện pháp <strong>tăng lãi suất điều hành</strong> của Ngân hàng Trung ương quốc gia X tác động kiềm chế lạm phát thông qua cơ chế kinh tế chính nào?",
          "options": [
            "Khuyến khích người dân gửi tiết kiệm và hạn chế vay mượn tiêu dùng – đầu tư nóng, từ đó thu hẹp lượng tiền lưu thông và giảm áp lực tăng giá.",
            "Bơm thêm một lượng tiền mặt lớn vào nền kinh tế để trợ giá trực tiếp cho mọi mặt hàng.",
            "Cấm hoàn toàn các doanh nghiệp nhập khẩu xăng dầu và nguyên liệu từ nước ngoài.",
            "Ép buộc mọi doanh nghiệp tư nhân phải giảm lương nhân viên xuống mức cố định."
          ],
          "answer": 0,
          "explanation": "Tăng lãi suất là công cụ chính sách tiền tệ thắt chặt: làm tăng chi phí vay vốn và tăng hấp dẫn của tiền gửi tiết kiệm, qua đó giảm cung tiền lưu thông và hạ nhiệt tổng cầu/giá cả."
        }
      ]
    }
  ]
};

  global.VACT_QUESTION_PACKS = global.VACT_QUESTION_PACKS || [];
  if (!global.VACT_QUESTION_PACKS.some(function (p) { return p && p.packId === PACK_04.packId; })) {
    global.VACT_QUESTION_PACKS.push(PACK_04);
  }
  global.VACT_QUESTION_PACK_04 = PACK_04;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PACK_04;
  }
})(typeof window !== "undefined" ? window : globalThis);
