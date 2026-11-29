/*
 * V-ACT 2027 — Verified Question Pack 02 (120 câu mới hoàn toàn, không trùng Pack 01)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 30 Tiếng Việt + 30 Tiếng Anh + 30 Toán + 12 Logic/Số liệu + 18 Suy luận KH.
 * Tự động đăng ký vào window.VACT_QUESTION_PACKS để ghép kho nhiều gói (Multi-Pack) và sinh 10 đề cố định + đề ngẫu nhiên.
 */
(function (global) {
  "use strict";

  const PACK_02 = {
  "packId": "pack-02",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank — Pack 02 (120 câu mới xoay vòng chuyên đề)",
    "version": "2.1.0",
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
      "level1_nhanBiet": 17,
      "level2_thongHieu": 86,
      "level3_vanDung": 16,
      "level4_vanDungCao": 1
    },
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "U2-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Thần thoại suy nguyên",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-001",
          "number": 1,
          "difficulty": 1,
          "prompt": "Trong thần thoại Việt Nam <em>Thần Trụ Trời</em>, chi tiết vị thần khổng lồ tự tay đào đất, đập đá đắp thành một cái cột vừa cao vừa to để chống trời rồi sau đó phá cột ném vung đất đá tạo ra núi đồi, biển cả thể hiện đặc trưng nổi bật nào của thể loại thần thoại?",
          "options": [
            "Phản ánh chân thực quá trình phân hóa giai cấp trong xã hội phong kiến.",
            "Sử dụng tiếng cười châm biếm để phê phán thói hư tật xấu trong làng xã.",
            "Tập trung khắc họa diễn biến tâm lý phức tạp của nhân vật cá nhân.",
            "Lý giải nguồn gốc hình thành vũ trụ và thế giới tự nhiên bằng trí tưởng tượng kỳ ảo của con người thời cổ đại."
          ],
          "answer": 3,
          "explanation": "Thần thoại suy nguyên (như Thần Trụ Trời) có chức năng giải thích sự ra đời của trời đất, núi sông, muôn loài thông qua các vị thần mang sức mạnh siêu nhiên và trí tưởng tượng hoang đường của người xưa."
        }
      ]
    },
    {
      "unitId": "U2-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Tuồng đồ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Vở tuồng đồ dân gian <em>Nghêu, Sò, Ốc, Hến</em> gây ấn tượng mạnh với lớp xử án ở huyện đường của quan huyện Trìa. Đặc sắc nổi bật nhất của tiếng cười trong tác phẩm này là gì?",
          "options": [
            "Ca ngợi tài xử án công minh, liêm khiết của bộ máy quan lại địa phương.",
            "Tôn vinh khí phách bi tráng của những dũng tướng xả thân vì triều đình.",
            "Khắc họa nỗi đau chia ly của những đôi lứa yêu nhau bị lễ giáo ngăn trở.",
            "Trào phúng sâu cay, phơi bày bộ mặt tham lam, giả dối và háo sắc của tầng lớp cường hào, quan lại nơi thôn quê."
          ],
          "answer": 3,
          "explanation": "Khác với tuồng pho (tuồng thầy) mang âm hưởng bi tráng, tuồng đồ như Nghêu, Sò, Ốc, Hến đậm chất hài kịch dân gian, châm biếm thói tham nhũng, dốt nát và thói đạo đức giả của quan huyện Trìa, đề Hầu, lý trưởng, trùm Sò."
        }
      ]
    },
    {
      "unitId": "U2-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Truyện truyền kỳ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Trong <em>Chuyện người con gái Nam Xương</em> (<em>Truyền kỳ mạn lục</em>) của Nguyễn Dữ, chi tiết <strong>cái bóng trên tường</strong> giữ vai trò nghệ thuật quan trọng nào trong việc tổ chức cốt truyện?",
          "options": [
            "Là chi tiết thắt nút đẩy Vũ Nương vào nỗi oan khuất, đồng thời cũng là chi tiết mở nút hóa giải sự hiểu lầm của Trương Sinh.",
            "Chỉ có tác dụng miêu tả không gian sinh hoạt ấm cúng của gia đình Vũ Nương trước chiến tranh.",
            "Là yếu tố kỳ ảo giúp Vũ Nương trở về sống trọn đời bên chồng con dưới trần gian.",
            "Minh chứng cho sự vô tâm của Vũ Nương đối với đứa con nhỏ khi chồng đi lính."
          ],
          "answer": 0,
          "explanation": "Chi tiết chiếc bóng là nghệ thuật thắt nút – mở nút tài tình: lời nói ngây thơ của bé Đản về 'người cha đêm nào cũng đến' tạo cơn ghen mù quáng (thắt nút), và chính khoảnh khắc bé Đản chỉ vào bóng Trương Sinh trên vách đã giải oan cho Vũ Nương (mở nút)."
        }
      ]
    },
    {
      "unitId": "U2-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Nguyễn Trãi",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Đọc hai câu cuối bài thơ <em>Bảo kính cảnh giới (bài 43)</em> của Nguyễn Trãi:<br><em>“Dẽ có Ngu cầm đàn một tiếng,<br>Dân giàu đủ khắp đòi phương.”</em><br>Việc xen câu lục ngôn (6 tiếng) vào kết thúc bài thơ thất ngôn Đường luật cùng điển cố <em>“Ngu cầm”</em> thể hiện điều gì về nhân cách và tâm hồn tác giả?",
          "options": [
            "Khát vọng thoát ly hoàn toàn khỏi cuộc sống trần thế để ẩn dật nơi rừng núi.",
            "Sự tuân thủ tuyệt đối niêm luật cứng nhắc của thơ Đường cổ điển.",
            "Nỗi buồn cô đơn khi tài năng âm nhạc không có người tri âm thưởng thức.",
            "Tấm lòng ưu ái nặng sâu với dân, ước mong đất nước thái bình và muôn dân được ấm no, hạnh phúc."
          ],
          "answer": 3,
          "explanation": "Điển cố 'đàn Ngu cầm' (cây đàn của vua Thuấn gảy khúc Nam phong cầu mưa thuận gió hòa, dân giàu nước mạnh) kết hợp câu thơ 6 tiếng cô đọng, dồn nén cảm xúc khẳng định tư tưởng nhân nghĩa, suốt đời đau đáu vì hạnh phúc nhân dân của Nguyễn Trãi."
        }
      ]
    },
    {
      "unitId": "U2-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Văn tế Nguyễn Đình Chiểu",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Trong <em>Văn tế nghĩa sĩ Cần Giuộc</em> của Nguyễn Đình Chiểu, hình tượng người nghĩa sĩ xuất thân từ <em>“cui cút làm ăn; toan lo nghèo khó”</em> nhưng sẵn sàng cầm <em>“ngọn tầm vông”</em> đánh giặc ngoại xâm mang ý nghĩa đổi mới quan trọng nào đối với văn học trung đại Việt Nam?",
          "options": [
            "Lần đầu tiên xây dựng thành công bức tượng đài bi tráng về người nông dân yêu nước ở vị trí trung tâm của văn học viết.",
            "Chứng minh rằng chỉ có võ quan triều đình mới đủ khả năng bảo vệ bờ cõi.",
            "Thể hiện xu hướng lãng mạn hóa chiến tranh theo mô-típ anh hùng kiếm hiệp.",
            "Đánh dấu sự kết thúc của thể loại văn biền ngẫu trong văn học Việt Nam."
          ],
          "answer": 0,
          "explanation": "Trước Nguyễn Đình Chiểu, nhân vật anh hùng trong văn học trung đại chủ yếu là vua chúa, tướng lĩnh, bậc quân tử. Văn tế nghĩa sĩ Cần Giuộc đã lần đầu đưa người nông dân áo vải bình dị trở thành hình tượng anh hùng trung tâm đầy bi tráng."
        }
      ]
    },
    {
      "unitId": "U2-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Trần Tế Xương",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Đọc hai câu kết bài thơ <em>Thương vợ</em> của Trần Tế Xương:<br><em>“Cha mẹ thói đời ăn ở bạc,<br>Có chồng hờ hững cũng như không.”</em><br>Giọng điệu chủ đạo trong hai câu thơ trên là gì?",
          "options": [
            "Ca ngợi hào sảng, tự hào về địa vị xã hội của bản thân nhà thơ.",
            "Thờ ơ, lạnh nhạt trước những gánh nặng mưu sinh của gia đình.",
            "Trách móc gay gắt người vợ vì không biết cách buôn bán làm giàu.",
            "Phẫn uất trước thói đời bạc bẽo kết hợp tiếng cười tự trào, tự trách mình chua chát mà đầy yêu thương vợ."
          ],
          "answer": 3,
          "explanation": "Tú Xương mượn tiếng chửi 'thói đời ăn ở bạc' nhưng thực chất lại chĩa mũi nhọn tự trào vào chính mình ('có chồng hờ hững cũng như không') — thể hiện sự tự ý thức sâu sắc và tấm lòng thương quý vợ chân thành."
        }
      ]
    },
    {
      "unitId": "U2-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn Thạch Lam",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Hai đứa trẻ</em> của Thạch Lam, việc chị em Liên đêm nào cũng cố thức đợi chuyến tàu đi qua phố huyện nghèo dù không bán thêm được hàng mang ý nghĩa sâu sắc nhất là gì?",
          "options": [
            "Thể hiện thói quen tò mò của trẻ nhỏ trước những phương tiện giao thông hiện đại.",
            "Nhấn mạnh sự phát triển sầm uất về thương mại của phố huyện về đêm.",
            "Cho thấy chị em Liên muốn bỏ trốn khỏi gia đình để lên Hà Nội tìm việc làm.",
            "Biểu tượng cho khát vọng mơ hồ nhưng tha thiết hướng về một thế giới tươi sáng, rộng lớn hơn thực tại tù đọng."
          ],
          "answer": 3,
          "explanation": "Đoàn tàu mang theo ánh sáng rực rỡ, âm thanh náo nhiệt và ký ức Hà Nội xa xăm; việc đợi tàu thể hiện niềm khao khát vượt thoát khỏi cuộc sống quẩn quanh, tối tăm của những kiếp người nhỏ bé."
        }
      ]
    },
    {
      "unitId": "U2-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Thơ Hàn Mặc Tử",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-008",
          "number": 8,
          "difficulty": 2,
          "prompt": "Đọc khổ thơ cuối bài <em>Đây thôn Vĩ Dạ</em> của Hàn Mặc Tử:<br><em>“Mơ khách đường xa, khách đường xa,<br>Áo em trắng quá nhìn không ra...<br>Ở đây sương khói mờ nhân ảnh,<br>Ai biết tình ai có đậm đà?”</em><br>Câu hỏi tu từ khép lại bài thơ thể hiện trạng thái tâm hồn nào của chủ thể trữ tình?",
          "options": [
            "Sự hoài nghi day dứt, khát khao được yêu thương và đồng cảm trong nỗi cô đơn, mặc cảm chia lìa.",
            "Niềm tin tuyệt đối vào một cuộc hội ngộ hạnh phúc sắp diễn ra trong tương lai gần.",
            "Thái độ dứt khoát từ bỏ mọi ký ức về con người và cảnh vật xứ Huế.",
            "Sự trách móc giận dữ đối với người khách phương xa đã thất hứa."
          ],
          "answer": 0,
          "explanation": "Đại từ phiếm chỉ 'ai' lặp lại hai lần trong câu hỏi 'Ai biết tình ai có đậm đà?' gợi nỗi băn khoăn, khắc khoải và khát vọng giao cảm mãnh liệt của một tâm hồn đang đối diện với bệnh tật và cô độc."
        }
      ]
    },
    {
      "unitId": "U2-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Thơ kháng chiến chống Pháp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-009",
          "number": 9,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Tây Tiến</em> của Quang Dũng, hai câu thơ:<br><em>“Áo bào thay chiếu anh về đất,<br>Sông Mã gầm lên khúc độc hành.”</em><br>là biểu hiện tiêu biểu cho sự kết hợp của hai yếu tố thẩm mỹ nào?",
          "options": [
            "Cảm hứng lãng mạn và tinh thần bi tráng.",
            "Bút pháp trào phúng và hiện thực nghiêm ngặt.",
            "Chất sử thi cổ đại và giọng điệu hài hước.",
            "Khuynh hướng tượng trưng thuần túy và cảm giác bi lụy."
          ],
          "answer": 0,
          "explanation": "Quang Dũng không né tránh cái chết thiếu thốn ('không có chiếu' phải chôn bằng manh áo sờn) nhưng đã nâng tầm bằng mỹ từ 'áo bào', cách nói giảm 'về đất' và tiếng gầm hào hùng của sông Mã — kết hợp nhuần nhuyễn giữa cảm hứng lãng mạn và vẻ đẹp bi tráng."
        }
      ]
    },
    {
      "unitId": "U2-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học nước ngoài - Hài kịch cổ điển Pháp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Trong trích đoạn <em>Ông Giuốc-đanh mặc lễ phục</em> (hài kịch <em>Trưởng giả học làm sang</em> của Mô-li-e), tiếng cười châm biếm được tạo ra chủ yếu từ mâu thuẫn trào phúng nào?",
          "options": [
            "Sự đối lập giữa lòng yêu nước của ông Giuốc-đanh với sự thờ ơ của thợ may.",
            "Sự hiểu lầm ngẫu nhiên về ngôn ngữ giữa hai nhân vật đến từ hai quốc gia khác nhau.",
            "Xung đột không thể hóa giải giữa tình yêu tự do và nghĩa vụ gia đình.",
            "Sự vênh lệch kệch cỡm giữa bản chất dốt nát, quê mùa của một tay trưởng giả giàu xổi với tham vọng mù quáng muốn bắt chước giới quý tộc."
          ],
          "answer": 3,
          "explanation": "Bản chất xung đột hài kịch ở Trưởng giả học làm sang nằm ở sự tương phản giữa thực chất dốt nát, cả tin (mặc áo hoa ngược mà vẫn tin lời nịnh hót để thưởng tiền) với thói hợm hĩnh học đòi làm quý tộc của ông Giuốc-đanh."
        }
      ]
    },
    {
      "unitId": "U2-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Văn chính luận Hồ Chí Minh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Trong phần mở đầu <em>Tuyên ngôn Độc lập</em> (1945), việc Chủ tịch Hồ Chí Minh trích dẫn <em>Tuyên ngôn Độc lập</em> của Mỹ (1776) và <em>Tuyên ngôn Nhân quyền và Dân quyền</em> của Cách mạng Pháp (1791) thể hiện nghệ thuật lập luận sắc sảo nào?",
          "options": [
            "Khéo léo dùng chính những chân lý phổ quát do tổ tiên đối phương tuyên bố làm cơ sở pháp lý vững chắc để khẳng định quyền độc lập của dân tộc Việt Nam.",
            "Chứng minh rằng lịch sử Việt Nam hoàn toàn phụ thuộc vào các cuộc cách mạng phương Tây.",
            "Kêu gọi các cường quốc phương Tây trực tiếp đứng ra soạn thảo hiến pháp cho Việt Nam.",
            "Chỉ nhằm mục đích giới thiệu kiến thức lịch sử thế giới cho đồng bào cả nước."
          ],
          "answer": 0,
          "explanation": "Đây là chiến thuật lập luận mẫu mực ('gậy ông đập lưng ông'): vừa tôn trọng giá trị nhân văn bất hủ của nhân loại, vừa đặt thực dân Pháp và các thế lực ngoại xâm vào thế không thể phủ nhận quyền tự do, độc lập chính đáng của Việt Nam."
        }
      ]
    },
    {
      "unitId": "U2-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Đặc trưng ngôn ngữ văn học",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-012",
          "number": 12,
          "difficulty": 3,
          "prompt": "Điền cụm từ thích hợp nhất vào chỗ trống trong nhận định lí luận văn học sau:<br><em>“Khác với ngôn ngữ khoa học vốn đề cao tính đơn nghĩa và chuẩn xác tuyệt đối, ngôn ngữ văn học nổi bật ở ______, cho phép một hình ảnh hay câu chữ gợi mở nhiều tầng nghĩa và khơi dậy sự đồng sáng tạo ở người đọc qua các thời đại khác nhau.”</em>",
          "options": [
            "tính khuôn mẫu hành chính",
            "tính quy ước ký hiệu toán học",
            "tính khẩu ngữ tự phát không cần chọn lọc",
            "tính đa nghĩa và giàu sức gợi hình, gợi cảm"
          ],
          "answer": 3,
          "explanation": "Tính hình tượng, tính biểu cảm và tính đa nghĩa (hàm súc) là đặc trưng bản chất giúp ngôn ngữ nghệ thuật vượt ra ngoài nghĩa đen bề mặt và tạo không gian đồng sáng tạo cho người tiếp nhận."
        }
      ]
    },
    {
      "unitId": "U2-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-013",
          "number": 13,
          "difficulty": 1,
          "prompt": "Dòng nào sau đây gồm toàn các từ viết <strong>đúng chính tả</strong>?",
          "options": [
            "Chỉnh chu, suất sắc, bàng hoàng.",
            "Chỉnh chu, xuất sắc, bàng hoàn.",
            "Chỉn chu, suất sắc, bàng hoàn.",
            "Chỉn chu, xuất sắc, bàng hoàng."
          ],
          "answer": 3,
          "explanation": "Cách viết chuẩn theo Từ điển tiếng Việt là: 'chỉn chu' (chu đáo, cẩn thận; không phải 'chỉnh chu'), 'xuất sắc' (vượt trội; không phải 'suất sắc') và 'bàng hoàng' (sững sờ)."
        }
      ]
    },
    {
      "unitId": "U2-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ Hán Việt dễ nhầm",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-014",
          "number": 14,
          "difficulty": 3,
          "prompt": "Câu nào sau đây sử dụng từ <strong>“yếu điểm”</strong> <strong>đúng</strong> với nghĩa chuẩn của tiếng Việt?",
          "options": [
            "Yếu điểm lớn nhất khiến đội bóng thất bại là hàng phòng ngự thiếu tập trung.",
            "Bản báo cáo đã nêu rõ ba yếu điểm then chốt quyết định sự thành công của dự án.",
            "Thí sinh cần khắc phục ngay các yếu điểm về kỹ năng quản lý thời gian khi làm bài.",
            "Vì có nhiều yếu điểm trong khâu đóng gói nên lô hàng bị khách trả lại."
          ],
          "answer": 1,
          "explanation": "Trong từ Hán Việt, 'yếu' (要) trong 'yếu điểm', 'trọng yếu', 'cốt yếu' có nghĩa là quan trọng nhất. Do đó 'yếu điểm' = điểm quan trọng, điểm cốt yếu (khác hoàn toàn với 'điểm yếu' / 'nhược điểm'). Chỉ câu B dùng đúng chuẩn."
        }
      ]
    },
    {
      "unitId": "U2-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Dùng từ sai nghĩa",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-015",
          "number": 15,
          "difficulty": 2,
          "prompt": "Câu nào sau đây mắc lỗi dùng từ <strong>không đúng nghĩa</strong>?",
          "options": [
            "Cuốn sách mới ra mắt đã nhanh chóng thu hút sự quan tâm của đông đảo độc giả trẻ.",
            "Nhà trường luôn khuyến khích học sinh đề xuất các sáng kiến cải thiện môi trường học tập.",
            "Các chiến sĩ phòng cháy chữa cháy đã dũng cảm xông vào đám cháy để cứu người bị nạn.",
            "Nhờ sự hỗ trợ kịp thời của đồng đội, anh ấy đã vinh dự nhận được hậu quả xứng đáng cho nỗ lực của mình."
          ],
          "answer": 3,
          "explanation": "Từ 'hậu quả' luôn mang sắc thái tiêu cực (kết quả xấu); trong ngữ cảnh tích cực ở câu D phải dùng từ 'thành quả' hoặc 'kết quả'."
        }
      ]
    },
    {
      "unitId": "U2-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi mơ hồ ngữ nghĩa (quy chiếu)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Câu <em>“Lan gặp Hà khi cô ấy vừa bước ra khỏi thư viện trường.”</em> mắc lỗi diễn đạt nào?",
          "options": [
            "Thiếu thành phần vị ngữ chính.",
            "Lặp từ không có chủ đích nghệ thuật.",
            "Sai chính tả từ mượn tiếng nước ngoài.",
            "Mơ hồ về quy chiếu đại từ ('cô ấy' không rõ chỉ Lan hay Hà)."
          ],
          "answer": 3,
          "explanation": "Vì cả Lan và Hà đều có thể được thay thế bằng đại từ 'cô ấy', câu văn bị mơ hồ quy chiếu (không xác định được ai là người vừa bước ra khỏi thư viện)."
        }
      ]
    },
    {
      "unitId": "U2-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi logic trong câu",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-017",
          "number": 17,
          "difficulty": 2,
          "prompt": "Câu <em>“Trong gian hàng trưng bày có rất nhiều loại trái cây đặc sản như: sầu riêng, chôm chôm, thanh long và nước mắm Phú Quốc.”</em> mắc lỗi gì?",
          "options": [
            "Thiếu chủ ngữ của câu.",
            "Lỗi trật tự từ trong cụm danh từ trung tâm.",
            "Lỗi dùng sai dấu hai chấm trước phần liệt kê.",
            "Lỗi kết hợp phi logic (đặt đối tượng không cùng phạm trù 'nước mắm Phú Quốc' vào nhóm liệt kê 'trái cây đặc sản')."
          ],
          "answer": 3,
          "explanation": "Các yếu tố được liệt kê sau 'trái cây đặc sản' phải cùng một trường nghĩa/phạm trù là trái cây; đưa 'nước mắm Phú Quốc' vào cùng chuỗi liệt kê gây lỗi logic."
        }
      ]
    },
    {
      "unitId": "U2-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phép liên kết câu",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Xét hai câu văn: <em>“Trí tuệ nhân tạo đang hỗ trợ rất nhiều ngành nghề nâng cao năng suất lao động. <strong>Tuy nhiên</strong>, công nghệ này cũng đặt ra thách thức lớn về kỹ năng thích ứng của người lao động.”</em><br>Hai câu trên được liên kết với nhau bằng những phép liên kết nào?",
          "options": [
            "Phép nối ('Tuy nhiên') và phép thế ('công nghệ này' thay cho 'Trí tuệ nhân tạo').",
            "Phép lặp cấu trúc và phép liên tưởng trái nghĩa.",
            "Chỉ sử dụng phép lặp từ ngữ.",
            "Chỉ sử dụng phép tỉnh lược thành phần chủ ngữ."
          ],
          "answer": 0,
          "explanation": "Cụm từ 'Tuy nhiên' tạo phép nối (quan hệ tương phản), đồng thời cụm 'công nghệ này' thay thế cho 'Trí tuệ nhân tạo' ở câu trước tạo phép thế (ngoài ra có lặp từ 'lao động', nhưng phương án A nêu đúng và đầy đủ hai phép liên kết chủ đạo)."
        }
      ]
    },
    {
      "unitId": "U2-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phong cách ngôn ngữ khoa học",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-019",
          "number": 19,
          "difficulty": 2,
          "prompt": "Đoạn văn nào sau đây mang đặc trưng tiêu biểu của <strong>phong cách ngôn ngữ khoa học</strong>?",
          "options": [
            "Mặt trời đỏ ối dần khuất sau rặng dừa, thả xuống mặt sông những vệt sáng lấp lánh như dát vàng.",
            "Quang hợp là quá trình thực vật sử dụng năng lượng ánh sáng mặt trời để tổng hợp chất hữu cơ từ khí CO<sub>2</sub> và nước, đồng thời giải phóng khí O<sub>2</sub>.",
            "Hôm qua cả nhóm mình đi ăn bún bò ở quán mới mở gần trường, nước dùng đậm đà mà giá lại cực kỳ sinh viên.",
            "Căn cứ quy chế tuyển sinh hiện hành, hội đồng tuyển sinh thông báo thời gian xác nhận nhập học đợt 1 như sau."
          ],
          "answer": 1,
          "explanation": "Câu B mang đầy đủ đặc trưng của phong cách ngôn ngữ khoa học: tính khái quát, trừu tượng, chính xác, khách quan và sử dụng thuật ngữ chuyên môn ('quang hợp', 'chất hữu cơ', 'CO2', 'O2')."
        }
      ]
    },
    {
      "unitId": "U2-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-020",
          "number": 20,
          "difficulty": 2,
          "prompt": "Trong hai câu thơ của Tố Hữu: <em>“Áo nâu cùng với áo xanh / Nông thôn cùng với thị thành đứng lên”</em>, các hình ảnh <strong>“áo nâu”</strong> và <strong>“áo xanh”</strong> sử dụng biện pháp tu từ nào?",
          "options": [
            "Ẩn dụ.",
            "Nói quá.",
            "Nhân hóa.",
            "Hoán dụ."
          ],
          "answer": 3,
          "explanation": "'Áo nâu' (dấu hiệu trang phục gắn liền với người nông dân) và 'áo xanh' (gắn liền với người công nhân) là phép hoán dụ lấy dấu hiệu của sự vật để gọi tên sự vật (quan hệ gần gũi, đi liền nhau)."
        }
      ]
    },
    {
      "unitId": "U2-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - Di sản kiến trúc",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Giữa vùng đất cố đô Huế nổi tiếng với khí hậu khắc nghiệt — mùa hè nắng gió Lào gay gắt, mùa đông mưa dầm và bão lũ kéo dài — kiến trúc nhà rường truyền thống ra đời như một giải pháp thích ứng tài tình của người thợ mộc xưa. Tên gọi “nhà rường” bắt nguồn từ hệ thống cột, kèo, rường gỗ được liên kết chặt chẽ thành bộ khung chịu lực vững chãi, nâng đỡ toàn bộ mái ngói nặng mà không cần tường gạch gánh tải.</p><p class='mb-2'><strong>(2)</strong> Điểm tinh xảo nhất trong kỹ thuật dựng nhà rường là nghệ thuật ghép mộng chốt gỗ hoàn toàn thủ công, tuyệt đối không dùng đinh sắt. Nhờ các khớp mộng âm – dương ăn khớp chính xác, bộ khung gỗ có độ đàn hồi tự nhiên trước sức gió bão mạnh và dễ dàng tháo rời để di chuyển hoặc thay thế từng cấu kiện bị hư hại mà không làm ảnh hưởng đến toàn bộ công trình.</p><p class='mb-2'><strong>(3)</strong> Không gian nhà rường thường tổ chức theo lối ba gian hai chái hoặc một gian hai chái, ẩn mình dưới tán cây xanh của khu vườn rộng. Trước sân nhà luôn có tấm bình phong và bể cạn đặt thẳng trục với gian giữa — vừa tạo lớp chắn gió và đảm bảo sự kín đáo theo quan niệm phong thủy phương Đông, vừa giúp điều hòa không khí mát mẻ cho ngôi nhà vào những ngày hè oi bức.</p><p class='mb-2'><strong>(4)</strong> Mái nhà rường có độ dốc lớn, lợp ngói liệt dày nhiều lớp giúp thoát nước mưa nhanh và cách nhiệt hiệu quả. Bên trong, sắc gỗ nâu trầm cùng những họa tiết chạm khắc tứ linh, bát bửu hay hoa lá cách điệu tạo nên vẻ trang nghiêm, ấm cúng, phản ánh nếp sống đề cao lễ nghĩa và sự hòa hợp giữa con người với thiên nhiên.</p><p><strong>(5)</strong> Tuy vậy, trước sức ép của quá trình đô thị hóa và chi phí bảo trì gỗ quý ngày càng đắt đỏ, nhiều ngôi nhà rường cổ đang đứng trước nguy cơ xuống cấp hoặc bị chia nhỏ đất vườn để xây nhà ống hiện đại. Việc gắn bảo tồn nhà rường với phát triển du lịch văn hóa có kiểm soát và chính sách hỗ trợ tu bổ từ địa phương đang trở thành hướng đi cấp thiết để giữ gìn diện mạo kiến trúc đặc trưng của xứ Huế.</p>",
      "questions": [
        {
          "id": "VACT27-P2-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), tên gọi <strong>“nhà rường”</strong> bắt nguồn từ đặc điểm kiến trúc nào?",
          "options": [
            "Mái nhà được lợp bằng nhiều lớp ngói liệt dày để cách nhiệt.",
            "Khu vườn cây ăn trái rộng lớn bao quanh ngôi nhà.",
            "Bức bình phong bằng gạch đặt ngay trước sân nhà theo trục gian giữa.",
            "Hệ thống cột, kèo, rường gỗ liên kết thành bộ khung chịu lực nâng đỡ toàn bộ mái."
          ],
          "answer": 3,
          "explanation": "Đoạn (1) giải thích rõ: tên gọi 'nhà rường' xuất phát từ hệ thống cột, kèo, rường gỗ liên kết chặt chẽ làm bộ khung chịu lực nâng đỡ mái mà không cần tường gạch gánh tải."
        },
        {
          "id": "VACT27-P2-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Theo đoạn (2), ưu điểm nổi bật của kỹ thuật ghép mộng chốt gỗ không dùng đinh sắt là gì?",
          "options": [
            "Giúp giảm chi phí vật liệu gỗ xuống thấp hơn so với xây tường gạch.",
            "Ngăn chặn hoàn toàn mối mọt và ẩm mốc mà không cần bảo trì.",
            "Rút ngắn thời gian thi công xuống chỉ còn vài ngày nhờ lắp ráp công nghiệp.",
            "Tạo độ đàn hồi tự nhiên trước gió bão và thuận tiện tháo rời, thay thế từng bộ phận khi cần."
          ],
          "answer": 3,
          "explanation": "Đoạn (2) nêu hai lợi ích trực tiếp của mộng âm – dương: bộ khung có độ đàn hồi tự nhiên trước gió bão mạnh và dễ tháo rời di chuyển hoặc thay từng cấu kiện hư hại."
        },
        {
          "id": "VACT27-P2-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "Tấm bình phong và bể cạn đặt trước sân nhà rường (đoạn 3) có vai trò kép nào sau đây?",
          "options": [
            "Vừa làm tường chịu lực cho mái ngói, vừa làm kho chứa nông sản.",
            "Vừa trang trí họa tiết tứ linh, vừa giúp thoát nước mưa nhanh vào mùa lũ.",
            "Vừa dùng để đón khách du lịch, vừa ngăn cách ranh giới giữa các khu phố hiện đại.",
            "Vừa chắn gió, giữ sự kín đáo về phong thủy, vừa giúp điều hòa không khí mát mẻ."
          ],
          "answer": 3,
          "explanation": "Đoạn (3) nêu rõ: bình phong và bể cạn vừa tạo lớp chắn gió và đảm bảo sự kín đáo theo quan niệm phong thủy, vừa giúp điều hòa không khí mát mẻ vào mùa hè."
        },
        {
          "id": "VACT27-P2-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Hai thách thức chính đang đe dọa sự tồn tại của nhiều ngôi nhà rường cổ (đoạn 5) là gì?",
          "options": [
            "Sự thay đổi của khí hậu miền Trung và thiếu nguồn ngói liệt truyền thống.",
            "Sự cấm đoán hoạt động du lịch văn hóa tại các khu vườn cổ.",
            "Sức ép đô thị hóa (chia nhỏ đất vườn xây nhà ống) và chi phí bảo trì gỗ quý ngày càng cao.",
            "Người dân không còn ưa chuộng không gian xanh và vườn cây xung quanh nhà."
          ],
          "answer": 2,
          "explanation": "Đoạn (5) chỉ rõ hai sức ép chính: quá trình đô thị hóa (chia nhỏ đất vườn xây nhà ống hiện đại) và chi phí bảo trì gỗ quý ngày càng đắt đỏ."
        },
        {
          "id": "VACT27-P2-025",
          "number": 25,
          "difficulty": 2,
          "prompt": "Mục đích chính của tác giả khi viết văn bản trên là gì?",
          "options": [
            "Hướng dẫn chi tiết quy trình chạm khắc họa tiết tứ linh trên gỗ cho thợ mộc trẻ.",
            "Phê phán toàn diện các công trình kiến trúc hiện đại tại thành phố Huế.",
            "So sánh ưu nhược điểm giữa nhà rường xứ Huế với nhà sàn của các dân tộc Tây Nguyên.",
            "Giới thiệu giá trị kỹ thuật, thẩm mỹ thích ứng khí hậu của nhà rường Huế và nhấn mạnh nhu cầu bảo tồn trong bối cảnh đô thị hóa."
          ],
          "answer": 3,
          "explanation": "Bốn đoạn đầu giới thiệu vẻ đẹp kỹ thuật, công năng thích ứng khí hậu và giá trị văn hóa của nhà rường Huế; đoạn cuối đặt vấn đề bảo tồn cấp thiết trước tốc độ đô thị hóa."
        }
      ]
    },
    {
      "unitId": "U2-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản nghị luận - Giáo dục & Tư duy",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-2'><strong>(1)</strong> Trong môi trường học đường chịu nhiều áp lực điểm số, không ít học sinh xem mỗi lần làm sai bài tập hay đạt điểm thấp là một dấu chấm hết cho năng lực của bản thân. Khi nỗi sợ mắc lỗi lấn át niềm vui khám phá, người học có xu hướng chỉ chọn những bài toán an toàn nằm gọn trong vùng quen thuộc và né tránh mọi thử thách mới.</p><p class='mb-2'><strong>(2)</strong> Nhà tâm lý học Carol Dweck khi nghiên cứu về “tư duy phát triển” (growth mindset) đã chỉ ra rằng trí tuệ không phải một hằng số bất biến được ấn định từ lúc sinh ra, mà giống như một cơ bắp có thể rèn luyện để mạnh mẽ hơn qua nỗ lực có phương pháp. Với người sở hữu tư duy phát triển, mỗi lỗi sai không phải bản án kết tội sự kém cỏi, mà là một bản đồ chỉ dẫn chính xác lỗ hổng kiến thức cần được lấp đầy.</p><p class='mb-2'><strong>(3)</strong> Tuy nhiên, ca ngợi thất bại một cách sáo rỗng lại là một thái cực sai lầm khác. Bản thân thất bại không tự động tạo ra thành công nếu người học chỉ lặp đi lặp lại đúng một cách làm cũ mà không dừng lại phân tích nguyên nhân. Giá trị thực sự của một lần vấp ngã chỉ xuất hiện khi ta đủ bình tĩnh mổ xẻ sai lầm, điều chỉnh chiến lược và kiên trì thử nghiệm lại.</p><p><strong>(4)</strong> Vì vậy, thay vì tìm cách che giấu điểm yếu để giữ vẻ ngoài hoàn hảo, người trẻ cần học cách đối diện trung thực với những câu hỏi mình chưa trả lời được. Chính ở ranh giới giữa điều đã biết và điều chưa biết ấy, sự trưởng thành bền vững nhất của tư duy mới thực sự bắt đầu.</p>",
      "questions": [
        {
          "id": "VACT27-P2-026",
          "number": 26,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), hệ quả tiêu cực khi học sinh bị nỗi sợ mắc lỗi chi phối là gì?",
          "options": [
            "Học sinh sẽ dành quá nhiều thời gian để nghiên cứu các bài toán vượt cấp.",
            "Học sinh sẽ không còn quan tâm đến kết quả các kỳ thi chuẩn hóa.",
            "Học sinh có xu hướng chỉ chọn những nhiệm vụ an toàn, quen thuộc và né tránh thử thách mới.",
            "Học sinh trở nên quá tự tin và chủ quan khi làm bài kiểm tra."
          ],
          "answer": 2,
          "explanation": "Đoạn (1) nêu trực tiếp: khi nỗi sợ mắc lỗi lấn át niềm vui khám phá, người học chỉ chọn bài toán an toàn trong vùng quen thuộc và né tránh thử thách mới."
        },
        {
          "id": "VACT27-P2-027",
          "number": 27,
          "difficulty": 2,
          "prompt": "Hình ảnh <strong>“bản đồ chỉ dẫn chính xác lỗ hổng kiến thức”</strong> ở đoạn (2) nhằm khẳng định vai trò gì của lỗi sai trong học tập?",
          "options": [
            "Lỗi sai là dấu hiệu chứng tỏ người học không có năng khiếu với môn học đó.",
            "Lỗi sai làm người học mất phương hướng và giảm động lực phấn đấu.",
            "Lỗi sai chỉ có giá trị khi được giáo viên sửa hộ hoàn toàn.",
            "Lỗi sai là nguồn phản hồi hữu ích giúp người học nhận diện đúng phần kiến thức cần bổ sung."
          ],
          "answer": 3,
          "explanation": "Phép ẩn dụ 'bản đồ chỉ dẫn lỗ hổng kiến thức' nhấn mạnh chức năng định hướng tích cực của lỗi sai: chỉ rõ chỗ còn yếu để sửa chữa hiệu quả."
        },
        {
          "id": "VACT27-P2-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Ở đoạn (3), tác giả bổ sung góc nhìn phản biện nào để lập luận trở nên chặt chẽ và toàn diện hơn?",
          "options": [
            "Thất bại luôn tự động đảm bảo thành công miễn là học sinh mắc càng nhiều lỗi càng tốt.",
            "Chỉ những người có tư duy cố định mới biết cách rút kinh nghiệm từ thất bại.",
            "Thất bại chỉ thực sự có giá trị khi đi kèm quá trình phân tích nguyên nhân, điều chỉnh chiến lược và thử nghiệm lại.",
            "Mọi phương pháp học tập mới đều mang lại kết quả kém hơn phương pháp cũ."
          ],
          "answer": 2,
          "explanation": "Đoạn (3) tránh lối nói sáo rỗng bằng cách chỉ rõ: thất bại không tự sinh ra thành công nếu chỉ lặp lại cách làm cũ; nó chỉ có giá trị khi ta phân tích nguyên nhân, điều chỉnh chiến lược và thử lại."
        },
        {
          "id": "VACT27-P2-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Thao tác lập luận nào được sử dụng nổi bật khi tác giả so sánh trí tuệ với <em>“một cơ bắp có thể rèn luyện để mạnh mẽ hơn”</em> ở đoạn (2)?",
          "options": [
            "Thao tác bác bỏ.",
            "Thao tác liệt kê theo trình tự thời gian.",
            "Thao tác thống kê định lượng.",
            "Thao tác so sánh tương đồng (kết hợp giải thích) giúp cụ thể hóa bản chất có thể phát triển của trí tuệ."
          ],
          "answer": 3,
          "explanation": "Ví von trí tuệ như cơ bắp (càng rèn luyện đúng phương pháp càng khỏe mạnh) là thao tác so sánh tương đồng nhằm giải thích trực quan khái niệm 'tư duy phát triển'."
        },
        {
          "id": "VACT27-P2-030",
          "number": 30,
          "difficulty": 2,
          "prompt": "Thông điệp cốt lõi được tác giả gửi gắm ở đoạn (4) là gì?",
          "options": [
            "Cần che giấu khuyết điểm để luôn duy trì hình ảnh hoàn hảo trước bạn bè.",
            "Điểm số cao là thước đo duy nhất phản ánh giá trị của một người học.",
            "Dũng cảm đối diện với những điều chưa biết là điểm khởi đầu cho sự trưởng thành bền vững của tư duy.",
            "Nên tránh xa mọi câu hỏi khó mà bản thân chưa chắc chắn đáp án."
          ],
          "answer": 2,
          "explanation": "Đoạn (4) khuyên người trẻ đối diện trung thực với phần chưa biết thay vì che giấu, bởi chính ranh giới giữa đã biết và chưa biết là nơi tư duy trưởng thành bền vững nhất."
        }
      ]
    },
    {
      "unitId": "U2-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Reduced Relative Clauses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-031",
          "number": 31,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The historical bridge ______ across the Perfume River in 1899 remains one of the most iconic landmarks in Hue.",
          "options": [
            "building",
            "to build",
            "was built",
            "built"
          ],
          "answer": 3,
          "explanation": "Mệnh đề quan hệ rút gọn mang nghĩa bị động ('which was built' → 'built'). Câu đã có động từ chính là 'remains' nên không dùng 'was built'."
        }
      ]
    },
    {
      "unitId": "U2-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Prepositions & Phrasal Verbs",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-032",
          "number": 32,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Learning how to cope ______ exam pressure effectively is just as important as mastering the subject content.",
          "options": [
            "for",
            "about",
            "with",
            "against"
          ],
          "answer": 2,
          "explanation": "Cụm động từ cố định 'cope with sth' = đối phó, xử lý hiệu quả với một áp lực hay tình huống khó khăn."
        }
      ]
    },
    {
      "unitId": "U2-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Conjunctions of Concession",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>______ the heavy rain throughout the morning, thousands of volunteers still participated in the coastal cleanup campaign.",
          "options": [
            "Although",
            "Because",
            "Despite",
            "Even though"
          ],
          "answer": 2,
          "explanation": "Phía sau là cụm danh từ ('the heavy rain throughout the morning') và mang quan hệ nhượng bộ → phải dùng giới từ 'Despite' (Although / Even though / Because đòi hỏi một mệnh đề S + V)."
        }
      ]
    },
    {
      "unitId": "U2-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Collocations",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Before choosing a university major, students should ______ thorough research into long-term career prospects.",
          "options": [
            "make",
            "take",
            "conduct",
            "bring"
          ],
          "answer": 2,
          "explanation": "Kết hợp từ học thuật chuẩn (collocation): 'conduct / do / carry out research' (tiến hành nghiên cứu/tìm hiểu). Không dùng 'make research'."
        }
      ]
    },
    {
      "unitId": "U2-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Word Formation",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-035",
          "number": 35,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The new public transit system has ______ reduced daily commuting times for residents in the suburbs.",
          "options": [
            "significance",
            "significant",
            "significantly",
            "signify"
          ],
          "answer": 2,
          "explanation": "Vị trí giữa trợ động từ 'has' và phân từ hai 'reduced' cần một trạng từ bổ nghĩa cho động từ → 'significantly' (một cách đáng kể)."
        }
      ]
    },
    {
      "unitId": "U2-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Confusing Words",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Prolonged lack of sleep can have a serious negative <u>affect</u> (A) <u>on</u> (B) students' concentration and <u>memory</u> (C) <u>retention</u> (D).",
          "options": [
            "(A) affect",
            "(B) on",
            "(C) memory",
            "(D) retention"
          ],
          "answer": 0,
          "explanation": "Cụm từ cố định 'have an effect on sth' đòi hỏi danh từ 'effect' (tác động/ảnh hưởng), còn 'affect' là động từ → phải sửa 'affect' thành 'effect'."
        }
      ]
    },
    {
      "unitId": "U2-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Gerunds & Infinitives",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The committee suggested <u>to postpone</u> (A) the outdoor festival <u>until</u> (B) the weather forecast <u>became</u> (C) more <u>favorable</u> (D).",
          "options": [
            "(A) to postpone",
            "(B) until",
            "(C) became",
            "(D) favorable"
          ],
          "answer": 0,
          "explanation": "Động từ 'suggest' đi trực tiếp với danh động từ (V-ing) hoặc mệnh đề 'that...', không đi với 'to V' → phải sửa 'to postpone' thành 'postponing'."
        }
      ]
    },
    {
      "unitId": "U2-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Redundancy",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-038",
          "number": 38,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Although the experiment was <u>carefully</u> (A) designed, <u>but</u> (B) the final measurements still <u>contained</u> (C) minor <u>inconsistencies</u> (D).",
          "options": [
            "(A) carefully",
            "(B) but",
            "(C) contained",
            "(D) inconsistencies"
          ],
          "answer": 1,
          "explanation": "Trong tiếng Anh không dùng đồng thời cả 'Although' và 'but' trong cùng một câu ghép → phải bỏ 'but'."
        }
      ]
    },
    {
      "unitId": "U2-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Verb Tenses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-039",
          "number": 39,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Since the museum <u>has opened</u> (A) its digital archive <u>in 2022</u> (B), thousands of researchers <u>have accessed</u> (C) rare manuscripts <u>online</u> (D).",
          "options": [
            "(A) has opened",
            "(B) in 2022",
            "(C) have accessed",
            "(D) online"
          ],
          "answer": 0,
          "explanation": "Mệnh đề sau 'Since' chỉ một mốc thời gian xác định trong quá khứ ('in 2022') phải chia ở thì quá khứ đơn → sửa 'has opened' thành 'opened'."
        }
      ]
    },
    {
      "unitId": "U2-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Comparisons",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The average winter temperature in Da Lat is <u>much</u> (A) <u>more cooler</u> (B) than <u>that</u> (C) in Ho Chi Minh City <u>throughout</u> (D) the year.",
          "options": [
            "(A) much",
            "(B) more cooler",
            "(C) that",
            "(D) throughout"
          ],
          "answer": 1,
          "explanation": "'cool' là tính từ ngắn, dạng so sánh hơn là 'cooler' — không được dùng so sánh kép thừa 'more cooler' → sửa thành 'cooler'."
        }
      ]
    },
    {
      "unitId": "U2-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Inversion",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-041",
          "number": 41,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The newly launched app saves users time, and it also helps them track their monthly spending accurately.</em>",
          "options": [
            "Not only does the newly launched app save users time, but it also helps them track their monthly spending accurately.",
            "Not only the newly launched app saves users time, but it also helps them track their monthly spending accurately.",
            "Either the newly launched app saves users time or it helps them track their monthly spending accurately.",
            "No sooner had the app launched than users stopped tracking their monthly spending."
          ],
          "answer": 0,
          "explanation": "Cấu trúc đảo ngữ với 'Not only' ở đầu câu: 'Not only + trợ động từ (does) + S + V (nguyên mẫu), but S + also + V'. Phương án B thiếu đảo ngữ; C và D sai nghĩa."
        }
      ]
    },
    {
      "unitId": "U2-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Wish & Regret",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-042",
          "number": 42,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Minh regrets not checking the exam timetable carefully before booking his train ticket.</em>",
          "options": [
            "Minh wishes he checked the exam timetable carefully before booking his train ticket.",
            "Minh did not need to check the exam timetable because he booked his train ticket early.",
            "Minh would rather not have checked the exam timetable before booking his train ticket.",
            "Minh wishes he had checked the exam timetable carefully before booking his train ticket."
          ],
          "answer": 3,
          "explanation": "Sự hối tiếc về một việc đã không làm trong quá khứ ('regrets not checking...') được diễn đạt bằng 'wish + quá khứ hoàn thành (had checked)'."
        }
      ]
    },
    {
      "unitId": "U2-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Impersonal Passive",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>People believe that regular reading improves vocabulary and critical thinking skills.</em>",
          "options": [
            "Regular reading is believed to improve vocabulary and critical thinking skills.",
            "Regular reading is believed to have been improved by vocabulary and critical thinking skills.",
            "Vocabulary and critical thinking skills are believed to read regularly.",
            "It is believing that regular reading improves vocabulary and critical thinking skills."
          ],
          "answer": 0,
          "explanation": "Câu bị động khách quan với động từ tường thuật: 'People believe that S + V (hiện tại đơn)' ↔ 'S + is believed + to V (nguyên mẫu)'."
        }
      ]
    },
    {
      "unitId": "U2-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Modal Perfect",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-044",
          "number": 44,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>It was unnecessary for you to print all fifty pages because the professor accepts digital copies.</em>",
          "options": [
            "You must not have printed all fifty pages because the professor accepts digital copies.",
            "You couldn't have printed all fifty pages because the professor accepts digital copies.",
            "You needn't have printed all fifty pages because the professor accepts digital copies.",
            "You should have printed all fifty pages despite the professor accepting digital copies."
          ],
          "answer": 2,
          "explanation": "'needn't have + V3/ed' diễn tả một việc đã làm trong quá khứ nhưng thực tế là không cần thiết phải làm ('It was unnecessary for you to...')."
        }
      ]
    },
    {
      "unitId": "U2-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Causative Form",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>A local technician repaired Sarah's laptop screen yesterday afternoon.</em>",
          "options": [
            "Sarah repaired a local technician's laptop screen yesterday afternoon.",
            "Sarah had her laptop screen repaired by a local technician yesterday afternoon.",
            "Sarah had repaired her laptop screen before the technician arrived yesterday afternoon.",
            "Sarah got the local technician repaired her laptop screen yesterday afternoon."
          ],
          "answer": 1,
          "explanation": "Thể nhờ vả bị động (causative): 'have + something + V3/ed (+ by sb)' diễn tả việc thuê/nhờ người khác làm gì cho mình. D sai cấu trúc (phải là 'got sb to V')."
        }
      ]
    },
    {
      "unitId": "U2-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Community & Sustainability",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> Whenever a toaster stops heating or a favorite jacket loses its zipper, many modern consumers immediately throw the item away and order a replacement online. To challenge this throwaway habit, a Dutch journalist named Martine Postma organized the very first “Repair Café” in Amsterdam in 2009. The concept was remarkably simple: create a welcoming neighborhood meeting place equipped with tools and staffed by skilled volunteers who help visitors fix broken household items free of charge.</p><p class='mb-2'><strong>[2]</strong> Today, more than 3,000 Repair Cafés operate in community centers, libraries, and church halls across over forty countries. Unlike commercial repair shops where customers drop off an appliance and return days later, visitors at a Repair Café sit right beside the volunteer fixer. Together, they diagnose the loose wire, stitch the torn seam, or tighten the wobbly chair leg. By watching and participating, visitors often leave with both a working product and practical skills they can use at home.</p><p class='mb-2'><strong>[3]</strong> Volunteers come from diverse backgrounds, including retired electricians, tailors, bicycle mechanics, and hobbyist carpenters. Many say the cafés give them a renewed sense of purpose because their hands-on expertise—often undervalued in a fast-moving digital economy—is warmly appreciated by neighbors. Meanwhile, voluntary donations dropped into a tip jar usually cover basic supplies like glue, fuses, and fresh coffee.</p><p><strong>[4]</strong> Beyond saving money and diverting tons of electronic waste from landfills, Repair Cafés also collect data on the most frequently broken products. Organizers share these findings with consumer groups and lawmakers to advocate for “right-to-repair” rules, encouraging manufacturers to design appliances that are durable and easier to open rather than glued shut.</p>",
      "questions": [
        {
          "id": "VACT27-P2-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the passage mainly about?",
          "options": [
            "The origins, operation, and social impact of the Repair Café movement.",
            "Why commercial repair shops in Amsterdam are closing down.",
            "How to become a certified electrician or tailor in Europe.",
            "The rising cost of buying kitchen appliances online."
          ],
          "answer": 0,
          "explanation": "Bài đọc giới thiệu nguồn gốc Repair Café tại Amsterdam năm 2009 (đoạn 1), cách thức hoạt động cùng sửa chữa (đoạn 2), vai trò tình nguyện viên (đoạn 3) và tác động môi trường – chính sách (đoạn 4)."
        },
        {
          "id": "VACT27-P2-047",
          "number": 47,
          "difficulty": 1,
          "prompt": "According to paragraph 1, why did Martine Postma start the first Repair Café in 2009?",
          "options": [
            "To sell second-hand jackets and toasters to local residents.",
            "To compete with online shopping platforms in the Netherlands.",
            "To train professional journalists in electronics repair.",
            "To push back against the habit of discarding fixable items."
          ],
          "answer": 3,
          "explanation": "Đoạn 1 nêu rõ: 'To challenge this throwaway habit, a Dutch journalist named Martine Postma organized the very first Repair Café...'."
        },
        {
          "id": "VACT27-P2-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "How does a Repair Café differ from a typical commercial repair shop, according to paragraph 2?",
          "options": [
            "Repair Cafés require visitors to leave their broken items for several days.",
            "Commercial shops only repair bicycles and wooden furniture.",
            "Visitors sit alongside volunteers to learn and participate in the repair process.",
            "Repair Cafés charge higher fees for urgent electronic repairs."
          ],
          "answer": 2,
          "explanation": "Đoạn 2 đối chiếu rõ: khác với tiệm thương mại nơi khách để đồ lại vài ngày, ở Repair Café khách ngồi ngay cạnh tình nguyện viên để cùng chẩn đoán và sửa chữa."
        },
        {
          "id": "VACT27-P2-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "In paragraph 3, the word <strong>undervalued</strong> is closest in meaning to ______.",
          "options": [
            "not sufficiently appreciated",
            "strictly prohibited",
            "widely advertised",
            "heavily taxed"
          ],
          "answer": 0,
          "explanation": "'hands-on expertise—often undervalued in a fast-moving digital economy—is warmly appreciated by neighbors' cho thấy sự tương phản: 'undervalued' = chưa được trân trọng/đánh giá đúng mức ('not sufficiently appreciated')."
        },
        {
          "id": "VACT27-P2-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "According to paragraph 3, how do Repair Cafés typically pay for basic supplies like glue, fuses, and coffee?",
          "options": [
            "By charging every visitor a fixed entrance ticket.",
            "Through mandatory monthly membership subscriptions.",
            "By selling repaired appliances to local stores.",
            "Through voluntary donations placed in a tip jar."
          ],
          "answer": 3,
          "explanation": "Câu cuối đoạn 3 nêu rõ: 'voluntary donations dropped into a tip jar usually cover basic supplies like glue, fuses, and fresh coffee'."
        },
        {
          "id": "VACT27-P2-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "In paragraph 4, what does the phrase <strong>these findings</strong> refer to?",
          "options": [
            "tons of electronic waste in landfills",
            "voluntary donations from café visitors",
            "data collected on the most frequently broken products",
            "new coffee recipes shared by volunteers"
          ],
          "answer": 2,
          "explanation": "Câu trước nói 'Repair Cafés also collect data on the most frequently broken products'; câu sau nói 'Organizers share these findings...' → 'these findings' chỉ dữ liệu thu thập được về các sản phẩm hay hỏng nhất."
        },
        {
          "id": "VACT27-P2-052",
          "number": 52,
          "difficulty": 3,
          "prompt": "What can be inferred from paragraph 4 about some modern household appliances?",
          "options": [
            "They are sometimes manufactured in ways that make opening and fixing them unnecessarily difficult.",
            "They are already designed to last indefinitely without needing spare parts.",
            "Lawmakers have banned the use of glue in all consumer electronics.",
            "They cannot be repaired even by retired electricians."
          ],
          "answer": 0,
          "explanation": "Việc ban tổ chức vận động quy định 'right-to-repair' để khuyến khích hãng sản xuất thiết kế đồ dễ mở thay vì dán kín bằng keo ('rather than glued shut') cho thấy nhiều thiết bị hiện đại đang bị thiết kế gây khó khăn cho việc sửa chữa."
        }
      ]
    },
    {
      "unitId": "U2-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Urban Climate & Engineering",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> On a sunny summer afternoon, downtown districts are often three to five degrees Celsius hotter than nearby rural villages. Climatologists call this phenomenon the “urban heat island” (UHI) effect. It occurs primarily because dark asphalt roads, concrete walls, and conventional black rooftops absorb large amounts of solar radiation during the day and release that stored heat slowly after sunset. Dense clusters of tall buildings also block cooling breezes, trapping warm air at street level.</p><p class='mb-2'><strong>[2]</strong> Rising urban temperatures carry serious public health consequences. Prolonged heatwaves increase the risk of dehydration, heat exhaustion, and cardiovascular strain, particularly among elderly residents and outdoor workers. Nighttime temperatures are an even quieter danger: when cities fail to cool down overnight, the human body gets little chance to recover from daytime heat stress.</p><p class='mb-2'><strong>[3]</strong> The UHI effect also puts heavy pressure on urban power grids. As indoor spaces heat up, households and offices turn air conditioners to maximum capacity simultaneously, creating sharp spikes in electricity demand. Ironically, air-conditioning units pump additional waste heat outdoors, which raises street temperatures even further in a self-reinforcing cycle.</p><p class='mb-2'><strong>[4]</strong> Among practical cooling strategies, “cool roofs” have gained rapid attention from city planners. Coated with special reflective white pigments or light-colored tiles, a cool roof reflects up to 80 percent of incoming sunlight instead of absorbing it. Field trials in tropical cities such as Ahmedabad and Singapore showed that buildings with reflective roofs had indoor temperatures two to three degrees Celsius lower and cut peak air-conditioning energy use by nearly 20 percent.</p><p class='mb-2'><strong>[5]</strong> Still, engineers emphasize that cool roofs work best as part of a broader toolkit rather than a standalone cure. In colder climates, reflecting winter sunlight can slightly raise heating needs, and reflective coatings gradually lose efficiency if dust accumulates on them. Combining cool roofs with shade trees, permeable pavements, and ventilated street corridors produces far more balanced, year-round climate resilience.</p><p><strong>[6]</strong> As urban populations continue to grow, redesigning rooftops and streets to work with local climates will be essential for keeping cities livable.</p>",
      "questions": [
        {
          "id": "VACT27-P2-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "What would be the best title for the passage?",
          "options": [
            "Why Rural Villages Are Growing Faster Than Cities",
            "The Disadvantages of Planting Trees Along City Streets",
            "How Air Conditioners Invented Modern Architecture",
            "Urban Heat Islands: Impacts and the Promise of Cool Roofs"
          ],
          "answer": 3,
          "explanation": "Bài đọc giải thích hiện tượng đảo nhiệt đô thị (UHI), tác động lên sức khỏe & lưới điện, sau đó phân tích giải pháp mái nhà làm mát ('cool roofs') cùng các lưu ý kết hợp."
        },
        {
          "id": "VACT27-P2-054",
          "number": 54,
          "difficulty": 1,
          "prompt": "In paragraph 1, what does the word <strong>It</strong> refer to?",
          "options": [
            "solar radiation",
            "a sunny summer afternoon",
            "the urban heat island effect",
            "a rural village"
          ],
          "answer": 2,
          "explanation": "Câu trước định nghĩa 'the urban heat island (UHI) effect'; câu sau nói 'It occurs primarily because...' → 'It' chỉ hiện tượng đảo nhiệt đô thị."
        },
        {
          "id": "VACT27-P2-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "According to paragraph 2, why are high nighttime temperatures especially risky for city residents?",
          "options": [
            "Because air conditioners cannot operate after sunset.",
            "Because outdoor workers only work during nighttime hours.",
            "Because the human body has little opportunity to recover from daytime heat stress.",
            "Because dehydration never happens during the daytime."
          ],
          "answer": 2,
          "explanation": "Câu cuối đoạn 2 nêu rõ: khi thành phố không hạ nhiệt vào ban đêm, cơ thể con người có rất ít cơ hội phục hồi sau áp lực nắng nóng ban ngày."
        },
        {
          "id": "VACT27-P2-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "In paragraph 3, why does the author describe the effect of air conditioners as a <strong>“self-reinforcing cycle”</strong>?",
          "options": [
            "Air conditioners lower electricity demand while increasing street breezes.",
            "Households replace old air conditioners with solar panels every year.",
            "Power grids automatically shut down every summer afternoon.",
            "Hotter buildings require more air conditioning, which releases waste heat outdoors and makes the city even hotter."
          ],
          "answer": 3,
          "explanation": "Đoạn 3 giải thích vòng lặp tự khuếch đại: trời nóng → bật điều hòa mạnh → cục nóng thải thêm nhiệt ra ngoài phố → làm nhiệt độ đô thị càng tăng cao hơn."
        },
        {
          "id": "VACT27-P2-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "In paragraph 4, the word <strong>trials</strong> is closest in meaning to ______.",
          "options": [
            "court cases",
            "financial penalties",
            "real-world tests",
            "roof repairs"
          ],
          "answer": 2,
          "explanation": "'Field trials in tropical cities' là các thử nghiệm thực địa / kiểm nghiệm thực tế ('real-world tests') để đo hiệu quả của mái nhà phản xạ nhiệt."
        },
        {
          "id": "VACT27-P2-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "According to paragraph 4, which of the following was observed in buildings fitted with cool roofs in Ahmedabad and Singapore?",
          "options": [
            "Electricity consumption for peak cooling dropped by nearly 20 percent.",
            "Indoor temperatures fell by ten degrees Celsius immediately.",
            "Reflective white tiles eliminated the need for shade trees completely.",
            "Cool roofs absorbed 80 percent of incoming sunlight."
          ],
          "answer": 0,
          "explanation": "Đoạn 4 ghi rõ thử nghiệm thực địa cho thấy nhiệt độ trong nhà giảm 2–3°C và điện năng điều hòa giờ cao điểm giảm gần 20%."
        },
        {
          "id": "VACT27-P2-059",
          "number": 59,
          "difficulty": 2,
          "prompt": "Which of the following is <strong>NOT</strong> mentioned as a limitation of cool roofs in paragraph 5?",
          "options": [
            "They may slightly increase winter heating needs in colder climates.",
            "Accumulated dust can reduce their reflective efficiency over time.",
            "They are most effective when combined with other cooling measures rather than used alone.",
            "They cause severe structural damage to concrete walls during storms."
          ],
          "answer": 3,
          "explanation": "Đoạn 5 đề cập đến nhu cầu sưởi ấm mùa đông ở xứ lạnh (A), bụi bám làm giảm hiệu quả phản xạ (B), và cần kết hợp giải pháp khác (C). Hoàn toàn không nói mái làm mát gây hư hại kết cấu tường khi có bão (D)."
        },
        {
          "id": "VACT27-P2-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "What is the organizational flow of paragraphs 2, 3, 4, and 5?",
          "options": [
            "Health impacts → energy impacts → cool-roof benefits → limitations and integrated solutions",
            "Cool-roof benefits → health impacts → limitations → energy impacts",
            "Energy impacts → limitations → health impacts → cool-roof benefits",
            "Health impacts → cool-roof benefits → energy impacts → historical origins"
          ],
          "answer": 0,
          "explanation": "Bố cục mạch lạc theo thứ tự: Đoạn 2 (tác động sức khỏe) → Đoạn 3 (áp lực lưới điện & vòng lặp nhiệt) → Đoạn 4 (lợi ích mái nhà làm mát) → Đoạn 5 (hạn chế và giải pháp tổng hợp)."
        }
      ]
    },
    {
      "unitId": "U2-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Đại số - Bài toán chuyển động thực tế",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-061",
          "number": 61,
          "difficulty": 2,
          "prompt": "Một ca nô đi xuôi dòng một khúc sông dài 60 km rồi quay ngược dòng trở về đúng điểm xuất phát hết tổng cộng 8 giờ. Biết vận tốc dòng nước là 4 km/h và vận tốc riêng của ca nô không đổi. Vận tốc riêng của ca nô khi nước yên lặng bằng:",
          "options": [
            "14 km/h.",
            "16 km/h.",
            "18 km/h.",
            "20 km/h."
          ],
          "answer": 1,
          "explanation": "Gọi v (km/h, v > 4) là vận tốc riêng của ca nô. Ta có phương trình 60/(v + 4) + 60/(v − 4) = 8 ⇔ 120v / (v<sup>2</sup> − 16) = 8 ⇔ v<sup>2</sup> − 15v − 16 = 0 ⇔ v = 16 (nhận) hoặc v = −1 (loại). Vậy v = 16 km/h."
        }
      ]
    },
    {
      "unitId": "U2-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình quy về bậc hai (chứa căn)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Tổng tất cả các nghiệm thực của phương trình √(2x<sup>2</sup> − 5x + 3) = x − 1 bằng:",
          "options": [
            "1.",
            "2.",
            "3.",
            "5."
          ],
          "answer": 2,
          "explanation": "Điều kiện x ≥ 1. Bình phương hai vế: 2x<sup>2</sup> − 5x + 3 = x<sup>2</sup> − 2x + 1 ⇔ x<sup>2</sup> − 3x + 2 = 0 ⇔ x = 1 hoặc x = 2. Thử lại cả hai đều thỏa mãn (x = 1 cho 0 = 0; x = 2 cho 1 = 1). Tổng các nghiệm bằng 1 + 2 = 3."
        }
      ]
    },
    {
      "unitId": "U2-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Lãi kép - Tìm số kỳ hạn bằng logarit",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-063",
          "number": 63,
          "difficulty": 2,
          "prompt": "Bác Nam gửi tiết kiệm một lần số tiền 200 triệu đồng vào ngân hàng với lãi suất 6,5%/năm theo thể thức lãi kép (tiền lãi cuối mỗi năm được nhập vào vốn). Hỏi sau ít nhất bao nhiêu năm tròn, tổng số tiền cả vốn lẫn lãi bác Nam nhận được đạt từ 350 triệu đồng trở lên?",
          "options": [
            "8 năm.",
            "9 năm.",
            "10 năm.",
            "11 năm."
          ],
          "answer": 1,
          "explanation": "Ta cần 200 · (1,065)<sup>n</sup> ≥ 350 ⇔ (1,065)<sup>n</sup> ≥ 1,75 ⇔ n ≥ log<sub>1,065</sub>(1,75) ≈ 8,884. Vì số năm tròn nên cần ít nhất 9 năm."
        }
      ]
    },
    {
      "unitId": "U2-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Bất phương trình mũ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-064",
          "number": 64,
          "difficulty": 2,
          "prompt": "Số nghiệm nguyên của bất phương trình (1/3)<sup>x<sup>2</sup> − 2x</sup> ≥ 1/27 là:",
          "options": [
            "3.",
            "4.",
            "5.",
            "6."
          ],
          "answer": 2,
          "explanation": "Vì cơ số 1/3 ∈ (0; 1) nên bất phương trình tương đương x<sup>2</sup> − 2x ≤ 3 ⇔ x<sup>2</sup> − 2x − 3 ≤ 0 ⇔ −1 ≤ x ≤ 3. Các nghiệm nguyên là {−1; 0; 1; 2; 3}, có đúng 5 nghiệm."
        }
      ]
    },
    {
      "unitId": "U2-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Đường đi và chu trình Euler",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-065",
          "number": 65,
          "difficulty": 2,
          "prompt": "Xét bốn đồ thị vô hướng liên thông G<sub>1</sub>, G<sub>2</sub>, G<sub>3</sub>, G<sub>4</sub> đều có 5 đỉnh với dãy bậc của các đỉnh lần lượt là:<br>• G<sub>1</sub>: (2, 2, 4, 4, 2)<br>• G<sub>2</sub>: (3, 3, 2, 4, 2)<br>• G<sub>3</sub>: (3, 3, 3, 3, 2)<br>• G<sub>4</sub>: (4, 4, 4, 4, 4)<br>Đồ thị nào dưới đây có <strong>đường đi Euler</strong> nhưng <strong>không có chu trình Euler</strong>?",
          "options": [
            "G<sub>1</sub>.",
            "G<sub>2</sub>.",
            "G<sub>3</sub>.",
            "G<sub>4</sub>."
          ],
          "answer": 1,
          "explanation": "Một đồ thị vô hướng liên thông có chu trình Euler ⇔ mọi đỉnh đều bậc chẵn (G<sub>1</sub>, G<sub>4</sub>); có đường đi Euler nhưng không có chu trình Euler ⇔ có đúng 2 đỉnh bậc lẻ (G<sub>2</sub> có đúng hai đỉnh bậc 3). G<sub>3</sub> có 4 đỉnh bậc lẻ nên không có cả hai."
        }
      ]
    },
    {
      "unitId": "U2-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Đường đi ngắn nhất (Dijkstra)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-066",
          "number": 66,
          "difficulty": 3,
          "prompt": "Một mạng giao thông gồm 5 nút A, B, C, D, E với độ dài (km) các tuyến đường hai chiều như sau: AB = 4, AC = 2, BC = 1, BD = 5, CD = 8, CE = 10, DE = 2. Độ dài đường đi ngắn nhất từ nút A đến nút E bằng:",
          "options": [
            "9 km.",
            "10 km.",
            "11 km.",
            "12 km."
          ],
          "answer": 1,
          "explanation": "Áp dụng thuật toán Dijkstra từ A: d(A) = 0; d(C) = 2; đi qua C đến B có d(B) = 2 + 1 = 3 (nhỏ hơn cạnh trực tiếp AB = 4); từ B đến D có d(D) = 3 + 5 = 8 (nhỏ hơn A→C→D = 10); từ D đến E có d(E) = 8 + 2 = 10 km theo tuyến A → C → B → D → E."
        }
      ]
    },
    {
      "unitId": "U2-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Hàm số lượng giác - GTLN & GTNN",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-067",
          "number": 67,
          "difficulty": 2,
          "prompt": "Gọi M và m lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số y = 3sin x − 4cos x + 2 trên ℝ. Giá trị của biểu thức M − 2m bằng:",
          "options": [
            "10.",
            "11.",
            "13.",
            "14."
          ],
          "answer": 2,
          "explanation": "Ta có |3sin x − 4cos x| ≤ √(3<sup>2</sup> + (−4)<sup>2</sup>) = 5 ⇒ −5 ≤ 3sin x − 4cos x ≤ 5 ⇒ −3 ≤ y ≤ 7. Vậy M = 7, m = −3 ⇒ M − 2m = 7 − 2(−3) = 13."
        }
      ]
    },
    {
      "unitId": "U2-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ thức lượng trong tam giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-068",
          "number": 68,
          "difficulty": 2,
          "prompt": "Cho tam giác ABC có AB = 6 cm, AC = 10 cm và góc A = 120°. Độ dài cạnh BC bằng:",
          "options": [
            "12 cm.",
            "8√3 cm.",
            "2√19 cm.",
            "14 cm."
          ],
          "answer": 3,
          "explanation": "Áp dụng định lí côsin: BC<sup>2</sup> = AB<sup>2</sup> + AC<sup>2</sup> − 2·AB·AC·cos 120° = 36 + 100 − 2·6·10·(−1/2) = 136 + 60 = 196 ⇒ BC = 14 cm."
        }
      ]
    },
    {
      "unitId": "U2-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Đạo hàm - Phương trình tiếp tuyến",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-069",
          "number": 69,
          "difficulty": 2,
          "prompt": "Phương trình tiếp tuyến của đồ thị hàm số y = (2x − 1) / (x + 1) tại giao điểm của đồ thị với trục tung là:",
          "options": [
            "y = 3x − 1.",
            "y = 3x + 1.",
            "y = −3x − 1.",
            "y = x − 1."
          ],
          "answer": 0,
          "explanation": "Giao điểm với trục tung có x<sub>0</sub> = 0 ⇒ y<sub>0</sub> = −1. Đạo hàm y' = [2(x + 1) − (2x − 1)] / (x + 1)<sup>2</sup> = 3 / (x + 1)<sup>2</sup> ⇒ y'(0) = 3. Phương trình tiếp tuyến: y = 3(x − 0) − 1 = 3x − 1."
        }
      ]
    },
    {
      "unitId": "U2-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Tích phân đổi biến số",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-070",
          "number": 70,
          "difficulty": 3,
          "prompt": "Giá trị của tích phân I = ∫<sub>0</sub><sup>1</sup> x·e<sup>x<sup>2</sup></sup> dx bằng:",
          "options": [
            "e − 1.",
            "(e + 1) / 2.",
            "(e − 1) / 2.",
            "2(e − 1)."
          ],
          "answer": 2,
          "explanation": "Đặt t = x<sup>2</sup> ⇒ dt = 2x dx ⇒ x dx = dt/2. Đổi cận: x = 0 ⇒ t = 0; x = 1 ⇒ t = 1. Khi đó I = (1/2)∫<sub>0</sub><sup>1</sup> e<sup>t</sup> dt = (1/2)(e − 1)."
        }
      ]
    },
    {
      "unitId": "U2-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Thể tích khối tròn xoay",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Thể tích V của khối tròn xoay sinh ra khi quay hình phẳng giới hạn bởi các đường y = √(2x + 1), trục hoành y = 0, x = 0 và x = 2 xung quanh trục Ox bằng:",
          "options": [
            "4π.",
            "5π.",
            "6π.",
            "8π."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức thể tích tròn xoay: V = π∫<sub>0</sub><sup>2</sup> [√(2x + 1)]<sup>2</sup> dx = π∫<sub>0</sub><sup>2</sup> (2x + 1)dx = π(x<sup>2</sup> + x)|<sub>0</sub><sup>2</sup> = π(4 + 2) = 6π."
        }
      ]
    },
    {
      "unitId": "U2-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Bài toán chuyển động",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P2-072",
          "number": 72,
          "difficulty": 2,
          "prompt": "Một chất điểm chuyển động thẳng với vận tốc biến thiên theo thời gian tuân theo công thức v(t) = 3t<sup>2</sup> + 2t (m/s). Quãng đường chất điểm đi được trong khoảng thời gian từ t = 1 giây đến t = 3 giây bằng:",
          "options": [
            "28 m.",
            "32 m.",
            "34 m.",
            "36 m."
          ],
          "answer": 2,
          "explanation": "Vì v(t) > 0 trên [1; 3], quãng đường đi được là S = ∫<sub>1</sub><sup>3</sup> (3t<sup>2</sup> + 2t)dt = (t<sup>3</sup> + t<sup>2</sup>)|<sub>1</sub><sup>3</sup> = (27 + 9) − (1 + 1) = 36 − 2 = 34 m."
        }
      ]
    },
    {
      "unitId": "U2-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Quy hoạch tuyến tính - Tối thiểu hóa chi phí",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Một trang trại cần bón bổ sung cho khu vườn ít nhất 18 kg Đạm (N) và ít nhất 24 kg Kali (K). Trang trại sử dụng hai loại phân bón hỗn hợp X và Y: mỗi bao loại X chứa 2 kg Đạm, 1 kg Kali và có giá 200 nghìn đồng; mỗi bao loại Y chứa 1 kg Đạm, 3 kg Kali và có giá 150 nghìn đồng.</p>",
      "questions": [
        {
          "id": "VACT27-P2-073",
          "number": 73,
          "difficulty": 1,
          "prompt": "Gọi x và y lần lượt là số bao phân bón loại X và loại Y cần mua. Hệ bất phương trình biểu diễn các điều kiện dinh dưỡng là:",
          "options": [
            "2x + y ≥ 18; x + 3y ≥ 24; x ≥ 0; y ≥ 0.",
            "2x + y ≤ 18; x + 3y ≤ 24; x ≥ 0; y ≥ 0.",
            "x + 2y ≥ 18; 3x + y ≥ 24; x ≥ 0; y ≥ 0.",
            "2x + y ≥ 24; x + 3y ≥ 18; x ≥ 0; y ≥ 0."
          ],
          "answer": 0,
          "explanation": "Tổng lượng Đạm là 2x + y ≥ 18; tổng lượng Kali là x + 3y ≥ 24; điều kiện không âm x ≥ 0, y ≥ 0."
        },
        {
          "id": "VACT27-P2-074",
          "number": 74,
          "difficulty": 3,
          "prompt": "Chi phí mua phân bón thấp nhất (nghìn đồng) để đáp ứng đủ nhu cầu dinh dưỡng của trang trại là:",
          "options": [
            "1.950.",
            "2.100.",
            "2.700.",
            "3.000."
          ],
          "answer": 1,
          "explanation": "Miền nghiệm không bị chặn có 3 đỉnh biên: A(0; 18), B(24; 0) và giao điểm C(6; 6) của hệ 2x + y = 18 và x + 3y = 24. Tính hàm chi phí F = 200x + 150y: F(A) = 2.700; F(B) = 4.800; F(C) = 200·6 + 150·6 = 2.100 nghìn đồng (nhỏ nhất)."
        }
      ]
    },
    {
      "unitId": "U2-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Cấp số nhân",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Cho cấp số nhân (u<sub>n</sub>) có tất cả các số hạng đều dương, thỏa mãn u<sub>2</sub> = 6 và u<sub>5</sub> = 48.</p>",
      "questions": [
        {
          "id": "VACT27-P2-075",
          "number": 75,
          "difficulty": 1,
          "prompt": "Công bội q của cấp số nhân (u<sub>n</sub>) bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "8."
          ],
          "answer": 0,
          "explanation": "Ta có u<sub>5</sub> / u<sub>2</sub> = q<sup>3</sup> = 48 / 6 = 8 ⇒ q = 2 (và u<sub>1</sub> = u<sub>2</sub> / q = 3)."
        },
        {
          "id": "VACT27-P2-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Tổng 6 số hạng đầu tiên S<sub>6</sub> của cấp số nhân (u<sub>n</sub>) bằng:",
          "options": [
            "93.",
            "186.",
            "189.",
            "192."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức tổng cấp số nhân: S<sub>6</sub> = u<sub>1</sub> · (q<sup>6</sup> − 1) / (q − 1) = 3 · (2<sup>6</sup> − 1) / (2 − 1) = 3 · 63 = 189."
        }
      ]
    },
    {
      "unitId": "U2-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học Oxyz - Mặt cầu & Mặt phẳng cắt mặt cầu",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Trong không gian tọa độ Oxyz, cho mặt cầu (S): (x − 1)<sup>2</sup> + (y + 2)<sup>2</sup> + (z − 3)<sup>2</sup> = 25 và mặt phẳng (P): 2x − y + 2z − 1 = 0.</p>",
      "questions": [
        {
          "id": "VACT27-P2-077",
          "number": 77,
          "difficulty": 1,
          "prompt": "Khoảng cách từ tâm I của mặt cầu (S) đến mặt phẳng (P) bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "9."
          ],
          "answer": 1,
          "explanation": "Mặt cầu (S) có tâm I(1; −2; 3) và bán kính R = 5. Khoảng cách d(I, (P)) = |2(1) − (−2) + 2(3) − 1| / √(2<sup>2</sup> + (−1)<sup>2</sup> + 2<sup>2</sup>) = |2 + 2 + 6 − 1| / 3 = 9 / 3 = 3."
        },
        {
          "id": "VACT27-P2-078",
          "number": 78,
          "difficulty": 2,
          "prompt": "Mặt phẳng (P) cắt mặt cầu (S) theo một đường tròn giao tuyến (C). Bán kính r của đường tròn (C) bằng:",
          "options": [
            "3.",
            "5.",
            "√16 / 2.",
            "4."
          ],
          "answer": 3,
          "explanation": "Vì d = 3 < R = 5 nên (P) cắt (S) theo đường tròn bán kính r = √(R<sup>2</sup> − d<sup>2</sup>) = √(25 − 9) = 4."
        }
      ]
    },
    {
      "unitId": "U2-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Khảo sát hàm phân thức & Tương giao",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số y = (2x + 1) / (x − 1) có đồ thị là (C).</p>",
      "questions": [
        {
          "id": "VACT27-P2-079",
          "number": 79,
          "difficulty": 1,
          "prompt": "Đồ thị (C) có đường tiệm cận đứng và đường tiệm cận ngang lần lượt là:",
          "options": [
            "x = 1 và y = 2.",
            "x = 2 và y = 1.",
            "x = −1 và y = 2.",
            "x = 1 và y = −1."
          ],
          "answer": 0,
          "explanation": "Nghiệm mẫu x − 1 = 0 cho tiệm cận đứng x = 1; giới hạn khi x → ±∞ bằng 2/1 = 2 cho tiệm cận ngang y = 2."
        },
        {
          "id": "VACT27-P2-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Giá trị nhỏ nhất của hàm số trên đoạn [2; 4] bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 1,
          "explanation": "Đạo hàm y' = −3 / (x − 1)<sup>2</sup> < 0 trên [2; 4] nên hàm số nghịch biến trên đoạn [2; 4]. Giá trị nhỏ nhất đạt tại x = 4: y(4) = (2·4 + 1) / (4 − 1) = 9 / 3 = 3."
        },
        {
          "id": "VACT27-P2-081",
          "number": 81,
          "difficulty": 4,
          "prompt": "Đường thẳng d: y = x + m luôn cắt đồ thị (C) tại hai điểm phân biệt A, B với mọi m ∈ ℝ. Độ dài đoạn thẳng AB đạt giá trị nhỏ nhất khi tham số m bằng:",
          "options": [
            "m = −1.",
            "m = 0.",
            "m = 1.",
            "m = 3."
          ],
          "answer": 2,
          "explanation": "Phương trình hoành độ giao điểm (x ≠ 1): (2x + 1)/(x − 1) = x + m ⇔ x<sup>2</sup> + (m − 3)x − (m + 1) = 0. Theo Vi-ét: x<sub>1</sub> + x<sub>2</sub> = 3 − m và x<sub>1</sub>x<sub>2</sub> = −(m + 1). Do A, B thuộc đường thẳng y = x + m (hệ số góc 1) nên AB<sup>2</sup> = 2[(x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 4x<sub>1</sub>x<sub>2</sub>] = 2[(3 − m)<sup>2</sup> + 4(m + 1)] = 2(m<sup>2</sup> − 2m + 13) = 2[(m − 1)<sup>2</sup> + 12] ≥ 24. Dấu bằng xảy ra khi m = 1."
        }
      ]
    },
    {
      "unitId": "U2-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Xác suất có điều kiện, Xác suất toàn phần & Bayes",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Một nhà máy linh kiện điện tử có hai dây chuyền sản xuất chip cảm biến: Dây chuyền I sản xuất 60% tổng sản lượng với tỷ lệ chip lỗi là 2%; Dây chuyền II sản xuất 40% tổng sản lượng còn lại với tỷ lệ chip lỗi là 5%. Sản phẩm của hai dây chuyền được nhập chung vào một kho lớn.</p>",
      "questions": [
        {
          "id": "VACT27-P2-082",
          "number": 82,
          "difficulty": 2,
          "prompt": "Lấy độc lập 1 chip từ Dây chuyền I và 1 chip từ Dây chuyền II. Xác suất để cả hai chip lấy ra đều đạt chuẩn (không bị lỗi) bằng:",
          "options": [
            "0,930.",
            "0,931.",
            "0,940.",
            "0,968."
          ],
          "answer": 1,
          "explanation": "Xác suất đạt chuẩn của Dây chuyền I là 1 − 0,02 = 0,98; của Dây chuyền II là 1 − 0,05 = 0,95. Do hai lần chọn độc lập: P = 0,98 × 0,95 = 0,931."
        },
        {
          "id": "VACT27-P2-083",
          "number": 83,
          "difficulty": 2,
          "prompt": "Chọn ngẫu nhiên 1 chip từ kho chung của nhà máy. Xác suất để chip được chọn là chip lỗi bằng:",
          "options": [
            "0,028.",
            "0,032.",
            "0,035.",
            "0,070."
          ],
          "answer": 1,
          "explanation": "Theo công thức xác suất toàn phần: P(Lỗi) = 0,6 × 0,02 + 0,4 × 0,05 = 0,012 + 0,020 = 0,032 (tức 3,2%)."
        },
        {
          "id": "VACT27-P2-084",
          "number": 84,
          "difficulty": 3,
          "prompt": "Biết rằng chip vừa chọn ngẫu nhiên từ kho chung bị lỗi. Xác suất để chip lỗi đó do Dây chuyền II sản xuất bằng:",
          "options": [
            "3/8.",
            "1/2.",
            "5/8.",
            "3/5."
          ],
          "answer": 2,
          "explanation": "Theo công thức Bayes: P(Dây chuyền II | Lỗi) = (0,4 × 0,05) / 0,032 = 0,020 / 0,032 = 20/32 = 5/8."
        }
      ]
    },
    {
      "unitId": "U2-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Đường thẳng & Đường tròn",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Trong mặt phẳng tọa độ Oxy, cho đường thẳng (d): 3x − 4y + 12 = 0 cắt trục hoành Ox tại điểm A và cắt trục tung Oy tại điểm B.</p>",
      "questions": [
        {
          "id": "VACT27-P2-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Khoảng cách từ gốc tọa độ O(0; 0) đến đường thẳng (d) bằng:",
          "options": [
            "2,0.",
            "2,4.",
            "3,0.",
            "4,0."
          ],
          "answer": 1,
          "explanation": "d(O, (d)) = |3·0 − 4·0 + 12| / √(3<sup>2</sup> + (−4)<sup>2</sup>) = 12 / 5 = 2,4."
        },
        {
          "id": "VACT27-P2-086",
          "number": 86,
          "difficulty": 1,
          "prompt": "Diện tích tam giác OAB bằng:",
          "options": [
            "4.",
            "6.",
            "10.",
            "12."
          ],
          "answer": 1,
          "explanation": "Giao điểm với Ox (cho y = 0): A(−4; 0) ⇒ OA = 4. Giao điểm với Oy (cho x = 0): B(0; 3) ⇒ OB = 3. Tam giác OAB vuông tại O nên S = (1/2)·OA·OB = (1/2)·4·3 = 6."
        },
        {
          "id": "VACT27-P2-087",
          "number": 87,
          "difficulty": 2,
          "prompt": "Phương trình đường tròn ngoại tiếp tam giác OAB là:",
          "options": [
            "x<sup>2</sup> + y<sup>2</sup> + 4x − 3y = 0.",
            "x<sup>2</sup> + y<sup>2</sup> − 4x + 3y = 0.",
            "x<sup>2</sup> + y<sup>2</sup> + 4x + 3y = 0.",
            "x<sup>2</sup> + y<sup>2</sup> − 4x − 3y = 0."
          ],
          "answer": 0,
          "explanation": "Tam giác OAB vuông tại O nên đường tròn ngoại tiếp có đường kính AB, tâm là trung điểm I(−2; 3/2) và bán kính R = AB/2 = 5/2. Phương trình: (x + 2)<sup>2</sup> + (y − 3/2)<sup>2</sup> = 25/4 ⇔ x<sup>2</sup> + y<sup>2</sup> + 4x − 3y = 0."
        }
      ]
    },
    {
      "unitId": "U2-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Lăng trụ đứng",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho hình lăng trụ đứng ABC.A'B'C' có đáy ABC là tam giác vuông tại A với AB = a, AC = a√3. Chiều cao của lăng trụ là AA' = a√3.</p>",
      "questions": [
        {
          "id": "VACT27-P2-088",
          "number": 88,
          "difficulty": 2,
          "prompt": "Thể tích của khối lăng trụ ABC.A'B'C' bằng:",
          "options": [
            "(a<sup>3</sup>√3) / 2.",
            "a<sup>3</sup> / 2.",
            "3a<sup>3</sup> / 2.",
            "3a<sup>3</sup>."
          ],
          "answer": 2,
          "explanation": "Diện tích đáy S<sub>ABC</sub> = (1/2)·AB·AC = (a<sup>2</sup>√3)/2. Thể tích khối lăng trụ V = S<sub>ABC</sub> · AA' = [(a<sup>2</sup>√3)/2] · a√3 = 3a<sup>3</sup>/2."
        },
        {
          "id": "VACT27-P2-089",
          "number": 89,
          "difficulty": 2,
          "prompt": "Góc giữa đường thẳng A'C và mặt phẳng đáy (ABC) bằng:",
          "options": [
            "30°.",
            "60°.",
            "45°.",
            "90°."
          ],
          "answer": 2,
          "explanation": "Vì AA' ⊥ (ABC) nên hình chiếu vuông góc của A'C lên (ABC) là AC ⇒ góc giữa A'C và (ABC) là góc A'CA. Ta có tan(A'CA) = AA' / AC = (a√3) / (a√3) = 1 ⇒ góc bằng 45°."
        },
        {
          "id": "VACT27-P2-090",
          "number": 90,
          "difficulty": 3,
          "prompt": "Khoảng cách giữa hai đường thẳng chéo nhau AA' và BC bằng:",
          "options": [
            "(a√3) / 2.",
            "a / 2.",
            "(a√3) / 4.",
            "a."
          ],
          "answer": 0,
          "explanation": "Gọi H là hình chiếu vuông góc của A lên BC. Vì AA' ⊥ (ABC) nên AA' ⊥ AH; đồng thời AH ⊥ BC ⇒ AH là đoạn vuông góc chung của AA' và BC. Trong tam giác ABC vuông tại A: BC = √(a<sup>2</sup> + 3a<sup>2</sup>) = 2a ⇒ AH = (AB·AC) / BC = (a·a√3)/(2a) = (a√3)/2."
        }
      ]
    },
    {
      "unitId": "U2-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Ghép cặp đối tượng (Matching)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Trong một kỳ thi học sinh giỏi cấp trường, bốn bạn <strong>An, Bình, Chi, Dũng</strong> dự thi bốn môn khác nhau (<strong>Toán, Vật lí, Hóa học, Sinh học</strong>) tại bốn phòng thi khác nhau (<strong>P1, P2, P3, P4</strong>). Biết các thông tin sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>An</strong> dự thi môn Toán hoặc môn Hóa học.</li><li>Bạn thi môn <strong>Vật lí</strong> ngồi ở phòng <strong>P2</strong>.</li><li><strong>Bình</strong> ngồi ở phòng <strong>P1</strong>.</li><li><strong>Chi</strong> không thi môn Vật lí và không ngồi ở phòng <strong>P4</strong>.</li><li>Bạn thi môn <strong>Hóa học</strong> ngồi ở phòng <strong>P3</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P2-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Ai là người dự thi môn <strong>Vật lí</strong> tại phòng P2?",
          "options": [
            "An.",
            "Bình.",
            "Chi.",
            "Dũng."
          ],
          "answer": 3,
          "explanation": "An chỉ thi Toán hoặc Hóa (không thi Lí); Bình ở phòng P1 (khác P2 nên không thi Lí); Chi không thi Lí. Bằng phương pháp loại trừ, chỉ còn Dũng dự thi môn Vật lí ở phòng P2."
        },
        {
          "id": "VACT27-P2-092",
          "number": 92,
          "difficulty": 2,
          "prompt": "<strong>Chi</strong> dự thi môn nào và ở phòng nào?",
          "options": [
            "Môn Toán, phòng P3.",
            "Môn Hóa học, phòng P4.",
            "Môn Sinh học, phòng P3.",
            "Môn Hóa học, phòng P3."
          ],
          "answer": 3,
          "explanation": "Đã có Bình ở P1 và Dũng ở P2, nên hai phòng P3, P4 thuộc về An và Chi. Vì Chi không ngồi phòng P4 ⇒ Chi ở phòng P3 (và An ở phòng P4). Mà phòng P3 thi môn Hóa học ⇒ Chi thi Hóa học ở phòng P3."
        },
        {
          "id": "VACT27-P2-093",
          "number": 93,
          "difficulty": 2,
          "prompt": "Phát biểu nào sau đây <strong>đúng</strong> về hai bạn còn lại?",
          "options": [
            "An thi môn Toán ở phòng P4 và Bình thi môn Sinh học ở phòng P1.",
            "An thi môn Sinh học ở phòng P4 và Bình thi môn Toán ở phòng P1.",
            "An thi môn Toán ở phòng P3 và Bình thi môn Sinh học ở phòng P1.",
            "An thi môn Hóa học ở phòng P4 và Bình thi môn Toán ở phòng P1."
          ],
          "answer": 0,
          "explanation": "Vì Chi đã thi Hóa học ở P3 nên theo điều kiện 1, An bắt buộc thi môn Toán ở phòng P4. Môn cuối cùng còn lại (Sinh học) thuộc về Bình ở phòng P1."
        }
      ]
    },
    {
      "unitId": "U2-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Lập lịch 6 ngày có ràng buộc",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Một học sinh lên kế hoạch ôn tập đúng 6 môn học khác nhau trong 6 ngày từ <strong>Thứ 2 (ngày 1)</strong> đến <strong>Thứ 7 (ngày 6)</strong>, mỗi ngày ôn đúng 1 môn: <strong>Toán (M), Vật lí (P), Hóa học (C), Sinh học (B), Tiếng Anh (E)</strong> và <strong>Ngữ văn (V)</strong>. Lịch ôn tuân thủ các nguyên tắc sau:</p><ul class='list-disc pl-5 space-y-1'><li>Môn <strong>Toán (M)</strong> phải ôn trước môn <strong>Vật lí (P)</strong>.</li><li>Môn <strong>Hóa học (C)</strong> phải ôn ngay liền sau ngày ôn môn <strong>Tiếng Anh (E)</strong> (tức cặp E–C liên tiếp).</li><li>Môn <strong>Hóa học (C)</strong> phải ôn trước môn <strong>Vật lí (P)</strong>.</li><li>Môn <strong>Ngữ văn (V)</strong> chỉ có thể xếp vào <strong>Thứ 2 (ngày 1)</strong> hoặc <strong>Thứ 5 (ngày 4)</strong>.</li><li>Môn <strong>Sinh học (B)</strong> chỉ có thể xếp vào <strong>Thứ 3 (ngày 2)</strong> hoặc <strong>Thứ 6 (ngày 5)</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P2-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Lịch ôn tập nào sau đây (từ Thứ 2 đến Thứ 7) là <strong>hợp lệ</strong>?",
          "options": [
            "V – B – E – C – M – P.",
            "V – E – C – B – M – P.",
            "M – E – C – V – P – B.",
            "E – C – M – B – V – P."
          ],
          "answer": 0,
          "explanation": "Kiểm tra các phương án: B sai vì B ở ngày 4 (chỉ được ngày 2 hoặc 5); C sai vì B ở ngày 6; D sai vì B ở ngày 4 và V ở ngày 5. Chỉ phương án A (V=1, B=2, E=3, C=4, M=5, P=6) thỏa mãn toàn bộ 5 nguyên tắc."
        },
        {
          "id": "VACT27-P2-095",
          "number": 95,
          "difficulty": 3,
          "prompt": "Trong <strong>mọi</strong> lịch ôn tập hợp lệ, môn nào sau đây <strong>bắt buộc</strong> phải được xếp vào Thứ 7 (ngày 6)?",
          "options": [
            "Toán (M).",
            "Vật lí (P).",
            "Sinh học (B).",
            "Hóa học (C)."
          ],
          "answer": 1,
          "explanation": "Bắt buộc có 3 môn đứng trước P là M, E và C (vì M < P và E ngay trước C < P). Do V chỉ ở ngày 1 hoặc 4 và B chỉ ở ngày 2 hoặc 5, nếu P đứng ở ngày 5 thì B phải ở ngày 2 và V ở ngày 1, khi đó trước P chỉ còn lại 2 ô trống (ngày 3, 4), không thể chứa đủ 3 môn M, E, C. Vì vậy P bắt buộc phải ở Thứ 7 (ngày 6)."
        },
        {
          "id": "VACT27-P2-096",
          "number": 96,
          "difficulty": 3,
          "prompt": "Nếu môn <strong>Sinh học (B)</strong> được xếp vào Thứ 3 (ngày 2) thì có đúng bao nhiêu cách xếp lịch ôn tập hợp lệ?",
          "options": [
            "1 cách.",
            "2 cách.",
            "3 cách.",
            "4 cách."
          ],
          "answer": 1,
          "explanation": "Khi B ở ngày 2 và P chắc chắn ở ngày 6: nếu V ở ngày 4 thì ngày 1 và ngày 3 bị tách rời, chỉ còn 1 ô ở ngày 5 nên không thể xếp cặp liên tiếp E–C (vô lý). Do đó V bắt buộc ở ngày 1. Ba ngày liên tiếp còn lại {3, 4, 5} chứa M và cặp E–C, có đúng 2 cách xếp: (M, E, C) hoặc (E, C, M). Vậy có đúng 2 lịch hợp lệ."
        }
      ]
    },
    {
      "unitId": "U2-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Cơ cấu và tốc độ tăng trưởng xuất khẩu",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Bảng số liệu dưới đây thống kê kim ngạch xuất khẩu (đơn vị: tỉ USD) của 4 nhóm nông sản chủ lực của một quốc gia trong năm 2021 và năm 2025:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng kim ngạch xuất khẩu (tỉ USD) của 4 nhóm nông sản chủ lực năm 2021 và năm 2025</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Nhóm nông sản</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Năm 2021 (tỉ USD)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Năm 2025 (tỉ USD)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Cà phê</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">3,0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">5,4</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Gạo</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">3,5</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">6,0</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Rau quả</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">3,6</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">7,2</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Hạt điều</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">3,9</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">5,4</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P2-097",
          "number": 97,
          "difficulty": 2,
          "prompt": "Trong giai đoạn 2021–2025, nhóm nông sản nào có <strong>tốc độ tăng trưởng phần trăm (%)</strong> kim ngạch xuất khẩu cao nhất?",
          "options": [
            "Cà phê.",
            "Gạo.",
            "Rau quả.",
            "Hạt điều."
          ],
          "answer": 2,
          "explanation": "Tính tỷ lệ tăng từng nhóm: Cà phê (5,4 − 3,0)/3,0 = +80,0%; Gạo (6,0 − 3,5)/3,5 ≈ +71,4%; Rau quả (7,2 − 3,6)/3,6 = +100,0%; Hạt điều (5,4 − 3,9)/3,9 ≈ +38,5%. Cao nhất là Rau quả (+100%)."
        },
        {
          "id": "VACT27-P2-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "Năm 2025, kim ngạch xuất khẩu nhóm <strong>Rau quả</strong> chiếm tỷ trọng bao nhiêu phần trăm trong tổng kim ngạch của cả 4 nhóm nông sản trên?",
          "options": [
            "25,0%.",
            "28,5%.",
            "30,0%.",
            "32,5%."
          ],
          "answer": 2,
          "explanation": "Tổng kim ngạch 4 nhóm năm 2025 = 5,4 + 6,0 + 7,2 + 5,4 = 24,0 tỉ USD. Tỷ trọng nhóm Rau quả = 7,2 / 24,0 × 100% = 30,0%."
        },
        {
          "id": "VACT27-P2-099",
          "number": 99,
          "difficulty": 2,
          "prompt": "Giả sử năm 2026 so với năm 2025, kim ngạch xuất khẩu Gạo tăng 15% và kim ngạch xuất khẩu Cà phê tăng 10%. Tổng kim ngạch xuất khẩu của hai nhóm Gạo và Cà phê trong năm 2026 đạt:",
          "options": [
            "12,54 tỉ USD.",
            "12,84 tỉ USD.",
            "13,11 tỉ USD.",
            "13,40 tỉ USD."
          ],
          "answer": 1,
          "explanation": "Kim ngạch Gạo năm 2026 = 6,0 × 1,15 = 6,90 tỉ USD; Cà phê năm 2026 = 5,4 × 1,10 = 5,94 tỉ USD. Tổng hai nhóm = 6,90 + 5,94 = 12,84 tỉ USD."
        }
      ]
    },
    {
      "unitId": "U2-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Tứ phân vị mẫu ghép nhóm",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Kết quả điểm thi thử V-ACT (thang 1.200 điểm) của 160 học sinh lớp 12 tại một trường THPT được thống kê trong bảng ghép nhóm sau:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng phân bố điểm thi thử V-ACT (thang 1.200 điểm) của 160 thí sinh</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Khoảng điểm</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Số thí sinh (tần số f)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[400; 550)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">16</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[550; 700)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">48</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[700; 850)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">46</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[850; 1000)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">40</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[1000; 1150)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">10</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P2-100",
          "number": 100,
          "difficulty": 2,
          "prompt": "Tứ phân vị thứ nhất Q<sub>1</sub> của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "600,0 điểm.",
            "625,0 điểm.",
            "650,0 điểm.",
            "675,0 điểm."
          ],
          "answer": 1,
          "explanation": "Cỡ mẫu N = 160 ⇒ vị trí Q<sub>1</sub> là N/4 = 40. Tần số tích lũy: 16, 64, 110, 150, 160 ⇒ Q<sub>1</sub> thuộc nhóm [550; 700). Áp dụng công thức: Q<sub>1</sub> = 550 + [(40 − 16) / 48] × 150 = 550 + 0,5 × 150 = 625,0 điểm."
        },
        {
          "id": "VACT27-P2-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Tứ phân vị thứ ba Q<sub>3</sub> của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "875,0 điểm.",
            "887,5 điểm.",
            "900,0 điểm.",
            "912,5 điểm."
          ],
          "answer": 1,
          "explanation": "Vị trí Q<sub>3</sub> là 3N/4 = 120. Vì 110 < 120 ≤ 150 nên Q<sub>3</sub> thuộc nhóm [850; 1000). Áp dụng công thức: Q<sub>3</sub> = 850 + [(120 − 110) / 40] × 150 = 850 + 0,25 × 150 = 887,5 điểm."
        },
        {
          "id": "VACT27-P2-102",
          "number": 102,
          "difficulty": 2,
          "prompt": "Khoảng tứ phân vị Δ<sub>Q</sub> = Q<sub>3</sub> − Q<sub>1</sub> của bảng điểm trên bằng:",
          "options": [
            "250,0 điểm.",
            "262,5 điểm.",
            "275,0 điểm.",
            "300,0 điểm."
          ],
          "answer": 1,
          "explanation": "Khoảng tứ phân vị Δ<sub>Q</sub> = Q<sub>3</sub> − Q<sub>1</sub> = 887,5 − 625,0 = 262,5 điểm (đo độ phân tán của 50% số liệu ở giữa phổ điểm)."
        }
      ]
    },
    {
      "unitId": "U2-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Pin điện hóa Galvani)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Pin điện hóa Galvani chuyển hóa trực tiếp năng lượng của phản ứng oxi hóa – khử tự diễn biến thành điện năng. Một pin Galvani chuẩn gồm hai bán pin nối với nhau bằng cầu muối và mạch ngoài. Ở điều kiện chuẩn (25°C, nồng độ ion 1 M), cặp oxi hóa – khử có thế điện cực chuẩn E° nhỏ hơn đóng vai trò là <strong>cực âm (anode)</strong> — nơi xảy ra quá trình oxi hóa (nhường electron); cặp có thế điện cực chuẩn E° lớn hơn đóng vai trò là <strong>cực dương (cathode)</strong> — nơi xảy ra quá trình khử (nhận electron). Sức điện động chuẩn của pin được tính bằng công thức: <strong>E°<sub>pin</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub></strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng thế điện cực chuẩn E° (V) của một số cặp oxi hóa – khử ở 25°C</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Cặp oxi hóa – khử</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Zn²⁺/Zn</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Fe²⁺/Fe</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Cu²⁺/Cu</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Ag⁺/Ag</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Thế điện cực chuẩn E° (V)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">−0,76</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">−0,44</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">+0,34</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">+0,80</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P2-103",
          "number": 103,
          "difficulty": 1,
          "prompt": "Khi lắp đặt pin Galvani chuẩn Zn–Cu hoạt động bình thường, nhận xét nào sau đây là <strong>đúng</strong>?",
          "options": [
            "Thanh đồng (Cu) là cực âm (anode) và bị hòa tan dần theo thời gian.",
            "Electron di chuyển qua dây dẫn mạch ngoài từ điện cực Cu sang điện cực Zn.",
            "Thanh kẽm (Zn) là cực âm (anode), tại đó xảy ra quá trình oxi hóa Zn → Zn<sup>2+</sup> + 2e.",
            "Cầu muối có tác dụng dẫn trực tiếp dòng electron từ dung dịch này sang dung dịch kia."
          ],
          "answer": 2,
          "explanation": "Vì E°(Zn²⁺/Zn) = −0,76 V < E°(Cu²⁺/Cu) = +0,34 V nên Zn là anode (cực âm, bị oxi hóa nhường electron), Cu là cathode (cực dương). Electron chạy qua mạch ngoài từ Zn sang Cu; còn cầu muối dẫn ion để trung hòa điện tích hai dung dịch."
        },
        {
          "id": "VACT27-P2-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Sức điện động chuẩn E°<sub>pin</sub> của pin Galvani Zn–Cu và pin Galvani Fe–Ag lần lượt bằng:",
          "options": [
            "1,10 V và 1,24 V.",
            "0,42 V và 0,36 V.",
            "1,10 V và 0,36 V.",
            "1,24 V và 1,10 V."
          ],
          "answer": 0,
          "explanation": "E°<sub>pin(Zn–Cu)</sub> = (+0,34) − (−0,76) = 1,10 V; E°<sub>pin(Fe–Ag)</sub> = (+0,80) − (−0,44) = 1,24 V."
        },
        {
          "id": "VACT27-P2-105",
          "number": 105,
          "difficulty": 3,
          "prompt": "Từ 4 cặp oxi hóa – khử trong bảng trên, cặp điện cực nào kết hợp lại sẽ tạo ra pin Galvani có sức điện động chuẩn <strong>lớn nhất</strong>, và giá trị đó bằng bao nhiêu?",
          "options": [
            "Pin Fe–Ag, sức điện động 1,24 V.",
            "Pin Zn–Cu, sức điện động 1,10 V.",
            "Pin Zn–Ag, sức điện động 1,56 V.",
            "Pin Cu–Ag, sức điện động 0,46 V."
          ],
          "answer": 2,
          "explanation": "Để E°<sub>pin</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> đạt cực đại, chọn cặp có E° lớn nhất làm cathode (Ag⁺/Ag = +0,80 V) và nhỏ nhất làm anode (Zn²⁺/Zn = −0,76 V) ⇒ E°<sub>pin(max)</sub> = 0,80 − (−0,76) = 1,56 V."
        }
      ]
    },
    {
      "unitId": "U2-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Khí lí tưởng & Quá trình đẳng tích)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Trạng thái của một lượng khí lí tưởng xác định được mô tả bởi phương trình trạng thái Clapeyron: <strong>p · V = n · R · T</strong>, trong đó p là áp suất (Pa), V là thể tích (m<sup>3</sup>), n là số mol khí (mol), R = 8,31 J/(mol·K) là hằng số khí lí tưởng và T = t(°C) + 273 là nhiệt độ tuyệt đối (K). Khi đun nóng khí trong một bình thép kín có thể tích không đổi (quá trình đẳng tích), áp suất của khí tỉ lệ thuận với nhiệt độ tuyệt đối T (định luật Charles/Sắc-lơ).</p><p>Một bình chứa khí kín bằng thép có thể tích không đổi V = 0,02 m<sup>3</sup> (20 lít) chứa n = 2,0 mol khí nitơ (xem là khí lí tưởng) ở nhiệt độ ban đầu t<sub>1</sub> = 27°C. Người ta đặt bình khí trong buồng thử nghiệm nhiệt độ để nung nóng đẳng tích lên đến t<sub>2</sub> = 127°C. Biết van an toàn của bình được thiết kế tự động xả khí nếu áp suất bên trong vượt quá 400 kPa.</p>",
      "questions": [
        {
          "id": "VACT27-P2-106",
          "number": 106,
          "difficulty": 2,
          "prompt": "Áp suất ban đầu p<sub>1</sub> của lượng khí nitơ trong bình ở 27°C bằng:",
          "options": [
            "124,65 kPa.",
            "249,30 kPa.",
            "332,40 kPa.",
            "498,60 kPa."
          ],
          "answer": 1,
          "explanation": "Đổi nhiệt độ T<sub>1</sub> = 27 + 273 = 300 K. Áp dụng phương trình Clapeyron: p<sub>1</sub> = nRT<sub>1</sub> / V = (2,0 × 8,31 × 300) / 0,02 = 249.300 Pa = 249,30 kPa."
        },
        {
          "id": "VACT27-P2-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Khi nhiệt độ khí trong bình đạt t<sub>2</sub> = 127°C (coi sự dãn nở nhiệt của vỏ bình không đáng kể), áp suất khí p<sub>2</sub> trong bình bằng:",
          "options": [
            "299,16 kPa.",
            "332,40 kPa.",
            "373,95 kPa.",
            "415,50 kPa."
          ],
          "answer": 1,
          "explanation": "Đổi T<sub>2</sub> = 127 + 273 = 400 K. Vì là quá trình đẳng tích nên p<sub>2</sub> / T<sub>2</sub> = p<sub>1</sub> / T<sub>1</sub> ⇒ p<sub>2</sub> = 249,30 × (400 / 300) = 332,40 kPa (vẫn nhỏ hơn ngưỡng 400 kPa nên van an toàn chưa mở)."
        },
        {
          "id": "VACT27-P2-108",
          "number": 108,
          "difficulty": 3,
          "prompt": "Xét các nhận định sau về quá trình nung nóng đẳng tích lượng khí trên từ 27°C lên 127°C:<br>(1) Động năng tịnh tiến trung bình của các phân tử khí nitơ tăng lên khi nhiệt độ tăng.<br>(2) Ở 127°C, van an toàn của bình chưa kích hoạt xả khí.<br>(3) Trong quá trình đẳng tích, khối khí thực hiện công cơ học lớn lên vỏ bình thép.<br>(4) Áp suất khí tăng lên là do các phân tử khí chuyển động nhanh hơn, va chạm mạnh và thường xuyên hơn vào thành bình.<br>Các nhận định <strong>đúng</strong> là:",
          "options": [
            "(1), (2) và (4).",
            "(1) và (3).",
            "(2), (3) và (4).",
            "(1), (2), (3) và (4)."
          ],
          "answer": 0,
          "explanation": "(1) Đúng vì động năng tịnh tiến trung bình tỉ lệ thuận với T. (2) Đúng vì p<sub>2</sub> = 332,4 kPa < 400 kPa. (3) Sai vì thể tích không đổi (ΔV = 0) nên khí không thực hiện công (A = 0). (4) Đúng theo thuyết động học phân tử chất khí."
        }
      ]
    },
    {
      "unitId": "U2-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Di truyền quần thể Hardy–Weinberg)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Theo định luật Hardy–Weinberg, trong một quần thể ngẫu phối có kích thước lớn và không chịu tác động của các nhân tố tiến hóa (đột biến, chọn lọc tự nhiên, di – nhập gen, phiêu bạt di truyền), tần số các alen và thành phần kiểu gen duy trì ổn định qua các thế hệ theo hệ thức: <strong>p<sup>2</sup> AA + 2pq Aa + q<sup>2</sup> aa = 1</strong> (với p + q = 1, trong đó p là tần số alen trội A và q là tần số alen lặn a).</p><p>Khảo sát một quần thể người giả định gồm <strong>10.000 cá thể</strong> đang ở trạng thái cân bằng di truyền đối với một bệnh di truyền đơn gen do alen lặn <strong>a</strong> nằm trên nhiễm sắc thể thường quy định (alen trội <strong>A</strong> quy định kiểu hình bình thường hoàn toàn). Kết quả sàng lọc ghi nhận có đúng <strong>400 người</strong> biểu hiện bệnh (kiểu gen aa).</p>",
      "questions": [
        {
          "id": "VACT27-P2-109",
          "number": 109,
          "difficulty": 2,
          "prompt": "Tần số alen lặn <strong>a</strong> (q) và tần số alen trội <strong>A</strong> (p) trong quần thể trên lần lượt là:",
          "options": [
            "q = 0,20 và p = 0,80.",
            "q = 0,04 và p = 0,96.",
            "q = 0,40 và p = 0,60.",
            "q = 0,16 và p = 0,84."
          ],
          "answer": 0,
          "explanation": "Tỷ lệ người bị bệnh (aa) là q<sup>2</sup> = 400 / 10.000 = 0,04 ⇒ q = √0,04 = 0,20. Suy ra tần số alen trội p = 1 − q = 0,80."
        },
        {
          "id": "VACT27-P2-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Số người bình thường nhưng mang alen gây bệnh (thể dị hợp <strong>Aa</strong>) trong quần thể trên là:",
          "options": [
            "1.600 người.",
            "3.200 người.",
            "6.400 người.",
            "9.600 người."
          ],
          "answer": 1,
          "explanation": "Tỷ lệ thể dị hợp Aa = 2pq = 2 × 0,80 × 0,20 = 0,32 (32%). Số người mang kiểu gen Aa = 0,32 × 10.000 = 3.200 người."
        },
        {
          "id": "VACT27-P2-111",
          "number": 111,
          "difficulty": 3,
          "prompt": "Chọn ngẫu nhiên một người <strong>có kiểu hình bình thường</strong> trong quần thể trên. Xác suất để người đó mang alen gây bệnh (kiểu gen Aa) bằng:",
          "options": [
            "1/4.",
            "1/3.",
            "8/25.",
            "2/3."
          ],
          "answer": 1,
          "explanation": "Nhóm người bình thường gồm AA (p<sup>2</sup> = 0,64) và Aa (2pq = 0,32), tổng tỷ lệ = 0,96 (tức 9.600 người). Xác suất chọn đúng người dị hợp Aa trong số người bình thường = 0,32 / 0,96 = 1/3."
        }
      ]
    },
    {
      "unitId": "U2-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Xâm nhập mặn Đồng bằng sông Cửu Long)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Đồng bằng sông Cửu Long (ĐBSCL) là vựa lúa, cây ăn quả và thủy sản lớn nhất Việt Nam, nhưng cũng thuộc nhóm các đồng bằng châu thổ chịu ảnh hưởng nặng nề nhất của biến đổi khí hậu. Vào mùa khô (từ tháng 12 đến tháng 4 năm sau), tình trạng xâm nhập mặn theo các cửa sông lớn ngày càng diễn ra sớm hơn và tiến sâu vào nội đồng từ 50 đến 80 km, ảnh hưởng trực tiếp đến nguồn nước ngọt tưới tiêu và sinh hoạt của hàng triệu người dân.</p><p>Các nhà địa lí chỉ ra ba nguyên nhân cộng hưởng làm trầm trọng thêm hiện tượng này: (1) Mực nước biển dâng do biến đổi khí hậu toàn cầu kết hợp triều cường; (2) Lưu lượng nước ngọt và phù sa từ thượng nguồn sông Mê Kông đổ về giảm sút mạnh do hạn hán và hoạt động tích nước của hệ thống đập thủy điện thượng lưu; (3) Tình trạng khai thác nước ngầm quá mức và khai thác cát lòng sông làm sụt lún nền đất đồng bằng và hạ thấp lòng dẫn. Trước thực tế đó, chiến lược “thuận thiên” theo Nghị quyết 120/NQ-CP nhấn mạnh chuyển đổi cơ cấu sản xuất linh hoạt theo từng vùng sinh thái (ngọt, lợ, mặn) — như mô hình luân canh lúa – tôm ở vùng ven biển — thay vì chỉ xây đê ngăn mặn cứng nhắc bằng mọi giá.</p>",
      "questions": [
        {
          "id": "VACT27-P2-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Theo đoạn thông tin, hiện tượng xâm nhập mặn ở Đồng bằng sông Cửu Long diễn ra gay gắt nhất vào khoảng thời gian nào trong năm?",
          "options": [
            "Mùa mưa từ tháng 5 đến tháng 11.",
            "Diễn ra đồng đều với mức độ như nhau suốt 12 tháng.",
            "Chỉ xảy ra trong hai tuần cuối tháng 8 hằng năm.",
            "Mùa khô từ tháng 12 đến tháng 4 năm sau."
          ],
          "answer": 3,
          "explanation": "Đoạn 1 nêu rõ: 'Vào mùa khô (từ tháng 12 đến tháng 4 năm sau), tình trạng xâm nhập mặn theo các cửa sông lớn ngày càng diễn ra sớm hơn và tiến sâu vào nội đồng...'."
        },
        {
          "id": "VACT27-P2-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Hoạt động nào dưới đây của con người ngay tại nội vùng đồng bằng góp phần làm sụt lún nền đất và hạ thấp lòng dẫn, khiến nước mặn càng dễ tiến sâu?",
          "options": [
            "Phát triển mô hình luân canh lúa – tôm thích ứng độ mặn.",
            "Trồng rừng ngập mặn ven biển để bảo vệ bờ biển.",
            "Khai thác nước ngầm quá mức và khai thác cát lòng sông.",
            "Chuyển đổi giống lúa chịu mặn và tiết kiệm nước tưới."
          ],
          "answer": 2,
          "explanation": "Nguyên nhân thứ (3) trong đoạn 2 chỉ rõ: khai thác nước ngầm quá mức và khai thác cát lòng sông gây sụt lún nền đất đồng bằng và hạ thấp lòng dẫn."
        },
        {
          "id": "VACT27-P2-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Tinh thần cốt lõi của chiến lược <strong>“thuận thiên”</strong> đối với ĐBSCL được thể hiện qua giải pháp nào sau đây?",
          "options": [
            "Chuyển đổi cơ cấu sản xuất linh hoạt thích ứng với từng vùng sinh thái ngọt – lợ – mặn, như mô hình lúa – tôm.",
            "Bê tông hóa toàn bộ các cửa sông và chỉ trồng duy nhất một loại lúa nước ngọt ở mọi vùng.",
            "Di dời toàn bộ hoạt động sản xuất nông nghiệp và thủy sản ra khỏi vùng ĐBSCL.",
            "Tăng cường khai thác nước ngầm tầng sâu để rửa mặn trên diện rộng."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 khẳng định chiến lược 'thuận thiên' nhấn mạnh thích ứng linh hoạt theo ba vùng sinh thái (ngọt, lợ, mặn) — tiêu biểu là mô hình lúa – tôm — thay vì ngăn mặn cứng nhắc bằng mọi giá."
        }
      ]
    },
    {
      "unitId": "U2-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Công cuộc Đổi mới 1986)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Bước vào thập niên 1980, Việt Nam đối mặt với cuộc khủng hoảng kinh tế – xã hội trầm trọng: sản xuất nông nghiệp và công nghiệp đình trệ, hàng hóa tiêu dùng khan hiếm, lạm phát có thời điểm vượt mức ba con số, trong khi cơ chế quản lý tập trung quan liêu bao cấp bộc lộ nhiều bất cập. Trước yêu cầu cấp bách của thực tiễn đất nước và những biến động lớn của bối cảnh quốc tế, Đại hội đại biểu toàn quốc lần thứ VI của Đảng Cộng sản Việt Nam (tháng 12/1986) đã đề ra đường lối Đổi mới toàn diện, lấy <strong>đổi mới kinh tế làm trọng tâm</strong>.</p><p>Nội dung đột phá của đường lối Đổi mới về kinh tế là xóa bỏ cơ chế tập trung quan liêu bao cấp, chuyển sang phát triển nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lý của Nhà nước, đồng thời thực hiện chính sách mở cửa, đa phương hóa và đa dạng hóa quan hệ đối ngoại. Nhờ những quyết sách kịp thời như Khoán 10 trong nông nghiệp (1988), chỉ sau vài năm, từ một nước thiếu lương thực triền miên, Việt Nam không chỉ đáp ứng đủ nhu cầu trong nước mà từ năm 1989 đã trở thành quốc gia xuất khẩu gạo lớn trên thế giới, từng bước thoát khỏi khủng hoảng và hội nhập sâu rộng vào nền kinh tế khu vực, toàn cầu (gia nhập ASEAN năm 1995, gia nhập WTO năm 2007).</p>",
      "questions": [
        {
          "id": "VACT27-P2-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Đường lối Đổi mới toàn diện ở Việt Nam chính thức được khởi xướng tại sự kiện lịch sử nào?",
          "options": [
            "Đại hội đại biểu toàn quốc lần thứ IV (1976).",
            "Đại hội đại biểu toàn quốc lần thứ VI (tháng 12/1986).",
            "Sự kiện Việt Nam gia nhập ASEAN (1995).",
            "Sự kiện Việt Nam gia nhập Tổ chức Thương mại Thế giới WTO (2007)."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu rõ: Đại hội đại biểu toàn quốc lần thứ VI của Đảng Cộng sản Việt Nam (tháng 12/1986) là dấu mốc mở đầu công cuộc Đổi mới toàn diện."
        },
        {
          "id": "VACT27-P2-116",
          "number": 116,
          "difficulty": 2,
          "prompt": "Trọng tâm và bước đột phá căn bản nhất trong giai đoạn đầu công cuộc Đổi mới (từ 1986) là gì?",
          "options": [
            "Đổi mới kinh tế: xóa bỏ cơ chế bao cấp, phát triển kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lý của Nhà nước.",
            "Duy trì nền kinh tế khép kín, chỉ tập trung ưu tiên phát triển công nghiệp nặng quy mô lớn.",
            "Xóa bỏ hoàn toàn vai trò điều tiết của Nhà nước trong mọi lĩnh vực kinh tế – xã hội.",
            "Chỉ tập trung cải cách hành chính mà giữ nguyên cơ chế kế hoạch hóa tập trung."
          ],
          "answer": 0,
          "explanation": "Đổi mới được triển khai toàn diện nhưng lấy đổi mới kinh tế làm trọng tâm, đột phá bằng việc xóa bỏ cơ chế bao cấp, chuyển sang kinh tế thị trường nhiều thành phần có sự quản lý của Nhà nước."
        },
        {
          "id": "VACT27-P2-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Thành tựu nổi bật sớm nhất chứng minh hiệu quả trực tiếp của chính sách Đổi mới trong lĩnh vực nông nghiệp (như Khoán 10 năm 1988) là gì?",
          "options": [
            "Việt Nam hoàn thành công nghiệp hóa hiện đại hóa ngay trong năm 1989.",
            "Từ một nước thiếu lương thực triền miên, Việt Nam đã đảm bảo an ninh lương thực và bắt đầu xuất khẩu gạo từ năm 1989.",
            "Tỷ trọng lao động nông nghiệp giảm ngay xuống dưới 10% vào cuối thập niên 1980.",
            "Việt Nam chính thức gia nhập WTO ngay sau khi thực hiện Khoán 10."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 chỉ rõ kết quả trực tiếp của đổi mới cơ chế quản lý nông nghiệp (Khoán 10): Việt Nam thoát cảnh thiếu ăn và vươn lên xuất khẩu gạo từ năm 1989."
        }
      ]
    },
    {
      "unitId": "U2-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Lao động & An sinh)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Anh Tuấn ký hợp đồng lao động xác định thời hạn 24 tháng với Công ty TNHH Minh Phát cho vị trí nhân viên kỹ thuật vận hành, mức lương 14 triệu đồng/tháng và thời giờ làm việc 8 giờ/ngày từ thứ Hai đến thứ Sáu. Theo hợp đồng và quy định của Bộ luật Lao động, công ty có trách nhiệm đóng đầy đủ bảo hiểm xã hội bắt buộc, bảo hiểm y tế và bảo hiểm thất nghiệp cho anh Tuấn theo tỷ lệ luật định.</p><p>Sau 8 tháng làm việc, do phát sinh đơn hàng gấp vào dịp cuối tuần, quản lý phân xưởng yêu cầu anh Tuấn làm thêm vào ngày Chủ nhật nhưng không có sự đồng ý trước của anh và thông báo sẽ trả mức lương bằng đúng ngày làm việc bình thường (100%). Khi anh Tuấn trao đổi đề nghị được thỏa thuận rõ ràng và hưởng tiền lương làm thêm giờ đúng quy định pháp luật, phía công ty đã tiếp thu, thỏa thuận lại bằng văn bản và thanh toán mức lương làm thêm ngày nghỉ hằng tuần tối thiểu bằng 200% đơn giá tiền lương ngày thường.</p>",
      "questions": [
        {
          "id": "VACT27-P2-118",
          "number": 118,
          "difficulty": 2,
          "prompt": "Trong tình huống trên, yêu cầu ban đầu của quản lý phân xưởng (buộc làm thêm ngày Chủ nhật không cần đồng ý và chỉ trả 100% lương) đã vi phạm nguyên tắc nào của pháp luật lao động?",
          "options": [
            "Làm thêm giờ phải được sự đồng ý của người lao động (trừ trường hợp đặc biệt theo luật định) và phải được trả lương làm thêm giờ cao hơn ngày thường.",
            "Người lao động không bao giờ được phép làm việc vào ngày Chủ nhật trong bất kỳ hoàn cảnh nào.",
            "Doanh nghiệp có toàn quyền ép buộc người lao động làm thêm giờ miễn là có thông báo miệng.",
            "Hợp đồng xác định thời hạn 24 tháng không áp dụng quy định về tiền lương làm thêm giờ."
          ],
          "answer": 0,
          "explanation": "Theo Bộ luật Lao động, làm thêm giờ thông thường phải dựa trên sự đồng ý của người lao động và mức lương làm thêm vào ngày nghỉ hằng tuần ít nhất bằng 200% so với ngày làm việc bình thường."
        },
        {
          "id": "VACT27-P2-119",
          "number": 119,
          "difficulty": 1,
          "prompt": "Việc Công ty TNHH Minh Phát đóng đầy đủ bảo hiểm xã hội bắt buộc, bảo hiểm y tế và bảo hiểm thất nghiệp cho anh Tuấn có ý nghĩa chủ yếu gì?",
          "options": [
            "Là khoản phúc lợi hoàn toàn tự nguyện, công ty có thể cắt bỏ bất cứ lúc nào.",
            "Thực hiện nghĩa vụ pháp lý của người sử dụng lao động, đồng thời đảm bảo quyền an sinh xã hội cho người lao động khi ốm đau, thai sản, mất việc hoặc về hưu.",
            "Thay thế hoàn toàn nghĩa vụ trả lương hằng tháng cho anh Tuấn.",
            "Chỉ có lợi cho doanh nghiệp, không mang lại quyền lợi trực tiếp nào cho người lao động."
          ],
          "answer": 1,
          "explanation": "Đóng BHXH bắt buộc, BHYT, BHTN là nghĩa vụ bắt buộc theo pháp luật đối với hợp đồng lao động đủ điều kiện, giúp xây dựng lưới an sinh bảo vệ người lao động trước rủi ro nghề nghiệp, sức khỏe và tuổi già."
        },
        {
          "id": "VACT27-P2-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Cách ứng xử của anh Tuấn và phía công ty ở cuối tình huống (trao đổi thẳng thắn trên cơ sở luật định, thỏa thuận lại bằng văn bản và trả tối thiểu 200% lương ngày nghỉ hằng tuần) phản ánh nguyên tắc nào trong quan hệ lao động?",
          "options": [
            "Nguyên tắc đơn phương chấm dứt hợp đồng không cần báo trước.",
            "Nguyên tắc đối thoại, thương lượng thiện chí, tôn trọng quyền và lợi ích hợp pháp của các bên theo pháp luật.",
            "Nguyên tắc doanh nghiệp áp đặt điều kiện lao động theo ý chí chủ quan.",
            "Nguyên tắc người lao động tự ý bỏ việc ngay khi có bất đồng."
          ],
          "answer": 1,
          "explanation": "Đối thoại xây dựng, thương lượng bình đẳng và tuân thủ chuẩn mực pháp luật lao động là nền tảng giải quyết hài hòa tranh chấp, bảo vệ lợi ích chính đáng của cả người lao động lẫn doanh nghiệp."
        }
      ]
    }
  ]
};

  global.VACT_QUESTION_PACKS = global.VACT_QUESTION_PACKS || [];
  if (!global.VACT_QUESTION_PACKS.some(function (p) { return p && p.packId === PACK_02.packId; })) {
    global.VACT_QUESTION_PACKS.push(PACK_02);
  }
  global.VACT_QUESTION_PACK_02 = PACK_02;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PACK_02;
  }
})(typeof window !== "undefined" ? window : globalThis);
