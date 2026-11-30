/*
 * V-ACT 2027 — Verified Question Pack 06 (120 câu mới hoàn toàn, chuẩn phân hóa cao + biểu đồ SVG)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 30 Tiếng Việt + 30 Tiếng Anh + 30 Toán + 12 Logic/Số liệu (có biểu đồ miền SVG & bảng ô trống) + 18 Suy luận KH.
 * Tự động đăng ký vào window.VACT_QUESTION_PACKS để ghép kho Multi-Pack (nâng tổng kho lên 720 câu / 6 bộ gốc độc lập).
 */
(function (global) {
  "use strict";

  const PACK_06 = {
  "packId": "pack-06",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank — Pack 06 (120 câu mới chuẩn phân hóa & biểu đồ SVG)",
    "version": "2.5.0",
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
      "level1_nhanBiet": 22,
      "level2_thongHieu": 76,
      "level3_vanDung": 22,
      "level4_vanDungCao": 0
    },
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "U6-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ Đường luật - Luật thơ và Niêm trong thất ngôn tứ tuyệt",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-001",
          "number": 1,
          "difficulty": 3,
          "prompt": "Đọc nguyên tác phiên âm Hán – Việt bài thơ <em>Thiên Trường vãn vọng</em> của Trần Nhân Tông:<br><em>(1) Thôn hậu thôn tiền đạm tự yên,<br>(2) Bán vô bán hữu tịch dương biên.<br>(3) Mục đồng địch lí ngưu quy tận,<br>(4) Bạch lộ song song phi hạ điền.</em><br>Xác định <strong>luật thơ, vần thơ</strong> và <strong>quy tắc niêm</strong> đúng của bài thơ thất ngôn tứ tuyệt trên:",
          "options": [
            "Luật trắc, vần bằng; câu (1) niêm với câu (4), câu (2) niêm với câu (3).",
            "Luật bằng, vần bằng; câu (1) niêm với câu (2), câu (3) niêm với câu (4).",
            "Luật trắc, vần trắc; câu (1) niêm với câu (3), câu (2) niêm với câu (4).",
            "Luật bằng, vần trắc; cả bốn câu đều không niêm với nhau."
          ],
          "answer": 0,
          "explanation": "Chữ thứ 2 câu (1) là 'hậu' (thanh trắc) ⇒ luật trắc; các chữ gieo vần cuối câu (1), (2), (4) là 'yên – biên – điền' (thanh bằng) ⇒ vần bằng. Xét thanh điệu chữ thứ 2: câu (1) 'hậu' (T) cùng thanh câu (4) 'lộ' (T); câu (2) 'vô' (B) cùng thanh câu (3) 'đồng' (B) ⇒ (1) niêm với (4), (2) niêm với (3)."
        }
      ]
    },
    {
      "unitId": "U6-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Kịch lịch sử - Vũ Như Tô (Nguyễn Huy Tưởng)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Trong vở bi kịch lịch sử <em>Vũ Như Tô</em> của Nguyễn Huy Tưởng, mâu thuẫn bi kịch sâu sắc nhất đẩy kiến trúc sư Vũ Như Tô tới kết cục bị chính dân chúng thiêu hủy Cửu Trùng Đài là gì?",
          "options": [
            "Mâu thuẫn học thuật giữa phong cách kiến trúc phương Đông và phong cách kiến trúc phương Tây.",
            "Mâu thuẫn về tiền công xây dựng giữa Vũ Như Tô và nhóm thợ mộc đứng đầu trong xưởng.",
            "Mâu thuẫn tình cảm tay ba giữa Vũ Như Tô, cung nữ Đan Thiềm và hôn quân Lê Tương Dực.",
            "Mâu thuẫn giữa khát vọng sáng tạo nghệ thuật thuần túy cao siêu của người nghệ sĩ với lợi ích thiết thực và nỗi thống khổ lầm than của nhân dân lao động."
          ],
          "answer": 3,
          "explanation": "Vũ Như Tô mang hoài bão xây tòa đài muôn thuở làm rạng danh đất nước, nhưng lại mượn tay hôn quân bạo ngược vắt kiệt mồ hôi xương máu của dân; cái Đẹp tách rời nhân dân trở thành bi kịch nghiệt ngã."
        }
      ]
    },
    {
      "unitId": "U6-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Phương ngữ Nam Bộ trong văn xuôi (Đoàn Giỏi)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Đọc đoạn đối thoại trích từ tiểu thuyết <em>Đất rừng phương Nam</em> (Đoàn Giỏi):<br><em>“– Tía ơi! Con thấy một bầy ong mật đóng kèo trên nhánh tràm kia kìa!<br>– Ừ, để tía coi chừng hướng gió rồi hai cha con mình gác kèo, mơi mốt quay lại lấy mật nghe con.”</em><br>Việc nhà văn sử dụng các từ ngữ phương ngữ Nam Bộ (<em>tía, coi chừng, mơi mốt, nghe</em>) <strong>không</strong> nhằm đạt hiệu quả nghệ thuật nào sau đây?",
          "options": [
            "Tạo không khí chân thực, gần gũi và đậm đà bản sắc văn hóa vùng sông nước rừng U Minh.",
            "Thể hiện tình cảm cha con mộc mạc, ấm áp, tự nhiên trong giao tiếp đời thường.",
            "Tạo sắc thái mỉa mai, châm biếm sự lạc hậu trong lối sống của người dân phương Nam.",
            "Góp phần cá thể hóa lời ăn tiếng nói và làm sinh động tính cách nhân vật."
          ],
          "answer": 2,
          "explanation": "Phương ngữ Nam Bộ trong 'Đất rừng phương Nam' mang giá trị tái hiện bản sắc địa phương, tăng độ chân thực và làm nổi bật tình cảm chân chất, ấm áp của con người phương Nam — hoàn toàn không mang sắc thái mỉa mai, châm biếm."
        }
      ]
    },
    {
      "unitId": "U6-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian dân tộc thiểu số - Sử thi Đẻ đất đẻ nước",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Sử thi <em>Đẻ đất đẻ nước</em> của dân tộc Mường mang giá trị văn hóa – lịch sử tiêu biểu nào sau đây?",
          "options": [
            "Là tập thơ trữ tình cá nhân viết theo thể thất ngôn bát cú Đường luật nghiêm ngặt.",
            "Ghi chép biên niên sử chi tiết các triều đại phong kiến châu Âu thời Trung cổ.",
            "Chuyên châm biếm những thói hư tật xấu trong đời sống thị thành bằng giọng điệu trào phúng.",
            "Phản ánh quan niệm sơ khai về sự hình thành vũ trụ, nguồn gốc loài người và quá trình chinh phục tự nhiên, xây dựng bản mường của cộng đồng Mường cổ."
          ],
          "answer": 3,
          "explanation": "'Đẻ đất đẻ nước' là bộ sử thi thần thoại đồ sộ của người Mường, kể từ thuở khai thiên lập địa, sự ra đời của cây si, loài người cho tới quá trình tìm lửa, làm nhà, trồng lúa dựng bản mường."
        }
      ]
    },
    {
      "unitId": "U6-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Tỏ lòng (Phạm Ngũ Lão)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Trong hai câu cuối bài thơ <em>Tỏ lòng (Thuật hoài)</em> của Phạm Ngũ Lão:<br><em>“Công danh nam tử còn vương nợ,<br>Luống thẹn tai nghe chuyện Vũ hầu.”</em><br>Nỗi <strong>“thẹn”</strong> của danh tướng Phạm Ngũ Lão thể hiện vẻ đẹp nhân cách nào?",
          "options": [
            "Sự tự ti, mặc cảm vì bản thân không có tài năng quân sự trong cuộc kháng chiến chống Nguyên – Mông.",
            "Sự hối hận vì đã chọn con đường binh nghiệp thay vì sống ẩn dật thanh nhàn nơi thôn dã.",
            "Nhân cách cao cả và khát vọng cống hiến lớn lao của trang nam nhi luôn tự thấy công lao mình chưa sánh kịp bậc hiền tài xưa để phụng sự đất nước.",
            "Nỗi xấu hổ khi bị triều đình nhà Trần khiển trách vì để thua trận nơi biên ải."
          ],
          "answer": 2,
          "explanation": "Nỗi 'thẹn' khi nghe chuyện Gia Cát Lượng (Vũ hầu) không phải sự yếu đuối mà là biểu hiện của nhân cách lớn: dù đã lập nhiều chiến công hiển hách vẫn luôn day dứt khát vọng cống hiến nhiều hơn nữa cho non sông."
        }
      ]
    },
    {
      "unitId": "U6-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Truyện Lục Vân Tiên (Nguyễn Đình Chiểu)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Qua lời khẳng định của nhân vật Lục Vân Tiên sau khi đánh tan bọn cướp Phong Lai cứu Kiều Nguyệt Nga: <em>“Nhớ câu kiến nghĩa bất vi / Làm người thế ấy cũng phi anh hùng”</em>, Nguyễn Đình Chiểu đề cao chuẩn mực đạo lý nào?",
          "options": [
            "Làm việc nghĩa cứu người chỉ nên thực hiện khi chắc chắn nhận được sự đền ơn xứng đáng về vật chất.",
            "Đề cao sức mạnh bạo lực để chứng tỏ vị thế uy quyền trước những người yếu thế hơn.",
            "Người anh hùng chỉ nên chuyên tâm đọc sách thi cử, tránh can thiệp vào những chuyện bất bình giữa đường.",
            "Quan niệm anh hùng vị nghĩa quên thân: thấy việc nghĩa phải ra tay hành động vô tư, không tính toán danh lợi hay báo đáp."
          ],
          "answer": 3,
          "explanation": "'Kiến nghĩa bất vi vô dũng dã' (thấy việc nghĩa mà không làm thì không phải bậc dũng sĩ anh hùng) thể hiện lý tưởng sống trượng nghĩa, trọng nhân đức và vô tư của nhân dân Nam Bộ qua ngòi bút Nguyễn Đình Chiểu."
        }
      ]
    },
    {
      "unitId": "U6-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Vợ chồng A Phủ (Tô Hoài)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Vợ chồng A Phủ</em> của Tô Hoài, hình ảnh <strong>tiếng sáo gọi bạn tình</strong> vang lên trong đêm tình mùa xuân ở Hồng Ngài giữ vai trò nghệ thuật quyết định nào đối với diễn biến tâm lý nhân vật Mị?",
          "options": [
            "Khiến Mị càng thêm tuyệt vọng và chấp nhận suốt đời làm con dâu gạt nợ trong nhà thống lý Pá Tra.",
            "Đóng vai trò chất xúc tác đánh thức ký ức tuổi trẻ và làm bùng dậy sức sống tiềm tàng, khát vọng tự do tưởng chừng đã tê liệt trong Mị.",
            "Báo hiệu sự xuất hiện của đoàn cán bộ cách mạng đến giải phóng bản Hồng Ngài ngay trong đêm đó.",
            "Chỉ là âm thanh nền miêu tả phong tục lễ hội vùng cao, không liên quan đến hành động của Mị."
          ],
          "answer": 1,
          "explanation": "Tiếng sáo thiết tha từ ngoài đầu núi đến lấp ló trong đầu Mị đã kéo Mị thoát khỏi trạng thái vô cảm 'lùi lũi như con rùa', thổi bùng ngọn lửa ham sống và ý muốn đi chơi xuân."
        }
      ]
    },
    {
      "unitId": "U6-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Đây thôn Vĩ Dạ (Hàn Mặc Tử)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-008",
          "number": 8,
          "difficulty": 3,
          "prompt": "Câu thơ mở đầu bài <em>Đây thôn Vĩ Dạ</em> (Hàn Mặc Tử): <em>“Sao anh không về chơi thôn Vĩ?”</em> giàu sức gợi thẩm mỹ chủ yếu vì câu hỏi tu từ này hàm chứa cùng lúc những sắc thái nào?",
          "options": [
            "Lời từ chối khéo léo nhằm ngăn không cho nhân vật 'anh' quay trở lại mảnh đất xưa.",
            "Lời chất vấn gay gắt, lạnh lùng thể hiện sự giận dữ tuyệt đối trước sự bội bạc của khách phương xa.",
            "Một câu hỏi thông tin đơn thuần nhằm xác nhận lịch trình di chuyển đến xứ Huế.",
            "Lời trách móc nhẹ nhàng, lời mời gọi ân cần tha thiết của người thôn Vĩ, đồng thời cũng là tiếng tự vấn, khao khát trở về của chính nhà thơ."
          ],
          "answer": 3,
          "explanation": "Câu hỏi đa thanh vừa như tiếng cô gái Huế hờn trách dịu dàng, mời mọc tha thiết, vừa như lời phân thân tự hỏi đầy khao khát của Hàn Mặc Tử khi đang nằm trên giường bệnh nhớ về thôn Vĩ."
        }
      ]
    },
    {
      "unitId": "U6-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Hai đứa trẻ (Thạch Lam)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-009",
          "number": 9,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Hai đứa trẻ</em> của Thạch Lam, việc chị em Liên đêm nào cũng cố thức khuya để đợi <strong>chuyến tàu đêm từ Hà Nội đi qua phố huyện</strong> mang ý nghĩa biểu tượng sâu sắc nhất là gì?",
          "options": [
            "Thể hiện thói quen chờ bán thêm vài chén nước chè cho hành khách đi tàu để trang trải cuộc sống.",
            "Phản ánh niềm tự hào của người dân phố huyện trước tốc độ phát triển vượt bậc của ngành đường sắt đương thời.",
            "Biểu tượng cho khát vọng mơ hồ nhưng tha thiết của những kiếp người nhỏ bé mong thoát khỏi không gian tù đọng, hướng về một thế giới tươi sáng, giàu sức sống hơn.",
            "Cho thấy sự tò mò trẻ con nhất thời của hai chị em khi lần đầu tiên nhìn thấy đoàn tàu chạy qua."
          ],
          "answer": 2,
          "explanation": "Chuyến tàu rực rỡ ánh đèn mang theo hơi thở của Hà Nội xa xăm — thế giới khác hẳn phố huyện tối tăm, quẩn quanh — tượng trưng cho ước mơ đổi đời và khát vọng ánh sáng của chị em Liên."
        }
      ]
    },
    {
      "unitId": "U6-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Rừng xà nu (Nguyễn Trung Thành)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Rừng xà nu</em> của Nguyễn Trung Thành, hình tượng <strong>rừng xà nu</strong> (cây này ngã xuống đã có bốn năm cây con mọc lên vươn thẳng đón ánh nắng mặt trời) giữ vai trò biểu tượng cho điều gì?",
          "options": [
            "Sự khắc nghiệt của khí hậu nắng gió miền Trung đối với hệ thực vật rừng nguyên sinh.",
            "Nỗi cô đơn, lẻ loi của từng cá nhân trước sức mạnh hủy diệt của chiến tranh hiện đại.",
            "Giá trị kinh tế to lớn của tài nguyên gỗ nhựa rừng Tây Nguyên trong xây dựng đất nước.",
            "Sức sống bất diệt, tinh thần quật cường và sự tiếp nối không ngừng qua các thế hệ của con người Tây Nguyên trong cuộc kháng chiến."
          ],
          "answer": 3,
          "explanation": "Rừng xà nu song hành và hòa quyện với số phận dân làng Xô Man (từ cụ Mết, Tnú, Dít đến bé Heng): dẫu chịu bao đau thương bom đạn vẫn kiên cường, sinh sôi mãnh liệt và nối tiếp nhau đứng lên."
        }
      ]
    },
    {
      "unitId": "U6-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Tính chỉnh thể của tác phẩm",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Trong lí luận văn học, khái niệm <strong>tính chỉnh thể</strong> của một tác phẩm nghệ thuật được hiểu <strong>chính xác nhất</strong> là gì?",
          "options": [
            "Tác phẩm phải có dung lượng thật dài, gồm nhiều chương hồi và hàng chục nhân vật khác nhau.",
            "Tác phẩm bắt buộc phải sử dụng duy nhất một phương thức biểu đạt từ đầu đến cuối.",
            "Sự thống nhất hữu cơ, trọn vẹn giữa nội dung và hình thức, trong đó mọi yếu tố (nhan đề, kết cấu, chi tiết, ngôn từ) liên kết chặt chẽ tạo nên ý nghĩa toàn vẹn không thể cắt xén tùy tiện.",
            "Mọi câu văn trong tác phẩm phải có độ dài số chữ hoàn toàn bằng nhau."
          ],
          "answer": 2,
          "explanation": "Tính chỉnh thể là đặc trưng bản chất của tác phẩm văn học: mỗi bộ phận đều gắn bó hữu cơ trong một hệ thống hoàn chỉnh; thay đổi hay tách rời tùy tiện một yếu tố sẽ làm tổn hại ý nghĩa chung."
        }
      ]
    },
    {
      "unitId": "U6-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Cảm hứng chủ đạo",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-012",
          "number": 12,
          "difficulty": 2,
          "prompt": "Trong lí luận văn học, yếu tố nào sau đây định nghĩa <strong>đúng nhất</strong> về <strong>cảm hứng chủ đạo</strong> của một tác phẩm?",
          "options": [
            "Là trạng thái tình cảm mãnh liệt, say đắm, gắn liền với một tư tưởng và sự đánh giá nhất định, xuyên suốt toàn bộ tác phẩm.",
            "Là bối cảnh không gian địa lý nơi diễn ra các sự kiện chính trong truyện.",
            "Là trình tự sắp xếp các mốc thời gian vật lý theo biên niên sử của câu chuyện.",
            "Là danh sách các biện pháp tu từ xuất hiện ở khổ thơ đầu tiên của bài thơ."
          ],
          "answer": 0,
          "explanation": "Cảm hứng chủ đạo là mạch tình cảm nồng nhiệt, nhất quán gắn với lập trường tư tưởng của tác giả (như cảm hứng yêu nước, cảm hứng nhân đạo, cảm hứng phê phán) chi phối toàn bộ tác phẩm."
        }
      ]
    },
    {
      "unitId": "U6-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phá vỡ quy tắc ngôn ngữ (Kết hợp từ lạ hóa)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-013",
          "number": 13,
          "difficulty": 3,
          "prompt": "Trong câu thơ: <em>“Những cánh buồm nâu <strong>chở đầy nắng sớm</strong> lặng lẽ rẽ sóng ra khơi”</em>, cụm từ in đậm <em>“chở đầy nắng sớm”</em> là biểu hiện của hiện tượng ngôn ngữ nào?",
          "options": [
            "Lỗi dùng từ sai logic vì ánh nắng không có khối lượng vật lý để chất lên thuyền.",
            "Lỗi câu mơ hồ về cấu trúc ngữ pháp cần phải sửa lại theo chuẩn hành chính.",
            "Lỗi lặp nghĩa thừa từ giữa động từ 'chở' và danh từ 'nắng sớm'.",
            "Hiện tượng phá vỡ quy tắc ngôn ngữ thông thường bằng cách kết hợp từ lạ hóa có chủ ý nhằm gợi hình ảnh thơ mộng, giàu sức liên tưởng."
          ],
          "answer": 3,
          "explanation": "Theo logic thông thường, động từ 'chở' đi với vật thể hữu hình; việc kết hợp lạ hóa 'chở đầy nắng sớm' là dụng ý nghệ thuật phá vỡ quy tắc ngôn ngữ (tạo cảm giác ánh nắng tràn ngập, rực rỡ như hàng hóa quý trên cánh buồm)."
        }
      ]
    },
    {
      "unitId": "U6-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phá vỡ quy tắc ngôn ngữ (Tách từ)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-014",
          "number": 14,
          "difficulty": 2,
          "prompt": "Trong câu văn: <em>“Trải qua <strong>trăm cay nghìn đắng</strong> nơi đất khách, anh vẫn giữ vẹn nguyên niềm tin vào ngày trở về quê hương.”</em>, việc tác giả tách từ ghép <em>“cay đắng”</em> và xen thêm các số từ <em>“trăm, nghìn”</em> nhằm mục đích chính là gì?",
          "options": [
            "Chuyển câu văn từ phong cách nghệ thuật sang phong cách khoa học khách quan.",
            "Thống kê chính xác số lượng các lần thất bại cụ thể mà nhân vật đã trải qua.",
            "Mắc lỗi chêm xen từ tùy tiện làm sai lệch nghĩa gốc của thành ngữ dân gian.",
            "Phá vỡ cấu tạo cố định của từ ghép để tô đậm, nhấn mạnh mức độ dày đặc và sâu sắc của những gian truân, thử thách."
          ],
          "answer": 3,
          "explanation": "Tách đôi hai tiếng của từ ghép 'cay đắng' rồi chèn 'trăm', 'nghìn' (tạo thành 'trăm cay nghìn đắng') là hình thức phá vỡ quy tắc cấu tạo từ có dụng ý tu từ, khuếch đại ấn tượng về nỗi vất vả gian nan."
        }
      ]
    },
    {
      "unitId": "U6-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa yếu tố Hán Việt đồng âm",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-015",
          "number": 15,
          "difficulty": 3,
          "prompt": "Yếu tố <strong>“minh”</strong> trong từ nào sau đây <strong>không</strong> cùng nghĩa gốc với yếu tố “minh” trong ba từ còn lại?",
          "options": [
            "Bình minh.",
            "Quang minh.",
            "Văn minh.",
            "Đồng minh."
          ],
          "answer": 3,
          "explanation": "Trong 'bình minh', 'quang minh', 'văn minh', yếu tố 'minh' (明) đều mang nghĩa là sáng, sáng sủa, tiến bộ. Riêng trong 'đồng minh', yếu tố 'minh' (盟) mang nghĩa là lời thề ước, kết giao liên kết."
        }
      ]
    },
    {
      "unitId": "U6-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Điền cặp từ/cụm từ theo ngữ cảnh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Chọn cặp từ thích hợp nhất điền vào hai chỗ trống trong câu sau:<br><em>“Các nhà khí tượng vừa ______ một hệ thống cảm biến vệ tinh mới nhằm nâng cao độ chính xác trong việc ______ quỹ đạo bão trên Biển Đông.”</em>",
          "options": [
            "bào chế / cảnh giác.",
            "sáng tác / đoán mò.",
            "phát minh / tuyên bố.",
            "vận hành / dự báo."
          ],
          "answer": 3,
          "explanation": "'Vận hành' kết hợp chuẩn với 'hệ thống cảm biến vệ tinh', và 'dự báo' kết hợp chuẩn với 'quỹ đạo bão'. Các cặp còn lại đều sai sắc thái hoặc sai kết hợp từ ('sáng tác hệ thống', 'bào chế hệ thống', 'tuyên bố quỹ đạo bão')."
        }
      ]
    },
    {
      "unitId": "U6-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi mơ hồ cấu trúc",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-017",
          "number": 17,
          "difficulty": 2,
          "prompt": "Câu văn: <em>“Bệnh viện vừa tiếp nhận danh sách bệnh nhân của vị bác sĩ trưởng khoa tim mạch mới chuyển công tác từ tuần trước.”</em> mắc lỗi diễn đạt nào?",
          "options": [
            "Thiếu thành phần chủ ngữ.",
            "Lỗi lặp nghĩa thừa từ trong cụm vị ngữ.",
            "Lỗi mơ hồ cấu trúc (không rõ 'mới chuyển công tác từ tuần trước' bổ nghĩa cho 'bệnh nhân' hay cho 'vị bác sĩ trưởng khoa').",
            "Lỗi sai chính tả ở thuật ngữ y học."
          ],
          "answer": 2,
          "explanation": "Định ngữ 'mới chuyển công tác từ tuần trước' đứng cuối một cụm danh từ phức tạp khiến người đọc có thể hiểu theo hai hướng khác nhau (bệnh nhân mới chuyển công tác hay bác sĩ mới chuyển công tác) → lỗi mơ hồ cấu trúc."
        }
      ]
    },
    {
      "unitId": "U6-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả bẫy (sĩ số, túng quẫn, sáp nhập)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Phương án nào dưới đây có tất cả các từ đều viết <strong>đúng chính tả</strong> tiếng Việt?",
          "options": [
            "Sỉ số, túng quẩn, sát nhập.",
            "Sỉ số, túng quẫn, sáp nhập.",
            "Sĩ số, túng quẩn, sát nhập.",
            "Sĩ số, túng quẫn, sáp nhập."
          ],
          "answer": 3,
          "explanation": "Chính tả chuẩn tiếng Việt: 'sĩ số' (số người trong lớp/đơn vị, không phải 'sỉ số'), 'túng quẫn' (bế tắc cùng cực, phân biệt với 'nghĩ quẩn'), và 'sáp nhập' (gộp lại làm một, không phải 'sát nhập')."
        }
      ]
    },
    {
      "unitId": "U6-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp lặp cấu trúc",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-019",
          "number": 19,
          "difficulty": 2,
          "prompt": "Câu văn nào sau đây có sử dụng rõ nét biện pháp tu từ <strong>lặp cấu trúc</strong>?",
          "options": [
            "Nếu không có nền tảng đọc hiểu vững vàng, thí sinh sẽ khó xử lý nhanh các ngữ liệu dài.",
            "Một cuốn sách hay là người thầy thầm lặng, là người bạn thủy chung và là cánh cửa mở ra thế giới mới.",
            "Các trường đại học đang ngày càng coi trọng năng lực giải quyết vấn đề thực tiễn.",
            "Bầu trời sau cơn mưa rào bỗng trở nên trong vắt và mát dịu lạ thường."
          ],
          "answer": 1,
          "explanation": "Câu B lặp lại ba lần mô hình vị ngữ 'là + danh từ + định ngữ' ('là người thầy thầm lặng, là người bạn thủy chung, là cánh cửa mở ra thế giới mới'), tạo nhịp điệu cân xứng và nhấn mạnh giá trị của sách hay."
        }
      ]
    },
    {
      "unitId": "U6-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Dùng thuật ngữ tiếng Việt thay tiếng Anh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-020",
          "number": 20,
          "difficulty": 1,
          "prompt": "Trong chiến dịch truyền thông tới đông đảo người dân ở cả thành thị lẫn nông thôn, một cơ quan chọn dùng cụm từ <strong>“dịch vụ công trực tuyến”</strong> thay cho cụm từ tiếng Anh <em>“online public service”</em>. Tác dụng giao tiếp chính của lựa chọn này là gì?",
          "options": [
            "Thu hẹp phạm vi tiếp cận của chiến dịch chỉ trong nhóm chuyên gia công nghệ.",
            "Làm cho văn bản hành chính trở nên khó hiểu hơn nhằm thể hiện tính chuyên môn cao.",
            "Bắt buộc mọi người dân phải học thêm ngoại ngữ trước khi làm thủ tục hành chính.",
            "Giúp thông điệp trở nên gần gũi, minh bạch và dễ tiếp cận với đông đảo người dân trong nước."
          ],
          "answer": 3,
          "explanation": "Dùng thuật ngữ tiếng Việt chuẩn xác, trong sáng thay cho cụm từ ngoại lai giúp mọi tầng lớp nhân dân hiểu đúng, tiếp cận dễ dàng và góp phần giữ gìn sự trong sáng của tiếng Việt."
        }
      ]
    },
    {
      "unitId": "U6-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - Kinh tế bạc & Già hóa dân số",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Già hóa dân số đang diễn ra với tốc độ chưa từng có tại nhiều quốc gia châu Á nhờ tuổi thọ trung bình tăng cao và tỷ suất sinh giảm mạnh. Theo báo cáo của Liên Hợp Quốc (2024), tỷ lệ người từ 65 tuổi trở lên tại Nhật Bản đã vượt ngưỡng 29% dân số, Hàn Quốc tiến sát 20%, còn Việt Nam được dự báo sẽ bước vào giai đoạn “dân số già” chỉ sau khoảng một thập kỷ nữa — nhanh hơn rất nhiều so với quá trình kéo dài hàng chục năm ở các nước châu Âu.</p><p class='mb-2'><strong>(2)</strong> Sự biến đổi nhân khẩu học này tạo ra những áp lực rõ rệt lên quỹ bảo hiểm xã hội, hệ thống y tế công và nguồn cung lao động trẻ. Tuy nhiên, ở chiều ngược lại, nó cũng hình thành một thị trường tiêu dùng quy mô khổng lồ được giới kinh tế gọi là <strong>“kinh tế bạc” (Silver Economy)</strong> — bao gồm toàn bộ các sản phẩm và dịch vụ thiết kế riêng cho nhóm dân số cao tuổi: từ chăm sóc sức khỏe dự phòng, thiết bị hỗ trợ vận động thông minh, nhà ở thân thiện tuổi già cho tới du lịch nghỉ dưỡng và giáo dục suốt đời.</p><p class='mb-2'><strong>(3)</strong> Một khảo sát khu vực năm 2025 cho thấy hơn 68% người trong độ tuổi 55–70 tại các đô thị lớn châu Á mong muốn tiếp tục làm việc bán thời gian hoặc tham gia các hoạt động cộng đồng thay vì nghỉ hưu thụ động. Điều này mở ra hai hướng thích ứng quan trọng: (i) doanh nghiệp cần thiết kế lại môi trường làm việc linh hoạt để tận dụng kinh nghiệm quý báu của lao động lớn tuổi; (ii) công nghệ hỗ trợ (như đồng hồ theo dõi nhịp tim, ứng dụng khám bệnh từ xa) giúp người cao tuổi sống độc lập, an toàn hơn tại nhà.</p><p><strong>(4)</strong> Như vậy, già hóa dân số không chỉ là một thách thức an sinh mà còn là động lực thúc đẩy đổi mới sản phẩm, dịch vụ nếu các quốc gia chủ động chuẩn bị hạ tầng y tế, tài chính hưu trí và kỹ năng số cho người cao tuổi ngay từ hôm nay.</p>",
      "questions": [
        {
          "id": "VACT27-P6-021",
          "number": 21,
          "difficulty": 2,
          "prompt": "Văn bản trên đã kết hợp những <strong>cách trình bày thông tin</strong> chủ yếu nào?",
          "options": [
            "Trình bày theo trình tự diễn biến cốt truyện kết hợp miêu tả nội tâm nhân vật.",
            "Trình bày thuần túy theo bảng phân loại thực vật học mà không nêu thực trạng.",
            "Trình bày hoàn toàn bằng hình thức hỏi – đáp trực tiếp giữa phóng viên và chuyên gia.",
            "Trình bày theo quan hệ nhân – quả, liệt kê và cấu trúc vấn đề – hướng thích ứng/giải quyết."
          ],
          "answer": 3,
          "explanation": "Văn bản nêu nguyên nhân – hệ quả của già hóa dân số (đoạn 1–2), liệt kê các lĩnh vực của 'kinh tế bạc' và hai hướng thích ứng (đoạn 2–3), rồi khái quát giải pháp chủ động ở đoạn 4."
        },
        {
          "id": "VACT27-P6-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Việc tác giả trích dẫn số liệu của <strong>Liên Hợp Quốc (2024)</strong> về Nhật Bản, Hàn Quốc và dự báo với Việt Nam ở đoạn (1) có tác dụng chính là gì?",
          "options": [
            "Giải thích chi tiết cách tính công thức bảo hiểm hưu trí của từng quốc gia.",
            "Chứng minh rằng châu Âu hoàn toàn không gặp phải hiện tượng già hóa dân số.",
            "Khẳng định Việt Nam hiện có tỷ lệ người trên 65 tuổi cao hơn cả Nhật Bản và Hàn Quốc.",
            "Cung cấp minh chứng cụ thể, đáng tin cậy làm nổi bật quy mô và tốc độ già hóa dân số nhanh chóng tại châu Á."
          ],
          "answer": 3,
          "explanation": "Các con số đối chiếu từ nguồn uy tín (LHQ 2024: Nhật >29%, Hàn Quốc ~20%, Việt Nam chuyển nhanh chỉ trong ~1 thập kỷ) tăng độ xác thực và trực quan hóa tốc độ già hóa."
        },
        {
          "id": "VACT27-P6-023",
          "number": 23,
          "difficulty": 1,
          "prompt": "Theo đoạn (2), khái niệm <strong>“kinh tế bạc” (Silver Economy)</strong> dùng để chỉ lĩnh vực nào?",
          "options": [
            "Ngành khai thác và chế tác kim loại quý phục vụ xuất khẩu tại các nước châu Á.",
            "Hệ thống các ngân hàng thương mại chuyên cho vay vốn đối với doanh nghiệp khởi nghiệp trẻ.",
            "Toàn bộ thị trường sản phẩm và dịch vụ thiết kế riêng đáp ứng nhu cầu của nhóm dân số cao tuổi.",
            "Chương trình cắt giảm toàn bộ chi tiêu cho y tế công và bảo hiểm xã hội."
          ],
          "answer": 2,
          "explanation": "Đoạn (2) định nghĩa trực tiếp: 'kinh tế bạc' bao gồm toàn bộ các sản phẩm và dịch vụ thiết kế riêng cho nhóm dân số cao tuổi (y tế dự phòng, thiết bị thông minh, nhà ở, du lịch, giáo dục suốt đời)."
        },
        {
          "id": "VACT27-P6-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Việc mở đầu đoạn (3) bằng kết quả khảo sát <em>“hơn 68% người trong độ tuổi 55–70 mong muốn tiếp tục làm việc bán thời gian hoặc tham gia hoạt động cộng đồng”</em> nhằm mục đích gì?",
          "options": [
            "Bác bỏ hoàn toàn nhận định về áp lực quỹ bảo hiểm xã hội đã nêu ở đoạn (2).",
            "Phê phán người cao tuổi tại các đô thị lớn vì không chịu nghỉ ngơi hoàn toàn sau tuổi 55.",
            "Chứng minh rằng phần lớn người cao tuổi không có nhu cầu sử dụng dịch vụ y tế từ xa.",
            "Tạo cơ sở thực tiễn khách quan để dẫn dắt tự nhiên vào hai hướng thích ứng về việc làm linh hoạt và công nghệ hỗ trợ."
          ],
          "answer": 3,
          "explanation": "Số liệu khảo sát 68% làm cầu nối logic, chứng minh nhu cầu sống chủ động của người lớn tuổi, từ đó mở đường thuyết phục cho 2 giải pháp ở nửa sau đoạn (3)."
        },
        {
          "id": "VACT27-P6-025",
          "number": 25,
          "difficulty": 3,
          "prompt": "Nhận định nào sau đây thể hiện <strong>chính xác nhất</strong> quan điểm tổng quát của tác giả qua toàn bộ văn bản?",
          "options": [
            "Già hóa dân số chỉ mang lại rủi ro tiêu cực và chắc chắn làm suy thoái mọi nền kinh tế châu Á.",
            "Các nước châu Á nên dừng hoàn toàn việc đầu tư cho giáo dục người trẻ để chuyển sang 'kinh tế bạc'.",
            "Phát triển đồng hồ thông minh là giải pháp duy nhất và đủ để giải quyết mọi vấn đề dân số.",
            "Già hóa dân số vừa đặt ra thách thức an sinh – lao động, vừa mở ra cơ hội kinh tế mới nếu có chiến lược chuẩn bị chủ động từ sớm."
          ],
          "answer": 3,
          "explanation": "Xuyên suốt bài và chốt lại ở đoạn (4), tác giả giữ cái nhìn hai mặt tích cực – thực tế: nhận diện rõ áp lực nhưng khẳng định có thể biến thách thức thành động lực phát triển nếu chuẩn bị sớm."
        }
      ]
    },
    {
      "unitId": "U6-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản nghị luận xã hội - Áp lực đồng trang lứa & Định vị bản thân",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-2'><strong>(1)</strong> Trong thời đại mạng xã hội, mỗi lần mở điện thoại, người trẻ rất dễ bắt gặp những cột mốc rực rỡ của bạn bè cùng lứa: người giành học bổng quốc tế, người sớm có thu nhập cao, người tự tin thuyết trình trước hàng trăm khán giả. Sự so sánh liên tục ấy tạo nên “áp lực đồng trang lứa” (peer pressure) — một trạng thái tâm lý vừa có thể trở thành cú hích vươn lên, vừa dễ bào mòn lòng tự tin nếu thiếu tỉnh táo.</p><p class='mb-2'><strong>(2)</strong> Trên thực tế, mặt trái của áp lực đồng trang lứa nằm ở chỗ chúng ta thường đem “hậu trường” đầy loay hoay, vấp ngã của bản thân đi so với “sân khấu” đã được chọn lọc lung linh nhất của người khác. Chẳng hạn, một học sinh vốn có thế mạnh về kỹ thuật cơ khí và thích làm sản phẩm thực tế, nhưng vì thấy bạn bè xung quanh đổ xô luyện chứng chỉ tài chính nên vội vàng chạy theo, cuối cùng vừa kiệt sức vừa đánh mất niềm hứng thú vốn có. Khi thước đo giá trị cá nhân bị giao phó hoàn toàn cho ánh nhìn của đám đông, thành tích của người khác không còn là nguồn cảm hứng mà biến thành gánh nặng đè nén.</p><p class='mb-2'><strong>(3)</strong> Ngược lại, áp lực đồng trang lứa sẽ phát huy giá trị tích cực khi người trẻ biết chuyển hóa sự đố kỵ thành câu hỏi học hỏi: “Bạn ấy đã duy trì kỷ luật như thế nào?” thay vì “Tại sao mình kém cỏi hơn bạn ấy?”. Mỗi người đều có nhịp độ trưởng thành và đường chạy riêng. Điều quan trọng nhất không phải là chạy nhanh hơn tất cả mọi người trên cùng một đường đua, mà là hiểu rõ năng lực lõi của mình để chọn đúng đường đua phù hợp và tiến bộ hơn chính mình của ngày hôm qua.</p>",
      "questions": [
        {
          "id": "VACT27-P6-026",
          "number": 26,
          "difficulty": 2,
          "prompt": "Xác định <strong>bằng chứng cụ thể</strong> được tác giả sử dụng trong đoạn (2) để minh họa cho mặt trái của áp lực đồng trang lứa:",
          "options": [
            "Số liệu thống kê tỷ lệ học sinh sử dụng mạng xã hội hằng ngày trên toàn thế giới.",
            "Câu chuyện lịch sử về các nhà khoa học vĩ đại đạt giải Nobel ở tuổi ngoài năm mươi.",
            "Trường hợp một học sinh có thế mạnh kỹ thuật cơ khí nhưng vội chạy theo trào lưu luyện chứng chỉ tài chính của bạn bè dẫn đến kiệt sức và mất hứng thú.",
            "Ý kiến trích dẫn từ một chuyên gia kinh tế học về mức thu nhập của sinh viên mới ra trường."
          ],
          "answer": 2,
          "explanation": "Đoạn (2) đưa dẫn chứng giả định cụ thể và gần gũi: học sinh giỏi kỹ thuật cơ khí chạy theo bạn bè học tài chính nên vừa kiệt sức vừa mất niềm vui vốn có."
        },
        {
          "id": "VACT27-P6-027",
          "number": 27,
          "difficulty": 2,
          "prompt": "Cách sắp xếp, triển khai lập luận trong toàn bộ văn bản đi theo trình tự nào?",
          "options": [
            "Bác bỏ hoàn toàn sự tồn tại của áp lực đồng trang lứa rồi kêu gọi xóa bỏ mạng xã hội.",
            "Nêu kết luận ngay ở câu mở đầu rồi liệt kê năm định nghĩa từ điển độc lập với nhau.",
            "Chỉ tập trung kể một câu chuyện cá nhân từ đầu đến cuối mà không rút ra bất kỳ lý lẽ nào.",
            "Đặt vấn đề hai mặt của áp lực đồng trang lứa → Phân tích mặt trái kèm dẫn chứng cụ thể → Chỉ ra cách chuyển hóa tích cực và khẳng định thông điệp định vị bản thân."
          ],
          "answer": 3,
          "explanation": "Cấu trúc nghị luận 3 đoạn chặt chẽ: (1) Nêu hiện tượng & tính hai mặt → (2) Phân tích mặt trái + dẫn chứng → (3) Hướng chuyển hóa tích cực & đúc kết triết lý sống."
        },
        {
          "id": "VACT27-P6-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Hình ảnh đối chiếu <em>“đem ‘hậu trường’ của bản thân đi so với ‘sân khấu’ của người khác”</em> ở đoạn (2) hàm ý điều gì?",
          "options": [
            "Cho thấy chỉ những người làm việc ở hậu trường mới gặp phải áp lực đồng trang lứa.",
            "Lời khuyên người trẻ nên theo học ngành nghệ thuật sân khấu để tự tin hơn trước đám đông.",
            "Khẳng định rằng mọi thành công được chia sẻ trên mạng xã hội đều hoàn toàn giả dối.",
            "Sự khập khiễng khi ta đem những khó khăn, thiếu sót thầm kín của mình so sánh với phần thành quả đẹp đẽ nhất mà người khác chọn công khai."
          ],
          "answer": 3,
          "explanation": "'Hậu trường' ẩn dụ cho những lúc chật vật, chưa hoàn hảo của chính mình; 'sân khấu' ẩn dụ cho những khoảnh khắc thành công rực rỡ được chọn lọc để đăng tải — sự so sánh lệch hệ quy chiếu này dễ gây tự ti."
        },
        {
          "id": "VACT27-P6-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Theo đoạn (3), dấu hiệu cốt lõi giúp người trẻ biến áp lực đồng trang lứa thành động lực tích cực là gì?",
          "options": [
            "Cắt đứt mọi liên lạc với những người bạn giỏi hơn mình để tránh cảm giác lo lắng.",
            "Từ bỏ mọi mục tiêu cố gắng để sống hoàn toàn tách biệt khỏi nhịp điệu xã hội.",
            "Cố gắng đăng ký học tất cả các chứng chỉ mà bạn bè xung quanh đang theo đuổi.",
            "Chuyển hóa sự so sánh đố kỵ thành tinh thần học hỏi phương pháp, kỷ luật của bạn, đồng thời chọn đúng đường đua phù hợp năng lực lõi của bản thân."
          ],
          "answer": 3,
          "explanation": "Đoạn (3) nêu rõ: đổi câu hỏi tự ti thành câu hỏi học hỏi kỷ luật của bạn, hiểu năng lực lõi để chọn đúng đường đua và so sánh với chính mình hôm qua."
        },
        {
          "id": "VACT27-P6-030",
          "number": 30,
          "difficulty": 3,
          "prompt": "Văn bản nêu quan điểm: <em>“Điều quan trọng nhất không phải là chạy nhanh hơn tất cả mọi người trên cùng một đường đua, mà là hiểu rõ năng lực lõi của mình để chọn đúng đường đua phù hợp và tiến bộ hơn chính mình của ngày hôm qua.”</em><br>Đánh giá nào sau đây thể hiện <strong>góc nhìn phản biện cân bằng, sâu sắc nhất</strong> đối với quan điểm trên?",
          "options": [
            "Quan điểm trên hoàn toàn sai vì trong mọi kỳ thi đại học hay tuyển dụng, tốc độ và thứ hạng so với người khác là tiêu chí duy nhất có ý nghĩa.",
            "Quan điểm trên đúng tuyệt đối trong mọi hoàn cảnh, nên người trẻ không cần quan tâm đến bất kỳ chuẩn mực chung hay yêu cầu cạnh tranh nào của xã hội.",
            "Quan điểm trên giàu ý nghĩa nhân văn giúp người trẻ tránh tự ti và phát huy sở trường riêng, nhưng trong thực tế học tập – nghề nghiệp vẫn cần kết hợp nhận thức về chuẩn năng lực chung và tính cạnh tranh của thị trường.",
            "Quan điểm trên chỉ phù hợp với những người đã nghỉ hưu, hoàn toàn không có giá trị định hướng đối với học sinh trung học."
          ],
          "answer": 2,
          "explanation": "Đánh giá phản biện chuẩn xác không cực đoan (không phủ nhận sạch trơn như A, D và không tuyệt đối hóa như B) mà ghi nhận giá trị định hướng sở trường – tự phát triển, đồng thời bổ sung góc nhìn thực tế về chuẩn mực cạnh tranh chung."
        }
      ]
    },
    {
      "unitId": "U6-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Phrasal Verbs (come up against)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-031",
          "number": 31,
          "difficulty": 3,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>During the pilot phase of the solar microgrid, the engineering team ______ unexpected regulatory hurdles that delayed installation by two months.",
          "options": [
            "broke even",
            "got along with",
            "brought back",
            "came up against"
          ],
          "answer": 3,
          "explanation": "'come up against sth' = đối mặt, va phải những trở ngại/khó khăn bất ngờ ('unexpected regulatory hurdles'). 'Get along with' (hòa thuận), 'bring back' (gợi lại), 'break even' (hòa vốn)."
        }
      ]
    },
    {
      "unitId": "U6-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Fixed Prepositional Phrase (at odds with)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-032",
          "number": 32,
          "difficulty": 3,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The company's optimistic sales forecast appeared completely ______ odds with the independent audit showing declining quarterly orders.",
          "options": [
            "in",
            "on",
            "at",
            "by"
          ],
          "answer": 2,
          "explanation": "Cụm giới từ học thuật cố định: 'be at odds with sth' (mâu thuẫn, trái ngược với điều gì)."
        }
      ]
    },
    {
      "unitId": "U6-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Quantifiers (another / other / the other)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The university offered Minh two scholarship tracks: one covers full tuition in biomedical engineering, while ______ focuses on computational linguistics.",
          "options": [
            "another",
            "other",
            "the other",
            "others"
          ],
          "answer": 2,
          "explanation": "Trong tổng số 2 đối tượng đã xác định ('two scholarship tracks'), đối tượng thứ nhất là 'one', nên đối tượng còn lại duy nhất dùng 'the other'."
        }
      ]
    },
    {
      "unitId": "U6-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Past Tense Sequence (By the time)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>By the time the coastal rescue vessel reached the remote island, local fishermen ______ all twelve stranded passengers safely ashore.",
          "options": [
            "already brought",
            "were already bringing",
            "have already brought",
            "had already brought"
          ],
          "answer": 3,
          "explanation": "Cấu trúc phối thì quá khứ: 'By the time + S + V-ed (quá khứ đơn), S + had + V3/ed (quá khứ hoàn thành)' diễn tả hành động đã hoàn tất trước một mốc trong quá khứ."
        }
      ]
    },
    {
      "unitId": "U6-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Adjective Order (OSASCOMP)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-035",
          "number": 35,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>During the museum restoration, curators carefully cataloged ______ discovered inside an ancient merchant shipwreck.",
          "options": [
            "a wooden rare antique compass",
            "an antique wooden rare compass",
            "a rare antique wooden compass",
            "a rare wooden antique compass"
          ],
          "answer": 2,
          "explanation": "Trật tự tính từ chuẩn OSASCOMP: Opinion ('rare' — hiếm quý) → Age ('antique' — cổ xưa) → Material ('wooden' — bằng gỗ) + Noun ('compass')."
        }
      ]
    },
    {
      "unitId": "U6-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Articles with Geographical Names",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Every spring, thousands of adventure travelers hike up <u>the Mount Fansipan</u> (A) to admire <u>the</u> (B) cloud-covered peaks <u>of</u> (C) northern <u>Vietnam</u> (D).",
          "options": [
            "(A) the Mount Fansipan",
            "(B) the",
            "(C) of",
            "(D) Vietnam"
          ],
          "answer": 0,
          "explanation": "Không dùng mạo từ 'the' trước tên riêng của một ngọn núi đơn lẻ ('Mount Fansipan', 'Mount Everest'; chỉ dùng 'the' với dãy núi số nhiều như 'the Himalayas') → sửa thành 'Mount Fansipan'."
        }
      ]
    },
    {
      "unitId": "U6-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Pronoun Reference",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Because the laboratory's optical sensors are <u>extremely</u> (A) sensitive <u>to</u> (B) dust particles, technicians must calibrate and clean <u>it</u> (C) carefully after every <u>experiment</u> (D).",
          "options": [
            "(A) extremely",
            "(B) to",
            "(C) it",
            "(D) experiment"
          ],
          "answer": 2,
          "explanation": "Đại từ quy chiếu cho danh từ số nhiều 'optical sensors' phải ở dạng số nhiều là 'them', không thể dùng 'it' → sửa 'it' thành 'them'."
        }
      ]
    },
    {
      "unitId": "U6-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Possessive Case with Time Expressions",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-038",
          "number": 38,
          "difficulty": 3,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>After <u>two hour's</u> (A) delay caused by severe fog <u>at</u> (B) the runway, the charter flight finally <u>departed</u> (C) for Da Nang <u>shortly</u> (D) before noon.",
          "options": [
            "(A) two hour's",
            "(B) at",
            "(C) departed",
            "(D) shortly"
          ],
          "answer": 0,
          "explanation": "Sở hữu cách với danh từ số nhiều có đuôi '-s' ('two hours') chỉ thêm dấu nháy đơn phía sau chữ 's' → sửa 'two hour's' thành 'two hours''."
        }
      ]
    },
    {
      "unitId": "U6-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Subject-Verb Agreement with Fractions",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-039",
          "number": 39,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Nearly two-thirds of the coastal <u>farmland</u> (A) in the province <u>have</u> (B) been affected <u>by</u> (C) rising salinity during the <u>dry</u> (D) season.",
          "options": [
            "(A) farmland",
            "(B) have",
            "(C) by",
            "(D) dry"
          ],
          "answer": 1,
          "explanation": "Với phân số ('two-thirds of + N'), động từ chia theo danh từ đứng sau 'of'. Vì 'farmland' là danh từ không đếm được (số ít) → phải sửa 'have' thành 'has'."
        }
      ]
    },
    {
      "unitId": "U6-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Relative Pronoun (whose)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The marine biologist <u>which</u> (A) pioneering study on coral restoration <u>won</u> (B) an international prize <u>will host</u> (C) a public workshop <u>next</u> (D) Friday.",
          "options": [
            "(A) which",
            "(B) won",
            "(C) will host",
            "(D) next"
          ],
          "answer": 0,
          "explanation": "Cần đại từ quan hệ chỉ sở hữu ('công trình nghiên cứu tiên phong của nhà sinh vật biển đó') đứng trước cụm danh từ 'pioneering study' → sửa 'which' thành 'whose'."
        }
      ]
    },
    {
      "unitId": "U6-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Modal Verb Past Deduction (must have)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-041",
          "number": 41,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The ground is completely soaked and tree branches are scattered everywhere, so I am certain a violent storm passed through last night.</em>",
          "options": [
            "A violent storm needn't have passed through last night since the ground is soaked.",
            "A violent storm can't have passed through last night despite the soaked ground and scattered branches.",
            "A violent storm should have passed through last night to soak the ground.",
            "A violent storm must have passed through last night because the ground is soaked and branches are scattered everywhere."
          ],
          "answer": 3,
          "explanation": "Suy đoán chắc chắn về một sự việc đã xảy ra trong quá khứ dựa trên dấu hiệu rõ ràng ('I am certain...') dùng 'must have + V3/ed'."
        }
      ]
    },
    {
      "unitId": "U6-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Multiple Comparison (twice as...as)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-042",
          "number": 42,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The newly installed wind turbine generates 6 megawatts of electricity, whereas the older model generated only 3 megawatts.</em>",
          "options": [
            "The newly installed wind turbine generates as twice much electricity as the older model.",
            "The newly installed wind turbine generates twice more electricity than the older model did.",
            "The older wind turbine generated half as many electricity as the newly installed model.",
            "The newly installed wind turbine generates twice as much electricity as the older model did."
          ],
          "answer": 3,
          "explanation": "Cấu trúc so sánh gấp nhiều lần chuẩn ngữ pháp: 'twice / three times + as + much/many + N + as' (vì 'electricity' không đếm được nên dùng 'twice as much electricity as')."
        }
      ]
    },
    {
      "unitId": "U6-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech (warn against / not to)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>“Do not touch the uninsulated copper wire while the power supply is switched on,” the instructor told the trainees.</em>",
          "options": [
            "The instructor warned the trainees not to touch the uninsulated copper wire while the power supply was switched on.",
            "The instructor encouraged the trainees to touch the uninsulated copper wire while the power supply was switched on.",
            "The instructor apologized to the trainees for touching the uninsulated copper wire.",
            "The instructor reminded the trainees to switch on the power supply before touching the wire."
          ],
          "answer": 0,
          "explanation": "Lời cảnh báo nguy hiểm 'Do not V...' tường thuật chuẩn xác nhất bằng 'warn sb not to V' (kèm lùi thì 'is' → 'was')."
        }
      ]
    },
    {
      "unitId": "U6-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Inversion (Only after)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-044",
          "number": 44,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The medical team discovered the rare genetic mutation only after they had sequenced samples from fifty volunteers.</em>",
          "options": [
            "Only after sequencing samples from fifty volunteers did the medical team discover the rare genetic mutation.",
            "Only after did the medical team sequence samples from fifty volunteers they discovered the rare genetic mutation.",
            "Only after sequencing samples from fifty volunteers the medical team discovered the rare genetic mutation.",
            "Before sequencing samples from fifty volunteers, the medical team had already discovered the rare genetic mutation."
          ],
          "answer": 0,
          "explanation": "Khi 'Only after + V-ing / N / mệnh đề phụ' đứng đầu câu, ta phải đảo ngữ ở mệnh đề chính theo sau: 'Only after sequencing..., did + S + V (nguyên mẫu)'."
        }
      ]
    },
    {
      "unitId": "U6-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Passive Voice of 'make sb V'",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The laboratory supervisor made every intern wear protective goggles throughout the chemical distillation procedure.</em>",
          "options": [
            "Every intern was made to wear protective goggles by the laboratory supervisor throughout the chemical distillation procedure.",
            "Every intern was made wearing protective goggles by the laboratory supervisor throughout the chemical distillation procedure.",
            "Every intern made the laboratory supervisor wear protective goggles during the distillation procedure.",
            "Protective goggles were made to wear every intern during the chemical distillation procedure."
          ],
          "answer": 0,
          "explanation": "Chuyển thể bị động của 'make sb + V (nguyên mẫu không to)' phải trả lại 'to': 'sb + be made + to V'."
        }
      ]
    },
    {
      "unitId": "U6-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Agricultural Technology",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> As urban populations expand and extreme weather events disrupt traditional harvests, agricultural engineers are looking upward rather than outward for arable space. Vertical farming—the practice of growing crops in vertically stacked indoor layers inside warehouses, shipping containers, or repurposed office buildings—has emerged as a high-tech complement to conventional open-field agriculture.</p><p class='mb-2'><strong>[2]</strong> Instead of relying on soil and unpredictable rainfall, most vertical farms employ hydroponics or aeroponics. In hydroponic systems, plant roots are suspended in circulating mineral-rich water, while aeroponic towers mist bare roots with fine nutrient droplets. Because water is captured, filtered, and recirculated inside sealed rooms, vertical facilities use up to 95 percent less water than open farmland. Controlled LED arrays mimic optimal wavelengths of sunlight, enabling year-round harvests entirely free of chemical pesticides.</p><p class='mb-2'><strong>[3]</strong> Locating farms directly inside metropolitan areas also dramatically shrinks “food miles”—the distance produce travels from farm to table. Leafy greens, culinary herbs, and strawberries harvested in the morning can reach neighborhood supermarkets within hours, preserving crispness and vitamin content while cutting refrigerated transport emissions and post-harvest spoilage.</p><p><strong>[4]</strong> Despite these environmental advantages, vertical farming faces steep economic hurdles. Running artificial lighting and climate-control equipment around the clock consumes vast amounts of electricity, making operational costs heavily sensitive to energy prices. Moreover, staple calorie crops such as rice, wheat, and corn require far more light and space than indoor towers can economically provide. Consequently, most agronomists agree that vertical farms will not replace rural agriculture anytime soon, but rather serve as a resilient urban supplement powered increasingly by renewable energy.</p>",
      "questions": [
        {
          "id": "VACT27-P6-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "Which statement best captures the main focus of the passage?",
          "options": [
            "The methods, benefits, and economic limitations of indoor vertical farming.",
            "Why conventional rural agriculture is expected to disappear within a decade.",
            "How shipping containers are redesigned into low-cost urban apartments.",
            "The chemical composition of synthetic pesticides used on open farmland."
          ],
          "answer": 0,
          "explanation": "Bài đọc giới thiệu nông nghiệp thẳng đứng (đoạn 1), kỹ thuật thủy canh/khí canh & tiết kiệm nước (đoạn 2), lợi ích giảm 'food miles' (đoạn 3), và rào cản chi phí điện/cây lương thực chủ lực (đoạn 4)."
        },
        {
          "id": "VACT27-P6-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "According to paragraph 2, how do vertical farms manage to use up to 95 percent less water than traditional open-field farms?",
          "options": [
            "By collecting rainwater exclusively from warehouse rooftops.",
            "By relying on underground wells located beneath office buildings.",
            "By genetically modifying leafy greens so they grow without any moisture.",
            "By capturing, filtering, and continuously recirculating water inside sealed indoor systems."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 nêu rõ: vì nước được thu hồi, lọc sạch và tuần hoàn liên tục trong các phòng kín nên nông trại thẳng đứng tiết kiệm tới 95% lượng nước."
        },
        {
          "id": "VACT27-P6-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "According to paragraph 2, what is the key difference between <strong>hydroponics</strong> and <strong>aeroponics</strong>?",
          "options": [
            "Hydroponics uses chemical pesticides, whereas aeroponics relies on natural soil.",
            "Hydroponics requires natural sunlight, whereas aeroponics uses LED lights.",
            "Hydroponics suspends roots in circulating nutrient water, whereas aeroponics sprays misted nutrient droplets directly onto bare roots.",
            "Hydroponics grows only staple grains, whereas aeroponics grows only strawberries."
          ],
          "answer": 2,
          "explanation": "Đoạn 2 phân biệt rõ: thủy canh (hydroponics) ngâm rễ trong dòng nước giàu khoáng chất tuần hoàn, còn khí canh (aeroponics) phun sương hạt dinh dưỡng mịn trực tiếp lên rễ trần."
        },
        {
          "id": "VACT27-P6-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "In paragraph 3, what benefit is directly linked to shrinking <strong>“food miles”</strong>?",
          "options": [
            "Produce reaches local consumers fresher with higher vitamin retention and lower transport emissions.",
            "Supermarkets can store imported rice and wheat for several years without refrigeration.",
            "Farmers receive lower electricity tariffs from urban power companies.",
            "Warehouse construction costs fall below those of open farmland."
          ],
          "answer": 0,
          "explanation": "Đoạn 3 nêu rõ: rút ngắn quãng đường vận chuyển giúp rau quả đến siêu thị trong vài giờ, giữ độ tươi giòn và vitamin, đồng thời giảm khí thải xe lạnh và hư hỏng sau thu hoạch."
        },
        {
          "id": "VACT27-P6-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "In paragraph 4, the word <strong>steep</strong> is closest in meaning to ______.",
          "options": [
            "substantial and difficult to overcome",
            "narrow and easy to ignore",
            "temporary and minor",
            "predictable and inexpensive"
          ],
          "answer": 0,
          "explanation": "'faces steep economic hurdles' diễn tả những rào cản kinh tế lớn, nan giải ('substantial and difficult to overcome')."
        },
        {
          "id": "VACT27-P6-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "According to paragraph 4, why are staple crops like rice, wheat, and corn poorly suited to current vertical farms?",
          "options": [
            "Because they cannot absorb mineral nutrients from water.",
            "Because indoor LED lights cannot emit wavelengths visible to grain crops.",
            "Because urban consumers prefer buying leafy greens over staple grains.",
            "Because they demand far more space and light energy than indoor towers can affordably supply."
          ],
          "answer": 3,
          "explanation": "Đoạn 4 giải thích: các cây lương thực chủ lực như lúa gạo, lúa mì, ngô đòi hỏi lượng ánh sáng và diện tích lớn hơn nhiều so với khả năng kinh tế của các tháp trồng trong nhà."
        },
        {
          "id": "VACT27-P6-052",
          "number": 52,
          "difficulty": 3,
          "prompt": "What conclusion do most agronomists reach at the end of the passage?",
          "options": [
            "Vertical farming is most realistic as a complement to rural farming rather than a complete replacement.",
            "Governments should halt investment in renewable energy until vertical farms become cheaper.",
            "Open-field agriculture uses less electricity and less water than hydroponic warehouses.",
            "Vertical farms should focus solely on growing wheat and corn for global export."
          ],
          "answer": 0,
          "explanation": "Câu cuối đoạn 4 khẳng định các nhà nông học đồng thuận rằng nông nghiệp thẳng đứng sẽ không sớm thay thế nông nghiệp nông thôn, mà đóng vai trò nguồn bổ trợ bền vững cho đô thị."
        }
      ]
    },
    {
      "unitId": "U6-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Neuroscience & Behavioral Science",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Almost half of the actions people perform each day—from unlocking a smartphone upon waking to brushing their teeth or taking a familiar route to school—are not deliberate decisions at all. Instead, they are automatic habits. From an evolutionary standpoint, habit formation is an energy-saving masterstroke: by delegating repetitive routines to a deep brain region called the basal ganglia, the conscious prefrontal cortex is freed up to handle novel, complex problems.</p><p class='mb-2'><strong>[2]</strong> Neuroscientists describe every habit as a three-part neurological loop: a <strong>cue</strong>, a <strong>routine</strong>, and a <strong>reward</strong>. The cue is a sensory or emotional trigger—such as a phone chime, a specific time of afternoon, or a spike of exam stress—that tells the brain to enter automatic mode. The routine is the physical or mental behavior that follows, and the reward is the brief surge of dopamine or relief that teaches the brain the loop is worth remembering.</p><p class='mb-2'><strong>[3]</strong> Over dozens of repetitions, something surprising occurs inside the brain's reward circuitry: dopamine begins firing not when the reward actually arrives, but the instant the cue appears. This anticipatory spike creates a powerful craving. Once a habit loop is deeply etched into neural pathways, the brain never completely deletes it; that is why people trying to quit an old habit through sheer willpower often relapse whenever stress or fatigue returns.</p><p class='mb-2'><strong>[4]</strong> Because erasing a neural pathway is nearly impossible, behavioral researchers emphasize a smarter strategy known as “habit substitution.” Rather than fighting a cue head-on, a learner keeps the same cue and aims for a similar reward while swapping in a healthier routine. For example, a student who habitually scrolls social media whenever afternoon boredom strikes can replace that routine with a five-minute stretching break or a short set of vocabulary flashcards, satisfying the brain's need for mental novelty without derailing study momentum.</p><p class='mb-2'><strong>[5]</strong> Equally decisive is environment design—adjusting physical surroundings to change “friction.” Increasing friction for unwanted habits (such as placing a smartphone in another room during study blocks) while lowering friction for positive ones (leaving an open textbook and notebook on the desk the night before) quietly steers automatic behavior in the desired direction.</p><p><strong>[6]</strong> Lasting self-improvement, therefore, relies less on heroic bursts of willpower and far more on understanding how cues, rewards, and physical environments shape daily autopilot.</p>",
      "questions": [
        {
          "id": "VACT27-P6-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "Which of the following best summarizes the central idea of the passage?",
          "options": [
            "Willpower alone is the most reliable tool for permanently erasing unwanted neural pathways.",
            "The prefrontal cortex controls all repetitive daily routines while the basal ganglia solves complex problems.",
            "Habits operate through automatic brain loops, and reshaping them effectively depends on routine substitution and environment design.",
            "Dopamine is released only after a person completes a difficult academic exam."
          ],
          "answer": 2,
          "explanation": "Bài đọc giải thích cơ chế vòng lặp thói quen trong não (cue–routine–reward, hạch nền, dopamine) và chỉ ra 2 chiến lược bền vững hơn ý chí đơn thuần: thay thế hành vi ('habit substitution') và thiết kế môi trường ('environment design')."
        },
        {
          "id": "VACT27-P6-054",
          "number": 54,
          "difficulty": 2,
          "prompt": "According to paragraph 1, what is the evolutionary advantage of delegating repetitive routines to the basal ganglia?",
          "options": [
            "It prevents humans from feeling stressed before major examinations.",
            "It doubles the speed at which people read textbooks and flashcards.",
            "It allows the brain to permanently delete outdated habits every night.",
            "It conserves mental energy and frees the prefrontal cortex to tackle unfamiliar, complex challenges."
          ],
          "answer": 3,
          "explanation": "Đoạn 1 giải thích: giao các thói quen lặp lại cho hạch nền (basal ganglia) là cơ chế tiết kiệm năng lượng, giải phóng vỏ não trước trán để xử lý những vấn đề mới mẻ và phức tạp."
        },
        {
          "id": "VACT27-P6-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "According to paragraph 3, why do people often relapse into old habits when they rely purely on willpower?",
          "options": [
            "Because deeply established habit loops are never completely erased from neural pathways and can be re-triggered by stress or fatigue.",
            "Because dopamine stops functioning altogether once a person tries to change a routine.",
            "Because the prefrontal cortex refuses to recognize physical cues in the afternoon.",
            "Because habits can only be formed during early childhood."
          ],
          "answer": 0,
          "explanation": "Đoạn 3 nêu rõ: một khi vòng lặp thói quen đã hằn sâu trong đường dẫn thần kinh, não không bao giờ xóa hẳn nó, nên khi căng thẳng hoặc mệt mỏi quay lại, người chỉ dựa vào ý chí rất dễ tái phạm."
        },
        {
          "id": "VACT27-P6-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "What notable shift happens to dopamine release after a habit has been repeated dozens of times (paragraph 3)?",
          "options": [
            "Dopamine is no longer produced by the brain's reward circuitry.",
            "Dopamine is released exclusively during physical stretching breaks.",
            "Dopamine begins surging as soon as the cue appears—even before the reward arrives—creating craving.",
            "Dopamine shifts from the basal ganglia into the spinal cord."
          ],
          "answer": 2,
          "explanation": "Đoạn 3 nêu rõ: sau nhiều lần lặp lại, dopamine tiết ra ngay khoảnh khắc tín hiệu (cue) xuất hiện chứ không chờ tới lúc phần thưởng đến, tạo ra cơn thèm muốn mạnh mẽ."
        },
        {
          "id": "VACT27-P6-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "In paragraph 4, the word <strong>derailing</strong> is closest in meaning to ______.",
          "options": [
            "disrupting",
            "accelerating",
            "organizing",
            "measuring"
          ],
          "answer": 0,
          "explanation": "'without derailing study momentum' = mà không làm chệch hướng/phá vỡ đà học tập → 'derailing' = làm gián đoạn, phá vỡ ('disrupting')."
        },
        {
          "id": "VACT27-P6-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "According to paragraph 4, how does <strong>“habit substitution”</strong> work?",
          "options": [
            "By eliminating every sensory cue and avoiding all rewards permanently.",
            "By keeping the original cue and aiming for a similar reward while inserting a healthier routine in between.",
            "By punishing oneself whenever afternoon boredom occurs.",
            "By scrolling social media for longer periods until boredom disappears."
          ],
          "answer": 1,
          "explanation": "Đoạn 4 định nghĩa rõ: giữ nguyên tín hiệu (cue) và hướng tới phần thưởng tương tự nhưng hoán đổi hành vi ở giữa bằng một thói quen lành mạnh hơn."
        },
        {
          "id": "VACT27-P6-059",
          "number": 59,
          "difficulty": 2,
          "prompt": "In paragraph 5, leaving an open textbook and notebook on the desk the night before is given as an example of ______.",
          "options": [
            "increasing friction to block an unwanted habit",
            "lowering friction to make a positive habit easier to start",
            "eliminating dopamine spikes during afternoon study",
            "relying on heroic bursts of willpower"
          ],
          "answer": 1,
          "explanation": "Đoạn 5 giải thích rõ: đặt sẵn sách vở mở trên bàn từ tối hôm trước là cách 'giảm lực cản' (lowering friction) để khởi động thói quen tốt dễ dàng hơn."
        },
        {
          "id": "VACT27-P6-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "What can be inferred from the final paragraph about people who consistently maintain productive study habits?",
          "options": [
            "They probably structure their surroundings and cues thoughtfully rather than depending solely on raw self-control.",
            "They possess a basal ganglia that is physically unable to form distracting habits.",
            "They never experience boredom, fatigue, or exam stress during the afternoon.",
            "They avoid using notebooks or flashcards when reviewing difficult subjects."
          ],
          "answer": 0,
          "explanation": "Đoạn 6 chốt lại: sự tiến bộ bền vững ít phụ thuộc vào ý chí bộc phát mà phụ thuộc nhiều hơn vào cách thiết kế tín hiệu, phần thưởng và môi trường vật lý xung quanh."
        }
      ]
    },
    {
      "unitId": "U6-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Giới hạn hàm số dạng vô định 0/0",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-061",
          "number": 61,
          "difficulty": 1,
          "prompt": "Giá trị của giới hạn L = lim<sub>x→2</sub> (x<sup>2</sup> − 5x + 6) / (x<sup>2</sup> − 4) bằng:",
          "options": [
            "−1/2.",
            "−1/4.",
            "1/4.",
            "1/2."
          ],
          "answer": 1,
          "explanation": "Phân tích tử và mẫu thành nhân tử: (x − 2)(x − 3) / [(x − 2)(x + 2)] = (x − 3) / (x + 2). Thay x = 2 ta được L = (2 − 3) / (2 + 2) = −1/4."
        }
      ]
    },
    {
      "unitId": "U6-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Đạo hàm của hàm hợp chứa căn thức",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-062",
          "number": 62,
          "difficulty": 1,
          "prompt": "Cho hàm số f(x) = √(x<sup>2</sup> + 3x + 5). Giá trị đạo hàm f'(1) bằng:",
          "options": [
            "1/2.",
            "2/3.",
            "5/6.",
            "5/3."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức (√u)' = u' / (2√u): f'(x) = (2x + 3) / [2√(x<sup>2</sup> + 3x + 5)]. Tại x = 1: f'(1) = 5 / (2√9) = 5/6."
        }
      ]
    },
    {
      "unitId": "U6-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Đơn điệu hàm bậc ba có tham số ở hệ số a(m)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-063",
          "number": 63,
          "difficulty": 3,
          "prompt": "Có bao nhiêu giá trị nguyên của tham số m để hàm số y = (1/3)(m<sup>2</sup> − 4)x<sup>3</sup> + (m − 2)x<sup>2</sup> − x + 5 nghịch biến trên toàn bộ ℝ?",
          "options": [
            "2.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 1,
          "explanation": "y' = (m<sup>2</sup> − 4)x<sup>2</sup> + 2(m − 2)x − 1. Xét TH1 (m<sup>2</sup> − 4 = 0): với m = 2 ⇒ y' = −1 < 0 ∀x ∈ ℝ (nhận m = 2); với m = −2 ⇒ y' = −8x − 1 đổi dấu (loại). Xét TH2 (m<sup>2</sup> − 4 < 0 ⇔ −2 < m < 2): cần Δ' = (m − 2)<sup>2</sup> + (m<sup>2</sup> − 4) = 2m(m − 2) ≤ 0 ⇔ 0 ≤ m ≤ 2 ⇒ nhận 0 ≤ m < 2. Hợp 2 trường hợp được 0 ≤ m ≤ 2 ⇒ các số nguyên m ∈ {0; 1; 2} (3 giá trị)."
        }
      ]
    },
    {
      "unitId": "U6-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Đơn điệu hàm phân thức 1/1 trên khoảng con (bẫy điểm gián đoạn)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-064",
          "number": 64,
          "difficulty": 3,
          "prompt": "Có bao nhiêu giá trị nguyên của tham số m để hàm số y = (mx − 9) / (x − m) đồng biến trên khoảng (2; +∞)?",
          "options": [
            "4.",
            "5.",
            "6.",
            "7."
          ],
          "answer": 1,
          "explanation": "Đạo hàm y' = (−m<sup>2</sup> + 9) / (x − m)<sup>2</sup>. Để hàm số đồng biến trên (2; +∞) cần đồng thời 2 điều kiện: (1) −m<sup>2</sup> + 9 > 0 ⇔ −3 < m < 3; (2) điểm gián đoạn x = m không thuộc (2; +∞) ⇔ m ≤ 2. Kết hợp được −3 < m ≤ 2 ⇒ m ∈ {−2; −1; 0; 1; 2} (5 giá trị nguyên)."
        }
      ]
    },
    {
      "unitId": "U6-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Quy tắc tính xác suất - Mạch điện mắc song song và nối tiếp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-065",
          "number": 65,
          "difficulty": 2,
          "prompt": "Một mạch điện gồm hai bóng đèn Đ<sub>1</sub>, Đ<sub>2</sub> mắc song song với nhau, sau đó cả cụm này được mắc nối tiếp với bóng đèn Đ<sub>3</sub>. Biết xác suất hoạt động tốt (dẫn điện) của Đ<sub>1</sub>, Đ<sub>2</sub>, Đ<sub>3</sub> lần lượt là 0,8; 0,7 và 0,9 (các bóng hoạt động độc lập). Xác suất để toàn mạch có dòng điện chạy qua bằng:",
          "options": [
            "0,504.",
            "0,810.",
            "0,846.",
            "0,940."
          ],
          "answer": 2,
          "explanation": "Cụm song song (Đ<sub>1</sub> // Đ<sub>2</sub>) dẫn điện khi có ít nhất 1 trong 2 bóng sáng: P<sub>12</sub> = 1 − (1 − 0,8)(1 − 0,7) = 1 − 0,06 = 0,94. Vì cụm này nối tiếp với Đ<sub>3</sub> nên P(mạch thông) = P<sub>12</sub> · P<sub>3</sub> = 0,94 × 0,9 = 0,846."
        }
      ]
    },
    {
      "unitId": "U6-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Xác suất hình học - Bia tròn đồng tâm",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-066",
          "number": 66,
          "difficulty": 2,
          "prompt": "Một tấm bia bắn hình tròn bán kính 10 cm được chia thành ba vùng đồng tâm: vùng tâm (vàng) bán kính 4 cm, vành khuyên giữa (bạc) nằm giữa bán kính 4 cm và 8 cm, và vành khuyên ngoài cùng (đồng) từ 8 cm đến 10 cm. Giả sử một mũi tên bắn trúng bia tại vị trí phân bố đều trên toàn bộ diện tích bia. Xác suất để mũi tên rơi vào <strong>vành khuyên màu bạc</strong> bằng:",
          "options": [
            "16%.",
            "36%.",
            "48%.",
            "64%."
          ],
          "answer": 2,
          "explanation": "Diện tích toàn bia S = π·10<sup>2</sup> = 100π cm<sup>2</sup>. Diện tích vành khuyên màu bạc S<sub>bạc</sub> = π(8<sup>2</sup> − 4<sup>2</sup>) = 48π cm<sup>2</sup>. Xác suất hình học P = 48π / 100π = 48%."
        }
      ]
    },
    {
      "unitId": "U6-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Điều kiện tồn tại chu trình Euler",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-067",
          "number": 67,
          "difficulty": 2,
          "prompt": "Xét bốn đơn đồ thị vô hướng liên thông gồm 5 đỉnh có dãy bậc các đỉnh như bên dưới. Đồ thị nào tồn tại <strong>chu trình Euler</strong> (đi qua mỗi cạnh đúng một lần rồi quay về đỉnh xuất phát)?",
          "options": [
            "Đồ thị có dãy bậc các đỉnh là (2; 2; 4; 4; 4).",
            "Đồ thị có dãy bậc các đỉnh là (2; 3; 3; 4; 4).",
            "Đồ thị có dãy bậc các đỉnh là (1; 3; 3; 3; 4).",
            "Đồ thị có dãy bậc các đỉnh là (1; 2; 2; 3; 4)."
          ],
          "answer": 0,
          "explanation": "Theo định lí Euler, một đồ thị vô hướng liên thông có chu trình Euler khi và chỉ khi mọi đỉnh của nó đều có bậc chẵn. Chỉ dãy bậc (2; 2; 4; 4; 4) thỏa mãn điều kiện này."
        }
      ]
    },
    {
      "unitId": "U6-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình lượng giác trên đoạn",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-068",
          "number": 68,
          "difficulty": 2,
          "prompt": "Tổng tất cả các nghiệm của phương trình sin 2x = 1/2 thuộc đoạn [0; π] bằng:",
          "options": [
            "π/4.",
            "π/2.",
            "3π/4.",
            "π."
          ],
          "answer": 1,
          "explanation": "Với x ∈ [0; π] ⇒ 2x ∈ [0; 2π]. Khi đó sin 2x = 1/2 ⇔ 2x = π/6 hoặc 2x = 5π/6 ⇔ x = π/12 hoặc x = 5π/12. Tổng hai nghiệm = π/12 + 5π/12 = 6π/12 = π/2."
        }
      ]
    },
    {
      "unitId": "U6-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Vectơ trong không gian Oxyz - Côsin góc giữa hai vectơ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-069",
          "number": 69,
          "difficulty": 1,
          "prompt": "Trong không gian tọa độ Oxyz, cho hai vectơ a = (2; −1; 2) và b = (1; 2; 2). Giá trị cos(a, b) bằng:",
          "options": [
            "2/9.",
            "4/9.",
            "5/9.",
            "2/3."
          ],
          "answer": 1,
          "explanation": "Ta có a·b = 2·1 + (−1)·2 + 2·2 = 4; |a| = √(4 + 1 + 4) = 3; |b| = √(1 + 4 + 4) = 3. Suy ra cos(a, b) = 4 / (3 × 3) = 4/9."
        }
      ]
    },
    {
      "unitId": "U6-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Nguyên hàm thỏa điều kiện ban đầu",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-070",
          "number": 70,
          "difficulty": 1,
          "prompt": "Cho F(x) là một nguyên hàm của hàm số f(x) = 3x<sup>2</sup> − 4x + 1 thỏa mãn F(1) = 4. Giá trị F(2) bằng:",
          "options": [
            "4.",
            "5.",
            "6.",
            "8."
          ],
          "answer": 2,
          "explanation": "F(x) = ∫(3x<sup>2</sup> − 4x + 1)dx = x<sup>3</sup> − 2x<sup>2</sup> + x + C. Từ F(1) = 1 − 2 + 1 + C = 4 ⇒ C = 4. Vậy F(2) = 8 − 8 + 2 + 4 = 6."
        }
      ]
    },
    {
      "unitId": "U6-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Tích phân bằng phương pháp đổi biến",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Giá trị của tích phân I = ∫<sub>0</sub><sup>1</sup> 2x(x<sup>2</sup> + 1)<sup>3</sup>dx bằng:",
          "options": [
            "7/4.",
            "15/4.",
            "4.",
            "17/4."
          ],
          "answer": 1,
          "explanation": "Đặt u = x<sup>2</sup> + 1 ⇒ du = 2x dx. Đổi cận: x = 0 ⇒ u = 1; x = 1 ⇒ u = 2. Khi đó I = ∫<sub>1</sub><sup>2</sup> u<sup>3</sup>du = (u<sup>4</sup> / 4)|<sub>1</sub><sup>2</sup> = 16/4 − 1/4 = 15/4."
        }
      ]
    },
    {
      "unitId": "U6-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Tối ưu hóa vận tốc và chi phí vận tải",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P6-072",
          "number": 72,
          "difficulty": 3,
          "prompt": "Một tàu chở hàng chạy quãng đường 100 km với vận tốc không đổi v (km/h, v > 0). Biết tổng chi phí vận hành trong mỗi giờ chạy gồm chi phí nhiên liệu 0,01v<sup>3</sup> (nghìn đồng/giờ) và chi phí cố định 160 (nghìn đồng/giờ). Để tổng chi phí cho cả chuyến đi 100 km đạt giá trị <strong>nhỏ nhất</strong>, tàu nên chạy với vận tốc v bằng:",
          "options": [
            "15 km/h.",
            "20 km/h.",
            "25 km/h.",
            "30 km/h."
          ],
          "answer": 1,
          "explanation": "Thời gian chạy là 100/v (giờ) ⇒ tổng chi phí C(v) = (100/v)·(0,01v<sup>3</sup> + 160) = v<sup>2</sup> + 16.000/v. Đạo hàm C'(v) = 2v − 16.000/v<sup>2</sup> = 0 ⇔ v<sup>3</sup> = 8.000 ⇔ v = 20 km/h (khi đó chi phí nhỏ nhất bằng 1.200 nghìn đồng)."
        }
      ]
    },
    {
      "unitId": "U6-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Đơn điệu hàm hợp phân thức lượng giác",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Cho hàm số y = (3sin x − m) / (sin x − m) với m là tham số thực, xét trên khoảng (0; π/2).</p>",
      "questions": [
        {
          "id": "VACT27-P6-073",
          "number": 73,
          "difficulty": 3,
          "prompt": "Tập hợp tất cả các giá trị thực của tham số m để hàm số đã cho <strong>nghịch biến</strong> trên khoảng (0; π/2) là:",
          "options": [
            "m > 0.",
            "m ≥ 1.",
            "0 < m ≤ 1.",
            "m ≤ 0."
          ],
          "answer": 1,
          "explanation": "Đặt t = sin x. Trên (0; π/2), t đồng biến từ 0 đến 1 nên hàm y(x) nghịch biến trên (0; π/2) ⇔ g(t) = (3t − m)/(t − m) nghịch biến trên (0; 1). Ta có g'(t) = −2m / (t − m)<sup>2</sup> < 0 ⇔ m > 0, đồng thời điểm gián đoạn t = m ∉ (0; 1) ⇔ m ≤ 0 hoặc m ≥ 1. Giao hai điều kiện thu được m ≥ 1."
        },
        {
          "id": "VACT27-P6-074",
          "number": 74,
          "difficulty": 2,
          "prompt": "Có bao nhiêu giá trị nguyên của tham số m thuộc đoạn [−5; 5] để hàm số đã cho nghịch biến trên khoảng (0; π/2)?",
          "options": [
            "4.",
            "5.",
            "6.",
            "10."
          ],
          "answer": 1,
          "explanation": "Kết hợp điều kiện m ≥ 1 với m ∈ [−5; 5] và m ∈ ℤ, ta có m ∈ {1; 2; 3; 4; 5}, gồm đúng 5 giá trị nguyên."
        }
      ]
    },
    {
      "unitId": "U6-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học Oxyz - Phương trình mặt phẳng đoạn chắn & Khoảng cách",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Trong không gian tọa độ Oxyz, cho mặt phẳng (P) đi qua ba điểm A(3; 0; 0), B(0; 3; 0) và C(0; 0; 6).</p>",
      "questions": [
        {
          "id": "VACT27-P6-075",
          "number": 75,
          "difficulty": 1,
          "prompt": "Phương trình tổng quát của mặt phẳng (P) là:",
          "options": [
            "2x + 2y + z − 6 = 0.",
            "x + y + 2z − 6 = 0.",
            "2x + 2y + z + 6 = 0.",
            "3x + 3y + 6z − 1 = 0."
          ],
          "answer": 0,
          "explanation": "Áp dụng phương trình mặt phẳng theo đoạn chắn: x/3 + y/3 + z/6 = 1. Quy đồng nhân hai vế với 6 thu được 2x + 2y + z − 6 = 0."
        },
        {
          "id": "VACT27-P6-076",
          "number": 76,
          "difficulty": 1,
          "prompt": "Khoảng cách từ gốc tọa độ O(0; 0; 0) đến mặt phẳng (P) bằng:",
          "options": [
            "1.",
            "2.",
            "3.",
            "6."
          ],
          "answer": 1,
          "explanation": "d(O, (P)) = |2·0 + 2·0 + 0 − 6| / √(2<sup>2</sup> + 2<sup>2</sup> + 1<sup>2</sup>) = 6 / 3 = 2."
        }
      ]
    },
    {
      "unitId": "U6-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Bài toán ngược xác suất biến cố độc lập",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Ba cảm biến báo cháy độc lập S<sub>1</sub>, S<sub>2</sub>, S<sub>3</sub> có xác suất phát hiện khói thành công lần lượt là <strong>x</strong>, <strong>y</strong> và <strong>0,5</strong>. Biết rằng xác suất để cả ba cảm biến cùng phát hiện được khói là <strong>0,24</strong> và xác suất để cả ba cảm biến cùng bỏ sót khói là <strong>0,04</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P6-077",
          "number": 77,
          "difficulty": 2,
          "prompt": "Giá trị của tích P = x · y bằng:",
          "options": [
            "0,12.",
            "0,24.",
            "0,48.",
            "0,56."
          ],
          "answer": 2,
          "explanation": "Do 3 cảm biến hoạt động độc lập: P(cả 3 phát hiện) = x · y · 0,5 = 0,24 ⇒ x · y = 0,24 / 0,5 = 0,48."
        },
        {
          "id": "VACT27-P6-078",
          "number": 78,
          "difficulty": 3,
          "prompt": "Giá trị của tổng S = x + y bằng:",
          "options": [
            "1,20.",
            "1,30.",
            "1,40.",
            "1,50."
          ],
          "answer": 2,
          "explanation": "Từ P(cả 3 bỏ sót) = (1 − x)(1 − y)(1 − 0,5) = 0,04 ⇒ (1 − x)(1 − y) = 0,08 ⇔ 1 − (x + y) + xy = 0,08. Thay xy = 0,48 ⇒ x + y = 1 + 0,48 − 0,08 = 1,40."
        }
      ]
    },
    {
      "unitId": "U6-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Cực trị & Tiệm cận hàm bậc hai trên bậc nhất chứa tham số",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số y = (x<sup>2</sup> + mx + 1) / (x + 1) (với m là tham số thực) có đồ thị là (C<sub>m</sub>).</p>",
      "questions": [
        {
          "id": "VACT27-P6-079",
          "number": 79,
          "difficulty": 2,
          "prompt": "Điều kiện của tham số m để hàm số đã cho có hai điểm cực trị phân biệt là:",
          "options": [
            "m < 2.",
            "m > 2.",
            "m ≤ 2.",
            "m ≠ 2."
          ],
          "answer": 0,
          "explanation": "Viết lại y = x + (m − 1) + (2 − m) / (x + 1). Đạo hàm y' = 1 − (2 − m) / (x + 1)<sup>2</sup> = 0 ⇔ (x + 1)<sup>2</sup> = 2 − m. Phương trình có 2 nghiệm phân biệt khác −1 khi và chỉ khi 2 − m > 0 ⇔ m < 2."
        },
        {
          "id": "VACT27-P6-080",
          "number": 80,
          "difficulty": 1,
          "prompt": "Khi m = −2, đường tiệm cận xiên của đồ thị (C<sub>−2</sub>) có phương trình là:",
          "options": [
            "y = x − 1.",
            "y = x − 3.",
            "y = x + 3.",
            "y = x − 2."
          ],
          "answer": 1,
          "explanation": "Thay m = −2 vào biểu thức chia đa thức: y = x + (−2 − 1) + 4 / (x + 1) = x − 3 + 4 / (x + 1) ⇒ tiệm cận xiên là y = x − 3."
        },
        {
          "id": "VACT27-P6-081",
          "number": 81,
          "difficulty": 2,
          "prompt": "Khi m = −2, giá trị cực đại y<sub>CĐ</sub> và giá trị cực tiểu y<sub>CT</sub> của hàm số lần lượt là:",
          "options": [
            "y<sub>CĐ</sub> = −8 và y<sub>CT</sub> = 0.",
            "y<sub>CĐ</sub> = 0 và y<sub>CT</sub> = −8.",
            "y<sub>CĐ</sub> = −4 và y<sub>CT</sub> = 4.",
            "y<sub>CĐ</sub> = −6 và y<sub>CT</sub> = 2."
          ],
          "answer": 0,
          "explanation": "Khi m = −2: y' = 1 − 4/(x + 1)<sup>2</sup> = 0 ⇔ (x + 1)<sup>2</sup> = 4 ⇔ x = −3 hoặc x = 1. Xét dấu y': cực đại tại x = −3 cho y<sub>CĐ</sub> = −3 − 3 + 4/(−2) = −8; cực tiểu tại x = 1 cho y<sub>CT</sub> = 1 − 3 + 4/2 = 0."
        }
      ]
    },
    {
      "unitId": "U6-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp chọn nhóm có điều kiện ràng buộc",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Một câu lạc bộ STEM gồm <strong>6 học sinh nam</strong> và <strong>4 học sinh nữ</strong>. Giáo viên phụ trách cần chọn ra một đội dự thi gồm đúng <strong>5 học sinh</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P6-082",
          "number": 82,
          "difficulty": 1,
          "prompt": "Tổng số cách chọn ngẫu nhiên 5 học sinh bất kỳ từ câu lạc bộ bằng:",
          "options": [
            "120.",
            "210.",
            "252.",
            "300."
          ],
          "answer": 2,
          "explanation": "Chọn 5 học sinh từ 10 học sinh không phân biệt thứ tự có C<sub>10</sub><sup>5</sup> = 252 cách."
        },
        {
          "id": "VACT27-P6-083",
          "number": 83,
          "difficulty": 1,
          "prompt": "Số cách chọn đội dự thi gồm đúng <strong>3 học sinh nam và 2 học sinh nữ</strong> bằng:",
          "options": [
            "60.",
            "90.",
            "120.",
            "150."
          ],
          "answer": 2,
          "explanation": "Chọn 3 nam từ 6 nam có C<sub>6</sub><sup>3</sup> = 20 cách; chọn 2 nữ từ 4 nữ có C<sub>4</sub><sup>2</sup> = 6 cách. Theo quy tắc nhân có 20 × 6 = 120 cách."
        },
        {
          "id": "VACT27-P6-084",
          "number": 84,
          "difficulty": 2,
          "prompt": "Số cách chọn đội dự thi có <strong>ít nhất 1 học sinh nữ</strong> bằng:",
          "options": [
            "240.",
            "246.",
            "248.",
            "250."
          ],
          "answer": 1,
          "explanation": "Dùng phần bù (chọn cả 5 đều là nam có C<sub>6</sub><sup>5</sup> = 6 cách): số cách có ít nhất 1 nữ = C<sub>10</sub><sup>5</sup> − C<sub>6</sub><sup>5</sup> = 252 − 6 = 246 cách."
        }
      ]
    },
    {
      "unitId": "U6-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Đường Hypebol",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Trong mặt phẳng tọa độ Oxy, cho hypebol (H) có phương trình chính tắc x<sup>2</sup>/16 − y<sup>2</sup>/9 = 1 với hai tiêu điểm F<sub>1</sub>, F<sub>2</sub>.</p>",
      "questions": [
        {
          "id": "VACT27-P6-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Tiêu cự F<sub>1</sub>F<sub>2</sub> của hypebol (H) bằng:",
          "options": [
            "5.",
            "8.",
            "10.",
            "14."
          ],
          "answer": 2,
          "explanation": "Với hypebol, c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> = 16 + 9 = 25 ⇒ c = 5 ⇒ tiêu cự F<sub>1</sub>F<sub>2</sub> = 2c = 10."
        },
        {
          "id": "VACT27-P6-086",
          "number": 86,
          "difficulty": 1,
          "prompt": "Tâm sai e của hypebol (H) bằng:",
          "options": [
            "0,80.",
            "1,25.",
            "1,67.",
            "2,50."
          ],
          "answer": 1,
          "explanation": "Ta có a = √16 = 4 và c = 5 ⇒ tâm sai e = c / a = 5 / 4 = 1,25."
        },
        {
          "id": "VACT27-P6-087",
          "number": 87,
          "difficulty": 2,
          "prompt": "Xét điểm M thuộc nhánh bên phải của hypebol (H) (nên MF<sub>1</sub> > MF<sub>2</sub>) thỏa mãn MF<sub>1</sub> = 11. Độ dài đoạn thẳng MF<sub>2</sub> bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 1,
          "explanation": "Theo định nghĩa hypebol, |MF<sub>1</sub> − MF<sub>2</sub>| = 2a = 8. Vì MF<sub>1</sub> > MF<sub>2</sub> và MF<sub>1</sub> = 11 ⇒ MF<sub>2</sub> = 11 − 8 = 3."
        }
      ]
    },
    {
      "unitId": "U6-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Mặt cầu ngoại tiếp hình chóp",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho hình chóp S.ABCD có đáy ABCD là hình chữ nhật với AB = 3a, AD = 4a; cạnh bên SA vuông góc với mặt phẳng đáy (ABCD) và SA = 12a.</p>",
      "questions": [
        {
          "id": "VACT27-P6-088",
          "number": 88,
          "difficulty": 1,
          "prompt": "Thể tích V của khối chóp S.ABCD bằng:",
          "options": [
            "24a<sup>3</sup>.",
            "36a<sup>3</sup>.",
            "48a<sup>3</sup>.",
            "144a<sup>3</sup>."
          ],
          "answer": 2,
          "explanation": "Diện tích đáy S<sub>ABCD</sub> = 3a · 4a = 12a<sup>2</sup> ⇒ thể tích V = (1/3)·12a<sup>2</sup>·12a = 48a<sup>3</sup>."
        },
        {
          "id": "VACT27-P6-089",
          "number": 89,
          "difficulty": 2,
          "prompt": "Bán kính R của mặt cầu ngoại tiếp hình chóp S.ABCD bằng:",
          "options": [
            "5a / 2.",
            "13a / 2.",
            "13a.",
            "15a / 2."
          ],
          "answer": 1,
          "explanation": "Vì SA ⊥ (ABCD) và đáy ABCD là hình chữ nhật nên tâm mặt cầu ngoại tiếp là trung điểm cạnh SC ⇒ bán kính R = SC / 2 = √(AB<sup>2</sup> + AD<sup>2</sup> + SA<sup>2</sup>) / 2 = √(9 + 16 + 144)a / 2 = 13a / 2."
        },
        {
          "id": "VACT27-P6-090",
          "number": 90,
          "difficulty": 2,
          "prompt": "Diện tích S của mặt cầu ngoại tiếp hình chóp S.ABCD bằng:",
          "options": [
            "144πa<sup>2</sup>.",
            "169πa<sup>2</sup>.",
            "196πa<sup>2</sup>.",
            "676πa<sup>2</sup>."
          ],
          "answer": 1,
          "explanation": "Diện tích mặt cầu S = 4πR<sup>2</sup> = 4π · (13a / 2)<sup>2</sup> = 169πa<sup>2</sup>."
        }
      ]
    },
    {
      "unitId": "U6-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Chuỗi mệnh đề kéo theo & Phản đảo (Chuẩn ĐGNL 2026)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Một tập đoàn phân công 5 phòng ban gồm <strong>Kỹ thuật (K), Kho vận (V), Pháp chế (P), Tài chính (T), Nhân sự (N)</strong> trực điều hành luân phiên từ <strong>Thứ Hai đến Thứ Sáu</strong> (mỗi ngày đúng 1 phòng ban khác nhau). Lịch trực phải tuân thủ đầy đủ 5 quy tắc điều kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li>(1) Nếu Thứ Hai là <strong>K</strong> thì cả Thứ Ba và Thứ Tư đều không phải là <strong>P</strong>.</li><li>(2) Nếu Thứ Tư là <strong>P</strong> thì cả Thứ Ba và Thứ Năm đều không phải là <strong>V</strong> và cũng không phải là <strong>T</strong>.</li><li>(3) Nếu Thứ Sáu là <strong>K</strong> thì Thứ Hai phải là <strong>V</strong>.</li><li>(4) Nếu cả Thứ Hai và Thứ Ba đều không phải là <strong>K</strong> thì Thứ Năm phải là <strong>T</strong>.</li><li>(5) Nếu Thứ Năm là <strong>P</strong> thì Thứ Ba phải là <strong>V</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P6-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Nếu Thứ Hai là <strong>Nhân sự (N)</strong> và Thứ Ba là <strong>Kho vận (V)</strong>, thì phòng <strong>Kỹ thuật (K)</strong> bắt buộc trực vào thứ mấy?",
          "options": [
            "Thứ Tư.",
            "Thứ Năm.",
            "Thứ Sáu.",
            "Thứ Tư hoặc Thứ Sáu."
          ],
          "answer": 0,
          "explanation": "Vì Thứ Hai = N (≠ K) và Thứ Ba = V (≠ K), theo quy tắc (4) ⇒ Thứ Năm bắt buộc là T. Mặt khác Thứ Hai = N (≠ V), dùng phản đảo quy tắc (3) ⇒ Thứ Sáu ≠ K. Vậy phòng K chỉ còn duy nhất một vị trí là Thứ Tư (lịch duy nhất: N – V – K – T – P)."
        },
        {
          "id": "VACT27-P6-092",
          "number": 92,
          "difficulty": 2,
          "prompt": "Lịch trực nào sau đây (theo thứ tự từ Thứ Hai đến Thứ Sáu) là <strong>hợp lệ</strong>?",
          "options": [
            "K – P – V – T – N.",
            "N – V – T – P – K.",
            "V – T – P – N – K.",
            "K – V – N – P – T."
          ],
          "answer": 3,
          "explanation": "Kiểm tra: A vi phạm (1) (Thứ Hai = K nhưng Thứ Ba = P); B vi phạm (3) (Thứ Sáu = K nhưng Thứ Hai ≠ V); C vi phạm (2) (Thứ Tư = P nhưng Thứ Ba = T). Chỉ D (K – V – N – P – T) thỏa mãn trọn vẹn cả 5 quy tắc."
        },
        {
          "id": "VACT27-P6-093",
          "number": 93,
          "difficulty": 3,
          "prompt": "Khẳng định nào sau đây <strong>luôn đúng 100%</strong> trong mọi lịch trực hợp lệ?",
          "options": [
            "Nếu Thứ Tư là P thì Thứ Ba bắt buộc phải là K.",
            "Nếu Thứ Sáu là K thì Thứ Tư không thể là N.",
            "Nếu Thứ Ba là V thì Thứ Năm bắt buộc phải là P.",
            "Nếu Thứ Hai là V thì Thứ Sáu bắt buộc phải là K."
          ],
          "answer": 0,
          "explanation": "Giả sử Thứ Tư = P. Theo phản đảo của quy tắc (1) ⇒ Thứ Hai ≠ K. Theo quy tắc (2) ⇒ Thứ Năm ≠ T ⇒ theo phản đảo của quy tắc (4), Thứ Hai hoặc Thứ Ba phải là K. Kết hợp với Thứ Hai ≠ K ⇒ Thứ Ba bắt buộc phải là K! (Các phương án còn lại đều có lịch hợp lệ phản bác, ví dụ: V–P–N–T–K, K–V–T–N–P và V–K–P–N–T)."
        }
      ]
    },
    {
      "unitId": "U6-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Sắp xếp bất đối xứng 7 người trong tòa nhà 5 tầng",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Bảy chuyên gia gồm <strong>An, Bảo, Châu, Đạt, Giang, Hoa, Lâm</strong> làm việc trong một tòa nhà 5 tầng (đánh số từ <strong>tầng 1 đến tầng 5</strong>). Biết các tầng 1, 3 và 5 mỗi tầng chỉ có đúng <strong>1 phòng</strong>; riêng <strong>tầng 2 và tầng 4</strong> mỗi tầng có <strong>2 phòng</strong> (tổng cộng 7 phòng, mỗi chuyên gia ở một phòng riêng). Các dữ kiện bố trí như sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>An</strong> ở tầng 1.</li><li><strong>Châu</strong> ở một tầng mang số lẻ và cao hơn tầng của <strong>An</strong>.</li><li><strong>Bảo</strong> ở tầng cao hơn <strong>Châu</strong> và thấp hơn <strong>Hoa</strong>.</li><li>Giữa tầng của <strong>Đạt</strong> và tầng của <strong>Hoa</strong> có đúng 2 tầng khác.</li><li><strong>Giang</strong> và <strong>Lâm</strong> không làm việc ở cùng một tầng.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P6-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Ai là người <strong>chắc chắn</strong> làm việc ở <strong>tầng 5</strong>?",
          "options": [
            "Bảo.",
            "Châu.",
            "Đạt.",
            "Hoa."
          ],
          "answer": 3,
          "explanation": "An = tầng 1. Châu ở tầng lẻ cao hơn An ⇒ Châu ∈ {3, 5}. Vì Châu < Bảo < Hoa nên Châu không thể ở tầng 5 ⇒ bắt buộc Châu = tầng 3, Bảo = tầng 4 và Hoa = tầng 5."
        },
        {
          "id": "VACT27-P6-095",
          "number": 95,
          "difficulty": 2,
          "prompt": "Chuyên gia nào sau đây <strong>chắc chắn</strong> làm việc ở <strong>tầng 2</strong>?",
          "options": [
            "Bảo.",
            "Châu.",
            "Đạt.",
            "Hoa."
          ],
          "answer": 2,
          "explanation": "Đã xác định Hoa = tầng 5. Vì giữa tầng của Đạt và Hoa có đúng 2 tầng khác (tầng 3 và tầng 4) ⇒ Đạt chắc chắn làm việc ở tầng 2."
        },
        {
          "id": "VACT27-P6-096",
          "number": 96,
          "difficulty": 2,
          "prompt": "Nếu <strong>Giang</strong> làm việc cùng tầng với <strong>Đạt</strong>, thì ai làm việc <strong>cùng tầng với Bảo</strong>?",
          "options": [
            "An.",
            "Châu.",
            "Hoa.",
            "Lâm."
          ],
          "answer": 3,
          "explanation": "Tầng 1 (An), tầng 3 (Châu) và tầng 5 (Hoa) đã kín phòng. Hai phòng trống còn lại nằm ở tầng 2 (cùng Đạt) và tầng 4 (cùng Bảo). Do Giang và Lâm không cùng tầng nên nếu Giang ở tầng 2 cùng Đạt thì Lâm bắt buộc ở tầng 4 cùng Bảo."
        }
      ]
    },
    {
      "unitId": "U6-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Biểu đồ miền 100% & Tính ngược 2 bước",
      "passage": "<p class='mb-2'><strong>Dựa vào biểu đồ miền dưới đây để trả lời các câu từ 97 đến 99:</strong></p><div class=\"rounded-2xl border border-slate-200 bg-white overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Biểu đồ miền thể hiện cơ cấu giá trị xuất khẩu theo nhóm ngành của vùng kinh tế Z giai đoạn 2015 – 2024 (đơn vị: %)</div><div class=\"p-3 sm:p-4\"><svg viewBox=\"0 0 560 255\" class=\"w-full h-auto block\" role=\"img\" aria-label=\"Biểu đồ miền cơ cấu xuất khẩu vùng kinh tế Z giai đoạn 2015 - 2024\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"60\" y1=\"25\" x2=\"510\" y2=\"25\" /><line x1=\"60\" y1=\"65\" x2=\"510\" y2=\"65\" /><line x1=\"60\" y1=\"105\" x2=\"510\" y2=\"105\" /><line x1=\"60\" y1=\"145\" x2=\"510\" y2=\"145\" /><line x1=\"60\" y1=\"185\" x2=\"510\" y2=\"185\" /><line x1=\"60\" y1=\"225\" x2=\"510\" y2=\"225\" stroke=\"#94A3B8\" /></g><polygon points=\"80,25 215,25 350,25 485,25 485,85 350,75 215,65 80,55\" fill=\"#BFDBFE\" stroke=\"#60A5FA\" stroke-width=\"1.2\" /><polygon points=\"80,55 215,65 350,75 485,85 485,185 350,165 215,155 80,145\" fill=\"#3B82F6\" fill-opacity=\"0.82\" stroke=\"#2563EB\" stroke-width=\"1.2\" /><polygon points=\"80,145 215,155 350,165 485,185 485,225 350,225 215,225 80,225\" fill=\"#1E3A8A\" fill-opacity=\"0.90\" stroke=\"#1E3A8A\" stroke-width=\"1.2\" /><g stroke=\"#FFFFFF\" stroke-opacity=\"0.35\" stroke-width=\"1\" stroke-dasharray=\"3,3\"><line x1=\"215\" y1=\"25\" x2=\"215\" y2=\"225\" /><line x1=\"350\" y1=\"25\" x2=\"350\" y2=\"225\" /></g><g fill=\"#475569\" font-size=\"11\" font-family=\"sans-serif\" text-anchor=\"end\"><text x=\"52\" y=\"29\">100%</text><text x=\"52\" y=\"69\">80%</text><text x=\"52\" y=\"109\">60%</text><text x=\"52\" y=\"149\">40%</text><text x=\"52\" y=\"189\">20%</text><text x=\"52\" y=\"229\">0%</text></g><g fill=\"#0F172A\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\"><text x=\"80\" y=\"245\">2015</text><text x=\"215\" y=\"245\">2018</text><text x=\"350\" y=\"245\">2021</text><text x=\"485\" y=\"245\">2024</text></g><g fill=\"#1E3A8A\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\"><text x=\"96\" y=\"44\">15%</text><text x=\"215\" y=\"49\">20%</text><text x=\"350\" y=\"54\">25%</text><text x=\"468\" y=\"59\">30%</text></g><g fill=\"#FFFFFF\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\"><text x=\"96\" y=\"104\">45%</text><text x=\"215\" y=\"114\">45%</text><text x=\"350\" y=\"124\">45%</text><text x=\"468\" y=\"139\">50%</text></g><g fill=\"#FFFFFF\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\"><text x=\"96\" y=\"190\">40%</text><text x=\"215\" y=\"195\">35%</text><text x=\"350\" y=\"200\">30%</text><text x=\"468\" y=\"210\">20%</text></g></svg><div class=\"flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 mt-2.5 pt-2.5 border-t border-slate-100 text-xs text-slate-700 font-medium\"><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-3 h-3 rounded-sm\" style=\"background:#1E3A8A\"></span>Nông – Thủy sản</span><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-3 h-3 rounded-sm\" style=\"background:#3B82F6\"></span>Công nghiệp chế biến</span><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-3 h-3 rounded-sm\" style=\"background:#BFDBFE;border:1px solid #60A5FA\"></span>Dịch vụ – Công nghệ</span></div></div></div>",
      "questions": [
        {
          "id": "VACT27-P6-097",
          "number": 97,
          "difficulty": 1,
          "prompt": "Trong giai đoạn 2015 – 2024, nhóm ngành nào có <strong>biên độ thay đổi tỷ trọng (tính theo điểm phần trăm)</strong> lớn nhất?",
          "options": [
            "Nông – Thủy sản (thay đổi 20 điểm phần trăm).",
            "Công nghiệp chế biến (thay đổi 15 điểm phần trăm).",
            "Dịch vụ – Công nghệ (thay đổi 20 điểm phần trăm).",
            "Cả ba nhóm ngành đều thay đổi cùng một biên độ bằng nhau."
          ],
          "answer": 0,
          "explanation": "So sánh giai đoạn 2015 → 2024: Nông – Thủy sản giảm từ 40% xuống 20% (biên độ 20 điểm %); Dịch vụ – Công nghệ tăng từ 15% lên 30% (15 điểm %); Công nghiệp chế biến tăng từ 45% lên 50% (5 điểm %). Lớn nhất là Nông – Thủy sản."
        },
        {
          "id": "VACT27-P6-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "Giả sử năm 2021, giá trị xuất khẩu của nhóm <strong>Nông – Thủy sản</strong> đạt <strong>18 tỉ USD</strong>. Giá trị xuất khẩu của nhóm <strong>Công nghiệp chế biến</strong> trong năm 2021 bằng:",
          "options": [
            "24 tỉ USD.",
            "27 tỉ USD.",
            "30 tỉ USD.",
            "36 tỉ USD."
          ],
          "answer": 1,
          "explanation": "Năm 2021, Nông – Thủy sản chiếm 30% tương ứng 18 tỉ USD ⇒ tổng giá trị xuất khẩu năm 2021 = 18 / 0,30 = 60 tỉ USD. Công nghiệp chế biến chiếm 45% ⇒ đạt 60 × 0,45 = 27 tỉ USD."
        },
        {
          "id": "VACT27-P6-099",
          "number": 99,
          "difficulty": 3,
          "prompt": "Biết rằng tổng giá trị xuất khẩu của vùng kinh tế Z năm 2024 <strong>tăng 20%</strong> so với năm 2021. Hỏi giá trị xuất khẩu thực tế (tỉ USD) của nhóm <strong>Dịch vụ – Công nghệ</strong> năm 2024 đã tăng bao nhiêu phần trăm (%) so với năm 2021?",
          "options": [
            "20%.",
            "25%.",
            "36%.",
            "44%."
          ],
          "answer": 3,
          "explanation": "Gọi tổng xuất khẩu năm 2021 là T ⇒ tổng năm 2024 là 1,20T. Giá trị Dịch vụ – Công nghệ năm 2021 = 0,25T; năm 2024 = 0,30 × 1,20T = 0,36T. Tốc độ tăng trưởng = (0,36T − 0,25T) / 0,25T × 100% = (0,11 / 0,25) × 100% = 44%."
        }
      ]
    },
    {
      "unitId": "U6-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Bảng dữ liệu khuyết ô trống & Bình quân gia quyền",
      "passage": "<p class='mb-2'><strong>Dựa vào bảng số liệu bị khuyết một số ô dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Một cửa hàng nông sản sạch ghi lại sản lượng bán ra (kg) và đơn giá bán (nghìn đồng/kg) của 3 mặt hàng trong 3 ngày liên tiếp. Biết <strong>Giá bán trung bình 3 ngày = Tổng doanh thu 3 ngày / Tổng sản lượng 3 ngày</strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Thống kê sản lượng (kg) và giá bán (nghìn đồng/kg) của 3 mặt hàng nông sản trong 3 ngày</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Mặt hàng</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Ngày 1 (SL / Giá)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Ngày 2 (SL / Giá)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Ngày 3 (SL / Giá)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Giá bán TB 3 ngày</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Xoài cát</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">20 kg / 40 nghìn</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\"><strong>[?]</strong> kg / 25 nghìn</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">30 kg / 30 nghìn</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">30 nghìn/kg</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Thanh long</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">30 kg / 20 nghìn</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\"><strong>[?]</strong> kg / 15 nghìn</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">25 kg / 24 nghìn</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\"><strong>[?]</strong> nghìn/kg</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Bưởi da xanh</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">15 kg / 30 nghìn</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">25 kg / 28 nghìn</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">20 kg / 32 nghìn</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">29,83 nghìn/kg</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P6-100",
          "number": 100,
          "difficulty": 2,
          "prompt": "Sản lượng <strong>Xoài cát</strong> bán được trong <strong>Ngày 2</strong> bằng:",
          "options": [
            "25 kg.",
            "30 kg.",
            "40 kg.",
            "50 kg."
          ],
          "answer": 2,
          "explanation": "Gọi x (kg) là sản lượng Xoài cát Ngày 2. Ta có phương trình giá bán trung bình: (20·40 + 25x + 30·30) / (20 + x + 30) = 30 ⇔ 1.700 + 25x = 1.500 + 30x ⇔ 5x = 200 ⇔ x = 40 kg."
        },
        {
          "id": "VACT27-P6-101",
          "number": 101,
          "difficulty": 3,
          "prompt": "Biết rằng tổng sản lượng <strong>Thanh long</strong> bán được trong cả 3 ngày ít hơn tổng sản lượng <strong>Xoài cát</strong> đúng <strong>15 kg</strong>. Giá bán trung bình 3 ngày của <strong>Thanh long</strong> bằng:",
          "options": [
            "19,5 nghìn/kg.",
            "20,0 nghìn/kg.",
            "20,5 nghìn/kg.",
            "21,0 nghìn/kg."
          ],
          "answer": 1,
          "explanation": "Tổng sản lượng Xoài cát 3 ngày = 20 + 40 + 30 = 90 kg ⇒ tổng sản lượng Thanh long = 90 − 15 = 75 kg ⇒ sản lượng Thanh long Ngày 2 = 75 − 30 − 25 = 20 kg. Tổng doanh thu Thanh long = 30·20 + 20·15 + 25·24 = 600 + 300 + 600 = 1.500 nghìn đồng ⇒ giá trung bình = 1.500 / 75 = 20,0 nghìn/kg."
        },
        {
          "id": "VACT27-P6-102",
          "number": 102,
          "difficulty": 2,
          "prompt": "Sử dụng kết quả hai câu trên, tổng doanh thu 3 ngày của <strong>Xoài cát</strong> cao hơn tổng doanh thu 3 ngày của <strong>Thanh long</strong> bao nhiêu phần trăm (%)?",
          "options": [
            "60,0%.",
            "75,0%.",
            "80,0%.",
            "85,0%."
          ],
          "answer": 2,
          "explanation": "Tổng doanh thu Xoài cát = 90 × 30 = 2.700 nghìn đồng; tổng doanh thu Thanh long = 1.500 nghìn đồng. Mức cao hơn theo phần trăm = (2.700 − 1.500) / 1.500 × 100% = 1.200 / 1.500 × 100% = 80,0%."
        }
      ]
    },
    {
      "unitId": "U6-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Chuẩn độ oxi hóa – khử bằng KMnO4)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Trong phòng thí nghiệm hóa học phân tích, nồng độ dung dịch muối sắt(II) sunfat (FeSO<sub>4</sub>) thường được xác định bằng phương pháp chuẩn độ oxi hóa – khử với dung dịch chuẩn thuốc tím KMnO<sub>4</sub> trong môi trường axit sunfuric loãng dư theo phương trình:</p><p class='mb-2 font-semibold text-center'>10FeSO<sub>4</sub> + 2KMnO<sub>4</sub> + 8H<sub>2</sub>SO<sub>4</sub> → 5Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + K<sub>2</sub>SO<sub>4</sub> + 2MnSO<sub>4</sub> + 8H<sub>2</sub>O</p><p>Ion MnO<sub>4</sub><sup>−</sup> có màu tím đậm, khi phản ứng với Fe<sup>2+</sup> tạo ra ion Mn<sup>2+</sup> gần như không màu, nhờ đó KMnO<sub>4</sub> đóng vai trò <strong>tự chỉ thị</strong>: điểm tương đương được xác định ngay khi một giọt KMnO<sub>4</sub> dư làm dung dịch xuất hiện màu hồng nhạt bền trong 20–30 giây. Trong thí nghiệm, một học sinh lấy chính xác <strong>25,0 mL dung dịch FeSO<sub>4</sub></strong> đã axit hóa bằng H<sub>2</sub>SO<sub>4</sub> loãng rồi chuẩn độ bằng dung dịch chuẩn <strong>KMnO<sub>4</sub> 0,020 M</strong>. Kết quả 3 lần chuẩn độ tiêu tốn lần lượt <strong>14,9 mL</strong>; <strong>15,0 mL</strong> và <strong>15,1 mL</strong> dung dịch KMnO<sub>4</sub>.</p>",
      "questions": [
        {
          "id": "VACT27-P6-103",
          "number": 103,
          "difficulty": 1,
          "prompt": "Vì sao phép chuẩn độ dung dịch FeSO<sub>4</sub> bằng dung dịch chuẩn KMnO<sub>4</sub> trong môi trường H<sub>2</sub>SO<sub>4</sub> loãng <strong>không cần thêm chất chỉ thị màu bên ngoài</strong>?",
          "options": [
            "Vì bản thân KMnO<sub>4</sub> có màu tím đậm còn sản phẩm Mn<sup>2+</sup> gần như không màu, nên giọt KMnO<sub>4</sub> dư đầu tiên sẽ tự nhuộm dung dịch sang màu hồng nhạt bền.",
            "Vì phản ứng sinh ra khí H<sub>2</sub> sủi bọt mạnh giúp nhận biết điểm kết thúc ngay lập tức.",
            "Vì dung dịch FeSO<sub>4</sub> ban đầu có màu tím đậm và mất màu hoàn toàn tại điểm tương đương.",
            "Vì H<sub>2</sub>SO<sub>4</sub> loãng tự chuyển sang màu xanh lam khi phản ứng trung hòa kết thúc."
          ],
          "answer": 0,
          "explanation": "KMnO<sub>4</sub> (chứa ion MnO<sub>4</sub><sup>−</sup> màu tím đậm) bị khử thành Mn<sup>2+</sup> không màu; ngay khi hết Fe<sup>2+</sup>, chỉ cần 1 giọt KMnO<sub>4</sub> dư làm dung dịch chuyển màu hồng nhạt bền, đóng vai trò chất tự chỉ thị."
        },
        {
          "id": "VACT27-P6-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Dựa vào thể tích trung bình của dung dịch KMnO<sub>4</sub> 0,020 M qua 3 lần chuẩn độ, nồng độ mol của dung dịch FeSO<sub>4</sub> ban đầu bằng:",
          "options": [
            "0,012 M.",
            "0,030 M.",
            "0,060 M.",
            "0,120 M."
          ],
          "answer": 2,
          "explanation": "Thể tích trung bình V(KMnO<sub>4</sub>) = (14,9 + 15,0 + 15,1)/3 = 15,0 mL. Theo phương trình, n(FeSO<sub>4</sub>) = 5·n(KMnO<sub>4</sub>) ⇔ C(FeSO<sub>4</sub>)·25,0 = 5 · 0,020 · 15,0 = 1,50 ⇒ C(FeSO<sub>4</sub>) = 1,50 / 25,0 = 0,060 M."
        },
        {
          "id": "VACT27-P6-105",
          "number": 105,
          "difficulty": 3,
          "prompt": "Trong phép chuẩn độ trên, người ta dùng H<sub>2</sub>SO<sub>4</sub> loãng để tạo môi trường axit mà <strong>tránh dùng dung dịch HCl</strong> vì lí do hóa học nào sau đây?",
          "options": [
            "Vì HCl không phải là axit nên không cung cấp được ion H<sup>+</sup> cho phản ứng.",
            "Vì ion Cl<sup>−</sup> trong HCl có thể bị KMnO<sub>4</sub> oxi hóa thành khí Cl<sub>2</sub>, làm tiêu tốn thêm KMnO<sub>4</sub> và gây sai số cao hơn thực tế.",
            "Vì HCl tạo kết tủa trắng không tan ngay lập tức với ion Fe<sup>2+</sup>.",
            "Vì HCl hòa tan hoàn toàn bình tam giác bằng thủy tinh trong phòng thí nghiệm."
          ],
          "answer": 1,
          "explanation": "KMnO<sub>4</sub> là chất oxi hóa mạnh có thể oxi hóa ion Cl<sup>−</sup> của HCl thành Cl<sub>2</sub> (2KMnO<sub>4</sub> + 16HCl → 2KCl + 2MnCl<sub>2</sub> + 5Cl<sub>2</sub> + 8H<sub>2</sub>O), khiến thể tích KMnO<sub>4</sub> tiêu tốn bị đội lên và làm sai lệch kết quả chuẩn độ."
        }
      ]
    },
    {
      "unitId": "U6-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Cảm ứng điện từ & Suất điện động xoay chiều)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Theo định luật cảm ứng điện từ Faraday, khi từ thông gửi qua một khung dây dẫn kín biến thiên theo thời gian thì trong khung xuất hiện suất điện động cảm ứng. Xét một khung dây phẳng gồm <strong>N vòng dây</strong>, mỗi vòng có diện tích <strong>S</strong>, quay đều với tốc độ góc <strong>ω (rad/s)</strong> quanh trục cố định nằm trong mặt phẳng khung dây và vuông góc với đường sức của từ trường đều có cảm ứng từ <strong>B (T)</strong>. Từ thông cực đại qua khung dây là <strong>Φ<sub>0</sub> = N·B·S (Wb)</strong>, suất điện động cảm ứng cực đại là <strong>E<sub>0</sub> = ω·N·B·S (V)</strong> và suất điện động hiệu dụng là <strong>E = E<sub>0</sub> / √2</strong>.</p><p>Trong một thí nghiệm mô phỏng máy phát điện xoay chiều, khung dây có <strong>N = 200 vòng</strong>, diện tích mỗi vòng <strong>S = 50 cm<sup>2</sup></strong> (= 5 × 10<sup>−3</sup> m<sup>2</sup>), quay đều với tốc độ góc <strong>ω = 50 rad/s</strong> trong từ trường đều <strong>B = 0,4 T</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P6-106",
          "number": 106,
          "difficulty": 1,
          "prompt": "Từ thông cực đại Φ<sub>0</sub> gửi qua khung dây trong thí nghiệm trên bằng:",
          "options": [
            "0,04 Wb.",
            "0,20 Wb.",
            "0,40 Wb.",
            "4,00 Wb."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức Φ<sub>0</sub> = N·B·S = 200 × 0,4 × (5 × 10<sup>−3</sup>) = 0,40 Wb."
        },
        {
          "id": "VACT27-P6-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Suất điện động cực đại E<sub>0</sub> và suất điện động hiệu dụng E xuất hiện trong khung dây lần lượt bằng:",
          "options": [
            "E<sub>0</sub> = 20 V và E = 10√2 V.",
            "E<sub>0</sub> = 20 V và E = 20√2 V.",
            "E<sub>0</sub> = 10 V và E = 5√2 V.",
            "E<sub>0</sub> = 40 V và E = 20√2 V."
          ],
          "answer": 0,
          "explanation": "Suất điện động cực đại E<sub>0</sub> = ω·Φ<sub>0</sub> = 50 × 0,40 = 20 V ⇒ suất điện động hiệu dụng E = E<sub>0</sub> / √2 = 20 / √2 = 10√2 V."
        },
        {
          "id": "VACT27-P6-108",
          "number": 108,
          "difficulty": 2,
          "prompt": "Theo định luật Lenz về chiều dòng điện cảm ứng, nếu giữ khung dây đứng yên và đưa cực Bắc (N) của một thanh nam châm thẳng <strong>lại gần</strong> mặt khung dây kín, thì từ trường cảm ứng do dòng điện trong khung sinh ra có chiều như thế nào?",
          "options": [
            "Ngược chiều với từ trường của thanh nam châm để chống lại sự tăng từ thông gửi qua khung dây.",
            "Cùng chiều với từ trường của thanh nam châm để làm tăng mạnh hơn nữa từ thông qua khung dây.",
            "Bằng không vì chỉ khi quay khung dây mới xuất hiện dòng điện cảm ứng.",
            "Luôn hướng thẳng đứng xuống dưới không phụ thuộc vào chiều chuyển động của nam châm."
          ],
          "answer": 0,
          "explanation": "Theo định luật Lenz, dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra chống lại nguyên nhân sinh ra nó: khi nam châm lại gần làm từ thông tăng, từ trường cảm ứng sẽ ngược chiều với từ trường nam châm."
        }
      ]
    },
    {
      "unitId": "U6-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Điều hòa hoạt động gen — Operon Lac)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Ở vi khuẩn đường ruột <em>Escherichia coli</em>, quá trình phân giải đường lactôzơ được điều khiển tiết kiệm năng lượng thông qua cụm gen <strong>Operon Lac</strong> (do F. Jacob và J. Monod phát hiện). Cấu trúc Operon Lac gồm: <strong>vùng khởi động (P)</strong> nơi enzim ARN pôlimeraza bám vào khởi đầu phiên mã; <strong>vùng vận hành (O)</strong> nơi prôtêin ức chế có thể liên kết để ngăn cản phiên mã; và <strong>nhóm gen cấu trúc (lacZ, lacY, lacA)</strong> mã hóa các enzim phân giải lactôzơ. Nằm ngoài cụm operon là <strong>gen điều hòa (lacI)</strong> luôn tổng hợp prôtêin ức chế ngay cả khi có hay không có lactôzơ.</p><p>Khi môi trường <strong>không có lactôzơ</strong>, prôtêin ức chế gắn chặt vào vùng vận hành (O), chặn đường di chuyển của ARN pôlimeraza nên các gen cấu trúc không được phiên mã. Ngược lại, khi môi trường <strong>có lactôzơ</strong>, một lượng nhỏ lactôzơ (dưới dạng allolactôzơ) liên kết với prôtêin ức chế làm biến đổi cấu hình không gian của nó khiến prôtêin này không thể bám vào vùng O; nhờ đó ARN pôlimeraza trượt qua và phiên mã đồng thời cả ba gen lacZ, lacY, lacA.</p>",
      "questions": [
        {
          "id": "VACT27-P6-109",
          "number": 109,
          "difficulty": 1,
          "prompt": "Theo đoạn thông tin, thành phần nào sau đây <strong>không</strong> nằm trong cấu trúc của cụm Operon Lac ở vi khuẩn <em>E. coli</em>?",
          "options": [
            "Vùng khởi động (P).",
            "Vùng vận hành (O).",
            "Nhóm gen cấu trúc (lacZ, lacY, lacA).",
            "Gen điều hòa (lacI)."
          ],
          "answer": 3,
          "explanation": "Đoạn 1 nêu rõ: cụm Operon Lac gồm P, O và nhóm gen cấu trúc (Z, Y, A); còn gen điều hòa (lacI) nằm ngoài cụm operon nhưng giữ vai trò kiểm soát hoạt động của operon."
        },
        {
          "id": "VACT27-P6-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Khi môi trường nuôi cấy vi khuẩn <em>E. coli</em> <strong>có đường lactôzơ</strong>, cơ chế trực tiếp kích hoạt sự phiên mã của các gen cấu trúc là gì?",
          "options": [
            "Đường lactôzơ trực tiếp phá hủy hoàn toàn gen điều hòa lacI khiến prôtêin ức chế không được tạo ra nữa.",
            "Lactôzơ liên kết làm biến đổi cấu hình không gian của prôtêin ức chế, khiến nó không gắn được vào vùng O để ARN pôlimeraza tiến hành phiên mã.",
            "Đường lactôzơ gắn vào vùng P để ngăn chặn enzim ARN pôlimeraza bám vào ADN.",
            "Prôtêin ức chế trực tiếp chuyển hóa thành enzim phân giải đường lactôzơ."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 giải thích rõ: gen lacI vẫn tổng hợp prôtêin ức chế, nhưng allolactôzơ gắn vào làm thay đổi cấu hình không gian của prôtêin này khiến nó bất hoạt (không bám được vào vùng O)."
        },
        {
          "id": "VACT27-P6-111",
          "number": 111,
          "difficulty": 3,
          "prompt": "Giả sử một đột biến xảy ra làm hỏng hoàn toàn <strong>vùng vận hành (O)</strong> khiến prôtêin ức chế không thể bám vào vùng này nữa. Hậu quả nào sau đây sẽ xảy ra đối với chủng vi khuẩn <em>E. coli</em> đột biến đó?",
          "options": [
            "Các gen cấu trúc (lacZ, lacY, lacA) không bao giờ được phiên mã ngay cả khi môi trường có rất nhiều lactôzơ.",
            "Các gen cấu trúc (lacZ, lacY, lacA) sẽ được phiên mã liên tục ngay cả khi môi trường hoàn toàn không có lactôzơ.",
            "Enzim ARN pôlimeraza mất hoàn toàn khả năng bám vào vùng khởi động (P).",
            "Vi khuẩn ngừng nhân đôi ADN và chết ngay lập tức khi có mặt đường glucôzơ."
          ],
          "answer": 1,
          "explanation": "Khi vùng O bị đột biến mất khả năng gắn kết prôtêin ức chế (vùng P vẫn bình thường), không còn 'chốt chặn' ngăn ARN pôlimeraza nên cụm gen cấu trúc bị phiên mã liên tục kể cả khi không có lactôzơ (gây lãng phí năng lượng)."
        }
      ]
    },
    {
      "unitId": "U6-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Vùng Đồng bằng sông Hồng & Công nghiệp công nghệ cao)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Đồng bằng sông Hồng là vùng có lịch sử khai thác lãnh thổ lâu đời, mật độ dân số cao nhất cả nước (trên 1.000 người/km<sup>2</sup>) và tập trung nguồn nhân lực chất lượng cao hàng đầu Việt Nam nhờ mạng lưới dày đặc các trường đại học, viện nghiên cứu trọng điểm quanh Hà Nội. Trong hai thập kỷ gần đây, vùng đã chuyển dịch cơ cấu kinh tế mạnh mẽ theo hướng giảm nhanh tỷ trọng nông nghiệp và nâng cao vượt trội tỷ trọng công nghiệp – xây dựng và dịch vụ, vươn lên trở thành một trong những cứ điểm sản xuất điện tử, linh kiện công nghệ cao và bán dẫn quan trọng của khu vực Đông Nam Á (tiêu biểu tại trục Hà Nội – Bắc Ninh – Hải Phòng – Vĩnh Phúc – Quảng Ninh).</p><p>Tuy vậy, với mật độ dân cư dày đặc và diện tích đất canh tác bình quân đầu người thấp, quá trình công nghiệp hóa và đô thị hóa nhanh cũng tạo ra áp lực lớn lên môi trường không khí (bụi mịn PM<sub>2.5</sub> tại đô thị lớn), ô nhiễm nguồn nước các lưu vực sông nội đồng (như sông Nhuệ – Đáy), và yêu cầu nâng cấp hệ thống giao thông công cộng đô thị. Định hướng quy hoạch vùng đến năm 2030 nhấn mạnh phát triển kinh tế số, chuỗi khu công nghiệp sinh thái và các tuyến đường sắt đô thị, vành đai liên tỉnh để giải tỏa sức ép cho khu vực lõi trung tâm.</p>",
      "questions": [
        {
          "id": "VACT27-P6-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Lợi thế nổi bật nào của vùng Đồng bằng sông Hồng được đoạn 1 nhấn mạnh là nền tảng thu hút các ngành công nghiệp điện tử và công nghệ cao?",
          "options": [
            "Diện tích đất canh tác nông nghiệp bình quân đầu người lớn nhất cả nước.",
            "Nguồn nhân lực dồi dào, trình độ chuyên môn cao nhờ hệ thống dày đặc các trường đại học và viện nghiên cứu trọng điểm.",
            "Mật độ dân số thưa thớt giúp có quỹ đất hoang hóa vô hạn để mở rộng nhà máy.",
            "Hoàn toàn không chịu ảnh hưởng của gió mùa Đông Bắc vào mùa đông."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu trực tiếp: mật độ dân số cao nhất cả nước cùng nguồn nhân lực chất lượng cao hàng đầu nhờ mạng lưới dày đặc các trường đại học, viện nghiên cứu quanh Hà Nội."
        },
        {
          "id": "VACT27-P6-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Xu hướng chuyển dịch cơ cấu kinh tế nổi bật của vùng Đồng bằng sông Hồng trong hai thập kỷ qua là:",
          "options": [
            "Tăng mạnh tỷ trọng nông nghiệp truyền thống và thu hẹp các khu công nghiệp điện tử.",
            "Giảm nhanh tỷ trọng nông nghiệp, tăng mạnh tỷ trọng công nghiệp – xây dựng (đặc biệt là điện tử, công nghệ cao) và dịch vụ.",
            "Chuyển toàn bộ hoạt động kinh tế sang khai thác khoáng sản thô và lâm nghiệp.",
            "Giữ nguyên cơ cấu kinh tế nông nghiệp thuần túy như giai đoạn trước năm 1986."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu rõ: giảm nhanh tỷ trọng nông nghiệp và nâng cao vượt trội tỷ trọng công nghiệp – xây dựng và dịch vụ, trở thành cứ điểm sản xuất điện tử – công nghệ cao."
        },
        {
          "id": "VACT27-P6-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Theo đoạn 2, đâu là những giải pháp trọng tâm trong quy hoạch đến năm 2030 nhằm giảm áp lực môi trường và hạ tầng cho khu vực lõi đô thị vùng Đồng bằng sông Hồng?",
          "options": [
            "Phát triển kinh tế số, chuỗi khu công nghiệp sinh thái, hệ thống đường sắt đô thị và các tuyến đường vành đai liên tỉnh.",
            "Ngừng toàn bộ hoạt động sản xuất công nghiệp công nghệ cao tại Bắc Ninh và Hải Phòng.",
            "Dồn toàn bộ các trường đại học và nhà máy sản xuất vào khu vực nội đô lịch sử Hà Nội.",
            "Thay thế hoàn toàn giao thông công cộng bằng phương tiện cá nhân chạy nhiên liệu hóa thạch."
          ],
          "answer": 0,
          "explanation": "Câu cuối đoạn 2 chỉ rõ định hướng đến 2030: kinh tế số, khu công nghiệp sinh thái, đường sắt đô thị và vành đai liên tỉnh để giải tỏa sức ép cho lõi trung tâm."
        }
      ]
    },
    {
      "unitId": "U6-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Tổng tiến công và nổi dậy Mùa Xuân 1975)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Sau Hiệp định Pa-ri (1973), tương quan lực lượng trên chiến trường miền Nam ngày càng chuyển biến có lợi cho cách mạng Việt Nam. Cuối năm 1974 – đầu năm 1975, đặc biệt sau chiến thắng Đường 14 – Phước Long (1/1975) cho thấy khả năng can thiệp quân sự trở lại của Mỹ là rất hạn chế, Bộ Chính trị đã đề ra kế hoạch giải phóng hoàn toàn miền Nam trong hai năm 1975 – 1976, đồng thời nhấn mạnh phương châm linh hoạt: <em>“Nếu thời cơ đến vào đầu hoặc cuối năm 1975 thì lập tức giải phóng miền Nam trong năm 1975”</em>.</p><p>Cuộc <strong>Tổng tiến công và nổi dậy Mùa Xuân năm 1975</strong> diễn ra thần tốc qua ba chiến dịch lớn liên hoàn: mở màn bằng <strong>Chiến dịch Tây Nguyên</strong> (4/3 – 24/3/1975) với trận đánh nghi binh tài tình giải phóng Buôn Ma Thuột, làm rung chuyển toàn bộ hệ thống phòng thủ địch; tiếp nối là <strong>Chiến dịch Huế – Đà Nẵng</strong> (21/3 – 29/3/1975) đập tan lực lượng địch ở miền Trung; và đỉnh cao là <strong>Chiến dịch Hồ Chí Minh</strong> (26/4 – 30/4/1975) với 5 cánh quân tiến vào giải phóng Sài Gòn lúc 11 giờ 30 phút ngày 30/4/1975, kết thúc thắng lợi 21 năm kháng chiến chống Mỹ cứu nước, hoàn thành sự nghiệp thống nhất đất nước.</p>",
      "questions": [
        {
          "id": "VACT27-P6-115",
          "number": 115,
          "difficulty": 2,
          "prompt": "Ý nghĩa chiến lược quan trọng nhất của chiến thắng <strong>Đường 14 – Phước Long (tháng 1/1975)</strong> được đề cập ở đoạn 1 là gì?",
          "options": [
            "Đóng vai trò như một 'trận trinh sát chiến lược', cho thấy sự suy yếu của quân đội Sài Gòn và khả năng can thiệp quân sự trở lại của Mỹ là rất hạn chế, củng cố quyết tâm giải phóng miền Nam.",
            "Chấm dứt ngay lập tức toàn bộ chiến sự trên chiến trường miền Nam mà không cần mở thêm chiến dịch nào khác.",
            "Buộc thực dân Pháp phải ký kết Hiệp định Giơ-ne-vơ lập lại hòa bình ở Đông Dương.",
            "Mở đầu giai đoạn chiến tranh cục bộ tại miền Trung Việt Nam."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu rõ chiến thắng Phước Long (1/1975) kiểm chứng thực tế khả năng can thiệp trở lại của Mỹ rất hạn chế, tạo cơ sở thực tiễn vững chắc cho kế hoạch giải phóng miền Nam 1975–1976."
        },
        {
          "id": "VACT27-P6-116",
          "number": 116,
          "difficulty": 1,
          "prompt": "Trình tự chính xác của ba chiến dịch lớn liên hoàn làm nên đại thắng Mùa Xuân năm 1975 là:",
          "options": [
            "Chiến dịch Huế – Đà Nẵng → Chiến dịch Tây Nguyên → Chiến dịch Hồ Chí Minh.",
            "Chiến dịch Tây Nguyên → Chiến dịch Huế – Đà Nẵng → Chiến dịch Hồ Chí Minh.",
            "Chiến dịch Điện Biên Phủ → Chiến dịch Tây Nguyên → Chiến dịch Hồ Chí Minh.",
            "Chiến dịch Tây Nguyên → Chiến dịch Hồ Chí Minh → Chiến dịch Huế – Đà Nẵng."
          ],
          "answer": 1,
          "explanation": "Cuộc Tổng tiến công Mùa Xuân 1975 gồm 3 chiến dịch liên hoàn: (1) Tây Nguyên (4/3–24/3) → (2) Huế – Đà Nẵng (21/3–29/3) → (3) Hồ Chí Minh (26/4–30/4/1975)."
        },
        {
          "id": "VACT27-P6-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Phương châm chỉ đạo <em>“Nếu thời cơ đến vào đầu hoặc cuối năm 1975 thì lập tức giải phóng miền Nam trong năm 1975”</em> thể hiện nổi bật nghệ thuật lãnh đạo nào của Bộ Chính trị?",
          "options": [
            "Sự nhạy bén, linh hoạt và quyết đoán trong việc dự báo, nắm bắt và kịp thời chớp thời cơ chiến lược.",
            "Sự bị động, phụ thuộc hoàn toàn vào kế hoạch cố định hai năm không được phép điều chỉnh.",
            "Chủ trương kéo dài cuộc chiến tranh thêm nhiều năm để chờ đàm phán ngoại giao.",
            "Chỉ tập trung lực lượng phòng ngự ở miền Bắc mà không tổ chức tiến công ở miền Nam."
          ],
          "answer": 0,
          "explanation": "Việc chuẩn bị sẵn phương án dự phòng và lập tức rút ngắn kế hoạch 2 năm xuống hoàn thành trọn vẹn trong 55 ngày đêm Mùa Xuân 1975 là đỉnh cao của nghệ thuật dự báo và chớp thời cơ chiến lược."
        }
      ]
    },
    {
      "unitId": "U6-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Hệ thống pháp luật & Vi phạm pháp luật)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Trong hệ thống pháp luật nước Cộng hòa xã hội chủ nghĩa Việt Nam, <strong>Hiến pháp</strong> là đạo luật cơ bản, có hiệu lực pháp lý cao nhất; mọi văn bản quy phạm pháp luật khác (Luật, Nghị định, Thông tư...) đều phải phù hợp và không được trái với Hiến pháp. Căn cứ vào tính chất, mức độ nguy hiểm cho xã hội và lĩnh vực bị xâm hại, pháp luật chia hành vi trái pháp luật thành 4 loại vi phạm tương ứng với 4 loại trách nhiệm pháp lý: <strong>vi phạm hình sự</strong> (tội phạm gây nguy hiểm lớn cho xã hội), <strong>vi phạm hành chính</strong> (xâm phạm quy tắc quản lý nhà nước nhưng chưa đến mức tội phạm), <strong>vi phạm dân sự</strong> (xâm phạm quan hệ tài sản, hợp đồng, nhân thân) và <strong>vi phạm kỷ luật</strong> (xâm phạm nội quy, kỷ luật lao động/công vụ trong cơ quan, đơn vị).</p><p>Xét tình huống sau: Anh T (24 tuổi) điều khiển xe máy vượt đèn đỏ tại ngã tư và bị cảnh sát giao thông lập biên bản xử phạt hành chính 5 triệu đồng. Cùng tuần đó, anh T còn tự ý nghỉ việc 4 ngày liên tiếp không có lý do chính đáng nên bị công ty nơi anh làm việc xử lý khiển trách theo nội quy lao động; đồng thời anh T chậm giao trả tiền thuê căn hộ quá hạn 2 tháng so với hợp đồng đã ký nên chủ nhà yêu cầu anh thanh toán đủ tiền nợ và tiền phạt vi phạm hợp đồng theo thỏa thuận.</p>",
      "questions": [
        {
          "id": "VACT27-P6-118",
          "number": 118,
          "difficulty": 1,
          "prompt": "Trong hệ thống văn bản quy phạm pháp luật Việt Nam, nguyên tắc về hiệu lực pháp lý giữa <strong>Hiến pháp</strong> và các văn bản khác (Luật, Nghị định, Thông tư) được xác định như thế nào?",
          "options": [
            "Hiến pháp có hiệu lực pháp lý cao nhất; mọi văn bản quy phạm pháp luật khác phải phù hợp và không được trái với Hiến pháp.",
            "Nghị định của Chính phủ có hiệu lực pháp lý cao hơn Hiến pháp trong lĩnh vực kinh tế.",
            "Thông tư của các Bộ có thể tự ý sửa đổi trực tiếp các điều khoản cơ bản của Hiến pháp.",
            "Hiến pháp và nội quy của từng doanh nghiệp tư nhân có giá trị pháp lý ngang bằng nhau."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu trực tiếp nguyên tắc tối thượng của Hiến pháp: là đạo luật cơ bản có hiệu lực pháp lý cao nhất, mọi văn bản quy phạm pháp luật khác đều phải phù hợp và không được trái với Hiến pháp."
        },
        {
          "id": "VACT27-P6-119",
          "number": 119,
          "difficulty": 2,
          "prompt": "Ba hành vi sai phạm của anh T trong tình huống trên — (1) vượt đèn đỏ bị cảnh sát giao thông xử phạt, (2) tự ý nghỉ việc không lý do bị công ty khiển trách, và (3) chậm trả tiền thuê căn hộ theo hợp đồng — lần lượt thuộc các loại vi phạm pháp luật nào?",
          "options": [
            "(1) Hình sự — (2) Hành chính — (3) Kỷ luật.",
            "(1) Hành chính — (2) Kỷ luật — (3) Dân sự.",
            "(1) Dân sự — (2) Kỷ luật — (3) Hành chính.",
            "(1) Hành chính — (2) Dân sự — (3) Hình sự."
          ],
          "answer": 1,
          "explanation": "Vượt đèn đỏ xâm phạm quy tắc quản lý giao thông → vi phạm hành chính; tự ý nghỉ việc trái nội quy công ty → vi phạm kỷ luật; chậm thanh toán tiền thuê nhà theo hợp đồng → vi phạm dân sự."
        },
        {
          "id": "VACT27-P6-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Vì sao trong tình huống trên, hành vi chậm trả tiền thuê căn hộ của anh T làm phát sinh <strong>trách nhiệm dân sự</strong> chứ không phải trách nhiệm hành chính hay hình sự?",
          "options": [
            "Vì hành vi này xâm phạm trực tiếp quan hệ tài sản và nghĩa vụ cam kết trong hợp đồng dân sự bình đẳng giữa hai bên (anh T và chủ nhà).",
            "Vì anh T mới 24 tuổi nên chưa đủ tuổi chịu trách nhiệm hành chính theo luật định.",
            "Vì mọi tranh chấp liên quan đến tiền bạc đều tuyệt đối không bao giờ bị xử lý hình sự.",
            "Vì chủ nhà đã tự ý hủy bỏ hợp đồng thuê nhà ngay từ tháng đầu tiên."
          ],
          "answer": 0,
          "explanation": "Hợp đồng thuê nhà là giao dịch dân sự dựa trên thỏa thuận bình đẳng giữa hai bên; việc vi phạm nghĩa vụ thanh toán làm phát sinh trách nhiệm dân sự (trả nợ, bồi thường/phạt hợp đồng theo thỏa thuận)."
        }
      ]
    }
  ]
};

  global.VACT_QUESTION_PACKS = global.VACT_QUESTION_PACKS || [];
  if (!global.VACT_QUESTION_PACKS.some(function (p) { return p && p.packId === PACK_06.packId; })) {
    global.VACT_QUESTION_PACKS.push(PACK_06);
  }
  global.VACT_QUESTION_PACK_06 = PACK_06;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PACK_06;
  }
})(typeof window !== "undefined" ? window : globalThis);
