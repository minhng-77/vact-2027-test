/*
 * V-ACT 2027 — Full 120-Question Verified Pack 12 (Unit + Slot Architecture)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 60 Ngôn ngữ (30 Việt + 30 Anh), 30 Toán, 30 Tư duy khoa học (12 Logic/Số liệu + 18 Suy luận KH).
 * Toàn bộ 120 câu biên soạn mới hoàn toàn, đã kiểm định toán học, logic vét cạn, số liệu, đồ thị SVG và cân bằng thẻ HTML bằng Python.
 * Tự động đăng ký vào window.VACT_QUESTION_PACKS và hỗ trợ CommonJS module.exports.
 */
(function (global) {
  "use strict";

  const PACK_DATA = {
  "packId": "pack-12",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank (Full 120-Question Set 12)",
    "packId": "pack-12",
    "packOrder": 12,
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
      "level2_thongHieu": 80,
      "level3_vanDung": 19,
      "level4_vanDungCao": 2
    },
    "hasSvgCharts": true,
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "P12-U-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Truyền thuyết",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-001",
          "number": 1,
          "difficulty": 1,
          "prompt": "Trong <em>Truyện An Dương Vương và Mị Châu – Trọng Thủy</em>, hình ảnh <strong>“ngọc trai – giếng nước”</strong> ở phần kết tác phẩm thể hiện rõ nhất thái độ nào của nhân dân ta đối với nhân vật Mị Châu?",
          "options": [
            "Ca ngợi tuyệt đối lựa chọn đặt tình cảm riêng tư lên trên vận mệnh quốc gia.",
            "Lên án gay gắt và phủ nhận hoàn toàn sự ngây thơ, chân thành của Mị Châu.",
            "Chỉ nhằm lý giải nguồn gốc nghề nuôi trai lấy ngọc ở vùng biển phía Bắc.",
            "Vừa nghiêm khắc nhắc nhở bài học mất cảnh giác giữ nước, vừa bao dung, chứng giám cho tấm lòng trong sáng của nàng."
          ],
          "answer": 3,
          "explanation": "Chi tiết máu Mị Châu hóa thành ngọc trai, rửa bằng nước giếng nơi Trọng Thủy trầm mình thì sáng thêm vừa khép lại bi kịch mất nước với lời răn cảnh giác, vừa thể hiện tấm lòng nhân hậu của dân gian khi giải oan cho sự trong sáng của nàng."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Ca dao",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Đọc bài ca dao sau:<br><em>“Thân em như tấm lụa đào,<br>Phất phơ giữa chợ biết vào tay ai.”</em><br>Mô-típ mở đầu <em>“Thân em như...”</em> cùng hình ảnh <em>“tấm lụa đào”</em> bộc lộ đồng thời hai cung bậc cảm xúc nào của người phụ nữ trong xã hội xưa?",
          "options": [
            "Niềm vui phấn khởi khi được tự do lựa chọn hạnh phúc hôn nhân theo ý muốn.",
            "Sự kiêu ngạo về địa vị giàu sang và thái độ khinh thường những người xung quanh.",
            "Nỗi tiếc nuối về nghề dệt lụa truyền thống đang dần bị mai một.",
            "Niềm tự hào về giá trị, vẻ đẹp phẩm chất của bản thân và nỗi bấp bênh, lo âu vì không tự quyết định được số phận."
          ],
          "answer": 3,
          "explanation": "'Tấm lụa đào' là thứ quý giá, mềm mại, tươi thắm (niềm ý thức về vẻ đẹp, giá trị bản thân), nhưng 'phất phơ giữa chợ biết vào tay ai' lại gợi thân phận phụ thuộc, bấp bênh trong xã hội cũ."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Truyện truyền kì",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Trong <em>Chuyện người con gái Nam Xương</em> (Nguyễn Dữ), chi tiết <strong>cái bóng trên vách tường</strong> đóng vai trò nghệ thuật quan trọng nhất nào trong việc tổ chức cốt truyện?",
          "options": [
            "Chỉ là chi tiết trang trí nhằm tăng không khí rùng rợn cho truyện truyền kì.",
            "Thể hiện sự thiếu chung thủy của Vũ Nương trong thời gian chồng đi lính.",
            "Chứng minh Trương Sinh là người sáng suốt, luôn tìm hiểu kỹ sự thật trước khi kết luận.",
            "Là chi tiết thắt nút đẩy bi kịch oan khuất lên đỉnh điểm, đồng thời cũng là chi tiết mở nút giải oan cho Vũ Nương."
          ],
          "answer": 3,
          "explanation": "Chiếc bóng trên tường là chi tiết nghệ thuật đắt giá nhất của tác phẩm: từ lời đùa dỗ con của Vũ Nương dẫn tới câu nói ngây thơ của bé Đản khiến Trương Sinh ghen tuông (thắt nút), và cũng chính chiếc bóng ấy đêm sau khiến chàng tỉnh ngộ nỗi oan của vợ (mở nút)."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ chữ Hán Nguyễn Du",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Đọc hai câu kết bài thơ <em>Độc Tiểu Thanh kí</em> của Nguyễn Du (bản dịch thơ):<br><em>“Chẳng biết ba trăm năm lẻ nữa,<br>Người đời ai khóc Tố Như chăng?”</em><br>Câu hỏi tu từ hướng về hậu thế ở hai câu thơ trên thể hiện sâu sắc điều gì ở tâm hồn đại thi hào?",
          "options": [
            "Sự lo lắng rằng các tác phẩm chữ Hán của mình sẽ bị thất lạc hoàn toàn.",
            "Thái độ bi quan, tuyệt đối không tin vào giá trị trường tồn của văn chương.",
            "Mong muốn được hậu thế xây dựng đền thờ nguy nga cạnh mộ nàng Tiểu Thanh.",
            "Nỗi cô đơn sâu thẳm và khát khao cháy bỏng tìm kiếm sự đồng cảm, tri âm của người đời sau."
          ],
          "answer": 3,
          "explanation": "Từ việc khóc thương nàng Tiểu Thanh tài hoa bạc mệnh cách mình ba trăm năm, Nguyễn Du tự thương mình ('Tố Như') và gửi tiếng lòng da diết về tương lai để tìm người tri âm, thể hiện chủ nghĩa nhân đạo tự thương sâu sắc."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Truyện thơ Nôm",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Trong đoạn trích <em>Lục Vân Tiên cứu Kiều Nguyệt Nga</em> (Nguyễn Đình Chiểu), lời nói của Lục Vân Tiên: <em>“Làm ơn há dễ trông người trả ơn / Nhớ câu kiến nghĩa bất vi / Làm người thế ấy cũng phi anh hùng”</em> khắc họa lý tưởng đạo đức nào?",
          "options": [
            "Tư tưởng ẩn dật, tránh xa mọi chuyện bất bình ngoài xã hội.",
            "Quan niệm sống thực dụng, chỉ giúp đỡ người khác khi chắc chắn nhận được lợi ích tương xứng.",
            "Tâm lý cầu danh, muốn lưu tiếng thơm để sớm được triều đình phong chức tước.",
            "Tinh thần trọng nghĩa khinh tài, hành hiệp trượng nghĩa xuất phát từ bổn phận tự giác chứ không mưu cầu báo đáp."
          ],
          "answer": 3,
          "explanation": "'Kiến nghĩa bất vi vô dũng dã' — thấy việc nghĩa mà không làm thì không phải bậc anh hùng. Lục Vân Tiên đánh cướp cứu người hoàn toàn vì lẽ phải, hào hiệp và vô tư, tiêu biểu cho lý tưởng đạo đức nhân nghĩa của Nguyễn Đình Chiểu."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Trần Tế Xương",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Thương vợ</em> của Trần Tế Xương, sự kết hợp giữa giọng điệu trữ tình tha thiết với tiếng cười tự trào ở hai câu kết <em>“Cha mẹ thói đời ăn ở bạc / Có chồng hờ hững cũng như không”</em> tạo nên giá trị đặc sắc nào?",
          "options": [
            "Vừa tri ân đức hy sinh tần tảo của bà Tú, vừa thể hiện nhân cách trung thực của ông Tú khi dám tự phê phán bản thân trước cảnh sống vô tích sự.",
            "Khẳng định cuộc sống của tầng lớp nhà nho cuối thế kỷ XIX vô cùng sung túc, nhàn hạ.",
            "Thể hiện sự trách móc cay nghiệt của tác giả đối với sự kém cỏi trong buôn bán của vợ.",
            "Phê phán trực tiếp chế độ thi cử bằng giọng văn chính luận khô khan."
          ],
          "answer": 0,
          "explanation": "Tú Xương mượn lời bà Tú để tự mắng mình 'hờ hững cũng như không', qua tiếng cười tự trào đầy chua xót mà tôn vinh hết mực đức hy sinh của vợ và bộc lộ nhân cách ngay thẳng, thương vợ sâu sắc."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn 1930-1945",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Cảnh <strong>cho chữ trong nhà lao</strong> ở cuối truyện ngắn <em>Chữ người tử tù</em> của Nguyễn Tuân được tác giả gọi là <em>“một cảnh tượng xưa nay chưa từng có”</em> chủ yếu vì lý do nào?",
          "options": [
            "Huấn Cao viết chữ trên lụa đỏ bằng thứ mực nhập khẩu quý hiếm chưa từng xuất hiện.",
            "Cái đẹp và thiên lương tỏa sáng ngay giữa chốn ngục tù tăm tối; người tử tù mang gông lại ở vị thế bề trên ung dung ban cái đẹp, còn viên quản ngục khúm núm lĩnh nhận.",
            "Viên quản ngục và thầy thơ lại cùng nhau tổ chức tiệc chia tay linh đình cho phạm nhân.",
            "Đây là lần đầu tiên trong lịch sử một tử tù được triều đình ân xá ngay tại phòng giam."
          ],
          "answer": 1,
          "explanation": "Cảnh cho chữ đảo ngược hoàn toàn vị thế thông thường: không gian tù ngục hôi hám trở thành nơi thăng hoa nghệ thuật, kẻ bị xiềng xích (Huấn Cao) lại tự do và uy nghi răn dạy kẻ đại diện quyền lực (quản ngục), khẳng định sự bất tử của cái Đẹp và cái Thiện."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Phong trào Thơ Mới",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-008",
          "number": 8,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Tràng giang</em> của Huy Cận, hai câu thơ kết:<br><em>“Lòng quê dợn dợn vời con nước,<br>Không khói hoàng hôn cũng nhớ nhà.”</em><br>có điểm gì mới mẻ so với ý thơ cổ điển của Thôi Hiệu (<em>Yên ba giang thượng sử nhân sầu</em> — Trên sông khói sóng cho buồn lòng ai)?",
          "options": [
            "Nhà thơ khẳng định mình không hề cảm thấy buồn hay nhớ nhà trước cảnh chiều tà.",
            "Tác giả loại bỏ hoàn toàn chất cổ điển Đường thi để chuyển sang lối tả thực hiện đại.",
            "Khung cảnh hoàng hôn trên sông Hồng trong thơ Huy Cận vui tươi, náo nhiệt hơn sông Trường Giang.",
            "Nỗi nhớ quê hương của thi sĩ thường trực, tự thân dâng trào từ sâu thẳm tâm hồn chứ không cần đợi ngoại cảnh khói sóng gợi lên."
          ],
          "answer": 3,
          "explanation": "Nếu Thôi Hiệu nhìn thấy khói sóng trên sông mới chạnh lòng nhớ quê, thì Huy Cận khẳng định 'không khói hoàng hôn cũng nhớ nhà' — nỗi nhớ quê, nỗi buồn mất nước đã thấm sẵn, thường trực trong tâm thức cái tôi Thơ Mới."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Thơ kháng chiến",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-009",
          "number": 9,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Việt Bắc</em> của Tố Hữu, việc sử dụng kết cấu đối đáp giữa cặp đại từ <strong>“mình – ta”</strong> quen thuộc của ca dao dân ca có tác dụng nghệ thuật nổi bật nào?",
          "options": [
            "Làm cho giọng điệu bài thơ trở nên trang nghiêm, khô khan theo lối văn chính luận.",
            "Tạo ra cuộc tranh luận gay gắt giữa người ở lại chiến khu và cán bộ về xuôi.",
            "Tách biệt rạch ròi khoảng cách địa lý giữa miền núi và miền xuôi.",
            "Biến tình cảm cách mạng, nghĩa tình quân dân cao cả thành lời tâm tình ngọt ngào, sâu lắng, đậm đà bản sắc dân tộc."
          ],
          "answer": 3,
          "explanation": "Lối đối đáp 'mình – ta' của ca dao tình yêu được Tố Hữu vận dụng tài tình để chuyển tải tình cảm chính trị – kháng chiến một cách tự nhiên, tha thiết, ngọt ngào như khúc hát ân tình thủy chung."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn kháng chiến",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Vợ nhặt</em> của Kim Lân, việc anh cu Tràng nghèo khổ lấy được vợ ngay giữa nạn đói khủng khiếp năm 1945 mang giá trị nhân đạo sâu sắc nhất là gì?",
          "options": [
            "Đề cao vai trò quyết định của lễ nghi cưới hỏi truyền thống trong xã hội nông thôn cũ.",
            "Chứng minh rằng nạn đói năm 1945 không gây ảnh hưởng đáng kể đến đời sống cư dân xóm ngụ cư.",
            "Ca ngợi bản chất hiền lành, sự cưu mang đùm bọc và khát vọng sống, khát vọng hạnh phúc mãnh liệt của người lao động ngay bên bờ vực cái chết.",
            "Phê phán thái độ thiếu chín chắn của những người trẻ kết hôn khi chưa đủ điều kiện vật chất."
          ],
          "answer": 2,
          "explanation": "Đặt chuyện dựng vợ gả chồng vào bối cảnh cái đói tràn lan, Kim Lân làm nổi bật vẻ đẹp lấp lánh của tình người: dù trong hoàn cảnh bi thảm nhất, người lao động vẫn cưu mang nhau và hướng về sự sống, hạnh phúc, ánh sáng."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Thơ trữ tình",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Sóng</em> của Xuân Quỳnh, hai hình tượng <strong>“sóng”</strong> và <strong>“em”</strong> được tổ chức theo mối quan hệ nghệ thuật nào suốt bài thơ?",
          "options": [
            "Chỉ dùng hình ảnh sóng biển để miêu tả phong cảnh du lịch vùng duyên hải miền Bắc.",
            "Đối lập hoàn toàn nhằm khẳng định thiên nhiên vô tình trước nỗi đau của con người.",
            "Sử dụng biện pháp nói quá nhằm phê phán những tình cảm bồng bột, thiếu lý trí.",
            "Song hành, đan cài: lúc tách đôi để soi chiếu, lúc hòa nhập làm một nhằm diễn tả trọn vẹn những cung bậc phong phú của tình yêu người phụ nữ."
          ],
          "answer": 3,
          "explanation": "'Sóng' là ẩn dụ nghệ thuật cho tâm trạng của 'em' đang yêu; hai hình tượng luôn song hành, khi tách ra để tự lý giải ('Sóng bắt đầu từ gió... Em cũng không biết nữa'), khi hòa quyện làm một ('Làm sao được tan ra / Thành trăm con sóng nhỏ')."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Chi tiết nghệ thuật & Xung đột kịch",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-012",
          "number": 12,
          "difficulty": 3,
          "prompt": "Điền cặp cụm từ thích hợp nhất vào hai chỗ trống trong nhận định lí luận văn học sau:<br><em>“Trong tác phẩm tự sự, ______ là đơn vị nhỏ nhất tạo nên thế giới hình tượng nhưng có thể chứa đựng dung lượng ý nghĩa lớn lao, còn trong tác phẩm kịch, ______ đóng vai trò động lực thúc đẩy hành động và bộc lộ rõ nét tính cách nhân vật.”</em>",
          "options": [
            "vần điệu – nhân vật trữ tình.",
            "chú thích sân khấu – kết cấu chương hồi.",
            "biện pháp tu từ – người kể chuyện.",
            "chi tiết nghệ thuật – xung đột kịch."
          ],
          "answer": 3,
          "explanation": "'Chi tiết nhỏ làm nên nhà văn lớn' — chi tiết nghệ thuật là yếu tố vi mô giàu sức gợi trong truyện; còn xung đột kịch là mâu thuẫn căng thẳng trung tâm tạo động lực vận động cho toàn bộ vở kịch."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-013",
          "number": 13,
          "difficulty": 1,
          "prompt": "Dòng nào sau đây gồm toàn các từ viết <strong>đúng chính tả</strong>?",
          "options": [
            "Dàn trải, xuất sắc, trau chuốt.",
            "Giàn trải, xuất sắc, trau chuốt.",
            "Dàn trải, suất sắc, chau chuốt.",
            "Giàn trải, suất sắc, trau chuốt."
          ],
          "answer": 0,
          "explanation": "Các hình thức chuẩn theo Từ điển tiếng Việt là: 'dàn trải' (bày ra rộng khắp, phụ âm d-), 'xuất sắc' (vượt trội, âm đầu x-) và 'trau chuốt' (gọt giũa cẩn thận, âm đầu tr-)."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Dùng từ chuẩn xác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-014",
          "number": 14,
          "difficulty": 2,
          "prompt": "Câu nào sau đây sử dụng từ ngữ <strong>đúng</strong> cả về chính tả lẫn ý nghĩa?",
          "options": [
            "Đội ngũ trí thức trẻ đang đóng góp nhiều sáng kiến thiết thực cho quá trình chuyển đổi số.",
            "Đội ngũ tri thức trẻ đang đóng góp nhiều sáng kiến thiết thực cho quá trình chuyển đổi số.",
            "Sau khi tốt nghiệp, anh ấy tích lũy được vốn trí thức chuyên môn rất vững vàng.",
            "Cuộc thi năm nay thu hút sự tham gia sôi nổi của đông đảo học sinh, sinh viên ưu tú và trí tuệ."
          ],
          "answer": 0,
          "explanation": "'trí thức' chỉ tầng lớp người lao động trí óc có học vấn cao ('đội ngũ trí thức trẻ'), còn 'tri thức' chỉ kiến thức, hiểu biết khoa học ('vốn tri thức'). Câu B và C đều dùng ngược hai từ này; câu D dùng danh từ 'trí tuệ' không tương hợp làm định ngữ song song với tính từ 'ưu tú'."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ Hán Việt",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-015",
          "number": 15,
          "difficulty": 3,
          "prompt": "Trong câu: <em>“Nếu không kiểm soát tốt nạn phá rừng đầu nguồn, nguy cơ lũ quét và sạt lở đất vào mùa mưa là hệ lụy <strong>nhãn tiền</strong>”</em>, từ <strong>“nhãn tiền”</strong> có nghĩa là gì?",
          "options": [
            "Rõ ràng ngay trước mắt, có thể nhìn thấy trực tiếp và khó tránh khỏi.",
            "Hoàn toàn bất ngờ, không thể dự báo bằng phương pháp khoa học.",
            "Liên quan trực tiếp đến thiệt hại về tiền bạc và ngân sách nhà nước.",
            "Xa vời trong tương lai, phải nhiều thế kỷ sau mới có thể xảy ra."
          ],
          "answer": 0,
          "explanation": "Trong tiếng Hán Việt, 'nhãn' (眼) là mắt, 'tiền' (前) là phía trước (không phải 'tiền bạc'). Do đó 'nhãn tiền' nghĩa là hiển hiện rõ ràng ngay trước mắt."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ trong ngữ cảnh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Từ <strong>“chạy”</strong> trong câu nào sau đây được dùng theo <strong>nghĩa gốc</strong>?",
          "options": [
            "Mỗi buổi sáng, vận động viên đều chạy năm vòng quanh sân vận động.",
            "Chiếc đồng hồ cơ cũ của ông nội vẫn chạy rất đều và chính xác.",
            "Mẫu sách luyện thi mới xuất bản tuần trước đang bán rất chạy.",
            "Cả nhóm phải thức trắng đêm chạy tiến độ cho kịp hạn nộp dự án."
          ],
          "answer": 0,
          "explanation": "Nghĩa gốc của 'chạy' là sự di chuyển nhanh bằng đôi chân của người hoặc động vật ('chạy năm vòng quanh sân vận động'). Các câu B, C, D đều dùng theo nghĩa chuyển (vận hành máy móc, tiêu thụ nhanh, làm gấp rút)."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi ngữ pháp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-017",
          "number": 17,
          "difficulty": 2,
          "prompt": "Xét câu sau: <em>“Với tinh thần trách nhiệm cao và sự chuẩn bị chu đáo trong suốt ba tháng qua đã giúp câu lạc bộ tổ chức thành công ngày hội khoa học.”</em><br>Câu trên mắc lỗi ngữ pháp nào?",
          "options": [
            "Thiếu thành phần vị ngữ.",
            "Thiếu thành phần bổ ngữ cho động từ 'tổ chức'.",
            "Thiếu thành phần chủ ngữ do biến cụm chủ ngữ thành trạng ngữ mở đầu bằng giới từ 'Với'.",
            "Dùng sai cặp quan hệ từ biểu thị quan hệ tương phản."
          ],
          "answer": 2,
          "explanation": "Giới từ 'Với' đứng ở đầu biến cả cụm danh từ 'tinh thần trách nhiệm cao và sự chuẩn bị chu đáo...' thành thành phần trạng ngữ, khiến câu chỉ còn trạng ngữ + vị ngữ ('đã giúp...') mà thiếu chủ ngữ. Chỉ cần bỏ từ 'Với' là câu đúng ngữ pháp."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Sửa lỗi câu mơ hồ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Câu <em>“Lan bảo Mai rằng mình đã hoàn thành xong bài thuyết trình từ tối qua.”</em> dễ gây hiểu lầm về đối tượng thực hiện hành động. Cách sửa nào sau đây <strong>rõ nghĩa nhất</strong> nếu người hoàn thành bài thuyết trình là Lan?",
          "options": [
            "Lan và Mai bảo nhau rằng mình đã hoàn thành xong bài thuyết trình từ tối qua.",
            "Mai được Lan bảo rằng bản thân đã hoàn thành xong bài thuyết trình từ tối qua.",
            "Lan bảo Mai rằng bạn ấy đã hoàn thành xong bài thuyết trình từ tối qua.",
            "Lan báo cho Mai biết rằng Lan đã hoàn thành xong bài thuyết trình từ tối qua."
          ],
          "answer": 3,
          "explanation": "Đại từ 'mình' (hay 'bạn ấy', 'bản thân') trong câu gián tiếp có hai nhân vật dễ gây mơ hồ quy chiếu. Lặp rõ tên chủ thể ('rằng Lan đã hoàn thành...') loại bỏ hoàn toàn sự hiểu lầm."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phong cách ngôn ngữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-019",
          "number": 19,
          "difficulty": 2,
          "prompt": "Đoạn văn nào sau đây mang đặc trưng rõ nét nhất của <strong>phong cách ngôn ngữ chính luận</strong>?",
          "options": [
            "Căn cứ Điều 15 Quy chế đào tạo đại học, sinh viên phải hoàn thành học phần đúng thời hạn đăng ký.",
            "Nhiệt độ nóng chảy của nước đá tinh khiết ở áp suất tiêu chuẩn 1 atm là 0 °C.",
            "Sáng sớm nay, sương mù giăng nhẹ trên mặt sông Hương khiến thành phố như chậm lại trong khúc nhạc êm đềm.",
            "Độc lập, tự chủ và tinh thần đoàn kết toàn dân tộc là nền tảng bất biến giúp đất nước vững vàng vượt qua mọi thử thách của thời đại hội nhập."
          ],
          "answer": 3,
          "explanation": "Phong cách ngôn ngữ chính luận có đặc trưng công khai về quan điểm chính trị – xã hội, lập luận chặt chẽ, giàu sức thuyết phục và truyền cảm với lớp từ ngữ chính trị – xã hội trang trọng ('độc lập', 'tự chủ', 'đoàn kết toàn dân tộc', 'hội nhập')."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-020",
          "number": 20,
          "difficulty": 2,
          "prompt": "Trong hai câu thơ của nhà thơ Tố Hữu:<br><em>“Áo chàm đưa buổi phân li,<br>Cầm tay nhau biết nói gì hôm nay...”</em><br>Hình ảnh <strong>“Áo chàm”</strong> sử dụng biện pháp tu từ nào?",
          "options": [
            "So sánh ngang bằng giữa hai đối tượng có nét tương đồng.",
            "Nhân hóa (gán hành động của con người cho thiên nhiên).",
            "Nói giảm nói tránh nhằm làm nhẹ đi nỗi đau mất mát.",
            "Hoán dụ (lấy dấu hiệu trang phục đặc trưng để chỉ đồng bào các dân tộc Việt Bắc)."
          ],
          "answer": 3,
          "explanation": "Áo nhuộm chàm là trang phục quen thuộc gắn liền với người dân chiến khu Việt Bắc; dùng 'Áo chàm' để gọi người dân Việt Bắc là biện pháp hoán dụ (lấy dấu hiệu của sự vật để gọi tên sự vật)."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - văn hóa",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Nằm bên dòng sông Quao thuộc tỉnh Ninh Thuận, làng gốm Bàu Trúc của đồng bào Chăm được xem là một trong những làng gốm cổ xưa nhất khu vực Đông Nam Á, vẫn bảo lưu gần như nguyên vẹn kỹ thuật chế tác thủ công từ hàng trăm năm trước. Năm 2022, Nghệ thuật làm gốm của người Chăm đã được UNESCO ghi danh vào Danh sách di sản văn hóa phi vật thể cần bảo vệ khẩn cấp.</p><p class='mb-2'><strong>(2)</strong> Điểm làm nên sự khác biệt độc đáo của gốm Bàu Trúc là nghệ nhân <strong>không sử dụng bàn xoay</strong>. Thay vì đặt khối đất sét lên mâm xoay cơ học, người phụ nữ Chăm đặt đất trên một chiếc kệ cố định rồi vừa dùng đôi tay khéo léo vuốt nặn, vừa đi giật lùi vòng quanh sản phẩm để tạo dáng — kỹ thuật dân gian quen gọi là <em>“làm bằng tay, xoay bằng mông”</em>. Chính vì mỗi sản phẩm được tạo hình hoàn toàn bằng cảm nhận thủ công, không có hai chiếc bình hay chum gốm Bàu Trúc nào giống hệt nhau.</p><p class='mb-2'><strong>(3)</strong> Đất sét làm gốm được lấy từ bờ sông Quao có độ dẻo cao, sau đó trộn thêm cát mịn theo tỉ lệ riêng của từng dòng sản phẩm để chống nứt khi phơi và nung. Đặc biệt hơn cả là kỹ thuật nung lộ thiên: gốm không đưa vào lò kín mà được xếp thành đống ngoài bãi đất trống, phủ rơm khô, củi và trấu xung quanh rồi đốt trực tiếp trong vài giờ. Trước khi gốm nguội hẳn, nghệ nhân vẩy lên bề mặt nước sắc từ trái thị rừng hoặc vỏ cây dông, tạo nên những vệt màu loang tự nhiên nâu đỏ, xám khói và vàng đất rất riêng mà không cần dùng men hóa học.</p><p class='mb-2'><strong>(4)</strong> Trong nhịp sống hiện đại, đồ gia dụng bằng nhựa, nhôm và gốm công nghiệp giá rẻ đã thu hẹp mạnh thị trường tiêu thụ của các sản phẩm truyền thống như nồi đất, lu đựng nước. Nguồn đất sét tốt ven sông ngày càng khan hiếm, trong khi thu nhập từ nghề chưa cao khiến số lượng nghệ nhân trẻ kế cận giảm dần.</p><p><strong>(5)</strong> Trước nguy cơ mai một ấy, nhiều hợp tác xã tại Bàu Trúc đang kết hợp bảo tồn kỹ thuật gốc với đổi mới mẫu mã: thay vì chỉ làm đồ gia dụng thô sơ, các nghệ nhân sáng tạo thêm bình hoa trang trí, đèn gốm, phù điêu kiến trúc mang họa tiết tháp Chăm và mở không gian cho du khách trực tiếp trải nghiệm nặn gốm. Nhờ vậy, di sản cổ truyền từng bước tìm thấy sức sống mới gắn liền với du lịch văn hóa và mỹ thuật đương đại.</p>",
      "questions": [
        {
          "id": "VACT27-P12-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (2), đặc trưng kỹ thuật nổi bật nhất giúp phân biệt gốm Bàu Trúc với nhiều làng gốm khác là gì?",
          "options": [
            "Chỉ cho phép nam giới trong làng tham gia công đoạn tạo hình sản phẩm.",
            "Dùng bàn xoay chạy bằng sức nước từ dòng sông Quao.",
            "Sử dụng khuôn đúc kim loại hàng loạt để mọi sản phẩm có kích thước giống hệt nhau.",
            "Không dùng bàn xoay mà nghệ nhân đi giật lùi vòng quanh khối đất cố định để vuốt nặn hoàn toàn bằng tay."
          ],
          "answer": 3,
          "explanation": "Đoạn (2) nêu rõ nghệ nhân Chăm không dùng bàn xoay mà đặt đất trên kệ cố định, vừa vuốt nặn bằng tay vừa đi giật lùi vòng quanh ('làm bằng tay, xoay bằng mông'), khiến mỗi sản phẩm đều độc bản."
        },
        {
          "id": "VACT27-P12-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Theo đoạn (3), những vệt màu loang tự nhiên nâu đỏ, xám khói trên bề mặt gốm Bàu Trúc được tạo ra bằng cách nào?",
          "options": [
            "Ngâm sản phẩm gốm thô trực tiếp dưới bùn sông Quao suốt một tháng.",
            "Sơn màu công nghiệp lên bề mặt gốm sau khi sản phẩm đã nguội hoàn toàn.",
            "Phủ ba lớp men hóa học màu nâu đỏ rồi nung trong lò điện ở nhiệt độ cố định.",
            "Nung lộ thiên bằng rơm, củi, trấu rồi vẩy nước sắc từ trái thị rừng hoặc vỏ cây dông lên gốm khi còn nóng, không dùng men hóa học."
          ],
          "answer": 3,
          "explanation": "Đoạn (3) mô tả gốm được nung lộ thiên với rơm, củi, trấu và trước khi nguội hẳn được vẩy nước sắc từ trái thị rừng hoặc vỏ cây dông, tạo sắc loang tự nhiên không dùng men hóa học."
        },
        {
          "id": "VACT27-P12-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "Vai trò của cát mịn khi được trộn vào đất sét sông Quao ở đoạn (3) là gì?",
          "options": [
            "Thay thế hoàn toàn nguyên liệu rơm khô và củi khi đốt lộ thiên.",
            "Giúp rút ngắn thời gian đào đất sét bên bờ sông.",
            "Giúp sản phẩm gốm không bị nứt vỡ trong quá trình phơi và nung.",
            "Làm cho gốm có màu xanh ngọc bóng láng sau khi nung."
          ],
          "answer": 2,
          "explanation": "Đoạn (3) nêu trực tiếp: đất sét sông Quao có độ dẻo cao được trộn thêm cát mịn theo tỉ lệ riêng để chống nứt khi phơi và nung."
        },
        {
          "id": "VACT27-P12-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Phương án nào sau đây nêu đúng mối quan hệ giữa đoạn (4) và đoạn (5) của văn bản?",
          "options": [
            "Cả hai đoạn đều chỉ tập trung thống kê doanh thu du lịch của tỉnh Ninh Thuận.",
            "Đoạn (4) mô tả quy trình lấy đất; đoạn (5) hướng dẫn kỹ thuật nung gốm lộ thiên.",
            "Đoạn (4) ca ngợi hiệu quả của đồ nhựa công nghiệp; đoạn (5) đề nghị chấm dứt nghề làm gốm thủ công.",
            "Đoạn (4) chỉ ra các thách thức đe dọa làng nghề; đoạn (5) trình bày những giải pháp sáng tạo mẫu mã và gắn với du lịch để thích ứng."
          ],
          "answer": 3,
          "explanation": "Đoạn (4) nêu 3 khó khăn lớn (cạnh tranh đồ công nghiệp, khan hiếm đất sét, thiếu nghệ nhân trẻ); đoạn (5) đưa ra hướng đi bảo tồn gắn với sản phẩm mỹ nghệ và trải nghiệm du lịch."
        },
        {
          "id": "VACT27-P12-025",
          "number": 25,
          "difficulty": 2,
          "prompt": "Nhan đề nào sau đây khái quát phù hợp nhất toàn bộ nội dung văn bản?",
          "options": [
            "Lịch sử hình thành các dòng sông lớn ở khu vực duyên hải Nam Trung Bộ.",
            "Quy trình sản xuất men hóa học trong các làng nghề gốm Việt Nam.",
            "Gốm Bàu Trúc: Kỹ thuật chế tác độc đáo của người Chăm và hành trình giữ lửa di sản.",
            "So sánh chất lượng giữa đồ gia dụng bằng nhựa và gốm công nghiệp hiện đại."
          ],
          "answer": 2,
          "explanation": "Văn bản giới thiệu lịch sử, danh hiệu UNESCO, nét độc đáo trong tạo hình không bàn xoay và nung lộ thiên của gốm Bàu Trúc, cùng thách thức và nỗ lực bảo tồn hiện nay."
        }
      ]
    },
    {
      "unitId": "P12-U-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản nghị luận",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-2'><strong>(1)</strong> Chưa bao giờ trong lịch sử nhân loại, con đường đi tới một câu trả lời lại ngắn như hôm nay. Chỉ cần gõ vài dòng yêu cầu vào các công cụ trí tuệ nhân tạo (AI), học sinh và sinh viên có thể nhận ngay một bài luận trôi chảy, một đoạn mã hoàn chỉnh hay lời giải chi tiết cho bài toán khó chỉ trong vài giây. Sự tiện lợi ấy mở ra cơ hội học tập vô giá, nhưng đồng thời cũng đặt ra một cám dỗ tinh vi: thói quen nhảy thẳng đến đáp án mà bỏ qua toàn bộ quá trình vật lộn suy nghĩ.</p><p class='mb-2'><strong>(2)</strong> Trong học tập, sự “chật vật” khi tự xoay xở trước một đề bài khó không phải là dấu hiệu của sự kém cỏi, mà chính là lúc não bộ đang rèn luyện cơ bắp tư duy. Giống như việc nâng tạ trong phòng tập: nếu bạn nhờ một cỗ máy nâng hộ thanh tạ suốt buổi, công việc quả thực được hoàn thành rất nhanh và nhẹ nhàng, nhưng cơ bắp của chính bạn sẽ chẳng hề khỏe thêm chút nào. Tri thức vay mượn mà không đi qua tự nghiền ngẫm cũng vậy — nó tạo ra cảm giác thành thạo giả tạo và nhanh chóng bay biến ngay khi rời khỏi màn hình.</p><p class='mb-2'><strong>(3)</strong> Thực tế, ranh giới giữa người làm chủ công nghệ và người bị lệ thuộc vào công nghệ không nằm ở việc có sử dụng AI hay không, mà nằm ở <em>cách đặt câu hỏi và thời điểm sử dụng</em>. Nếu ta tự phác thảo lập luận, tự giải bài đến khi thực sự bí hướng rồi mới nhờ AI gợi mở từng bước, phản biện lỗ hổng hoặc kiểm tra lại tư duy của mình, công cụ ấy trở thành một người gia sư xuất sắc. Ngược lại, nếu giao phó toàn bộ khâu nghĩ cho máy móc, ta đang tự tước đi năng lực quý giá nhất của con người: khả năng phán đoán độc lập.</p><p><strong>(4)</strong> Tương lai không thuộc về những người thuộc lòng nhiều thông tin hơn máy tính, càng không thuộc về những người chỉ biết sao chép sản phẩm do máy tạo ra. Tương lai thuộc về những người biết kết hợp tốc độ của công nghệ với chiều sâu suy tư bền bỉ của trí tuệ con người.</p>",
      "questions": [
        {
          "id": "VACT27-P12-026",
          "number": 26,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), nguy cơ tiềm ẩn nào đi kèm với sự tiện lợi của các công cụ trí tuệ nhân tạo trong học tập?",
          "options": [
            "Thói quen nhảy thẳng tới đáp án sẵn có và bỏ qua quá trình tự suy nghĩ, vật lộn với vấn đề.",
            "Các công cụ trí tuệ nhân tạo mất quá nhiều giờ mới trả về được một câu trả lời.",
            "Học sinh không còn được phép sử dụng sách giáo khoa truyền thống trong lớp học.",
            "Chi phí sử dụng công nghệ làm giảm hoàn toàn nhu cầu viết luận ở bậc đại học."
          ],
          "answer": 0,
          "explanation": "Đoạn (1) chỉ rõ 'cám dỗ tinh vi' của sự tiện lợi từ AI là thói quen nhảy thẳng đến đáp án, bỏ qua quá trình tự suy nghĩ."
        },
        {
          "id": "VACT27-P12-027",
          "number": 27,
          "difficulty": 2,
          "prompt": "Tác giả đưa ra ví dụ <em>“nhờ một cỗ máy nâng hộ thanh tạ trong phòng tập”</em> ở đoạn (2) nhằm làm sáng tỏ luận điểm nào?",
          "options": [
            "Học sinh nên dành nhiều thời gian tập thể hình hơn là học trên máy tính.",
            "Việc giải bài tập khó gây hại cho sức khỏe thể chất giống như nâng tạ quá nặng.",
            "Máy móc hiện đại có sức nâng vượt trội hơn hẳn thể lực của con người.",
            "Nếu để công cụ làm thay toàn bộ quá trình tư duy, bài tập có thể xong nhanh nhưng năng lực trí tuệ của người học sẽ không hề phát triển."
          ],
          "answer": 3,
          "explanation": "Hình ảnh so sánh này minh họa trực quan nghịch lý của sự ỷ lại: máy làm hộ giúp hoàn thành sản phẩm rất nhanh, nhưng người học mất đi chính quá trình rèn luyện 'cơ bắp tư duy'."
        },
        {
          "id": "VACT27-P12-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Theo đoạn (3), cách sử dụng AI nào giúp biến công cụ này thành “một người gia sư xuất sắc”?",
          "options": [
            "Sao chép nguyên văn toàn bộ câu trả lời của AI ngay từ bước đầu tiên để tiết kiệm thời gian.",
            "Tuyệt đối cấm sử dụng mọi phần mềm trí tuệ nhân tạo trong suốt quá trình đi học.",
            "Tự suy nghĩ, phác thảo lập luận trước rồi mới nhờ AI gợi mở từng bước, phản biện lỗ hổng hoặc kiểm tra lại tư duy.",
            "Chỉ dùng AI để tìm đáp án trắc nghiệm mà không cần đọc lời giải thích."
          ],
          "answer": 2,
          "explanation": "Đoạn (3) nêu rõ: người làm chủ công nghệ là người tự phác thảo, tự giải trước rồi dùng AI để gợi mở, phản biện và kiểm tra tư duy của bản thân."
        },
        {
          "id": "VACT27-P12-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Cụm từ <strong>“cảm giác thành thạo giả tạo”</strong> ở cuối đoạn (2) dùng để chỉ hiện tượng nào?",
          "options": [
            "Khả năng ghi nhớ thông tin chính xác tuyệt đối của các hệ thống máy tính.",
            "Sự tự tin có cơ sở của những sinh viên đã tự nghiền ngẫm bài học nhiều lần.",
            "Ảo tưởng rằng mình đã hiểu rõ kiến thức sau khi đọc lời giải có sẵn, nhưng thực chất không thể tự vận dụng khi không có máy hỗ trợ.",
            "Nỗi lo lắng quá mức của học sinh mỗi khi bước vào phòng thi."
          ],
          "answer": 2,
          "explanation": "Tri thức vay mượn không qua tự nghiền ngẫm dễ khiến người học tưởng mình đã nắm chắc, nhưng sẽ 'nhanh chóng bay biến ngay khi rời khỏi màn hình'."
        },
        {
          "id": "VACT27-P12-030",
          "number": 30,
          "difficulty": 2,
          "prompt": "Thái độ chung của tác giả đối với trí tuệ nhân tạo trong toàn bộ văn bản là gì?",
          "options": [
            "Ca ngợi một chiều, khuyên người học nên giao phó toàn bộ việc học cho AI.",
            "Bài xích cực đoan, cho rằng AI là nguyên nhân duy nhất phá hủy nền giáo dục.",
            "Thờ ơ, cho rằng AI không có tác động nào đến cách học của thế hệ trẻ.",
            "Khách quan, tỉnh táo: ghi nhận giá trị hỗ trợ to lớn của AI nhưng nhấn mạnh phải sử dụng chủ động để bảo vệ năng lực tư duy độc lập."
          ],
          "answer": 3,
          "explanation": "Tác giả thừa nhận AI 'mở ra cơ hội học tập vô giá' và có thể là 'gia sư xuất sắc', nhưng cảnh báo lối ỷ lại và kêu gọi kết hợp tốc độ công nghệ với chiều sâu suy tư của con người."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Verb Tenses & Sequence",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-031",
          "number": 31,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The researchers ______ water samples from the estuary for nearly six months before they finally identified the source of contamination.",
          "options": [
            "had been collecting",
            "have been collecting",
            "are collecting",
            "will collect"
          ],
          "answer": 0,
          "explanation": "Thì quá khứ hoàn thành tiếp diễn ('had been collecting') diễn tả một hành động kéo dài liên tục ('for nearly six months') trước một mốc/hành động khác trong quá khứ ('before they finally identified')."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Phrasal Verbs",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-032",
          "number": 32,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>After hours of brainstorming, the robotics club finally came ______ a lightweight wheel design that could climb uneven stairs.",
          "options": [
            "up with",
            "down with",
            "across to",
            "out of"
          ],
          "answer": 0,
          "explanation": "Cụm động từ 'come up with' nghĩa là nghĩ ra, đề xuất ra (một ý tưởng, thiết kế, giải pháp). 'come down with' là mắc bệnh nhẹ."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Quantifiers & Determiners",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Two bridge designs were presented to the city council, but ______ of them met the strict earthquake safety requirements.",
          "options": [
            "neither",
            "none",
            "every",
            "either"
          ],
          "answer": 0,
          "explanation": "Với đúng hai đối tượng ('Two bridge designs') và mang nghĩa phủ định ('but...'), dùng 'neither of them' (không cái nào trong cả hai). 'none' dùng cho từ 3 đối tượng trở lên; 'either' mang nghĩa khẳng định một trong hai."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Comparisons",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Among all the archaeological discoveries made in the valley, the bronze drum is by far ______.",
          "options": [
            "the most remarkable",
            "more remarkable",
            "as remarkable as",
            "the more remarkable"
          ],
          "answer": 0,
          "explanation": "Cụm nhấn mạnh 'by far' cùng phạm vi từ ba đối tượng trở lên ('Among all...') luôn đi với dạng so sánh bậc nhất → 'the most remarkable'."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Word Formation",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-035",
          "number": 35,
          "difficulty": 1,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Before launching the satellite, engineers conducted dozens of stress tests to verify the ______ of its communication system.",
          "options": [
            "rely",
            "reliable",
            "reliably",
            "reliability"
          ],
          "answer": 3,
          "explanation": "Giữa mạo từ xác định 'the' và giới từ 'of' cần một danh từ → 'reliability' (độ tin cậy)."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Subject-Verb Agreement",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br><u>Each</u> (A) of the newly published <u>textbooks</u> (B) <u>contain</u> (C) interactive exercises <u>for</u> (D) independent study.",
          "options": [
            "(A) Each",
            "(B) textbooks",
            "(C) contain",
            "(D) for"
          ],
          "answer": 2,
          "explanation": "Chủ ngữ chính là 'Each of + N số nhiều' luôn đi với động từ chia ở ngôi thứ ba số ít → phải sửa 'contain' thành 'contains'."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Conjunctions & Prepositions",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br><u>Despite of</u> (A) the heavy fog along the mountain pass, the rescue convoy <u>reached</u> (B) the isolated village <u>safely</u> (C) before <u>midnight</u> (D).",
          "options": [
            "(A) Despite of",
            "(B) reached",
            "(C) safely",
            "(D) midnight"
          ],
          "answer": 0,
          "explanation": "Không bao giờ dùng 'Despite of' trong tiếng Anh chuẩn → phải dùng 'Despite' hoặc 'In spite of'."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Verb Forms & Modifiers",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-038",
          "number": 38,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The museum curator <u>suggested</u> (A) <u>to install</u> (B) softer LED lights <u>to prevent</u> (C) ancient silk paintings from <u>fading</u> (D).",
          "options": [
            "(A) suggested",
            "(B) to install",
            "(C) to prevent",
            "(D) fading"
          ],
          "answer": 1,
          "explanation": "Động từ 'suggest' đi trực tiếp với danh động từ (V-ing), không đi với 'to V' → phải sửa 'to install' thành 'installing'."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Relative Clauses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-039",
          "number": 39,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The coastal town <u>which</u> (A) my grandparents <u>grew up</u> (B) has transformed <u>into</u> (C) a bustling port <u>city</u> (D).",
          "options": [
            "(A) which",
            "(B) grew up",
            "(C) into",
            "(D) city"
          ],
          "answer": 0,
          "explanation": "Động từ 'grew up' không có giới từ 'in' đi kèm ở phía sau nên cần trạng từ quan hệ chỉ nơi chốn → phải sửa 'which' thành 'where' (hoặc 'in which')."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Uncountable Nouns",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>All the new laboratory <u>equipments</u> (A) <u>must be</u> (B) calibrated carefully <u>before</u> (C) the chemistry competition <u>begins</u> (D).",
          "options": [
            "(A) equipments",
            "(B) must be",
            "(C) before",
            "(D) begins"
          ],
          "answer": 0,
          "explanation": "'equipment' (thiết bị) là danh từ không đếm được trong tiếng Anh nên không thêm '-s' → phải sửa 'equipments' thành 'equipment'."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Modals in the Past",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-041",
          "number": 41,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>We printed twenty extra copies of the handout, although it turned out that only ten people attended the workshop.</em>",
          "options": [
            "We shouldn't print any handouts for the workshop next week.",
            "We needn't have printed twenty extra copies of the handout, as only ten people attended the workshop.",
            "We weren't allowed to print extra copies of the handout for the ten attendees.",
            "We must have printed twenty extra copies so that ten people could attend the workshop."
          ],
          "answer": 1,
          "explanation": "'needn't have + V3/ed' diễn tả một việc đã làm trong quá khứ nhưng hóa ra là không cần thiết — khớp chính xác với ý câu gốc."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Inversion",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-042",
          "number": 42,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The audience did not realize how complex the musical piece was until the pianist finished the final movement.</em>",
          "options": [
            "Not until the pianist finished the final movement the audience realized how complex the musical piece was.",
            "Had the pianist finished the final movement, the audience would not have realized its complexity.",
            "Only when the pianist began playing did the audience realize the piece was simple.",
            "Not until the pianist finished the final movement did the audience realize how complex the musical piece was."
          ],
          "answer": 3,
          "explanation": "Cấu trúc đảo ngữ 'Not until + mệnh đề thời gian + trợ động từ (did) + S + V nguyên mẫu' dùng để nhấn mạnh mốc thời điểm hành động mới diễn ra."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Wishes & Regrets",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Hoa regrets not backing up her thesis draft before her old hard drive failed.</em>",
          "options": [
            "Hoa regrets backing up her thesis draft onto her old hard drive.",
            "If Hoa's hard drive had failed, she would not have backed up her thesis draft.",
            "Hoa wishes she backed up her thesis draft whenever her hard drive fails.",
            "Hoa wishes she had backed up her thesis draft before her old hard drive failed."
          ],
          "answer": 3,
          "explanation": "Hối tiếc về việc đã không làm trong quá khứ ('regrets not + V-ing') được viết lại bằng câu ước quá khứ: 'S + wish(es) + S + had + V3/ed'."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Time & Duration",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-044",
          "number": 44,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The last time our astronomy club observed a total lunar eclipse together was three years ago.</em>",
          "options": [
            "Our astronomy club has been observing a total lunar eclipse continuously for three years.",
            "Our astronomy club has not observed a total lunar eclipse together for three years.",
            "Our astronomy club will observe its first total lunar eclipse in three years.",
            "Our astronomy club observed a total lunar eclipse together every month for three years."
          ],
          "answer": 1,
          "explanation": "'The last time + S + V(quá khứ đơn) + was + khoảng thời gian + ago' tương đương trực tiếp với 'S + have/has not + V3/ed + for + khoảng thời gian'."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>“Thank you so much for guiding our class through the science museum,” the teacher said to the volunteer.</em>",
          "options": [
            "The teacher apologized to the volunteer for guiding the class through the museum.",
            "The teacher reminded the volunteer to guide her class through the science museum.",
            "The volunteer thanked the teacher for visiting the science museum alone.",
            "The teacher thanked the volunteer for guiding her class through the science museum."
          ],
          "answer": 3,
          "explanation": "Lời cảm ơn trực tiếp chuyển sang gián tiếp bằng cấu trúc 'thank sb for + V-ing' → 'thanked the volunteer for guiding...'."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Biomimicry in Engineering",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> Long before human engineers drew blueprints, living organisms had spent billions of years refining solutions to survive extreme heat, fluid resistance, and structural stress. Biomimicry—the practice of learning from and emulating nature’s time-tested strategies—is now transforming how architects and industrial designers solve modern problems using far less energy and raw material.</p><p class='mb-2'><strong>[2]</strong> One celebrated architectural example stands in Harare, Zimbabwe. The Eastgate Centre, a sprawling office and shopping complex, operates with virtually no conventional air conditioning despite scorching daytime temperatures. Architect Mick Pearce modeled the building’s ventilation after the earthen mounds built by African termites. Rather than relying on heavy mechanical chillers, the complex uses thick concrete masonry to absorb heat during the day and draws cool night air through a network of vertical vents, cutting energy use by roughly 35 percent compared with comparable buildings.</p><p class='mb-2'><strong>[3]</strong> High-speed rail engineering also owes a breakthrough to wildlife observation. Early versions of Japan’s Shinkansen bullet trains generated thunderous sonic booms whenever they exited narrow mountain tunnels at 300 kilometers per hour, disturbing nearby neighborhoods. Chief engineer Eiji Nakatsu, an avid birdwatcher, noticed how kingfishers dive from air into much denser water with barely a splash thanks to their long, wedge-shaped beaks. Redesigning the train’s blunt nose into a streamlined kingfisher-like profile eliminated the tunnel boom, reduced electricity consumption by 15 percent, and increased cruising speed.</p><p><strong>[4]</strong> Still, experts caution that copying nature’s surface appearance alone rarely works. Effective biomimicry requires understanding the underlying physical principles—such as pressure gradients or heat exchange—and translating them carefully into durable human materials. When applied with scientific rigor, nature becomes not merely a museum to admire, but a practical laboratory for sustainable design.</p>",
      "questions": [
        {
          "id": "VACT27-P12-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the passage mainly about?",
          "options": [
            "How conventional air conditioning systems replaced natural ventilation worldwide.",
            "How engineers and architects study biological mechanisms to create more efficient, sustainable designs.",
            "Why African termites are becoming a threat to modern concrete office buildings.",
            "The history of birdwatching clubs among Japanese railway engineers."
          ],
          "answer": 1,
          "explanation": "Toàn bài giới thiệu khái niệm phóng sinh học (biomimicry), phân tích hai ví dụ tiêu biểu (tòa nhà Eastgate học từ tổ mối và tàu Shinkansen học từ mỏ chim bói cá) và nêu nguyên tắc cốt lõi để ứng dụng hiệu quả."
        },
        {
          "id": "VACT27-P12-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "In paragraph 1, the word <strong>emulating</strong> is closest in meaning to ______.",
          "options": [
            "imitating effectively",
            "destroying gradually",
            "ignoring completely",
            "measuring randomly"
          ],
          "answer": 0,
          "explanation": "'learning from and emulating nature's time-tested strategies' nghĩa là học hỏi và mô phỏng, noi theo một cách hiệu quả các cơ chế đã được tự nhiên kiểm chứng."
        },
        {
          "id": "VACT27-P12-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "According to paragraph 2, how does the Eastgate Centre stay cool without conventional air conditioning?",
          "options": [
            "By running underground mechanical chillers powered by solar panels.",
            "By absorbing daytime heat in thick concrete masonry and circulating cool night air through vertical vents.",
            "By keeping all offices closed during scorching daytime hours.",
            "By covering its entire exterior roof with living termite colonies."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 giải thích tòa nhà dùng khối bê tông dày để hấp thụ nhiệt ban ngày và dẫn khí mát ban đêm qua hệ thống ống thông gió thẳng đứng, giúp giảm ~35% năng lượng."
        },
        {
          "id": "VACT27-P12-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "What problem did the kingfisher-inspired nose design solve for Japan's Shinkansen bullet trains?",
          "options": [
            "Loud sonic booms produced when trains exited narrow tunnels at high speed.",
            "Overheating of passenger seats during summer journeys.",
            "Frequent derailments caused by heavy rain along mountain tracks.",
            "Difficulty spotting birds flying across railway bridges."
          ],
          "answer": 0,
          "explanation": "Đoạn 3 nêu rõ các tàu Shinkansen đời đầu tạo tiếng nổ siêu thanh ầm ĩ khi thoát khỏi đường hầm hẹp; thiết kế mũi tàu mô phỏng mỏ chim bói cá đã triệt tiêu tiếng nổ này."
        },
        {
          "id": "VACT27-P12-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "According to paragraph 3, which of the following was an additional benefit of redesigning the Shinkansen's nose?",
          "options": [
            "A 35 percent drop in ticket prices for commuters.",
            "The ability to travel underwater without splashing.",
            "Shorter tunnel construction times across Japan.",
            "Lower electricity consumption and higher cruising speed."
          ],
          "answer": 3,
          "explanation": "Ngoài triệt tiêu tiếng nổ đường hầm, mũi tàu mới còn giảm 15% điện năng tiêu thụ và tăng tốc độ hành trình ('reduced electricity consumption by 15 percent, and increased cruising speed')."
        },
        {
          "id": "VACT27-P12-051",
          "number": 51,
          "difficulty": 1,
          "prompt": "In paragraph 4, what does the word <strong>them</strong> refer to?",
          "options": [
            "underlying physical principles",
            "human materials",
            "museums",
            "experts"
          ],
          "answer": 0,
          "explanation": "Câu văn nói: 'understanding the underlying physical principles... and translating them carefully into durable human materials' → 'them' chỉ 'underlying physical principles'."
        },
        {
          "id": "VACT27-P12-052",
          "number": 52,
          "difficulty": 2,
          "prompt": "What warning do experts offer in paragraph 4?",
          "options": [
            "Natural materials are always more durable than human-made concrete and steel.",
            "Scientists have already discovered every useful mechanism in the natural world.",
            "Simply imitating how an organism looks on the outside is usually insufficient without grasping its underlying physics.",
            "Biomimicry should only be applied to museum architecture rather than transportation."
          ],
          "answer": 2,
          "explanation": "Đoạn 4 cảnh báo việc chỉ sao chép hình dáng bề ngoài của sinh vật hiếm khi hiệu quả; cần hiểu sâu nguyên lý vật lí ẩn sau và chuyển hóa khoa học vào vật liệu bền vững."
        }
      ]
    },
    {
      "unitId": "P12-U-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Deep-Sea Hydrothermal Vents",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Until the late 1970s, biologists assumed that all complex life on Earth depended ultimately on sunlight and photosynthesis. That assumption was overturned in 1977 when oceanographers aboard the deep-sea submersible <em>Alvin</em> explored the Galápagos Rift, more than two and a half kilometers below the Pacific surface. In pitch darkness and crushing pressure, they discovered chimneys of superheated, mineral-rich water—known as hydrothermal vents—surrounded by dense colonies of giant tube worms, pale crabs, and blind shrimp.</p><p class='mb-2'><strong>[2]</strong> Hydrothermal vents form along volcanic mid-ocean ridges where tectonic plates pull apart. Cold seawater seeps down through cracks in the oceanic crust, gets heated to temperatures exceeding 350°C near underground magma chambers, and dissolves metals and sulfur compounds from surrounding rock. Because this buoyant fluid cannot boil under extreme deep-ocean pressure, it rockets back up into freezing bottom water, instantly precipitating dark mineral plumes that build towering “black smoker” chimneys.</p><p class='mb-2'><strong>[3]</strong> Without a single ray of sunlight, the entire vent ecosystem runs on chemosynthesis rather than photosynthesis. Specialized bacteria oxidize hydrogen sulfide—a gas toxic to most surface creatures—to convert carbon dioxide into organic nutrients. Giant tube worms, which lack mouths and digestive tracts altogether, house billions of these microbes inside a specialized internal organ, supplying them with oxygen and sulfide in exchange for food.</p><p class='mb-2'><strong>[4]</strong> Beyond rewriting marine biology, hydrothermal vents transformed the search for extraterrestrial life. Planetary scientists now look closely at icy moons such as Jupiter’s Europa and Saturn’s Enceladus, both of which harbor vast liquid oceans beneath frozen shells. If rocky cores on those moons generate hydrothermal activity similar to Earth’s, chemosynthetic microbes could theoretically survive miles away from solar energy.</p><p class='mb-2'><strong>[5]</strong> Ironically, the same mineral-rich chimneys that fascinated scientists have attracted commercial interest. Polymetallic sulfide deposits around inactive and active vents contain high concentrations of copper, zinc, cobalt, and gold—metals sought for electric vehicle batteries and electronics. Deep-sea mining companies argue that harvesting ocean-floor deposits could reduce deforestation linked to land-based mines.</p><p><strong>[6]</strong> Marine ecologists, however, urge extreme caution. Many vent species exist nowhere else on Earth and grow very slowly, while sediment plumes stirred up by heavy seabed machinery could smother surrounding deep-sea habitats for decades. Deciding whether to mine or protect these underwater oases remains one of the most urgent environmental debates of the twenty-first century.</p>",
      "questions": [
        {
          "id": "VACT27-P12-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "What would be the most suitable title for the passage?",
          "options": [
            "The Complete History of Electric Vehicle Battery Manufacturing",
            "Why Tube Worms Cannot Survive Near Underwater Volcanoes",
            "Deep-Sea Hydrothermal Vents: Sunlight-Free Ecosystems, Astrobiology, and Mining Debates",
            "How Submersible Alvin Discovered Sunlight at the Bottom of the Pacific"
          ],
          "answer": 2,
          "explanation": "Bài đọc trình bày phát hiện miệng phun thủy nhiệt không cần ánh sáng (đoạn 1–3), ý nghĩa với sinh học vũ trụ (đoạn 4) và tranh cãi khai thác khoáng sản đáy biển (đoạn 5–6)."
        },
        {
          "id": "VACT27-P12-054",
          "number": 54,
          "difficulty": 1,
          "prompt": "What long-held biological belief was challenged by the 1977 Galápagos Rift expedition?",
          "options": [
            "The belief that seawater becomes warmer near the ocean surface.",
            "The assumption that all complex life on Earth ultimately relies on sunlight and photosynthesis.",
            "The idea that volcanic ridges exist beneath the Pacific Ocean.",
            "The theory that crabs and shrimp live exclusively in freshwater lakes."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu rõ giả định lâu đời rằng mọi sinh vật phức tạp trên Trái Đất đều phụ thuộc vào ánh sáng mặt trời và quang hợp đã bị đảo ngược hoàn toàn năm 1977."
        },
        {
          "id": "VACT27-P12-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "According to paragraph 2, why does the superheated vent water not boil even at temperatures above 350°C?",
          "options": [
            "Because the extreme pressure of the deep ocean prevents it from boiling.",
            "Because dissolved copper and gold lower its temperature instantly.",
            "Because tectonic plates seal off the magma chambers completely.",
            "Because ocean water contains too much hydrogen sulfide to form bubbles."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 giải thích rõ: 'Because this buoyant fluid cannot boil under extreme deep-ocean pressure...' (áp suất cực lớn ở đáy đại dương ngăn nước sôi dù trên 350°C)."
        },
        {
          "id": "VACT27-P12-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "How do giant tube worms obtain nourishment despite having no mouths or digestive tracts?",
          "options": [
            "By hunting blind shrimp and crabs near inactive chimneys.",
            "By absorbing sunlight directly through their pale outer shells.",
            "By hosting chemosynthetic bacteria inside their bodies that convert chemicals into organic nutrients.",
            "By swimming to the ocean surface at night to feed on plankton."
          ],
          "answer": 2,
          "explanation": "Đoạn 3 mô tả giun ống khổng lồ nuôi hàng tỉ vi khuẩn hóa tổng hợp trong cơ quan chuyên biệt, cung cấp oxy và sulfide cho vi khuẩn để đổi lấy chất dinh dưỡng hữu cơ."
        },
        {
          "id": "VACT27-P12-057",
          "number": 57,
          "difficulty": 1,
          "prompt": "In paragraph 3, the word <strong>them</strong> refers to ______.",
          "options": [
            "digestive tracts",
            "surface creatures",
            "giant tube worms",
            "specialized microbes (bacteria)"
          ],
          "answer": 3,
          "explanation": "Câu văn nêu giun ống chứa hàng tỉ vi khuẩn ('these microbes') và cung cấp oxy cùng sulfide cho chúng ('supplying them with oxygen and sulfide') để đổi lấy thức ăn."
        },
        {
          "id": "VACT27-P12-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "Why do planetary scientists find Europa and Enceladus especially promising in paragraph 4?",
          "options": [
            "Deep-sea submersibles have already collected giant tube worms from Enceladus.",
            "They contain commercial mines of cobalt and zinc needed on Earth.",
            "Their icy surfaces receive stronger sunlight than Earth's equatorial oceans.",
            "They have subsurface liquid oceans where hydrothermal activity could potentially support chemosynthetic life without sunlight."
          ],
          "answer": 3,
          "explanation": "Đoạn 4 giải thích Europa và Enceladus có đại dương nước lỏng bên dưới lớp vỏ băng; nếu lõi đá tạo hoạt động thủy nhiệt thì vi sinh vật hóa tổng hợp hoàn toàn có thể tồn tại mà không cần ánh nắng."
        },
        {
          "id": "VACT27-P12-059",
          "number": 59,
          "difficulty": 2,
          "prompt": "In paragraph 6, the word <strong>smother</strong> is closest in meaning to ______.",
          "options": [
            "accelerate rapidly",
            "illuminate brightly",
            "restore naturally",
            "suffocate and cover heavily"
          ],
          "answer": 3,
          "explanation": "Các đám mây trầm tích bị máy móc đáy biển khuấy tung lên có thể 'smother' = vùi lấp, làm ngạt thở hệ sinh thái đáy biển xung quanh trong nhiều thập kỷ."
        },
        {
          "id": "VACT27-P12-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "Which statement best captures the contrast between paragraphs 5 and 6?",
          "options": [
            "Paragraph 5 presents economic and land-conservation arguments for deep-sea mining, whereas paragraph 6 highlights severe ecological risks to rare, slow-growing vent habitats.",
            "Both paragraphs argue that deep-sea ecosystems recover within a few weeks after heavy machinery passes.",
            "Paragraph 5 explains how chemosynthesis works, whereas paragraph 6 describes the voyage of submersible Alvin.",
            "Paragraph 5 opposes all forms of metal extraction, whereas paragraph 6 supports immediate commercial mining around active chimneys."
          ],
          "answer": 0,
          "explanation": "Đoạn 5 nêu góc nhìn kinh tế và lập luận giảm phá rừng của các công ty khai khoáng đáy biển; đoạn 6 đối lập lại bằng cảnh báo sinh thái nghiêm trọng của các nhà hải dương học về loài đặc hữu và đám mây trầm tích."
        }
      ]
    },
    {
      "unitId": "P12-U-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Đại số & Hình học thực tế - Tối ưu thể tích",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-061",
          "number": 61,
          "difficulty": 2,
          "prompt": "Từ một tấm bìa cứng hình vuông cạnh 24 cm, người ta cắt bỏ ở bốn góc bốn hình vuông nhỏ bằng nhau có cạnh x (cm) rồi gấp phần còn lại thành một chiếc hộp chữ nhật không nắp. Thể tích lớn nhất của chiếc hộp tạo thành bằng:",
          "options": [
            "768 cm<sup>3</sup>.",
            "1.024 cm<sup>3</sup>.",
            "1.152 cm<sup>3</sup>.",
            "1.296 cm<sup>3</sup>."
          ],
          "answer": 1,
          "explanation": "Điều kiện 0 < x < 12. Đáy hộp là hình vuông cạnh 24 − 2x và chiều cao là x ⇒ V(x) = x(24 − 2x)<sup>2</sup>. Đạo hàm V'(x) = (24 − 2x)(24 − 6x) = 0 ⇔ x = 4 cm (nhận). Khi đó V<sub>max</sub> = 4 × (24 − 8)<sup>2</sup> = 4 × 256 = 1.024 cm<sup>3</sup>."
        }
      ]
    },
    {
      "unitId": "P12-U-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình bậc hai chứa tham số",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Cho phương trình x<sup>2</sup> − (2m + 1)x + m<sup>2</sup> + m − 6 = 0 (với m là tham số thực). Tổng tất cả các giá trị thực của m để phương trình có hai nghiệm phân biệt x<sub>1</sub>, x<sub>2</sub> thỏa mãn x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> = 37 bằng:",
          "options": [
            "−1.",
            "1.",
            "3.",
            "−4."
          ],
          "answer": 0,
          "explanation": "Ta có Δ = (2m + 1)<sup>2</sup> − 4(m<sup>2</sup> + m − 6) = 25 > 0 với mọi m ∈ ℝ ⇒ phương trình luôn có 2 nghiệm phân biệt là x<sub>1</sub> = m + 3 và x<sub>2</sub> = m − 2. Điều kiện bài toán: (m + 3)<sup>2</sup> + (m − 2)<sup>2</sup> = 37 ⇔ 2m<sup>2</sup> + 2m − 24 = 0 ⇔ m<sup>2</sup> + m − 12 = 0 ⇔ m = 3 hoặc m = −4. Tổng hai giá trị của m là 3 + (−4) = −1."
        }
      ]
    },
    {
      "unitId": "P12-U-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Bài toán tài chính - Vay trả góp định kỳ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-063",
          "number": 63,
          "difficulty": 3,
          "prompt": "Anh Nam vay ngân hàng 100 triệu đồng theo hình thức trả góp với lãi suất 1%/tháng (tính trên dư nợ còn lại) và cam kết trả đều một số tiền cố định M vào cuối mỗi tháng để hết nợ sau đúng 12 tháng. Biết công thức M = [P·r·(1 + r)<sup>n</sup>] / [(1 + r)<sup>n</sup> − 1], số tiền M anh Nam cần trả mỗi tháng gần nhất với giá trị nào?",
          "options": [
            "8.685.000 đồng.",
            "8.885.000 đồng.",
            "9.120.000 đồng.",
            "9.333.000 đồng."
          ],
          "answer": 1,
          "explanation": "Thay P = 100.000.000, r = 0,01 và n = 12 vào công thức: (1,01)<sup>12</sup> ≈ 1,126825 ⇒ M = (100.000.000 × 0,01 × 1,126825) / (1,126825 − 1) ≈ 8.884.879 đồng (gần nhất với 8.885.000 đồng)."
        }
      ]
    },
    {
      "unitId": "P12-U-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Bất phương trình Logarit",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-064",
          "number": 64,
          "difficulty": 2,
          "prompt": "Số nghiệm nguyên của bất phương trình log<sub>2</sub>(x<sup>2</sup> − 4x + 3) ≤ 3 là:",
          "options": [
            "3.",
            "4.",
            "5.",
            "7."
          ],
          "answer": 1,
          "explanation": "Điều kiện xác định: x<sup>2</sup> − 4x + 3 > 0 ⇔ x < 1 hoặc x > 3. Bất phương trình tương đương x<sup>2</sup> − 4x + 3 ≤ 2<sup>3</sup> = 8 ⇔ x<sup>2</sup> − 4x − 5 ≤ 0 ⇔ −1 ≤ x ≤ 5. Kết hợp điều kiện, các nghiệm nguyên là x ∈ {−1; 0; 4; 5}, gồm đúng 4 nghiệm."
        }
      ]
    },
    {
      "unitId": "P12-U-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Ma trận kề & Chu trình Euler",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-065",
          "number": 65,
          "difficulty": 2,
          "prompt": "Cho đồ thị vô hướng liên thông mô tả mạng lưới đường bay thẳng hai chiều giữa 5 sân bay A, B, C, D, E qua ma trận kề sau:<div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Ma trận kề biểu diễn các tuyến đường bay hai chiều giữa 5 sân bay A, B, C, D, E (1 = có đường bay thẳng, 0 = không có)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Sân bay</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">A</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">B</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">C</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">D</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">E</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">A</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">B</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">C</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">D</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">E</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr></tbody></table></div></div>Nhận định nào sau đây là <strong>đúng</strong> về mạng lưới đường bay trên?",
          "options": [
            "Đồ thị có 6 cạnh, mọi đỉnh đều có bậc chẵn nên tồn tại chu trình Euler.",
            "Đồ thị có 6 cạnh và có đúng 2 đỉnh bậc lẻ nên chỉ có đường đi Euler.",
            "Đồ thị có 12 cạnh và không tồn tại chu trình Euler.",
            "Đỉnh B có bậc bằng 3 và là đỉnh bậc cao nhất của đồ thị."
          ],
          "answer": 0,
          "explanation": "Tính tổng từng hàng để tìm bậc các đỉnh: deg(A) = 2, deg(B) = 4, deg(C) = 2, deg(D) = 2, deg(E) = 2. Tổng bậc là 12 ⇒ số cạnh là 12 : 2 = 6. Vì đồ thị liên thông và tất cả các đỉnh đều có bậc chẵn nên đồ thị tồn tại chu trình Euler."
        }
      ]
    },
    {
      "unitId": "P12-U-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Cây khung nhỏ nhất",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-066",
          "number": 66,
          "difficulty": 3,
          "prompt": "Một xã muốn lắp đường ống cấp nước nối liên thông 6 thôn A, B, C, D, E, F. Chi phí xây dựng (trăm triệu đồng) cho các tuyến ống nối trực tiếp khả thi là: AB = 7, AC = 4, BC = 5, BD = 8, CD = 6, CE = 9, DE = 3, DF = 7, EF = 5. Tổng chi phí nhỏ nhất (trăm triệu đồng) để nối liên thông cả 6 thôn bằng:",
          "options": [
            "21.",
            "23.",
            "25.",
            "26."
          ],
          "answer": 1,
          "explanation": "Áp dụng thuật toán Kruskal chọn 6 − 1 = 5 cạnh trọng số nhỏ nhất không tạo chu trình: DE (3), AC (4), BC (5), EF (5) và CD (6). Tổng chi phí tối thiểu = 3 + 4 + 5 + 5 + 6 = 23 trăm triệu đồng."
        }
      ]
    },
    {
      "unitId": "P12-U-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình lượng giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-067",
          "number": 67,
          "difficulty": 2,
          "prompt": "Tổng tất cả các nghiệm của phương trình 2sin<sup>2</sup>x − 3sin x + 1 = 0 trên đoạn [0; 2π] bằng:",
          "options": [
            "π.",
            "3π / 2.",
            "2π.",
            "5π / 2."
          ],
          "answer": 1,
          "explanation": "Giải phương trình bậc hai theo sin x: sin x = 1 hoặc sin x = 1/2. Trên [0; 2π]: sin x = 1 cho x = π/2; sin x = 1/2 cho x = π/6 và x = 5π/6. Tổng 3 nghiệm = π/2 + π/6 + 5π/6 = 3π/2."
        }
      ]
    },
    {
      "unitId": "P12-U-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ thức lượng trong tam giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-068",
          "number": 68,
          "difficulty": 2,
          "prompt": "Một tàu tuần tra rời cảng O đi thẳng về hướng Đông 15 km đến điểm A, sau đó đổi hướng đi chếch 60° về phía Bắc so với hướng Đông (tạo với đoạn OA một góc trong ∠OAB = 120°) thêm 25 km đến điểm B. Khoảng cách đường chim bay từ cảng O đến vị trí B bằng:",
          "options": [
            "30 km.",
            "32 km.",
            "35 km.",
            "40 km."
          ],
          "answer": 2,
          "explanation": "Áp dụng định lí côsin trong tam giác OAB với OA = 15 km, AB = 25 km và góc ∠OAB = 120°: OB<sup>2</sup> = 15<sup>2</sup> + 25<sup>2</sup> − 2·15·25·cos 120° = 225 + 625 + 375 = 1.225 ⇒ OB = √1.225 = 35 km."
        }
      ]
    },
    {
      "unitId": "P12-U-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Giới hạn vô cực chứa căn thức",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-069",
          "number": 69,
          "difficulty": 2,
          "prompt": "Biết rằng số thực a thỏa mãn giới hạn lim<sub>x→+∞</sub> [√(4x<sup>2</sup> + ax + 1) − 2x] = 3. Giá trị của a bằng:",
          "options": [
            "6.",
            "9.",
            "12.",
            "15."
          ],
          "answer": 2,
          "explanation": "Nhân lượng liên hợp: lim<sub>x→+∞</sub> (ax + 1) / [√(4x<sup>2</sup> + ax + 1) + 2x]. Chia cả tử và mẫu cho x > 0 được a / (√4 + 2) = a / 4. Theo giả thiết a / 4 = 3 ⇒ a = 12."
        }
      ]
    },
    {
      "unitId": "P12-U-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Đạo hàm và Tiếp tuyến của đồ thị",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-070",
          "number": 70,
          "difficulty": 2,
          "prompt": "Cho đồ thị hàm số (C): y = (x + 5) / (x + 1). Tiếp tuyến của đồ thị (C) tại điểm M(1; 3) cắt hai trục tọa độ Ox, Oy lần lượt tại A và B. Diện tích tam giác OAB bằng:",
          "options": [
            "4.",
            "6.",
            "8.",
            "16."
          ],
          "answer": 2,
          "explanation": "Đạo hàm y' = (1·1 − 5·1) / (x + 1)<sup>2</sup> = −4 / (x + 1)<sup>2</sup> ⇒ hệ số góc tiếp tuyến tại M(1; 3) là y'(1) = −4 / 4 = −1. Phương trình tiếp tuyến: y = −1(x − 1) + 3 = −x + 4. Giao điểm với Ox là A(4; 0), với Oy là B(0; 4) ⇒ S<sub>OAB</sub> = (1/2)·4·4 = 8."
        }
      ]
    },
    {
      "unitId": "P12-U-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Tích phân từng phần",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-071",
          "number": 71,
          "difficulty": 3,
          "prompt": "Cho hàm số f(x) có đạo hàm liên tục trên đoạn [0; 3] thỏa mãn f(3) = 5 và ∫<sub>0</sub><sup>3</sup> f(x)dx = 7. Giá trị của tích phân I = ∫<sub>0</sub><sup>3</sup> x·f'(x)dx bằng:",
          "options": [
            "6.",
            "8.",
            "12.",
            "22."
          ],
          "answer": 1,
          "explanation": "Áp dụng tích phân từng phần với u = x ⇒ du = dx và dv = f'(x)dx ⇒ v = f(x): I = [x·f(x)] |<sub>0</sub><sup>3</sup> − ∫<sub>0</sub><sup>3</sup> f(x)dx = 3·f(3) − 0 − 7 = 3·5 − 7 = 8."
        }
      ]
    },
    {
      "unitId": "P12-U-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Diện tích hình phẳng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P12-072",
          "number": 72,
          "difficulty": 2,
          "prompt": "Cho hình phẳng S (phần tô đậm) giới hạn bởi đồ thị parabol y = 4 − x<sup>2</sup> và đường thẳng y = x + 2 như minh họa trong hình dưới đây:<div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><svg viewBox=\"0 0 360 225\" class=\"w-full max-w-[360px] mx-auto block\" role=\"img\" aria-label=\"Đồ thị parabol y = 4 - x^2 và đường thẳng y = x + 2\"><defs><linearGradient id=\"p12AreaGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#2563EB\" stop-opacity=\"0.32\"/><stop offset=\"100%\" stop-color=\"#2563EB\" stop-opacity=\"0.10\"/></linearGradient></defs><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"40\" y1=\"153\" x2=\"320\" y2=\"153\"/><line x1=\"40\" y1=\"118\" x2=\"320\" y2=\"118\"/><line x1=\"40\" y1=\"83\" x2=\"320\" y2=\"83\"/><line x1=\"40\" y1=\"48\" x2=\"320\" y2=\"48\"/><line x1=\"70\" y1=\"24\" x2=\"70\" y2=\"205\"/><line x1=\"125\" y1=\"24\" x2=\"125\" y2=\"205\"/><line x1=\"235\" y1=\"24\" x2=\"235\" y2=\"205\"/><line x1=\"290\" y1=\"24\" x2=\"290\" y2=\"205\"/></g><path d=\"M 70.0,188.0 L 83.75,155.19 L 97.5,126.75 L 111.25,102.69 L 125.0,83.0 L 138.75,67.69 L 152.5,56.75 L 166.25,50.19 L 180.0,48.0 L 193.75,50.19 L 207.5,56.75 L 221.25,67.69 L 235.0,83.0 L 70,188 Z\" fill=\"url(#p12AreaGrad)\"/><line x1=\"34\" y1=\"188\" x2=\"332\" y2=\"188\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"332,188 324,184 324,192\" fill=\"#334155\"/><line x1=\"180\" y1=\"210\" x2=\"180\" y2=\"16\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"180,16 176,24 184,24\" fill=\"#334155\"/><path d=\"M 70 188 Q 180 -92 290 188\" fill=\"none\" stroke=\"#1E3A8A\" stroke-width=\"2.4\"/><line x1=\"53.5\" y1=\"198.5\" x2=\"290\" y2=\"48\" stroke=\"#EA580C\" stroke-width=\"2.2\"/><line x1=\"235\" y1=\"83\" x2=\"235\" y2=\"188\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><line x1=\"180\" y1=\"83\" x2=\"235\" y2=\"83\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><circle cx=\"70\" cy=\"188\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"235\" cy=\"83\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"180\" cy=\"48\" r=\"3.2\" fill=\"#1E3A8A\"/><g font-family=\"system-ui, sans-serif\" font-size=\"11\" fill=\"#334155\"><text x=\"336\" y=\"192\" font-weight=\"700\">x</text><text x=\"186\" y=\"20\" font-weight=\"700\">y</text><text x=\"167\" y=\"202\">O</text><text x=\"66\" y=\"204\" font-weight=\"700\">−2</text><text x=\"232\" y=\"204\" font-weight=\"700\">1</text><text x=\"287\" y=\"204\">2</text><text x=\"167\" y=\"122\">2</text><text x=\"167\" y=\"87\" font-weight=\"700\">3</text><text x=\"167\" y=\"52\">4</text><text x=\"72\" y=\"42\" fill=\"#1E3A8A\" font-weight=\"700\">y = 4 − x²</text><text x=\"258\" y=\"42\" fill=\"#EA580C\" font-weight=\"700\">y = x + 2</text><text x=\"150\" y=\"96\" fill=\"#1D4ED8\" font-weight=\"700\" font-size=\"13\">S</text></g></svg></div>Diện tích của hình phẳng S bằng:",
          "options": [
            "7 / 2.",
            "9 / 2.",
            "11 / 2.",
            "27 / 4."
          ],
          "answer": 1,
          "explanation": "Hoành độ giao điểm thỏa mãn 4 − x<sup>2</sup> = x + 2 ⇔ x<sup>2</sup> + x − 2 = 0 ⇔ x = −2 hoặc x = 1. Trên đoạn [−2; 1], parabol nằm trên đường thẳng nên S = ∫<sub>−2</sub><sup>1</sup> (2 − x − x<sup>2</sup>)dx = (2x − x<sup>2</sup>/2 − x<sup>3</sup>/3) |<sub>−2</sub><sup>1</sup> = 7/6 − (−10/3) = 27/6 = 9/2."
        }
      ]
    },
    {
      "unitId": "P12-U-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ bất phương trình bậc nhất hai ẩn - Tối ưu chi phí vận tải",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Một doanh nghiệp logistics cần thuê xe tải loại A và xe tải loại B để vận chuyển ít nhất 18 tấn hàng rời và ít nhất 10 kiện hàng cồng kềnh trong một đợt giao hàng. Biết mỗi xe loại A chở được 3 tấn hàng rời và 1 kiện hàng cồng kềnh với giá thuê 2 triệu đồng/xe; mỗi xe loại B chở được 2 tấn hàng rời và 2 kiện hàng cồng kềnh với giá thuê 3 triệu đồng/xe.</p>",
      "questions": [
        {
          "id": "VACT27-P12-073",
          "number": 73,
          "difficulty": 1,
          "prompt": "Gọi x là số xe loại A và y là số xe loại B doanh nghiệp cần thuê (x, y ≥ 0). Hệ bất phương trình biểu diễn đầy đủ yêu cầu vận chuyển là:",
          "options": [
            "3x + y ≥ 18; 2x + 2y ≥ 10; x ≥ 0; y ≥ 0.",
            "3x + 2y ≤ 18; x + 2y ≤ 10; x ≥ 0; y ≥ 0.",
            "3x + 2y ≥ 18; x + 2y ≥ 10; x ≥ 0; y ≥ 0.",
            "2x + 3y ≥ 18; 2x + y ≥ 10; x ≥ 0; y ≥ 0."
          ],
          "answer": 2,
          "explanation": "Tổng khối lượng hàng rời là 3x + 2y ≥ 18; tổng số kiện hàng cồng kềnh là x + 2y ≥ 10; kết hợp điều kiện không âm x ≥ 0, y ≥ 0."
        },
        {
          "id": "VACT27-P12-074",
          "number": 74,
          "difficulty": 2,
          "prompt": "Chi phí thuê xe thấp nhất (triệu đồng) mà doanh nghiệp phải trả để hoàn thành đợt giao hàng là:",
          "options": [
            "16.",
            "17.",
            "20.",
            "27."
          ],
          "answer": 1,
          "explanation": "Miền nghiệm của hệ có các điểm góc là (0; 9), (10; 0) và giao điểm (4; 3) của hệ 3x + 2y = 18 và x + 2y = 10. Tính hàm chi phí C = 2x + 3y tại các đỉnh: C(0; 9) = 27; C(10; 0) = 20; C(4; 3) = 2·4 + 3·3 = 17 triệu đồng."
        }
      ]
    },
    {
      "unitId": "P12-U-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Cấp số cộng ứng dụng thực tế",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Một khán phòng hòa nhạc được thiết kế gồm 20 hàng ghế đánh số liên tiếp từ hàng thứ 1 đến hàng thứ 20. Hàng ghế đầu tiên có 18 ghế và kể từ hàng thứ hai, mỗi hàng ghế phía sau có nhiều hơn hàng ngay trước nó đúng 3 ghế.</p>",
      "questions": [
        {
          "id": "VACT27-P12-075",
          "number": 75,
          "difficulty": 1,
          "prompt": "Hàng ghế thứ 15 của khán phòng có bao nhiêu ghế?",
          "options": [
            "57.",
            "60.",
            "63.",
            "66."
          ],
          "answer": 1,
          "explanation": "Số ghế mỗi hàng lập thành cấp số cộng với u<sub>1</sub> = 18, công sai d = 3. Số ghế hàng thứ 15 là u<sub>15</sub> = u<sub>1</sub> + 14d = 18 + 14 × 3 = 60 ghế."
        },
        {
          "id": "VACT27-P12-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Tổng sức chứa (tổng số ghế) của cả khán phòng 20 hàng ghế bằng:",
          "options": [
            "870.",
            "900.",
            "930.",
            "960."
          ],
          "answer": 2,
          "explanation": "Tổng 20 số hạng đầu của cấp số cộng: S<sub>20</sub> = [20 · (2u<sub>1</sub> + 19d)] / 2 = 10 · (36 + 57) = 930 ghế."
        }
      ]
    },
    {
      "unitId": "P12-U-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ không gian Oxyz",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Trong không gian tọa độ Oxyz, cho hai điểm A(1; 2; 0), B(3; 2; 2) và mặt phẳng (P): x + y − 2 = 0.</p>",
      "questions": [
        {
          "id": "VACT27-P12-077",
          "number": 77,
          "difficulty": 2,
          "prompt": "Phương trình mặt phẳng trung trực (Q) của đoạn thẳng AB là:",
          "options": [
            "x + z − 3 = 0.",
            "x + z + 3 = 0.",
            "x − z − 1 = 0.",
            "x + y + z − 5 = 0."
          ],
          "answer": 0,
          "explanation": "Trung điểm đoạn AB là M(2; 2; 1). Vectơ AB = (2; 0; 2) cùng phương với n<sub>Q</sub> = (1; 0; 1). Mặt phẳng trung trực đi qua M và nhận n<sub>Q</sub> làm pháp tuyến có phương trình 1(x − 2) + 0(y − 2) + 1(z − 1) = 0 ⇔ x + z − 3 = 0."
        },
        {
          "id": "VACT27-P12-078",
          "number": 78,
          "difficulty": 2,
          "prompt": "Góc giữa đường thẳng AB và mặt phẳng (P) bằng:",
          "options": [
            "30°.",
            "45°.",
            "60°.",
            "90°."
          ],
          "answer": 0,
          "explanation": "Đường thẳng AB có vectơ chỉ phương u = (1; 0; 1) (|u| = √2); mặt phẳng (P) có vectơ pháp tuyến n<sub>P</sub> = (1; 1; 0) (|n<sub>P</sub>| = √2). Khi đó sin α = |u · n<sub>P</sub>| / (|u| · |n<sub>P</sub>|) = |1·1 + 0·1 + 1·0| / (√2 · √2) = 1/2 ⇒ α = 30°."
        }
      ]
    },
    {
      "unitId": "P12-U-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Khảo sát hàm trùng phương",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số trùng phương y = x<sup>4</sup> − 6x<sup>2</sup> + m (với m là tham số thực) có đồ thị (C).</p>",
      "questions": [
        {
          "id": "VACT27-P12-079",
          "number": 79,
          "difficulty": 2,
          "prompt": "Ba điểm cực trị của đồ thị (C) tạo thành một tam giác có diện tích bằng:",
          "options": [
            "9√3 / 2.",
            "9√3.",
            "18√3.",
            "18."
          ],
          "answer": 1,
          "explanation": "Đạo hàm y' = 4x<sup>3</sup> − 12x = 4x(x<sup>2</sup> − 3) = 0 ⇔ x = 0 hoặc x = ±√3. Ba điểm cực trị là I(0; m), A(−√3; m − 9), B(√3; m − 9). Tam giác IAB cân tại I có đáy AB = 2√3 và chiều cao h = m − (m − 9) = 9 ⇒ S = (1/2) · 2√3 · 9 = 9√3."
        },
        {
          "id": "VACT27-P12-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Với m = 5, hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn [−2; 2] bằng:",
          "options": [
            "5.",
            "8.",
            "9.",
            "10."
          ],
          "answer": 2,
          "explanation": "Với m = 5, trên đoạn [−2; 2] hàm số có các điểm cực trị x = 0 và x = ±√3 (vì √3 ≈ 1,73 < 2). Tính các giá trị: y(±2) = 16 − 24 + 5 = −3; y(±√3) = 9 − 18 + 5 = −4; y(0) = 5. Vậy Max = 5, Min = −4 ⇒ Max − Min = 5 − (−4) = 9."
        },
        {
          "id": "VACT27-P12-081",
          "number": 81,
          "difficulty": 3,
          "prompt": "Có bao nhiêu giá trị nguyên của tham số m để phương trình x<sup>4</sup> − 6x<sup>2</sup> + m = 0 có <strong>4 nghiệm thực phân biệt</strong>?",
          "options": [
            "7.",
            "8.",
            "9.",
            "10."
          ],
          "answer": 1,
          "explanation": "Phương trình tương đương x<sup>4</sup> − 6x<sup>2</sup> = −m. Hàm g(x) = x<sup>4</sup> − 6x<sup>2</sup> có giá trị cực đại g(0) = 0 và giá trị cực tiểu g(±√3) = −9. Để đường thẳng y = −m cắt đồ thị g(x) tại 4 điểm phân biệt thì −9 < −m < 0 ⇔ 0 < m < 9. Các giá trị nguyên của m là {1; 2; 3; 4; 5; 6; 7; 8}, có đúng 8 giá trị."
        }
      ]
    },
    {
      "unitId": "P12-U-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp - Xác suất toàn phần & Công thức Bayes",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Trong một chương trình tầm soát y tế cộng đồng, tỉ lệ người thực sự mắc bệnh X trong nhóm đối tượng được sàng lọc là 4%. Loại bộ xét nghiệm nhanh đang dùng có độ nhạy 95% (xác suất cho kết quả dương tính khi người đó thực sự mắc bệnh) và tỉ lệ dương tính giả 5% (xác suất cho kết quả dương tính khi người đó không mắc bệnh).</p>",
      "questions": [
        {
          "id": "VACT27-P12-082",
          "number": 82,
          "difficulty": 2,
          "prompt": "Chọn ngẫu nhiên một người trong nhóm sàng lọc để làm xét nghiệm nhanh. Xác suất người đó nhận kết quả <strong>dương tính</strong> bằng:",
          "options": [
            "3,8%.",
            "8,6%.",
            "9,0%.",
            "9,5%."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức xác suất toàn phần: P(+) = P(B)·P(+|B) + P(B̄)·P(+|B̄) = 0,04 × 0,95 + 0,96 × 0,05 = 0,038 + 0,048 = 0,086 = 8,6%."
        },
        {
          "id": "VACT27-P12-083",
          "number": 83,
          "difficulty": 3,
          "prompt": "Biết rằng một người trong nhóm có kết quả xét nghiệm nhanh <strong>dương tính</strong>, xác suất để người đó thực sự mắc bệnh X gần nhất với giá trị nào?",
          "options": [
            "38,0%.",
            "44,2%.",
            "55,8%.",
            "95,0%."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức Bayes: P(B|+) = [P(B)·P(+|B)] / P(+) = 0,038 / 0,086 = 19 / 43 ≈ 44,19% (gần nhất với 44,2%)."
        },
        {
          "id": "VACT27-P12-084",
          "number": 84,
          "difficulty": 2,
          "prompt": "Tại trạm y tế địa phương có 6 bác sĩ và 4 điều dưỡng. Trạm chọn ngẫu nhiên một tổ phản ứng nhanh gồm 4 người. Xác suất để tổ được chọn có <strong>ít nhất 2 bác sĩ</strong> bằng:",
          "options": [
            "31 / 42.",
            "37 / 42.",
            "17 / 21.",
            "19 / 21."
          ],
          "answer": 1,
          "explanation": "Tổng số cách chọn 4 người từ 10 người là C(10, 4) = 210. Số cách chọn có ít nhất 2 bác sĩ là C(6,2)·C(4,2) + C(6,3)·C(4,1) + C(6,4)·C(4,0) = 15·6 + 20·4 + 15·1 = 90 + 80 + 15 = 185. Xác suất bằng 185 / 210 = 37 / 42."
        }
      ]
    },
    {
      "unitId": "P12-U-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Đường Elip",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Trong mặt phẳng tọa độ Oxy, cho đường elip (E) có phương trình chính tắc x<sup>2</sup>/25 + y<sup>2</sup>/9 = 1 với hai tiêu điểm F<sub>1</sub>, F<sub>2</sub> (hoành độ F<sub>1</sub> âm).</p>",
      "questions": [
        {
          "id": "VACT27-P12-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Tiêu cự F<sub>1</sub>F<sub>2</sub> và tâm sai e của elip (E) lần lượt bằng:",
          "options": [
            "8 và 0,8.",
            "4 và 0,8.",
            "8 và 0,6.",
            "10 và 0,8."
          ],
          "answer": 0,
          "explanation": "Từ phương trình chính tắc suy ra a = 5, b = 3 ⇒ c = √(a<sup>2</sup> − b<sup>2</sup>) = √(25 − 9) = 4. Do đó tiêu cự F<sub>1</sub>F<sub>2</sub> = 2c = 8 và tâm sai e = c / a = 4 / 5 = 0,8."
        },
        {
          "id": "VACT27-P12-086",
          "number": 86,
          "difficulty": 3,
          "prompt": "Gọi M là một điểm thuộc elip (E) sao cho tam giác MF<sub>1</sub>F<sub>2</sub> vuông tại M (tức MF<sub>1</sub> ⊥ MF<sub>2</sub>). Diện tích của tam giác MF<sub>1</sub>F<sub>2</sub> bằng:",
          "options": [
            "6.",
            "9.",
            "12.",
            "18."
          ],
          "answer": 1,
          "explanation": "Theo định nghĩa elip: MF<sub>1</sub> + MF<sub>2</sub> = 2a = 10. Vì tam giác MF<sub>1</sub>F<sub>2</sub> vuông tại M nên MF<sub>1</sub><sup>2</sup> + MF<sub>2</sub><sup>2</sup> = F<sub>1</sub>F<sub>2</sub><sup>2</sup> = 64. Ta có 2·MF<sub>1</sub>·MF<sub>2</sub> = (MF<sub>1</sub> + MF<sub>2</sub>)<sup>2</sup> − (MF<sub>1</sub><sup>2</sup> + MF<sub>2</sub><sup>2</sup>) = 100 − 64 = 36 ⇒ MF<sub>1</sub>·MF<sub>2</sub> = 18 ⇒ S = (1/2)·MF<sub>1</sub>·MF<sub>2</sub> = 9."
        },
        {
          "id": "VACT27-P12-087",
          "number": 87,
          "difficulty": 4,
          "prompt": "Xét các hình chữ nhật nội tiếp elip (E) có bốn đỉnh đều nằm trên (E) và các cạnh song song với các trục tọa độ Ox, Oy. Diện tích lớn nhất của hình chữ nhật đó bằng:",
          "options": [
            "15.",
            "24.",
            "30.",
            "45."
          ],
          "answer": 2,
          "explanation": "Gọi đỉnh ở góc phần tư thứ nhất là (x; y) với x, y > 0 thỏa x<sup>2</sup>/25 + y<sup>2</sup>/9 = 1. Diện tích hình chữ nhật là S = 4xy. Áp dụng bất đẳng thức AM–GM: 1 = x<sup>2</sup>/25 + y<sup>2</sup>/9 ≥ 2·(x/5)·(y/3) = 2xy/15 ⇒ xy ≤ 15/2 ⇒ S = 4xy ≤ 30 (đạt tại x = 5/√2, y = 3/√2)."
        }
      ]
    },
    {
      "unitId": "P12-U-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian cổ điển - Hình chóp tứ giác đều",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho hình chóp tứ giác đều S.ABCD có cạnh đáy bằng a (a > 0) và góc giữa mặt bên (SBC) với mặt phẳng đáy (ABCD) bằng 60°. Gọi O là tâm hình vuông ABCD và M là trung điểm cạnh BC.</p>",
      "questions": [
        {
          "id": "VACT27-P12-088",
          "number": 88,
          "difficulty": 2,
          "prompt": "Thể tích của khối chóp tứ giác đều S.ABCD bằng:",
          "options": [
            "(a<sup>3</sup>√3) / 6.",
            "(a<sup>3</sup>√3) / 3.",
            "(a<sup>3</sup>√3) / 2.",
            "(a<sup>3</sup>√2) / 6."
          ],
          "answer": 0,
          "explanation": "Góc giữa mặt bên (SBC) và đáy là ∠SMO = 60°. Ta có OM = a / 2 ⇒ chiều cao SO = OM·tan 60° = (a√3)/2. Thể tích khối chóp V = (1/3)·S<sub>ABCD</sub>·SO = (1/3)·a<sup>2</sup>·(a√3)/2 = (a<sup>3</sup>√3)/6."
        },
        {
          "id": "VACT27-P12-089",
          "number": 89,
          "difficulty": 2,
          "prompt": "Diện tích toàn phần (gồm diện tích đáy và 4 mặt bên) của hình chóp S.ABCD bằng:",
          "options": [
            "2a<sup>2</sup>.",
            "3a<sup>2</sup>.",
            "4a<sup>2</sup>.",
            "(1 + 2√3)a<sup>2</sup>."
          ],
          "answer": 1,
          "explanation": "Trong tam giác vuông SOM, đường cao mặt bên là SM = OM / cos 60° = (a/2) / (1/2) = a. Diện tích một mặt bên S<sub>SBC</sub> = (1/2)·BC·SM = a<sup>2</sup>/2. Do đó S<sub>tp</sub> = a<sup>2</sup> + 4·(a<sup>2</sup>/2) = 3a<sup>2</sup>."
        },
        {
          "id": "VACT27-P12-090",
          "number": 90,
          "difficulty": 3,
          "prompt": "Khoảng cách từ đỉnh A đến mặt phẳng (SBC) bằng:",
          "options": [
            "(a√3) / 4.",
            "(a√3) / 2.",
            "a√3.",
            "a / 2."
          ],
          "answer": 1,
          "explanation": "Kẻ OH ⊥ SM tại H ⇒ OH ⊥ (SBC) nên d(O, (SBC)) = OH = OM·sin 60° = (a/2)·(√3/2) = (a√3)/4. Vì AD // BC nên d(A, (SBC)) = 2·d(O, (SBC)) = (a√3)/2."
        }
      ]
    },
    {
      "unitId": "P12-U-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Lập lịch tuần tự",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Trong Tuần lễ Kỹ năng số từ <strong>Thứ 2 đến Thứ 7</strong> (6 ngày liên tiếp, mỗi ngày tổ chức đúng 1 chuyên đề), nhà trường xếp lịch cho 6 chuyên đề khác nhau: <strong>F, G, H, K, L, M</strong>. Lịch trình phải tuân thủ đầy đủ các quy tắc sau:</p><ul class='list-disc pl-5 space-y-1'><li>Chuyên đề <strong>F</strong> phải diễn ra trước chuyên đề <strong>G</strong>.</li><li>Chuyên đề <strong>H</strong> phải diễn ra ngay trước chuyên đề <strong>K</strong> (liền kề nhau theo thứ tự H rồi đến K).</li><li>Chuyên đề <strong>L</strong> chỉ được xếp vào <strong>Thứ 2</strong> hoặc <strong>Thứ 4</strong>.</li><li>Chuyên đề <strong>M</strong> phải diễn ra sau chuyên đề <strong>K</strong>.</li><li>Chuyên đề <strong>G</strong> không được xếp vào <strong>Thứ 7</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P12-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Lịch trình nào từ Thứ 2 đến Thứ 7 dưới đây là <strong>hợp lệ</strong>?",
          "options": [
            "L, F, H, K, G, M.",
            "F, G, H, K, L, M.",
            "L, H, F, K, G, M.",
            "H, K, L, M, F, G."
          ],
          "answer": 0,
          "explanation": "Kiểm tra các lịch trình: F–G–H–K–L–M sai vì L ở Thứ 6 (chỉ được ở Thứ 2 hoặc Thứ 4); L–H–F–K–G–M sai vì H và K không liền kề nhau; H–K–L–M–F–G sai vì G ở Thứ 7. Chỉ có L, F, H, K, G, M thỏa mãn đủ cả 5 quy tắc."
        },
        {
          "id": "VACT27-P12-092",
          "number": 92,
          "difficulty": 3,
          "prompt": "Chuyên đề nào sau đây <strong>bắt buộc</strong> phải diễn ra vào <strong>Thứ 7</strong> (ngày cuối cùng) trong mọi lịch trình hợp lệ?",
          "options": [
            "F.",
            "K.",
            "L.",
            "M."
          ],
          "answer": 3,
          "explanation": "Loại trừ từng chuyên đề cho vị trí Thứ 7: F phải trước G ⇒ F không thể ở Thứ 7; G bị cấm ở Thứ 7; H phải ngay trước K ⇒ H không thể ở Thứ 7; K phải trước M ⇒ K không thể ở Thứ 7; L chỉ ở Thứ 2 hoặc Thứ 4 ⇒ L không thể ở Thứ 7. Vậy duy nhất M bắt buộc luôn phải xếp vào Thứ 7."
        },
        {
          "id": "VACT27-P12-093",
          "number": 93,
          "difficulty": 3,
          "prompt": "Nếu chuyên đề <strong>G</strong> diễn ra vào <strong>Thứ 4</strong> thì chuyên đề nào sau đây <strong>bắt buộc</strong> phải diễn ra vào <strong>Thứ 5</strong>?",
          "options": [
            "F.",
            "H.",
            "K.",
            "L."
          ],
          "answer": 1,
          "explanation": "Nếu G ở Thứ 4 (vị trí 3): vì L chỉ được ở Thứ 2 hoặc Thứ 4 nên L bắt buộc ở Thứ 2 (vị trí 1). Vì F phải trước G (vị trí 3) mà vị trí 1 đã là L, nên F bắt buộc ở Thứ 3 (vị trí 2). Còn lại 3 ngày Thứ 5, Thứ 6, Thứ 7 cho H, K, M với H ngay trước K và M sau K ⇒ Thứ 5 bắt buộc là H, Thứ 6 là K và Thứ 7 là M."
        }
      ]
    },
    {
      "unitId": "P12-U-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Phân nhóm hai ca có điều kiện",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Một hội thảo khoa học chia 6 diễn giả <strong>A, B, C, D, H, K</strong> vào 2 ca trình bày: <strong>ca Sáng</strong> (đúng 3 diễn giả) và <strong>ca Chiều</strong> (đúng 3 diễn giả). Việc phân công phải thỏa mãn các điều kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>A</strong> và <strong>B</strong> phải ở hai ca khác nhau.</li><li>Nếu <strong>H</strong> ở ca Sáng thì <strong>K</strong> cũng phải ở ca Sáng.</li><li><strong>C</strong> và <strong>D</strong> không thể cùng ở ca Chiều (phải có ít nhất một người ở ca Sáng).</li><li>Nếu <strong>A</strong> ở ca Sáng thì <strong>C</strong> phải ở ca Chiều.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P12-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Nhóm 3 diễn giả nào dưới đây có thể là toàn bộ danh sách của <strong>ca Sáng</strong>?",
          "options": [
            "B, C, K.",
            "A, B, D.",
            "A, C, K.",
            "B, H, K."
          ],
          "answer": 0,
          "explanation": "Kiểm tra các nhóm ca Sáng: {A, B, D} sai vì A và B cùng ca; {A, C, K} sai vì A ở ca Sáng nhưng C cũng ở ca Sáng; {B, H, K} kéo theo ca Chiều là {A, C, D} vi phạm quy tắc C và D không được cùng ở ca Chiều. Chỉ có ca Sáng {B, C, K} (ca Chiều {A, D, H}) thỏa mãn đủ 4 quy tắc."
        },
        {
          "id": "VACT27-P12-095",
          "number": 95,
          "difficulty": 3,
          "prompt": "Nếu diễn giả <strong>A</strong> được xếp ở <strong>ca Sáng</strong> thì hai diễn giả còn lại cùng ở ca Sáng với A <strong>bắt buộc</strong> phải là:",
          "options": [
            "C và D.",
            "D và H.",
            "D và K.",
            "H và K."
          ],
          "answer": 2,
          "explanation": "Khi A ở ca Sáng: B phải ở ca Chiều (quy tắc 1); C phải ở ca Chiều (quy tắc 4); kéo theo D phải ở ca Sáng để tránh C và D cùng ở ca Chiều (quy tắc 3). Ca Sáng hiện có {A, D} và còn đúng 1 suất chọn từ {H, K}: không thể chọn H vì chọn H ở ca Sáng buộc phải kéo theo K (thành 4 người) ⇒ bắt buộc chọn K. Vậy ca Sáng duy nhất là {A, D, K}."
        },
        {
          "id": "VACT27-P12-096",
          "number": 96,
          "difficulty": 4,
          "prompt": "Diễn giả nào sau đây <strong>bắt buộc luôn phải trình bày ở ca Chiều</strong> trong mọi phương án phân công hợp lệ?",
          "options": [
            "A.",
            "C.",
            "H.",
            "K."
          ],
          "answer": 2,
          "explanation": "Giả sử H được xếp ở ca Sáng ⇒ K cũng phải ở ca Sáng (quy tắc 2). Vì A và B ở hai ca khác nhau nên chắc chắn có đúng 1 người trong {A, B} ở ca Sáng ⇒ ca Sáng đã đủ 3 người là {H, K, A hoặc B}. Khi đó cả C và D đều bị đẩy sang ca Chiều, vi phạm quy tắc 3. Do đó H không bao giờ có thể ở ca Sáng, bắt buộc luôn ở ca Chiều."
        }
      ]
    },
    {
      "unitId": "P12-U-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Cơ cấu sản lượng điện & Phát thải CO₂",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Biểu đồ cột ghép dưới đây thống kê sản lượng điện phát theo nguồn (tỉ kWh) tại quốc gia K trong hai năm 2020 (tổng sản lượng <strong>250 tỉ kWh</strong>) và năm 2025 (tổng sản lượng <strong>320 tỉ kWh</strong>).</p><div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><div class=\"text-xs sm:text-sm font-bold text-slate-700 mb-2 text-center\">Biểu đồ sản lượng điện phát theo nguồn (tỉ kWh) tại quốc gia K năm 2020 và năm 2025</div><svg viewBox=\"0 0 440 250\" class=\"w-full max-w-[440px] mx-auto block\" role=\"img\" aria-label=\"Biểu đồ cột ghép sản lượng điện theo nguồn năm 2020 và 2025\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"54\" y1=\"165.0\" x2=\"422\" y2=\"165.0\"/><line x1=\"54\" y1=\"125.0\" x2=\"422\" y2=\"125.0\"/><line x1=\"54\" y1=\"85.0\" x2=\"422\" y2=\"85.0\"/><line x1=\"54\" y1=\"45.0\" x2=\"422\" y2=\"45.0\"/></g><line x1=\"54\" y1=\"205\" x2=\"422\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"54\" y1=\"38\" x2=\"54\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.4\"/><g font-family=\"system-ui, sans-serif\" font-size=\"10\" fill=\"#475569\"><text x=\"48\" y=\"208.5\" text-anchor=\"end\">0</text><text x=\"48\" y=\"168.5\" text-anchor=\"end\">40</text><text x=\"48\" y=\"128.5\" text-anchor=\"end\">80</text><text x=\"48\" y=\"88.5\" text-anchor=\"end\">120</text><text x=\"48\" y=\"48.5\" text-anchor=\"end\">160</text><text x=\"16\" y=\"30\" font-weight=\"700\" fill=\"#1E3A8A\">Tỉ kWh</text></g><g font-family=\"system-ui, sans-serif\"><rect x=\"77\" y=\"80.0\" width=\"25\" height=\"125.0\" rx=\"3\" fill=\"#64748B\" opacity=\"0.88\"/><text x=\"89.5\" y=\"75.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">125</text><rect x=\"108\" y=\"69.0\" width=\"25\" height=\"136.0\" rx=\"3\" fill=\"#2563EB\" opacity=\"0.92\"/><text x=\"120.5\" y=\"64.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1D4ED8\">136</text><text x=\"105\" y=\"222\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#334155\">Nhiệt điện than</text><rect x=\"167\" y=\"130.0\" width=\"25\" height=\"75.0\" rx=\"3\" fill=\"#64748B\" opacity=\"0.88\"/><text x=\"179.5\" y=\"125.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">75</text><rect x=\"198\" y=\"125.0\" width=\"25\" height=\"80.0\" rx=\"3\" fill=\"#2563EB\" opacity=\"0.92\"/><text x=\"210.5\" y=\"120.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1D4ED8\">80</text><text x=\"195\" y=\"222\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#334155\">Thủy điện</text><rect x=\"257\" y=\"170.0\" width=\"25\" height=\"35.0\" rx=\"3\" fill=\"#64748B\" opacity=\"0.88\"/><text x=\"269.5\" y=\"165.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">35</text><rect x=\"288\" y=\"165.0\" width=\"25\" height=\"40.0\" rx=\"3\" fill=\"#2563EB\" opacity=\"0.92\"/><text x=\"300.5\" y=\"160.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1D4ED8\">40</text><text x=\"285\" y=\"222\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#334155\">Điện khí & dầu</text><rect x=\"347\" y=\"190.0\" width=\"25\" height=\"15.0\" rx=\"3\" fill=\"#64748B\" opacity=\"0.88\"/><text x=\"359.5\" y=\"185.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">15</text><rect x=\"378\" y=\"141.0\" width=\"25\" height=\"64.0\" rx=\"3\" fill=\"#2563EB\" opacity=\"0.92\"/><text x=\"390.5\" y=\"136.0\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1D4ED8\">64</text><text x=\"375\" y=\"222\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#334155\">NL tái tạo</text></g><g font-family=\"system-ui, sans-serif\" font-size=\"10.5\" fill=\"#334155\"><rect x=\"115\" y=\"234\" width=\"12\" height=\"10\" rx=\"2\" fill=\"#64748B\" opacity=\"0.88\"/><text x=\"132\" y=\"243\">Năm 2020 (Tổng: 250 tỉ kWh)</text><rect x=\"278\" y=\"234\" width=\"12\" height=\"10\" rx=\"2\" fill=\"#2563EB\" opacity=\"0.92\"/><text x=\"295\" y=\"243\">Năm 2025 (Tổng: 320 tỉ kWh)</text></g></svg></div>",
      "questions": [
        {
          "id": "VACT27-P12-097",
          "number": 97,
          "difficulty": 1,
          "prompt": "Tổng sản lượng điện phát của quốc gia K năm 2025 tăng bao nhiêu phần trăm so với năm 2020?",
          "options": [
            "21,9%.",
            "25,0%.",
            "28,0%.",
            "32,0%."
          ],
          "answer": 2,
          "explanation": "Tốc độ tăng trưởng tổng sản lượng điện = (320 − 250) / 250 × 100% = 70 / 250 × 100% = 28,0%."
        },
        {
          "id": "VACT27-P12-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "Tỉ trọng (phần trăm đóng góp trong tổng sản lượng điện) của nguồn <strong>Năng lượng tái tạo</strong> năm 2025 tăng thêm bao nhiêu điểm phần trăm so với năm 2020?",
          "options": [
            "10,0 điểm phần trăm.",
            "12,5 điểm phần trăm.",
            "14,0 điểm phần trăm.",
            "16,0 điểm phần trăm."
          ],
          "answer": 2,
          "explanation": "Tỉ trọng Năng lượng tái tạo năm 2020 = 15 / 250 = 6,0%. Tỉ trọng năm 2025 = 64 / 320 = 20,0%. Mức tăng = 20,0% − 6,0% = 14,0 điểm phần trăm."
        },
        {
          "id": "VACT27-P12-099",
          "number": 99,
          "difficulty": 3,
          "prompt": "Biết hệ số phát thải trung bình khi phát điện là <strong>0,90 kg CO<sub>2</sub>/kWh</strong> đối với Nhiệt điện than, <strong>0,45 kg CO<sub>2</sub>/kWh</strong> đối với Điện khí & dầu, và coi như bằng <strong>0</strong> đối với Thủy điện và Năng lượng tái tạo. Cường độ phát thải CO<sub>2</sub> bình quân trên mỗi kWh điện của toàn quốc gia K năm 2025 đã giảm xấp xỉ bao nhiêu phần trăm so với năm 2020?",
          "options": [
            "9,5%.",
            "12,0%.",
            "14,5%.",
            "18,2%."
          ],
          "answer": 2,
          "explanation": "Năm 2020: Tổng phát thải = 125×0,90 + 35×0,45 = 128,25 triệu tấn CO<sub>2</sub> ⇒ cường độ bình quân = 128,25 / 250 = 0,513 kg/kWh. Năm 2025: Tổng phát thải = 136×0,90 + 40×0,45 = 140,40 triệu tấn CO<sub>2</sub> ⇒ cường độ bình quân = 140,40 / 320 = 0,43875 kg/kWh. Tỉ lệ giảm = (0,513 − 0,43875) / 0,513 × 100% ≈ 14,47% (xấp xỉ 14,5%)."
        }
      ]
    },
    {
      "unitId": "P12-U-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Thống kê mẫu ghép nhóm",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Một trung tâm kiểm định công nghệ đo thời lượng sử dụng pin liên tục (tính bằng giờ) của 100 chiếc máy tính xách tay văn phòng trong cùng một bài thử nghiệm phát video và thu được bảng tần số ghép nhóm sau:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng phân bố thời lượng pin thực tế (giờ) của 100 máy tính xách tay văn phòng</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Thời lượng pin (giờ)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Số máy (tần số f)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[6; 8)</td><td class=\"py-2 px-2.5 sm:px-3\">10</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[8; 10)</td><td class=\"py-2 px-2.5 sm:px-3\">15</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[10; 12)</td><td class=\"py-2 px-2.5 sm:px-3\">40</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[12; 14)</td><td class=\"py-2 px-2.5 sm:px-3\">25</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[14; 16)</td><td class=\"py-2 px-2.5 sm:px-3\">10</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P12-100",
          "number": 100,
          "difficulty": 1,
          "prompt": "Thời lượng pin trung bình (x̄) ước lượng của mẫu 100 máy tính trên bằng:",
          "options": [
            "10,8 giờ.",
            "11,0 giờ.",
            "11,2 giờ.",
            "11,5 giờ."
          ],
          "answer": 2,
          "explanation": "Giá trị đại diện các nhóm là 7, 9, 11, 13, 15. Trung bình x̄ = (7·10 + 9·15 + 11·40 + 13·25 + 15·10) / 100 = (70 + 135 + 440 + 325 + 150) / 100 = 1.120 / 100 = 11,2 giờ."
        },
        {
          "id": "VACT27-P12-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Mốt (M<sub>o</sub>) của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "11,00 giờ.",
            "11,25 giờ.",
            "11,50 giờ.",
            "11,75 giờ."
          ],
          "answer": 1,
          "explanation": "Nhóm chứa mốt (tần số lớn nhất f<sub>m</sub> = 40) là [10; 12) với f<sub>m−1</sub> = 15, f<sub>m+1</sub> = 25, độ rộng h = 2. Áp dụng công thức M<sub>o</sub> = 10 + [(40 − 15) / ((40 − 15) + (40 − 25))] × 2 = 10 + (25 / 40) × 2 = 11,25 giờ."
        },
        {
          "id": "VACT27-P12-102",
          "number": 102,
          "difficulty": 3,
          "prompt": "Độ lệch chuẩn (s) của mẫu số liệu ghép nhóm trên gần nhất với giá trị nào sau đây?",
          "options": [
            "1,85 giờ.",
            "2,18 giờ.",
            "2,65 giờ.",
            "4,76 giờ."
          ],
          "answer": 1,
          "explanation": "Phương sai s<sup>2</sup> = [10(7−11,2)<sup>2</sup> + 15(9−11,2)<sup>2</sup> + 40(11−11,2)<sup>2</sup> + 25(13−11,2)<sup>2</sup> + 10(15−11,2)<sup>2</sup>] / 100 = (176,4 + 72,6 + 1,6 + 81,0 + 144,4) / 100 = 4,76. Độ lệch chuẩn s = √4,76 ≈ 2,18 giờ (nếu chia n−1 = 99 cho 2,19 giờ, đều gần nhất với 2,18 giờ)."
        }
      ]
    },
    {
      "unitId": "P12-U-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Cân bằng hóa học Haber–Bosch)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Trong công nghiệp hóa chất, ammonia (NH<sub>3</sub>) được tổng hợp từ khí nitrogen và khí hydrogen theo quá trình Haber–Bosch qua phản ứng thuận nghịch tỏa nhiệt sau:</p><p class='mb-2 text-center font-semibold'>N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g) &nbsp;&nbsp; Δ<sub>r</sub>H°<sub>298</sub> = −91,8 kJ</p><p>Trong một thí nghiệm khảo sát cân bằng hóa học, người ta nạp <strong>2,0 mol N<sub>2</sub></strong> và <strong>6,0 mol H<sub>2</sub></strong> vào một bình phản ứng kín có dung tích không đổi <strong>V = 2,0 lít</strong> ở nhiệt độ T không đổi (có xúc tác sắt hoạt hóa). Khi hệ đạt trạng thái cân bằng hóa học, phân tích hỗn hợp khí trong bình thu được đúng <strong>2,0 mol NH<sub>3</sub></strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P12-103",
          "number": 103,
          "difficulty": 2,
          "prompt": "Hiệu suất của phản ứng tổng hợp NH<sub>3</sub> và tỉ lệ áp suất khí trong bình tại thời điểm cân bằng so với áp suất ban đầu (ở cùng nhiệt độ T và thể tích V) lần lượt là:",
          "options": [
            "50% và 75%.",
            "50% và 50%.",
            "25% và 75%.",
            "40% và 80%."
          ],
          "answer": 0,
          "explanation": "Tỉ lệ mol ban đầu N<sub>2</sub> : H<sub>2</sub> = 2 : 6 = 1 : 3 đúng theo hệ số phương trình. Để tạo 2,0 mol NH<sub>3</sub> đã phản ứng 1,0 mol N<sub>2</sub> và 3,0 mol H<sub>2</sub> ⇒ hiệu suất H = 1,0 / 2,0 = 50%. Số mol khí còn lại ở cân bằng gồm 1,0 mol N<sub>2</sub> + 3,0 mol H<sub>2</sub> + 2,0 mol NH<sub>3</sub> = 6,0 mol (ban đầu là 8,0 mol) ⇒ P<sub>cb</sub> / P<sub>0</sub> = 6 / 8 = 75%."
        },
        {
          "id": "VACT27-P12-104",
          "number": 104,
          "difficulty": 3,
          "prompt": "Hằng số cân bằng theo nồng độ K<sub>C</sub> = [NH<sub>3</sub>]<sup>2</sup> / ([N<sub>2</sub>]·[H<sub>2</sub>]<sup>3</sup>) của phản ứng tại nhiệt độ T có giá trị gần nhất với:",
          "options": [
            "0,30.",
            "0,59.",
            "1,33.",
            "1,69."
          ],
          "answer": 1,
          "explanation": "Vì dung tích bình V = 2,0 lít nên nồng độ mol ở trạng thái cân bằng là [N<sub>2</sub>] = 1,0 / 2 = 0,5 M; [H<sub>2</sub>] = 3,0 / 2 = 1,5 M; [NH<sub>3</sub>] = 2,0 / 2 = 1,0 M. Suy ra K<sub>C</sub> = 1,0<sup>2</sup> / (0,5 × 1,5<sup>3</sup>) = 1 / 1,6875 = 16 / 27 ≈ 0,593."
        },
        {
          "id": "VACT27-P12-105",
          "number": 105,
          "difficulty": 2,
          "prompt": "Theo nguyên lí chuyển dịch cân bằng Le Chatelier, biện pháp nào sau đây làm cân bằng chuyển dịch theo <strong>chiều thuận</strong> (tăng lượng NH<sub>3</sub> tạo thành)?",
          "options": [
            "Chỉ cần tăng gấp đôi lượng chất xúc tác sắt hoạt hóa.",
            "Giảm áp suất chung của hệ và tăng mạnh nhiệt độ phản ứng.",
            "Bơm thêm khí trơ argon vào bình có thể tích không đổi.",
            "Tăng áp suất chung của hệ và hạ nhiệt độ thích hợp (kết hợp tách bớt NH<sub>3</sub> hóa lỏng ra khỏi hệ)."
          ],
          "answer": 3,
          "explanation": "Phản ứng chiều thuận làm giảm số mol khí (4 mol → 2 mol) và tỏa nhiệt (ΔH < 0) nên tăng áp suất, hạ nhiệt độ hoặc lấy bớt sản phẩm NH<sub>3</sub> sẽ đẩy cân bằng sang chiều thuận. Chất xúc tác chỉ giúp nhanh đạt cân bằng chứ không làm chuyển dịch cân bằng."
        }
      ]
    },
    {
      "unitId": "P12-U-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Dao động điều hòa con lắc lò xo)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Một con lắc lò xo nằm ngang không ma sát gồm vật nhỏ có khối lượng <strong>m = 400 g</strong> gắn vào đầu một lò xo nhẹ có độ cứng k. Kích thích cho vật dao động điều hòa quanh vị trí cân bằng O dọc theo trục Ox. Đồ thị mô tả sự phụ thuộc của li độ x (cm) theo thời gian t (s) được cho như hình dưới đây (lấy π<sup>2</sup> = 10):</p><div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><div class=\"text-xs sm:text-sm font-bold text-slate-700 mb-2 text-center\">Đồ thị li độ x (cm) theo thời gian t (s) của con lắc lò xo dao động điều hòa</div><svg viewBox=\"0 0 370 230\" class=\"w-full max-w-[370px] mx-auto block\" role=\"img\" aria-label=\"Đồ thị dao động điều hòa x(t) biên độ 4 cm chu kì 0,4 giây\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"55\" y1=\"192\" x2=\"335\" y2=\"192\"/><line x1=\"55\" y1=\"156\" x2=\"335\" y2=\"156\"/><line x1=\"55\" y1=\"84\" x2=\"335\" y2=\"84\"/><line x1=\"55\" y1=\"48\" x2=\"335\" y2=\"48\"/><line x1=\"99.0\" y1=\"36\" x2=\"99.0\" y2=\"204\"/><line x1=\"143.0\" y1=\"36\" x2=\"143.0\" y2=\"204\"/><line x1=\"187.0\" y1=\"36\" x2=\"187.0\" y2=\"204\"/><line x1=\"231.0\" y1=\"36\" x2=\"231.0\" y2=\"204\"/><line x1=\"275.0\" y1=\"36\" x2=\"275.0\" y2=\"204\"/><line x1=\"319.0\" y1=\"36\" x2=\"319.0\" y2=\"204\"/></g><line x1=\"42\" y1=\"120\" x2=\"348\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"348,120 340,116 340,124\" fill=\"#334155\"/><line x1=\"55\" y1=\"210\" x2=\"55\" y2=\"22\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"55,22 51,30 59,30\" fill=\"#334155\"/><line x1=\"55\" y1=\"48\" x2=\"275.0\" y2=\"48\" stroke=\"#94A3B8\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"55\" y1=\"192\" x2=\"187.0\" y2=\"192\" stroke=\"#94A3B8\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><path d=\"M 55.0,120.0 L 57.2,114.4 L 59.4,108.7 L 61.6,103.2 L 63.8,97.8 L 66.0,92.4 L 68.2,87.3 L 70.4,82.4 L 72.6,77.7 L 74.8,73.2 L 77.0,69.1 L 79.2,65.3 L 81.4,61.8 L 83.6,58.6 L 85.8,55.8 L 88.0,53.5 L 90.2,51.5 L 92.4,50.0 L 94.6,48.9 L 96.8,48.2 L 99.0,48.0 L 101.2,48.2 L 103.4,48.9 L 105.6,50.0 L 107.8,51.5 L 110.0,53.5 L 112.2,55.8 L 114.4,58.6 L 116.6,61.8 L 118.8,65.3 L 121.0,69.1 L 123.2,73.2 L 125.4,77.7 L 127.6,82.4 L 129.8,87.3 L 132.0,92.4 L 134.2,97.8 L 136.4,103.2 L 138.6,108.7 L 140.8,114.4 L 143.0,120.0 L 145.2,125.6 L 147.4,131.3 L 149.6,136.8 L 151.8,142.2 L 154.0,147.6 L 156.2,152.7 L 158.4,157.6 L 160.6,162.3 L 162.8,166.8 L 165.0,170.9 L 167.2,174.7 L 169.4,178.2 L 171.6,181.4 L 173.8,184.2 L 176.0,186.5 L 178.2,188.5 L 180.4,190.0 L 182.6,191.1 L 184.8,191.8 L 187.0,192.0 L 189.2,191.8 L 191.4,191.1 L 193.6,190.0 L 195.8,188.5 L 198.0,186.5 L 200.2,184.2 L 202.4,181.4 L 204.6,178.2 L 206.8,174.7 L 209.0,170.9 L 211.2,166.8 L 213.4,162.3 L 215.6,157.6 L 217.8,152.7 L 220.0,147.6 L 222.2,142.2 L 224.4,136.8 L 226.6,131.3 L 228.8,125.6 L 231.0,120.0 L 233.2,114.4 L 235.4,108.7 L 237.6,103.2 L 239.8,97.8 L 242.0,92.4 L 244.2,87.3 L 246.4,82.4 L 248.6,77.7 L 250.8,73.2 L 253.0,69.1 L 255.2,65.3 L 257.4,61.8 L 259.6,58.6 L 261.8,55.8 L 264.0,53.5 L 266.2,51.5 L 268.4,50.0 L 270.6,48.9 L 272.8,48.2 L 275.0,48.0 L 277.2,48.2 L 279.4,48.9 L 281.6,50.0 L 283.8,51.5 L 286.0,53.5 L 288.2,55.8 L 290.4,58.6 L 292.6,61.8 L 294.8,65.3 L 297.0,69.1 L 299.2,73.2 L 301.4,77.7 L 303.6,82.4 L 305.8,87.3 L 308.0,92.4 L 310.2,97.8 L 312.4,103.2 L 314.6,108.7 L 316.8,114.4 L 319.0,120.0\" fill=\"none\" stroke=\"#1E3A8A\" stroke-width=\"2.5\"/><circle cx=\"55\" cy=\"120\" r=\"3.5\" fill=\"#1E3A8A\"/><circle cx=\"99.0\" cy=\"48\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"187.0\" cy=\"192\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"231.0\" cy=\"120\" r=\"3.8\" fill=\"#059669\"/><circle cx=\"275.0\" cy=\"48\" r=\"4\" fill=\"#DC2626\"/><g font-family=\"system-ui, sans-serif\" font-size=\"10.5\" fill=\"#334155\"><text x=\"62\" y=\"29\" font-weight=\"700\">x (cm)</text><text x=\"342\" y=\"138\" font-weight=\"700\">t (s)</text><text x=\"45\" y=\"134\">O</text><text x=\"48\" y=\"52\" text-anchor=\"end\" font-weight=\"700\">+4</text><text x=\"48\" y=\"88\" text-anchor=\"end\">+2</text><text x=\"48\" y=\"160\" text-anchor=\"end\">−2</text><text x=\"48\" y=\"196\" text-anchor=\"end\" font-weight=\"700\">−4</text><text x=\"99.0\" y=\"135\" text-anchor=\"middle\" font-weight=\"600\">0,1</text><text x=\"143.0\" y=\"135\" text-anchor=\"middle\" font-weight=\"600\">0,2</text><text x=\"187.0\" y=\"114\" text-anchor=\"middle\" font-weight=\"600\">0,3</text><text x=\"231.0\" y=\"135\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#047857\">0,4</text><text x=\"275.0\" y=\"135\" text-anchor=\"middle\" font-weight=\"600\">0,5</text><text x=\"319.0\" y=\"135\" text-anchor=\"middle\" font-weight=\"600\">0,6</text></g></svg></div>",
      "questions": [
        {
          "id": "VACT27-P12-106",
          "number": 106,
          "difficulty": 1,
          "prompt": "Từ đồ thị dao động, biên độ A và tần số f của dao động điều hòa trên lần lượt là:",
          "options": [
            "A = 4 cm và f = 2,5 Hz.",
            "A = 4 cm và f = 0,4 Hz.",
            "A = 8 cm và f = 2,5 Hz.",
            "A = 4 cm và f = 5,0 Hz."
          ],
          "answer": 0,
          "explanation": "Đỉnh đồ thị đạt +4 cm và −4 cm ⇒ biên độ A = 4 cm. Vật thực hiện trọn vẹn 1 chu kì dao động từ t = 0 s đến t = 0,4 s (hoặc giữa hai đỉnh cực đại t = 0,1 s và t = 0,5 s) ⇒ T = 0,4 s ⇒ tần số f = 1 / T = 1 / 0,4 = 2,5 Hz."
        },
        {
          "id": "VACT27-P12-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Độ cứng k của lò xo và cơ năng toàn phần W của con lắc lò xo lần lượt bằng:",
          "options": [
            "k = 250 N/m và W = 200 mJ.",
            "k = 50 N/m và W = 40 mJ.",
            "k = 100 N/m và W = 80 mJ.",
            "k = 100 N/m và W = 160 mJ."
          ],
          "answer": 2,
          "explanation": "Tần số góc ω = 2π / T = 5π rad/s ⇒ ω<sup>2</sup> = 25π<sup>2</sup> = 250 (rad/s)<sup>2</sup>. Độ cứng lò xo k = m·ω<sup>2</sup> = 0,4 × 250 = 100 N/m. Cơ năng W = (1/2)·k·A<sup>2</sup> = 0,5 × 100 × (0,04)<sup>2</sup> = 0,08 J = 80 mJ."
        },
        {
          "id": "VACT27-P12-108",
          "number": 108,
          "difficulty": 3,
          "prompt": "Tại thời điểm vật đi qua vị trí có li độ |x| = 2 cm, tỉ số giữa động năng và thế năng (W<sub>đ</sub> / W<sub>t</sub>) cùng độ lớn lực kéo về tác dụng lên vật lần lượt là:",
          "options": [
            "3 và 2,0 N.",
            "3 và 4,0 N.",
            "1/3 và 2,0 N.",
            "1 và 2,0 N."
          ],
          "answer": 0,
          "explanation": "Tại |x| = 2 cm = A/2: thế năng W<sub>t</sub> = (1/2)kx<sup>2</sup> = (1/4)W ⇒ động năng W<sub>đ</sub> = W − W<sub>t</sub> = (3/4)W ⇒ tỉ số W<sub>đ</sub> / W<sub>t</sub> = 3. Độ lớn lực kéo về |F| = k|x| = 100 × 0,02 = 2,0 N."
        }
      ]
    },
    {
      "unitId": "P12-U-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Hô hấp hiếu khí & Lên men ở nấm men)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Nấm men bánh mì (<em>Saccharomyces cerevisiae</em>) là vi sinh vật kị khí không bắt buộc, có khả năng chuyển hóa đường glucose theo hai con đường tùy vào sự có mặt của khí O<sub>2</sub>. Khi có đủ O<sub>2</sub>, nấm men thực hiện <strong>hô hấp hiếu khí</strong> phân giải hoàn toàn glucose thành CO<sub>2</sub> và H<sub>2</sub>O, giải phóng lượng lớn năng lượng (khoảng 30–32 ATP/phân tử glucose). Khi thiếu O<sub>2</sub>, nấm men chuyển sang <strong>lên men rượu</strong> tạo ethanol và CO<sub>2</sub> nhưng chỉ thu được 2 ATP/phân tử glucose. Một nhóm sinh viên tiến hành thí nghiệm song song với lượng nấm men ban đầu giống hệt nhau trong hai bình chứa 500 mL dung dịch glucose 5% ở 30 °C trong 24 giờ và thu được kết quả sau:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng kết quả thí nghiệm nuôi cấy nấm men Saccharomyces cerevisiae trong 500 mL dung dịch glucose 5% ở 30 °C sau 24 giờ</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Bình thí nghiệm</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Điều kiện khí O₂</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Glucose tiêu thụ (g)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Ethanol tạo thành (g)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Sinh khối nấm men tăng thêm (g)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Bình I</td><td class=\"py-2 px-2.5 sm:px-3\">Sục khí O₂ liên tục</td><td class=\"py-2 px-2.5 sm:px-3\">10,0</td><td class=\"py-2 px-2.5 sm:px-3\">0,0</td><td class=\"py-2 px-2.5 sm:px-3\">4,8</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Bình II</td><td class=\"py-2 px-2.5 sm:px-3\">Đậy kín hoàn toàn (kị khí)</td><td class=\"py-2 px-2.5 sm:px-3\">22,0</td><td class=\"py-2 px-2.5 sm:px-3\">10,2</td><td class=\"py-2 px-2.5 sm:px-3\">0,6</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P12-109",
          "number": 109,
          "difficulty": 1,
          "prompt": "So sánh kết quả hai bình thí nghiệm, sinh khối nấm men tăng thêm ở Bình I (hiếu khí) lớn gấp bao nhiêu lần so với Bình II (kị khí)?",
          "options": [
            "4 lần.",
            "6 lần.",
            "8 lần.",
            "10 lần."
          ],
          "answer": 2,
          "explanation": "Từ bảng số liệu: sinh khối tăng thêm ở Bình I là 4,8 g và ở Bình II là 0,6 g ⇒ tỉ lệ = 4,8 / 0,6 = 8 lần."
        },
        {
          "id": "VACT27-P12-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Tại sao ở Bình II (đậy kín không có O<sub>2</sub>), nấm men lại tiêu thụ lượng đường glucose cao hơn gấp đôi Bình I (22,0 g so với 10,0 g) nhưng sinh khối tăng thêm lại rất thấp (chỉ 0,6 g)?",
          "options": [
            "Vì trong điều kiện kị khí, nấm men không sử dụng glucose làm nguồn năng lượng mà chỉ thải ra ngoài.",
            "Vì khí O₂ ở Bình I đã phá hủy toàn bộ lượng đường glucose trước khi nấm men kịp hấp thụ.",
            "Vì lên men kị khí chỉ thu được 2 ATP trên mỗi phân tử glucose (thấp hơn rất nhiều so với hô hấp hiếu khí), nên tế bào phải phân giải rất nhiều glucose mới đủ năng lượng duy trì sống và sinh trưởng hạn chế.",
            "Vì ethanol tạo ra ở Bình I đã tiêu diệt hết tế bào nấm men."
          ],
          "answer": 2,
          "explanation": "Hiệu suất tạo ATP của lên men (2 ATP/glucose) rất nhỏ so với hô hấp hiếu khí (30–32 ATP/glucose), do đó để tồn tại nấm men kị khí tiêu thụ glucose ồ ạt (hiệu ứng Pasteur) nhưng năng lượng dư cho sinh sản, tăng sinh khối lại rất ít."
        },
        {
          "id": "VACT27-P12-111",
          "number": 111,
          "difficulty": 2,
          "prompt": "Từ nguyên lý sinh học và bảng kết quả trên, trong sản xuất <strong>rượu vang công nghiệp</strong> từ nước nho bằng nấm men, quy trình hợp lý nhất để tối ưu hiệu suất tạo ethanol là gì?",
          "options": [
            "Giai đoạn đầu cho thoáng khí nhẹ để nhân nhanh sinh khối nấm men, sau đó đậy kín (tạo môi trường kị khí) để nấm men chuyển hóa đường thành ethanol.",
            "Sục khí O₂ tinh khiết liên tục từ đầu đến cuối quá trình lên men để tạo thật nhiều ethanol.",
            "Loại bỏ hoàn toàn đường glucose khỏi nước nho trước khi bổ sung nấm men.",
            "Đun sôi nước nho cùng nấm men ở 100 °C suốt 24 giờ để tăng tốc độ phản ứng."
          ],
          "answer": 0,
          "explanation": "Giai đoạn đầu có O₂ giúp quần thể nấm men sinh sôi nhanh nhờ hô hấp hiếu khí; sau đó chuyển sang đậy kín kị khí buộc nấm men lên men tạo ethanol (nếu sục O₂ liên tục như Bình I sẽ không thu được ethanol)."
        }
      ]
    },
    {
      "unitId": "P12-U-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Kinh tế biển & Đô thị hóa ven biển Việt Nam)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Với đường bờ biển dài hơn 3.260 km trải dài qua 28 tỉnh, thành phố cùng vùng đặc quyền kinh tế rộng lớn và nằm sát tuyến hàng hải quốc tế nhộn nhịp trên Biển Đông, Việt Nam sở hữu tiềm năng to lớn để phát triển kinh tế biển xanh. Trong những năm qua, hệ thống cảng nước sâu như Lạch Huyện (Hải Phòng), Cái Mép – Thị Vải (Bà Rịa – Vũng Tàu), các khu kinh tế ven biển và ngành du lịch biển – đảo đã trở thành động lực tăng trưởng quan trọng của nền kinh tế quốc gia.</p><p>Tuy nhiên, quá trình đô thị hóa nhanh và phát triển nóng ở dải ven biển cũng đang tạo ra sức ép nặng nề lên hệ sinh thái biển. Rừng ngập mặn ven bờ bị thu hẹp để nhường chỗ cho dự án hạ tầng và nuôi trồng thủy sản tự phát làm suy giảm “lá chắn xanh” chống xói lở bờ biển; rác thải nhựa đại dương và nước thải sinh hoạt chưa qua xử lý làm suy thoái nhiều rạn san hô quý. Do đó, Chiến lược phát triển bền vững kinh tế biển Việt Nam đến năm 2030 xác định chuyển mạnh từ khai thác tận thu gần bờ sang nuôi trồng công nghệ cao, đánh bắt xa bờ gắn với bảo vệ chủ quyền, mở rộng các khu bảo tồn biển và phát triển điện gió ngoài khơi.</p>",
      "questions": [
        {
          "id": "VACT27-P12-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Theo đoạn thông tin, đâu là một trong những lợi thế tự nhiên và vị trí địa lí nền tảng giúp Việt Nam phát triển mạnh kinh tế hàng hải và cảng nước sâu?",
          "options": [
            "Việt Nam không chịu tác động của bão nhiệt đới và xói lở bờ biển.",
            "Hệ thống rừng ngập mặn đã phủ kín 100% diện tích đất liền ven biển.",
            "Đường bờ biển dài hơn 3.260 km và nằm sát tuyến hàng hải quốc tế nhộn nhịp trên Biển Đông.",
            "Toàn bộ 63 tỉnh, thành phố của Việt Nam đều tiếp giáp trực tiếp với Biển Đông."
          ],
          "answer": 2,
          "explanation": "Đoạn 1 nêu rõ đường bờ biển dài hơn 3.260 km (qua 28 tỉnh, thành phố), vùng đặc quyền kinh tế rộng lớn và vị trí sát tuyến hàng hải quốc tế trên Biển Đông."
        },
        {
          "id": "VACT27-P12-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Hệ quả trực tiếp nào được nêu trong đoạn 2 khi diện tích rừng ngập mặn ven bờ bị thu hẹp do phát triển nóng?",
          "options": [
            "Giúp các rạn san hô ven bờ phát triển đa dạng và nhanh hơn.",
            "Làm tăng nhanh sản lượng đánh bắt cá ngừ đại dương ở vùng biển xa bờ.",
            "Loại bỏ hoàn toàn lượng rác thải nhựa đại dương tại các cảng biển lớn.",
            "Làm suy giảm “lá chắn xanh” tự nhiên bảo vệ bờ biển, gia tăng nguy cơ xói lở bờ biển."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 chỉ rõ rừng ngập mặn bị thu hẹp để nhường chỗ cho hạ tầng và nuôi trồng tự phát làm suy giảm 'lá chắn xanh' chống xói lở bờ biển."
        },
        {
          "id": "VACT27-P12-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Định hướng nào sau đây phù hợp với mục tiêu <strong>kinh tế biển xanh và bền vững</strong> đến năm 2030 được đề cập ở cuối văn bản?",
          "options": [
            "Tăng cường khai thác tận thu thủy sản ven bờ bằng lưới mắt nhỏ để tối đa hóa sản lượng ngắn hạn.",
            "Ngừng hoàn toàn hoạt động vận tải biển và đóng cửa các cảng nước sâu như Lạch Huyện, Cái Mép – Thị Vải.",
            "Thay thế toàn bộ các rạn san hô tự nhiên bằng các công trình lấn biển nhân tạo.",
            "Chuyển sang nuôi trồng biển công nghệ cao, đánh bắt xa bờ gắn với bảo vệ chủ quyền, mở rộng khu bảo tồn biển và phát triển điện gió ngoài khơi."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 chốt rõ bốn định hướng phát triển bền vững: nuôi trồng công nghệ cao, đánh bắt xa bờ gắn bảo vệ chủ quyền, mở rộng khu bảo tồn biển và phát triển điện gió ngoài khơi."
        }
      ]
    },
    {
      "unitId": "P12-U-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Liên hợp quốc và Trật tự thế giới sau 1945)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Khi Chiến tranh thế giới thứ hai bước vào giai đoạn kết thúc, yêu cầu thiết lập một tổ chức quốc tế rộng lớn nhằm ngăn chặn thảm họa chiến tranh mới và duy trì nền hòa bình bền vững trở nên cấp thiết hơn bao giờ hết. Tại Hội nghị Xan Phran-xi-xcô (Mỹ) diễn ra từ tháng 4 đến tháng 6/1945, đại biểu của 50 quốc gia đã thông qua <em>Hiến chương Liên hợp quốc</em>; tổ chức này chính thức đi vào hoạt động từ ngày <strong>24/10/1945</strong>.</p><p>Hiến chương xác định các nguyên tắc hoạt động cơ bản của Liên hợp quốc như: bình đẳng chủ quyền giữa các quốc gia, tôn trọng toàn vẹn lãnh thổ và độc lập chính trị, giải quyết các tranh chấp quốc tế bằng biện pháp hòa bình và không can thiệp vào công việc nội bộ của các nước. Trong cơ cấu tổ chức, <strong>Hội đồng Bảo an</strong> giữ vai trò trọng yếu trong việc duy trì hòa bình và an ninh quốc tế, hoạt động theo nguyên tắc nhất trí giữa 5 ủy viên thường trực (Liên Xô trước đây – nay là Liên bang Nga, Mỹ, Anh, Pháp, Trung Quốc). Việt Nam chính thức gia nhập Liên hợp quốc vào tháng <strong>9/1977</strong> và ngày càng đóng góp tích cực, từng hai lần đảm nhiệm vai trò Ủy viên không thường trực Hội đồng Bảo an và cử lực lượng tham gia hoạt động gìn giữ hòa bình tại châu Phi.</p>",
      "questions": [
        {
          "id": "VACT27-P12-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Mục tiêu bao trùm thúc đẩy các quốc gia thành lập tổ chức Liên hợp quốc vào năm 1945 là gì?",
          "options": [
            "Phân chia lại hệ thống thuộc địa cũ ở châu Á và châu Phi cho các cường quốc.",
            "Thành lập một liên minh quân sự khép kín chỉ dành cho các nước châu Âu.",
            "Duy trì hòa bình, an ninh quốc tế và ngăn chặn nguy cơ bùng nổ một cuộc chiến tranh thế giới mới.",
            "Xây dựng một đồng tiền chung duy nhất thay thế toàn bộ tiền tệ của 50 quốc gia sáng lập."
          ],
          "answer": 2,
          "explanation": "Đoạn 1 nêu rõ Liên hợp quốc ra đời từ yêu cầu cấp thiết cuối Chiến tranh thế giới thứ hai nhằm ngăn chặn thảm họa chiến tranh mới và duy trì hòa bình, an ninh quốc tế bền vững."
        },
        {
          "id": "VACT27-P12-116",
          "number": 116,
          "difficulty": 2,
          "prompt": "Cơ quan nào của Liên hợp quốc giữ vai trò trọng yếu trong việc duy trì hòa bình, an ninh quốc tế và vận hành theo nguyên tắc nhất trí của 5 ủy viên thường trực?",
          "options": [
            "Hội đồng Kinh tế và Xã hội.",
            "Tòa án Quốc tế.",
            "Ban Thư ký Liên hợp quốc.",
            "Hội đồng Bảo an Liên hợp quốc."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 khẳng định Hội đồng Bảo an giữ vai trò trọng yếu về hòa bình – an ninh quốc tế, hoạt động theo nguyên tắc nhất trí của 5 nước ủy viên thường trực (Nga, Mỹ, Anh, Pháp, Trung Quốc)."
        },
        {
          "id": "VACT27-P12-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Chi tiết Việt Nam từng hai lần làm Ủy viên không thường trực Hội đồng Bảo an và cử lực lượng gìn giữ hòa bình tại châu Phi thể hiện điều gì về vị thế của Việt Nam tại Liên hợp quốc?",
          "options": [
            "Việt Nam là một trong 50 nước sáng lập ký Hiến chương tại Xan Phran-xi-xcô năm 1945.",
            "Việt Nam là thành viên tích cực, có trách nhiệm, ngày càng nâng cao uy tín quốc tế kể từ khi gia nhập năm 1977.",
            "Việt Nam là một trong 5 ủy viên thường trực có quyền phủ quyết của Hội đồng Bảo an.",
            "Việt Nam chỉ tham gia Liên hợp quốc trong lĩnh vực cứu trợ nhân đạo mà không tham gia vấn đề an ninh."
          ],
          "answer": 1,
          "explanation": "Việt Nam gia nhập Liên hợp quốc tháng 9/1977 và đã phát triển thành một thành viên chủ động, đóng góp trách nhiệm vào hòa bình và an ninh chung của cộng đồng quốc tế."
        }
      ]
    },
    {
      "unitId": "P12-U-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Bảo vệ người tiêu dùng & Sở hữu trí tuệ)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Cơ sở sản xuất trà thảo mộc <strong>Hương Quế</strong> đã đăng ký bảo hộ nhãn hiệu độc quyền hợp pháp tại Cục Sở hữu trí tuệ và niêm yết công khai thành phần, ngày sản xuất, hạn sử dụng cùng giá bán trên gian hàng thương mại điện tử chính hãng. Gần đây, cơ sở phát hiện tài khoản trực tuyến <strong>K</strong> tự ý sử dụng bao bì, logo gần như trùng khớp với nhãn hiệu Hương Quế để bán loại trà kém chất lượng, không rõ nguồn gốc với giá rẻ hơn một nửa.</p><p>Chị Hà — một khách hàng đặt mua nhầm 2 hộp trà từ tài khoản K vì tưởng hàng chính hãng — đã giữ lại hóa đơn điện tử, quay video mở hộp làm chứng cứ rồi gửi khiếu nại lên sàn thương mại điện tử yêu cầu hoàn tiền, đồng thời báo tin cho cơ sở Hương Quế và cơ quan Quản lí thị trường. Sau khi xác minh, sàn thương mại điện tử đã khóa vĩnh viễn gian hàng K và hoàn trả đủ tiền cho chị Hà; cơ quan chức năng lập biên bản xử phạt hành chính và tịch thu toàn bộ lô hàng giả của chủ tài khoản K.</p>",
      "questions": [
        {
          "id": "VACT27-P12-118",
          "number": 118,
          "difficulty": 1,
          "prompt": "Hành vi của tài khoản <strong>K</strong> sử dụng bao bì, logo gần như trùng khớp với nhãn hiệu đã đăng ký của cơ sở Hương Quế để bán trà kém chất lượng đã trực tiếp vi phạm quy định pháp luật nào?",
          "options": [
            "Chỉ là tranh chấp dân sự nội bộ giữa chị Hà và cơ sở Hương Quế.",
            "Quyền tự do sáng tạo thiết kế bao bì của các hộ kinh doanh cá thể.",
            "Xâm phạm quyền sở hữu trí tuệ về nhãn hiệu, cạnh tranh không lành mạnh và lừa dối người tiêu dùng.",
            "Hành vi cạnh tranh lành mạnh giúp giảm giá thành sản phẩm trên thị trường."
          ],
          "answer": 2,
          "explanation": "Nhãn hiệu Hương Quế đã được đăng ký bảo hộ độc quyền hợp pháp; việc làm nhái logo, bao bì để bán hàng giả vừa xâm phạm quyền sở hữu trí tuệ, vừa là cạnh tranh không lành mạnh và xâm hại quyền lợi người tiêu dùng."
        },
        {
          "id": "VACT27-P12-119",
          "number": 119,
          "difficulty": 2,
          "prompt": "Việc chị Hà lưu giữ hóa đơn điện tử, quay video mở hộp và gửi khiếu nại yêu cầu hoàn tiền thể hiện chị đang thực hiện đúng quyền nào của người tiêu dùng theo pháp luật Việt Nam?",
          "options": [
            "Quyền đăng tải thông tin sai sự thật về các doanh nghiệp khác trên mạng xã hội.",
            "Quyền yêu cầu cơ sở Hương Quế phải hoàn tiền dù chị không mua hàng từ cơ sở này.",
            "Quyền được khiếu nại, tố cáo và yêu cầu bồi thường thiệt hại, hoàn tiền khi hàng hóa không đúng chất lượng, nguồn gốc như quảng cáo.",
            "Quyền tự ý xâm nhập vào kho hàng của người bán để thu giữ tài sản."
          ],
          "answer": 2,
          "explanation": "Luật Bảo vệ quyền lợi người tiêu dùng bảo đảm quyền được thông tin trung thực, quyền khiếu nại, tố cáo và yêu cầu hoàn trả/bồi thường khi mua phải hàng giả, hàng kém chất lượng."
        },
        {
          "id": "VACT27-P12-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Việc cơ quan Quản lí thị trường kiểm tra, xử phạt hành chính và tịch thu toàn bộ lô hàng giả của chủ tài khoản K thể hiện vai trò nào của Nhà nước trong nền kinh tế thị trường?",
          "options": [
            "Cấm hoàn toàn hoạt động kinh doanh qua các sàn thương mại điện tử.",
            "Bảo đảm môi trường cạnh tranh lành mạnh, bảo vệ quyền sở hữu trí tuệ của doanh nghiệp chân chính và quyền lợi hợp pháp của người tiêu dùng.",
            "Can thiệp hành chính làm hạn chế quyền tự do kinh doanh hợp pháp của công dân.",
            "Trực tiếp ấn định một mức giá bán duy nhất cho mọi sản phẩm trà trên thị trường."
          ],
          "answer": 1,
          "explanation": "Nhà nước sử dụng pháp luật và công cụ quản lí thị trường để chống hàng giả, xử lý cạnh tranh không lành mạnh, bảo vệ doanh nghiệp làm ăn chân chính và người tiêu dùng."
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
