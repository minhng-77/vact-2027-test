/*
 * V-ACT 2027 — Verified Question Pack 03 (120 câu mới hoàn toàn, chuẩn phân hóa cao)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 30 Tiếng Việt (có đọc hiểu so sánh 2 văn bản) + 30 Tiếng Anh + 30 Toán + 12 Logic/Số liệu + 18 Suy luận KH.
 * Tự động đăng ký vào window.VACT_QUESTION_PACKS để ghép kho Multi-Pack và tự động cập nhật 10 đề cố định + đề ngẫu nhiên.
 */
(function (global) {
  "use strict";

  const PACK_03 = {
  "packId": "pack-03",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank — Pack 03 (120 câu mới chuẩn nâng cao)",
    "version": "2.2.0",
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
      "level1_nhanBiet": 15,
      "level2_thongHieu": 86,
      "level3_vanDung": 19,
      "level4_vanDungCao": 0
    },
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "U3-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Truyền thuyết lịch sử",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-001",
          "number": 1,
          "difficulty": 2,
          "prompt": "Trong truyền thuyết <em>An Dương Vương và Mị Châu – Trọng Thủy</em>, chi tiết kết thúc “máu Mị Châu chảy xuống biển thành ngọc trai, nước giếng Trọng Thủy rửa ngọc trai thêm sáng” thể hiện thái độ đánh giá nào của nhân dân xưa?",
          "options": [
            "Phê phán gay gắt toàn bộ triều đại Âu Lạc vì đã để mất thành Cổ Loa vào tay Triệu Đà.",
            "Khẳng định rằng mọi sai lầm trong việc giữ nước đều có thể được xóa bỏ nhờ tình yêu đôi lứa.",
            "Ca ngợi mưu kế gián điệp khôn ngoan của Trọng Thủy trong cuộc chinh phục phương Nam.",
            "Vừa nghiêm khắc trừng phạt sự mất cảnh giác gây họa mất nước, vừa bao dung chứng giám cho tấm lòng trong trắng của Mị Châu."
          ],
          "answer": 3,
          "explanation": "Truyền thuyết xử lý hài hòa giữa công và tư: Mị Châu phải chịu án chém vì vô tình tiếp tay cho giặc, nhưng hình ảnh 'ngọc trai – giếng nước' lại là cách nhân dân minh oan cho tấm lòng ngây thơ, ngay thẳng của nàng."
        }
      ]
    },
    {
      "unitId": "U3-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Nghệ thuật sân khấu - Đặc trưng Chèo cổ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Nhận định nào sau đây phản ánh <strong>đúng nhất</strong> đặc trưng hệ thống nhân vật của nghệ thuật sân khấu <strong>Chèo cổ</strong> Việt Nam?",
          "options": [
            "Nhân vật không có lời thoại trực tiếp mà chỉ biểu đạt câu chuyện thông qua vũ đạo câm và âm nhạc.",
            "Nhân vật luôn có diễn biến tâm lý phức tạp, thay đổi bản chất hoàn toàn qua từng hồi kịch như kịch nói hiện đại.",
            "Nhân vật chủ yếu là các vị hoàng đế, võ tướng uy nghi với lối hóa trang vằn vện đặc trưng của tuồng cung đình.",
            "Nhân vật được xây dựng với tính cách ước lệ, ổn định theo từng loại vai (đào thương, đào lệch, kép, hề, mụ, lão)."
          ],
          "answer": 3,
          "explanation": "Sân khấu Chèo cổ có tính ước lệ cao với hệ thống loại vai định hình sẵn (đào thương đoan trang, đào lệch lẳng lơ/phá cách, kép hiếu học, vai hề châm biếm...), tính cách nhân vật cơ bản nhất quán theo loại vai."
        }
      ]
    },
    {
      "unitId": "U3-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Sử thi Tây Nguyên",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Trong trích đoạn <em>Chiến thắng Mtao Mxây</em> (sử thi <em>Đăm Săn</em>), việc người kể sử dụng dày đặc các hình ảnh so sánh phóng đại như <em>“múa chạy nước kiệu quả núi ba lần rạn nứt, ba đồi tranh bật rễ bay tung”</em> nhằm mục đích nghệ thuật chính là gì?",
          "options": [
            "Tái hiện chân thực kỹ thuật luyện tập võ nghệ thường ngày của thanh niên buôn làng.",
            "Châm biếm thói khoe khoang sức mạnh của các tù trưởng trong các cuộc giao tranh bộ tộc.",
            "Khắc họa nỗi sợ hãi của các nô lệ trước thiên tai và sự khắc nghiệt của núi rừng Tây Nguyên.",
            "Tô đậm tầm vóc kỳ vĩ, sức mạnh siêu phàm mang tính lý tưởng hóa của người anh hùng cộng đồng."
          ],
          "answer": 3,
          "explanation": "Lối so sánh – phóng đại tầm vũ trụ là bút pháp đặc trưng của sử thi nhằm lý tưởng hóa người anh hùng Đăm Săn, biến chàng thành biểu tượng cho sức mạnh và khát vọng của cả cộng đồng Ê-đê."
        }
      ]
    },
    {
      "unitId": "U3-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Hịch tướng sĩ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Trong <em>Hịch tướng sĩ</em> của Trần Quốc Tuấn, nghệ thuật lập luận đạt sức thuyết phục mãnh liệt nhất nhờ sự kết hợp nhuần nhuyễn giữa yếu tố nào?",
          "options": [
            "Sự kết hợp giữa bút pháp tả cảnh ngụ tình tinh tế và ngôn ngữ đối thoại đời thường.",
            "Sự kết hợp giữa giọng điệu bi lụy xót xa và lời khuyên ẩn dật tránh xa vòng danh lợi.",
            "Sự kết hợp giữa tiếng cười trào phúng sâu cay và lối kể chuyện kỳ ảo giàu yếu tố hoang đường.",
            "Sự kết hợp giữa lý lẽ sắc bén, đanh thép với tình cảm chân thành, vừa nghiêm khắc phê phán vừa thiết tha kêu gọi."
          ],
          "answer": 3,
          "explanation": "Hịch tướng sĩ là đỉnh cao văn chính luận trung đại: kết cấu biền ngẫu chặt chẽ, lý lẽ rạch ròi (nêu gương trung thần, vạch tội giặc, chỉ rõ lợi hại) hòa quyện cùng tâm huyết rực cháy của vị chủ tướng."
        }
      ]
    },
    {
      "unitId": "U3-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Hồ Xuân Hương",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Đọc hai câu cuối bài thơ <em>Bánh trôi nước</em> của Hồ Xuân Hương:<br><em>“Rắn nát mặc dầu tay kẻ nặn,<br>Mà em vẫn giữ tấm lòng son.”</em><br>Hai câu thơ thể hiện rõ nhất tầng nghĩa nhân văn nào?",
          "options": [
            "Sự cam chịu hoàn toàn trước mọi sắp đặt nghiệt ngã của lễ giáo phong kiến đương thời.",
            "Bộc lộ tâm trạng oán trách số phận ngắn ngủi mà không tìm thấy niềm tin vào giá trị bản thân.",
            "Hướng dẫn kinh nghiệm dân gian để giữ cho nhân đường phên bên trong bánh không bị chảy khi luộc.",
            "Khẳng định phẩm chất son sắt, thủy chung và bản lĩnh giữ gìn nhân phẩm của người phụ nữ dù số phận bị lệ thuộc."
          ],
          "answer": 3,
          "explanation": "Dù thân phận phụ thuộc ('rắn nát mặc dầu tay kẻ nặn'), cặp từ 'mà... vẫn' khẳng định mạnh mẽ vẻ đẹp tâm hồn trong sáng, thủy chung và ý thức tự tôn của người phụ nữ."
        }
      ]
    },
    {
      "unitId": "U3-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ thu Nguyễn Khuyến",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-006",
          "number": 6,
          "difficulty": 3,
          "prompt": "Trong bài thơ <em>Câu cá mùa thu (Thu điếu)</em> của Nguyễn Khuyến, việc tác giả sử dụng liên tiếp các vần <strong>“eo”</strong> (<em>trong veo, bé tẻo teo, hơi gợn tí, khẽ đưa vèo, đâu đớp động</em>) kết hợp không gian thu hẹp dần từ mặt ao đến chiếc thuyền nan gợi hiệu ứng nghệ thuật chủ đạo nào?",
          "options": [
            "Tạo âm hưởng hào sảng, rộng mở, biểu đạt khát vọng chinh phục không gian bao la.",
            "Phơi bày thái độ châm biếm sắc lạnh đối với tầng lớp quan lại nơi chốn thị thành.",
            "Thể hiện nhịp điệu hối hả, náo nhiệt của đời sống lao động nông thôn vào vụ mùa thu hoạch.",
            "Khắc họa không gian làng quê thanh vắng, tĩnh lặng, đồng thời gợi cảm giác khép kín, u ẩn trong tâm thế ẩn dật của nhà thơ."
          ],
          "answer": 3,
          "explanation": "Vần tử vận 'eo' hiếm và khó gieo góp phần thu nhỏ không gian về điểm tụ yên ắng, qua đó thể hiện tinh tế vẻ đẹp thanh sơ của đồng bằng Bắc Bộ lẫn nỗi u hoài, thu mình thời thế của Nguyễn Khuyến."
        }
      ]
    },
    {
      "unitId": "U3-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Điểm nhìn trần thuật (Nam Cao)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-007",
          "number": 7,
          "difficulty": 3,
          "prompt": "Trong truyện ngắn <em>Lão Hạc</em> của Nam Cao, việc tác giả lựa chọn <strong>nhân vật ông giáo</strong> làm người kể chuyện ngôi thứ nhất (xưng “tôi”) mang lại ưu thế nghệ thuật nổi bật nào?",
          "options": [
            "Giúp câu chuyện hoàn toàn mang tính khách quan lạnh lùng, không pha lẫn bất kỳ cảm xúc chủ quan nào.",
            "Chuyển trọng tâm truyện từ số phận người nông dân nghèo sang cuộc sống xa hoa của giới thượng lưu.",
            "Che giấu hoàn toàn nguyên nhân dẫn đến cái chết của lão Hạc cho đến khi kết thúc tác phẩm.",
            "Tạo điểm nhìn gần gũi, đáng tin cậy của một trí thức giàu trắc ẩn, vừa trực tiếp chứng kiến bi kịch vừa bày tỏ những suy tư nhân đạo sâu sắc."
          ],
          "answer": 3,
          "explanation": "Ông giáo vừa là hàng xóm thân cận trực tiếp nghe lão Hạc gửi gắm, vừa là người trí thức biết tự phản tỉnh ('chao ôi! đối với những người ở quanh ta...'), tạo nên chiều sâu triết lý và cảm hứng nhân đạo."
        }
      ]
    },
    {
      "unitId": "U3-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Cấu tứ thơ Mới (Xuân Diệu)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-008",
          "number": 8,
          "difficulty": 3,
          "prompt": "Nhận định nào sau đây khái quát <strong>đúng nhất</strong> mạch <strong>cấu tứ</strong> của bài thơ <em>Vội vàng</em> (Xuân Diệu)?",
          "options": [
            "Triển khai theo trình tự bốn mùa xuân – hạ – thu – đông để chứng minh quy luật tuần hoàn vĩnh cửu không đổi của tự nhiên.",
            "Mở đầu bằng nỗi buồn chia ly ở bến sông, tiếp nối bằng ký ức tuổi thơ êm đềm và khép lại bằng tâm thế buông bỏ trần thế.",
            "Đi từ khát vọng đoạt quyền tạo hóa để giữ mùa xuân ở lại, qua nỗi âu lo trước sự trôi chảy một chiều của thời gian, đến lời giục giã sống cuống quýt, tận hiến từng khoảnh khắc tuổi trẻ.",
            "Khởi đầu từ thái độ hoài nghi cuộc sống hiện đại rồi quay về ca ngợi chuẩn mực đạo đức cổ điển của xã hội phong kiến."
          ],
          "answer": 2,
          "explanation": "Cấu tứ của Vội vàng vận động logic và mãnh liệt: (1) Khát vọng 'tắt nắng, buộc gió' vì yêu thiên đường trần thế → (2) Nhận thức sắc lạnh về thời gian tuyến tính một đi không trở lại → (3) Khát khao sống vội vàng, giao cảm tối đa với mùa xuân cuộc đời."
        }
      ]
    },
    {
      "unitId": "U3-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Kịch Lưu Quang Vũ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-009",
          "number": 9,
          "difficulty": 2,
          "prompt": "Trong trích đoạn kịch <em>Hồn Trương Ba, da hàng thịt</em> của Lưu Quang Vũ, xung đột bi kịch trung tâm làm nên chiều sâu triết lý của tác phẩm là gì?",
          "options": [
            "Mâu thuẫn quyền lợi kinh tế giữa gia đình ông Trương Ba và gia đình anh hàng thịt sau khi đổi xác.",
            "Xung đột thế hệ thông thường giữa người ông bảo thủ và đứa cháu gái có tư tưởng hiện đại.",
            "Cuộc đấu tranh giành quyền cai quản cõi trần giữa Đế Thích và Nam Tào trên thiên đình.",
            "Sự giằng xé nghiệt ngã giữa linh hồn thanh cao, ngay thẳng với thể xác dung tục xa lạ, đặt ra khát vọng được sống là chính mình một cách trọn vẹn."
          ],
          "answer": 3,
          "explanation": "Bi kịch lớn nhất của Trương Ba không phải cái chết thể xác mà là cảnh 'bên trong một đằng, bên ngoài một nẻo', dẫn tới lời khẳng định triết lý: 'Không thể bên trong một đằng, bên ngoài một nẻo được. Tôi muốn được là tôi toàn vẹn'."
        }
      ]
    },
    {
      "unitId": "U3-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Tùy bút Nguyễn Tuân",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Trong tùy bút <em>Người lái đò Sông Đà</em> của Nguyễn Tuân, việc nhà văn vận dụng liên hoàn vốn từ vựng của nhiều ngành khác nhau (quân sự, võ thuật, điện ảnh, thể thao, hội họa) để miêu tả cảnh vượt thác nhằm thể hiện rõ nhất đặc điểm phong cách nào?",
          "options": [
            "Phong cách bình dị, mộc mạc, hạn chế tối đa các biện pháp tu từ để đảm bảo tính báo chí khách quan.",
            "Phong cách ước lệ cổ điển tuân thủ nghiêm ngặt khuôn mẫu thi pháp thời trung đại.",
            "Phong cách trào phúng sắc lạnh nhằm châm biếm sự khắc nghiệt của thiên nhiên vùng núi Tây Bắc.",
            "Phong cách tài hoa, uyên bác, luôn tìm kiếm và tôn vinh vẻ đẹp phi thường ở cả thiên nhiên lẫn người lao động."
          ],
          "answer": 3,
          "explanation": "Sự huy động tri thức liên ngành phong phú là dấu ấn đặc trưng của phong cách tài hoa, uyên bác của Nguyễn Tuân, biến công việc chèo đò thành nghệ thuật và người lái đò thành nghệ sĩ."
        }
      ]
    },
    {
      "unitId": "U3-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Phân biệt Đề tài và Chủ đề",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Trong lí luận văn học, nhận định nào sau đây phân biệt <strong>chính xác</strong> giữa hai khái niệm <strong>đề tài</strong> và <strong>chủ đề</strong> của một tác phẩm?",
          "options": [
            "Đề tài là vấn đề tư tưởng cốt lõi nhà văn muốn gửi gắm; còn chủ đề là phạm vi hiện thực đời sống được phản ánh.",
            "Đề tài và chủ đề là hai thuật ngữ đồng nghĩa tuyệt đối, có thể thay thế cho nhau trong mọi phân tích văn bản.",
            "Đề tài chỉ xuất hiện trong các tác phẩm truyện ngắn; còn chủ đề chỉ tồn tại trong các bài thơ trữ tình.",
            "Đề tài là phạm vi hiện thực đời sống được lựa chọn miêu tả; còn chủ đề là vấn đề cơ bản, tư tưởng cốt lõi mà tác giả đặt ra thông qua phạm vi hiện thực đó."
          ],
          "answer": 3,
          "explanation": "Đề tài trả lời câu hỏi 'tác phẩm viết về mảng đời sống nào?' (ví dụ: người nông dân trước 1945), còn chủ đề trả lời 'tác phẩm nêu lên vấn đề bản chất, tư tưởng gì từ mảng đời sống ấy?'."
        }
      ]
    },
    {
      "unitId": "U3-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản học thuật - Vai trò của cước chú",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-012",
          "number": 12,
          "difficulty": 1,
          "prompt": "Trong các văn bản văn học trung đại hoặc văn bản nghiên cứu khoa học, phần <strong>cước chú (chú thích ở chân trang)</strong> giữ chức năng chính là gì?",
          "options": [
            "Thay thế hoàn toàn phần kết luận của văn bản chính để rút ngắn dung lượng bài viết.",
            "Trang trí bố cục trang in và tăng độ dài hình thức cho văn bản học thuật.",
            "Liệt kê toàn bộ ý kiến phản bác của độc giả đối với quan điểm của tác giả bài viết.",
            "Giải nghĩa từ cổ, điển cố, thuật ngữ chuyên môn hoặc cung cấp nguồn trích dẫn mà không làm gián đoạn mạch đọc chính."
          ],
          "answer": 3,
          "explanation": "Cước chú đặt ở chân trang giúp người đọc tra cứu nhanh nghĩa của từ ngữ khó, điển tích, thuật ngữ hay nguồn tài liệu tham khảo mà vẫn giữ liền mạch cho văn bản chính."
        }
      ]
    },
    {
      "unitId": "U3-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi lặp nghĩa thừa từ (Pleonasm)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-013",
          "number": 13,
          "difficulty": 2,
          "prompt": "Câu nào sau đây <strong>không</strong> mắc lỗi lặp nghĩa thừa từ?",
          "options": [
            "Hội nghị đã nhất trí đồng thuận thông qua phương án cải tổ quy trình tuyển sinh mới.",
            "Nhà trường cần có giải pháp cấp bách khẩn cấp để giảm ùn tắc giao thông trước cổng trường.",
            "Các nhà nghiên cứu đang triển khai thử nghiệm công nghệ lưu trữ năng lượng sạch thế hệ mới.",
            "Kế hoạch này mang lại nhiều lợi ích thiết thực cụ thể cho học sinh vùng sâu vùng xa."
          ],
          "answer": 2,
          "explanation": "A thừa 'nhất trí đồng thuận', B thừa 'cấp bách khẩn cấp', D thừa 'thiết thực cụ thể'. Chỉ câu C diễn đạt chặt chẽ, không lặp nghĩa."
        }
      ]
    },
    {
      "unitId": "U3-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Thành phần biệt lập",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-014",
          "number": 14,
          "difficulty": 2,
          "prompt": "Trong câu văn: <em>“<strong>Có lẽ</strong> chính sự kiên trì rèn luyện mỗi ngày — yếu tố thường bị nhiều người xem nhẹ — đã tạo nên bước nhảy vọt về điểm số của bạn ấy.”</em>, cụm từ in đậm <strong>“Có lẽ”</strong> và cụm từ nằm giữa hai dấu gạch ngang lần lượt thuộc những thành phần biệt lập nào?",
          "options": [
            "Thành phần cảm thán và thành phần gọi – đáp.",
            "Thành phần gọi – đáp và thành phần cảm thán.",
            "Thành phần phụ chú và thành phần tình thái.",
            "Thành phần tình thái và thành phần phụ chú."
          ],
          "answer": 3,
          "explanation": "'Có lẽ' thể hiện mức độ tin cậy/đánh giá của người nói đối với sự việc → thành phần tình thái; phần giữa hai dấu gạch ngang bổ sung giải thích thêm → thành phần phụ chú."
        }
      ]
    },
    {
      "unitId": "U3-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi thiếu nòng cốt câu",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-015",
          "number": 15,
          "difficulty": 2,
          "prompt": "Câu văn: <em>“Nhằm nâng cao kỹ năng đọc hiểu dữ liệu và tư duy phản biện cho học sinh lớp 12 trước kỳ thi Đánh giá năng lực.”</em> mắc lỗi ngữ pháp nào?",
          "options": [
            "Thiếu cả chủ ngữ lẫn vị ngữ (chỉ mới là một cụm trạng ngữ chỉ mục đích).",
            "Thiếu trạng ngữ chỉ thời gian và địa điểm cụ thể.",
            "Lỗi sắp xếp sai trật tự định ngữ trong cụm danh từ.",
            "Lỗi dùng sai cặp quan hệ từ biểu thị quan hệ tương phản."
          ],
          "answer": 0,
          "explanation": "Toàn bộ câu bắt đầu bằng 'Nhằm...' chỉ mới là thành phần trạng ngữ chỉ mục đích, hoàn toàn chưa có nòng cốt câu (chủ ngữ – vị ngữ)."
        }
      ]
    },
    {
      "unitId": "U3-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Từ Hán Việt dễ nhầm (Bàng quan vs Bàng quang)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Câu nào sau đây mắc lỗi <strong>dùng sai từ</strong> (nhầm lẫn từ gần âm)?",
          "options": [
            "Trước khó khăn của bạn bè cùng lớp, chúng ta không nên đứng ngoài với thái độ bàng quang thờ ơ.",
            "Trong giờ sinh học, cô giáo giải thích rõ chức năng dự trữ nước tiểu của bàng quang trong hệ bài tiết.",
            "Bài phát biểu ngắn gọn, súc tích nhưng đã truyền cảm hứng mạnh mẽ cho toàn thể học sinh.",
            "Các tình nguyện viên luôn sẵn lòng cưu mang những hoàn cảnh đặc biệt khó khăn sau bão lũ."
          ],
          "answer": 0,
          "explanation": "'Bàng quan' (đứng bên ngoài nhìn, thờ ơ) mới là từ đúng trong ngữ cảnh câu A; còn 'bàng quang' là một cơ quan trong hệ bài tiết (bóng đái) như dùng đúng ở câu B."
        }
      ]
    },
    {
      "unitId": "U3-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả tiếng Việt",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-017",
          "number": 17,
          "difficulty": 1,
          "prompt": "Dòng nào sau đây gồm toàn các từ viết <strong>đúng chính tả</strong>?",
          "options": [
            "Trằn trọc, lãng mạn, giả thuyết.",
            "Trằn trọc, lãng mạng, dả thuyết.",
            "Chằn trọc, lãng mạn, giả thuyết.",
            "Trằn trọc, lảng mạn, giả thuyết."
          ],
          "answer": 0,
          "explanation": "Các từ viết đúng chuẩn là 'trằn trọc', 'lãng mạn' (không phải 'lãng mạng' hay 'lảng mạn') và 'giả thuyết'."
        }
      ]
    },
    {
      "unitId": "U3-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi sai phong cách ngôn ngữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Câu văn nào sau đây mắc lỗi <strong>dùng từ không phù hợp phong cách ngôn ngữ</strong> của một bài nghị luận văn học?",
          "options": [
            "Ngòi bút sắc sảo của Vũ Trọng Phụng đã phơi bày trọn vẹn tính chất lố lăng của xã hội thượng lưu rởm.",
            "Bằng hệ thống hình ảnh giàu sức gợi, nhà thơ đã khắc họa sâu sắc nỗi cô đơn trước không gian mênh mông.",
            "Nhân vật Xuân Tóc Đỏ được tác giả xây dựng cực kỳ ảo ma và gây cười hết nước chấm cho người đọc.",
            "Giá trị nhân đạo của tác phẩm kết tinh ở niềm tin bền bỉ vào phần lương thiện ẩn sâu trong con người."
          ],
          "answer": 2,
          "explanation": "Các từ lóng khẩu ngữ mạng ('ảo ma', 'hết nước chấm') thuộc phong cách sinh hoạt, không phù hợp với yêu cầu trang trọng, chuẩn mực của văn bản nghị luận văn học."
        }
      ]
    },
    {
      "unitId": "U3-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Quan hệ giữa các vế câu ghép",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-019",
          "number": 19,
          "difficulty": 1,
          "prompt": "Trong câu ghép: <em>“<strong>Không những</strong> chương trình học bổng hỗ trợ toàn bộ học phí <strong>mà còn</strong> kết nối sinh viên với các chuyên gia hướng dẫn nghề nghiệp.”</em>, cặp quan hệ từ in đậm biểu thị quan hệ ý nghĩa nào?",
          "options": [
            "Quan hệ tương phản – đối lập.",
            "Quan hệ nguyên nhân – kết quả.",
            "Quan hệ điều kiện – kết quả.",
            "Quan hệ tăng tiến."
          ],
          "answer": 3,
          "explanation": "Cặp quan hệ từ 'Không những... mà còn...' (hoặc 'Chẳng những... mà còn...') biểu thị quan hệ tăng tiến (vế sau mở rộng, nâng cao mức độ hơn vế trước)."
        }
      ]
    },
    {
      "unitId": "U3-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ (Đảo ngữ)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-020",
          "number": 20,
          "difficulty": 2,
          "prompt": "Trong hai câu thơ của Bà Huyện Thanh Quan: <em>“Lom khom dưới núi tiều vài chú / Lác đác bên sông chợ mấy nhà”</em>, việc sử dụng biện pháp <strong>đảo ngữ</strong> (đưa hai từ láy <em>“lom khom”</em>, <em>“lác đác”</em> lên đầu câu) có tác dụng nổi bật nhất là gì?",
          "options": [
            "Tô đậm sự nhỏ bé, thưa thớt của con người và cuộc sống giữa không gian thiên nhiên rộng lớn, hoang vắng.",
            "Nhấn mạnh không khí buôn bán sầm uất, nhộn nhịp của khu chợ ven sông lúc xế chiều.",
            "Khắc họa sức mạnh chinh phục tự nhiên mãnh liệt của những người tiều phu miền sơn cước.",
            "Tạo âm điệu vui tươi, rộn ràng thể hiện niềm hân hoan của lữ khách trên đường viễn xứ."
          ],
          "answer": 0,
          "explanation": "Đảo 'lom khom' và 'lác đác' lên đầu câu (kết hợp nghệ thuật đối chỉnh) nhấn mạnh ấn tượng thị giác về dáng vẻ nhỏ nhoi, sự thưa vắng của sự sống con người trước cảnh đèo Ngang mênh mông."
        }
      ]
    },
    {
      "unitId": "U3-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - Kinh tế tuần hoàn & Môi trường",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Suốt hơn nửa thế kỷ qua, nền sản xuất công nghiệp toàn cầu vận hành chủ yếu theo mô hình “kinh tế tuyến tính”: khai thác tài nguyên, chế tạo sản phẩm, tiêu dùng một lần rồi thải bỏ. Mô hình này giúp hàng hóa trở nên dồi dào và rẻ hơn, nhưng đồng thời đẩy Trái Đất tới ngưỡng quá tải rác thải — đặc biệt là rác thải nhựa dùng một lần vốn cần hàng trăm năm mới có thể phân rã ngoài tự nhiên.</p><p class='mb-2'><strong>(2)</strong> Để tháo gỡ bài toán trên, mô hình “kinh tế tuần hoàn” đang được nhiều quốc gia xem là trụ cột phát triển bền vững. Khác với lối nghĩ cũ chỉ xử lý rác ở khâu cuối dòng, kinh tế tuần hoàn đặt mục tiêu thiết kế lại sản phẩm ngay từ bản vẽ đầu tiên: ưu tiên vật liệu đơn chất dễ phân loại, kéo dài tuổi thọ sản phẩm thông qua sửa chữa – tái sử dụng, và biến phế phẩm của ngành này thành nguyên liệu đầu vào cho ngành khác.</p><p class='mb-2'><strong>(3)</strong> Trong lĩnh vực tái chế nhựa, bên cạnh phương pháp tái chế cơ học truyền thống (rửa sạch, băm nhỏ và nấu chảy hạt nhựa — vốn làm suy giảm dần chất lượng sợi nhựa sau vài vòng lặp), công nghệ tái chế hóa học đang mở ra hướng đi mới. Bằng cách phân cắt chuỗi polymer dài thành các phân tử đơn chất ban đầu, tái chế hóa học có thể xử lý cả những loại bao bì nhiều lớp khó phân loại và tạo ra nhựa tái sinh đạt chất lượng tương đương nhựa nguyên sinh.</p><p><strong>(4)</strong> Dẫu vậy, các chuyên gia môi trường cảnh báo rằng công nghệ tái chế không phải “chiếc đũa thần” giải quyết mọi vấn đề nếu tổng lượng tiêu thụ nhựa vẫn tăng không kiểm soát. Chi phí vận hành tái chế hóa học hiện còn cao và tiêu tốn đáng kể năng lượng. Do đó, cắt giảm tiêu dùng nhựa không cần thiết kết hợp với phân loại rác tại nguồn và chính sách Trách nhiệm mở rộng của nhà sản xuất (EPR) mới là chìa khóa tạo nên vòng tuần hoàn thực chất.</p>",
      "questions": [
        {
          "id": "VACT27-P3-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), đặc trưng cơ bản của mô hình <strong>“kinh tế tuyến tính”</strong> là gì?",
          "options": [
            "Thiết kế sản phẩm dễ sửa chữa để kéo dài tối đa vòng đời sử dụng.",
            "Chỉ sử dụng vật liệu sinh học tự phân hủy trong mọi khâu sản xuất.",
            "Biến toàn bộ phế phẩm công nghiệp thành nguyên liệu đầu vào cho chu kỳ mới.",
            "Khai thác tài nguyên, chế tạo sản phẩm, tiêu dùng rồi thải bỏ ra môi trường."
          ],
          "answer": 3,
          "explanation": "Đoạn (1) nêu trực tiếp quy trình một chiều của kinh tế tuyến tính: khai thác tài nguyên → chế tạo sản phẩm → tiêu dùng một lần → thải bỏ."
        },
        {
          "id": "VACT27-P3-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Theo đoạn (2), điểm khác biệt căn bản trong cách tiếp cận của <strong>kinh tế tuần hoàn</strong> so với lối xử lý rác truyền thống là gì?",
          "options": [
            "Chỉ tập trung xây dựng thêm các bãi chôn lấp và lò đốt rác quy mô lớn ở khâu cuối.",
            "Giảm giá thành sản phẩm bằng cách rút ngắn tối đa thời gian sử dụng của hàng hóa.",
            "Cấm hoàn toàn việc sử dụng mọi loại nhựa trong y tế và công nghiệp thực phẩm.",
            "Thiết kế lại sản phẩm ngay từ đầu để dễ phân loại, dễ sửa chữa và tái đưa phế phẩm vào chuỗi sản xuất."
          ],
          "answer": 3,
          "explanation": "Đoạn (2) nhấn mạnh sự khác biệt: thay vì chỉ xử lý ở khâu cuối dòng, kinh tế tuần hoàn thiết kế lại ngay từ bản vẽ đầu tiên (vật liệu đơn chất, kéo dài tuổi thọ, tái làm nguyên liệu)."
        },
        {
          "id": "VACT27-P3-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "So với tái chế cơ học truyền thống, ưu điểm nổi bật của <strong>công nghệ tái chế hóa học</strong> được đề cập ở đoạn (3) là gì?",
          "options": [
            "Không cần sử dụng bất kỳ nguồn năng lượng nào trong quá trình vận hành.",
            "Biến rác thải nhựa trực tiếp thành phân bón hữu cơ cho nông nghiệp sạch.",
            "Có chi phí đầu tư và vận hành thấp hơn nhiều lần so với phương pháp rửa và băm nhỏ nhựa.",
            "Xử lý được cả bao bì nhiều lớp khó phân loại và tạo nhựa tái sinh có chất lượng tương đương nhựa nguyên sinh."
          ],
          "answer": 3,
          "explanation": "Đoạn (3) nêu rõ: tái chế cơ học làm suy giảm dần chất lượng nhựa, còn tái chế hóa học phân cắt polymer thành đơn chất ban đầu, xử lý được bao bì nhiều lớp và cho chất lượng tương đương nhựa nguyên sinh."
        },
        {
          "id": "VACT27-P3-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Tại sao ở đoạn (4), các chuyên gia lại khẳng định công nghệ tái chế không phải là <strong>“chiếc đũa thần”</strong>?",
          "options": [
            "Vì công nghệ tái chế hóa học không thể áp dụng cho bất kỳ loại bao bì nhựa nào.",
            "Vì chính sách Trách nhiệm mở rộng của nhà sản xuất (EPR) đã cấm mọi hoạt động tái chế công nghiệp.",
            "Vì người tiêu dùng tại các đô thị hoàn toàn từ chối sử dụng sản phẩm làm từ nhựa tái sinh.",
            "Vì tái chế hóa học còn tốn chi phí, năng lượng và không thể giải quyết triệt để nếu mức tiêu thụ nhựa vẫn tăng mất kiểm soát."
          ],
          "answer": 3,
          "explanation": "Đoạn (4) chỉ ra hai giới hạn: tổng lượng tiêu thụ nhựa vẫn tăng không kiểm soát, đồng thời tái chế hóa học có chi phí vận hành cao và tiêu tốn đáng kể năng lượng."
        },
        {
          "id": "VACT27-P3-025",
          "number": 25,
          "difficulty": 3,
          "prompt": "Mục đích chính và thái độ của tác giả thể hiện qua toàn bộ văn bản trên là gì?",
          "options": [
            "Cung cấp góc nhìn khách quan, đa chiều về chuyển dịch sang kinh tế tuần hoàn và nhấn mạnh cần kết hợp công nghệ với giảm tiêu dùng, chính sách.",
            "Ca ngợi tuyệt đối công nghệ tái chế hóa học như giải pháp duy nhất chấm dứt khủng hoảng rác thải nhựa.",
            "Phê phán toàn diện nền sản xuất công nghiệp hiện đại và kêu gọi quay về phương thức sản xuất thủ công.",
            "Quảng bá thương hiệu cho một dây chuyền sản xuất bao bì nhựa nhiều lớp mới ra mắt."
          ],
          "answer": 0,
          "explanation": "Văn bản trình bày cân bằng, khách quan: nêu giới hạn kinh tế tuyến tính, giới thiệu kinh tế tuần hoàn & tiến bộ tái chế hóa học, đồng thời cảnh báo giới hạn để đề xuất giải pháp tổng thể."
        }
      ]
    },
    {
      "unitId": "U3-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu so sánh hai văn bản thơ - Cảm quan mùa thu",
      "passage": "<p class='mb-2'><strong>Đọc hai đoạn thơ sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-1'><strong>Đoạn trích 1 (Trích <em>Đây mùa thu tới</em> – Xuân Diệu):</strong></p><p class='mb-2 italic pl-3 border-l-2 border-slate-300'>Rặng liễu đìu hiu đứng chịu tang,<br>Tóc buồn buông xuống lệ ngàn hàng;<br>Đây mùa thu tới — mùa thu tới<br>Với áo mơ phai dệt lá vàng.<br>Hơn một loài hoa đã rụng cành<br>Trong vườn sắc đỏ rũa màu xanh;<br>Những luồng run rẩy rung rinh lá...<br>Đôi nhánh khô gầy xương mỏng manh.</p><p class='mb-1'><strong>Đoạn trích 2 (Trích <em>Sang thu</em> – Hữu Thỉnh):</strong></p><p class='italic pl-3 border-l-2 border-slate-300'>Bỗng nhận ra hương ổi<br>Phả vào trong gió se<br>Sương chùng chình qua ngõ<br>Hình như thu đã về.<br>Sông được lúc dềnh dàng<br>Chim bắt đầu vội vã<br>Có đám mây mùa hạ<br>Vắt nửa mình sang thu.</p>",
      "questions": [
        {
          "id": "VACT27-P3-026",
          "number": 26,
          "difficulty": 2,
          "prompt": "Điểm chung nổi bật nhất giữa hai đoạn thơ trên là gì?",
          "options": [
            "Cả hai đều sử dụng thể thơ năm chữ ngắn gọn để miêu tả cảnh làng quê Bắc Bộ sau chiến tranh.",
            "Cả hai đều tập trung miêu tả cảnh lao động thu hoạch mùa màng nhộn nhịp của người nông dân.",
            "Cả hai đều bộc lộ nỗi đau thương tang tóc trước sự tàn phai không thể cứu vãn của đất trời.",
            "Cả hai đều khắc họa khoảnh khắc giao mùa tinh tế khi mùa thu bắt đầu hiện diện qua những tín hiệu nhạy cảm của thiên nhiên."
          ],
          "answer": 3,
          "explanation": "Cả Xuân Diệu và Hữu Thỉnh đều chọn thời điểm thu mới chớm sang, cảm nhận sự chuyển mình tinh vi của thiên nhiên bằng nhiều giác quan nhạy bén."
        },
        {
          "id": "VACT27-P3-027",
          "number": 27,
          "difficulty": 2,
          "prompt": "Sự khác biệt rõ rệt nhất về <strong>sắc thái cảm xúc</strong> của hai đoạn thơ là gì?",
          "options": [
            "Đoạn 1 mang nỗi buồn man mác, ám ảnh sự phai tàn mong manh; còn đoạn 2 mang cảm giác ngỡ ngàng, dịu nhẹ và thư thái, ấm áp.",
            "Đoạn 1 thể hiện niềm hân hoan náo nức trước sắc vàng rực rỡ; còn đoạn 2 tràn ngập tâm trạng bi quan, bế tắc.",
            "Đoạn 1 hoàn toàn khách quan không gửi gắm tâm trạng; còn đoạn 2 nặng trĩu nỗi u sầu tuyệt vọng.",
            "Đoạn 1 hướng về ký ức chiến trường ác liệt; còn đoạn 2 ca ngợi vẻ đẹp sang trọng của đô thị hiện đại."
          ],
          "answer": 0,
          "explanation": "Xuân Diệu nhìn thu qua lăng kính Thơ Mới nhạy cảm với sự chia lìa, phai úa ('đìu hiu', 'chịu tang', 'run rẩy', 'xương mỏng manh'); Hữu Thỉnh đón thu bằng sự ngỡ ngàng, êm dịu, đậm hồn quê ('hương ổi', 'dềnh dàng', 'chùng chình')."
        },
        {
          "id": "VACT27-P3-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Biện pháp tu từ nào được cả hai nhà thơ sử dụng nổi bật để làm cho cảnh vật thiên nhiên hiện lên có hồn và giàu sức gợi (<em>“Rặng liễu đìu hiu đứng chịu tang”</em>; <em>“Sương chùng chình qua ngõ”</em>, <em>“Sông được lúc dềnh dàng”</em>)?",
          "options": [
            "Biện pháp nhân hóa.",
            "Biện pháp nói quá.",
            "Biện pháp chơi chữ.",
            "Biện pháp nói giảm nói tránh."
          ],
          "answer": 0,
          "explanation": "Cả hai đoạn đều dùng phép nhân hóa đặc sắc: gán trạng thái, cử chỉ của con người cho rặng liễu ('đứng chịu tang', 'tóc buồn'), làn sương ('chùng chình'), dòng sông ('dềnh dàng'), đám mây ('vắt nửa mình')."
        },
        {
          "id": "VACT27-P3-029",
          "number": 29,
          "difficulty": 3,
          "prompt": "Tín hiệu mở đầu giúp chủ thể trữ tình nhận ra mùa thu đang tới có sự khác nhau như thế nào giữa hai đoạn thơ?",
          "options": [
            "Xuân Diệu mở đầu bằng âm thanh rộn rã của bầy chim; còn Hữu Thỉnh mở đầu bằng sắc đỏ rực của khu vườn.",
            "Cả hai nhà thơ đều chỉ sử dụng duy nhất thị giác để miêu tả bầu trời và dòng sông mùa thu.",
            "Xuân Diệu mở đầu bằng vị giác đậm đà của thức quà quê; còn Hữu Thỉnh mở đầu bằng sự tĩnh lặng của bầu trời đêm.",
            "Xuân Diệu mở đầu bằng thị giác quan sát rặng liễu và sắc lá vàng; còn Hữu Thỉnh mở đầu bằng khứu giác và xúc giác với 'hương ổi' quyện trong 'gió se'."
          ],
          "answer": 3,
          "explanation": "Đoạn 1 khởi đầu bằng hình ảnh thị giác ('rặng liễu', 'áo mơ phai dệt lá vàng'), trong khi đoạn 2 khởi đầu đột ngột bằng mùi hương ('hương ổi' – khứu giác) phả trong làn 'gió se' (xúc giác)."
        },
        {
          "id": "VACT27-P3-030",
          "number": 30,
          "difficulty": 3,
          "prompt": "Hình ảnh <em>“Có đám mây mùa hạ / Vắt nửa mình sang thu”</em> ở đoạn trích 2 gây ấn tượng thẩm mỹ đặc biệt chủ yếu vì điều gì?",
          "options": [
            "Dùng góc nhìn khoa học khí tượng để giải thích sự hình thành mây đối lưu vào cuối tháng Tám.",
            "Nhấn mạnh sự đứt gãy đột ngột, dữ dội khiến mùa hạ biến mất ngay lập tức không để lại dấu vết.",
            "Hữu hình hóa ranh giới thời gian vô hình thành một đường chuyển tiếp mềm mại, duyên dáng ngay giữa không trung.",
            "Gợi cảm giác lạnh lẽo, tang thương tương tự hình ảnh 'đôi nhánh khô gầy xương mỏng manh' ở đoạn trích 1."
          ],
          "answer": 2,
          "explanation": "Bằng trí tưởng tượng tinh tế, Hữu Thỉnh biến khoảnh khắc giao mùa trừu tượng thành hình ảnh trực quan sống động: đám mây như dải lụa mềm nối liền nửa còn lưu luyến hạ, nửa đã nghiêng sang thu."
        }
      ]
    },
    {
      "unitId": "U3-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Negative Inversion",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-031",
          "number": 31,
          "difficulty": 3,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Rarely ______ such an impressive display of teamwork among first-year engineering students.",
          "options": [
            "the judges have witnessed",
            "have the judges witnessed",
            "the judges witnessed",
            "did the judges witnessed"
          ],
          "answer": 1,
          "explanation": "Khi trạng từ phủ định/bán phủ định ('Rarely', 'Seldom', 'Never'...) đứng đầu câu phải đảo ngữ: 'Rarely + trợ động từ (have) + S + V3/ed'. Phương án D sai ngữ pháp ('did' phải đi với động từ nguyên mẫu)."
        }
      ]
    },
    {
      "unitId": "U3-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Phrasal Verbs",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-032",
          "number": 32,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>After reviewing the budget constraints, the city council decided to ______ the construction of the second stadium until next year.",
          "options": [
            "put off",
            "call off",
            "turn up",
            "break down"
          ],
          "answer": 0,
          "explanation": "Ngữ cảnh có 'until next year' (hoãn sang năm sau) → dùng 'put off' (trì hoãn). 'Call off' là hủy bỏ hoàn toàn; 'turn up' là xuất hiện; 'break down' là hỏng hóc."
        }
      ]
    },
    {
      "unitId": "U3-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Subjunctive Mood",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-033",
          "number": 33,
          "difficulty": 3,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The university regulation requires that every applicant ______ an official transcript before the April deadline.",
          "options": [
            "submits",
            "submitted",
            "submit",
            "submitting"
          ],
          "answer": 2,
          "explanation": "Cấu trúc giả định (subjunctive) sau 'require / demand / insist / recommend + that + S + V (nguyên mẫu không to)' cho mọi ngôi → chọn 'submit'."
        }
      ]
    },
    {
      "unitId": "U3-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Academic Collocations",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Scientists have ______ serious concerns about the rapid decline of coral reefs in warmer ocean currents.",
          "options": [
            "risen",
            "lifted",
            "arisen",
            "raised"
          ],
          "answer": 3,
          "explanation": "Collocation chuẩn: 'raise concerns / questions / awareness' (nêu lên mối quan ngại). 'Rise' và 'arise' là nội động từ nên không có tân ngữ trực tiếp theo sau."
        }
      ]
    },
    {
      "unitId": "U3-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Word Formation",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-035",
          "number": 35,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Good time management is widely regarded as an ______ skill for students preparing for standardized entrance exams.",
          "options": [
            "dispense",
            "indispensably",
            "indispensable",
            "dispensation"
          ],
          "answer": 2,
          "explanation": "Giữa mạo từ 'an' và danh từ 'skill' cần một tính từ → 'indispensable' (không thể thiếu, vô cùng cần thiết)."
        }
      ]
    },
    {
      "unitId": "U3-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Subject-Verb Agreement",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The number of high school graduates applying to data science programs <u>have</u> (A) increased <u>steadily</u> (B) over the <u>past</u> (C) five <u>years</u> (D).",
          "options": [
            "(A) have",
            "(B) steadily",
            "(C) past",
            "(D) years"
          ],
          "answer": 0,
          "explanation": "Chủ ngữ bắt đầu bằng 'The number of + N (số nhiều)' luôn chia động từ ở dạng số ít → sửa 'have' thành 'has' (phân biệt với 'A number of + N số nhiều + V số nhiều')."
        }
      ]
    },
    {
      "unitId": "U3-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Parallel Structure",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>A balanced study routine requires setting clear daily goals, <u>taking</u> (A) short breaks, and <u>to review</u> (B) difficult topics <u>regularly</u> (C) before <u>bedtime</u> (D).",
          "options": [
            "(A) taking",
            "(B) to review",
            "(C) regularly",
            "(D) bedtime"
          ],
          "answer": 1,
          "explanation": "Cấu trúc song song (parallelism) sau 'requires': 'setting..., taking..., and reviewing...' → phải sửa 'to review' thành 'reviewing'."
        }
      ]
    },
    {
      "unitId": "U3-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Relative Clauses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-038",
          "number": 38,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Dr. Nguyen, <u>that</u> (A) led the renewable energy project <u>in</u> (B) central Vietnam, <u>will deliver</u> (C) the keynote speech <u>tomorrow</u> (D).",
          "options": [
            "(A) that",
            "(B) in",
            "(C) will deliver",
            "(D) tomorrow"
          ],
          "answer": 0,
          "explanation": "Trong mệnh đề quan hệ không xác định (có dấu phẩy ngăn cách), tuyệt đối không dùng đại từ 'that' → phải sửa 'that' thành 'who'."
        }
      ]
    },
    {
      "unitId": "U3-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Uncountable Nouns",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-039",
          "number": 39,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The laboratory recently purchased <u>several</u> (A) modern <u>equipments</u> (B) to measure air quality <u>more</u> (C) accurately in industrial <u>zones</u> (D).",
          "options": [
            "(A) several",
            "(B) equipments",
            "(C) more",
            "(D) zones"
          ],
          "answer": 1,
          "explanation": "'equipment' (trang thiết bị) là danh từ không đếm được nên không có hình thức số nhiều 'equipments' → phải sửa thành 'pieces of equipment' (hoặc 'modern instruments')."
        }
      ]
    },
    {
      "unitId": "U3-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Adjectives & Prepositions",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Because the instructions were <u>confusingly</u> (A), many participants asked the organizer <u>to clarify</u> (B) the scoring rules <u>before</u> (C) starting the <u>competition</u> (D).",
          "options": [
            "(A) confusingly",
            "(B) to clarify",
            "(C) before",
            "(D) competition"
          ],
          "answer": 0,
          "explanation": "Sau động từ liên kết 'were' (to be) để miêu tả tính chất của 'instructions' phải dùng tính từ 'confusing', không dùng trạng từ 'confusingly'."
        }
      ]
    },
    {
      "unitId": "U3-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Third Conditional",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-041",
          "number": 41,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Linh did not back up her thesis files, so she lost two weeks of research when her laptop crashed.</em>",
          "options": [
            "If Linh backed up her thesis files, she would not lose two weeks of research.",
            "Even if Linh had backed up her thesis files, her laptop would not have crashed.",
            "Unless Linh had backed up her thesis files, she would have saved two weeks of research.",
            "Had Linh backed up her thesis files, she would not have lost two weeks of research when her laptop crashed."
          ],
          "answer": 3,
          "explanation": "Sự việc trái với thực tế trong quá khứ dùng câu điều kiện loại 3 (hoặc đảo ngữ loại 3): 'Had + S + V3/ed, S + would (not) have + V3/ed'."
        }
      ]
    },
    {
      "unitId": "U3-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Double Comparatives",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-042",
          "number": 42,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>As you practice reading academic passages more frequently, you will analyze complex arguments more quickly.</em>",
          "options": [
            "The more frequently you practice reading academic passages, the more quickly you will analyze complex arguments.",
            "The most frequently you practice reading academic passages, the quickest you analyze complex arguments.",
            "More frequently you practice reading academic passages, quicker you will analyze complex arguments.",
            "You will analyze complex arguments less quickly if you practice reading academic passages frequently."
          ],
          "answer": 0,
          "explanation": "Cấu trúc so sánh kép đồng tiến: 'The + so sánh hơn + S + V, the + so sánh hơn + S + V'."
        }
      ]
    },
    {
      "unitId": "U3-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>“Don't forget to double-check your units before submitting the physics lab report,” the teacher told us.</em>",
          "options": [
            "The teacher forbade us from double-checking our units before submitting the physics lab report.",
            "The teacher accused us of forgetting to submit the physics lab report.",
            "The teacher reminded us to double-check our units before submitting the physics lab report.",
            "The teacher suggested that we should forget checking our units in the physics lab report."
          ],
          "answer": 2,
          "explanation": "Câu trực tiếp 'Don't forget to V...' được tường thuật chuẩn xác nhất bằng cấu trúc 'remind sb to V' (nhắc nhở ai làm gì)."
        }
      ]
    },
    {
      "unitId": "U3-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Deduction in the Past",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-044",
          "number": 44,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>It is impossible that Tuan attended the concert in Hanoi last night because he was with us in Can Tho.</em>",
          "options": [
            "Tuan must have attended the concert in Hanoi last night before flying to Can Tho.",
            "Tuan might have attended the concert in Hanoi last night even though he was in Can Tho.",
            "Tuan shouldn't have attended the concert in Hanoi last night while staying in Can Tho.",
            "Tuan can't have attended the concert in Hanoi last night because he was with us in Can Tho."
          ],
          "answer": 3,
          "explanation": "Suy đoán chắc chắn một việc KHÔNG THỂ đã xảy ra trong quá khứ ('It is impossible that...') dùng 'can't / couldn't have + V3/ed'."
        }
      ]
    },
    {
      "unitId": "U3-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Cause and Result (Such...that)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The documentary about deep-sea creatures was so captivating that none of the students checked their phones.</em>",
          "options": [
            "It was such a captivating documentary about deep-sea creatures that none of the students checked their phones.",
            "It was so captivating documentary about deep-sea creatures that none of the students checked their phones.",
            "The documentary about deep-sea creatures was too captivating for any student to watch.",
            "Such was the boring documentary that all the students checked their phones."
          ],
          "answer": 0,
          "explanation": "Chuyển đổi chuẩn giữa 'so + adj + that' và 'such + a/an + adj + N (đếm được số ít) + that'."
        }
      ]
    },
    {
      "unitId": "U3-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Marine Biology",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> Below a depth of 200 meters, sunlight fades rapidly until the ocean plunges into perpetual darkness. Yet this vast twilight and midnight zone is far from lifeless—or even dark. Marine biologists estimate that more than three-quarters of deep-sea animals, ranging from microscopic plankton to giant squids, produce their own light through a chemical process called bioluminescence.</p><p class='mb-2'><strong>[2]</strong> Unlike an incandescent light bulb that wastes most of its energy as heat, bioluminescence is remarkably efficient “cold light.” It occurs when a light-emitting molecule known as luciferin reacts with oxygen in the presence of an enzyme called luciferase. Nearly 95 percent of the energy released in this reaction is converted directly into visible light, usually in blue or green wavelengths because those colors travel farthest through seawater.</p><p class='mb-2'><strong>[3]</strong> Deep-sea organisms put their living light to astonishingly varied uses. The deep-sea anglerfish dangles a glowing lure in front of its jaws to attract curious prey, while certain shrimp eject clouds of luminous fluid to blind pursuing predators and slip away. Other species, such as hatchetfish, use a camouflage technique called counter-illumination: they emit a faint blue glow from their bellies that matches the dim sunlight filtering down from above, erasing their dark silhouettes from predators looking upward.</p><p><strong>[4]</strong> Beyond marine ecology, bioluminescent proteins have revolutionized biomedical research. Scientists routinely attach light-emitting genes from jellyfish and marine bacteria to targeted cells, allowing them to track tumor growth, test new drugs, or observe neural activity in real time without invasive surgery.</p>",
      "questions": [
        {
          "id": "VACT27-P3-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the main focus of the passage?",
          "options": [
            "The mechanism, ecological functions, and scientific applications of deep-sea bioluminescence.",
            "Why sunlight cannot penetrate below 200 meters in tropical oceans.",
            "How commercial fishing fleets locate giant squids using blue spotlights.",
            "The differences between incandescent bulbs and modern LED lamps."
          ],
          "answer": 0,
          "explanation": "Bài đọc trình bày tổng quan về phát quang sinh học ở biển sâu (đoạn 1), cơ chế hóa học 'ánh sáng lạnh' (đoạn 2), công dụng sinh thái săn mồi – tự vệ – ngụy trang (đoạn 3) và ứng dụng trong y sinh (đoạn 4)."
        },
        {
          "id": "VACT27-P3-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "According to paragraph 2, why do most bioluminescent marine species emit blue or green light?",
          "options": [
            "Because blue and green light generate more heat than red light.",
            "Because luciferase enzymes cannot function without green sunlight.",
            "Because blue and green wavelengths travel the greatest distance through seawater.",
            "Because deep-sea predators are completely unable to see blue light."
          ],
          "answer": 2,
          "explanation": "Câu cuối đoạn 2 nêu rõ: 'usually in blue or green wavelengths because those colors travel farthest through seawater'."
        },
        {
          "id": "VACT27-P3-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "In paragraph 2, why is bioluminescence described as <strong>“cold light”</strong>?",
          "options": [
            "It only occurs in freezing polar waters near Antarctica.",
            "It requires ice crystals to reflect light across the ocean floor.",
            "It cools down the surrounding ocean currents by absorbing thermal energy.",
            "Almost all of its chemical energy turns into visible light rather than heat."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 đối chiếu với bóng đèn sợi đốt lãng phí phần lớn năng lượng thành nhiệt: phát quang sinh học chuyển hóa gần 95% năng lượng trực tiếp thành ánh sáng nhìn thấy."
        },
        {
          "id": "VACT27-P3-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "According to paragraph 3, how does <strong>counter-illumination</strong> help hatchetfish survive?",
          "options": [
            "By producing bright flashes that stun nearby prey before eating them.",
            "By releasing a luminous cloud that confuses chasing predators.",
            "By matching the faint light from above to hide their dark shadows from predators below.",
            "By attracting mates across vast distances during the winter season."
          ],
          "answer": 2,
          "explanation": "Đoạn 3 giải thích: cá rìu phát ánh sáng xanh mờ ở bụng khớp với ánh sáng yếu từ trên mặt biển chiếu xuống, giúp xóa bóng đen của chúng trước kẻ săn mồi nhìn từ dưới lên."
        },
        {
          "id": "VACT27-P3-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "In paragraph 3, the word <strong>lure</strong> is closest in meaning to ______.",
          "options": [
            "bait",
            "shield",
            "fin",
            "current"
          ],
          "answer": 0,
          "explanation": "Cá cần câu biển sâu (anglerfish) thả một mồi nhử phát sáng trước hàm để thu hút con mồi tò mò → 'lure' đồng nghĩa với 'bait' (mồi nhử)."
        },
        {
          "id": "VACT27-P3-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "In paragraph 4, what does the pronoun <strong>them</strong> refer to?",
          "options": [
            "bioluminescent proteins",
            "jellyfish and marine bacteria",
            "scientists",
            "targeted cells"
          ],
          "answer": 2,
          "explanation": "'Scientists routinely attach light-emitting genes... allowing them to track tumor growth...' → 'them' chỉ các nhà khoa học ('scientists')."
        },
        {
          "id": "VACT27-P3-052",
          "number": 52,
          "difficulty": 3,
          "prompt": "What can be inferred from paragraph 4 about the value of deep-sea biodiversity?",
          "options": [
            "Studying ocean organisms can yield practical breakthroughs for human medicine.",
            "Bioluminescent proteins have replaced all forms of medical imaging and surgery.",
            "Only jellyfish found above 200 meters possess light-emitting genes.",
            "Biomedical labs must recreate deep-sea pressure to observe neural activity."
          ],
          "answer": 0,
          "explanation": "Việc protein phát quang từ sứa và vi khuẩn biển giúp theo dõi khối u, thử thuốc và quan sát hoạt động thần kinh cho thấy nghiên cứu đa dạng sinh học biển mang lại đột phá thực tiễn cho y học con người."
        }
      ]
    },
    {
      "unitId": "U3-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Cognitive Psychology",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Watching a student write an essay while replying to text messages and glancing at a video lecture feels completely normal in the digital age. Many people proudly describe themselves as skilled “multitaskers,” believing that juggling several streams of information simultaneously saves time. However, decades of cognitive neuroscience research point to a very different conclusion: the human brain cannot genuinely perform two attention-demanding mental tasks at the exact same instant.</p><p class='mb-2'><strong>[2]</strong> What feels like multitasking is actually rapid “task-switching.” Each time you shift focus from a math problem to a phone notification and back again, your prefrontal cortex must execute two hidden steps: first, disengage the mental rules of the previous task, and second, reload the rules and context of the new one. Psychologists call the time and mental energy lost during this transition the “switching cost.”</p><p class='mb-2'><strong>[3]</strong> Although a single switch may cost only a few tenths of a second, frequent interruptions add up dramatically. Controlled laboratory studies estimate that heavy task-switching can reduce productive output by up to 40 percent and significantly increase careless errors. Equally troubling is a phenomenon known as “attention residue”: even after you close a chat window and return to your textbook, part of your working memory remains stuck on the unfinished conversation for several minutes.</p><p class='mb-2'><strong>[4]</strong> Interestingly, chronic media multitaskers often feel more confident about their efficiency than people who work on one task at a time. Yet in experiments conducted at Stanford University, heavy multitaskers performed worse on tests of filtering out irrelevant distractions and even struggled more with switching tasks cleanly—suggesting that constant divided attention trains the brain to stay scattered rather than sharp.</p><p class='mb-2'><strong>[5]</strong> There is one clear exception: combining an automatic physical habit with a cognitive task—such as walking on a familiar path while listening to an audio lesson—imposes little conflict because the two activities draw on different neural pathways. For demanding study sessions, however, researchers recommend “monotasking”: working in focused 25- to 45-minute blocks with notifications silenced and phone placed out of sight.</p><p><strong>[6]</strong> In an economy flooded with constant alerts, protecting uninterrupted focus may be one of the most valuable intellectual habits a learner can cultivate.</p>",
      "questions": [
        {
          "id": "VACT27-P3-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "Which of the following best serves as the title of the passage?",
          "options": [
            "Why Digital Devices Improve Students' Working Memory",
            "Why Audio Lessons Should Replace Printed Textbooks",
            "How Prefrontal Cortex Injuries Affect Walking Habits",
            "The Myth of Multitasking and the Hidden Cost of Task-Switching"
          ],
          "answer": 3,
          "explanation": "Toàn bài bác bỏ ảo tưởng làm nhiều việc trí óc cùng lúc, giải thích cơ chế 'task-switching', 'switching cost', 'attention residue' và đề xuất phương pháp 'monotasking'."
        },
        {
          "id": "VACT27-P3-054",
          "number": 54,
          "difficulty": 2,
          "prompt": "According to paragraph 2, what happens in the prefrontal cortex when a person switches from a math problem to a phone notification?",
          "options": [
            "It processes both tasks simultaneously with zero energy loss.",
            "It permanently erases the math rules from long-term memory.",
            "It must drop the mental rules of the first task and reload the rules of the second.",
            "It automatically silences future notifications for 45 minutes."
          ],
          "answer": 2,
          "explanation": "Đoạn 2 nêu rõ 2 bước ẩn của vỏ não trước trán: gỡ bỏ quy tắc tư duy của việc cũ ('disengage') và nạp lại quy tắc, ngữ cảnh của việc mới ('reload')."
        },
        {
          "id": "VACT27-P3-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "According to paragraph 3, what is <strong>“attention residue”</strong>?",
          "options": [
            "The extra energy gained after taking a short walk between study blocks.",
            "The permanent inability to read textbooks after using social media.",
            "The lingering portion of working memory that stays occupied by a previous task even after returning to the main one.",
            "A laboratory technique used to measure typing speed during video lectures."
          ],
          "answer": 2,
          "explanation": "Đoạn 3 định nghĩa rõ: ngay cả sau khi đóng cửa sổ chat và quay lại sách giáo khoa, một phần trí nhớ làm việc vẫn còn vướng mắc ở cuộc trò chuyện dang dở trong vài phút."
        },
        {
          "id": "VACT27-P3-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "In paragraph 4, what surprising finding emerged from the Stanford University experiments?",
          "options": [
            "Heavy media multitaskers were actually worse at filtering distractions and switching tasks smoothly.",
            "People who focus on one task at a time scored lower on reading comprehension tests.",
            "Chronic multitaskers accurately predicted their own decline in productivity.",
            "Constant divided attention strengthened the brain's ability to ignore irrelevant alerts."
          ],
          "answer": 0,
          "explanation": "Đoạn 4 nêu kết quả trái ngược với sự tự tin của nhóm đa nhiệm: họ làm kém hơn trong bài kiểm tra lọc nhiễu và thậm chí chuyển đổi nhiệm vụ kém mượt hơn."
        },
        {
          "id": "VACT27-P3-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "In paragraph 4, the word <strong>scattered</strong> is closest in meaning to ______.",
          "options": [
            "unfocused",
            "disciplined",
            "exhausted",
            "creative"
          ],
          "answer": 0,
          "explanation": "'trains the brain to stay scattered rather than sharp' đặt 'scattered' đối lập với 'sharp' (sắc bén/tập trung) → 'scattered' = phân tán, thiếu tập trung ('unfocused')."
        },
        {
          "id": "VACT27-P3-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "According to paragraph 5, why can someone usually walk along a familiar route while listening to an audio lesson without major cognitive conflict?",
          "options": [
            "Because walking automatically increases the brain's switching speed by 40 percent.",
            "Because familiar routes prevent the brain from forming attention residue.",
            "Because audio lessons require no working memory from the prefrontal cortex.",
            "Because an automatic physical habit and a cognitive task rely on different neural pathways."
          ],
          "answer": 3,
          "explanation": "Đoạn 5 giải thích ngoại lệ: kết hợp thói quen vận động tự động với nhiệm vụ nhận thức ít gây xung đột vì hai hoạt động sử dụng các đường dẫn thần kinh khác nhau."
        },
        {
          "id": "VACT27-P3-059",
          "number": 59,
          "difficulty": 2,
          "prompt": "Which of the following strategies is recommended in paragraph 5 for demanding study sessions?",
          "options": [
            "Checking messages every five minutes to avoid missing urgent updates.",
            "Watching two recorded lectures simultaneously at double speed.",
            "Studying in focused 25- to 45-minute intervals with notifications muted and phone out of sight.",
            "Switching between math and essay writing every ten minutes to keep the brain alert."
          ],
          "answer": 2,
          "explanation": "Câu cuối đoạn 5 khuyến nghị 'monotasking': làm việc theo các khối tập trung 25–45 phút, tắt thông báo và đặt điện thoại ngoài tầm mắt."
        },
        {
          "id": "VACT27-P3-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "What is the author's primary tone throughout the passage?",
          "options": [
            "Sarcastic and dismissive toward students who own smartphones.",
            "Uncertain whether multitasking causes any measurable loss in efficiency.",
            "Overly nostalgic for an era before electronic communication existed.",
            "Informative, evidence-based, and practically advisory."
          ],
          "answer": 3,
          "explanation": "Tác giả trình bày khách quan dựa trên bằng chứng khoa học thần kinh và thí nghiệm Stanford, đồng thời đưa ra lời khuyên thực tế ('monotasking') cho người học."
        }
      ]
    },
    {
      "unitId": "U3-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Đại số - Bài toán năng suất làm chung, làm riêng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-061",
          "number": 61,
          "difficulty": 2,
          "prompt": "Hai công nhân A và B cùng làm chung một công việc thì hoàn thành trong 6 giờ. Nếu làm riêng thì công nhân A hoàn thành công việc đó nhanh hơn công nhân B đúng 5 giờ. Hỏi nếu làm một mình thì công nhân A hoàn thành toàn bộ công việc trong bao lâu?",
          "options": [
            "8 giờ.",
            "10 giờ.",
            "12 giờ.",
            "15 giờ."
          ],
          "answer": 1,
          "explanation": "Gọi x (giờ, x > 0) là thời gian công nhân A làm riêng xong việc ⇒ công nhân B cần x + 5 giờ. Phương trình: 1/x + 1/(x + 5) = 1/6 ⇔ 6(2x + 5) = x(x + 5) ⇔ x<sup>2</sup> − 7x − 30 = 0 ⇔ x = 10 (nhận) hoặc x = −3 (loại). Vậy A làm riêng mất 10 giờ."
        }
      ]
    },
    {
      "unitId": "U3-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Tam thức bậc hai & Tham số",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Có bao nhiêu giá trị nguyên của tham số m để bất phương trình x<sup>2</sup> − 2mx + m + 6 > 0 nghiệm đúng với mọi x ∈ ℝ?",
          "options": [
            "3.",
            "4.",
            "5.",
            "6."
          ],
          "answer": 1,
          "explanation": "Vì hệ số a = 1 > 0 nên tam thức luôn dương với mọi x ∈ ℝ ⇔ Δ' = m<sup>2</sup> − (m + 6) < 0 ⇔ (m − 3)(m + 2) < 0 ⇔ −2 < m < 3. Các giá trị nguyên của m là {−1; 0; 1; 2}, gồm đúng 4 giá trị."
        }
      ]
    },
    {
      "unitId": "U3-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Hàm số mũ - Bài toán khấu hao tài sản",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-063",
          "number": 63,
          "difficulty": 2,
          "prompt": "Một doanh nghiệp mua một dây chuyền máy in công nghiệp trị giá 500 triệu đồng. Giả sử sau mỗi năm sử dụng, giá trị còn lại của dây chuyền giảm 12% so với giá trị của năm liền trước. Giá trị còn lại của dây chuyền sau đúng 5 năm sử dụng (làm tròn đến hàng phần trăm) là:",
          "options": [
            "240,00 triệu đồng.",
            "263,87 triệu đồng.",
            "280,50 triệu đồng.",
            "299,85 triệu đồng."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức khấu hao theo tỉ lệ cố định: V<sub>5</sub> = 500 · (1 − 0,12)<sup>5</sup> = 500 · (0,88)<sup>5</sup> ≈ 263,8659 ≈ 263,87 triệu đồng."
        }
      ]
    },
    {
      "unitId": "U3-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình logarit",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-064",
          "number": 64,
          "difficulty": 2,
          "prompt": "Nghiệm thực của phương trình log<sub>2</sub>(x − 1) + log<sub>2</sub>(x + 1) = 3 là:",
          "options": [
            "x = 2.",
            "x = 4.",
            "x = 3.",
            "x = 5."
          ],
          "answer": 2,
          "explanation": "Điều kiện x > 1. Phương trình tương đương log<sub>2</sub>[(x − 1)(x + 1)] = 3 ⇔ x<sup>2</sup> − 1 = 2<sup>3</sup> = 8 ⇔ x<sup>2</sup> = 9. Kết hợp điều kiện x > 1, nhận duy nhất nghiệm x = 3."
        }
      ]
    },
    {
      "unitId": "U3-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp - Sắp xếp xen kẽ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-065",
          "number": 65,
          "difficulty": 2,
          "prompt": "Có bao nhiêu cách xếp 3 bạn nam và 3 bạn nữ thành một hàng ngang sao cho nam và nữ đứng xen kẽ nhau?",
          "options": [
            "36 cách.",
            "72 cách.",
            "144 cách.",
            "720 cách."
          ],
          "answer": 1,
          "explanation": "Có 2 dạng xen kẽ là (Nam – Nữ – Nam – Nữ – Nam – Nữ) hoặc (Nữ – Nam – Nữ – Nam – Nữ – Nam). Với mỗi dạng, xếp 3 nam vào 3 vị trí có 3! = 6 cách và xếp 3 nữ vào 3 vị trí còn lại có 3! = 6 cách. Tổng số cách = 2 × 6 × 6 = 72 cách."
        }
      ]
    },
    {
      "unitId": "U3-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Cây khung nhỏ nhất (Kruskal/Prim)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-066",
          "number": 66,
          "difficulty": 3,
          "prompt": "Cần nối cáp quang liên thông cho 5 trạm phát sóng A, B, C, D, E với chi phí (tỉ đồng) lắp đặt giữa các cặp trạm như sau: AB = 3, AC = 5, BC = 2, BD = 6, CD = 4, CE = 7, DE = 1. Tổng chi phí thấp nhất để kết nối liên thông cả 5 trạm (tạo cây khung nhỏ nhất) bằng:",
          "options": [
            "9 tỉ đồng.",
            "10 tỉ đồng.",
            "11 tỉ đồng.",
            "12 tỉ đồng."
          ],
          "answer": 1,
          "explanation": "Áp dụng thuật toán Kruskal chọn dần 4 cạnh ngắn nhất không tạo chu trình: DE (1) → BC (2) → AB (3) → CD (4). Bốn cạnh này đã kết nối liên thông đủ 5 trạm A, B, C, D, E. Tổng chi phí nhỏ nhất = 1 + 2 + 3 + 4 = 10 tỉ đồng."
        }
      ]
    },
    {
      "unitId": "U3-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình lượng giác trên đoạn",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-067",
          "number": 67,
          "difficulty": 3,
          "prompt": "Tổng tất cả các nghiệm của phương trình 2cos<sup>2</sup>x − 3cos x + 1 = 0 thuộc đoạn [0; 2π] bằng:",
          "options": [
            "2π.",
            "3π.",
            "4π.",
            "5π."
          ],
          "answer": 2,
          "explanation": "Phương trình ⇔ (2cos x − 1)(cos x − 1) = 0 ⇔ cos x = 1 hoặc cos x = 1/2. Trên [0; 2π]: cos x = 1 cho x = 0 và x = 2π; cos x = 1/2 cho x = π/3 và x = 5π/3. Tổng 4 nghiệm = 0 + 2π + π/3 + 5π/3 = 4π."
        }
      ]
    },
    {
      "unitId": "U3-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Tọa độ vectơ - Góc giữa hai vectơ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-068",
          "number": 68,
          "difficulty": 2,
          "prompt": "Trong mặt phẳng tọa độ Oxy, cho hai vectơ u = (1; 3) và v = (2; 1). Góc giữa hai vectơ u và v bằng:",
          "options": [
            "30°.",
            "45°.",
            "60°.",
            "135°."
          ],
          "answer": 1,
          "explanation": "Ta có cos(u, v) = (1·2 + 3·1) / [√(1<sup>2</sup> + 3<sup>2</sup>)·√(2<sup>2</sup> + 1<sup>2</sup>)] = 5 / (√10 · √5) = 5 / (5√2) = 1/√2 ⇒ góc giữa hai vectơ bằng 45°."
        }
      ]
    },
    {
      "unitId": "U3-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Đạo hàm - Cực trị hàm trùng phương",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-069",
          "number": 69,
          "difficulty": 2,
          "prompt": "Giá trị cực tiểu của hàm số y = x<sup>4</sup> − 4x<sup>2</sup> + 5 bằng:",
          "options": [
            "−1.",
            "1.",
            "3.",
            "5."
          ],
          "answer": 1,
          "explanation": "Đạo hàm y' = 4x<sup>3</sup> − 8x = 4x(x<sup>2</sup> − 2) = 0 ⇔ x = 0 (cực đại y = 5) hoặc x = ±√2 (hai điểm cực tiểu). Giá trị cực tiểu y(±√2) = (√2)<sup>4</sup> − 4(√2)<sup>2</sup> + 5 = 4 − 8 + 5 = 1."
        }
      ]
    },
    {
      "unitId": "U3-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Tính chất tích phân xác định",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-070",
          "number": 70,
          "difficulty": 1,
          "prompt": "Cho hàm số f(x) liên tục trên ℝ thỏa mãn ∫<sub>0</sub><sup>2</sup> f(x)dx = 5 và ∫<sub>2</sub><sup>5</sup> f(x)dx = −3. Giá trị của tích phân I = ∫<sub>0</sub><sup>5</sup> [2f(x) + 3]dx bằng:",
          "options": [
            "7.",
            "15.",
            "19.",
            "25."
          ],
          "answer": 2,
          "explanation": "Ta có ∫<sub>0</sub><sup>5</sup> f(x)dx = ∫<sub>0</sub><sup>2</sup> f(x)dx + ∫<sub>2</sub><sup>5</sup> f(x)dx = 5 + (−3) = 2. Suy ra I = 2·2 + 3·(5 − 0) = 4 + 15 = 19."
        }
      ]
    },
    {
      "unitId": "U3-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Diện tích hình phẳng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Diện tích hình phẳng giới hạn bởi đồ thị hàm số y = x<sup>2</sup> − 2x và đường thẳng y = x bằng:",
          "options": [
            "7/2.",
            "9/2.",
            "11/2.",
            "9."
          ],
          "answer": 1,
          "explanation": "Hoành độ giao điểm: x<sup>2</sup> − 2x = x ⇔ x<sup>2</sup> − 3x = 0 ⇔ x = 0 hoặc x = 3. Diện tích S = ∫<sub>0</sub><sup>3</sup> |x − (x<sup>2</sup> − 2x)|dx = ∫<sub>0</sub><sup>3</sup> (3x − x<sup>2</sup>)dx = (3x<sup>2</sup>/2 − x<sup>3</sup>/3)|<sub>0</sub><sup>3</sup> = 27/2 − 9 = 9/2."
        }
      ]
    },
    {
      "unitId": "U3-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Bài toán tối ưu thực tế",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P3-072",
          "number": 72,
          "difficulty": 2,
          "prompt": "Một nông dân dùng 120 m lưới thép để rào một khu đất hình chữ nhật dọc theo bờ sông thẳng (một cạnh giáp bờ sông không cần rào, chỉ rào 3 cạnh còn lại). Diện tích lớn nhất của khu đất có thể rào được bằng:",
          "options": [
            "900 m<sup>2</sup>.",
            "1.200 m<sup>2</sup>.",
            "1.600 m<sup>2</sup>.",
            "1.800 m<sup>2</sup>."
          ],
          "answer": 3,
          "explanation": "Gọi x (m) là độ dài mỗi cạnh vuông góc với bờ sông ⇒ cạnh song song bờ sông có độ dài 120 − 2x (0 < x < 60). Diện tích S(x) = x(120 − 2x) = −2x<sup>2</sup> + 120x. S'(x) = −4x + 120 = 0 ⇔ x = 30 ⇒ S<sub>max</sub> = 30 × 60 = 1.800 m<sup>2</sup>."
        }
      ]
    },
    {
      "unitId": "U3-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Quy hoạch tuyến tính - Tối đa hóa lợi nhuận",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Một xưởng mộc thủ công sản xuất hai loại sản phẩm là bàn gỗ (x chiếc) và ghế gỗ (y chiếc) trong mỗi tuần. Để sản xuất 1 chiếc bàn cần 2 đơn vị gỗ và 1 giờ sơn; để sản xuất 1 chiếc ghế cần 1 đơn vị gỗ và 2 giờ sơn. Xưởng có tối đa 28 đơn vị gỗ và 26 giờ sơn mỗi tuần. Lợi nhuận thu được là 500 nghìn đồng cho mỗi chiếc bàn và 400 nghìn đồng cho mỗi chiếc ghế.</p>",
      "questions": [
        {
          "id": "VACT27-P3-073",
          "number": 73,
          "difficulty": 1,
          "prompt": "Hệ bất phương trình mô tả các ràng buộc về nguyên liệu gỗ và thời gian sơn mỗi tuần của xưởng là:",
          "options": [
            "2x + y ≤ 28; x + 2y ≤ 26; x ≥ 0; y ≥ 0.",
            "x + 2y ≤ 28; 2x + y ≤ 26; x ≥ 0; y ≥ 0.",
            "2x + y ≥ 28; x + 2y ≥ 26; x ≥ 0; y ≥ 0.",
            "2x + y ≤ 26; x + 2y ≤ 28; x ≥ 0; y ≥ 0."
          ],
          "answer": 0,
          "explanation": "Tổng đơn vị gỗ là 2x + y ≤ 28; tổng giờ sơn là x + 2y ≤ 26; điều kiện không âm x ≥ 0, y ≥ 0."
        },
        {
          "id": "VACT27-P3-074",
          "number": 74,
          "difficulty": 3,
          "prompt": "Lợi nhuận tối đa (triệu đồng) xưởng mộc có thể đạt được trong một tuần là:",
          "options": [
            "7,0 triệu đồng.",
            "7,8 triệu đồng.",
            "8,2 triệu đồng.",
            "8,6 triệu đồng."
          ],
          "answer": 2,
          "explanation": "Miền nghiệm là tứ giác có 4 đỉnh: O(0; 0), A(14; 0), B(0; 13) và giao điểm C(10; 8) của hệ 2x + y = 28 và x + 2y = 26. Tính hàm lợi nhuận F = 0,5x + 0,4y (triệu đồng): F(A) = 7,0; F(B) = 5,2; F(C) = 0,5·10 + 0,4·8 = 8,2 triệu đồng (lớn nhất)."
        }
      ]
    },
    {
      "unitId": "U3-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Cấp số cộng",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Cho cấp số cộng (u<sub>n</sub>) thỏa mãn u<sub>3</sub> = 11 và u<sub>8</sub> = 31.</p>",
      "questions": [
        {
          "id": "VACT27-P3-075",
          "number": 75,
          "difficulty": 1,
          "prompt": "Số hạng đầu u<sub>1</sub> và công sai d của cấp số cộng (u<sub>n</sub>) lần lượt là:",
          "options": [
            "u<sub>1</sub> = 3 và d = 4.",
            "u<sub>1</sub> = 4 và d = 3.",
            "u<sub>1</sub> = 1 và d = 5.",
            "u<sub>1</sub> = 5 và d = 3."
          ],
          "answer": 0,
          "explanation": "Ta có u<sub>8</sub> − u<sub>3</sub> = 5d = 31 − 11 = 20 ⇒ d = 4. Từ u<sub>3</sub> = u<sub>1</sub> + 2d = 11 ⇒ u<sub>1</sub> = 11 − 8 = 3."
        },
        {
          "id": "VACT27-P3-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Tổng 15 số hạng đầu tiên S<sub>15</sub> của cấp số cộng (u<sub>n</sub>) bằng:",
          "options": [
            "420.",
            "450.",
            "465.",
            "480."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức S<sub>15</sub> = 15·[2u<sub>1</sub> + 14d] / 2 = 15·(6 + 56) / 2 = 15 × 31 = 465."
        }
      ]
    },
    {
      "unitId": "U3-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học Oxyz - Khoảng cách & Hình chiếu vuông góc",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Trong không gian tọa độ Oxyz, cho điểm A(2; 1; −1) và mặt phẳng (P): x + 2y − 2z + 3 = 0.</p>",
      "questions": [
        {
          "id": "VACT27-P3-077",
          "number": 77,
          "difficulty": 1,
          "prompt": "Khoảng cách từ điểm A đến mặt phẳng (P) bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "9."
          ],
          "answer": 1,
          "explanation": "d(A, (P)) = |2 + 2(1) − 2(−1) + 3| / √(1<sup>2</sup> + 2<sup>2</sup> + (−2)<sup>2</sup>) = |2 + 2 + 2 + 3| / 3 = 9 / 3 = 3."
        },
        {
          "id": "VACT27-P3-078",
          "number": 78,
          "difficulty": 2,
          "prompt": "Tọa độ hình chiếu vuông góc H của điểm A lên mặt phẳng (P) là:",
          "options": [
            "H(1; −1; 1).",
            "H(3; 3; −3).",
            "H(1; 1; −1).",
            "H(−1; −1; 1)."
          ],
          "answer": 0,
          "explanation": "Đường thẳng qua A vuông góc với (P) có vectơ chỉ phương n = (1; 2; −2): x = 2 + t, y = 1 + 2t, z = −1 − 2t. Thay vào (P): (2 + t) + 2(1 + 2t) − 2(−1 − 2t) + 3 = 0 ⇔ 9t + 9 = 0 ⇔ t = −1 ⇒ H(1; −1; 1)."
        }
      ]
    },
    {
      "unitId": "U3-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Khảo sát hàm bậc ba & Tương giao",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số y = x<sup>3</sup> − 3x<sup>2</sup> + 2 có đồ thị là (C).</p>",
      "questions": [
        {
          "id": "VACT27-P3-079",
          "number": 79,
          "difficulty": 1,
          "prompt": "Hàm số đã cho nghịch biến trên khoảng nào sau đây?",
          "options": [
            "(−∞; 0).",
            "(−2; 2).",
            "(2; +∞).",
            "(0; 2)."
          ],
          "answer": 3,
          "explanation": "Đạo hàm y' = 3x<sup>2</sup> − 6x = 3x(x − 2). Ta có y' < 0 ⇔ 0 < x < 2, nên hàm số nghịch biến trên khoảng (0; 2)."
        },
        {
          "id": "VACT27-P3-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Gọi M và m lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn [−1; 4]. Giá trị của M + m bằng:",
          "options": [
            "14.",
            "16.",
            "18.",
            "20."
          ],
          "answer": 1,
          "explanation": "Tính giá trị tại hai đầu mút và các điểm dừng trong (−1; 4): y(−1) = −2, y(0) = 2, y(2) = −2, y(4) = 64 − 48 + 2 = 18. Vậy M = 18, m = −2 ⇒ M + m = 16."
        },
        {
          "id": "VACT27-P3-081",
          "number": 81,
          "difficulty": 3,
          "prompt": "Có bao nhiêu giá trị nguyên của tham số m để phương trình x<sup>3</sup> − 3x<sup>2</sup> + 2 = m có đúng 3 nghiệm thực phân biệt?",
          "options": [
            "2.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 1,
          "explanation": "Hàm số có giá trị cực đại y<sub>CĐ</sub> = y(0) = 2 và giá trị cực tiểu y<sub>CT</sub> = y(2) = −2. Phương trình có 3 nghiệm phân biệt ⇔ −2 < m < 2. Các giá trị nguyên của m là {−1; 0; 1}, có đúng 3 giá trị."
        }
      ]
    },
    {
      "unitId": "U3-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Xác suất cổ điển & Biến cố đối",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Một hộp kín chứa 5 quả cầu đỏ và 4 quả cầu xanh có kích thước và khối lượng hoàn toàn giống nhau. Lấy ngẫu nhiên đồng thời 3 quả cầu từ hộp.</p>",
      "questions": [
        {
          "id": "VACT27-P3-082",
          "number": 82,
          "difficulty": 2,
          "prompt": "Xác suất để cả 3 quả cầu lấy ra đều là màu đỏ bằng:",
          "options": [
            "5/42.",
            "1/7.",
            "5/21.",
            "1/6."
          ],
          "answer": 0,
          "explanation": "Không gian mẫu n(Ω) = C<sub>9</sub><sup>3</sup> = 84. Số cách chọn 3 quả đỏ là C<sub>5</sub><sup>3</sup> = 10. Xác suất P = 10/84 = 5/42."
        },
        {
          "id": "VACT27-P3-083",
          "number": 83,
          "difficulty": 2,
          "prompt": "Xác suất để lấy được đúng 2 quả cầu đỏ và 1 quả cầu xanh bằng:",
          "options": [
            "5/21.",
            "10/21.",
            "11/21.",
            "20/21."
          ],
          "answer": 1,
          "explanation": "Số cách chọn 2 quả đỏ và 1 quả xanh là C<sub>5</sub><sup>2</sup> · C<sub>4</sub><sup>1</sup> = 10 × 4 = 40. Xác suất P = 40/84 = 10/21."
        },
        {
          "id": "VACT27-P3-084",
          "number": 84,
          "difficulty": 2,
          "prompt": "Xác suất để trong 3 quả cầu lấy ra có <strong>ít nhất 1 quả cầu xanh</strong> bằng:",
          "options": [
            "35/42.",
            "37/42.",
            "19/21.",
            "41/42."
          ],
          "answer": 1,
          "explanation": "Biến cố đối của 'có ít nhất 1 quả xanh' là 'cả 3 quả đều đỏ' (P = 5/42). Do đó P(ít nhất 1 xanh) = 1 − 5/42 = 37/42."
        }
      ]
    },
    {
      "unitId": "U3-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Đường Elip",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Trong mặt phẳng tọa độ Oxy, cho elip (E) có phương trình chính tắc x<sup>2</sup>/25 + y<sup>2</sup>/9 = 1 với hai tiêu điểm F<sub>1</sub>, F<sub>2</sub>.</p>",
      "questions": [
        {
          "id": "VACT27-P3-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Tiêu cự F<sub>1</sub>F<sub>2</sub> của elip (E) bằng:",
          "options": [
            "4.",
            "6.",
            "8.",
            "10."
          ],
          "answer": 2,
          "explanation": "Ta có a<sup>2</sup> = 25 ⇒ a = 5; b<sup>2</sup> = 9 ⇒ b = 3 ⇒ c = √(a<sup>2</sup> − b<sup>2</sup>) = √(25 − 9) = 4. Tiêu cự F<sub>1</sub>F<sub>2</sub> = 2c = 8."
        },
        {
          "id": "VACT27-P3-086",
          "number": 86,
          "difficulty": 1,
          "prompt": "Tâm sai e của elip (E) bằng:",
          "options": [
            "0,6.",
            "0,75.",
            "0,8.",
            "1,25."
          ],
          "answer": 2,
          "explanation": "Tâm sai của elip là e = c / a = 4 / 5 = 0,8."
        },
        {
          "id": "VACT27-P3-087",
          "number": 87,
          "difficulty": 2,
          "prompt": "Xét điểm M bất kỳ thuộc elip (E) thỏa mãn khoảng cách MF<sub>1</sub> = 7. Độ dài đoạn thẳng MF<sub>2</sub> bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 1,
          "explanation": "Theo định nghĩa elip, mọi điểm M ∈ (E) đều thỏa mãn MF<sub>1</sub> + MF<sub>2</sub> = 2a = 10. Vì MF<sub>1</sub> = 7 nên MF<sub>2</sub> = 10 − 7 = 3."
        }
      ]
    },
    {
      "unitId": "U3-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Hình chóp tứ giác đều",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho hình chóp tứ giác đều S.ABCD có cạnh đáy AB = 2a, tâm đáy là O và chiều cao SO = a√3.</p>",
      "questions": [
        {
          "id": "VACT27-P3-088",
          "number": 88,
          "difficulty": 2,
          "prompt": "Thể tích của khối chóp S.ABCD bằng:",
          "options": [
            "(4a<sup>3</sup>√3) / 3.",
            "4a<sup>3</sup>√3.",
            "(2a<sup>3</sup>√3) / 3.",
            "2a<sup>3</sup>√3."
          ],
          "answer": 0,
          "explanation": "Diện tích hình vuông đáy S<sub>ABCD</sub> = (2a)<sup>2</sup> = 4a<sup>2</sup>. Thể tích V = (1/3)·S<sub>ABCD</sub>·SO = (1/3)·4a<sup>2</sup>·a√3 = (4a<sup>3</sup>√3)/3."
        },
        {
          "id": "VACT27-P3-089",
          "number": 89,
          "difficulty": 2,
          "prompt": "Góc giữa mặt bên (SAB) và mặt phẳng đáy (ABCD) bằng:",
          "options": [
            "30°.",
            "45°.",
            "60°.",
            "75°."
          ],
          "answer": 2,
          "explanation": "Gọi M là trung điểm AB ⇒ OM ⊥ AB và SM ⊥ AB, nên góc giữa (SAB) và (ABCD) là góc SMO. Ta có OM = AB/2 = a ⇒ tan(SMO) = SO / OM = (a√3)/a = √3 ⇒ góc bằng 60°."
        },
        {
          "id": "VACT27-P3-090",
          "number": 90,
          "difficulty": 3,
          "prompt": "Khoảng cách từ tâm O của đáy đến mặt phẳng (SAB) bằng:",
          "options": [
            "a / 2.",
            "(a√2) / 2.",
            "(a√3) / 2.",
            "a."
          ],
          "answer": 2,
          "explanation": "Trong tam giác vuông SOM (vuông tại O), hạ OH ⊥ SM ⇒ OH ⊥ (SAB). Ta có SM = √(SO<sup>2</sup> + OM<sup>2</sup>) = √(3a<sup>2</sup> + a<sup>2</sup>) = 2a ⇒ d(O, (SAB)) = OH = (SO·OM)/SM = (a√3·a)/(2a) = (a√3)/2."
        }
      ]
    },
    {
      "unitId": "U3-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Sắp xếp bàn tròn 6 người",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Sáu người bạn gồm <strong>An, Bình, Cúc, Duy, Lan, Phúc</strong> cùng ngồi quanh một chiếc bàn tròn có đúng 6 ghế xếp cách đều nhau (mỗi người ngồi đối diện trực tiếp với đúng 1 người qua tâm bàn và ngồi kề với đúng 2 người). Biết các dữ kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>Bình</strong> ngồi đối diện trực tiếp với <strong>An</strong>.</li><li><strong>Cúc</strong> ngồi đối diện trực tiếp với <strong>Duy</strong>.</li><li><strong>Lan</strong> ngồi kề bên cả <strong>An</strong> và <strong>Duy</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P3-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Ai là người ngồi <strong>đối diện trực tiếp</strong> với <strong>Lan</strong>?",
          "options": [
            "Bình.",
            "Cúc.",
            "Duy.",
            "Phúc."
          ],
          "answer": 3,
          "explanation": "6 người chia thành 3 cặp ngồi đối diện nhau: (An – Bình) và (Cúc – Duy) đã xác định. Do đó hai người còn lại là Lan và Phúc bắt buộc phải ngồi đối diện nhau."
        },
        {
          "id": "VACT27-P3-092",
          "number": 92,
          "difficulty": 2,
          "prompt": "Hai người nào ngồi <strong>kề bên</strong> <strong>Phúc</strong>?",
          "options": [
            "An và Duy.",
            "Bình và Cúc.",
            "Bình và Duy.",
            "An và Cúc."
          ],
          "answer": 1,
          "explanation": "Vì Lan ngồi giữa An và Duy, nên người đối diện với Lan (là Phúc) bắt buộc phải ngồi giữa hai người đối diện tương ứng của An và Duy — tức là ngồi giữa Bình và Cúc."
        },
        {
          "id": "VACT27-P3-093",
          "number": 93,
          "difficulty": 2,
          "prompt": "Phát biểu nào sau đây <strong>chắc chắn đúng</strong>?",
          "options": [
            "An ngồi kề bên Cúc và Lan.",
            "Duy ngồi kề bên Phúc và Lan.",
            "Bình ngồi kề bên Cúc và An.",
            "Cúc ngồi kề bên Duy và Phúc."
          ],
          "answer": 0,
          "explanation": "Thứ tự vòng tròn duy nhất (tính cả chiều ngược lại) là An – Lan – Duy – Bình – Phúc – Cúc – (An). Do đó An luôn ngồi giữa Lan và Cúc."
        }
      ]
    },
    {
      "unitId": "U3-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Lập nhóm có điều kiện ràng buộc",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Một viện nghiên cứu cần chọn ra một nhóm công tác gồm đúng <strong>4 người</strong> từ 7 ứng viên, trong đó có 3 kỹ sư (<strong>E1, E2, E3</strong>) và 4 chuyên viên phân tích (<strong>S1, S2, S3, S4</strong>). Việc lựa chọn phải thỏa mãn đồng thời các điều kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li>Nhóm phải có <strong>ít nhất 2 kỹ sư</strong>.</li><li><strong>E1</strong> và <strong>S1</strong> không thể cùng được chọn vào nhóm.</li><li>Nếu <strong>E2</strong> được chọn thì <strong>S2</strong> cũng bắt buộc phải được chọn.</li><li><strong>S3</strong> và <strong>S4</strong> không thể cùng được chọn vào nhóm.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P3-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Nhóm công tác nào sau đây là <strong>hợp lệ</strong>?",
          "options": [
            "{E1, E2, E3, S1}.",
            "{E1, E3, S3, S4}.",
            "{E1, E2, S2, S3}.",
            "{E2, E3, S1, S3}."
          ],
          "answer": 2,
          "explanation": "Kiểm tra các phương án: A sai (E1 cùng S1 và có E2 nhưng thiếu S2); B sai (S3 cùng S4); D sai (có E2 nhưng thiếu S2). Chỉ C ({E1, E2, S2, S3}) thỏa mãn toàn bộ 4 điều kiện."
        },
        {
          "id": "VACT27-P3-095",
          "number": 95,
          "difficulty": 2,
          "prompt": "Nếu cả 3 kỹ sư (<strong>E1, E2, E3</strong>) đều được chọn vào nhóm, thì thành viên thứ 4 <strong>bắt buộc</strong> phải là ai?",
          "options": [
            "S1.",
            "S2.",
            "S3.",
            "S4."
          ],
          "answer": 1,
          "explanation": "Khi cả 3 kỹ sư (trong đó có E2) đều được chọn, theo điều kiện 3 thì S2 bắt buộc phải có mặt. Vì nhóm chỉ có 4 người nên thành viên thứ 4 duy nhất là S2."
        },
        {
          "id": "VACT27-P3-096",
          "number": 96,
          "difficulty": 3,
          "prompt": "Nếu chuyên viên <strong>S1</strong> được chọn vào nhóm, thì khẳng định nào sau đây <strong>bắt buộc đúng</strong>?",
          "options": [
            "Nhóm được chọn duy nhất là {E2, E3, S1, S2}.",
            "Kỹ sư E1 vẫn có thể được chọn nếu S2 không tham gia.",
            "Chuyên viên S3 bắt buộc phải được chọn cùng với S1.",
            "Có đúng 3 cách lập nhóm hợp lệ chứa S1."
          ],
          "answer": 0,
          "explanation": "Khi S1 được chọn ⇒ loại E1 (điều kiện 2). Vì nhóm cần ít nhất 2 kỹ sư nên bắt buộc chọn cả hai kỹ sư còn lại là E2 và E3. Có E2 ⇒ bắt buộc chọn thêm S2 (điều kiện 3). Đủ 4 người duy nhất: {E2, E3, S1, S2}."
        }
      ]
    },
    {
      "unitId": "U3-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Doanh thu, chi phí & biên lợi nhuận",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Bảng số liệu dưới đây ghi nhận doanh thu và chi phí hoạt động (đơn vị: tỉ đồng) trong 4 quý năm 2025 của Công ty Công nghệ Minh Anh. Biết <strong>Lợi nhuận = Doanh thu − Chi phí</strong> và <strong>Biên lợi nhuận = (Lợi nhuận / Doanh thu) × 100%</strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng doanh thu và chi phí theo 4 quý năm 2025 của Công ty Công nghệ Minh Anh (đơn vị: tỉ đồng)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Quý</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Doanh thu (tỉ đồng)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Chi phí (tỉ đồng)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Quý I</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">120</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">96</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Quý II</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">150</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">114</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Quý III</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">150</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">120</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Quý IV</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">200</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">140</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P3-097",
          "number": 97,
          "difficulty": 2,
          "prompt": "Quý nào trong năm 2025 công ty đạt <strong>biên lợi nhuận (%)</strong> cao nhất?",
          "options": [
            "Quý I.",
            "Quý II.",
            "Quý III.",
            "Quý IV."
          ],
          "answer": 3,
          "explanation": "Tính lợi nhuận và biên lợi nhuận từng quý: Quý I: 24/120 = 20,0%; Quý II: 36/150 = 24,0%; Quý III: 30/150 = 20,0%; Quý IV: 60/200 = 30,0%. Cao nhất là Quý IV (30,0%)."
        },
        {
          "id": "VACT27-P3-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "Lợi nhuận của Quý IV tăng bao nhiêu phần trăm (%) so với lợi nhuận của Quý I?",
          "options": [
            "100%.",
            "125%.",
            "150%.",
            "160%."
          ],
          "answer": 2,
          "explanation": "Lợi nhuận Quý I = 120 − 96 = 24 tỉ đồng; Quý IV = 200 − 140 = 60 tỉ đồng. Mức tăng phần trăm = (60 − 24) / 24 × 100% = 36 / 24 × 100% = 150%."
        },
        {
          "id": "VACT27-P3-099",
          "number": 99,
          "difficulty": 2,
          "prompt": "Lợi nhuận của Quý IV chiếm bao nhiêu phần trăm trong tổng lợi nhuận cả năm 2025 của công ty?",
          "options": [
            "36,0%.",
            "38,5%.",
            "40,0%.",
            "42,5%."
          ],
          "answer": 2,
          "explanation": "Tổng lợi nhuận cả năm = 24 + 36 + 30 + 60 = 150 tỉ đồng. Tỷ trọng Quý IV = 60 / 150 × 100% = 40,0%."
        }
      ]
    },
    {
      "unitId": "U3-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Số trung bình, Trung vị & Mốt ghép nhóm",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Khảo sát thời gian tự học mỗi ngày (đơn vị: phút) của 100 học sinh lớp 12 tại một trường THPT thu được bảng tần số ghép nhóm sau:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng phân bố thời gian tự học mỗi ngày (phút) của 100 học sinh lớp 12</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Khoảng thời gian (phút)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Số học sinh (tần số f)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[30; 60)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">12</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[60; 90)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">24</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[90; 120)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">40</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[120; 150)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">16</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[150; 180)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">8</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P3-100",
          "number": 100,
          "difficulty": 2,
          "prompt": "Thời gian tự học trung bình (ước lượng từ giá trị đại diện các nhóm) của 100 học sinh trên bằng:",
          "options": [
            "98,4 phút.",
            "100,2 phút.",
            "101,5 phút.",
            "102,0 phút."
          ],
          "answer": 1,
          "explanation": "Giá trị đại diện các nhóm lần lượt là 45; 75; 105; 135; 165. Số trung bình = (12×45 + 24×75 + 40×105 + 16×135 + 8×165) / 100 = (540 + 1800 + 4200 + 2160 + 1320) / 100 = 10.020 / 100 = 100,2 phút."
        },
        {
          "id": "VACT27-P3-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Số trung vị M<sub>e</sub> của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "97,5 phút.",
            "99,0 phút.",
            "100,5 phút.",
            "102,0 phút."
          ],
          "answer": 2,
          "explanation": "Cỡ mẫu N = 100 ⇒ N/2 = 50. Tần số tích lũy: 12, 36, 76, 92, 100 ⇒ nhóm chứa trung vị là [90; 120). Áp dụng công thức: M<sub>e</sub> = 90 + [(50 − 36) / 40] × 30 = 90 + 10,5 = 100,5 phút."
        },
        {
          "id": "VACT27-P3-102",
          "number": 102,
          "difficulty": 2,
          "prompt": "Mốt M<sub>o</sub> của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "100,0 phút.",
            "101,5 phút.",
            "102,0 phút.",
            "105,0 phút."
          ],
          "answer": 2,
          "explanation": "Nhóm có tần số lớn nhất là [90; 120) với f<sub>m</sub> = 40, nhóm liền trước f<sub>m−1</sub> = 24, nhóm liền sau f<sub>m+1</sub> = 16. M<sub>o</sub> = 90 + [(40 − 24) / ((40 − 24) + (40 − 16))] × 30 = 90 + (16 / 40) × 30 = 102,0 phút."
        }
      ]
    },
    {
      "unitId": "U3-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Phản ứng este hóa & Cân bằng hóa học)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Trong phòng thí nghiệm, etyl axetat (CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>, mùi thơm dễ chịu giống mùi táo chín) được điều chế bằng phản ứng este hóa giữa axit axetic và etanol có mặt axit sunfuric đặc làm xúc tác khi đun nóng:</p><p class='mb-2 font-semibold text-center'>CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH ⇌ CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O &nbsp;&nbsp;(H<sub>2</sub>SO<sub>4</sub> đặc, t°)</p><p>Phản ứng este hóa là phản ứng thuận nghịch diễn ra chậm ở nhiệt độ thường. Trong thí nghiệm, một học sinh đun nóng hỗn hợp gồm <strong>12,0 g axit axetic</strong> (M = 60 g/mol) với <strong>13,8 g etanol</strong> (M = 46 g/mol) có thêm vài giọt H<sub>2</sub>SO<sub>4</sub> đặc. Sau khi tách sản phẩm, hiệu suất của phản ứng đạt <strong>75%</strong>. Biết khối lượng mol của etyl axetat là M = 88 g/mol và etyl axetat rất ít tan trong nước, nhẹ hơn nước.</p>",
      "questions": [
        {
          "id": "VACT27-P3-103",
          "number": 103,
          "difficulty": 2,
          "prompt": "Trong phản ứng tổng hợp etyl axetat trên, axit sunfuric đặc (H<sub>2</sub>SO<sub>4</sub> đặc) đóng vai trò kép nào?",
          "options": [
            "Vừa làm chất xúc tác tăng tốc độ phản ứng, vừa hút nước giúp cân bằng chuyển dịch theo chiều thuận tạo nhiều este hơn.",
            "Vừa cung cấp thêm nguyên tử cacbon cho phân tử este, vừa làm tăng độ tan của este trong nước.",
            "Vừa làm chất oxi hóa đốt cháy hoàn toàn etanol dư, vừa hạ nhiệt độ sôi của axit axetic.",
            "Vừa trung hòa axit axetic ban đầu, vừa ngăn không cho nước bay hơi khỏi bình phản ứng."
          ],
          "answer": 0,
          "explanation": "H<sub>2</sub>SO<sub>4</sub> đặc có hai vai trò: làm xúc tác đẩy nhanh phản ứng và có tính háo nước mạnh (hấp thụ H<sub>2</sub>O sinh ra), theo nguyên lí Le Chatelier làm cân bằng chuyển dịch sang phải tạo thêm este."
        },
        {
          "id": "VACT27-P3-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Khối lượng etyl axetat (CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>) thực tế thu được trong thí nghiệm trên bằng:",
          "options": [
            "11,0 g.",
            "13,2 g.",
            "17,6 g.",
            "19,8 g."
          ],
          "answer": 1,
          "explanation": "Tính số mol: n(CH<sub>3</sub>COOH) = 12,0 / 60 = 0,20 mol; n(C<sub>2</sub>H<sub>5</sub>OH) = 13,8 / 46 = 0,30 mol. Vì tỉ lệ phản ứng 1:1 nên axit axetic là chất hết (tính hiệu suất theo axit). Số mol este thu được = 0,20 × 75% = 0,15 mol ⇒ m<sub>este</sub> = 0,15 × 88 = 13,2 g."
        },
        {
          "id": "VACT27-P3-105",
          "number": 105,
          "difficulty": 2,
          "prompt": "Sau khi kết thúc phản ứng, người ta rót hỗn hợp sản phẩm vào ống nghiệm chứa dung dịch muối ăn (NaCl) bão hòa rồi lắc nhẹ và để yên. Hiện tượng quan sát được và mục đích của bước này là gì?",
          "options": [
            "Hỗn hợp đồng nhất hoàn toàn thành một pha trong suốt để dễ lọc bỏ kết tủa.",
            "Chất lỏng tách thành hai lớp rõ rệt; lớp etyl axetat nhẹ hơn nổi lên trên vì dung dịch NaCl bão hòa làm giảm độ tan của este và tăng khối lượng riêng lớp nước phía dưới.",
            "Etyl axetat chìm hoàn toàn xuống đáy ống nghiệm và phản ứng tạo khí CO<sub>2</sub> sủi bọt mạnh.",
            "Dung dịch NaCl bão hòa thủy phân toàn bộ etyl axetat ngược lại thành axit axetic ban đầu."
          ],
          "answer": 1,
          "explanation": "Thêm dung dịch NaCl bão hòa giúp tăng khối lượng riêng pha nước và giảm độ tan của este (hiệu ứng muối tách), nhờ đó etyl axetat (nhẹ hơn nước, không tan) tách thành lớp rõ rệt nổi lên trên để dễ chiết."
        }
      ]
    },
    {
      "unitId": "U3-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Phóng xạ & Chu kì bán rã)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Hiện tượng phóng xạ là quá trình phân rã tự phát của một hạt nhân không bền vững, phát ra các tia phóng xạ và biến đổi thành hạt nhân khác. Khối lượng chất phóng xạ còn lại sau thời gian t tuân theo định luật phân rã phóng xạ: <strong>m(t) = m<sub>0</sub> · 2<sup>−t/T</sup></strong>, trong đó m<sub>0</sub> là khối lượng ban đầu và T là chu kì bán rã (khoảng thời gian để một nửa số hạt nhân ban đầu bị phân rã). Quá trình phân rã phóng xạ có tính tự phát và <strong>không phụ thuộc</strong> vào các tác động vật lí hay hóa học bên ngoài như nhiệt độ, áp suất.</p><p>Trong y học hạt nhân, đồng vị phóng xạ Iodine-131 (<sup>131</sup><sub>53</sub>I) được sử dụng phổ biến để chẩn đoán và điều trị bệnh tuyến giáp vì tuyến giáp hấp thụ chọn lọc i-ốt. Đồng vị <sup>131</sup><sub>53</sub>I phóng xạ tia β<sup>−</sup> (hạt electron <sup>0</sup><sub>−1</sub>e) biến đổi thành hạt nhân con Xenon bền, với chu kì bán rã <strong>T = 8 ngày</strong>. Một bệnh viện nhập về một mẫu dược chất chứa ban đầu <strong>m<sub>0</sub> = 40 mg</strong> đồng vị <sup>131</sup><sub>53</sub>I.</p>",
      "questions": [
        {
          "id": "VACT27-P3-106",
          "number": 106,
          "difficulty": 2,
          "prompt": "Sau thời gian t = 24 ngày kể từ lúc nhập mẫu, khối lượng đồng vị <sup>131</sup><sub>53</sub>I <strong>còn lại</strong> trong mẫu dược chất bằng:",
          "options": [
            "2,5 mg.",
            "5,0 mg.",
            "10,0 mg.",
            "15,0 mg."
          ],
          "answer": 1,
          "explanation": "Số chu kì bán rã là t / T = 24 / 8 = 3. Khối lượng còn lại m = 40 · 2<sup>−3</sup> = 40 / 8 = 5,0 mg."
        },
        {
          "id": "VACT27-P3-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Sau đúng 16 ngày kể từ lúc nhập mẫu, khối lượng đồng vị <sup>131</sup><sub>53</sub>I <strong>đã bị phân rã</strong> bằng:",
          "options": [
            "10,0 mg.",
            "20,0 mg.",
            "30,0 mg.",
            "35,0 mg."
          ],
          "answer": 2,
          "explanation": "Sau t = 16 ngày = 2T, khối lượng còn lại m = 40 · 2<sup>−2</sup> = 10,0 mg ⇒ khối lượng đã bị phân rã Δm = m<sub>0</sub> − m = 40 − 10 = 30,0 mg."
        },
        {
          "id": "VACT27-P3-108",
          "number": 108,
          "difficulty": 3,
          "prompt": "Dựa vào định luật bảo toàn số khối và điện tích trong phóng xạ β<sup>−</sup> (<sup>131</sup><sub>53</sub>I → <sup>A</sup><sub>Z</sub>Xe + <sup>0</sup><sub>−1</sub>e + ν̄) cùng tính chất phóng xạ, nhận định nào sau đây là <strong>đúng</strong>?",
          "options": [
            "Hạt nhân con Xenon tạo thành có số khối A = 131 và số proton Z = 54.",
            "Hạt nhân con Xenon tạo thành có số khối A = 130 và số proton Z = 52.",
            "Nếu bảo quản mẫu dược chất trong tủ lạnh ở −20°C thì chu kì bán rã T sẽ kéo dài hơn 8 ngày.",
            "Tia β<sup>−</sup> mang điện tích dương nên bị lệch về bản âm trong điện trường."
          ],
          "answer": 0,
          "explanation": "Bảo toàn số khối: 131 = A + 0 ⇒ A = 131. Bảo toàn điện tích: 53 = Z + (−1) ⇒ Z = 54 (<sup>131</sup><sub>54</sub>Xe). Chu kì bán rã không đổi theo nhiệt độ (C sai); tia β<sup>−</sup> là electron mang điện âm (D sai)."
        }
      ]
    },
    {
      "unitId": "U3-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Cấu trúc & Nhân đôi ADN)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Phân tử ADN mạch kép gồm hai chuỗi pôlinuclêôtit xoắn song song ngược chiều, liên kết với nhau theo nguyên tắc bổ sung: Ađênin (A) liên kết với Timin (T) bằng <strong>2 liên kết hiđrô</strong>; Guanin (G) liên kết với Xitôzin (X/C) bằng <strong>3 liên kết hiđrô</strong>. Mỗi cặp nuclêôtit có chiều dài trung bình <strong>3,4 Å</strong> (0,34 nm). Khi nhân đôi k lần liên tiếp theo nguyên tắc bán bảo toàn, từ 1 phân tử ADN mẹ tạo ra 2<sup>k</sup> phân tử ADN con giống hệt nhau, cần môi trường nội bào cung cấp tổng số nuclêôtit tự do bằng <strong>N · (2<sup>k</sup> − 1)</strong>.</p><p>Một gen (đoạn phân tử ADN mạch kép) có chiều dài <strong>L = 5.100 Å</strong> và số nuclêôtit loại <strong>G chiếm 30%</strong> tổng số nuclêôtit của cả gen.</p>",
      "questions": [
        {
          "id": "VACT27-P3-109",
          "number": 109,
          "difficulty": 2,
          "prompt": "Tổng số nuclêôtit (N) và số nuclêôtit loại Ađênin (A) của gen trên lần lượt là:",
          "options": [
            "N = 1.500 và A = 300.",
            "N = 3.000 và A = 600.",
            "N = 3.000 và A = 900.",
            "N = 6.000 và A = 1.200."
          ],
          "answer": 1,
          "explanation": "Số cặp nuclêôtit = L / 3,4 = 5.100 / 3,4 = 1.500 cặp ⇒ tổng số nuclêôtit N = 3.000. Vì %A + %G = 50% và %G = 30% ⇒ %A = 20% ⇒ A = 0,20 × 3.000 = 600 nuclêôtit (và G = 900)."
        },
        {
          "id": "VACT27-P3-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Tổng số liên kết hiđrô (H) giữa hai mạch đơn của gen trên bằng:",
          "options": [
            "3.300.",
            "3.600.",
            "3.900.",
            "4.200."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức H = 2A + 3G = 2×600 + 3×900 = 1.200 + 2.700 = 3.900 liên kết hiđrô."
        },
        {
          "id": "VACT27-P3-111",
          "number": 111,
          "difficulty": 2,
          "prompt": "Nếu gen trên thực hiện nhân đôi liên tiếp <strong>3 lần</strong>, tổng số nuclêôtit tự do mà môi trường nội bào cần cung cấp bằng:",
          "options": [
            "9.000.",
            "18.000.",
            "21.000.",
            "24.000."
          ],
          "answer": 2,
          "explanation": "Số nuclêôtit tự do môi trường cung cấp = N · (2<sup>3</sup> − 1) = 3.000 × (8 − 1) = 21.000 nuclêôtit."
        }
      ]
    },
    {
      "unitId": "U3-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Năng lượng tái tạo & Chuyển dịch xanh)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Với đường bờ biển dài hơn 3.260 km, tốc độ gió ven bờ ổn định và số giờ nắng trung bình cao (đặc biệt tại khu vực Duyên hải Nam Trung Bộ và Tây Nguyên đạt 2.000–2.600 giờ/năm), Việt Nam sở hữu tiềm năng rất lớn để phát triển năng lượng tái tạo như điện mặt trời và điện gió. Theo định hướng Quy hoạch phát triển điện lực quốc gia thời kỳ 2021–2030, tầm nhìn đến năm 2050 (Quy hoạch điện VIII), Việt Nam đẩy mạnh chuyển dịch cơ cấu nguồn điện theo hướng giảm dần nhiệt điện than và tăng mạnh tỷ trọng năng lượng tái tạo nhằm thực hiện cam kết đạt phát thải ròng bằng “0” (Net Zero) vào năm 2050.</p><p>Tuy nhiên, quá trình mở rộng nhanh điện mặt trời và điện gió thời gian qua cũng bộc lộ những thách thức kỹ thuật rõ nét: nguồn phát tập trung dày đặc tại một số tỉnh Nam Trung Bộ trong khi phụ tải tiêu thụ lớn lại nằm ở vùng Đông Nam Bộ và Đồng bằng sông Hồng, gây quá tải cục bộ đường dây truyền tải 220 kV – 500 kV. Bên cạnh đó, công suất điện gió và điện mặt trời biến động mạnh theo thời tiết và thời điểm trong ngày, đòi hỏi phải đầu tư đồng bộ hệ thống truyền tải liên vùng, nhà máy thủy điện tích năng và hệ thống pin lưu trữ năng lượng (BESS) để đảm bảo an toàn vận hành lưới điện quốc gia.</p>",
      "questions": [
        {
          "id": "VACT27-P3-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Theo đoạn thông tin, hai vùng có lợi thế nổi bật về số giờ nắng cao để phát triển điện mặt trời ở nước ta là:",
          "options": [
            "Trung du và miền núi Bắc Bộ và Đồng bằng sông Hồng.",
            "Duyên hải Nam Trung Bộ và Tây Nguyên.",
            "Bắc Trung Bộ và vùng núi cao Tây Bắc.",
            "Chỉ riêng các đảo xa bờ thuộc Vịnh Bắc Bộ."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu trực tiếp: khu vực Duyên hải Nam Trung Bộ và Tây Nguyên có số giờ nắng cao (2.000–2.600 giờ/năm), rất thuận lợi phát triển điện mặt trời."
        },
        {
          "id": "VACT27-P3-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Nguyên nhân chính gây ra tình trạng <strong>quá tải cục bộ lưới điện truyền tải</strong> khi phát triển nhanh điện gió, điện mặt trời được đề cập ở đoạn 2 là gì?",
          "options": [
            "Nhu cầu sử dụng điện tại Đông Nam Bộ và Đồng bằng sông Hồng giảm mạnh.",
            "Sự lệch pha về không gian giữa nơi tập trung nguồn phát (Nam Trung Bộ) với các trung tâm tiêu thụ phụ tải lớn (Đông Nam Bộ, ĐBSH).",
            "Chi phí sản xuất pin mặt trời tăng vọt khiến các nhà máy phải ngừng hoạt động.",
            "Việt Nam đã đóng cửa toàn bộ các nhà máy thủy điện truyền thống từ năm 2021."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 chỉ rõ: nguồn phát tập trung dày đặc ở một số tỉnh Nam Trung Bộ, trong khi trung tâm phụ tải tiêu thụ lớn nằm ở Đông Nam Bộ và Đồng bằng sông Hồng, gây áp lực lên đường dây 220–500 kV."
        },
        {
          "id": "VACT27-P3-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Để khắc phục tính bất ổn định theo thời tiết của điện gió và điện mặt trời, giải pháp kỹ thuật đồng bộ nào được đoạn thông tin nhấn mạnh?",
          "options": [
            "Phát triển hệ thống truyền tải liên vùng kết hợp thủy điện tích năng và pin lưu trữ năng lượng (BESS).",
            "Chỉ cấp điện cho khu vực Nam Trung Bộ vào ban ngày và cắt điện toàn quốc vào ban đêm.",
            "Ngừng phát triển hoàn toàn năng lượng tái tạo để quay lại mở rộng nhiệt điện than.",
            "Hạ điện áp toàn bộ hệ thống đường dây liên vùng xuống dưới 110 kV."
          ],
          "answer": 0,
          "explanation": "Câu cuối đoạn 2 nêu rõ: cần đầu tư đồng bộ lưới truyền tải liên vùng, thủy điện tích năng và hệ thống pin lưu trữ năng lượng (BESS) để giữ ổn định lưới điện quốc gia."
        }
      ]
    },
    {
      "unitId": "U3-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Cách mạng tháng Tám năm 1945)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Giữa tháng 8/1945, Chiến tranh thế giới thứ hai bước vào giai đoạn kết thúc: quân phiệt Nhật Bản tuyên bố đầu hàng Đồng minh không điều kiện (15/8/1945), quân Nhật ở Đông Dương rệu rã, chính quyền tay sai Trần Trọng Kim hoang mang tột độ. Trong khi đó, quân đội các nước Đồng minh chưa kịp kéo vào Đông Dương để giải giáp quân Nhật. Trước “thời cơ ngàn năm có một” ấy, Đảng Cộng sản Đông Dương và Mặt trận Việt Minh — vốn đã chuẩn bị lực lượng chính trị, lực lượng vũ trang và căn cứ địa suốt từ năm 1941 — lập tức phát lệnh Tổng khởi nghĩa trên cả nước.</p><p>Chỉ trong vòng nửa tháng (từ 14/8 đến 28/8/1945), cuộc Tổng khởi nghĩa đã giành thắng lợi nhanh chóng, ít đổ máu trên phạm vi toàn quốc, tiêu biểu là thắng lợi tại Hà Nội (19/8), Huế (23/8) và Sài Gòn (25/8). Ngày 2/9/1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc bản <em>Tuyên ngôn Độc lập</em>, khai sinh nước Việt Nam Dân chủ Cộng hòa — mở ra kỷ nguyên mới cho dân tộc: kỷ nguyên độc lập, tự do và nhân dân làm chủ đất nước.</p>",
      "questions": [
        {
          "id": "VACT27-P3-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Điều kiện khách quan đặc biệt tạo nên <strong>“thời cơ ngàn năm có một”</strong> cho cuộc Tổng khởi nghĩa tháng Tám năm 1945 là gì?",
          "options": [
            "Phát xít Nhật đầu hàng Đồng minh không điều kiện, chính quyền tay sai rệu rã trong khi quân Đồng minh chưa kịp tiến vào Đông Dương.",
            "Thực dân Pháp tự nguyện trao trả toàn bộ chủ quyền lãnh thổ cho Mặt trận Việt Minh.",
            "Quân đội các nước Đồng minh đã trực tiếp tiến vào giải giáp quân Nhật và bàn giao chính quyền cho nhân dân Việt Nam.",
            "Chiến tranh thế giới thứ hai mới bắt đầu bùng nổ tại khu vực châu Âu."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu rõ khoảng trống quyền lực quý giá giữa tháng 8/1945: Nhật đã đầu hàng, chính quyền tay sai hoang mang rệu rã, còn quân Đồng minh chưa kịp kéo vào Đông Dương."
        },
        {
          "id": "VACT27-P3-116",
          "number": 116,
          "difficulty": 2,
          "prompt": "Vì sao Cách mạng tháng Tám năm 1945 có thể giành thắng lợi nhanh chóng trên toàn quốc chỉ trong khoảng nửa tháng (14/8 – 28/8/1945)?",
          "options": [
            "Hoàn toàn nhờ yếu tố may mắn ngẫu nhiên từ bối cảnh quốc tế mà không cần chuẩn bị trước.",
            "Nhờ sự kết hợp giữa quá trình chuẩn bị lực lượng chu đáo từ năm 1941 với nghệ thuật lãnh đạo chớp đúng thời cơ của Đảng và Mặt trận Việt Minh.",
            "Nhờ cuộc khởi nghĩa chỉ diễn ra tại duy nhất ba thành phố lớn là Hà Nội, Huế và Sài Gòn.",
            "Nhờ sự viện trợ vũ khí hiện đại quy mô lớn từ các nước phương Tây trước tháng 8/1945."
          ],
          "answer": 1,
          "explanation": "Thời cơ khách quan chỉ phát huy sức mạnh khi có nhân tố chủ quan quyết định: sự chuẩn bị bài bản lực lượng chính trị, vũ trang, căn cứ địa từ 1941 cùng quyết định phát lệnh Tổng khởi nghĩa kịp thời."
        },
        {
          "id": "VACT27-P3-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Thứ tự thời gian giành chính quyền tại ba trung tâm lớn trong Cách mạng tháng Tám năm 1945 là:",
          "options": [
            "Huế (19/8) → Hà Nội (23/8) → Sài Gòn (25/8).",
            "Hà Nội (19/8) → Huế (23/8) → Sài Gòn (25/8).",
            "Sài Gòn (19/8) → Huế (23/8) → Hà Nội (25/8).",
            "Hà Nội (15/8) → Sài Gòn (19/8) → Huế (28/8)."
          ],
          "answer": 1,
          "explanation": "Ba mốc son tiêu biểu trong tháng 8/1945: Hà Nội (19/8), Huế (23/8) và Sài Gòn (25/8), tạo hiệu ứng lan tỏa quyết định trên cả nước."
        }
      ]
    },
    {
      "unitId": "U3-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Thuế & Ngân sách)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Thuế là khoản nộp ngân sách nhà nước bắt buộc của tổ chức, hộ gia đình, hộ kinh doanh và cá nhân theo quy định của các luật thuế. Căn cứ vào phương thức điều tiết, thuế được chia thành hai nhóm chính: <strong>thuế trực thu</strong> (điều tiết trực tiếp vào thu nhập hoặc tài sản của người nộp thuế — người nộp thuế đồng thời là người chịu thuế, như thuế thu nhập cá nhân, thuế thu nhập doanh nghiệp) và <strong>thuế gián thu</strong> (điều tiết gián tiếp thông qua giá cả hàng hóa, dịch vụ — doanh nghiệp thu hộ và nộp cho Nhà nước nhưng người tiêu dùng cuối cùng là người chịu thuế, như thuế giá trị gia tăng VAT, thuế tiêu thụ đặc biệt).</p><p>Chị Hoa là kỹ sư phần mềm có mức lương 28 triệu đồng/tháng; hằng tháng công ty khấu trừ trực tiếp khoản thuế thu nhập cá nhân (sau khi đã tính giảm trừ gia cảnh theo luật định) để nộp vào ngân sách nhà nước. Cuối tuần, chị Hoa mua một chiếc máy tính bảng tại cửa hàng điện máy với hóa đơn ghi rõ giá chưa thuế là 10 triệu đồng và thuế giá trị gia tăng (VAT) 8% là 800 nghìn đồng, tổng thanh toán 10,8 triệu đồng. Nguồn thu từ các sắc thuế này được Nhà nước sử dụng để xây dựng trường học, bệnh viện, đường cao tốc và thực hiện các chính sách an sinh xã hội.</p>",
      "questions": [
        {
          "id": "VACT27-P3-118",
          "number": 118,
          "difficulty": 1,
          "prompt": "Trong tình huống trên, hai khoản thuế mà chị Hoa thực hiện (thuế thu nhập cá nhân từ tiền lương và thuế giá trị gia tăng VAT khi mua máy tính bảng) lần lượt thuộc loại thuế nào?",
          "options": [
            "Thuế gián thu và thuế trực thu.",
            "Thuế trực thu và thuế gián thu.",
            "Cả hai đều là thuế trực thu.",
            "Cả hai đều là khoản đóng góp tự nguyện không bắt buộc."
          ],
          "answer": 1,
          "explanation": "Thuế thu nhập cá nhân đánh trực tiếp vào thu nhập của chị Hoa là thuế trực thu; thuế giá trị gia tăng (VAT) cộng vào giá bán hàng hóa là thuế gián thu."
        },
        {
          "id": "VACT27-P3-119",
          "number": 119,
          "difficulty": 2,
          "prompt": "Trong giao dịch mua chiếc máy tính bảng có hóa đơn VAT 800 nghìn đồng, vai trò của cửa hàng điện máy và chị Hoa được xác định đúng nhất như thế nào?",
          "options": [
            "Cửa hàng điện máy là người chịu thuế, còn chị Hoa chỉ là người nộp hộ cho Nhà nước.",
            "Chị Hoa là người tiêu dùng chịu thuế gián tiếp qua giá bán, còn cửa hàng điện máy có trách nhiệm kê khai và nộp khoản thuế đó vào ngân sách nhà nước.",
            "Cửa hàng điện máy được toàn quyền giữ lại khoản VAT 800 nghìn đồng làm lợi nhuận riêng.",
            "Chị Hoa có quyền yêu cầu không xuất hóa đơn để tự ý miễn khoản thuế VAT này."
          ],
          "answer": 1,
          "explanation": "Đặc trưng của thuế gián thu (VAT): người chịu thuế là người tiêu dùng cuối cùng (chị Hoa trả trong giá mua), còn đơn vị bán hàng (cửa hàng điện máy) thu hộ và kê khai nộp vào ngân sách."
        },
        {
          "id": "VACT27-P3-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Vai trò kinh tế – xã hội quan trọng nhất của thuế được phản ánh qua câu cuối của đoạn thông tin là gì?",
          "options": [
            "Tạo nguồn thu chủ yếu cho ngân sách nhà nước để đầu tư hạ tầng công cộng (trường học, bệnh viện, giao thông) và đảm bảo an sinh xã hội.",
            "Làm tăng giá mọi hàng hóa tiêu dùng nhằm hạn chế hoàn toàn nhu cầu mua sắm của người dân.",
            "Thay thế toàn bộ hoạt động sản xuất kinh doanh của khu vực doanh nghiệp tư nhân.",
            "Chỉ phục vụ chi trả lương cho các công ty công nghệ phần mềm trong nước."
          ],
          "answer": 0,
          "explanation": "Đoạn thông tin nêu rõ nguồn thu thuế là nguồn lực chính của ngân sách nhà nước để đầu tư công (trường học, bệnh viện, đường cao tốc) và điều tiết thu nhập, thực hiện an sinh xã hội."
        }
      ]
    }
  ]
};

  global.VACT_QUESTION_PACKS = global.VACT_QUESTION_PACKS || [];
  if (!global.VACT_QUESTION_PACKS.some(function (p) { return p && p.packId === PACK_03.packId; })) {
    global.VACT_QUESTION_PACKS.push(PACK_03);
  }
  global.VACT_QUESTION_PACK_03 = PACK_03;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PACK_03;
  }
})(typeof window !== "undefined" ? window : globalThis);
