/*
 * V-ACT 2027 — Full 120-Question Verified Pack 11 (Unit + Slot Architecture)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 60 Ngôn ngữ (30 Việt + 30 Anh), 30 Toán, 30 Tư duy khoa học (12 Logic/Số liệu + 18 Suy luận KH).
 * Toàn bộ 120 câu biên soạn mới hoàn toàn, đã kiểm định toán học, logic vét cạn, số liệu, đồ thị SVG và cân bằng thẻ HTML bằng Python.
 * Tự động đăng ký vào window.VACT_QUESTION_PACKS và hỗ trợ CommonJS module.exports.
 */
(function (global) {
  "use strict";

  const PACK_DATA = {
  "packId": "pack-11",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank (Full 120-Question Set 11)",
    "packId": "pack-11",
    "packOrder": 11,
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
      "level1_nhanBiet": 21,
      "level2_thongHieu": 78,
      "level3_vanDung": 19,
      "level4_vanDungCao": 2
    },
    "hasSvgCharts": true,
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "P11-U-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Thần thoại",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-001",
          "number": 1,
          "difficulty": 1,
          "prompt": "Trong thần thoại Việt Nam <em>Thần Trụ Trời</em>, hình ảnh vị thần vóc dáng khổng lồ tự tay đắp cột chống trời rồi phá cột ném đất đá tạo nên núi non, biển cả phản ánh đặc trưng cốt lõi nào của thể loại thần thoại suy nguyên?",
          "options": [
            "Lý giải nguồn gốc hình thành vũ trụ và các hiện tượng tự nhiên bằng trí tưởng tượng kỳ ảo của người cổ đại.",
            "Ghi chép chính xác biên niên sử các triều đại phong kiến buổi đầu dựng nước.",
            "Phản ánh mâu thuẫn giai cấp gay gắt trong xã hội nông nghiệp đã phát triển cao.",
            "Đề cao triết lý thoát tục và cuộc sống ẩn dật của tầng lớp trí thức xưa."
          ],
          "answer": 0,
          "explanation": "Thần thoại suy nguyên (như Thần Trụ Trời) ra đời ở thời kỳ sơ khai, nhằm giải thích nguồn gốc thế giới, trời đất, núi sông thông qua hình tượng các vị thần mang sức mạnh siêu nhiên."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Truyện thơ dân gian",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Truyện thơ <em>Tiễn dặn người yêu</em> (<em>Xống chụ xon xao</em>) của dân tộc Thái thể hiện nổi bật giá trị nhân văn nào sau đây?",
          "options": [
            "Khuyên răn con người tuyệt đối phục tùng lễ giáo hôn nhân môn đăng hộ đối.",
            "Châm biếm thói tham lam của tầng lớp địa chủ ở đồng bằng Bắc Bộ.",
            "Tái hiện những chiến công chinh phục tự nhiên của các thủ lĩnh bộ tộc miền núi.",
            "Ca ngợi tình yêu thủy chung, tha thiết và lên tiếng bênh vực quyền được tự do yêu đương trước tập tục lạc hậu."
          ],
          "answer": 3,
          "explanation": "Tiễn dặn người yêu là kiệt tác truyện thơ dân gian Thái, cất lên tiếng nói đồng cảm sâu sắc với nỗi đau chia lìa của đôi lứa và khát vọng tình yêu chung thủy, tự do vượt lên hủ tục."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ chữ Hán thời Trần",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Đọc bài thơ <em>Thuật hoài</em> (<em>Tỏ lòng</em>) của Phạm Ngũ Lão (bản dịch thơ):<br><em>“Múa giáo non sông trải mấy thu,<br>Ba quân khí mạnh nuốt trôi trâu.<br>Công danh nam tử còn vương nợ,<br>Luống thẹn tai nghe chuyện Vũ hầu.”</em><br>Nỗi <strong>“thẹn”</strong> ở câu thơ cuối bộc lộ vẻ đẹp tâm hồn nào của người anh hùng thời Trần?",
          "options": [
            "Sự tự ti, mặc cảm vì xuất thân bình dân không được trọng dụng nơi triều chính.",
            "Nỗi ân hận vì đã để thất bại trong các cuộc kháng chiến bảo vệ biên cương.",
            "Ý thức trách nhiệm lớn lao và khát vọng lập công danh cao đẹp, tự thấy mình chưa xứng với bậc hiền tài cổ nhân.",
            "Tâm trạng chán ghét chiến tranh, mong sớm rút lui về quê sống cuộc đời nhàn tản."
          ],
          "answer": 2,
          "explanation": "Cái 'thẹn' của Phạm Ngũ Lão không phải là sự yếu đuối mà là cái thẹn cao cả của bậc trượng phu mang chí lớn: dù đã lập nhiều chiến công vẫn tự thấy chưa trả xong nợ công danh như Gia Cát Lượng (Vũ hầu)."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Nguyễn Trãi",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Bảo kính cảnh giới</em> (bài 43 — <em>Cảnh ngày hè</em>) của Nguyễn Trãi, hai câu kết:<br><em>“Dẽ có Ngu cầm đàn một tiếng,<br>Dân giàu đủ khắp đòi phương.”</em><br>thể hiện nét sáng tạo về hình thức và chiều sâu tư tưởng nào?",
          "options": [
            "Giữ nguyên niêm luật thất ngôn chặt chẽ để thể hiện nỗi buồn thế sự triền miên.",
            "Miêu tả trực tiếp cảnh nhộn nhịp của phiên chợ mùa hè nơi kinh thành Thăng Long.",
            "Tập trung ca ngợi tài năng âm nhạc vượt trội của tầng lớp quý tộc cung đình.",
            "Dùng câu thơ lục ngôn kết bài cô đọng, kết tinh tấm lòng ưu ái, khát vọng cuộc sống ấm no cho muôn dân."
          ],
          "answer": 3,
          "explanation": "Nguyễn Trãi phá cách thể thất ngôn Đường luật bằng câu lục ngôn (6 chữ) ở cuối bài để nén chặt cảm xúc, khẳng định lý tưởng nhân nghĩa xuyên suốt: mong nhân dân khắp mọi phương đều ấm no, hạnh phúc."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Ngâm khúc",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Trong đoạn trích <em>Tình cảnh lẻ loi của người chinh phụ</em> (<em>Chinh phụ ngâm</em>), việc tác giả sử dụng liên tiếp các chi tiết <em>“ngọn đèn khi tỏ khi mờ”</em>, <em>“gà eo óc gáy sương năm trống”</em>, <em>“hòe phất phơ rủ bóng bốn bên”</em> có tác dụng nghệ thuật chủ yếu nào?",
          "options": [
            "Lấy không gian vắng lặng và bước đi chậm chạp của thời gian để tô đậm nỗi cô đơn, khắc khoải chờ chồng.",
            "Ca ngợi vẻ đẹp thanh bình, trù phú của làng quê Việt Nam lúc rạng đông.",
            "Thể hiện niềm vui đoàn tụ rộn ràng khi người chồng chuẩn bị trở về từ chiến trận.",
            "Khắc họa không khí náo nhiệt của lễ hội truyền thống diễn ra vào mùa xuân."
          ],
          "answer": 0,
          "explanation": "Đây là bút pháp tả cảnh ngụ tình bậc thầy: ngoại cảnh tàn tạ, lạnh lẽo và âm thanh lẻ loi giữa đêm khuya phản chiếu trực tiếp tâm trạng mòn mỏi, trống vắng của người chinh phụ."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Văn tế Nguyễn Đình Chiểu",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Đóng góp mới mẻ và có ý nghĩa lịch sử nhất của tác phẩm <em>Văn tế nghĩa sĩ Cần Giuộc</em> (Nguyễn Đình Chiểu) đối với nền văn học trung đại Việt Nam là gì?",
          "options": [
            "Lần đầu tiên xây dựng thành công bức tượng đài bi tráng về người nông dân bình dị tự nguyện đứng lên đánh giặc cứu nước.",
            "Sử dụng hoàn toàn thể thơ tự do không vần để biểu đạt cảm xúc cá nhân.",
            "Tập trung khắc họa hình tượng bậc đế vương anh minh thời kỳ mở cõi phương Nam.",
            "Mở đầu cho trào lưu văn học trào phúng châm biếm quan lại thực dân."
          ],
          "answer": 0,
          "explanation": "Trước Nguyễn Đình Chiểu, hình tượng trung tâm của văn học yêu nước chủ yếu là vua chúa, tướng lĩnh; Văn tế nghĩa sĩ Cần Giuộc lần đầu đưa người nông dân áo vải thành nhân vật anh hùng bi tráng."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn 1930-1945",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Hai đứa trẻ</em> của Thạch Lam, lý do sâu xa khiến hai chị em Liên và An đêm nào cũng cố thức để đợi <strong>đoàn tàu chạy qua phố huyện</strong> là gì?",
          "options": [
            "Vì mẹ hai chị em dặn phải chờ bán nốt hàng cho hành khách đi tàu mới được dọn dẹp.",
            "Vì tiếng còi tàu là dấu hiệu báo giờ đóng cửa bắt buộc của khu chợ phố huyện.",
            "Vì hai chị em muốn gặp lại người bố đang công tác trên chuyến tàu đêm từ Hà Nội về.",
            "Vì đoàn tàu mang theo ánh sáng rực rỡ và âm thanh sôi động của thế giới khác, khơi gợi ký ức tươi đẹp và ước mơ đổi đời."
          ],
          "answer": 3,
          "explanation": "Liên đợi tàu không phải để bán hàng (khách tàu chẳng mấy khi mua ở gian hàng nghèo), mà bởi đoàn tàu là biểu tượng của ánh sáng, của Hà Nội sáng rực trong ký ức và khát vọng thoát khỏi nhịp sống tù đọng."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Phong trào Thơ Mới",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-008",
          "number": 8,
          "difficulty": 2,
          "prompt": "Đọc khổ thơ đầu bài <em>Đây thôn Vĩ Dạ</em> của Hàn Mặc Tử:<br><em>“Sao anh không về chơi thôn Vĩ?<br>Nhìn nắng hàng cau nắng mới lên.<br>Vườn ai mướt quá xanh như ngọc<br>Lá trúc che ngang mặt chữ điền.”</em><br>Câu hỏi tu từ mở đầu bài thơ mang sắc thái biểu cảm nổi bật nào?",
          "options": [
            "Trách móc gay gắt người bạn cũ vì đã quên lời hẹn ước.",
            "Thể hiện sự từ chối khéo léo đối với lời mời về thăm xứ Huế.",
            "Bày tỏ sự ngạc nhiên trước vẻ hoang vắng, tiêu điều của cảnh sắc thôn Vĩ.",
            "Vừa như lời trách nhẹ, vừa như lời mời gọi tha thiết, đồng thời là tiếng tự vấn đầy khao khát của nhà thơ."
          ],
          "answer": 3,
          "explanation": "Câu hỏi 'Sao anh không về chơi thôn Vĩ?' đa thanh: nghe như giọng hờn trách dịu dàng, lời mời mọc ngọt ngào của người thôn Vĩ, đồng thời là lời tự nhủ đầy tiếc nuối, khao khát của chính thi sĩ."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Thơ kháng chiến",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-009",
          "number": 9,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Tây Tiến</em> của Quang Dũng, câu thơ <em>“Áo bào thay chiếu anh về đất / Sông Mã gầm lên khúc độc hành”</em> thể hiện rõ nhất bút pháp nghệ thuật nào?",
          "options": [
            "Tả thực trần trụi nhằm nhấn mạnh sự bi lụy, tuyệt vọng trước mất mát chiến tranh.",
            "Kể chuyện khách quan theo lối phóng sự báo chí không bộc lộ tình cảm cá nhân.",
            "Sử dụng giọng điệu trào phúng, mỉa mai để đối lập giữa lý tưởng và hiện thực.",
            "Mỹ lệ hóa cái chết bằng cảm hứng lãng mạn kết hợp giọng điệu bi tráng, làm nổi bật khí phách hiên ngang của người lính."
          ],
          "answer": 3,
          "explanation": "Hình ảnh 'áo bào thay chiếu' sang trọng hóa tấm áo rách của người lính, 'về đất' là cách nói giảm thanh thản, còn 'Sông Mã gầm lên khúc độc hành' lấy thiên nhiên hùng vĩ tiễn đưa anh hùng — tiêu biểu cho cảm hứng lãng mạn và chất bi tráng."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn sau 1975",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Chiếc thuyền ngoài xa</em> của Nguyễn Minh Châu, chi tiết nghệ sĩ nhiếp ảnh Phùng ban đầu choáng ngợp trước vẻ đẹp toàn bích của chiếc thuyền trong sương sớm nhưng ngay sau đó lại chứng kiến cảnh bạo lực gia đình trên bờ biển mang ý nghĩa triết lý nào?",
          "options": [
            "Khẳng định nghệ thuật nhiếp ảnh hoàn toàn vô giá trị khi đứng trước hiện thực nghèo đói.",
            "Phê phán thói quen chụp ảnh phong cảnh buổi sớm của giới nhiếp ảnh hiện đại.",
            "Chứng minh vẻ đẹp thiên nhiên chỉ tồn tại trong trí tưởng tượng của người nghệ sĩ.",
            "Nhắc nhở cần nhìn nhận cuộc đời và con người một cách đa diện, sâu sắc, không nên đánh giá đơn giản qua vẻ bề ngoài."
          ],
          "answer": 3,
          "explanation": "Sự tương phản giữa bức ảnh 'mực tàu' từ xa và sự thật nghiệt ngã khi lại gần là phát hiện lớn của Nguyễn Minh Châu: nghệ thuật phải gắn với cuộc đời, và người nghệ sĩ cần cái nhìn đa chiều, thấu hiểu chiều sâu nhân sinh."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Bi kịch lịch sử",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-011",
          "number": 11,
          "difficulty": 3,
          "prompt": "Xung đột bi kịch trung tâm trong hồi V vở kịch <em>Vũ Như Tô</em> (<em>Vĩnh biệt Cửu Trùng Đài</em>) của Nguyễn Huy Tưởng là mâu thuẫn giữa:",
          "options": [
            "Tình yêu lứa đôi lãng mạn và sự ngăn cản của lễ giáo gia đình phong kiến.",
            "Sự đối lập giữa nghệ thuật kiến trúc phương Đông và kỹ thuật xây dựng phương Tây.",
            "Cuộc đấu tranh giành quyền lực giữa các phe phái võ quan nơi biên ải.",
            "Khát vọng sáng tạo nghệ thuật thuần túy, cao siêu của người nghệ sĩ với lợi ích thiết thực, đời sống lầm than của nhân dân."
          ],
          "answer": 3,
          "explanation": "Bi kịch của Vũ Như Tô mang tầm vóc nhân loại: chàng muốn xây Cửu Trùng Đài tráng lệ muôn thuở bằng tài năng chân chính, nhưng lại mượn tay hôn quân Lê Tương Dực khiến dân chúng cơ cực, dẫn tới sự hủy diệt cả công trình lẫn bản thân."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Người kể chuyện và điểm nhìn",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-012",
          "number": 12,
          "difficulty": 3,
          "prompt": "Điền cặp cụm từ thích hợp nhất vào hai chỗ trống trong nhận định lí luận văn học sau:<br><em>“Nếu người kể chuyện ______ biết rõ mọi diễn biến, quá khứ, tương lai và suy nghĩ thầm kín của tất cả nhân vật, thì người kể chuyện ______ lại chỉ quan sát, cảm nhận câu chuyện qua giới hạn hiểu biết và trải nghiệm của một nhân vật cụ thể.”</em>",
          "options": [
            "ngôi thứ ba toàn tri – ngôi thứ ba hạn tri (hoặc ngôi thứ nhất).",
            "ngôi thứ nhất – ngôi thứ ba toàn tri.",
            "trữ tình – chính luận.",
            "khách quan – hoang đường."
          ],
          "answer": 0,
          "explanation": "Người kể chuyện ngôi thứ ba toàn tri (omniscient) bao quát toàn bộ thế giới nghệ thuật và nội tâm mọi nhân vật; còn ngôi thứ ba hạn tri hoặc ngôi thứ nhất bị giới hạn trong tầm nhìn, nhận thức của một nhân vật."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-013",
          "number": 13,
          "difficulty": 1,
          "prompt": "Dòng nào sau đây gồm toàn các từ viết <strong>đúng chính tả</strong>?",
          "options": [
            "Chỉnh chu, lãng mạng, sát nhập.",
            "Chỉnh chu, lãng mạn, sát nhập.",
            "Chỉn chu, lãng mạng, sáp nhập.",
            "Chỉn chu, lãng mạn, sáp nhập."
          ],
          "answer": 3,
          "explanation": "Các cách viết chuẩn theo Từ điển tiếng Việt là: 'chỉn chu' (chu đáo, cẩn thận), 'lãng mạn' (không phải 'mạng') và 'sáp nhập' (gộp lại thành một, không phải 'sát nhập')."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Dùng từ chuẩn xác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-014",
          "number": 14,
          "difficulty": 2,
          "prompt": "Câu nào sau đây sử dụng từ ngữ <strong>đúng</strong> cả về chính tả lẫn ý nghĩa?",
          "options": [
            "Nhờ sự hỗ trợ kịp thời của đồng đội, anh ấy đã vượt qua giai đoạn khó khăn nhất.",
            "Trong buổi thảo luận, bạn Nam đã trình bày những luận điểm hết sức sắc xảo.",
            "Cả đoàn du khách đều bất ngờ trước vẻ đẹp tráng lệ, trù phú của bức tranh sơn mài.",
            "Vì thiếu kinh nghiệm nên đội bóng vẫn còn tồn tại nhiều yếu điểm cần khắc phục ngay."
          ],
          "answer": 0,
          "explanation": "B sai chính tả ('sắc sảo' mới đúng). C dùng sai nghĩa ('trù phú' chỉ đất đai, vùng miền giàu có, không dùng cho bức tranh). D dùng nhầm 'yếu điểm' (điểm quan trọng) thay cho 'điểm yếu' (nhược điểm). Chỉ A hoàn toàn chuẩn xác."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ Hán Việt",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-015",
          "number": 15,
          "difficulty": 3,
          "prompt": "Trong câu: <em>“Tranh chấp lãnh thổ vùng biên giới vẫn là <strong>yếu điểm</strong> trong chương trình nghị sự của hội nghị thượng đỉnh lần này”</em>, từ <strong>“yếu điểm”</strong> có nghĩa chuẩn xác là gì?",
          "options": [
            "Nhược điểm, mặt hạn chế cần giấu kín của các bên tham gia.",
            "Kết luận cuối cùng đã được tất cả các quốc gia thống nhất thông qua.",
            "Chi tiết nhỏ nhặt ít được các đại biểu quan tâm thảo luận.",
            "Điểm trọng yếu, vấn đề quan trọng bậc nhất cần tập trung giải quyết."
          ],
          "answer": 3,
          "explanation": "Trong tiếng Hán Việt, 'yếu' (要) có nghĩa là quan trọng, thiết yếu (như trọng yếu, yếu nhân, yếu lược). Vì vậy 'yếu điểm' nghĩa là điểm quan trọng, khác hẳn 'điểm yếu' (nhược điểm)."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ trong ngữ cảnh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Từ <strong>“sâu”</strong> trong câu nào sau đây được dùng theo <strong>nghĩa gốc</strong>?",
          "options": [
            "Bài thơ để lại trong lòng người đọc những ấn tượng rất sâu.",
            "Mối quan hệ hợp tác giữa hai trường đại học ngày càng gắn bó sâu sắc.",
            "Đêm đã về khuya, cả con ngõ nhỏ chìm vào giấc ngủ sâu.",
            "Người dân địa phương phải đào giếng rất sâu mới tìm thấy mạch nước ngầm."
          ],
          "answer": 3,
          "explanation": "Nghĩa gốc của 'sâu' chỉ khoảng cách lớn từ bề mặt xuống đáy theo chiều thẳng đứng ('đào giếng rất sâu'). Các câu A, B, C đều dùng theo nghĩa chuyển (chỉ mức độ cảm xúc, gắn kết hoặc trạng thái giấc ngủ)."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi ngữ pháp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-017",
          "number": 17,
          "difficulty": 2,
          "prompt": "Xét câu sau: <em>“Những sinh viên đạt học bổng toàn phần của trường trong năm học vừa qua nhờ có thành tích nghiên cứu khoa học xuất sắc.”</em><br>Câu trên mắc lỗi ngữ pháp nào?",
          "options": [
            "Thiếu thành phần chủ ngữ.",
            "Thiếu thành phần vị ngữ.",
            "Sai quan hệ từ liên kết giữa hai vế đẳng lập.",
            "Dùng thừa dấu phẩy ngăn cách chủ ngữ và vị ngữ."
          ],
          "answer": 1,
          "explanation": "Cụm 'Những sinh viên đạt học bổng toàn phần của trường trong năm học vừa qua' mới chỉ là một cụm danh từ làm chủ ngữ, còn 'nhờ có thành tích...' là trạng ngữ chỉ nguyên nhân — toàn câu thiếu hẳn thành phần vị ngữ chính."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Sửa lỗi câu sai logic",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Câu <em>“Tác phẩm đã khắc họa sinh động hình ảnh những người công nhân, nông dân và tầng lớp lao động nói chung.”</em> mắc lỗi diễn đạt nào và cách sửa nào hợp lý nhất?",
          "options": [
            "Lỗi bao hàm logic (công nhân, nông dân vốn nằm trong tầng lớp lao động); nên sửa thành: 'Tác phẩm đã khắc họa sinh động hình ảnh công nhân, nông dân và nhiều tầng lớp lao động khác.'",
            "Lỗi thiếu trạng ngữ chỉ thời gian; nên thêm 'vào thế kỷ XX' ở cuối câu.",
            "Lỗi dùng sai từ 'khắc họa'; nên thay bằng 'vẽ tranh'.",
            "Lỗi lặp từ 'những'; nên xóa từ 'và' trong câu."
          ],
          "answer": 0,
          "explanation": "Không đặt các khái niệm có quan hệ bao hàm ('công nhân, nông dân' là bộ phận của 'tầng lớp lao động') ngang hàng nhau bằng từ 'và'. Thêm từ 'khác' ('và nhiều tầng lớp lao động khác') sẽ khắc phục triệt để lỗi logic."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phong cách ngôn ngữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-019",
          "number": 19,
          "difficulty": 2,
          "prompt": "Câu nào sau đây mang đặc trưng tiêu biểu nhất của <strong>phong cách ngôn ngữ khoa học</strong>?",
          "options": [
            "Chiều nay nắng vàng như mật ong trải dài trên những mái ngói rêu phong.",
            "Bão số 5 dự kiến đổ bộ vào rạng sáng mai, bà con vùng ven biển khẩn trương chằng chống nhà cửa!",
            "Trong điều kiện áp suất không đổi, thể tích của một khối lượng khí lí tưởng xác định tỉ lệ thuận với nhiệt độ tuyệt đối của nó.",
            "Cậu nhớ mang giúp tớ quyển vở ghi bài giải tích chiều nay nhé!"
          ],
          "answer": 2,
          "explanation": "Phong cách ngôn ngữ khoa học có tính trừu tượng, khái quát cao, lý trí, logic chặt chẽ và sử dụng hệ thống thuật ngữ chuyên ngành chính xác ('áp suất', 'khí lí tưởng', 'nhiệt độ tuyệt đối', 'tỉ lệ thuận')."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ & Thành phần biệt lập",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-020",
          "number": 20,
          "difficulty": 2,
          "prompt": "Trong câu: <em>“<strong>Có lẽ</strong> những trải nghiệm vấp ngã đầu đời chính là bài học quý giá nhất giúp người trẻ trưởng thành”</em>, cụm từ in đậm giữ chức năng gì?",
          "options": [
            "Thành phần tình thái, thể hiện mức độ tin cậy và cách nhìn nhận mang tính phỏng đoán của người nói.",
            "Thành phần cảm thán, bộc lộ trực tiếp niềm vui sướng vỡ òa.",
            "Thành phần gọi – đáp, dùng để thu hút sự chú ý của người nghe.",
            "Thành phần trạng ngữ chỉ thời gian diễn ra sự việc."
          ],
          "answer": 0,
          "explanation": "'Có lẽ' là thành phần biệt lập tình thái, dùng để biểu thị thái độ, cách đánh giá mang tính ước đoán (chưa khẳng định tuyệt đối) của người viết đối với nội dung được nêu trong câu."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - văn hóa",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Suốt hàng trăm năm lịch sử, giấy dó từng là chất liệu gắn bó mật thiết với đời sống văn hóa Việt Nam: từ những bản sắc phong triều đình, gia phả dòng họ, sách chép tay chữ Hán – Nôm cho đến dòng tranh dân gian Đông Hồ nổi tiếng. Nguyên liệu chính để làm giấy là lớp vỏ mềm của cây dó bầu hoặc cây dó rừng, mọc nhiều ở vùng trung du và miền núi phía Bắc.</p><p class='mb-2'><strong>(2)</strong> Quy trình làm giấy dó thủ công vô cùng công phu, có thể trải qua hơn mười công đoạn kéo dài nhiều ngày. Vỏ dó sau khi bóc được ngâm nước vôi trong rồi nấu cách thủy nhiều giờ cho mềm nhừ, tiếp đó giã nhuyễn bằng chày tay thành bột mịn. Bí quyết tạo nên độ dai hiếm có của giấy dó nằm ở chất kết dính tự nhiên lấy từ nhựa cây <em>mò</em>: chất keo này giúp các sợi xơ dó phân tán đều trong bể nước mà không bị vón cục, để khi thợ dùng liềm xeo múc từng lớp mỏng, các sợi thực vật đan xen chặt chẽ thành tờ giấy nhẹ, xốp nhưng rất khó rách.</p><p class='mb-2'><strong>(3)</strong> Nhờ cấu trúc sợi dài tự nhiên và không sử dụng hóa chất tẩy trắng công nghiệp có tính axit mạnh, giấy dó sở hữu độ bền đáng kinh ngạc: nhiều sắc phong và bản in cổ trên giấy dó vẫn giữ được nét mực rõ ràng sau ba đến năm thế kỷ, ít bị mối mọt hay giòn gãy như giấy bột gỗ hiện đại. Đặc biệt, khả năng thấm hút mực êm mà không bị nhòe giúp giấy dó trở thành chất liệu lý tưởng cho thư pháp và hội họa truyền thống.</p><p class='mb-2'><strong>(4)</strong> Tuy vậy, từ nửa sau thế kỷ XX, sự phổ biến của giấy công nghiệp giá rẻ đã khiến nhiều làng nghề làm giấy dó như Yên Thái (vùng Bưởi, Hà Nội) hay Dương Ổ (Bắc Ninh) thu hẹp đáng kể. Thu nhập bấp bênh và công việc đòi hỏi nhiều sức lao động khiến thế hệ trẻ ít mặn mà nối nghề.</p><p><strong>(5)</strong> Những năm gần đây, một hướng đi mới đang giúp giấy dó hồi sinh bền vững hơn. Thay vì cạnh tranh trực tiếp với giấy in công nghiệp đại trà, nhiều nghệ nhân và nhà thiết kế trẻ đã đưa giấy dó vào phân khúc nghệ thuật và quà tặng cao cấp: làm tranh màu nước, bìa sách thủ công, đèn trang trí nội thất và sổ tay mỹ thuật xuất khẩu. Khi giá trị thủ công và câu chuyện văn hóa được đặt đúng chỗ, tờ giấy cổ truyền không chỉ được lưu giữ trong bảo tàng mà còn bước trở lại đời sống đương đại.</p>",
      "questions": [
        {
          "id": "VACT27-P11-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (2), chất kết dính tự nhiên từ nhựa cây <em>mò</em> có vai trò trực tiếp gì trong quy trình xeo giấy dó?",
          "options": [
            "Tạo màu vàng nhạt đặc trưng cho các bản sắc phong cổ.",
            "Làm cho bề mặt giấy bóng láng và không thấm hút bất kỳ loại mực nào.",
            "Thay thế hoàn toàn công đoạn ngâm vôi và nấu vỏ dó.",
            "Giúp các sợi xơ dó phân tán đều trong bể nước mà không bị vón cục, tạo độ dai cho tờ giấy."
          ],
          "answer": 3,
          "explanation": "Đoạn (2) nêu rõ nhựa cây mò giúp các sợi xơ dó phân tán đều trong bể nước không bị vón cục, để khi xeo các sợi đan xen chặt tạo thành tờ giấy nhẹ, xốp và rất dai."
        },
        {
          "id": "VACT27-P11-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Theo đoạn (3), những nguyên nhân nào giúp giấy dó có thể lưu giữ bền bỉ qua nhiều thế kỷ?",
          "options": [
            "Được phủ nhiều lớp sơn mài chống nước ở cả hai mặt.",
            "Được sản xuất bằng máy ép nhiệt công suất lớn.",
            "Có cấu trúc sợi thực vật dài tự nhiên và không dùng hóa chất tẩy trắng có tính axit mạnh.",
            "Chỉ được bảo quản trong các kho lạnh chuyên dụng của bảo tàng hiện đại."
          ],
          "answer": 2,
          "explanation": "Đoạn (3) giải thích độ bền 3–5 thế kỷ của giấy dó bắt nguồn từ cấu trúc sợi dài tự nhiên và việc không sử dụng hóa chất tẩy trắng công nghiệp có tính axit mạnh."
        },
        {
          "id": "VACT27-P11-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "Nội dung chính của đoạn (4) và đoạn (5) được triển khai theo mạch logic nào?",
          "options": [
            "Nêu thực trạng mai một của làng nghề trước làn sóng công nghiệp hóa → chỉ ra hướng chuyển đổi phân khúc giúp giấy dó hồi sinh.",
            "So sánh chi tiết kỹ thuật xeo giấy giữa làng Yên Thái và làng Dương Ổ.",
            "Chứng minh giấy công nghiệp có tuổi thọ cao hơn giấy thủ công truyền thống.",
            "Phê phán các nhà thiết kế trẻ vì làm thay đổi hoàn toàn bản sắc của giấy dó."
          ],
          "answer": 0,
          "explanation": "Đoạn (4) trình bày khó khăn và sự thu hẹp của các làng nghề truyền thống; đoạn (5) mở ra giải pháp thực tế (chuyển sang phân khúc mỹ thuật, quà tặng cao cấp) giúp giấy dó hồi sinh."
        },
        {
          "id": "VACT27-P11-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Chi tiết nào sau đây <strong>không được đề cập</strong> trong văn bản?",
          "options": [
            "Giấy dó từng dùng để in tranh dân gian Đông Hồ và viết sắc phong.",
            "Giấy dó có khả năng thấm hút mực êm, ít nhòe nên hợp với thư pháp.",
            "Ngày nay giấy dó được ứng dụng làm đèn trang trí và sổ tay mỹ thuật.",
            "Nhà nước đã cấm hoàn toàn việc sử dụng giấy bột gỗ công nghiệp trong ngành xuất bản."
          ],
          "answer": 3,
          "explanation": "Các thông tin A, B, C đều xuất hiện trực tiếp trong đoạn (1), (3) và (5); văn bản không hề nhắc tới lệnh cấm giấy bột gỗ công nghiệp."
        },
        {
          "id": "VACT27-P11-025",
          "number": 25,
          "difficulty": 2,
          "prompt": "Thông điệp sâu sắc nhất mà tác giả muốn gửi gắm qua đoạn kết (5) là gì?",
          "options": [
            "Nghề thủ công truyền thống chỉ có thể tồn tại nếu giữ nguyên cách bán hàng giá rẻ như xưa.",
            "Chỉ các nghệ nhân cao tuổi mới đủ khả năng gìn giữ giá trị của giấy dó.",
            "Giấy dó nên thay thế hoàn toàn giấy in văn phòng để tiết kiệm chi phí sản xuất.",
            "Muốn bảo tồn di sản bền vững, cần sáng tạo cách ứng dụng phù hợp với nhu cầu thẩm mỹ đương đại thay vì chỉ cất giữ trong bảo tàng."
          ],
          "answer": 3,
          "explanation": "Đoạn (5) khẳng định khi tìm đúng phân khúc giá trị cao và kết nối với đời sống hiện đại (mỹ thuật, nội thất, quà tặng), nghề cổ truyền sẽ hồi sinh bền vững thay vì chỉ nằm yên trong bảo tàng."
        }
      ]
    },
    {
      "unitId": "P11-U-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản nghị luận",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-2'><strong>(1)</strong> Nhiều người trẻ ngày nay bước vào giai đoạn trưởng thành với một nỗi lo âm ỉ gọi là “hội chứng sợ bỏ lỡ”. Trước hàng loạt lời mời tham gia câu lạc bộ, các khóa học kỹ năng, dự án thiện nguyện và vô số cuộc hẹn xã giao, họ có xu hướng gật đầu với gần như tất cả. Họ tin rằng càng ôm đồm nhiều đầu việc thì tương lai càng rộng mở, nhưng thực tế lại thường rơi vào trạng thái kiệt sức mà không tạo ra dấu ấn rõ nét nào.</p><p class='mb-2'><strong>(2)</strong> Nói “có” trước một cơ hội mới luôn mang lại cảm giác hào hứng tức thì, còn nói “không” đòi hỏi sự tỉnh táo và đôi khi cả lòng can đảm. Tuy nhiên, thời gian và sức tập trung của mỗi cá nhân là nguồn tài nguyên hữu hạn. Nếu ví năng lượng cuộc đời như một dòng nước, thì việc mở quá nhiều nhánh rẽ cùng lúc sẽ khiến dòng chảy trở nên nông cạn, mất hẳn sức mạnh để khoét sâu vào những mục tiêu cốt lõi nhất.</p><p class='mb-2'><strong>(3)</strong> Các nhà tâm lý học hành vi chỉ ra rằng những người làm việc hiệu quả bậc nhất không hẳn là người làm việc nhiều giờ nhất, mà là người biết thiết lập ranh giới rõ ràng. Khi mạnh dạn từ chối những lời mời lệch khỏi định hướng bản thân một cách lịch sự và thẳng thắn, ta không hề trở nên ích kỷ; trái lại, ta đang tôn trọng cả thời gian của người khác lẫn chất lượng cam kết của chính mình đối với những việc thực sự quan trọng.</p><p><strong>(4)</strong> Vì vậy, trưởng thành không đo bằng danh sách dài dằng dặc những điều bạn đã nhận lời, mà bằng bản lĩnh chọn ra vài điều xứng đáng để theo đuổi đến cùng. Biết nói “không” đúng lúc thực chất chính là cách nói “có” đầy trách nhiệm với giấc mơ lớn nhất của đời mình.</p>",
      "questions": [
        {
          "id": "VACT27-P11-026",
          "number": 26,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), nguyên nhân tâm lý nào khiến nhiều người trẻ dễ nhận lời tham gia quá nhiều hoạt động cùng lúc?",
          "options": [
            "Sự bắt buộc khắt khe từ quy định của nhà trường.",
            "Áp lực tài chính buộc họ phải làm thêm nhiều công việc một lúc.",
            "Hội chứng sợ bỏ lỡ và niềm tin rằng ôm đồm càng nhiều thì tương lai càng rộng mở.",
            "Mong muốn chứng minh năng lực thể chất vượt trội trước bạn bè."
          ],
          "answer": 2,
          "explanation": "Đoạn (1) nêu trực tiếp nguyên nhân: nỗi lo mang tên 'hội chứng sợ bỏ lỡ' cùng suy nghĩ ôm đồm càng nhiều đầu việc thì cơ hội tương lai càng rộng mở."
        },
        {
          "id": "VACT27-P11-027",
          "number": 27,
          "difficulty": 2,
          "prompt": "Phép so sánh <em>“Nếu ví năng lượng cuộc đời như một dòng nước, thì việc mở quá nhiều nhánh rẽ cùng lúc sẽ khiến dòng chảy trở nên nông cạn...”</em> ở đoạn (2) nhằm làm sáng tỏ điều gì?",
          "options": [
            "Lợi ích của việc đa dạng hóa nguồn thu nhập trong xã hội hiện đại.",
            "Sự cần thiết phải thay đổi mục tiêu sống liên tục để tránh nhàm chán.",
            "Vai trò thiết yếu của tài nguyên nước đối với sự phát triển kinh tế.",
            "Tác hại của việc phân tán thời gian và sức tập trung khiến ta không thể đạt độ sâu ở mục tiêu cốt lõi."
          ],
          "answer": 3,
          "explanation": "Hình ảnh dòng nước bị chia thành quá nhiều nhánh rẽ trở nên nông cạn minh họa sinh động quy luật: dàn trải năng lượng vào quá nhiều việc sẽ làm mất sức bật và chiều sâu ở mục tiêu quan trọng nhất."
        },
        {
          "id": "VACT27-P11-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Theo đoạn (3), việc từ chối một lời mời không phù hợp một cách lịch sự và thẳng thắn có ý nghĩa gì?",
          "options": [
            "Thể hiện thái độ ích kỷ, thiếu tinh thần hợp tác trong tập thể.",
            "Giúp người trẻ tránh phải chịu mọi trách nhiệm trong công việc.",
            "Thể hiện sự tôn trọng thời gian của người khác và bảo vệ chất lượng cam kết của bản thân.",
            "Chứng tỏ người đó đã đạt được thành công tuyệt đối nên không cần kết giao thêm."
          ],
          "answer": 2,
          "explanation": "Đoạn (3) bác bỏ định kiến cho rằng từ chối là ích kỷ, khẳng định đó là biểu hiện tôn trọng thời gian của đối phương và giữ trọn chất lượng cho những cam kết trọng tâm của mình."
        },
        {
          "id": "VACT27-P11-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Câu văn kết bài: <em>“Biết nói ‘không’ đúng lúc thực chất chính là cách nói ‘có’ đầy trách nhiệm với giấc mơ lớn nhất của đời mình”</em> sử dụng thủ pháp diễn đạt nào nổi bật nhất?",
          "options": [
            "Nghịch ngữ / tương phản ('nói không' – 'nói có') để tạo chiều sâu triết lý và nhấn mạnh thông điệp.",
            "Nói quá phóng đại để gây tiếng cười châm biếm nhẹ nhàng.",
            "Liệt kê theo trình tự thời gian các cột mốc của tuổi trưởng thành.",
            "Điệp âm đầu nhằm mô phỏng nhịp điệu sôi nổi của tuổi trẻ."
          ],
          "answer": 0,
          "explanation": "Sự đặt cạnh đầy tương phản giữa 'nói không' (từ chối việc thứ yếu) và 'nói có' (cam kết trọn vẹn với mục tiêu lớn) tạo nên câu kết giàu sức nặng tư tưởng."
        },
        {
          "id": "VACT27-P11-030",
          "number": 30,
          "difficulty": 2,
          "prompt": "Quan điểm nào sau đây <strong>phù hợp nhất</strong> với tư tưởng chủ đạo của toàn bộ văn bản?",
          "options": [
            "Người trẻ nên từ chối mọi hoạt động ngoại khóa để chỉ tập trung đọc sách một mình.",
            "Hãy luôn đồng ý với tất cả mọi lời mời để không bao giờ phải hối tiếc.",
            "Cần biết chọn lọc có ý thức và thiết lập ranh giới hợp lý để dồn tâm sức cho những mục tiêu thực sự giá trị.",
            "Số giờ làm việc mỗi ngày là thước đo duy nhất quyết định hiệu quả thành công."
          ],
          "answer": 2,
          "explanation": "Văn bản không khuyên sống khép kín hay từ chối tất cả, mà đề cao bản lĩnh chọn lọc đúng lúc, thiết lập ranh giới để dồn nguồn lực hữu hạn vào những mục tiêu xứng đáng nhất."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Verb Tenses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-031",
          "number": 31,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>By the end of next semester, the engineering students ______ three functional prototypes of their solar-powered drone.",
          "options": [
            "will build",
            "have built",
            "will have built",
            "are building"
          ],
          "answer": 2,
          "explanation": "Cụm từ chỉ mốc hoàn thành trong tương lai 'By the end of next semester' đi với thì tương lai hoàn thành: 'will have + V3/ed' → 'will have built'."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Phrasal Verbs",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-032",
          "number": 32,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>To protect local rivers from plastic waste, several supermarkets have promised to cut ______ on single-use packaging.",
          "options": [
            "down",
            "off",
            "out",
            "across"
          ],
          "answer": 0,
          "explanation": "Cụm động từ 'cut down on something' nghĩa là cắt giảm mức độ sử dụng thứ gì đó. Các giới từ khác không tạo thành cụm phù hợp với 'on'."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Quantifiers",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Although the remote island attracts tourists in summer, there is very ______ fresh drinking water available during the dry season.",
          "options": [
            "few",
            "little",
            "many",
            "several"
          ],
          "answer": 1,
          "explanation": "'water' là danh từ không đếm được nên chỉ đi được với 'little' (rất ít, gần như không đủ). 'few', 'many' và 'several' chỉ dùng cho danh từ đếm được số nhiều."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Comparisons",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Thanks to the newly installed fiber-optic cable, downloading large research datasets is now nearly three times ______ it was last year.",
          "options": [
            "as fast as",
            "faster than",
            "so faster as",
            "more fast than"
          ],
          "answer": 0,
          "explanation": "Cấu trúc so sánh bội số chuẩn ngữ pháp tiếng Anh: 'twice / three times / half + as + adj/adv + as' → 'three times as fast as'."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Word Formation",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-035",
          "number": 35,
          "difficulty": 1,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Architects are increasingly prioritizing environmental ______ when designing public schools and community libraries.",
          "options": [
            "sustain",
            "sustainable",
            "sustainably",
            "sustainability"
          ],
          "answer": 3,
          "explanation": "Sau tính từ 'environmental' và làm tân ngữ cho động từ 'prioritizing' cần một danh từ → 'sustainability' (tính bền vững)."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Subject-Verb Agreement",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br><u>Every</u> (A) student and laboratory assistant <u>were</u> (B) required to wear safety goggles <u>before</u> (C) handling the chemical <u>samples</u> (D).",
          "options": [
            "(A) Every",
            "(B) were",
            "(C) before",
            "(D) samples"
          ],
          "answer": 1,
          "explanation": "Cấu trúc 'Every + N1 + and + N2' luôn được xem là chủ ngữ số ít và đi với động từ chia số ít → phải sửa 'were' thành 'was'."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Relative Clauses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The marine biologist <u>whom</u> (A) led the coral restoration project <u>received</u> (B) an international award <u>for</u> (C) her pioneering <u>work</u> (D).",
          "options": [
            "(A) whom",
            "(B) received",
            "(C) for",
            "(D) work"
          ],
          "answer": 0,
          "explanation": "Đại từ quan hệ đứng ngay trước động từ 'led' giữ chức năng CHỦ NGỮ của mệnh đề quan hệ → phải dùng 'who' (không dùng tân ngữ 'whom')."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Parallel Structure",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-038",
          "number": 38,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Regular cycling <u>not only</u> (A) strengthens cardiovascular <u>health</u> (B) but also <u>reducing</u> (C) daily commuting <u>stress</u> (D).",
          "options": [
            "(A) not only",
            "(B) health",
            "(C) reducing",
            "(D) stress"
          ],
          "answer": 2,
          "explanation": "Cấu trúc song song 'not only + V(s) ... but also + V(s)': sau 'not only' là động từ chia số ít 'strengthens', nên sau 'but also' phải là 'reduces' (không dùng 'reducing')."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Pronouns",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-039",
          "number": 39,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The new security system <u>updates</u> (A) <u>itself</u> (B) overnight, which makes <u>them</u> (C) far more reliable <u>than</u> (D) the previous version.",
          "options": [
            "(A) updates",
            "(B) itself",
            "(C) them",
            "(D) than"
          ],
          "answer": 2,
          "explanation": "Danh từ được thay thế là 'The new security system' (số ít) → đại từ tân ngữ tương ứng phải là 'it', không dùng số nhiều 'them'."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Uncountable Nouns",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The meteorologist <u>shared</u> (A) several helpful <u>advices</u> (B) on how farmers <u>could</u> (C) protect their crops from sudden <u>frost</u> (D).",
          "options": [
            "(A) shared",
            "(B) advices",
            "(C) could",
            "(D) frost"
          ],
          "answer": 1,
          "explanation": "'advice' (lời khuyên) là danh từ không đếm được trong tiếng Anh nên không có dạng số nhiều 'advices' → phải sửa thành 'pieces of advice' (hoặc 'tips')."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Modals of Deduction",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-041",
          "number": 41,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>I am almost certain that Minh forgot his umbrella on the bus because the hallway stand is empty.</em>",
          "options": [
            "Minh should have left his umbrella on the bus instead of putting it in the hallway.",
            "Minh can't have taken his umbrella onto the bus this morning.",
            "Minh must have left his umbrella on the bus, as the hallway stand is empty.",
            "Minh might leave his umbrella on the bus tomorrow if the stand stays empty."
          ],
          "answer": 2,
          "explanation": "Suy đoán có độ chắc chắn rất cao về một việc đã xảy ra trong quá khứ ('almost certain that ... forgot') được viết lại bằng 'must have + V3/ed' → 'must have left'."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Conditional Sentences",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-042",
          "number": 42,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Unless the bridge repairs finish ahead of schedule, commuters will face traffic delays all week.</em>",
          "options": [
            "If the bridge repairs do not finish ahead of schedule, commuters will face traffic delays all week.",
            "Commuters will face traffic delays all week even if the bridge repairs finish early.",
            "If the bridge repairs finish ahead of schedule, commuters will still face traffic delays.",
            "Bridge repairs rarely cause traffic delays for commuters during the week."
          ],
          "answer": 0,
          "explanation": "'Unless + mệnh đề khẳng định' tương đương trực tiếp với 'If ... not' → 'If the bridge repairs do not finish ahead of schedule...'."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Comparisons",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>No other botanical garden in the region attracts as many visitors as the Highland Conservatory.</em>",
          "options": [
            "The Highland Conservatory is less popular than several other botanical gardens in the region.",
            "All botanical gardens in the region receive exactly the same number of visitors.",
            "Few visitors know where the Highland Conservatory is located in the region.",
            "The Highland Conservatory is the most visited botanical garden in the region."
          ],
          "answer": 3,
          "explanation": "'No other X ... as many ... as Y' là cách diễn đạt phủ định tương đương với so sánh bậc nhất: Y là nơi thu hút nhiều khách nhất ('the most visited')."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Passive Reporting Structures",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-044",
          "number": 44,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Historians believe that ancient sailors used star charts to cross the open ocean safely.</em>",
          "options": [
            "Ancient sailors are believed to have used star charts to cross the open ocean safely.",
            "Ancient sailors were believing that historians used star charts to cross the ocean.",
            "It was believed by ancient sailors that historians could cross the ocean safely.",
            "Ancient sailors are believed to use star charts right now to cross the ocean."
          ],
          "answer": 0,
          "explanation": "Chuyển câu bị động tường thuật có động từ mệnh đề 'that' ở quá khứ ('used') trong khi động từ chính ở hiện tại ('believe'): 'S + is/are believed + to have + V3/ed' → 'are believed to have used'."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>“Why don’t we run one more trial before publishing the survey results?” Lan said to her teammates.</em>",
          "options": [
            "Lan warned her teammates never to publish the survey results.",
            "Lan refused to run another trial before publishing the survey results.",
            "Lan suggested running one more trial before publishing the survey results.",
            "Lan apologized for running one more trial after publishing the results."
          ],
          "answer": 2,
          "explanation": "Câu đề nghị 'Why don't we + V?' khi chuyển sang lời nói gián tiếp dùng cấu trúc 'suggest + V-ing' → 'suggested running one more trial...'."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Urban Design & Climate",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> For more than a century, modern cities treated heavy rain as an enemy to be pushed away as rapidly as possible. Planners paved streets with waterproof asphalt and built vast networks of concrete pipes to channel stormwater straight into nearby rivers. However, as extreme downpours grow more frequent, these rigid drainage systems are increasingly overwhelmed, turning major avenues into temporary rivers within minutes.</p><p class='mb-2'><strong>[2]</strong> In response, urban planners are embracing the concept of the “sponge city,” an approach popularized by Chinese landscape architect Kongjian Yu. Rather than fighting rainwater with hard concrete walls, a sponge city absorbs, filters, and stores water where it falls. Permeable pavements let rain seep directly into gravel beds underneath, while sunken parks, rain gardens, and restored wetlands hold excess runoff during storms and slowly release it back into the ground.</p><p class='mb-2'><strong>[3]</strong> The advantages of living with water extend far beyond flood control. When rainwater passes through layers of soil and native wetland plants, pollutants such as motor oil and road dust are naturally trapped before reaching local aquifers. During dry summer months, stored water can be pumped up to irrigate street trees, and evaporating moisture from urban ponds lowers surrounding air temperatures by several degrees, easing the urban heat island effect.</p><p><strong>[4]</strong> Converting an older metropolis into a sponge city is neither quick nor effortless. Retrofitting narrow historic streets requires careful coordination with underground utility lines, and sponge features alone cannot fully neutralize rare, catastrophic typhoons. Even so, combining green infrastructure with upgraded underground drains offers cities a far more resilient and livable future than concrete alone ever could.</p>",
      "questions": [
        {
          "id": "VACT27-P11-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the main topic of the passage?",
          "options": [
            "The history of asphalt manufacturing in twentieth-century cities.",
            "Methods for predicting catastrophic typhoons using urban ponds.",
            "Why underground utility lines should be removed from historic neighborhoods.",
            "How sponge-city design manages rainwater sustainably and improves urban resilience."
          ],
          "answer": 3,
          "explanation": "Toàn bài nêu hạn chế của hệ thống thoát nước bê tông cũ (đoạn 1), giải thích nguyên lý đô thị bọt biển (đoạn 2), các lợi ích phụ trợ (đoạn 3) và thách thức cũng như triển vọng kết hợp (đoạn 4)."
        },
        {
          "id": "VACT27-P11-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "According to paragraph 1, why do traditional concrete drainage systems increasingly fail during modern storms?",
          "options": [
            "Waterproof surfaces and rigid pipe networks cannot handle the volume of more frequent extreme downpours.",
            "City planners forgot to connect concrete pipes to nearby rivers.",
            "Asphalt absorbs too much water and collapses immediately.",
            "Rivers no longer allow stormwater to enter them."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 chỉ rõ đường nhựa chống thấm và mạng lưới ống bê tông cứng nhắc ngày càng bị quá tải ('overwhelmed') trước những trận mưa cực đoan xuất hiện dày đặc hơn."
        },
        {
          "id": "VACT27-P11-048",
          "number": 48,
          "difficulty": 1,
          "prompt": "In paragraph 2, what does the word <strong>it</strong> refer to?",
          "options": [
            "gravel",
            "a concrete wall",
            "excess runoff",
            "a storm"
          ],
          "answer": 2,
          "explanation": "Cụm từ trước đó là 'hold excess runoff during storms and slowly release it back into the ground' → 'it' thay thế trực tiếp cho 'excess runoff' (lượng nước mưa chảy tràn dư thừa)."
        },
        {
          "id": "VACT27-P11-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "In paragraph 2, the word <strong>Permeable</strong> is closest in meaning to ______.",
          "options": [
            "extremely slippery",
            "expensive to repair",
            "made of solid steel",
            "allowing liquid to pass through"
          ],
          "answer": 3,
          "explanation": "Ngữ cảnh câu 'Permeable pavements let rain seep directly into gravel beds underneath' cho thấy 'permeable' nghĩa là có tính thấm, cho phép chất lỏng thấm qua."
        },
        {
          "id": "VACT27-P11-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "According to paragraph 3, which of the following is <strong>NOT</strong> mentioned as a benefit of sponge-city features?",
          "options": [
            "Naturally filtering pollutants like motor oil from rainwater.",
            "Providing stored water to irrigate street trees in dry months.",
            "Cooling urban air temperatures through evaporating moisture.",
            "Generating hydroelectricity for residential apartment buildings."
          ],
          "answer": 3,
          "explanation": "Đoạn 3 đề cập lọc chất ô nhiễm (A), tưới cây xanh mùa khô (B) và làm mát không khí đô thị (C); hoàn toàn không đề cập việc phát thủy điện (D)."
        },
        {
          "id": "VACT27-P11-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "Why does paragraph 4 mention narrow historic streets?",
          "options": [
            "To illustrate a practical challenge involved in retrofitting older cities with sponge features.",
            "To argue that historic cities never experience heavy flooding.",
            "To show that ancient architects invented permeable asphalt.",
            "To recommend demolishing old neighborhoods to build wetlands."
          ],
          "answer": 0,
          "explanation": "Đoạn 4 nêu việc cải tạo những con phố cổ chật hẹp (phải tránh hệ thống hạ tầng ngầm) nhằm minh họa rằng chuyển đổi đô thị cũ không hề nhanh hay dễ dàng."
        },
        {
          "id": "VACT27-P11-052",
          "number": 52,
          "difficulty": 2,
          "prompt": "What conclusion does the author reach in paragraph 4?",
          "options": [
            "Cities should completely abandon underground drains and rely solely on parks.",
            "Sponge-city features are too risky to use in areas affected by typhoons.",
            "Concrete walls remain the most livable solution for every city.",
            "Integrating green sponge infrastructure with upgraded traditional drainage yields the best urban resilience."
          ],
          "answer": 3,
          "explanation": "Câu kết đoạn 4 khẳng định kết hợp hạ tầng xanh (sponge) với hệ thống cống ngầm nâng cấp sẽ tạo nên đô thị bền vững và đáng sống hơn nhiều so với chỉ dùng bê tông."
        }
      ]
    },
    {
      "unitId": "P11-U-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Forest Ecology & Science",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Walking through a mature forest, an observer sees individual trunks rising separately from the soil. Beneath the forest floor, however, most of those trees are physically linked by vast webs of microscopic fungal threads called mycorrhizal networks. In this ancient symbiosis, trees deliver carbon-rich sugars produced by photosynthesis down to the fungi, while the fungi—whose hair-like filaments reach far tighter soil pores than tree roots can—forage for phosphorus, nitrogen, and water to supply back to the trees.</p><p class='mb-2'><strong>[2]</strong> Because a single fungal web can colonize the roots of dozens of neighboring trees, ecologists began investigating whether resources pass from one tree to another through these shared conduits. In landmark isotope-tracing experiments during the late 1990s, forest ecologist Suzanne Simard exposed birch saplings to carbon dioxide containing a harmless chemical tracer and later detected that carbon inside nearby Douglas fir seedlings growing in deep shade. The finding sparked popular descriptions of forests as cooperative networks sometimes nicknamed the “Wood Wide Web.”</p><p class='mb-2'><strong>[3]</strong> Subsequent studies revealed that fungal links can also carry chemical stress signals. When an insect outbreak attacks one pine tree, defensive compounds moving through shared fungal hyphae can prompt neighboring pines to boost their own chemical defenses before pests even reach them. For young seedlings struggling beneath a dense canopy, plugging into an established fungal network often improves survival rates during drought.</p><p class='mb-2'><strong>[4]</strong> Yet scientific enthusiasm has recently met healthy skepticism. A comprehensive 2023 review led by evolutionary biologists Justine Karst and Melanie Jones re-examined decades of published field data and cautioned against overstating how altruistically trees behave. Their analysis found that while carbon transfer between trees certainly occurs, the quantities moved are often tiny and do not consistently prove that mature “mother trees” intentionally nurture their own offspring.</p><p class='mb-2'><strong>[5]</strong> Instead, many researchers now view the underground marketplace from the fungus’s perspective. Fungi are active negotiators, not passive pipes: they tend to trade more phosphorus to whichever host tree offers the most carbon in return, effectively managing the exchange to maximize their own growth and survival.</p><p><strong>[6]</strong> Even without romanticized metaphors, understanding mycorrhizal networks carries major practical value for forestry. Clear-cutting entire hillsides and scraping away topsoil disrupts these delicate fungal communities, slowing regrowth for years. Retaining scattered mature trees and intact forest soil during selective logging helps preserve the underground partnerships that enable future woodlands to recover.</p>",
      "questions": [
        {
          "id": "VACT27-P11-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "What is the best title for the passage?",
          "options": [
            "Mycorrhizal Networks: Underground Partnerships and Ongoing Scientific Debate",
            "Why Fungi Are Destroying Mature Douglas Fir Forests",
            "How Birch Trees Produce More Oxygen Than Pine Trees",
            "The Complete Failure of Isotope-Tracing Experiments"
          ],
          "answer": 0,
          "explanation": "Bài đọc trình bày cơ chế cộng sinh nấm rễ (đoạn 1–3), góc nhìn phản biện khoa học năm 2023 về vai trò thực sự của nấm và cây (đoạn 4–5) và ứng dụng vào lâm nghiệp bền vững (đoạn 6)."
        },
        {
          "id": "VACT27-P11-054",
          "number": 54,
          "difficulty": 1,
          "prompt": "According to paragraph 1, what do trees provide to mycorrhizal fungi in exchange for soil minerals and water?",
          "options": [
            "Phosphorus and nitrogen",
            "Microscopic filaments for soil exploration",
            "Defensive compounds against drought",
            "Carbon-rich sugars made through photosynthesis"
          ],
          "answer": 3,
          "explanation": "Đoạn 1 nêu rõ cây chuyển các loại đường giàu carbon tạo ra từ quang hợp ('carbon-rich sugars produced by photosynthesis') xuống cho nấm."
        },
        {
          "id": "VACT27-P11-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "In paragraph 1, the word <strong>forage</strong> is closest in meaning to ______.",
          "options": [
            "search actively",
            "destroy rapidly",
            "block completely",
            "ignore entirely"
          ],
          "answer": 0,
          "explanation": "Các sợi nấm len lỏi vào khe đất siêu nhỏ để 'forage for phosphorus, nitrogen, and water' = tìm kiếm, khai thác tích cực nguồn dinh dưỡng và nước."
        },
        {
          "id": "VACT27-P11-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "In paragraph 3, how do shared fungal links help neighboring pine trees during an insect outbreak?",
          "options": [
            "By physically trapping insects inside underground soil pores.",
            "By forcing young seedlings to drop all of their leaves.",
            "By cutting off water supplies to the infected tree immediately.",
            "By transmitting chemical stress signals that trigger early defensive responses."
          ],
          "answer": 3,
          "explanation": "Đoạn 3 nêu rõ các hợp chất tín hiệu cảnh báo truyền qua sợi nấm kích thích các cây thông lân cận tăng cường chất phòng vệ hóa học trước cả khi sâu bệnh lan tới."
        },
        {
          "id": "VACT27-P11-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "What was the main caution raised by the 2023 review mentioned in paragraph 4?",
          "options": [
            "Isotope tracers are too dangerous to use in forest ecosystems.",
            "Carbon never moves between neighboring trees under any circumstances.",
            "Field evidence does not consistently prove that mature trees deliberately nurture their own offspring with large carbon transfers.",
            "Mycorrhizal fungi only exist in tropical rainforests."
          ],
          "answer": 2,
          "explanation": "Đoạn 4 cho biết nghiên cứu tổng quan năm 2023 xác nhận có sự chuyển carbon nhưng lượng thường rất nhỏ và chưa đủ bằng chứng nhất quán rằng 'cây mẹ' cố ý nuôi dưỡng con cái một cách vị tha."
        },
        {
          "id": "VACT27-P11-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "In paragraph 5, why does the author describe fungi as <strong>“active negotiators”</strong>?",
          "options": [
            "Because fungi stop trading phosphorus whenever sunlight increases.",
            "Because fungi force forest managers to sign logging agreements.",
            "Because fungi refuse to connect to more than one tree species.",
            "Because fungi selectively allocate nutrients to trees that offer the best carbon return for fungal growth."
          ],
          "answer": 3,
          "explanation": "Đoạn 5 giải thích nấm không phải đường ống thụ động mà chủ động phân bổ nhiều phốt pho hơn cho cây chủ nào trả lại nhiều carbon nhất nhằm tối ưu hóa sinh trưởng của chính nấm."
        },
        {
          "id": "VACT27-P11-059",
          "number": 59,
          "difficulty": 1,
          "prompt": "In paragraph 5, what does the word <strong>their</strong> refer to?",
          "options": [
            "researchers",
            "host trees",
            "fungi",
            "passive pipes"
          ],
          "answer": 2,
          "explanation": "Chủ ngữ của mệnh đề là 'they' (tức 'Fungi') quản lý sự trao đổi để tối ưu hóa sự phát triển và sinh tồn của chính chúng ('their own growth and survival')."
        },
        {
          "id": "VACT27-P11-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "Which forestry practice is best supported by paragraph 6?",
          "options": [
            "Clear-cutting entire slopes and removing topsoil to plant uniform crops.",
            "Planting trees far apart so their roots can never connect underground.",
            "Applying synthetic fungicides before planting new tree seedlings.",
            "Using selective logging while leaving some mature trees and topsoil undisturbed to protect fungal networks."
          ],
          "answer": 3,
          "explanation": "Đoạn 6 chỉ rõ việc khai thác chọn lọc, giữ lại rải rác cây trưởng thành và lớp đất mặt nguyên vẹn sẽ bảo vệ hệ nấm cộng sinh, giúp rừng phục hồi nhanh hơn nhiều so với chặt trắng."
        }
      ]
    },
    {
      "unitId": "P11-U-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Đại số - Hình phẳng thực tế",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-061",
          "number": 61,
          "difficulty": 2,
          "prompt": "Một nông dân dùng đúng 120 m lưới thép để rào một khu đất hình chữ nhật và đồng thời căng thêm một vách ngăn song song với chiều rộng chia khu đất thành hai ô trồng rau liền kề. Diện tích lớn nhất của cả khu đất hình chữ nhật mà người nông dân có thể rào được là:",
          "options": [
            "540 m<sup>2</sup>.",
            "600 m<sup>2</sup>.",
            "675 m<sup>2</sup>.",
            "900 m<sup>2</sup>."
          ],
          "answer": 1,
          "explanation": "Gọi chiều dài là a và chiều rộng là b (a, b > 0). Vì có 2 cạnh chiều dài và 3 đoạn chiều rộng (gồm 2 cạnh biên và 1 vách ngăn), ta có 2a + 3b = 120 ⇒ a = 60 − 1,5b. Diện tích S = ab = 60b − 1,5b<sup>2</sup> đạt cực đại tại b = 60 / 3 = 20 m, khi đó a = 30 m và S<sub>max</sub> = 30 × 20 = 600 m<sup>2</sup>."
        }
      ]
    },
    {
      "unitId": "P11-U-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình bậc hai chứa tham số",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Cho phương trình x<sup>2</sup> − 2(m + 1)x + m<sup>2</sup> + 3 = 0 (với m là tham số thực). Giá trị của m để phương trình có hai nghiệm thực phân biệt x<sub>1</sub>, x<sub>2</sub> thỏa mãn x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 22 là:",
          "options": [
            "m = −6.",
            "m = 2.",
            "m = 3.",
            "m = 4."
          ],
          "answer": 1,
          "explanation": "Điều kiện có 2 nghiệm thực phân biệt: Δ' = (m + 1)<sup>2</sup> − (m<sup>2</sup> + 3) = 2m − 2 > 0 ⇔ m > 1. Theo định lí Vi-ét: x<sub>1</sub> + x<sub>2</sub> = 2(m + 1) và x<sub>1</sub>x<sub>2</sub> = m<sup>2</sup> + 3. Ta có x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub> = 2m<sup>2</sup> + 8m − 2 = 22 ⇔ m<sup>2</sup> + 4m − 12 = 0 ⇔ m = 2 (nhận) hoặc m = −6 (loại vì m > 1)."
        }
      ]
    },
    {
      "unitId": "P11-U-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Bài toán tăng trưởng & khấu hao hàm mũ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-063",
          "number": 63,
          "difficulty": 2,
          "prompt": "Một doanh nghiệp mua một dây chuyền sản xuất mới với giá 800 triệu đồng. Biết rằng giá trị còn lại của dây chuyền giảm 15% sau mỗi năm sử dụng theo phương pháp khấu hao lũy tiến. Sau đúng 4 năm sử dụng, giá trị còn lại của dây chuyền gần nhất với số nào sau đây?",
          "options": [
            "320,0 triệu đồng.",
            "417,6 triệu đồng.",
            "452,4 triệu đồng.",
            "491,3 triệu đồng."
          ],
          "answer": 1,
          "explanation": "Sau mỗi năm, giá trị còn lại bằng 1 − 15% = 0,85 lần giá trị năm trước. Sau 4 năm, giá trị còn lại là V = 800 × (0,85)<sup>4</sup> = 800 × 0,52200625 = 417,605 triệu đồng (gần nhất với 417,6 triệu đồng)."
        }
      ]
    },
    {
      "unitId": "P11-U-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Lũy thừa - Logarit",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-064",
          "number": 64,
          "difficulty": 2,
          "prompt": "Gọi x<sub>1</sub>, x<sub>2</sub> là hai nghiệm thực của phương trình log<sub>3</sub>(x<sup>2</sup> − 4x + 6) = 2. Giá trị của biểu thức T = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> bằng:",
          "options": [
            "10.",
            "16.",
            "22.",
            "25."
          ],
          "answer": 2,
          "explanation": "Vì x<sup>2</sup> − 4x + 6 = (x − 2)<sup>2</sup> + 2 > 0 với mọi x ∈ ℝ nên phương trình tương đương x<sup>2</sup> − 4x + 6 = 3<sup>2</sup> = 9 ⇔ x<sup>2</sup> − 4x − 3 = 0. Theo Vi-ét: x<sub>1</sub> + x<sub>2</sub> = 4, x<sub>1</sub>x<sub>2</sub> = −3 ⇒ T = (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 2x<sub>1</sub>x<sub>2</sub> = 16 − 2(−3) = 22."
        }
      ]
    },
    {
      "unitId": "P11-U-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Ma trận kề & Đường đi Euler",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-065",
          "number": 65,
          "difficulty": 2,
          "prompt": "Cho đồ thị vô hướng liên thông biểu diễn mạng lưới 6 trạm dữ liệu A, B, C, D, E, F với ma trận kề như bảng sau:<div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Ma trận kề biểu diễn các tuyến cáp nối trực tiếp giữa 6 trạm dữ liệu A, B, C, D, E, F (1 = có nối trực tiếp, 0 = không nối trực tiếp)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Trạm</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">A</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">B</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">C</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">D</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">E</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">F</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">A</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">B</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">C</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">D</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">E</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">F</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr></tbody></table></div></div>Kết luận nào sau đây là <strong>đúng</strong> về đồ thị trên?",
          "options": [
            "Đồ thị có 8 cạnh và tồn tại chu trình Euler.",
            "Đồ thị có 8 cạnh, tồn tại đường đi Euler nối giữa D và E nhưng không có chu trình Euler.",
            "Đồ thị có 16 cạnh và không tồn tại đường đi Euler.",
            "Đồ thị có 9 cạnh và có đúng 4 đỉnh bậc lẻ."
          ],
          "answer": 1,
          "explanation": "Tính bậc các đỉnh theo tổng từng hàng: deg(A) = 2, deg(B) = 4, deg(C) = 2, deg(D) = 3, deg(E) = 3, deg(F) = 2. Tổng bậc bằng 16 ⇒ số cạnh là 16 : 2 = 8. Đồ thị liên thông có đúng 2 đỉnh bậc lẻ là D và E nên tồn tại đường đi Euler bắt đầu từ D (hoặc E) và kết thúc ở E (hoặc D), nhưng không có chu trình Euler."
        }
      ]
    },
    {
      "unitId": "P11-U-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Đường đi ngắn nhất",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-066",
          "number": 66,
          "difficulty": 3,
          "prompt": "Một mạng lưới giao hàng gồm 6 điểm A, B, C, D, E, F được nối bằng các tuyến đường hai chiều có độ dài (km) lần lượt là: AB = 4, AC = 2, BC = 1, BD = 5, CD = 8, CE = 10, DE = 2, DF = 6, EF = 3. Độ dài đường đi ngắn nhất từ điểm A đến điểm F bằng:",
          "options": [
            "12 km.",
            "13 km.",
            "14 km.",
            "15 km."
          ],
          "answer": 1,
          "explanation": "Áp dụng thuật toán Dijkstra từ đỉnh A: d(C) = 2; d(B) = min(4, d(C) + 1) = 3 (theo đường A → C → B); d(D) = min(d(B) + 5, d(C) + 8) = 8; d(E) = min(d(C) + 10, d(D) + 2) = 10; d(F) = min(d(D) + 6, d(E) + 3) = min(14, 13) = 13 km (lộ trình A → C → B → D → E → F)."
        }
      ]
    },
    {
      "unitId": "P11-U-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình lượng giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-067",
          "number": 67,
          "difficulty": 2,
          "prompt": "Tổng tất cả các nghiệm của phương trình sin 2x − √3·cos x = 0 trên đoạn [0; 2π] bằng:",
          "options": [
            "2π.",
            "5π / 2.",
            "3π.",
            "4π."
          ],
          "answer": 2,
          "explanation": "Biến đổi sin 2x = 2sin x·cos x ⇒ cos x·(2sin x − √3) = 0 ⇔ cos x = 0 hoặc sin x = √3 / 2. Trên [0; 2π], phương trình có 4 nghiệm phân biệt là π/2, 3π/2, π/3 và 2π/3. Tổng các nghiệm là (π/2 + 3π/2) + (π/3 + 2π/3) = 2π + π = 3π."
        }
      ]
    },
    {
      "unitId": "P11-U-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ thức lượng trong tam giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-068",
          "number": 68,
          "difficulty": 2,
          "prompt": "Để đo chiều cao một tháp truyền hình đứng thẳng trên mặt đất phẳng, kỹ sư chọn hai điểm quan sát A và B thẳng hàng với chân tháp H (B nằm giữa A và H) cách nhau AB = 40 m. Góc nâng nhìn lên đỉnh tháp đo được tại A là 30° và tại B là 45°. Chiều cao h của tháp (làm tròn đến một chữ số thập phân) bằng:",
          "options": [
            "48,2 m.",
            "54,6 m.",
            "60,0 m.",
            "69,3 m."
          ],
          "answer": 1,
          "explanation": "Trong hai tam giác vuông tại H: BH = h / tan 45° = h và AH = h / tan 30° = h√3. Vì B nằm giữa A và H nên AH − BH = AB ⇔ h(√3 − 1) = 40 ⇒ h = 40 / (√3 − 1) = 20(√3 + 1) ≈ 54,64 m."
        }
      ]
    },
    {
      "unitId": "P11-U-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Giới hạn và hàm số liên tục",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-069",
          "number": 69,
          "difficulty": 3,
          "prompt": "Biết rằng các số thực a, b thỏa mãn lim<sub>x→2</sub> (x<sup>2</sup> + ax + b) / (x − 2) = 5. Giá trị của tổng a + b bằng:",
          "options": [
            "−5.",
            "−3.",
            "5.",
            "7."
          ],
          "answer": 0,
          "explanation": "Để giới hạn hữu hạn khi mẫu tiến về 0 thì tử phải triệt tiêu tại x = 2: 4 + 2a + b = 0 ⇒ b = −2a − 4. Khi đó (x<sup>2</sup> + ax − 2a − 4) / (x − 2) = (x − 2)(x + a + 2) / (x − 2) = x + a + 2. Cho x → 2 ta được 2 + a + 2 = 5 ⇒ a = 1 và b = −6. Vậy a + b = −5."
        }
      ]
    },
    {
      "unitId": "P11-U-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Đạo hàm và ứng dụng vật lí",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-070",
          "number": 70,
          "difficulty": 2,
          "prompt": "Một chất điểm chuyển động thẳng với phương trình quãng đường s(t) = −t<sup>3</sup> + 9t<sup>2</sup> + 12t (trong đó t ≥ 0 tính bằng giây và s tính bằng mét). Vận tốc tức thời lớn nhất của chất điểm trong quá trình chuyển động bằng:",
          "options": [
            "27 m/s.",
            "36 m/s.",
            "39 m/s.",
            "45 m/s."
          ],
          "answer": 2,
          "explanation": "Vận tốc tức thời là đạo hàm bậc nhất của quãng đường: v(t) = s'(t) = −3t<sup>2</sup> + 18t + 12 = −3(t − 3)<sup>2</sup> + 39. Do đó vận tốc đạt giá trị lớn nhất v<sub>max</sub> = 39 m/s tại thời điểm t = 3 giây."
        }
      ]
    },
    {
      "unitId": "P11-U-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Tính chất tích phân & Đổi biến",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Cho hàm số f(x) liên tục trên đoạn [0; 4] thỏa mãn ∫<sub>0</sub><sup>4</sup> f(x)dx = 12. Giá trị của tích phân I = ∫<sub>0</sub><sup>2</sup> [3f(2x) + 4x]dx bằng:",
          "options": [
            "20.",
            "26.",
            "34.",
            "44."
          ],
          "answer": 1,
          "explanation": "Đặt u = 2x ⇒ dx = du / 2; khi x = 0 thì u = 0, khi x = 2 thì u = 4. Do đó ∫<sub>0</sub><sup>2</sup> f(2x)dx = (1/2)∫<sub>0</sub><sup>4</sup> f(u)du = 6. Suy ra I = 3·6 + (2x<sup>2</sup> |<sub>0</sub><sup>2</sup>) = 18 + 8 = 26."
        }
      ]
    },
    {
      "unitId": "P11-U-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Diện tích hình phẳng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P11-072",
          "number": 72,
          "difficulty": 2,
          "prompt": "Cho hình phẳng S (phần tô đậm) giới hạn bởi đồ thị parabol y = −x<sup>2</sup> + 4x và đường thẳng y = x như minh họa trong hình dưới đây:<div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><svg viewBox=\"0 0 360 220\" class=\"w-full max-w-[360px] mx-auto block\" role=\"img\" aria-label=\"Đồ thị parabol y = -x^2 + 4x và đường thẳng y = x\"><defs><linearGradient id=\"p11AreaGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#2563EB\" stop-opacity=\"0.32\"/><stop offset=\"100%\" stop-color=\"#2563EB\" stop-opacity=\"0.10\"/></linearGradient></defs><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"50\" y1=\"150\" x2=\"315\" y2=\"150\"/><line x1=\"50\" y1=\"115\" x2=\"315\" y2=\"115\"/><line x1=\"50\" y1=\"80\" x2=\"315\" y2=\"80\"/><line x1=\"50\" y1=\"45\" x2=\"315\" y2=\"45\"/><line x1=\"110\" y1=\"25\" x2=\"110\" y2=\"185\"/><line x1=\"170\" y1=\"25\" x2=\"170\" y2=\"185\"/><line x1=\"230\" y1=\"25\" x2=\"230\" y2=\"185\"/><line x1=\"290\" y1=\"25\" x2=\"290\" y2=\"185\"/></g><path d=\"M 50 185 L 80 123.75 L 110 80 L 140 53.75 L 170 45 L 200 53.75 L 230 80 L 50 185 Z\" fill=\"url(#p11AreaGrad)\"/><line x1=\"30\" y1=\"185\" x2=\"325\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"325,185 318,181 318,189\" fill=\"#334155\"/><line x1=\"50\" y1=\"205\" x2=\"50\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"50,18 46,25 54,25\" fill=\"#334155\"/><path d=\"M 50 185 Q 170 -95 290 185\" fill=\"none\" stroke=\"#1E3A8A\" stroke-width=\"2.4\"/><line x1=\"50\" y1=\"185\" x2=\"290\" y2=\"45\" stroke=\"#EA580C\" stroke-width=\"2.2\"/><line x1=\"230\" y1=\"80\" x2=\"230\" y2=\"185\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><line x1=\"50\" y1=\"80\" x2=\"230\" y2=\"80\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><circle cx=\"50\" cy=\"185\" r=\"3.5\" fill=\"#0F172A\"/><circle cx=\"230\" cy=\"80\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"170\" cy=\"45\" r=\"3.2\" fill=\"#1E3A8A\"/><g font-family=\"system-ui, sans-serif\" font-size=\"11\" fill=\"#334155\"><text x=\"328\" y=\"189\" font-weight=\"700\">x</text><text x=\"56\" y=\"22\" font-weight=\"700\">y</text><text x=\"37\" y=\"199\">O</text><text x=\"166\" y=\"201\">2</text><text x=\"226\" y=\"201\" font-weight=\"700\">3</text><text x=\"286\" y=\"201\">4</text><text x=\"35\" y=\"84\" font-weight=\"700\">3</text><text x=\"35\" y=\"49\">4</text><text x=\"176\" y=\"39\" fill=\"#1E3A8A\" font-weight=\"700\">y = −x² + 4x</text><text x=\"260\" y=\"64\" fill=\"#EA580C\" font-weight=\"700\">y = x</text><text x=\"148\" y=\"108\" fill=\"#1D4ED8\" font-weight=\"700\" font-size=\"13\">S</text></g></svg></div>Diện tích của hình phẳng S bằng:",
          "options": [
            "7 / 2.",
            "9 / 2.",
            "11 / 2.",
            "6."
          ],
          "answer": 1,
          "explanation": "Hoành độ giao điểm thỏa mãn −x<sup>2</sup> + 4x = x ⇔ x<sup>2</sup> − 3x = 0 ⇔ x = 0 hoặc x = 3. Trên [0; 3], parabol nằm phía trên đường thẳng nên S = ∫<sub>0</sub><sup>3</sup> (−x<sup>2</sup> + 4x − x)dx = ∫<sub>0</sub><sup>3</sup> (−x<sup>2</sup> + 3x)dx = (−x<sup>3</sup>/3 + 3x<sup>2</sup>/2) |<sub>0</sub><sup>3</sup> = −9 + 27/2 = 9/2."
        }
      ]
    },
    {
      "unitId": "P11-U-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ bất phương trình bậc nhất hai ẩn - Quy hoạch tuyến tính",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Một tiệm bánh thủ công sản xuất hai loại hộp bánh X và Y để bán trong ngày. Để làm mỗi hộp bánh loại X cần 200 g bột mì và 100 g đường; để làm mỗi hộp bánh loại Y cần 100 g bột mì và 200 g đường. Trong kho hiện có tối đa 4 kg bột mì và 5 kg đường.</p>",
      "questions": [
        {
          "id": "VACT27-P11-073",
          "number": 73,
          "difficulty": 1,
          "prompt": "Gọi x là số hộp bánh loại X và y là số hộp bánh loại Y tiệm sản xuất trong ngày (x, y ≥ 0). Hệ bất phương trình biểu diễn đúng các điều kiện ràng buộc nguyên liệu là:",
          "options": [
            "2x + y ≤ 40; x + 2y ≤ 50; x ≥ 0; y ≥ 0.",
            "2x + y ≤ 50; x + 2y ≤ 40; x ≥ 0; y ≥ 0.",
            "x + 2y ≤ 40; 2x + y ≤ 50; x ≥ 0; y ≥ 0.",
            "2x + y ≤ 4; x + 2y ≤ 5; x ≥ 0; y ≥ 0."
          ],
          "answer": 0,
          "explanation": "Đổi đơn vị: 4 kg = 4.000 g và 5 kg = 5.000 g. Ràng buộc bột mì: 200x + 100y ≤ 4.000 ⇔ 2x + y ≤ 40. Ràng buộc đường: 100x + 200y ≤ 5.000 ⇔ x + 2y ≤ 50."
        },
        {
          "id": "VACT27-P11-074",
          "number": 74,
          "difficulty": 2,
          "prompt": "Biết tiền lãi thu được từ mỗi hộp bánh loại X là 40 nghìn đồng và từ mỗi hộp bánh loại Y là 50 nghìn đồng. Tiền lãi lớn nhất (nghìn đồng) mà tiệm bánh có thể thu được trong ngày là:",
          "options": [
            "1.250.",
            "1.350.",
            "1.400.",
            "1.500."
          ],
          "answer": 2,
          "explanation": "Miền nghiệm có các đỉnh O(0; 0), A(20; 0), B(0; 25) và giao điểm C(10; 20) của hệ 2x + y = 40 và x + 2y = 50. Tính hàm lợi nhuận L = 40x + 50y tại các đỉnh: L(O) = 0; L(A) = 800; L(B) = 1.250; L(C) = 40·10 + 50·20 = 1.400 nghìn đồng."
        }
      ]
    },
    {
      "unitId": "P11-U-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Cấp số nhân",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Cho cấp số nhân (u<sub>n</sub>) có các số hạng đều dương, thỏa mãn hệ điều kiện: u<sub>1</sub> + u<sub>3</sub> = 20 và u<sub>2</sub> + u<sub>4</sub> = 60.</p>",
      "questions": [
        {
          "id": "VACT27-P11-075",
          "number": 75,
          "difficulty": 2,
          "prompt": "Số hạng thứ năm (u<sub>5</sub>) của cấp số nhân đã cho bằng:",
          "options": [
            "54.",
            "108.",
            "162.",
            "486."
          ],
          "answer": 2,
          "explanation": "Ta có u<sub>2</sub> + u<sub>4</sub> = q(u<sub>1</sub> + u<sub>3</sub>) ⇒ q = 60 / 20 = 3. Thay vào u<sub>1</sub>(1 + q<sup>2</sup>) = 20 ⇒ 10u<sub>1</sub> = 20 ⇒ u<sub>1</sub> = 2. Do đó u<sub>5</sub> = u<sub>1</sub>·q<sup>4</sup> = 2 × 3<sup>4</sup> = 162."
        },
        {
          "id": "VACT27-P11-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Tổng 6 số hạng đầu tiên (S<sub>6</sub>) của cấp số nhân (u<sub>n</sub>) bằng:",
          "options": [
            "242.",
            "728.",
            "730.",
            "1.456."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức tổng n số hạng đầu của cấp số nhân: S<sub>6</sub> = u<sub>1</sub>·(q<sup>6</sup> − 1) / (q − 1) = 2·(3<sup>6</sup> − 1) / (3 − 1) = 729 − 1 = 728."
        }
      ]
    },
    {
      "unitId": "P11-U-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ không gian Oxyz",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Trong không gian tọa độ Oxyz, cho mặt cầu (S): (x − 2)<sup>2</sup> + (y + 1)<sup>2</sup> + (z − 3)<sup>2</sup> = 25 và mặt phẳng (P): 2x − y + 2z − 2 = 0.</p>",
      "questions": [
        {
          "id": "VACT27-P11-077",
          "number": 77,
          "difficulty": 1,
          "prompt": "Khoảng cách từ tâm I của mặt cầu (S) đến mặt phẳng (P) bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 1,
          "explanation": "Mặt cầu (S) có tâm I(2; −1; 3) và bán kính R = 5. Khoảng cách d(I, (P)) = |2·2 − (−1) + 2·3 − 2| / √(2<sup>2</sup> + (−1)<sup>2</sup> + 2<sup>2</sup>) = |4 + 1 + 6 − 2| / 3 = 9 / 3 = 3."
        },
        {
          "id": "VACT27-P11-078",
          "number": 78,
          "difficulty": 2,
          "prompt": "Mặt phẳng (P) cắt mặt cầu (S) theo giao tuyến là một đường tròn (C). Diện tích hình tròn giới hạn bởi đường tròn (C) bằng:",
          "options": [
            "9π.",
            "12π.",
            "16π.",
            "25π."
          ],
          "answer": 2,
          "explanation": "Bán kính đường tròn giao tuyến là r = √(R<sup>2</sup> − d<sup>2</sup>) = √(5<sup>2</sup> − 3<sup>2</sup>) = 4. Diện tích hình tròn là πr<sup>2</sup> = 16π."
        }
      ]
    },
    {
      "unitId": "P11-U-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Khảo sát hàm phân thức bậc hai trên bậc nhất",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số y = (x<sup>2</sup> − 2x + 5) / (x − 1) có đồ thị (C).</p>",
      "questions": [
        {
          "id": "VACT27-P11-079",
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
          "explanation": "Thực hiện phép chia đa thức: y = (x<sup>2</sup> − 2x + 1 + 4) / (x − 1) = x − 1 + 4 / (x − 1). Khi x → ±∞, phần dư 4 / (x − 1) → 0, nên đường tiệm cận xiên của đồ thị là y = x − 1."
        },
        {
          "id": "VACT27-P11-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Giá trị cực tiểu của hàm số đã cho bằng:",
          "options": [
            "−4.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 2,
          "explanation": "Đạo hàm y' = 1 − 4 / (x − 1)<sup>2</sup> = 0 ⇔ (x − 1)<sup>2</sup> = 4 ⇔ x = −1 hoặc x = 3. Xét dấu y' trên tập xác định ℝ \\ {1}: y' đổi dấu từ âm sang dương khi qua x = 3, nên hàm số đạt cực tiểu tại x = 3 với y<sub>CT</sub> = 3 − 1 + 4/2 = 4."
        },
        {
          "id": "VACT27-P11-081",
          "number": 81,
          "difficulty": 3,
          "prompt": "Gọi M và m lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn [2; 5]. Tổng M + m bằng:",
          "options": [
            "8.",
            "9.",
            "10.",
            "11."
          ],
          "answer": 1,
          "explanation": "Trên đoạn [2; 5], phương trình y' = 0 có duy nhất nghiệm x = 3. Tính các giá trị: y(2) = 1 + 4 = 5; y(3) = 4; y(5) = 4 + 1 = 5. Vậy M = 5 và m = 4 ⇒ M + m = 9."
        }
      ]
    },
    {
      "unitId": "P11-U-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp - Xác suất toàn phần & Công thức Bayes",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Một nhà máy linh kiện điện tử có hai dây chuyền sản xuất cùng một loại vi mạch. Dây chuyền I đóng góp 60% tổng sản lượng với tỉ lệ sản phẩm lỗi là 2%; dây chuyền II đóng góp 40% tổng sản lượng với tỉ lệ sản phẩm lỗi là 5%.</p>",
      "questions": [
        {
          "id": "VACT27-P11-082",
          "number": 82,
          "difficulty": 2,
          "prompt": "Lấy ngẫu nhiên 1 vi mạch từ kho thành phẩm chung của nhà máy. Xác suất để vi mạch lấy ra bị lỗi bằng:",
          "options": [
            "2,8%.",
            "3,2%.",
            "3,5%.",
            "7,0%."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức xác suất toàn phần: P(L) = P(D<sub>1</sub>)·P(L|D<sub>1</sub>) + P(D<sub>2</sub>)·P(L|D<sub>2</sub>) = 0,60 × 0,02 + 0,40 × 0,05 = 0,012 + 0,020 = 0,032 = 3,2%."
        },
        {
          "id": "VACT27-P11-083",
          "number": 83,
          "difficulty": 3,
          "prompt": "Biết rằng vi mạch lấy ngẫu nhiên từ kho bị lỗi, xác suất để vi mạch đó do <strong>dây chuyền II</strong> sản xuất bằng:",
          "options": [
            "37,5%.",
            "50,0%.",
            "62,5%.",
            "71,4%."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức Bayes: P(D<sub>2</sub>|L) = [P(D<sub>2</sub>)·P(L|D<sub>2</sub>)] / P(L) = 0,020 / 0,032 = 5 / 8 = 62,5%."
        },
        {
          "id": "VACT27-P11-084",
          "number": 84,
          "difficulty": 3,
          "prompt": "Từ một hộp mẫu kiểm định gồm 10 vi mạch (trong đó có đúng 2 vi mạch lỗi và 8 vi mạch đạt chuẩn), kỹ sư chọn ngẫu nhiên đồng thời 3 vi mạch. Xác suất để trong 3 vi mạch được chọn có <strong>ít nhất 1 vi mạch lỗi</strong> bằng:",
          "options": [
            "7 / 15.",
            "8 / 15.",
            "3 / 5.",
            "2 / 3."
          ],
          "answer": 1,
          "explanation": "Dùng biến cố đối (cả 3 vi mạch đều đạt chuẩn): P(không có lỗi) = C(8, 3) / C(10, 3) = 56 / 120 = 7 / 15. Vậy xác suất có ít nhất 1 vi mạch lỗi là 1 − 7/15 = 8/15."
        }
      ]
    },
    {
      "unitId": "P11-U-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Trong mặt phẳng tọa độ Oxy, cho đường tròn (C): x<sup>2</sup> + y<sup>2</sup> − 4x + 6y − 12 = 0 cắt trục hoành Ox tại hai điểm phân biệt A(6; 0) và B(−2; 0).</p>",
      "questions": [
        {
          "id": "VACT27-P11-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Tọa độ tâm I và bán kính R của đường tròn (C) lần lượt là:",
          "options": [
            "I(2; −3) và R = 5.",
            "I(−2; 3) và R = 5.",
            "I(2; −3) và R = 25.",
            "I(4; −6) và R = 5."
          ],
          "answer": 0,
          "explanation": "Viết lại phương trình dạng chuẩn: (x − 2)<sup>2</sup> + (y + 3)<sup>2</sup> = 4 + 9 + 12 = 25 = 5<sup>2</sup>. Suy ra tâm I(2; −3) và bán kính R = 5."
        },
        {
          "id": "VACT27-P11-086",
          "number": 86,
          "difficulty": 2,
          "prompt": "Phương trình tiếp tuyến của đường tròn (C) tại điểm A(6; 0) là:",
          "options": [
            "4x + 3y − 24 = 0.",
            "4x − 3y − 24 = 0.",
            "3x + 4y − 18 = 0.",
            "4x + 3y + 24 = 0."
          ],
          "answer": 0,
          "explanation": "Tiếp tuyến tại A(6; 0) nhận vectơ bán kính IA = (6 − 2; 0 − (−3)) = (4; 3) làm vectơ pháp tuyến. Phương trình tiếp tuyến là 4(x − 6) + 3(y − 0) = 0 ⇔ 4x + 3y − 24 = 0."
        },
        {
          "id": "VACT27-P11-087",
          "number": 87,
          "difficulty": 4,
          "prompt": "Khi điểm M di chuyển tự do trên đường tròn (C), diện tích lớn nhất của tam giác MAB bằng:",
          "options": [
            "20.",
            "24.",
            "32.",
            "40."
          ],
          "answer": 2,
          "explanation": "Đáy AB nằm trên trục hoành Ox có độ dài không đổi AB = |6 − (−2)| = 8. Diện tích S<sub>MAB</sub> = (1/2)·AB·d(M, Ox) lớn nhất khi khoảng cách từ M đến trục Ox lớn nhất. Khoảng cách từ tâm I(2; −3) đến Ox bằng 3 ⇒ d<sub>max</sub>(M, Ox) = 3 + R = 3 + 5 = 8 (tại M(2; −8)). Suy ra S<sub>max</sub> = (1/2) × 8 × 8 = 32."
        }
      ]
    },
    {
      "unitId": "P11-U-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian cổ điển",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho hình lăng trụ đứng ABC.A'B'C' có đáy ABC là tam giác vuông tại B, biết AB = a, BC = a√3 và độ dài cạnh bên AA' = 2a.</p>",
      "questions": [
        {
          "id": "VACT27-P11-088",
          "number": 88,
          "difficulty": 1,
          "prompt": "Thể tích của khối lăng trụ đứng ABC.A'B'C' bằng:",
          "options": [
            "(a<sup>3</sup>√3) / 3.",
            "a<sup>3</sup>√3.",
            "2a<sup>3</sup>√3.",
            "(a<sup>3</sup>√3) / 2."
          ],
          "answer": 1,
          "explanation": "Diện tích đáy S<sub>ABC</sub> = (1/2)·AB·BC = (a<sup>2</sup>√3)/2. Thể tích khối lăng trụ đứng là V = S<sub>ABC</sub>·AA' = [(a<sup>2</sup>√3)/2]·2a = a<sup>3</sup>√3."
        },
        {
          "id": "VACT27-P11-089",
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
          "explanation": "Vì AA' ⊥ (ABC) nên hình chiếu của A'C lên (ABC) là AC ⇒ góc giữa A'C và (ABC) là góc A'CA. Trong tam giác vuông ABC, AC = √(AB<sup>2</sup> + BC<sup>2</sup>) = √(a<sup>2</sup> + 3a<sup>2</sup>) = 2a. Trong tam giác vuông A'AC: tan(A'CA) = AA' / AC = 2a / 2a = 1 ⇒ góc bằng 45°."
        },
        {
          "id": "VACT27-P11-090",
          "number": 90,
          "difficulty": 3,
          "prompt": "Khoảng cách từ điểm A đến mặt phẳng (A'BC) bằng:",
          "options": [
            "(a√5) / 5.",
            "(2a√5) / 5.",
            "(a√3) / 2.",
            "(2a√3) / 3."
          ],
          "answer": 1,
          "explanation": "Ta có BC ⊥ AB và BC ⊥ AA' ⇒ BC ⊥ (ABB'A') ⇒ (A'BC) ⊥ (ABB'A') theo giao tuyến A'B. Kẻ AH ⊥ A'B tại H thì AH ⊥ (A'BC). Trong tam giác vuông A'AB: 1/AH<sup>2</sup> = 1/AA'<sup>2</sup> + 1/AB<sup>2</sup> = 1/(4a<sup>2</sup>) + 1/a<sup>2</sup> = 5/(4a<sup>2</sup>) ⇒ AH = 2a / √5 = (2a√5) / 5."
        }
      ]
    },
    {
      "unitId": "P11-U-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Sắp xếp thứ tự",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Tại một hội chợ khoa học, ban tổ chức bố trí 6 gian hàng trải nghiệm <strong>P, Q, R, S, T, U</strong> dọc theo một dãy thẳng từ vị trí số 1 đến vị trí số 6 (mỗi vị trí đúng một gian hàng). Việc sắp xếp phải tuân thủ đầy đủ các quy tắc sau:</p><ul class='list-disc pl-5 space-y-1'><li>Gian hàng <strong>Q</strong> phải đặt ngay sau gian hàng <strong>P</strong> (vị trí của Q lớn hơn vị trí của P đúng 1 đơn vị).</li><li>Gian hàng <strong>R</strong> phải đặt trước gian hàng <strong>T</strong>.</li><li>Gian hàng <strong>S</strong> phải đặt trước gian hàng <strong>P</strong>.</li><li>Gian hàng <strong>U</strong> không được đặt liền kề với gian hàng <strong>R</strong>.</li><li>Gian hàng <strong>T</strong> phải đặt ở vị trí số 4 hoặc vị trí số 5.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P11-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Thứ tự sắp xếp nào từ vị trí 1 đến vị trí 6 dưới đây là <strong>hợp lệ</strong>?",
          "options": [
            "R, S, P, Q, T, U.",
            "S, P, Q, U, R, T.",
            "R, P, Q, S, T, U.",
            "S, R, T, P, Q, U."
          ],
          "answer": 0,
          "explanation": "Kiểm tra từng phương án: S–P–Q–U–R–T sai vì U liền kề R; R–P–Q–S–T–U sai vì S đứng sau P; S–R–T–P–Q–U sai vì T ở vị trí 3 (phải ở 4 hoặc 5). Thứ tự R, S, P, Q, T, U thỏa mãn toàn bộ 5 quy tắc."
        },
        {
          "id": "VACT27-P11-092",
          "number": 92,
          "difficulty": 3,
          "prompt": "Có tối đa bao nhiêu gian hàng khác nhau có thể được đặt ở <strong>vị trí số 6</strong>?",
          "options": [
            "1.",
            "2.",
            "3.",
            "4."
          ],
          "answer": 1,
          "explanation": "R phải trước T, S phải trước P, P phải ngay trước Q, và T chỉ ở vị trí 4 hoặc 5 ⇒ R, S, P, T đều không thể đứng vị trí 6. Chỉ có Q và U có thể đứng cuối: chẳng hạn (R, S, P, Q, T, U) có U ở vị trí 6 và (R, S, U, T, P, Q) có Q ở vị trí 6. Vậy có tối đa 2 gian hàng."
        },
        {
          "id": "VACT27-P11-093",
          "number": 93,
          "difficulty": 3,
          "prompt": "Nếu gian hàng <strong>U</strong> được đặt ở vị trí số 1 thì gian hàng nào sau đây <strong>bắt buộc</strong> phải đặt ở vị trí số 3?",
          "options": [
            "P.",
            "R.",
            "S.",
            "T."
          ],
          "answer": 1,
          "explanation": "Khi U ở vị trí 1: vì U không liền kề R nên R ≥ 3. Vì R < T và T ∈ {4; 5}, chỉ còn 2 khả năng (R, T) là (3, 4), (3, 5) hoặc (4, 5). Nếu T = 5 thì cặp liền kề (P, Q) không thể đặt ở vị trí 6; mà S phải trước P nên (S, P, Q) cần 3 vị trí trước 5 (tức 2, 3, 4), không còn chỗ cho R ≥ 3 → vô lý! Vậy bắt buộc T = 4, kéo theo R = 3 (vì R ≥ 3 và R < 4). Thứ tự duy nhất là U – S – R – T – P – Q."
        }
      ]
    },
    {
      "unitId": "P11-U-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Chọn nhóm có điều kiện",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Một phòng nghiên cứu chọn đúng 4 nhân sự để tham gia dự án đặc biệt từ 4 chuyên viên cao cấp (<strong>A, B, C, D</strong>) và 3 cộng tác viên (<strong>X, Y, Z</strong>). Việc tuyển chọn phải đáp ứng đầy đủ các yêu cầu sau:</p><ul class='list-disc pl-5 space-y-1'><li>Phải có ít nhất 2 chuyên viên cao cấp và ít nhất 1 cộng tác viên được chọn.</li><li>Nếu chọn <strong>A</strong> thì phải chọn <strong>X</strong>.</li><li><strong>B</strong> và <strong>C</strong> không thể cùng được chọn.</li><li>Nếu chọn <strong>D</strong> thì không được chọn <strong>Z</strong>.</li><li>Không được bỏ qua đồng thời cả <strong>Y</strong> và <strong>Z</strong> (phải chọn ít nhất một trong hai người).</li></ul>",
      "questions": [
        {
          "id": "VACT27-P11-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Tổ hợp 4 nhân sự nào sau đây là một đội dự án <strong>hợp lệ</strong>?",
          "options": [
            "A, B, Y, Z.",
            "A, C, X, Z.",
            "B, C, X, Y.",
            "A, D, X, Z."
          ],
          "answer": 1,
          "explanation": "Kiểm tra các tổ hợp: A, B, Y, Z sai vì chọn A nhưng không chọn X; B, C, X, Y sai vì chọn cả B và C; A, D, X, Z sai vì chọn D nhưng vẫn chọn Z. Chỉ có {A, C, X, Z} thỏa mãn toàn bộ 5 quy tắc."
        },
        {
          "id": "VACT27-P11-095",
          "number": 95,
          "difficulty": 3,
          "prompt": "Nếu cả <strong>B</strong> và <strong>D</strong> đều được chọn vào đội dự án thì hai nhân sự còn lại <strong>bắt buộc</strong> phải là:",
          "options": [
            "A và X.",
            "X và Y.",
            "X và Z.",
            "Y và Z."
          ],
          "answer": 1,
          "explanation": "Vì B được chọn nên loại C; vì D được chọn nên loại Z. Để không bỏ qua đồng thời Y và Z, bắt buộc phải chọn Y. Hiện đã có {B, D, Y} và chỉ còn 1 suất cuối lấy từ {A, X}: không thể chọn A vì chọn A buộc phải kèm X (thành 5 người) ⇒ bắt buộc phải chọn X. Đội duy nhất là {B, D, X, Y}."
        },
        {
          "id": "VACT27-P11-096",
          "number": 96,
          "difficulty": 4,
          "prompt": "Nhân sự nào sau đây <strong>bắt buộc luôn phải có mặt</strong> trong mọi đội dự án hợp lệ?",
          "options": [
            "A.",
            "D.",
            "X.",
            "Y."
          ],
          "answer": 2,
          "explanation": "Giả sử X KHÔNG được chọn. Khi đó A cũng bị loại (vì chọn A phải chọn X). Từ 3 chuyên viên còn lại {B, C, D}, do B và C không thể cùng chọn nên chỉ chọn được tối đa 2 chuyên viên và bắt buộc phải có D ({B, D} hoặc {C, D}). Vì có D nên Z cũng bị loại. Khi đó trong nhóm cộng tác viên {X, Y, Z} chỉ còn duy nhất Y → tổng số nhân sự chọn tối đa chỉ là 2 + 1 = 3 < 4 (vô lý). Do đó X luôn bắt buộc phải có mặt."
        }
      ]
    },
    {
      "unitId": "P11-U-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Biểu đồ kết hợp Doanh thu & Lợi nhuận",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Biểu đồ sau trình bày doanh thu (tỉ đồng) và tỉ suất lợi nhuận ròng (%) của Công ty công nghệ sạch GreenTech trong giai đoạn 2021–2025. Biết rằng <em>Lợi nhuận ròng = Doanh thu × Tỉ suất lợi nhuận ròng</em>.</p><div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><div class=\"text-xs sm:text-sm font-bold text-slate-700 mb-2 text-center\">Biểu đồ Doanh thu (tỉ đồng) và Tỉ suất lợi nhuận ròng (%) của Công ty GreenTech (2021–2025)</div><svg viewBox=\"0 0 440 250\" class=\"w-full max-w-[440px] mx-auto block\" role=\"img\" aria-label=\"Biểu đồ kết hợp doanh thu và tỉ suất lợi nhuận 2021-2025\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"52\" y1=\"173.0\" x2=\"386\" y2=\"173.0\"/><line x1=\"52\" y1=\"141.0\" x2=\"386\" y2=\"141.0\"/><line x1=\"52\" y1=\"109.0\" x2=\"386\" y2=\"109.0\"/><line x1=\"52\" y1=\"77.0\" x2=\"386\" y2=\"77.0\"/><line x1=\"52\" y1=\"45.0\" x2=\"386\" y2=\"45.0\"/></g><line x1=\"52\" y1=\"205\" x2=\"386\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"52\" y1=\"40\" x2=\"52\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.3\"/><line x1=\"386\" y1=\"40\" x2=\"386\" y2=\"205\" stroke=\"#EA580C\" stroke-width=\"1.3\"/><g font-family=\"system-ui, sans-serif\" font-size=\"10\" fill=\"#475569\"><text x=\"46\" y=\"208.5\" text-anchor=\"end\">0</text><text x=\"46\" y=\"176.5\" text-anchor=\"end\">60</text><text x=\"46\" y=\"144.5\" text-anchor=\"end\">120</text><text x=\"46\" y=\"112.5\" text-anchor=\"end\">180</text><text x=\"46\" y=\"80.5\" text-anchor=\"end\">240</text><text x=\"46\" y=\"48.5\" text-anchor=\"end\">300</text><text x=\"14\" y=\"32\" font-weight=\"700\" fill=\"#1D4ED8\">Tỉ đồng</text></g><g font-family=\"system-ui, sans-serif\" font-size=\"10\" fill=\"#C2410C\"><text x=\"392\" y=\"208.5\" text-anchor=\"start\">0%</text><text x=\"392\" y=\"176.5\" text-anchor=\"start\">5%</text><text x=\"392\" y=\"144.5\" text-anchor=\"start\">10%</text><text x=\"392\" y=\"112.5\" text-anchor=\"start\">15%</text><text x=\"392\" y=\"80.5\" text-anchor=\"start\">20%</text><text x=\"392\" y=\"48.5\" text-anchor=\"start\">25%</text><text x=\"372\" y=\"32\" font-weight=\"700\" fill=\"#C2410C\">Tỉ suất LN (%)</text></g><g font-family=\"system-ui, sans-serif\"><rect x=\"72\" y=\"141.0\" width=\"36\" height=\"64.0\" rx=\"4\" fill=\"#3B82F6\" opacity=\"0.85\"/><text x=\"90\" y=\"155.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">120</text><text x=\"90\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2021</text><rect x=\"136\" y=\"125.0\" width=\"36\" height=\"80.0\" rx=\"4\" fill=\"#3B82F6\" opacity=\"0.85\"/><text x=\"154\" y=\"139.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">150</text><text x=\"154\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2022</text><rect x=\"200\" y=\"109.0\" width=\"36\" height=\"96.0\" rx=\"4\" fill=\"#3B82F6\" opacity=\"0.85\"/><text x=\"218\" y=\"123.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">180</text><text x=\"218\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2023</text><rect x=\"264\" y=\"77.0\" width=\"36\" height=\"128.0\" rx=\"4\" fill=\"#3B82F6\" opacity=\"0.85\"/><text x=\"282\" y=\"91.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">240</text><text x=\"282\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2024</text><rect x=\"328\" y=\"71.7\" width=\"36\" height=\"133.3\" rx=\"4\" fill=\"#3B82F6\" opacity=\"0.85\"/><text x=\"346\" y=\"85.7\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">250</text><text x=\"346\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2025</text><polyline points=\"90,109.0 154,102.6 218,77.0 282,93.0 346,64.2\" fill=\"none\" stroke=\"#EA580C\" stroke-width=\"2.5\"/><circle cx=\"90\" cy=\"109.0\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2.4\"/><text x=\"90\" y=\"100.0\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#C2410C\">15%</text><circle cx=\"154\" cy=\"102.6\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2.4\"/><text x=\"154\" y=\"93.6\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#C2410C\">16%</text><circle cx=\"218\" cy=\"77.0\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2.4\"/><text x=\"218\" y=\"68.0\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#C2410C\">20%</text><circle cx=\"282\" cy=\"93.0\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2.4\"/><text x=\"282\" y=\"84.0\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#C2410C\">17,5%</text><circle cx=\"346\" cy=\"64.2\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2.4\"/><text x=\"346\" y=\"55.2\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#C2410C\">22%</text></g><g font-family=\"system-ui, sans-serif\" font-size=\"10.5\" fill=\"#334155\"><rect x=\"92\" y=\"234\" width=\"12\" height=\"10\" rx=\"2\" fill=\"#3B82F6\" opacity=\"0.85\"/><text x=\"109\" y=\"243\">Doanh thu (tỉ đồng)</text><line x1=\"230\" y1=\"239\" x2=\"250\" y2=\"239\" stroke=\"#EA580C\" stroke-width=\"2.5\"/><circle cx=\"240\" cy=\"239\" r=\"3.2\" fill=\"#FFFFFF\" stroke=\"#EA580C\" stroke-width=\"2\"/><text x=\"256\" y=\"243\">Tỉ suất lợi nhuận ròng (%)</text></g></svg></div>",
      "questions": [
        {
          "id": "VACT27-P11-097",
          "number": 97,
          "difficulty": 1,
          "prompt": "Năm nào trong giai đoạn 2022–2025 có <strong>tốc độ tăng trưởng doanh thu (%) so với năm liền trước</strong> cao nhất?",
          "options": [
            "Năm 2022.",
            "Năm 2023.",
            "Năm 2024.",
            "Năm 2025."
          ],
          "answer": 2,
          "explanation": "Tính tốc độ tăng trưởng doanh thu qua từng năm: 2022 là (150 − 120)/120 = 25%; 2023 là (180 − 150)/150 = 20%; 2024 là (240 − 180)/180 = 33,33%; 2025 là (250 − 240)/240 ≈ 4,17%. Cao nhất là năm 2024."
        },
        {
          "id": "VACT27-P11-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "Lợi nhuận ròng của Công ty GreenTech năm 2024 (tỉ đồng) và mức tăng lợi nhuận ròng từ năm 2024 sang năm 2025 lần lượt là:",
          "options": [
            "42 tỉ đồng và tăng 13 tỉ đồng.",
            "40 tỉ đồng và tăng 15 tỉ đồng.",
            "42 tỉ đồng và tăng 11 tỉ đồng.",
            "44 tỉ đồng và tăng 11 tỉ đồng."
          ],
          "answer": 0,
          "explanation": "Lợi nhuận ròng năm 2024 = 240 × 17,5% = 42 tỉ đồng. Lợi nhuận ròng năm 2025 = 250 × 22% = 55 tỉ đồng. Mức tăng từ 2024 sang 2025 là 55 − 42 = 13 tỉ đồng."
        },
        {
          "id": "VACT27-P11-099",
          "number": 99,
          "difficulty": 3,
          "prompt": "Tính chung cả giai đoạn 5 năm (2021–2025), tỉ suất lợi nhuận ròng tổng hợp (bằng Tổng lợi nhuận ròng 5 năm chia cho Tổng doanh thu 5 năm) của GreenTech gần nhất với giá trị nào?",
          "options": [
            "17,5%.",
            "18,1%.",
            "18,6%.",
            "19,2%."
          ],
          "answer": 2,
          "explanation": "Tổng doanh thu 5 năm = 120 + 150 + 180 + 240 + 250 = 940 tỉ đồng. Lợi nhuận ròng từng năm lần lượt: 18; 24; 36; 42; 55 ⇒ tổng lợi nhuận 5 năm = 175 tỉ đồng. Tỉ suất lợi nhuận tổng hợp = 175 / 940 × 100% ≈ 18,62%."
        }
      ]
    },
    {
      "unitId": "P11-U-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Thống kê mẫu ghép nhóm",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Một công ty giao nhận ghi nhận thời gian hoàn tất giao hàng nội thành (tính bằng phút) của 200 đơn hàng trong ngày cao điểm và tổng hợp thành bảng tần số ghép nhóm sau:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng phân bố thời gian giao hàng nội thành (phút) của 200 đơn hàng</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Thời gian giao hàng (phút)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Số đơn hàng (tần số f)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[10; 20)</td><td class=\"py-2 px-2.5 sm:px-3\">20</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[20; 30)</td><td class=\"py-2 px-2.5 sm:px-3\">40</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[30; 40)</td><td class=\"py-2 px-2.5 sm:px-3\">60</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[40; 50)</td><td class=\"py-2 px-2.5 sm:px-3\">50</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[50; 60)</td><td class=\"py-2 px-2.5 sm:px-3\">30</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P11-100",
          "number": 100,
          "difficulty": 1,
          "prompt": "Thời gian giao hàng trung bình (x̄) ước lượng từ bảng tần số ghép nhóm trên bằng:",
          "options": [
            "35,0 phút.",
            "36,5 phút.",
            "37,5 phút.",
            "38,0 phút."
          ],
          "answer": 1,
          "explanation": "Giá trị đại diện các nhóm là 15, 25, 35, 45, 55. Số trung bình x̄ = (15·20 + 25·40 + 35·60 + 45·50 + 55·30) / 200 = (300 + 1.000 + 2.100 + 2.250 + 1.650) / 200 = 7.300 / 200 = 36,5 phút."
        },
        {
          "id": "VACT27-P11-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Tứ phân vị thứ nhất (Q<sub>1</sub>) của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "25,0 phút.",
            "26,5 phút.",
            "27,5 phút.",
            "28,5 phút."
          ],
          "answer": 2,
          "explanation": "Cỡ mẫu N = 200 ⇒ vị trí Q<sub>1</sub> là N/4 = 50. Tần số tích lũy lần lượt: 20, 60, 120, 170, 200. Nhóm chứa Q<sub>1</sub> là [20; 30) với tần số f = 40, tần số tích lũy nhóm trước là 20, độ rộng h = 10. Do đó Q<sub>1</sub> = 20 + [(50 − 20) / 40] × 10 = 27,5 phút."
        },
        {
          "id": "VACT27-P11-102",
          "number": 102,
          "difficulty": 3,
          "prompt": "Khoảng tứ phân vị Δ<sub>Q</sub> = Q<sub>3</sub> − Q<sub>1</sub> của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "16,5 phút.",
            "17,5 phút.",
            "18,5 phút.",
            "19,5 phút."
          ],
          "answer": 2,
          "explanation": "Vị trí Q<sub>3</sub> là 3N/4 = 150, thuộc nhóm [40; 50) (tần số tích lũy nhóm trước là 120, f = 50, h = 10) ⇒ Q<sub>3</sub> = 40 + [(150 − 120) / 50] × 10 = 46,0 phút. Khoảng tứ phân vị Δ<sub>Q</sub> = Q<sub>3</sub> − Q<sub>1</sub> = 46,0 − 27,5 = 18,5 phút."
        }
      ]
    },
    {
      "unitId": "P11-U-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Pin điện hóa)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Pin Galvani là thiết bị chuyển hóa trực tiếp hóa năng của phản ứng oxi hóa – khử tự diễn biến thành điện năng. Trong một pin điện hóa chuẩn tạo bởi hai cặp oxi hóa – khử kim loại, điện cực có thế điện cực chuẩn E° nhỏ hơn đóng vai trò là <strong>anode (cực âm)</strong> nơi xảy ra quá trình oxi hóa (kim loại bị tan ra), còn điện cực có E° lớn hơn đóng vai trò là <strong>cathode (cực dương)</strong> nơi xảy ra quá trình khử (ion kim loại nhận electron bám lên điện cực). Suất điện động chuẩn của pin tính theo công thức: <strong>E°<sub>pin</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub></strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng thế điện cực chuẩn E° (V) ở 25 °C của một số cặp oxi hóa – khử kim loại</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Cặp oxi hóa – khử</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Zn<sup>2+</sup> / Zn</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Fe<sup>2+</sup> / Fe</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Cu<sup>2+</sup> / Cu</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Ag<sup>+</sup> / Ag</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Thế điện cực chuẩn E° (V)</td><td class=\"py-2 px-2.5 sm:px-3\">−0,76</td><td class=\"py-2 px-2.5 sm:px-3\">−0,44</td><td class=\"py-2 px-2.5 sm:px-3\">+0,34</td><td class=\"py-2 px-2.5 sm:px-3\">+0,80</td></tr></tbody></table></div></div><p>Biết nguyên tử khối của Zn = 65, Fe = 56, Cu = 64, Ag = 108.</p>",
      "questions": [
        {
          "id": "VACT27-P11-103",
          "number": 103,
          "difficulty": 1,
          "prompt": "Xét pin điện hóa chuẩn Zn–Cu hoạt động ở 25 °C. Phát biểu nào sau đây <strong>đúng</strong>?",
          "options": [
            "Suất điện động chuẩn của pin Zn–Cu bằng 1,10 V và electron di chuyển ở mạch ngoài từ điện cực Zn sang điện cực Cu.",
            "Suất điện động chuẩn của pin Zn–Cu bằng 0,42 V và điện cực Cu đóng vai trò là cực âm.",
            "Trong quá trình pin hoạt động, khối lượng thanh Zn tăng dần còn khối lượng thanh Cu giảm dần.",
            "Tại điện cực Cu xảy ra quá trình oxi hóa Cu thành ion Cu<sup>2+</sup>."
          ],
          "answer": 0,
          "explanation": "Vì E°(Zn<sup>2+</sup>/Zn) = −0,76 V < E°(Cu<sup>2+</sup>/Cu) = +0,34 V nên Zn là anode (cực âm, bị oxi hóa và tan dần) và Cu là cathode (cực dương, Cu<sup>2+</sup> bị khử bám lên). Suất điện động chuẩn E°<sub>pin</sub> = 0,34 − (−0,76) = 1,10 V và dòng electron chạy từ cực âm Zn sang cực dương Cu."
        },
        {
          "id": "VACT27-P11-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Từ 4 cặp oxi hóa – khử trong bảng, có thể ghép được nhiều pin điện hóa chuẩn khác nhau. Cặp pin nào sau đây có <strong>suất điện động chuẩn lớn nhất</strong> và giá trị đó bằng bao nhiêu?",
          "options": [
            "Pin Fe–Ag có E°<sub>pin</sub> = 1,24 V.",
            "Pin Zn–Fe có E°<sub>pin</sub> = 0,32 V.",
            "Pin Cu–Ag có E°<sub>pin</sub> = 0,46 V.",
            "Pin Zn–Ag có E°<sub>pin</sub> = 1,56 V."
          ],
          "answer": 3,
          "explanation": "Suất điện động chuẩn lớn nhất đạt được khi ghép điện cực có E° nhỏ nhất (Zn: −0,76 V) với điện cực có E° lớn nhất (Ag: +0,80 V): E°<sub>pin(Zn–Ag)</sub> = 0,80 − (−0,76) = 1,56 V."
        },
        {
          "id": "VACT27-P11-105",
          "number": 105,
          "difficulty": 3,
          "prompt": "Sau một thời gian pin điện hóa Zn–Cu hoạt động, người ta cân lại và thấy khối lượng điện cực kẽm (Zn) giảm đi đúng 1,30 gam. Giả sử toàn bộ kim loại đồng sinh ra đều bám hết vào điện cực đồng (Cu), khối lượng điện cực Cu đã tăng thêm bao nhiêu gam?",
          "options": [
            "0,64 gam.",
            "1,28 gam.",
            "1,30 gam.",
            "2,56 gam."
          ],
          "answer": 1,
          "explanation": "Số mol Zn bị oxi hóa = 1,30 / 65 = 0,02 mol ⇒ số mol electron trao đổi = 0,04 mol. Theo phương trình phản ứng Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, số mol Cu bám vào cathode cũng là 0,02 mol ⇒ khối lượng điện cực Cu tăng thêm = 0,02 × 64 = 1,28 gam."
        }
      ]
    },
    {
      "unitId": "P11-U-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Nhiệt động lực học khí lí tưởng)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Một khối khí lí tưởng đơn nguyên tử thực hiện chu trình khép kín (1) → (2) → (3) → (4) → (1) gồm hai quá trình đẳng tích và hai quá trình đẳng áp như biểu diễn trên đồ thị (p – V) dưới đây. Biết 1 lít = 10<sup>−3</sup> m<sup>3</sup>, nhiệt độ tuyệt đối của khí ở trạng thái (1) là T<sub>1</sub> = 300 K, và công do khối khí thực hiện trong một chu trình thuận chiều kim đồng hồ bằng diện tích hình phẳng giới hạn bởi chu trình trên đồ thị (p – V).</p><div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><div class=\"text-xs sm:text-sm font-bold text-slate-700 mb-2 text-center\">Đồ thị chu trình biến đổi trạng thái của khí lí tưởng trên hệ trục (p – V)</div><svg viewBox=\"0 0 360 230\" class=\"w-full max-w-[360px] mx-auto block\" role=\"img\" aria-label=\"Đồ thị chu trình p-V của khí lí tưởng 1-2-3-4-1\"><line x1=\"60\" y1=\"195\" x2=\"325\" y2=\"195\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"325,195 317,191 317,199\" fill=\"#334155\"/><line x1=\"60\" y1=\"205\" x2=\"60\" y2=\"22\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"60,22 56,30 64,30\" fill=\"#334155\"/><g stroke=\"#94A3B8\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"><line x1=\"60\" y1=\"60\" x2=\"130\" y2=\"60\"/><line x1=\"60\" y1=\"150\" x2=\"130\" y2=\"150\"/><line x1=\"130\" y1=\"150\" x2=\"130\" y2=\"195\"/><line x1=\"270\" y1=\"150\" x2=\"270\" y2=\"195\"/></g><rect x=\"130\" y=\"60\" width=\"140\" height=\"90\" fill=\"#2563EB\" opacity=\"0.12\"/><rect x=\"130\" y=\"60\" width=\"140\" height=\"90\" fill=\"none\" stroke=\"#1E3A8A\" stroke-width=\"2.4\"/><polygon points=\"130,98 125,110 135,110\" fill=\"#DC2626\"/><polygon points=\"208,60 196,55 196,65\" fill=\"#DC2626\"/><polygon points=\"270,112 265,100 275,100\" fill=\"#DC2626\"/><polygon points=\"192,150 204,145 204,155\" fill=\"#DC2626\"/><circle cx=\"130\" cy=\"150\" r=\"4\" fill=\"#1E3A8A\"/><circle cx=\"130\" cy=\"60\" r=\"4\" fill=\"#1E3A8A\"/><circle cx=\"270\" cy=\"60\" r=\"4\" fill=\"#1E3A8A\"/><circle cx=\"270\" cy=\"150\" r=\"4\" fill=\"#1E3A8A\"/><g font-family=\"system-ui, sans-serif\" font-size=\"11.5\" fill=\"#1E293B\"><text x=\"68\" y=\"30\" font-weight=\"700\">p (×10⁵ Pa)</text><text x=\"296\" y=\"214\" font-weight=\"700\">V (lít)</text><text x=\"45\" y=\"210\">O</text><text x=\"48\" y=\"154\" text-anchor=\"end\" font-weight=\"600\">1,0</text><text x=\"48\" y=\"64\" text-anchor=\"end\" font-weight=\"600\">3,0</text><text x=\"130\" y=\"212\" text-anchor=\"middle\" font-weight=\"600\">2,0</text><text x=\"270\" y=\"212\" text-anchor=\"middle\" font-weight=\"600\">6,0</text><text x=\"115\" y=\"144\" font-weight=\"700\" fill=\"#1D4ED8\">(1)</text><text x=\"115\" y=\"53\" font-weight=\"700\" fill=\"#1D4ED8\">(2)</text><text x=\"278\" y=\"54\" font-weight=\"700\" fill=\"#1D4ED8\">(3)</text><text x=\"278\" y=\"154\" font-weight=\"700\" fill=\"#1D4ED8\">(4)</text></g></svg></div>",
      "questions": [
        {
          "id": "VACT27-P11-106",
          "number": 106,
          "difficulty": 1,
          "prompt": "Nhiệt độ tuyệt đối T<sub>2</sub> của khối khí ở trạng thái (2) bằng:",
          "options": [
            "600 K.",
            "900 K.",
            "1.200 K.",
            "2.700 K."
          ],
          "answer": 1,
          "explanation": "Quá trình (1) → (2) là quá trình đẳng tích (V<sub>1</sub> = V<sub>2</sub> = 2,0 lít). Theo định luật Charles (áp suất tỉ lệ thuận với nhiệt độ tuyệt đối): T<sub>2</sub> / T<sub>1</sub> = p<sub>2</sub> / p<sub>1</sub> = 3,0 / 1,0 = 3 ⇒ T<sub>2</sub> = 3 × 300 = 900 K."
        },
        {
          "id": "VACT27-P11-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Công do khối khí thực hiện trong quá trình giãn nở đẳng áp (2) → (3) và công tổng cộng khối khí thực hiện sau cả một chu trình khép kín lần lượt là:",
          "options": [
            "1.200 J và 800 J.",
            "1.200 J và 400 J.",
            "800 J và 400 J.",
            "1.800 J và 1.200 J."
          ],
          "answer": 0,
          "explanation": "Trong quá trình đẳng áp (2) → (3): A'<sub>23</sub> = p<sub>2</sub>(V<sub>3</sub> − V<sub>2</sub>) = (3,0 × 10<sup>5</sup>) × (6,0 − 2,0) × 10<sup>−3</sup> = 1.200 J. Trong cả chu trình hình chữ nhật: A'<sub>ct</sub> = (p<sub>2</sub> − p<sub>1</sub>)(V<sub>3</sub> − V<sub>2</sub>) = (2,0 × 10<sup>5</sup>) × (4,0 × 10<sup>−3</sup>) = 800 J."
        },
        {
          "id": "VACT27-P11-108",
          "number": 108,
          "difficulty": 3,
          "prompt": "Biết với khí lí tưởng đơn nguyên tử, nhiệt lượng khí nhận vào trong quá trình đẳng tích (1) → (2) là Q<sub>12</sub> = (3/2)(p<sub>2</sub> − p<sub>1</sub>)V<sub>1</sub> và trong quá trình đẳng áp (2) → (3) là Q<sub>23</sub> = (5/2)p<sub>2</sub>(V<sub>3</sub> − V<sub>2</sub>). Hiệu suất nhiệt H = A'<sub>ct</sub> / (Q<sub>12</sub> + Q<sub>23</sub>) của động cơ nhiệt hoạt động theo chu trình trên xấp xỉ bằng:",
          "options": [
            "18,5%.",
            "22,2%.",
            "25,0%.",
            "33,3%."
          ],
          "answer": 1,
          "explanation": "Tính tổng nhiệt lượng nhận vào: Q<sub>12</sub> = 1,5 × (2,0 × 10<sup>5</sup>) × (2,0 × 10<sup>−3</sup>) = 600 J; Q<sub>23</sub> = 2,5 × (3,0 × 10<sup>5</sup>) × (4,0 × 10<sup>−3</sup>) = 3.000 J ⇒ Q<sub>nhận</sub> = 3.600 J. Hiệu suất H = 800 / 3.600 = 2/9 ≈ 22,2%."
        }
      ]
    },
    {
      "unitId": "P11-U-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Quang hợp ở thực vật C₃ và C₄)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Thực vật C<sub>3</sub> (như lúa, đậu tương) và thực vật C<sub>4</sub> (như ngô, mía) có sự khác biệt quan trọng trong cơ chế cố định CO<sub>2</sub>. Ở thực vật C<sub>3</sub>, enzyme Rubisco vừa có thể cố định CO<sub>2</sub> vừa có thể gắn O<sub>2</sub> gây ra hiện tượng hô hấp sáng làm tiêu hao sản phẩm quang hợp khi nhiệt độ và cường độ ánh sáng cao. Ngược lại, thực vật C<sub>4</sub> sử dụng enzyme PEP carboxylase có ái lực rất cao với CO<sub>2</sub> để cô đặc CO<sub>2</sub> quanh tế bào bao bó mạch, nhờ đó gần như triệt tiêu hô hấp sáng. Bảng sau ghi nhận cường độ quang hợp thực (lượng CO<sub>2</sub> hấp thụ ròng, giá trị âm biểu thị sự thải CO<sub>2</sub> do hô hấp) của loài X (C<sub>3</sub>) và loài Y (C<sub>4</sub>) ở 30 °C:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng cường độ quang hợp thực (µmol CO₂/m²·giây) của loài X (C₃) và loài Y (C₄) ở 30 °C, nồng độ CO₂ khí quyển</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Cường độ ánh sáng (µmol photon/m²·s)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Loài X (Thực vật C₃)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Loài Y (Thực vật C₄)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900\">0 (trong tối)</td><td class=\"py-2 px-2.5 sm:px-3\">−1,8</td><td class=\"py-2 px-2.5 sm:px-3\">−2,2</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900\">100</td><td class=\"py-2 px-2.5 sm:px-3\">4,5</td><td class=\"py-2 px-2.5 sm:px-3\">3,8</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900\">500</td><td class=\"py-2 px-2.5 sm:px-3\">18,2</td><td class=\"py-2 px-2.5 sm:px-3\">22,5</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900\">1.000</td><td class=\"py-2 px-2.5 sm:px-3\">21,0</td><td class=\"py-2 px-2.5 sm:px-3\">36,4</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900\">1.500</td><td class=\"py-2 px-2.5 sm:px-3\">21,1</td><td class=\"py-2 px-2.5 sm:px-3\">45,8</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900\">2.000</td><td class=\"py-2 px-2.5 sm:px-3\">21,0</td><td class=\"py-2 px-2.5 sm:px-3\">51,2</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P11-109",
          "number": 109,
          "difficulty": 1,
          "prompt": "Căn cứ vào bảng số liệu, nhận xét nào sau đây là <strong>đúng</strong> về điểm bão hòa ánh sáng của hai loài?",
          "options": [
            "Loài X (C₃) đạt điểm bão hòa ánh sáng sớm hơn (khoảng 1.000 µmol photon/m²·s), trong khi loài Y (C₄) vẫn tiếp tục tăng cường độ quang hợp ngay cả ở mức 2.000 µmol photon/m²·s.",
            "Loài Y (C₄) đạt điểm bão hòa ánh sáng ngay từ mức 500 µmol photon/m²·s.",
            "Cả hai loài đều có cường độ quang hợp tối đa bằng nhau ở mức 2.000 µmol photon/m²·s.",
            "Ở điều kiện cường độ ánh sáng mạnh (1.500–2.000 µmol photon/m²·s), loài X quang hợp mạnh hơn loài Y."
          ],
          "answer": 0,
          "explanation": "Từ mức 1.000 đến 2.000 µmol photon/m²·s, cường độ quang hợp của loài X (C₃) đi ngang quanh ~21,0 µmol CO₂/m²·s (đã bão hòa ánh sáng), còn loài Y (C₄) vẫn tăng đều từ 36,4 lên 45,8 rồi 51,2."
        },
        {
          "id": "VACT27-P11-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Tại cường độ ánh sáng bằng 0 (trong tối), giá trị cường độ quang hợp thực của loài X là −1,8 và của loài Y là −2,2 phản ánh điều gì?",
          "options": [
            "Trong tối cả hai loài vẫn đang hấp thụ mạnh CO₂ để tổng hợp tinh bột.",
            "Ánh sáng càng yếu thì enzyme PEP carboxylase hoạt động càng mạnh.",
            "Loài X hoàn toàn không có quá trình hô hấp tế bào trong bóng tối.",
            "Trong tối quá trình quang hợp ngừng diễn ra nên hai loài chỉ thực hiện hô hấp tế bào giải phóng CO₂ (với tốc độ hô hấp của loài Y cao hơn loài X)."
          ],
          "answer": 3,
          "explanation": "Đoạn văn nêu rõ giá trị âm biểu thị sự thải CO₂ do hô hấp. Trong tối quang hợp bằng 0 nên tốc độ hô hấp của loài X là 1,8 và của loài Y là 2,2 µmol CO₂/m²·s."
        },
        {
          "id": "VACT27-P11-111",
          "number": 111,
          "difficulty": 3,
          "prompt": "Nếu thí nghiệm trên được lặp lại ở cùng nhiệt độ 30 °C và cường độ ánh sáng 1.500 µmol photon/m²·s nhưng <strong>tăng nồng độ CO<sub>2</sub> không khí lên gấp đôi</strong>, dự đoán nào sau đây có cơ sở khoa học nhất?",
          "options": [
            "Cường độ quang hợp của loài X (C₃) sẽ tăng mạnh rõ rệt hơn nhiều so với loài Y (C₄) do giảm cạnh tranh O₂ tại enzyme Rubisco và giảm hô hấp sáng.",
            "Cường độ quang hợp của loài X (C₃) sẽ giảm về 0 vì enzyme Rubisco bị ức chế bởi CO₂.",
            "Loài Y (C₄) sẽ tăng gấp đôi cường độ quang hợp còn loài X giữ nguyên không đổi.",
            "Cả hai loài đều tăng mạnh quá trình hô hấp sáng do dư thừa CO₂."
          ],
          "answer": 0,
          "explanation": "Thực vật C₄ vốn đã có cơ chế cô đặc CO₂ nên gần như bão hòa CO₂ ở mức khí quyển bình thường; trái lại, tăng nồng độ CO₂ sẽ hạn chế hoạt tính oxygenase của Rubisco ở thực vật C₃, làm giảm mạnh hô hấp sáng và đẩy tốc độ quang hợp của loài X tăng vọt."
        }
      ]
    },
    {
      "unitId": "P11-U-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Biến đổi khí hậu & Nông nghiệp ĐBSCL)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Đồng bằng sông Cửu Long (ĐBSCL) là vựa lúa, thủy sản và trái cây lớn nhất của Việt Nam, nhưng cũng là một trong những vùng châu thổ chịu tác động nặng nề nhất của biến đổi khí hậu toàn cầu. Trong những mùa khô gần đây, hiện tượng xâm nhập mặn diễn ra sớm hơn và ăn sâu vào đất liền từ 50 đến 80 km dọc theo các cửa sông lớn. Nguyên nhân không chỉ xuất phát từ mực nước biển dâng và hiện tượng El Niño làm giảm lượng mưa, mà còn do lượng nước ngọt và phù sa từ thượng nguồn sông Mê Kông đổ về suy giảm mạnh cùng tình trạng khai thác nước ngầm quá mức gây sụt lún mặt đất.</p><p>Thay vì duy trì tư duy “ngọt hóa bằng mọi giá” thông qua xây dựng hàng loạt đê bao khép kín tốn kém và dễ làm suy kiệt đất đai, Nghị quyết 120 của Chính phủ về phát triển bền vững ĐBSCL đã thúc đẩy chiến lược <strong>“thuận thiên”</strong>. Theo đó, nông dân vùng ven biển chủ động chuyển đổi các diện tích trồng lúa kém hiệu quả sang mô hình luân canh <em>lúa – tôm</em> (mùa mưa trồng lúa giống chịu mặn ngắn ngày, mùa khô nuôi tôm nước lợ), đầu tư hệ thống trữ nước ngọt phân tán và nhân rộng giống cây trồng thích nghi với hạn mặn.</p>",
      "questions": [
        {
          "id": "VACT27-P11-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Theo đoạn thông tin, đâu <strong>không phải</strong> là nguyên nhân làm gia tăng tình trạng xâm nhập mặn ở ĐBSCL?",
          "options": [
            "Mực nước biển dâng và tác động của hiện tượng El Niño.",
            "Lưu lượng nước ngọt và phù sa từ thượng nguồn sông Mê Kông suy giảm.",
            "Tình trạng khai thác nước ngầm quá mức dẫn đến sụt lún nền đất.",
            "Việc nông dân chuyển sang mô hình luân canh lúa – tôm thích ứng mùa vụ."
          ],
          "answer": 3,
          "explanation": "Đoạn 1 nêu ba nhóm nguyên nhân gây xâm nhập mặn (nước biển dâng/El Niño, suy giảm dòng chảy thượng nguồn, khai thác nước ngầm gây sụt lún). Mô hình luân canh lúa – tôm là giải pháp thích ứng thuận thiên ở đoạn 2, không phải nguyên nhân gây mặn."
        },
        {
          "id": "VACT27-P11-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Bản chất cốt lõi của chiến lược phát triển <strong>“thuận thiên”</strong> được đề cập trong đoạn 2 là gì?",
          "options": [
            "Xây dựng hệ thống đê bê tông khép kín toàn vùng để ngăn tuyệt đối nước mặn quanh năm.",
            "Từ bỏ hoàn toàn sản xuất nông nghiệp ở ĐBSCL để chuyển sang công nghiệp nặng.",
            "Tôn trọng quy luật tự nhiên theo mùa, chủ động chuyển đổi cơ cấu cây trồng – vật nuôi phù hợp với điều kiện nước ngọt và nước lợ.",
            "Tăng cường bơm hút nước ngầm tối đa vào mùa khô để rửa mặn cho các cánh đồng lúa."
          ],
          "answer": 2,
          "explanation": "Đoạn 2 chỉ rõ chiến lược 'thuận thiên' đối lập với 'ngọt hóa bằng mọi giá': tận dụng quy luật mùa mưa (trồng lúa) và mùa khô nước lợ (nuôi tôm), kết hợp giống chịu mặn và trữ nước thông minh."
        },
        {
          "id": "VACT27-P11-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Lợi ích tổng hợp nổi bật nhất của mô hình luân canh <em>lúa – tôm</em> tại các vùng ven biển ĐBSCL là:",
          "options": [
            "Tận dụng tối đa nguồn nước theo mùa, vừa nâng cao thu nhập bền vững vừa cải thiện hệ sinh thái đồng ruộng mà không cần can thiệp công trình quá tốn kém.",
            "Giúp trồng được cùng lúc 4 vụ lúa nước ngọt liên tiếp trong một năm.",
            "Làm chấm dứt hoàn toàn hiện tượng El Niño trên phạm vi toàn cầu.",
            "Loại bỏ hoàn toàn nhu cầu sử dụng nước ngọt sinh hoạt của cư dân ven biển."
          ],
          "answer": 0,
          "explanation": "Mô hình lúa – tôm thích nghi linh hoạt với hai mùa mưa – khô, giúp nông dân tăng giá trị kinh tế (tôm nước lợ giá trị cao kết hợp lúa sạch ít phân hóa học) và giữ cân bằng sinh thái đất."
        }
      ]
    },
    {
      "unitId": "P11-U-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Công cuộc Đổi mới ở Việt Nam từ 1986)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Bước vào thập niên 1980, nền kinh tế Việt Nam lâm vào khủng hoảng kinh tế – xã hội trầm trọng do hậu quả kéo dài của chiến tranh, chính sách bao vây cấm vận từ bên ngoài và đặc biệt là những hạn chế của cơ chế kế hoạch hóa tập trung, quan liêu, bao cấp. Trước yêu cầu cấp bách của thực tiễn, Đại hội đại biểu toàn quốc lần thứ VI của Đảng Cộng sản Việt Nam (tháng 12/1986) đã đề ra đường lối <strong>Đổi mới toàn diện</strong>, trong đó trọng tâm là đổi mới kinh tế.</p><p>Nội dung cốt lõi của đổi mới kinh tế là xóa bỏ cơ chế tập trung bao cấp, chuyển sang xây dựng nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lý của Nhà nước, mở rộng quan hệ kinh tế đối ngoại. Nhờ các chính sách đột phá như Nghị quyết 10 về khoán sản phẩm trong nông nghiệp (1988), chỉ sau vài năm, từ một nước thiếu lương thực triền miên, Việt Nam đã đáp ứng đủ nhu cầu trong nước và bắt đầu xuất khẩu gạo từ năm 1989. Trên đà đó, Việt Nam từng bước hội nhập sâu rộng vào nền kinh tế khu vực và thế giới: gia nhập ASEAN (1995), bình thường hóa quan hệ với Hoa Kỳ (1995), trở thành thành viên chính thức của Tổ chức Thương mại Thế giới WTO (2007) và tham gia nhiều hiệp định thương mại tự do thế hệ mới.</p>",
      "questions": [
        {
          "id": "VACT27-P11-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Theo đoạn thông tin, sự kiện nào chính thức mở đầu công cuộc Đổi mới toàn diện ở Việt Nam?",
          "options": [
            "Sự kiện Việt Nam bắt đầu xuất khẩu gạo năm 1989.",
            "Đại hội đại biểu toàn quốc lần thứ VI của Đảng Cộng sản Việt Nam (tháng 12/1986).",
            "Sự kiện Việt Nam gia nhập Hiệp hội các quốc gia Đông Nam Á (1995).",
            "Sự kiện Việt Nam trở thành thành viên chính thức của WTO (2007)."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 khẳng định rõ Đại hội đại biểu toàn quốc lần thứ VI (tháng 12/1986) là cột mốc đề ra đường lối Đổi mới toàn diện đất nước."
        },
        {
          "id": "VACT27-P11-116",
          "number": 116,
          "difficulty": 2,
          "prompt": "Điểm thay đổi căn bản nhất trong tư duy quản lý kinh tế của đường lối Đổi mới (1986) so với giai đoạn trước đó là gì?",
          "options": [
            "Duy trì tuyệt đối cơ chế bao cấp nhưng tăng mạnh việc vay nợ nước ngoài.",
            "Chấm dứt hoàn toàn vai trò điều tiết vĩ mô của Nhà nước trong mọi lĩnh vực.",
            "Xóa bỏ cơ chế tập trung quan liêu bao cấp, phát triển kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lý của Nhà nước.",
            "Chỉ tập trung phát triển công nghiệp nặng và thu hẹp tối đa sản xuất nông nghiệp."
          ],
          "answer": 2,
          "explanation": "Đoạn 2 nêu rõ nội dung cốt lõi của đổi mới kinh tế là xóa bỏ cơ chế bao cấp, chuyển sang kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lý của Nhà nước."
        },
        {
          "id": "VACT27-P11-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Thành tựu nổi bật và sớm nhất về nông nghiệp minh chứng cho sức sống của đường lối Đổi mới trong giai đoạn 1986–1990 là:",
          "options": [
            "Việt Nam thoát khỏi tình trạng thiếu lương thực triền miên và bắt đầu xuất khẩu gạo từ năm 1989.",
            "Việt Nam trở thành thành viên của Tổ chức Thương mại Thế giới WTO.",
            "Việt Nam bình thường hóa hoàn toàn quan hệ ngoại giao với Hoa Kỳ.",
            "Nông nghiệp chiếm 100% tổng kim ngạch xuất khẩu của cả nước."
          ],
          "answer": 0,
          "explanation": "Nhờ đường lối Đổi mới và Nghị quyết 10 (1988), ngay từ năm 1989 Việt Nam đã từ nước thiếu lương thực vươn lên đáp ứng đủ nhu cầu trong nước và bắt đầu xuất khẩu gạo."
        }
      ]
    },
    {
      "unitId": "P11-U-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Bảo hiểm & Quyền lao động)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Anh Hùng ký hợp đồng lao động không xác định thời hạn với một doanh nghiệp sản xuất linh kiện cơ khí. Theo đúng quy định pháp luật, hằng tháng doanh nghiệp và anh Hùng cùng trích đóng đầy đủ các khoản <strong>Bảo hiểm xã hội (BHXH) bắt buộc</strong>, <strong>Bảo hiểm y tế (BHYT)</strong> và <strong>Bảo hiểm thất nghiệp (BHTN)</strong> theo tỉ lệ luật định. Trong khi đó, anh Tuấn (bạn anh Hùng) mở tiệm sửa xe máy tự do tại nhà nên không thuộc diện đóng BHXH bắt buộc, nhưng anh Tuấn đã chủ động đăng ký tham gia <strong>BHXH tự nguyện</strong> và mua thẻ <strong>BHYT hộ gia đình</strong>.</p><p>Giữa năm, anh Hùng không may bị tai nạn giao thông trên đường đi làm về phải phẫu thuật và điều trị nội trú 12 ngày tại bệnh viện tuyến tỉnh. Nhờ có thẻ BHYT đúng tuyến, anh được quỹ BHYT chi trả 80% chi phí khám chữa bệnh trong phạm vi hưởng, đồng thời được cơ quan BHXH giải quyết chế độ trợ cấp ốm đau bù đắp thu nhập trong những ngày nghỉ điều trị theo chỉ định của bác sĩ.</p>",
      "questions": [
        {
          "id": "VACT27-P11-118",
          "number": 118,
          "difficulty": 1,
          "prompt": "Trường hợp anh Hùng được quỹ BHYT chi trả 80% viện phí và quỹ BHXH trợ cấp những ngày nghỉ điều trị phản ánh vai trò trực tiếp nào của hệ thống bảo hiểm?",
          "options": [
            "Đảm bảo mức lợi nhuận đầu tư chứng khoán cao nhất cho người lao động.",
            "Miễn toàn bộ trách nhiệm tuân thủ luật giao thông cho người có thẻ BHYT.",
            "Thay thế hoàn toàn tiền lương hằng tháng của người sử dụng lao động ngay cả khi người lao động đi làm bình thường.",
            "Chia sẻ rủi ro, giảm gánh nặng tài chính khi ốm đau, tai nạn và bảo đảm an sinh xã hội cho người tham gia."
          ],
          "answer": 3,
          "explanation": "Bảo hiểm hoạt động theo nguyên tắc số đông bù số ít, nhằm chia sẻ rủi ro, bù đắp thu nhập và chi phí y tế khi gặp sự cố bất ngờ, góp phần ổn định đời sống và bảo đảm an sinh xã hội."
        },
        {
          "id": "VACT27-P11-119",
          "number": 119,
          "difficulty": 2,
          "prompt": "So sánh giữa anh Hùng (làm việc theo hợp đồng lao động) và anh Tuấn (lao động tự do), nhận định nào sau đây là <strong>đúng</strong> theo quy định pháp luật Việt Nam?",
          "options": [
            "Lao động tự do như anh Tuấn không có quyền tham gia bất kỳ loại hình bảo hiểm xã hội nào của Nhà nước.",
            "Doanh nghiệp có quyền thỏa thuận bằng miệng để không đóng BHXH cho anh Hùng nhằm tăng tiền mặt hằng tháng.",
            "Chỉ những người làm việc tại cơ quan nhà nước mới được cấp thẻ BHYT.",
            "Anh Hùng thuộc diện tham gia BHXH bắt buộc (cùng người sử dụng lao động đóng), còn anh Tuấn có quyền chủ động tham gia BHXH tự nguyện để tích lũy hưởng lương hưu sau này."
          ],
          "answer": 3,
          "explanation": "Pháp luật Việt Nam quy định người lao động có hợp đồng thuộc diện BHXH bắt buộc (doanh nghiệp không được phép trốn đóng), còn lao động tự do hoàn toàn có quyền tham gia BHXH tự nguyện và BHYT hộ gia đình."
        },
        {
          "id": "VACT27-P11-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Nếu sau này công ty của anh Hùng thu hẹp sản xuất buộc phải chấm dứt hợp đồng lao động đúng luật khiến anh Hùng tạm thời mất việc làm, loại hình bảo hiểm nào sẽ trực tiếp hỗ trợ anh khoản trợ cấp hằng tháng và tư vấn học nghề, tìm việc mới?",
          "options": [
            "Bảo hiểm y tế (BHYT).",
            "Bảo hiểm cháy nổ bắt buộc.",
            "Bảo hiểm trách nhiệm dân sự chủ xe cơ giới.",
            "Bảo hiểm thất nghiệp (BHTN)."
          ],
          "answer": 3,
          "explanation": "Bảo hiểm thất nghiệp (BHTN) là chế độ nhằm bù đắp một phần thu nhập của người lao động khi bị mất việc làm, đồng thời hỗ trợ học nghề và tư vấn giới thiệu việc làm mới."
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
