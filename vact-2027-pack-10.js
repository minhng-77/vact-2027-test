/*
 * V-ACT 2027 — Verified Question Pack 10 (120 câu mới hoàn toàn, chuẩn phân hóa cao + 2 biểu đồ SVG)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 30 Tiếng Việt + 30 Tiếng Anh + 30 Toán + 12 Logic/Số liệu (biểu đồ kết hợp Cột–Đường SVG & bảng lương) + 18 Suy luận KH (sơ đồ sóng dừng SVG).
 * Tự động đăng ký vào window.VACT_QUESTION_PACKS để ghép kho Multi-Pack (hoàn tất tròn 1.200 câu / 10 bộ đề gốc độc lập 100%).
 */
(function (global) {
  "use strict";

  const PACK_10 = {
  "packId": "pack-10",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank — Pack 10 (120 câu mới chuẩn phân hóa & 2 biểu đồ SVG — Hoàn tất mốc 1.200 câu)",
    "version": "3.0.0",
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
      "level2_thongHieu": 75,
      "level3_vanDung": 24,
      "level4_vanDungCao": 0
    },
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "U10-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Bi kịch cổ điển Anh - Hamlet (W. Shakespeare)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-001",
          "number": 1,
          "difficulty": 2,
          "prompt": "Trong đoạn độc thoại nổi tiếng <em>“Sống hay không sống — đó là vấn đề”</em> (trích vở bi kịch <em>Hamlet</em> của W. Shakespeare), nỗi giằng xé nội tâm của hoàng tử Hamlet phản ánh chiều sâu nhân văn nào của thời đại Phục hưng?",
          "options": [
            "Thái độ ca ngợi mù quáng mọi luật lệ hà khắc của chế độ phong kiến trung cổ.",
            "Sự hèn nhát tuyệt đối khiến Hamlet quyết định từ bỏ ngai vàng để sang nước ngoài buôn bán.",
            "Nỗi lo sợ bị tước đoạt tài sản vật chất trong cuộc tranh chấp thừa kế thông thường.",
            "Khát vọng tìm kiếm lẽ sống cao quý, dũng cảm đối diện với cái ác và ý thức tự do suy tư của con người trước những câu hỏi lớn về danh dự, trách nhiệm và sự tồn tại."
          ],
          "answer": 3,
          "explanation": "Câu hỏi 'Sống hay không sống' (To be, or not to be) đặt ra sự lựa chọn đầy bản lĩnh giữa cam chịu bất công hay vùng lên chống lại 'biển khổ' cái ác — tiêu biểu cho tinh thần nhân văn tỉnh thức của thời Phục hưng."
        }
      ]
    },
    {
      "unitId": "U10-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Phóng sự văn học 1930-1945 - Việc làng (Ngô Tất Tố) & Tôi kéo xe (Tam Lang)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Đặc trưng nổi bật làm nên sức thuyết phục mạnh mẽ của thể loại <strong>phóng sự văn học</strong> Việt Nam giai đoạn 1930 – 1945 (tiêu biểu như <em>Việc làng</em> của Ngô Tất Tố, <em>Tôi kéo xe</em> của Tam Lang) là gì?",
          "options": [
            "Sáng tác bằng thể văn biền ngẫu chữ Hán theo khuôn mẫu văn học trung đại.",
            "Xây dựng cốt truyện hoàn toàn kỳ ảo với hệ thống thần linh, yêu quái thoát ly thực tại.",
            "Chỉ ghi chép khô khan các bảng số liệu hành chính mà không thể hiện bất kỳ cảm xúc hay bình luận nào.",
            "Kết hợp tính xác thực, trực tiếp điều tra – nhập vai từ hiện thực đời sống với bút pháp miêu tả sinh động và thái độ phê phán sắc bén những hủ tục, bất công xã hội."
          ],
          "answer": 3,
          "explanation": "Phóng sự 1930–1945 nổi bật ở lối viết 'nhập vai điều tra' chân thực (Tam Lang tự kéo xe để viết về phu xe, Ngô Tất Tố bóc trần hủ tục xôi thịt chốn thôn quê), vừa giàu tư liệu thực tế vừa đậm chất văn chương sắc sảo."
        }
      ]
    },
    {
      "unitId": "U10-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Bút kí hiện đại - Ai đã đặt tên cho dòng sông? (Hoàng Phủ Ngọc Tường)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Trong bút kí <em>Ai đã đặt tên cho dòng sông?</em>, Hoàng Phủ Ngọc Tường đã khắc họa vẻ đẹp biến hóa của sông Hương qua hành trình từ thượng nguồn Trường Sơn về tới thành phố Huế như thế nào?",
          "options": [
            "Luôn giữ nguyên một sắc thái u buồn, lạnh lẽo tách biệt hoàn toàn khỏi đời sống văn hóa Cố đô.",
            "Từ một dòng sông êm đềm, phẳng lặng ở thượng nguồn biến thành thác ghềnh hung dữ khi chảy qua trung tâm Huế.",
            "Chỉ miêu tả đơn thuần chiều dài, lưu lượng nước và tọa độ địa lý của sông Hương theo phong cách giáo trình.",
            "Từ một 'cô gái Di-gan phóng khoáng và man dại' đầy bản lĩnh giữa đại ngàn đến một 'người mẹ phù sa' dịu dàng, trầm mặc, mang điệu 'slow' tình cảm dành riêng cho Huế."
          ],
          "answer": 3,
          "explanation": "Hoàng Phủ Ngọc Tường nhân hóa sông Hương như một sinh thể có tâm hồn: dữ dội, phóng khoáng ở thượng nguồn Trường Sơn; uốn lượn duyên dáng ở ngoại vi; và trở nên êm đềm, sâu lắng như khúc nhạc chậm khi đi qua lòng Huế."
        }
      ]
    },
    {
      "unitId": "U10-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ hiện đại - Tiếng hát con tàu (Chế Lan Viên)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-004",
          "number": 4,
          "difficulty": 3,
          "prompt": "Trong bài thơ <em>Tiếng hát con tàu</em> (Chế Lan Viên), hai câu thơ triết lý nổi tiếng:<br><em>“Khi ta ở, chỉ là nơi đất ở<br>Khi ta đi, đất đã hóa tâm hồn!”</em><br>khẳng định quy luật sâu sắc nào về mối quan hệ giữa con người và mảnh đất quê hương, nhân dân?",
          "options": [
            "Đất đai chỉ có giá trị thuần túy về mặt kinh tế nông nghiệp khi con người ở lại canh tác.",
            "Con người chỉ có thể cảm nhận được vẻ đẹp của quê hương khi chưa từng sống ở đó ngày nào.",
            "Sự rời đi luôn làm xóa nhòa hoàn toàn mọi kỷ niệm về mảnh đất mình từng gắn bó.",
            "Sự gắn bó, chia sẻ ngọt bùi cùng nhân dân khiến một không gian địa lý vô tri ('nơi đất ở') thăng hoa thành một phần máu thịt, ký ức thiêng liêng trong tâm hồn con người."
          ],
          "answer": 3,
          "explanation": "Lối thơ giàu chất suy tưởng – triết luận đặc trưng của Chế Lan Viên: chính tình nghĩa sâu nặng với nhân dân đã chuyển hóa không gian vật lý ('đất ở') thành giá trị tinh thần bất tử ('tâm hồn')."
        }
      ]
    },
    {
      "unitId": "U10-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện thực phê phán - Lão Hạc (Nam Cao)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Lão Hạc</em> (Nam Cao), quyết định chọn cái chết đau đớn bằng bả chó của lão Hạc thay vì bán mảnh vườn hay ăn lạm vào số tiền dành dụm cho con trai làm ngời sáng vẻ đẹp phẩm chất nào?",
          "options": [
            "Nỗi sợ hãi trước những quy định sưu thuế của bọn cường hào trong làng.",
            "Sự tính toán hẹp hòi, keo kiệt không dám chi tiêu ngay cả cho bản thân mình.",
            "Thái độ oán trách ông giáo vì đã không giúp đỡ lão vượt qua cơn đói kém.",
            "Lòng tự trọng cao cả, bản chất lương thiện không chịu làm phiền láng giềng và tình phụ tử hy sinh vô bờ bến của người nông dân nghèo."
          ],
          "answer": 3,
          "explanation": "Lão Hạc thà chết trong sạch chứ không chịu sống mòn làm gánh nặng hay tiêu mất tương lai của con — cái chết bi thảm nhưng càng tôn cao nhân cách trong sáng, tự trọng tuyệt đối của lão."
        }
      ]
    },
    {
      "unitId": "U10-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện thực phê phán - Tắt đèn (Ngô Tất Tố)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Trong đoạn trích <em>Tức nước vỡ bờ</em> (tiểu thuyết <em>Tắt đèn</em> — Ngô Tất Tố), sự chuyển biến thái độ của chị Dậu từ van xin nhún nhường (<em>“Cháu van ông, nhà cháu vừa mới tỉnh được một lúc”</em>) sang xưng hô ngang hàng, quyết liệt (<em>“Mày trói ngay chồng bà đi, bà cho mày xem!”</em>) rồi quật ngã tên cai lệ thể hiện quy luật hiện thực nào?",
          "options": [
            "Sức mạnh phản kháng của chị Dậu xuất phát từ sự chỉ đạo trực tiếp của tổ chức cách mạng.",
            "Chị Dậu vốn có bản tính hung hăng, thích gây gổ với người thi hành công vụ ngay từ đầu.",
            "Bọn tay sai thực dân hoàn toàn yếu ớt và dễ dàng bị thuyết phục bằng lời van xin.",
            "Khi bị đẩy đến bước đường cùng của sự áp bức tàn bạo, người nông dân hiền lành sẽ bùng lên sức mạnh phản kháng mãnh liệt theo đúng quy luật 'tức nước vỡ bờ'."
          ],
          "answer": 3,
          "explanation": "Tình thương chồng kết hợp nỗi uất ức dồn nén đã biến người phụ nữ lam lũ, nhẫn nhịn thành sức mạnh phản kháng bất khuất ('Thà ngồi tù. Để cho chúng nó làm tình làm tội mãi thế, tôi không chịu được')."
        }
      ]
    },
    {
      "unitId": "U10-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ cách mạng - Từ ấy (Tố Hữu)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Trong khổ thơ thứ hai bài <em>Từ ấy</em> (Tố Hữu):<br><em>“Tôi buộc lòng tôi với mọi người<br>Để tình trang trải với trăm nơi<br>Để hồn tôi với bao hồn khổ<br>Gần gũi nhau thêm mạnh khối đời.”</em><br>Động từ <strong>“buộc”</strong> cùng hình ảnh <strong>“khối đời”</strong> thể hiện chuyển biến tư tưởng quan trọng nào của cái tôi nhà thơ trẻ khi bắt gặp lý tưởng cách mạng?",
          "options": [
            "Thái độ thương hại bề trên của tầng lớp trí thức đứng ngoài cuộc sống của người lao động.",
            "Cảm giác bị gò bó, ép buộc mất tự do khi phải sống hòa nhập với mọi người xung quanh.",
            "Nỗi cô đơn, bơ vơ muốn tách biệt cái 'tôi' cá nhân ra khỏi thực tại xã hội tù túng.",
            "Ý thức tự nguyện gắn kết sâu chặt cái 'tôi' cá nhân vào cái 'ta' cộng đồng rộng lớn của quần chúng lao khổ để tạo nên sức mạnh đoàn kết."
          ],
          "answer": 3,
          "explanation": "'Buộc lòng tôi với mọi người' thể hiện sự tự nguyện dấn thân mạnh mẽ, vượt qua cái tôi cá nhân nhỏ bé để hòa nhập thành 'khối đời' đoàn kết vững bền."
        }
      ]
    },
    {
      "unitId": "U10-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Kịch hiện đại Việt Nam - Hồn Trương Ba, da hàng thịt (Lưu Quang Vũ)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-008",
          "number": 8,
          "difficulty": 3,
          "prompt": "Trong vở kịch <em>Hồn Trương Ba, da hàng thịt</em> của Lưu Quang Vũ, lời tuyên bố của Hồn Trương Ba với Đế Thích: <em>“Không thể bên trong một đằng, bên ngoài một nẻo được. Tôi muốn được là tôi toàn vẹn”</em> gửi gắm thông điệp triết lý sâu sắc nào?",
          "options": [
            "Mọi người đều nên tách rời hoàn toàn giữa lý tưởng bên trong và hành động thực tế bên ngoài.",
            "Con người chỉ cần chăm lo cho sự tồn tại của thể xác mà không cần quan tâm đến đời sống tinh thần.",
            "Sự sống thể xác là điều quan trọng duy nhất bất chấp việc phải mượn thân xác và lối sống của kẻ khác.",
            "Con người cần sống hài hòa thống nhất giữa tâm hồn và thể xác, sống trung thực với bản chất lương thiện của chính mình thay vì chấp nhận tồn tại giả tạo, tha hóa."
          ],
          "answer": 3,
          "explanation": "Tấn bi kịch của Trương Ba khi sống nhờ xác anh hàng thịt cảnh tỉnh con người về nguy cơ tha hóa, sống vay mượn và khẳng định khát vọng cao đẹp: sống có ích, vẹn toàn nhân cách."
        }
      ]
    },
    {
      "unitId": "U10-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thơ tượng trưng – siêu thực Việt Nam (Xuân Diệu & Hàn Mặc Tử)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-009",
          "number": 9,
          "difficulty": 3,
          "prompt": "Đặc điểm nghệ thuật tiêu biểu nhất của <strong>thơ tượng trưng – siêu thực</strong> (như một số sáng tác của Hàn Mặc Tử, Bích Khê, Xuân Diệu thời kỳ Thơ Mới hậu kì) là gì?",
          "options": [
            "Tuyệt đối tránh dùng các biện pháp ẩn dụ, chuyển đổi cảm giác hay biểu tượng mơ hồ.",
            "Tuân thủ chặt chẽ lối miêu tả tả thực khách quan từng chi tiết sinh hoạt thường ngày.",
            "Chỉ sử dụng thể văn xuôi tự sự có cốt truyện biên niên rõ ràng từ đầu đến cuối.",
            "Tăng cường nhạc tính, xây dựng hệ thống hình ảnh biểu tượng đa nghĩa, sự tương giao giữa các giác quan và những liên kết ngôn ngữ bất ngờ vượt ra ngoài lôgic thông thường."
          ],
          "answer": 3,
          "explanation": "Thơ tượng trưng – siêu thực đề cao nhạc điệu, tính gợi mở đa nghĩa, sự tương giao giác quan (âm thanh – màu sắc – hương thơm) và những 'va đập hình ảnh' vượt thoát thói quen liên kết thông thường."
        }
      ]
    },
    {
      "unitId": "U10-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Truyện ngắn hiện đại - Một người Hà Nội (Nguyễn Khải)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Một người Hà Nội</em> (Nguyễn Khải), hình ảnh <strong>bà Hiền</strong> được nhà văn gọi là <em>“một hạt bụi vàng của Hà Nội”</em> chủ yếu để tôn vinh điều gì?",
          "options": [
            "Ngoại hình sang trọng, cầu kỳ của tầng lớp quý tộc cũ ở kinh thành Thăng Long.",
            "Khối tài sản vàng bạc đồ sộ mà gia đình bà Hiền tích lũy được từ nghề kinh doanh.",
            "Thái độ bảo thủ, từ chối mọi sự thay đổi của xã hội hiện đại sau chiến tranh.",
            "Vẻ đẹp văn hóa thanh lịch, bản lĩnh sống tự trọng, tỉnh táo và sự bền bỉ gìn giữ cốt cách người Tràng An qua bao biến thiên thăng trầm của lịch sử."
          ],
          "answer": 3,
          "explanation": "Dẫu chỉ là một người dân bình thường ('hạt bụi'), nhưng cách ứng xử tinh tế, thẳng thắn, biết giữ nếp nhà và yêu nước sâu lắng của bà Hiền chính là 'hạt bụi vàng' làm nên ánh sáng văn hóa bền vững của Hà Nội."
        }
      ]
    },
    {
      "unitId": "U10-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Kết cấu tác phẩm văn học",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Trong lí luận văn học, kiểu <strong>kết cấu đầu cuối tương ứng (vòng tròn)</strong> — như hình ảnh cái lò gạch cũ xuất hiện ở cả đầu và cuối truyện ngắn <em>Chí Phèo</em> — thường mang lại hiệu quả nghệ thuật đặc trưng nào?",
          "options": [
            "Giúp rút ngắn số lượng nhân vật phụ trong tác phẩm xuống còn một người.",
            "Chứng tỏ tác giả cạn ý tưởng nên buộc phải chép lặp lại nguyên văn đoạn mở đầu.",
            "Giải quyết dứt điểm mọi mâu thuẫn xã hội theo chiều hướng tươi sáng hoàn toàn.",
            "Tạo ấn tượng khép kín, tô đậm tính chất luẩn quẩn, bế tắc chưa có lối thoát của hiện thực hoặc khắc sâu dư âm ám ảnh về chủ đề tác phẩm."
          ],
          "answer": 3,
          "explanation": "Kết cấu đầu cuối tương ứng (vòng tròn) tạo sự hô ứng chặt chẽ và gợi chiều sâu ám ảnh: trong 'Chí Phèo', cái lò gạch cũ lặp lại báo hiệu bi kịch tha hóa của người nông dân vẫn tiếp diễn chừng nào xã hội cũ còn tồn tại."
        }
      ]
    },
    {
      "unitId": "U10-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Chi tiết nghệ thuật đắt giá",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-012",
          "number": 12,
          "difficulty": 2,
          "prompt": "Nhận định: <em>“Chi tiết nhỏ làm nên nhà văn lớn”</em> (M. Go-rơ-ki) nhấn mạnh vai trò cốt yếu nào của <strong>chi tiết nghệ thuật</strong> trong tác phẩm tự sự?",
          "options": [
            "Một chi tiết giàu sức chứa thẩm mỹ (như chiếc bóng trong Chuyện người con gái Nam Xương hay bát cháo hành trong Chí Phèo) có thể cô đọng sâu sắc tính cách nhân vật, bước ngoặt cốt truyện và tư tưởng toàn tác phẩm.",
            "Nhà văn càng liệt kê thật nhiều chi tiết vụn vặt không cần chọn lọc thì tác phẩm càng vĩ đại.",
            "Chi tiết nghệ thuật chỉ dùng để trang trí cho câu văn dài hơn chứ không liên quan tới chủ đề.",
            "Tác phẩm văn học chỉ cần có một chi tiết nhỏ duy nhất, không cần xây dựng nhân vật hay bối cảnh."
          ],
          "answer": 0,
          "explanation": "Chi tiết nghệ thuật đắt giá là 'điểm hội tụ' của tài năng quan sát và sáng tạo: tuy dung lượng nhỏ nhưng mang sức công phá lớn về tâm lý, kịch tính và chiều sâu tư tưởng."
        }
      ]
    },
    {
      "unitId": "U10-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Công thức gieo vần trong thơ (A-A-B-A)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-013",
          "number": 13,
          "difficulty": 3,
          "prompt": "Đọc khổ thơ sau:<br><em>(1) Chiều thu nắng nhạt trải ven đê,<br>(2) Khói bếp lam mờ gợi nhớ quê.<br>(3) Cánh vạc nghiêng chao ngang rặng liễu,<br>(4) Tiếng sáo diều ngân vọng lối về.</em><br>Xác định <strong>công thức gieo vần chân</strong> chính xác của khổ thơ trên:",
          "options": [
            "A – B – B – A.",
            "A – B – A – B.",
            "A – A – B – B.",
            "A – A – B – A."
          ],
          "answer": 3,
          "explanation": "Xét các tiếng cuối dòng: câu (1) 'đê' (vần ê — A), câu (2) 'quê' (vần ê — A), câu (3) 'liễu' (vần iêu — B), câu (4) 'về' (vần ê — A) ⇒ công thức gieo vần chân là A – A – B – A."
        }
      ]
    },
    {
      "unitId": "U10-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ chơi chữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-014",
          "number": 14,
          "difficulty": 2,
          "prompt": "Trong câu ca dao cổ: <em>“Bà già đi chợ Cầu Đông / Bói xem một quẻ lấy chồng lợi chăng / Thầy bói gieo quẻ nói rằng / Lợi thì có lợi nhưng răng chẳng còn!”</em>, tiếng cười hóm hỉnh được tạo nên chủ yếu nhờ biện pháp tu từ nào?",
          "options": [
            "Nhân hóa đồ vật mang tâm trạng con người.",
            "So sánh mở rộng giữa hai sự vật khác loại.",
            "Đảo ngữ thành phần vị ngữ lên đầu câu.",
            "Chơi chữ đồng âm (khai thác sự đồng âm giữa 'lợi' nghĩa là lợi ích/may mắn với 'lợi' nghĩa là phần thịt giữ chân răng)."
          ],
          "answer": 3,
          "explanation": "Tác giả dân gian khai thác cặp từ đồng âm 'lợi' (lợi ích) và 'lợi' (nướu răng) đặt cạnh 'răng chẳng còn' tạo nên cú ngoặt bất ngờ đầy dí dỏm → biện pháp chơi chữ."
        }
      ]
    },
    {
      "unitId": "U10-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phá vỡ quy tắc ngôn ngữ (Dấu câu chức năng mới)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-015",
          "number": 15,
          "difficulty": 3,
          "prompt": "Trong câu văn: <em>“Người bạn thân nhất của cậu đã rời đi thật rồi — không một lời chào, không một dòng tin nhắn — để lại khoảng trống lặng thinh giữa căn phòng cũ.”</em> và câu thơ: <em>“Anh đi... anh nhớ quê nhà... nhớ canh rau muống...”</em>, việc dùng dấu chấm lửng giữa dòng thơ hoặc cặp dấu gạch ngang tạo nhịp ngắt bất thường nhằm mục đích nghệ thuật gì?",
          "options": [
            "Biến câu văn nghệ thuật thành bảng liệt kê hành chính công vụ.",
            "Mắc lỗi đặt dấu câu tùy tiện làm đứt gãy hoàn toàn nghĩa của câu văn.",
            "Đánh dấu rằng tác giả đã quên mất những từ tiếp theo cần viết.",
            "Sử dụng dấu câu với chức năng biểu cảm sáng tạo để mô phỏng nhịp thở nghẹn ngào, khoảng lặng cảm xúc và sự kéo dài nỗi nhớ khôn nguôi."
          ],
          "answer": 3,
          "explanation": "Trong văn bản nghệ thuật, dấu chấm lửng và dấu gạch ngang không chỉ thực hiện chức năng ngữ pháp thuần túy mà còn tạo 'khoảng lặng' đầy sức gợi cho tâm trạng ngậm ngùi, xúc động."
        }
      ]
    },
    {
      "unitId": "U10-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi mạch lạc và liên kết đoạn văn",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Đọc đoạn văn sau: <em>“Trí tuệ nhân tạo đang hỗ trợ rất tốt cho học sinh trong việc tra cứu tài liệu và luyện kỹ năng ngoại ngữ. <strong>Tuy nhiên</strong>, nhiều trường đại học cũng đang tích hợp công cụ này vào giảng dạy để nâng cao hiệu quả học tập.”</em><br>Đoạn văn trên mắc lỗi liên kết nào?",
          "options": [
            "Lỗi dùng từ địa phương không phù hợp phong cách.",
            "Lỗi lặp từ ngữ nghiêm trọng ở đầu cả hai câu.",
            "Lỗi thiếu thành phần vị ngữ trong câu thứ nhất.",
            "Dùng sai phương tiện liên kết (dùng từ nối tương phản 'Tuy nhiên' cho hai câu có nội dung bổ sung, thuận chiều nhau)."
          ],
          "answer": 3,
          "explanation": "Cả hai câu đều nói về mặt tích cực của AI trong giáo dục (quan hệ bổ sung thuận chiều), nên dùng 'Tuy nhiên' (chỉ tương phản) làm đứt gãy mạch logic → cần thay bằng 'Bên cạnh đó' hoặc 'Ngoài ra'."
        }
      ]
    },
    {
      "unitId": "U10-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Sửa lỗi câu thiếu chủ ngữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-017",
          "number": 17,
          "difficulty": 2,
          "prompt": "Câu văn: <em>“Nhờ những cải tiến mạnh mẽ về hạ tầng đường cao tốc Bắc – Nam đã rút ngắn đáng kể thời gian vận chuyển hàng hóa giữa hai miền.”</em> mắc lỗi thiếu chủ ngữ. Cách sửa nào sau đây <strong>đúng và tự nhiên nhất</strong>?",
          "options": [
            "Tuy những cải tiến mạnh mẽ về hạ tầng đường cao tốc Bắc – Nam đã rút ngắn đáng kể thời gian vận chuyển hàng hóa.",
            "Bởi vì những cải tiến mạnh mẽ về hạ tầng đường cao tốc Bắc – Nam nên đã rút ngắn đáng kể thời gian vận chuyển hàng hóa.",
            "Với những cải tiến mạnh mẽ về hạ tầng đường cao tốc Bắc – Nam đã rút ngắn đáng kể thời gian vận chuyển hàng hóa.",
            "Những cải tiến mạnh mẽ về hạ tầng đường cao tốc Bắc – Nam đã rút ngắn đáng kể thời gian vận chuyển hàng hóa giữa hai miền."
          ],
          "answer": 3,
          "explanation": "Bỏ giới từ 'Nhờ' ở đầu câu để cụm danh từ 'Những cải tiến mạnh mẽ về hạ tầng đường cao tốc Bắc – Nam' trở lại đúng vai trò chủ ngữ của vị ngữ 'đã rút ngắn...'."
        }
      ]
    },
    {
      "unitId": "U10-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phân biệt từ dễ nhầm ('bàng quan' vs 'bàng quang')",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Câu nào sau đây mắc <strong>lỗi dùng từ sai chính tả/nhầm âm</strong>?",
          "options": [
            "Trước nỗi khó khăn của đồng bào vùng lũ, không ai có thể giữ thái độ bàng quan, thờ ơ.",
            "Cuối tuần này, lớp em tổ chức chuyến tham quan Bảo tàng Lịch sử Quốc gia.",
            "Chúng ta không thể đứng bàng quang nhìn môi trường sống bị ô nhiễm nặng nề thêm nữa.",
            "Hội nghị đã đi đến thống nhất quan điểm chung về kế hoạch giảm phát thải khí nhà kính."
          ],
          "answer": 2,
          "explanation": "'Bàng quan' (bàng: bên cạnh; quan: nhìn) nghĩa là đứng ngoài nhìn vào một cách thờ ơ; còn 'bàng quang' là một cơ quan bài tiết trong cơ thể (bọng đái). Câu C dùng sai 'bàng quang' → phải sửa thành 'bàng quan'."
        }
      ]
    },
    {
      "unitId": "U10-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa yếu tố Hán Việt đồng âm ('gia')",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-019",
          "number": 19,
          "difficulty": 3,
          "prompt": "Yếu tố <strong>“gia”</strong> trong từ nào sau đây <strong>không</strong> cùng nghĩa gốc với yếu tố “gia” trong ba từ còn lại?",
          "options": [
            "Gia đình.",
            "Quốc gia.",
            "Gia sản.",
            "Gia tăng."
          ],
          "answer": 3,
          "explanation": "Trong 'gia đình', 'quốc gia', 'gia sản', yếu tố 'gia' (家) mang nghĩa là nhà, mái ấm, đất nước. Riêng trong 'gia tăng' (cũng như 'gia tốc', 'gia giảm'), yếu tố 'gia' (加) mang nghĩa là thêm vào, tăng thêm."
        }
      ]
    },
    {
      "unitId": "U10-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Thành phần chêm xen (phụ chú) bằng dấu ngoặc đơn",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-020",
          "number": 20,
          "difficulty": 1,
          "prompt": "Trong câu văn: <em>“Cây cầu Nhật Tân (cây cầu dây văng nhiều nhịp lớn nhất Việt Nam bắc qua sông Hồng) là điểm nhấn kiến trúc hiện đại ở cửa ngõ phía Bắc Thủ đô.”</em>, phần đặt trong dấu ngoặc đơn giữ chức năng ngữ pháp gì?",
          "options": [
            "Thành phần gọi – đáp nhằm thiết lập quan hệ giao tiếp.",
            "Thành phần vị ngữ chính của toàn bộ câu đơn.",
            "Thành phần cảm thán bộc lộ cảm xúc ngạc nhiên của người viết.",
            "Thành phần phụ chú (chêm xen) giúp giải thích, bổ sung thông tin làm rõ đặc điểm cho 'Cây cầu Nhật Tân'."
          ],
          "answer": 3,
          "explanation": "Cụm từ nằm trong dấu ngoặc đơn bổ sung thông tin nhận diện cụ thể cho chủ ngữ 'Cây cầu Nhật Tân' → thành phần phụ chú (chêm xen)."
        }
      ]
    },
    {
      "unitId": "U10-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - Kinh tế không gian & Vệ tinh quỹ đạo thấp (LEO)",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Nếu như thế kỷ XX chứng kiến cuộc chạy đua chinh phục vũ trụ chủ yếu do ngân sách nhà nước của vài siêu cường dẫn dắt, thì thập niên 2020 đánh dấu sự trỗi dậy bùng nổ của <strong>“kinh tế không gian thương mại”</strong>. Nhờ công nghệ tên lửa đẩy tái sử dụng giúp kéo giảm chi phí phóng mỗi kilôgam tải trọng lên quỹ đạo xuống hơn 10 lần so với hai thập kỷ trước, hàng loạt doanh nghiệp tư nhân và quốc gia đang phát triển đã có thể tiếp cận không gian với quy mô chưa từng có.</p><p class='mb-2'><strong>(2)</strong> Tâm điểm của làn sóng này là các <strong>chùm vệ tinh quỹ đạo thấp (Low Earth Orbit — LEO)</strong> bay ở độ cao chỉ khoảng 300 đến 1.200 km phía trên mặt đất, thấp hơn rất nhiều so với vệ tinh địa tĩnh truyền thống (nằm ở độ cao gần 36.000 km). Nhờ khoảng cách gần Trái Đất hơn hàng chục lần, tín hiệu truyền từ vệ tinh LEO có độ trễ cực thấp (chỉ khoảng 25–40 mili-giây), đủ sức cung cấp Internet băng thông rộng tốc độ cao tới các vùng núi hẻo lánh, hải đảo xa xôi, tàu viễn dương và khu vực bị cô lập sau thiên tai bão lũ.</p><p class='mb-2'><strong>(3)</strong> Bên cạnh kết nối viễn thông, dữ liệu ảnh viễn thám từ các vệ tinh cỡ nhỏ còn mang lại giá trị kinh tế trực tiếp ngay dưới mặt đất: nông nghiệp thông minh sử dụng ảnh đa phổ để phát hiện sớm sâu bệnh và vùng đất thiếu nước; các cơ quan khí tượng theo dõi biến động mực nước biển, độ che phủ rừng và dự báo hạn mặn theo thời gian thực.</p><p><strong>(4)</strong> Tuy nhiên, sự đông đúc ngày càng tăng ở quỹ đạo thấp cũng kéo theo bài toán nan giải về <strong>rác thải không gian (space debris)</strong> — hàng chục nghìn mảnh vỡ tên lửa và vệ tinh hết hạn di chuyển với vận tốc trên 27.000 km/giờ, có thể phá hủy các trạm vũ trụ hoặc làm nhiễu quan sát thiên văn từ mặt đất. Vì thế, cộng đồng quốc tế đang thúc đẩy bộ quy tắc “không gian bền vững”, yêu cầu các vệ tinh mới phải tự giảm quỹ đạo để bốc cháy hoàn toàn trong khí quyển sau khi kết thúc vòng đời hoạt động.</p>",
      "questions": [
        {
          "id": "VACT27-P10-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), yếu tố công nghệ then chốt nào đã giúp chi phí phóng tải trọng lên vũ trụ giảm hơn 10 lần và mở đường cho “kinh tế không gian thương mại”?",
          "options": [
            "Công nghệ sản xuất cáp quang ngầm dưới đáy đại dương.",
            "Việc thay thế toàn bộ vệ tinh bằng khinh khí cầu bay ở độ cao 36.000 km.",
            "Lệnh cấm các doanh nghiệp tư nhân tham gia nghiên cứu không gian.",
            "Công nghệ tên lửa đẩy có khả năng tái sử dụng."
          ],
          "answer": 3,
          "explanation": "Đoạn (1) nêu trực tiếp: nhờ công nghệ tên lửa đẩy tái sử dụng giúp giảm chi phí phóng mỗi kg tải trọng xuống hơn 10 lần, mở cửa không gian cho doanh nghiệp tư nhân và các nước đang phát triển."
        },
        {
          "id": "VACT27-P10-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "So với vệ tinh địa tĩnh truyền thống (ở độ cao gần 36.000 km), ưu điểm kỹ thuật nổi trội nhất của <strong>chùm vệ tinh quỹ đạo thấp (LEO)</strong> ở đoạn (2) là gì?",
          "options": [
            "Chỉ cần đúng một vệ tinh duy nhất là phủ sóng toàn bộ đại dương trên Trái Đất.",
            "Không bao giờ cần phóng bằng tên lửa đẩy từ mặt đất.",
            "Có vòng đời hoạt động vĩnh viễn không bao giờ tạo ra mảnh vỡ không gian.",
            "Bay gần Trái Đất hơn hàng chục lần (300–1.200 km) nên đạt độ trễ tín hiệu cực thấp (25–40 mili-giây), cung cấp Internet tốc độ cao tới cả vùng sâu, hải đảo và vùng thiên tai."
          ],
          "answer": 3,
          "explanation": "Đoạn (2) đối chiếu trực tiếp: bay ở độ cao 300–1.200 km thay vì 36.000 km giúp rút ngắn khoảng cách, giảm độ trễ xuống 25–40 ms để phủ Internet băng thông rộng tới vùng hẻo lánh, hải đảo và vùng bão lũ."
        },
        {
          "id": "VACT27-P10-023",
          "number": 23,
          "difficulty": 1,
          "prompt": "Theo đoạn (3), dữ liệu ảnh viễn thám đa phổ từ vệ tinh cỡ nhỏ hỗ trợ thiết thực cho ngành nông nghiệp bằng cách nào?",
          "options": [
            "Cố định giá bán nông sản xuất khẩu trên thị trường quốc tế.",
            "Trực tiếp thu hoạch và đóng gói nông sản trên cánh đồng thay cho máy gặt.",
            "Phát hiện sớm vùng cây trồng bị sâu bệnh và khu vực đất canh tác đang thiếu nước.",
            "Ngăn chặn hoàn toàn hiện tượng mưa bão tại các vùng đồng bằng."
          ],
          "answer": 2,
          "explanation": "Đoạn (3) nêu rõ: nông nghiệp thông minh dùng ảnh đa phổ từ vệ tinh nhỏ để phát hiện sớm sâu bệnh và vùng đất thiếu nước."
        },
        {
          "id": "VACT27-P10-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Theo đoạn (4), quy định kỹ thuật cốt lõi trong bộ quy tắc <strong>“không gian bền vững”</strong> nhằm hạn chế rác thải vũ trụ là gì?",
          "options": [
            "Yêu cầu các nhà thiên văn học đóng cửa toàn bộ đài quan sát trên mặt đất.",
            "Yêu cầu ngừng hoàn toàn việc phóng vệ tinh viễn thông trên toàn cầu trong 50 năm.",
            "Đẩy tất cả các vệ tinh cũ lên độ cao thấp hơn 10 km phía trên mặt đất.",
            "Yêu cầu các vệ tinh mới phải có cơ chế tự giảm quỹ đạo để bốc cháy hoàn toàn trong khí quyển sau khi hết vòng đời hoạt động."
          ],
          "answer": 3,
          "explanation": "Câu cuối đoạn (4) chỉ rõ: quy tắc 'không gian bền vững' buộc vệ tinh mới tự giảm quỹ đạo và bốc cháy hoàn toàn khi đi vào khí quyển sau khi kết thúc nhiệm vụ."
        },
        {
          "id": "VACT27-P10-025",
          "number": 25,
          "difficulty": 2,
          "prompt": "Mục đích chính của toàn bộ văn bản thông tin trên là gì?",
          "options": [
            "Kể lại tiểu sử của các phi hành gia đầu tiên đặt chân lên Mặt Trăng trong thế kỷ XX.",
            "Quảng cáo cho một hãng cung cấp dịch vụ Internet vệ tinh cụ thể để bán gói cước.",
            "Cung cấp bức tranh toàn diện, cân bằng về bước tiến công nghệ, ứng dụng thực tiễn và thách thức môi trường quỹ đạo của nền kinh tế không gian thương mại hiện đại.",
            "Chứng minh rằng việc phóng vệ tinh quỹ đạo thấp hoàn toàn không mang lại lợi ích nào cho đời sống."
          ],
          "answer": 2,
          "explanation": "Văn bản cung cấp thông tin khách quan qua 4 lớp: (1) Động lực kinh tế không gian → (2–3) Ứng dụng viễn thông & nông nghiệp/môi trường → (4) Thách thức rác vũ trụ & quy tắc phát triển bền vững."
        }
      ]
    },
    {
      "unitId": "U10-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản nghị luận xã hội - Năng lực tự học suốt đời trong kỷ nguyên tự động hóa",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-2'><strong>(1)</strong> Suốt nhiều thế hệ trước, lộ trình cuộc đời của phần lớn mọi người tuân theo mô hình “ba giai đoạn tuyến tính”: 20 năm đầu đời ngồi trên ghế nhà trường để tích lũy bằng cấp, 40 năm tiếp theo làm một nghề duy nhất dựa trên kiến thức đã học, rồi nghỉ hưu. Thế nhưng, trong kỷ nguyên tự động hóa và trí tuệ nhân tạo hiện nay, chu kỳ lỗi thời của kỹ năng nghề nghiệp đang bị rút ngắn xuống chỉ còn vài năm. Tấm bằng đại học vì thế không còn là đích đến cuối cùng, mà chỉ là tấm vé thông hành mở đầu cho hành trình <strong>tự học suốt đời</strong>.</p><p class='mb-2'><strong>(2)</strong> Tự học trong thời đại số không đồng nghĩa với việc nhồi nhét hàng nghìn thông tin rời rạc — thứ mà bất kỳ công cụ tìm kiếm nào cũng tra cứu nhanh hơn con người. Cốt lõi của năng lực tự học nằm ở ba kỹ năng bậc cao: biết đặt câu hỏi đúng bản chất vấn đề, biết thẩm định độ tin cậy của nguồn tri thức giữa biển thông tin nhiễu loạn, và biết kết nối kiến thức liên ngành để giải quyết bài toán thực tiễn mới phát sinh. Chẳng hạn, một giáo viên Toán ngày nay không chỉ cần vững chuyên môn sư phạm mà còn chủ động tự học lập trình, trực quan hóa dữ liệu để tạo ra những bài giảng và công cụ luyện tập tương tác sinh động cho học sinh.</p><p class='mb-2'><strong>(3)</strong> Học suốt đời đôi khi khiến người ta cảm thấy áp lực vì luôn phải rời khỏi vùng an toàn để làm “người mới bắt đầu” thêm nhiều lần nữa. Tuy vậy, chính tinh thần tò mò học hỏi không ngừng ấy mới giữ cho trí tuệ luôn linh hoạt và giúp con người làm chủ công nghệ thay vì bị công nghệ thay thế. Trong một thế giới biến động không ngừng, năng lực quan trọng nhất của người trẻ không phải là thuộc lòng mọi câu trả lời hôm nay, mà là năng lực tự học để tìm ra câu trả lời cho những câu hỏi chưa từng xuất hiện của ngày mai.</p>",
      "questions": [
        {
          "id": "VACT27-P10-026",
          "number": 26,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), vì sao mô hình cuộc đời “ba giai đoạn tuyến tính” truyền thống (học 20 năm rồi làm một nghề suốt 40 năm) không còn đủ đáp ứng trong kỷ nguyên hiện nay?",
          "options": [
            "Vì các trường đại học trên toàn thế giới đã ngừng cấp bằng cử nhân từ thập niên 2020.",
            "Vì dưới tác động của tự động hóa và trí tuệ nhân tạo, chu kỳ lỗi thời của kỹ năng nghề nghiệp bị rút ngắn chỉ còn vài năm, đòi hỏi mỗi người phải liên tục cập nhật qua tự học suốt đời.",
            "Vì tuổi nghỉ hưu của người lao động bị rút ngắn xuống chỉ còn 25 tuổi.",
            "Vì người trẻ ngày nay không còn nhu cầu làm việc trong các ngành nghề có thu nhập ổn định."
          ],
          "answer": 1,
          "explanation": "Đoạn (1) chỉ rõ nguyên nhân: tự động hóa và AI rút ngắn chu kỳ lỗi thời của kỹ năng nghề nghiệp xuống chỉ còn vài năm, khiến bằng đại học chỉ là điểm khởi đầu chứ không phải đích cuối."
        },
        {
          "id": "VACT27-P10-027",
          "number": 27,
          "difficulty": 2,
          "prompt": "Theo đoạn (2), đâu là <strong>ba kỹ năng bậc cao</strong> tạo nên cốt lõi của năng lực tự học trong thời đại số?",
          "options": [
            "Ghi nhớ thuộc lòng mọi con số thống kê, chép lại nguyên văn sách giáo khoa và tránh dùng Internet.",
            "Đặt câu hỏi đúng bản chất vấn đề, thẩm định độ tin cậy của nguồn tri thức và kết nối kiến thức liên ngành để giải quyết bài toán thực tiễn mới.",
            "Chỉ tập trung học duy nhất một kỹ năng lặp đi lặp lại suốt bốn mươi năm.",
            "Giao toàn bộ việc suy nghĩ và ra quyết định cho các công cụ tìm kiếm trực tuyến."
          ],
          "answer": 1,
          "explanation": "Đoạn (2) liệt kê rõ 3 năng lực cốt lõi: đặt câu hỏi đúng bản chất, thẩm định độ tin cậy nguồn tri thức, và kết nối liên ngành giải quyết bài toán thực tiễn mới."
        },
        {
          "id": "VACT27-P10-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Bằng chứng về <strong>người giáo viên Toán chủ động tự học lập trình và trực quan hóa dữ liệu</strong> ở đoạn (2) nhằm minh họa trực tiếp cho ý nào?",
          "options": [
            "Phê phán việc học sinh sử dụng sách giấy để làm bài tập Toán học.",
            "Khẳng định rằng mọi giáo viên Toán đều phải nghỉ dạy để chuyển hẳn sang làm kỹ sư phần mềm.",
            "Chứng minh rằng kiến thức chuyên môn sư phạm truyền thống không còn cần thiết nữa.",
            "Cách kết nối kiến thức liên ngành nhờ tinh thần tự học để nâng cao chất lượng công việc thực tiễn trong kỷ nguyên số."
          ],
          "answer": 3,
          "explanation": "Ví dụ này nối tiếp ngay sau ý 'kết nối kiến thức liên ngành để giải quyết bài toán thực tiễn', minh họa sinh động cách người làm nghề kết hợp chuyên môn cốt lõi với công nghệ mới."
        },
        {
          "id": "VACT27-P10-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Hình ảnh ví von <em>“tấm bằng đại học chỉ là tấm vé thông hành mở đầu cho hành trình tự học suốt đời”</em> ở đoạn (1) mang ý nghĩa sâu sắc nhất là gì?",
          "options": [
            "Khẳng định tấm bằng đại học không còn giá trị gì nên không cần theo học đại học.",
            "Nhấn mạnh giáo dục đại học tạo nền tảng mở cửa bước vào nghề nghiệp, nhưng để đi xa và phát triển bền vững thì mỗi người phải tiếp tục tự bồi đắp tri thức sau khi tốt nghiệp.",
            "Cho thấy mọi sinh viên sau khi tốt nghiệp đều bắt buộc phải mua vé đi du học nước ngoài.",
            "Ám chỉ rằng thời gian học đại học hiện nay quá dài so với nhu cầu của thị trường lao động."
          ],
          "answer": 1,
          "explanation": "'Tấm vé thông hành mở đầu' không phủ nhận giá trị nền tảng của đại học, mà định vị đúng vai trò của nó như điểm xuất phát cho chặng đường tự học dài lâu phía trước."
        },
        {
          "id": "VACT27-P10-030",
          "number": 30,
          "difficulty": 3,
          "prompt": "Văn bản kết luận: <em>“Năng lực quan trọng nhất của người trẻ không phải là thuộc lòng mọi câu trả lời hôm nay, mà là năng lực tự học để tìm ra câu trả lời cho những câu hỏi chưa từng xuất hiện của ngày mai.”</em><br>Đánh giá nào sau đây thể hiện <strong>cách nhìn phản biện sâu sắc, cân bằng nhất</strong> đối với quan điểm trên?",
          "options": [
            "Quan điểm trên hoàn toàn sai vì chỉ cần học thuộc lòng thật kỹ các công thức có sẵn là đủ thành công suốt đời.",
            "Quan điểm trên đúng tuyệt đối nên nhà trường có thể bỏ hoàn toàn việc trang bị kiến thức nền tảng cơ bản cho học sinh.",
            "Quan điểm trên rất tiến bộ và phù hợp với thời đại biến động nhanh, song cần lưu ý rằng năng lực tự học hiệu quả vẫn phải đứng vững trên nền tảng kiến thức cơ bản vững chắc chứ không thể tách rời tri thức nền.",
            "Quan điểm trên chỉ đúng với những người làm trong lĩnh vực lập trình máy tính."
          ],
          "answer": 2,
          "explanation": "Góc nhìn phản biện cân bằng thừa nhận tính thời sự, tiến bộ của tư duy tự học suốt đời, đồng thời bổ sung vế nền tảng thiết yếu: muốn đặt câu hỏi đúng và thẩm định thông tin thì vẫn cần gốc kiến thức căn bản vững vàng."
        }
      ]
    },
    {
      "unitId": "U10-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Three-Part Phrasal Verbs (keep on top of)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-031",
          "number": 31,
          "difficulty": 3,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Using a weekly digital planner helps first-year university students ______ multiple lab deadlines, readings, and club commitments without burning out.",
          "options": [
            "run out of",
            "look down on",
            "keep on top of",
            "go back on"
          ],
          "answer": 2,
          "explanation": "'keep on top of sth' = kiểm soát tốt, bám sát và quản lý gọn gàng khối lượng công việc/hạn chót. 'Look down on' (coi thường), 'run out of' (hết sạch), 'go back on' (thất hứa)."
        }
      ]
    },
    {
      "unitId": "U10-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Fixed Prepositional Phrase (at a standstill)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-032",
          "number": 32,
          "difficulty": 3,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>After three days of intense debate over carbon-tax exemptions, trade negotiations between the two blocs remained completely ______ a standstill.",
          "options": [
            "in",
            "on",
            "at",
            "under"
          ],
          "answer": 2,
          "explanation": "Cụm giới từ học thuật cố định: 'be / remain / come to a standstill' — với động từ trạng thái 'be / remain' dùng giới từ 'at' ('at a standstill' = rơi vào bế tắc, đình trệ hoàn toàn)."
        }
      ]
    },
    {
      "unitId": "U10-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Quantifiers (a handful of + plural N)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Although more than four hundred startups applied for the green-tech grant, only ______ finalists met the strict zero-waste auditing criteria.",
          "options": [
            "a great deal of",
            "a large amount of",
            "a handful of",
            "much"
          ],
          "answer": 2,
          "explanation": "'finalists' là danh từ đếm được số nhiều và ngữ cảnh 'only...' mang nghĩa số lượng ít ỏi → chọn 'a handful of' (chỉ một số ít, đếm trên đầu ngón tay); 3 cụm còn lại chỉ đi với danh từ không đếm được."
        }
      ]
    },
    {
      "unitId": "U10-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Academic Collocations (yield results)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Five years of patient wetland restoration along the estuary are finally beginning to ______ measurable ecological results, including the return of migratory cranes.",
          "options": [
            "conduct",
            "yield",
            "impose",
            "commit"
          ],
          "answer": 1,
          "explanation": "Cụm từ học thuật chuẩn: 'yield results / benefits / data' (mang lại, đem lại kết quả/lợi ích rõ rệt)."
        }
      ]
    },
    {
      "unitId": "U10-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Emphatic Structure (It was not until...that)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-035",
          "number": 35,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>It was not until astronomers analyzed deep-infrared spectra from the new space telescope ______ they detected faint traces of water vapor on the distant exoplanet.",
          "options": [
            "when",
            "which",
            "that",
            "what"
          ],
          "answer": 2,
          "explanation": "Cấu trúc nhấn mạnh 'Mãi cho đến khi... thì mới...': 'It was not until + [mốc thời gian / mệnh đề] + THAT + S + V-ed' (không dùng 'when' hay 'which')."
        }
      ]
    },
    {
      "unitId": "U10-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Articles with Musical Instruments",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Despite <u>her</u> (A) demanding engineering coursework, Mai still practices playing <u>violin</u> (B) for half <u>an hour</u> (C) every <u>evening</u> (D).",
          "options": [
            "(A) her",
            "(B) violin",
            "(C) an hour",
            "(D) evening"
          ],
          "answer": 1,
          "explanation": "Khi nói chơi một loại nhạc cụ ('play + the + tên nhạc cụ'), tiếng Anh chuẩn yêu cầu mạo từ xác định 'the' → sửa 'violin' thành 'the violin'."
        }
      ]
    },
    {
      "unitId": "U10-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Possessive Pronoun vs Possessive Adjective",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>While our robotics team completed the obstacle course <u>in</u> (A) ninety seconds, the visiting squad finished <u>their</u> (B) in <u>just</u> (C) under <u>eighty</u> (D).",
          "options": [
            "(A) in",
            "(B) their",
            "(C) just",
            "(D) eighty"
          ],
          "answer": 1,
          "explanation": "Tại vị trí (B) đứng độc lập làm tân ngữ thay thế cho 'their obstacle course' (không có danh từ theo sau) nên phải dùng đại từ sở hữu 'theirs', không dùng tính từ sở hữu 'their'."
        }
      ]
    },
    {
      "unitId": "U10-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Relative Adverb (where) vs Relative Pronoun (which)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-038",
          "number": 38,
          "difficulty": 3,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The coastal research station <u>where</u> (A) the university built <u>five</u> (B) years ago now houses <u>advanced</u> (C) ocean-monitoring <u>sensors</u> (D).",
          "options": [
            "(A) where",
            "(B) five",
            "(C) advanced",
            "(D) sensors"
          ],
          "answer": 0,
          "explanation": "Động từ 'built' là ngoại động từ đang thiếu tân ngữ trực tiếp ('built THE station'), nên không thể dùng trạng từ quan hệ 'where' mà phải dùng đại từ quan hệ 'which / that'."
        }
      ]
    },
    {
      "unitId": "U10-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Confused Words (continual vs continuous)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-039",
          "number": 39,
          "difficulty": 3,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>To verify the durability of the new electric motor, technicians ran it for seventy-two <u>continual</u> (A) hours without <u>a single</u> (B) interruption or <u>cooling</u> (C) <u>pause</u> (D).",
          "options": [
            "(A) continual",
            "(B) a single",
            "(C) cooling",
            "(D) pause"
          ],
          "answer": 0,
          "explanation": "'continual' chỉ việc lặp đi lặp lại nhiều lần có ngắt quãng (thường gây phiền toái); còn 'liên tục không ngừng nghỉ một giây nào' ('without a single interruption') phải dùng 'continuous' → sửa 'continual' thành 'continuous'."
        }
      ]
    },
    {
      "unitId": "U10-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Redundant Comparative Phrase (prefer...to)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>According to the campus library survey, most science undergraduates <u>prefer</u> (A) studying in quiet individual booths <u>than</u> (B) working in <u>crowded</u> (C) group lounges before <u>finals</u> (D).",
          "options": [
            "(A) prefer",
            "(B) than",
            "(C) crowded",
            "(D) finals"
          ],
          "answer": 1,
          "explanation": "Cấu trúc chuẩn của động từ 'prefer' với V-ing là 'prefer V-ing TO V-ing', không dùng 'than' → sửa 'than' thành 'to'."
        }
      ]
    },
    {
      "unitId": "U10-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Conditional Type 3 Inversion (Had it not been for)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-041",
          "number": 41,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Without the early tsunami warning sent by coastal buoy sensors, hundreds of fishing boats would have been caught offshore.</em>",
          "options": [
            "Should it not be for the early tsunami warning, hundreds of fishing boats would have been caught offshore.",
            "Were it not for the early tsunami warning sent by coastal buoy sensors, hundreds of fishing boats would be caught offshore yesterday.",
            "Had the coastal buoy sensors sent an early tsunami warning, hundreds of fishing boats would have been caught offshore.",
            "Had it not been for the early tsunami warning sent by coastal buoy sensors, hundreds of fishing boats would have been caught offshore."
          ],
          "answer": 3,
          "explanation": "Đảo ngữ câu điều kiện loại 3 cho 'Without + N' (nếu không có điều đó trong quá khứ): 'Had it not been for + N, S + would have + V3/ed'."
        }
      ]
    },
    {
      "unitId": "U10-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Modal Verb (needn't have V3)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-042",
          "number": 42,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Nam printed fifty paper copies of the seminar slides, which turned out to be completely unnecessary because every attendee received the PDF online.</em>",
          "options": [
            "Nam didn't print fifty paper copies of the seminar slides since every attendee received the PDF online.",
            "Nam mustn't have printed fifty paper copies of the seminar slides because every attendee received the PDF online.",
            "Nam needn't have printed fifty paper copies of the seminar slides because every attendee received the PDF online.",
            "Nam should have printed fifty paper copies of the seminar slides for every attendee."
          ],
          "answer": 2,
          "explanation": "Diễn tả một việc ĐÃ LÀM trong quá khứ nhưng hóa ra là không cần thiết dùng cấu trúc 'needn't have + V3/ed' (khác với 'didn't need to V' vốn thường hàm ý đã không làm)."
        }
      ]
    },
    {
      "unitId": "U10-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech (offer to V)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>“Shall I drive you and your heavy telescope equipment up to the mountain observatory tonight?” Tuan asked me.</em>",
          "options": [
            "Tuan threatened to drive me and my heavy telescope equipment up to the mountain observatory that night.",
            "Tuan offered to drive me and my heavy telescope equipment up to the mountain observatory that night.",
            "Tuan denied driving me and my heavy telescope equipment up to the mountain observatory that night.",
            "Tuan reminded me to drive my heavy telescope equipment up to the mountain observatory."
          ],
          "answer": 1,
          "explanation": "Câu ngỏ ý giúp đỡ lịch sự 'Shall I + V...?' tường thuật tự nhiên và chính xác nhất bằng 'offer to V' (kèm đổi 'you/your' → 'me/my' và 'tonight' → 'that night')."
        }
      ]
    },
    {
      "unitId": "U10-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Comparative Reference (the former / the latter)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-044",
          "number": 44,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Both lithium-iron-phosphate and solid-state batteries are advancing rapidly, yet solid-state batteries promise noticeably higher energy density.</em>",
          "options": [
            "Neither lithium-iron-phosphate nor solid-state batteries are advancing in energy density.",
            "Both lithium-iron-phosphate and solid-state batteries are advancing rapidly, yet the former promises noticeably higher energy density.",
            "Lithium-iron-phosphate batteries promise noticeably higher energy density than solid-state batteries.",
            "Both lithium-iron-phosphate and solid-state batteries are advancing rapidly, yet the latter promises noticeably higher energy density."
          ],
          "answer": 3,
          "explanation": "Trong cặp 2 đối tượng vừa nêu ('lithium-iron-phosphate' và 'solid-state batteries'), 'the former' chỉ cái thứ nhất và 'the latter' chỉ cái thứ hai ('solid-state batteries')."
        }
      ]
    },
    {
      "unitId": "U10-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Cleft Sentence in Passive Voice",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Local craftspeople restored the crumbling nineteenth-century wooden pagoda rather than any outside construction firm.</em>",
          "options": [
            "It was in the nineteenth century that local craftspeople were restored by the wooden pagoda.",
            "It was the outside construction firm that restored the crumbling nineteenth-century wooden pagoda.",
            "It was by local craftspeople, not by any outside construction firm, that the crumbling nineteenth-century wooden pagoda was restored.",
            "The crumbling nineteenth-century wooden pagoda restored local craftspeople instead of an outside firm."
          ],
          "answer": 2,
          "explanation": "Câu chẻ bị động nhấn mạnh tác nhân thực hiện hành động: 'It was by [agent] that [subject] was + V3/ed'."
        }
      ]
    },
    {
      "unitId": "U10-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Conservation Biology & Trophic Cascades",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> Traditional wildlife conservation often relied on intensive human micromanagement: fencing off reserves, culling invasive weeds by hand, and nursing individual endangered species one by one. In recent decades, however, ecologists have championed a bolder, system-wide strategy called <strong>rewilding</strong>—restoring missing keystone species and natural processes so degraded ecosystems can eventually heal and regulate themselves.</p><p class='mb-2'><strong>[2]</strong> The scientific foundation of rewilding rests on a powerful phenomenon known as a <strong>trophic cascade</strong>, in which changes at the top of a food web ripple downward through every lower level. The most famous illustration unfolded in Yellowstone National Park after gray wolves were reintroduced in 1995 following a seventy-year absence. With apex predators back on the landscape, herds of elk stopped lingering in exposed river valleys where they were easy prey, shifting their grazing behavior into safer upland forests.</p><p class='mb-2'><strong>[3]</strong> Relieved from relentless overgrazing, young willow and aspen saplings quickly rebounded along the riverbanks. Their returning root systems stabilized eroding soil, while shaded canopies cooled stream water for native trout. Even more unexpectedly, abundant willow branches drew beavers back to build dams, creating calm wetland ponds that sheltered amphibians, songbirds, and muskrats—literally reshaping the physical course of the park's rivers.</p><p><strong>[4]</strong> Still, conservation biologists caution that rewilding is neither quick nor conflict-free. Reintroducing large carnivores or herbivores near rural farmland can spark tensions with livestock ranchers and crop growers if compensation programs and protective fencing are ignored. When local communities are brought in as active partners—sharing in ecotourism revenue and co-designing buffer zones—rewilding demonstrates that biodiversity recovery and rural livelihoods can reinforce each other.</p>",
      "questions": [
        {
          "id": "VACT27-P10-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "Which statement best captures the main theme of the passage?",
          "options": [
            "Why hand-pulling invasive weeds remains superior to reintroducing native predators.",
            "How rewilding leverages trophic cascades to restore self-regulating ecosystems and why community partnership is crucial for its success.",
            "How beaver dams negatively disrupt trout migration in Yellowstone National Park.",
            "Why gray wolves disappeared from North American national parks during the nineteenth century."
          ],
          "answer": 1,
          "explanation": "Bài đọc định nghĩa tái hoang dã hóa (rewilding — đoạn 1), giải thích hiệu ứng thác dinh dưỡng qua ví dụ sói xám ở Yellowstone (đoạn 2–3), và nhấn mạnh vai trò hợp tác cùng cộng đồng nông thôn (đoạn 4)."
        },
        {
          "id": "VACT27-P10-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "According to paragraph 1, how does <strong>rewilding</strong> differ from traditional wildlife conservation?",
          "options": [
            "Traditional conservation prioritizes apex predators while rewilding protects only insects.",
            "Rewilding forbids any form of scientific monitoring inside national parks.",
            "Rewilding focuses strictly on planting non-native commercial timber crops.",
            "Instead of relying on continuous human micromanagement, rewilding restores keystone species and natural processes so ecosystems become self-regulating."
          ],
          "answer": 3,
          "explanation": "Đoạn 1 đối lập bảo tồn truyền thống (con người can thiệp vi mô liên tục) với rewilding (phục hồi loài chủ chốt và quy trình tự nhiên để hệ sinh thái tự chữa lành, tự điều tiết)."
        },
        {
          "id": "VACT27-P10-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "According to paragraph 2, how did the return of gray wolves directly alter elk behavior in Yellowstone?",
          "options": [
            "Elk began building wooden dams alongside native beavers.",
            "Elk migrated permanently out of Yellowstone into neighboring coastal regions.",
            "Elk stopped lingering in exposed river valleys to avoid predation and shifted grazing toward safer upland forests.",
            "Elk stopped eating willow and aspen trees in favor of aquatic insects."
          ],
          "answer": 2,
          "explanation": "Đoạn 2 nêu rõ: khi loài săn mồi đỉnh quay lại, đàn nai sừng tấm (elk) không còn quanh quẩn gặm cỏ ở các thung lũng sông trống trải mà dịch chuyển lên vùng rừng cao an toàn hơn."
        },
        {
          "id": "VACT27-P10-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "In paragraph 3, what chain reaction allowed Yellowstone's rivers to physically stabilize and change?",
          "options": [
            "Reduced grazing let willow and aspen trees regrow, stabilizing riverbank soil with roots and attracting dam-building beavers that created wetlands.",
            "Park rangers constructed concrete levees along every river valley to protect native trout.",
            "Gray wolves physically dug deep ponds for amphibians and muskrats.",
            "Warmer stream water caused willow roots to dissolve eroding soil."
          ],
          "answer": 0,
          "explanation": "Đoạn 3 mô tả chuỗi dây chuyền: giảm gặm phá → liễu và dương mọc lại → rễ cây giữ đất bờ sông chống xói mòn + cành liễu kéo hải ly về đắp đập tạo ao ngập nước, biến đổi cả dòng chảy tự nhiên."
        },
        {
          "id": "VACT27-P10-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "In paragraph 3, the word <strong>rebounded</strong> is closest in meaning to ______.",
          "options": [
            "withered rapidly",
            "recovered and grew back strongly",
            "drifted downstream",
            "remained permanently stunted"
          ],
          "answer": 1,
          "explanation": "'young willow and aspen saplings quickly rebounded along the riverbanks' = cây non nhanh chóng phục hồi và mọc lại mạnh mẽ ('recovered and grew back strongly')."
        },
        {
          "id": "VACT27-P10-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "According to paragraph 4, why can rewilding spark conflict in rural regions near national parks?",
          "options": [
            "Because conservation biologists refuse to study wildlife outside city centers.",
            "Because ecotourism reduces the number of jobs available in small rural towns.",
            "Because rural communities refuse to allow any trees to grow along riverbanks.",
            "Because reintroduced predators or large herbivores may threaten livestock or crops if ranchers lack compensation and protective measures."
          ],
          "answer": 3,
          "explanation": "Đoạn 4 nêu rõ: thả lại thú ăn thịt lớn hoặc thú ăn cỏ lớn gần vùng nông nghiệp dễ gây căng thẳng với hộ chăn nuôi và trồng trọt nếu bỏ qua chính sách bồi thường và hàng rào bảo vệ."
        },
        {
          "id": "VACT27-P10-052",
          "number": 52,
          "difficulty": 3,
          "prompt": "What condition do biologists identify at the end of paragraph 4 as key to making biodiversity recovery and rural livelihoods mutually supportive?",
          "options": [
            "Eliminating all apex predators from buffer zones once riverbanks stabilize.",
            "Relocating all livestock ranchers permanently to metropolitan cities.",
            "Involving local communities directly as partners through ecotourism revenue-sharing and jointly planned buffer zones.",
            "Replacing national park tourism with industrial timber harvesting."
          ],
          "answer": 2,
          "explanation": "Câu cuối đoạn 4 chỉ rõ: khi cộng đồng địa phương trở thành đối tác tích cực — chia sẻ nguồn thu du lịch sinh thái và cùng thiết kế vùng đệm — phục hồi đa dạng sinh học và sinh kế nông thôn sẽ củng cố lẫn nhau."
        }
      ]
    },
    {
      "unitId": "U10-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - AI Ethics & Algorithmic Governance",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Every day, unseen algorithms silently influence pivotal moments in modern life: which job résumés reach a human recruiter, what interest rate a small business is offered on a bank loan, and which hospital patients are flagged for urgent follow-up care. Supporters rightly note that automated decision systems can process millions of records in seconds, reducing administrative bottlenecks and uncovering statistical patterns invisible to the naked eye.</p><p class='mb-2'><strong>[2]</strong> Yet computer scientists and ethicists warn against mistaking mathematical automation for pure objectivity. Machine-learning models do not invent values on their own; they learn patterns from historical datasets created by human institutions. If past hiring records or lending approvals reflected social inequalities, an algorithm trained on those archives can inadvertently absorb—and scale up—those exact biases at lightning speed.</p><p class='mb-2'><strong>[3]</strong> A classic illustration occurred when a major technology company tested an automated résumé-screening tool trained on ten years of prior applications. Because past hires in technical roles had been predominantly male, the model quietly learned to penalize résumés containing words linked to women's colleges or women's sports clubs—even though gender itself was never explicitly entered as a variable. To its credit, the firm audited the system, recognized the flaw, and scrapped the prototype before public deployment.</p><p class='mb-2'><strong>[4]</strong> Compounding the challenge of hidden bias is the “black-box problem.” Many deep neural networks weigh thousands of subtle feature interactions simultaneously, making it extraordinarily difficult even for their creators to explain in plain language why a specific loan application was declined. When citizens cannot understand the reasoning behind a consequential decision, their right to appeal or correct inaccurate personal data becomes practically meaningless.</p><p class='mb-2'><strong>[5]</strong> Addressing these risks requires combining technical safeguards with democratic oversight. Researchers in “explainable AI” are building tools that translate model outputs into clear human-readable factors, while new digital governance frameworks across multiple countries mandate independent fairness audits, transparent disclosure whenever automation is used, and meaningful “human-in-the-loop” review for high-stakes decisions affecting employment, credit, or healthcare.</p><p><strong>[6]</strong> Ultimately, algorithms should function as accountable decision aids—amplifying human judgment rather than replacing human responsibility.</p>",
      "questions": [
        {
          "id": "VACT27-P10-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "Which statement best summarizes the main argument of the passage?",
          "options": [
            "Automated algorithms are completely objective because mathematical formulas cannot reflect human history.",
            "While algorithmic decision systems offer speed and pattern discovery, preventing inherited bias and opacity requires explainable technology, audits, and human oversight.",
            "Technology companies have abandoned all machine-learning tools in healthcare and finance.",
            "Deep neural networks are easy for ordinary citizens to inspect without specialized auditing tools."
          ],
          "answer": 1,
          "explanation": "Bài đọc cân bằng giữa lợi ích xử lý tốc độ cao của thuật toán (đoạn 1) với hai rủi ro cốt lõi là thiên kiến thừa kế từ dữ liệu lịch sử (đoạn 2–3) và bài toán hộp đen thiếu minh bạch (đoạn 4), từ đó đề xuất AI giải thích được, kiểm toán độc lập và giám sát con người (đoạn 5–6)."
        },
        {
          "id": "VACT27-P10-054",
          "number": 54,
          "difficulty": 2,
          "prompt": "According to paragraph 2, why can a machine-learning algorithm produce biased outcomes even when its programmers did not intend to discriminate?",
          "options": [
            "Because computer hardware physically degrades when processing bank loan records.",
            "Because algorithms learn patterns from historical human datasets, so any past inequalities embedded in those records can be absorbed and scaled up automatically.",
            "Because algorithms intentionally rewrite their own software to ignore statistical data.",
            "Because human recruiters refuse to share historical résumés with data scientists."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 giải thích: mô hình học máy học từ dữ liệu lịch sử do các thiết chế con người tạo ra; nếu dữ liệu quá khứ chứa bất bình đẳng, thuật toán sẽ vô tình hấp thụ và khuếch đại chính thiên kiến đó ở tốc độ cao."
        },
        {
          "id": "VACT27-P10-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "In the résumé-screening example in paragraph 3, how did the prototype algorithm end up penalizing female candidates even though gender was not explicitly entered as a variable?",
          "options": [
            "It inferred indirect proxy signals—such as terms linked to women's colleges or women's sports clubs—from ten years of predominantly male past hires.",
            "It randomly deleted half of all incoming job applications to reduce administrative bottlenecks.",
            "It rejected every candidate who attended any university outside major cities.",
            "It only accepted résumés submitted in handwritten paper format."
          ],
          "answer": 0,
          "explanation": "Đoạn 3 nêu rõ: dù không nhập trực tiếp biến giới tính, mô hình học từ 10 năm hồ sơ cũ (đa số là nam) đã tự động trừ điểm các từ khóa gián tiếp gắn với đại học nữ sinh hoặc câu lạc bộ thể thao nữ."
        },
        {
          "id": "VACT27-P10-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "According to paragraph 4, why is the <strong>“black-box problem”</strong> particularly harmful when an algorithm denies a bank loan or medical service?",
          "options": [
            "Because without an understandable explanation of why a decision was made, citizens cannot meaningfully appeal errors or correct inaccurate personal data.",
            "Because deep neural networks take several months to process a single loan application.",
            "Because black-box computers require significantly more office floor space than human staff.",
            "Because banks are legally forbidden from explaining interest rates to small businesses."
          ],
          "answer": 0,
          "explanation": "Câu cuối đoạn 4 chỉ rõ: khi người dân không thể hiểu lý do đằng sau một quyết định hệ trọng, quyền khiếu nại hoặc đính chính dữ liệu cá nhân sai lệch trở nên vô nghĩa."
        },
        {
          "id": "VACT27-P10-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "In paragraph 2, the word <strong>inadvertently</strong> is closest in meaning to ______.",
          "options": [
            "unintentionally",
            "deliberately",
            "transparently",
            "permanently"
          ],
          "answer": 0,
          "explanation": "'can inadvertently absorb—and scale up—those exact biases' = có thể vô tình, không chủ ý hấp thụ và khuếch đại những thiên kiến đó ('unintentionally')."
        },
        {
          "id": "VACT27-P10-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "According to paragraph 5, which combination of measures is recommended to govern high-stakes algorithmic systems safely?",
          "options": [
            "Explainable AI tools, independent fairness audits, transparent disclosure of automation, and meaningful human-in-the-loop review.",
            "Banning all digital databases in hospitals while expanding black-box models in banking.",
            "Keeping algorithmic criteria strictly secret so job applicants cannot appeal rejections.",
            "Eliminating human oversight completely once a neural network passes one internal test."
          ],
          "answer": 0,
          "explanation": "Đoạn 5 liệt kê đủ 4 giải pháp đồng bộ: công cụ AI giải thích được, kiểm toán công bằng độc lập, công khai minh bạch khi dùng tự động hóa, và cơ chế con người tham gia rà soát ('human-in-the-loop')."
        },
        {
          "id": "VACT27-P10-059",
          "number": 59,
          "difficulty": 2,
          "prompt": "Why does the author say <em>“To its credit”</em> when describing the technology company's final action in paragraph 3?",
          "options": [
            "To acknowledge positively that the company audited the flawed prototype and canceled it rather than deploying a biased tool publicly.",
            "To criticize the company for spending ten years collecting job applications.",
            "To suggest that the company successfully sold its automated résumé screener to banks.",
            "To indicate that the company received a financial loan from a government agency."
          ],
          "answer": 0,
          "explanation": "'To its credit' (đáng ghi nhận là) bày tỏ sự đánh giá tích cực vì doanh nghiệp đã chủ động kiểm toán, phát hiện lỗi thiên kiến và hủy bỏ bản thử nghiệm trước khi triển khai rộng rãi."
        },
        {
          "id": "VACT27-P10-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "What is the core principle expressed in the concluding sentence of the passage (paragraph 6)?",
          "options": [
            "Algorithms should serve as transparent support tools that enhance human judgment, while final accountability must remain with people.",
            "Algorithms should gradually take over full moral and legal responsibility in employment and healthcare.",
            "Human judgment is always faster than computer algorithms at sorting millions of records.",
            "Society should discard automated software altogether and return strictly to paper records."
          ],
          "answer": 0,
          "explanation": "Câu kết chốt lại triết lý quản trị công nghệ: thuật toán phải đóng vai trò công cụ hỗ trợ có trách nhiệm giải trình — tăng cường khả năng phán đoán của con người thay vì thay thế trách nhiệm của con người."
        }
      ]
    },
    {
      "unitId": "U10-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Bất đẳng thức AM-GM - Giá trị nhỏ nhất của biểu thức đại số",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-061",
          "number": 61,
          "difficulty": 2,
          "prompt": "Với mọi số thực x > 1, giá trị nhỏ nhất của biểu thức P(x) = x + 9 / (x − 1) bằng:",
          "options": [
            "6.",
            "7.",
            "8.",
            "10."
          ],
          "answer": 1,
          "explanation": "Biến đổi P(x) = (x − 1) + 9 / (x − 1) + 1. Vì x − 1 > 0, áp dụng bất đẳng thức AM–GM: (x − 1) + 9 / (x − 1) ≥ 2√9 = 6 ⇒ P(x) ≥ 6 + 1 = 7 (đạt được khi x − 1 = 3 ⇔ x = 4)."
        }
      ]
    },
    {
      "unitId": "U10-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Giới hạn một bên của hàm phân thức",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-062",
          "number": 62,
          "difficulty": 1,
          "prompt": "Giá trị của giới hạn một bên L = lim<sub>x→2<sup>−</sup></sub> (x − 5) / (x − 2) bằng:",
          "options": [
            "−∞.",
            "−3.",
            "1.",
            "+∞."
          ],
          "answer": 3,
          "explanation": "Khi x → 2<sup>−</sup> (x < 2): tử số tiến về 2 − 5 = −3 < 0; mẫu số (x − 2) tiến về 0 và luôn âm (0<sup>−</sup>). Thương của hai đại lượng cùng âm tiến ra +∞."
        }
      ]
    },
    {
      "unitId": "U10-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình mũ – đại số hỗn hợp dùng tính đơn điệu",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-063",
          "number": 63,
          "difficulty": 2,
          "prompt": "Nghiệm thực duy nhất của phương trình 3<sup>x</sup> + 2x = 13 là:",
          "options": [
            "x = 1.",
            "x = 2.",
            "x = 3.",
            "x = log<sub>3</sub> 11."
          ],
          "answer": 1,
          "explanation": "Hàm số f(x) = 3<sup>x</sup> + 2x có f'(x) = 3<sup>x</sup>ln 3 + 2 > 0 ∀x ∈ ℝ nên đồng biến nghiêm ngặt trên ℝ ⇒ phương trình có tối đa 1 nghiệm. Thử x = 2 thấy 3<sup>2</sup> + 2·2 = 13 (đúng) ⇒ x = 2 là nghiệm duy nhất."
        }
      ]
    },
    {
      "unitId": "U10-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp - Chia đối tượng thành các cặp không phân biệt thứ tự",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-064",
          "number": 64,
          "difficulty": 3,
          "prompt": "Có bao nhiêu cách chia 6 học sinh khác nhau thành <strong>3 cặp đôi</strong> (mỗi cặp 2 học sinh, không phân biệt thứ tự giữa 3 cặp)?",
          "options": [
            "15.",
            "30.",
            "45.",
            "90."
          ],
          "answer": 0,
          "explanation": "Chọn lần lượt 3 cặp có C<sub>6</sub><sup>2</sup> · C<sub>4</sub><sup>2</sup> · C<sub>2</sub><sup>2</sup> = 15 × 6 × 1 = 90 cách có tính thứ tự giữa 3 cặp. Vì 3 cặp không phân biệt thứ tự nên chia cho 3! = 6 ⇒ 90 / 6 = 15 cách."
        }
      ]
    },
    {
      "unitId": "U10-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Cây khung nhỏ nhất (Thuật toán Kruskal / Prim)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-065",
          "number": 65,
          "difficulty": 3,
          "prompt": "Một mạng cáp quang nối 5 trạm A, B, C, D, E với chi phí lắp đặt (tỉ đồng) giữa các cặp trạm như sau: DE = 1, AC = 2, BC = 3, AB = 4, CD = 5, BD = 6, BE = 7, CE = 8. Tổng chi phí nhỏ nhất để kết nối liên thông cả 5 trạm (cây khung nhỏ nhất) bằng:",
          "options": [
            "10 tỉ đồng.",
            "11 tỉ đồng.",
            "12 tỉ đồng.",
            "14 tỉ đồng."
          ],
          "answer": 1,
          "explanation": "Áp dụng thuật toán Kruskal chọn 4 cạnh nhẹ nhất không tạo chu trình: DE (1), AC (2), BC (3), bỏ AB (4) vì tạo chu trình A–B–C, chọn tiếp CD (5). Tổng trọng số cây khung nhỏ nhất = 1 + 2 + 3 + 5 = 11 tỉ đồng."
        }
      ]
    },
    {
      "unitId": "U10-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình lượng giác chứa tan x",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-066",
          "number": 66,
          "difficulty": 2,
          "prompt": "Tổng tất cả các nghiệm của phương trình tan x = √3 trên khoảng (0; 2π) bằng:",
          "options": [
            "π / 3.",
            "4π / 3.",
            "5π / 3.",
            "7π / 3."
          ],
          "answer": 2,
          "explanation": "tan x = √3 ⇔ x = π/3 + kπ (k ∈ ℤ). Trên khoảng (0; 2π) có đúng 2 nghiệm là x = π/3 (k = 0) và x = 4π/3 (k = 1). Tổng = π/3 + 4π/3 = 5π/3."
        }
      ]
    },
    {
      "unitId": "U10-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ Oxy - Đường tròn ngoại tiếp tam giác vuông",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-067",
          "number": 67,
          "difficulty": 1,
          "prompt": "Trong mặt phẳng tọa độ Oxy, đường tròn ngoại tiếp tam giác ABC với A(0; 0), B(6; 0) và C(0; 8) có phương trình là:",
          "options": [
            "(x − 3)<sup>2</sup> + (y − 4)<sup>2</sup> = 25.",
            "(x − 3)<sup>2</sup> + (y − 4)<sup>2</sup> = 100.",
            "(x + 3)<sup>2</sup> + (y + 4)<sup>2</sup> = 25.",
            "(x − 6)<sup>2</sup> + (y − 8)<sup>2</sup> = 25."
          ],
          "answer": 0,
          "explanation": "Tam giác ABC vuông tại gốc tọa độ A(0; 0) nên tâm đường tròn ngoại tiếp là trung điểm cạnh huyền BC: I(3; 4) và bán kính R = BC / 2 = √(6<sup>2</sup> + 8<sup>2</sup>) / 2 = 5 ⇒ (x − 3)<sup>2</sup> + (y − 4)<sup>2</sup> = 25."
        }
      ]
    },
    {
      "unitId": "U10-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học Oxyz - Diện tích tam giác bằng tích có hướng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-068",
          "number": 68,
          "difficulty": 2,
          "prompt": "Trong không gian tọa độ Oxyz, diện tích tam giác ABC với A(1; 1; 0), B(3; 2; 0) và C(1; 3; 2) bằng:",
          "options": [
            "2.",
            "3.",
            "6.",
            "3√2."
          ],
          "answer": 1,
          "explanation": "Tính vectơ AB = (2; 1; 0) và AC = (0; 2; 2) ⇒ tích có hướng [AB, AC] = (2; −4; 4). Độ dài |[AB, AC]| = √(4 + 16 + 16) = 6 ⇒ diện tích S<sub>ABC</sub> = (1/2)·6 = 3."
        }
      ]
    },
    {
      "unitId": "U10-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Khảo sát hàm số - Số điểm cực trị của hàm trị tuyệt đối y = |f(x)|",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-069",
          "number": 69,
          "difficulty": 2,
          "prompt": "Hàm số g(x) = |x<sup>3</sup> − 3x| có tất cả bao nhiêu <strong>điểm cực trị</strong>?",
          "options": [
            "2.",
            "3.",
            "5.",
            "6."
          ],
          "answer": 2,
          "explanation": "Xét f(x) = x<sup>3</sup> − 3x: hàm có 2 cực trị không nằm trên Ox (x = ±1 cho y = ∓2) và cắt trục hoành tại 3 nghiệm đơn (x = −√3; 0; √3). Số điểm cực trị của |f(x)| bằng tổng số cực trị của f (khác 0) cộng số nghiệm đổi dấu của f(x) = 0 ⇒ 2 + 3 = 5 điểm cực trị."
        }
      ]
    },
    {
      "unitId": "U10-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Tích phân hàm phân thức hữu tỉ cơ bản",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-070",
          "number": 70,
          "difficulty": 1,
          "prompt": "Giá trị của tích phân I = ∫<sub>0</sub><sup>2</sup> [2 / (2x + 1)] dx bằng:",
          "options": [
            "ln 3.",
            "ln 5.",
            "2ln 5.",
            "(1/2)ln 5."
          ],
          "answer": 1,
          "explanation": "Nguyên hàm của 2 / (2x + 1) là ln|2x + 1|. Thay cận: I = ln(2·2 + 1) − ln(1) = ln 5 − 0 = ln 5."
        }
      ]
    },
    {
      "unitId": "U10-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Đường thẳng chia đôi diện tích miền phẳng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Cho hình phẳng (H) giới hạn bởi đồ thị hàm số y = 1/x, trục hoành Ox và hai đường thẳng x = 1, x = 9. Giá trị của số thực k (1 < k < 9) sao cho đường thẳng x = k chia (H) thành hai phần có <strong>diện tích bằng nhau</strong> là:",
          "options": [
            "k = 3.",
            "k = 4.",
            "k = 5.",
            "k = 4,5."
          ],
          "answer": 0,
          "explanation": "Tổng diện tích S = ∫<sub>1</sub><sup>9</sup> (1/x)dx = ln 9 = 2ln 3. Để x = k chia đôi diện tích cần ∫<sub>1</sub><sup>k</sup> (1/x)dx = S/2 ⇔ ln k = ln 3 ⇔ k = 3."
        }
      ]
    },
    {
      "unitId": "U10-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Hình chữ nhật diện tích lớn nhất nội tiếp nửa đường tròn",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P10-072",
          "number": 72,
          "difficulty": 3,
          "prompt": "Một cửa sổ hình bán nguyệt (nửa hình tròn) có bán kính R = 4 cm. Người ta muốn lắp một khung hình chữ nhật nội tiếp bên trong nửa hình tròn đó (một cạnh nằm trên đường kính, hai đỉnh còn lại nằm trên cung tròn). Diện tích lớn nhất có thể của khung hình chữ nhật bằng:",
          "options": [
            "8 cm<sup>2</sup>.",
            "8√2 cm<sup>2</sup>.",
            "16 cm<sup>2</sup>.",
            "32 cm<sup>2</sup>."
          ],
          "answer": 2,
          "explanation": "Gọi nửa chiều rộng trên đường kính là x (0 < x < 4) ⇒ chiều cao là y = √(16 − x<sup>2</sup>). Diện tích hình chữ nhật A(x) = 2xy = 2x√(16 − x<sup>2</sup>) ≤ x<sup>2</sup> + (16 − x<sup>2</sup>) = 16 cm<sup>2</sup> (đạt dấu bằng khi x = y = 2√2 cm)."
        }
      ]
    },
    {
      "unitId": "U10-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Đơn điệu và cực trị của hàm hợp g(x) = f(u(x))",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Cho hàm số y = f(t) có đạo hàm liên tục trên ℝ với công thức f'(t) = (t + 1)(t − 3). Xét hàm số hợp <strong>g(x) = f(x<sup>2</sup> − 2x)</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P10-073",
          "number": 73,
          "difficulty": 3,
          "prompt": "Hàm số hợp g(x) = f(x<sup>2</sup> − 2x) có tất cả bao nhiêu <strong>điểm cực trị</strong>?",
          "options": [
            "1.",
            "2.",
            "3.",
            "4."
          ],
          "answer": 2,
          "explanation": "Đạo hàm g'(x) = (2x − 2)·f'(x<sup>2</sup> − 2x) = 2(x − 1)·(x<sup>2</sup> − 2x + 1)·(x<sup>2</sup> − 2x − 3) = 2(x − 1)<sup>3</sup>(x + 1)(x − 3). Cả ba nghiệm x = −1, x = 1 (bội lẻ 3) và x = 3 đều là nghiệm đổi dấu ⇒ g(x) có đúng 3 điểm cực trị."
        },
        {
          "id": "VACT27-P10-074",
          "number": 74,
          "difficulty": 2,
          "prompt": "Hàm số g(x) <strong>đồng biến</strong> trên khoảng nào dưới đây?",
          "options": [
            "(−∞; −1).",
            "(−1; 1).",
            "(1; 3).",
            "(−1; 3)."
          ],
          "answer": 1,
          "explanation": "Xét dấu g'(x) = 2(x − 1)<sup>3</sup>(x + 1)(x − 3): dương trên hai khoảng (−1; 1) và (3; +∞); âm trên (−∞; −1) và (1; 3). Vậy g(x) đồng biến trên (−1; 1)."
        }
      ]
    },
    {
      "unitId": "U10-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học Oxyz - Hình chiếu vuông góc & Điểm đối xứng qua đường thẳng",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Trong không gian tọa độ Oxyz, cho điểm M(4; 1; 5) và đường thẳng d có phương trình tham số x = 1 + t, y = 2 − t, z = 1 + 2t (t ∈ ℝ).</p>",
      "questions": [
        {
          "id": "VACT27-P10-075",
          "number": 75,
          "difficulty": 2,
          "prompt": "Tọa độ hình chiếu vuông góc H của điểm M trên đường thẳng d là:",
          "options": [
            "H(3; 0; 5).",
            "H(2; 1; 3).",
            "H(3; 0; 3).",
            "H(1; 2; 1)."
          ],
          "answer": 0,
          "explanation": "H ∈ d ⇒ H(1 + t; 2 − t; 1 + 2t) ⇒ vectơ MH = (t − 3; 1 − t; 2t − 4). Vì MH ⊥ u<sub>d</sub> = (1; −1; 2) ⇒ 1(t − 3) − 1(1 − t) + 2(2t − 4) = 0 ⇔ 6t − 12 = 0 ⇔ t = 2 ⇒ H(3; 0; 5)."
        },
        {
          "id": "VACT27-P10-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Tọa độ điểm M' đối xứng với điểm M qua đường thẳng d là:",
          "options": [
            "M'(2; −1; 5).",
            "M'(2; 1; 5).",
            "M'(1; −1; 5).",
            "M'(5; 1; 5)."
          ],
          "answer": 0,
          "explanation": "H là trung điểm đoạn MM' ⇒ M' = 2H − M = (2·3 − 4; 2·0 − 1; 2·5 − 5) = (2; −1; 5)."
        }
      ]
    },
    {
      "unitId": "U10-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Dãy số truy hồi tuyến tính",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Cho dãy số (u<sub>n</sub>) xác định bởi công thức truy hồi u<sub>1</sub> = 2 và u<sub>n+1</sub> = 2u<sub>n</sub> + 3 với mọi số nguyên dương n ≥ 1.</p>",
      "questions": [
        {
          "id": "VACT27-P10-077",
          "number": 77,
          "difficulty": 1,
          "prompt": "Giá trị của số hạng thứ tư u<sub>4</sub> bằng:",
          "options": [
            "17.",
            "29.",
            "37.",
            "77."
          ],
          "answer": 2,
          "explanation": "Tính lần lượt: u<sub>1</sub> = 2; u<sub>2</sub> = 2·2 + 3 = 7; u<sub>3</sub> = 2·7 + 3 = 17; u<sub>4</sub> = 2·17 + 3 = 37."
        },
        {
          "id": "VACT27-P10-078",
          "number": 78,
          "difficulty": 3,
          "prompt": "Bằng cách đặt dãy phụ v<sub>n</sub> = u<sub>n</sub> + 3 (tạo thành cấp số nhân công bội 2), giá trị của số hạng thứ bảy u<sub>7</sub> bằng:",
          "options": [
            "157.",
            "253.",
            "317.",
            "320."
          ],
          "answer": 2,
          "explanation": "Ta có v<sub>n+1</sub> = u<sub>n+1</sub> + 3 = 2(u<sub>n</sub> + 3) = 2v<sub>n</sub> với v<sub>1</sub> = u<sub>1</sub> + 3 = 5 ⇒ v<sub>n</sub> = 5·2<sup>n−1</sup> ⇒ u<sub>n</sub> = 5·2<sup>n−1</sup> − 3. Do đó u<sub>7</sub> = 5·2<sup>6</sup> − 3 = 5 × 64 − 3 = 317."
        }
      ]
    },
    {
      "unitId": "U10-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Cực trị hàm trùng phương tạo thành tam giác vuông cân",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số trùng phương y = x<sup>4</sup> − 2mx<sup>2</sup> + 1 (với m là tham số thực) có đồ thị là (C<sub>m</sub>).</p>",
      "questions": [
        {
          "id": "VACT27-P10-079",
          "number": 79,
          "difficulty": 1,
          "prompt": "Điều kiện của tham số m để đồ thị (C<sub>m</sub>) có đúng <strong>3 điểm cực trị</strong> phân biệt A, B, C là:",
          "options": [
            "m > 0.",
            "m ≥ 0.",
            "m < 0.",
            "m ≠ 0."
          ],
          "answer": 0,
          "explanation": "y' = 4x<sup>3</sup> − 4mx = 4x(x<sup>2</sup> − m) = 0 có 3 nghiệm phân biệt ⇔ m > 0."
        },
        {
          "id": "VACT27-P10-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Giá trị của tham số m để 3 điểm cực trị A, B, C tạo thành một <strong>tam giác vuông cân</strong> là:",
          "options": [
            "m = 1/2.",
            "m = 1.",
            "m = 2.",
            "m = 4."
          ],
          "answer": 1,
          "explanation": "Ba điểm cực trị là A(0; 1), B(−√m; 1 − m<sup>2</sup>) và C(√m; 1 − m<sup>2</sup>). Tam giác cân tại A vuông tại A ⇔ AB · AC = 0 ⇔ (−√m)(√m) + (−m<sup>2</sup>)(−m<sup>2</sup>) = 0 ⇔ m<sup>4</sup> − m = 0 ⇔ m = 1 (vì m > 0)."
        },
        {
          "id": "VACT27-P10-081",
          "number": 81,
          "difficulty": 2,
          "prompt": "Với giá trị m tìm được ở câu trên (khi tam giác ABC vuông cân), diện tích của tam giác ABC bằng:",
          "options": [
            "1/2.",
            "1.",
            "2.",
            "4."
          ],
          "answer": 1,
          "explanation": "Khi m = 1, ba đỉnh là A(0; 1), B(−1; 0), C(1; 0) ⇒ đáy BC = 2 và đường cao từ A xuống BC bằng 1 ⇒ diện tích S = (1/2) · 2 · 1 = 1."
        }
      ]
    },
    {
      "unitId": "U10-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Công thức xác suất toàn phần & Bayes ba nhánh (3 kho hàng)",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Một chuỗi siêu thị nhập cùng một mặt hàng thực phẩm từ 3 kho cung ứng K<sub>1</sub>, K<sub>2</sub>, K<sub>3</sub> với tỷ trọng lần lượt là <strong>50%</strong>, <strong>30%</strong> và <strong>20%</strong> tổng lượng hàng. Tỷ lệ sản phẩm bị lỗi bao bì của ba kho K<sub>1</sub>, K<sub>2</sub>, K<sub>3</sub> lần lượt là <strong>2%</strong>, <strong>4%</strong> và <strong>5%</strong>. Nhân viên kiểm tra lấy ngẫu nhiên 1 sản phẩm trên kệ hàng chung.</p>",
      "questions": [
        {
          "id": "VACT27-P10-082",
          "number": 82,
          "difficulty": 2,
          "prompt": "Xác suất để sản phẩm lấy ra bị <strong>lỗi bao bì</strong> bằng:",
          "options": [
            "2,8%.",
            "3,0%.",
            "3,2%.",
            "3,6%."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức xác suất toàn phần 3 nhánh: P(Lỗi) = 0,50×0,02 + 0,30×0,04 + 0,20×0,05 = 0,010 + 0,012 + 0,010 = 0,032 = 3,2%."
        },
        {
          "id": "VACT27-P10-083",
          "number": 83,
          "difficulty": 3,
          "prompt": "Giả sử sản phẩm lấy ra bị <strong>lỗi bao bì</strong>. Xác suất để sản phẩm đó có nguồn gốc từ kho <strong>K<sub>2</sub></strong> bằng:",
          "options": [
            "30,0%.",
            "31,25%.",
            "37,5%.",
            "40,0%."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức Bayes: P(K<sub>2</sub> | Lỗi) = (0,30 × 0,04) / 0,032 = 0,012 / 0,032 = 12 / 32 = 3 / 8 = 37,5%."
        },
        {
          "id": "VACT27-P10-084",
          "number": 84,
          "difficulty": 2,
          "prompt": "Giả sử sản phẩm lấy ra bị <strong>lỗi bao bì</strong>. Xác suất để sản phẩm đó thuộc kho <strong>K<sub>1</sub> hoặc kho K<sub>3</sub></strong> bằng:",
          "options": [
            "50,0%.",
            "60,0%.",
            "62,5%.",
            "70,0%."
          ],
          "answer": 2,
          "explanation": "P(K<sub>1</sub> hoặc K<sub>3</sub> | Lỗi) = 1 − P(K<sub>2</sub> | Lỗi) = 100% − 37,5% = 62,5% (hoặc tính trực tiếp (0,010 + 0,010) / 0,032 = 62,5%)."
        }
      ]
    },
    {
      "unitId": "U10-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Hình hộp chữ nhật & Góc nhị diện (GDPT 2018)",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Cho hình hộp chữ nhật ABCD.A'B'C'D' có ba kích thước AB = 2a, AD = 2a√3 và chiều cao AA' = 3a.</p>",
      "questions": [
        {
          "id": "VACT27-P10-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Thể tích V của khối hộp chữ nhật ABCD.A'B'C'D' bằng:",
          "options": [
            "6a<sup>3</sup>√3.",
            "12a<sup>3</sup>.",
            "12a<sup>3</sup>√3.",
            "24a<sup>3</sup>."
          ],
          "answer": 2,
          "explanation": "V = AB · AD · AA' = (2a) · (2a√3) · (3a) = 12a<sup>3</sup>√3."
        },
        {
          "id": "VACT27-P10-086",
          "number": 86,
          "difficulty": 1,
          "prompt": "Độ dài đường chéo AC' của hình hộp chữ nhật bằng:",
          "options": [
            "4a.",
            "5a.",
            "6a.",
            "5a√2."
          ],
          "answer": 1,
          "explanation": "AC' = √(AB<sup>2</sup> + AD<sup>2</sup> + AA'<sup>2</sup>) = √(4a<sup>2</sup> + 12a<sup>2</sup> + 9a<sup>2</sup>) = √(25a<sup>2</sup>) = 5a."
        },
        {
          "id": "VACT27-P10-087",
          "number": 87,
          "difficulty": 3,
          "prompt": "Số đo của <strong>góc nhị diện [A', BD, A]</strong> bằng:",
          "options": [
            "30°.",
            "45°.",
            "60°.",
            "75°."
          ],
          "answer": 2,
          "explanation": "Trong hình chữ nhật đáy ABCD, kẻ AH ⊥ BD (H ∈ BD). Vì AA' ⊥ (ABCD) ⇒ AA' ⊥ BD ⇒ BD ⊥ A'H ⇒ góc phẳng nhị diện [A', BD, A] là góc A'HA. Ta có BD = √(4a<sup>2</sup> + 12a<sup>2</sup>) = 4a ⇒ AH = (AB·AD)/BD = (2a·2a√3)/(4a) = a√3. Khi đó tan(A'HA) = AA' / AH = 3a / (a√3) = √3 ⇒ góc bằng 60°."
        }
      ]
    },
    {
      "unitId": "U10-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Cổng vòm Parabol kiến trúc",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Một cổng chào công viên có dạng đường cong <strong>parabol</strong> úp ngược đối xứng qua trục thẳng đứng Oy: bề rộng chân cổng trên mặt đất là <strong>6 m</strong> (từ x = −3 đến x = 3) và chiều cao đỉnh cổng ở chính giữa là <strong>4,5 m</strong> (gốc tọa độ O là trung điểm đoạn chân cổng trên mặt đất).</p>",
      "questions": [
        {
          "id": "VACT27-P10-088",
          "number": 88,
          "difficulty": 1,
          "prompt": "Phương trình hàm số bậc hai biểu diễn đường cong mái vòm parabol của cổng chào là:",
          "options": [
            "y = −0,5x<sup>2</sup> + 4,5.",
            "y = −x<sup>2</sup> + 4,5.",
            "y = −0,5x<sup>2</sup> + 9.",
            "y = −1,5x<sup>2</sup> + 4,5."
          ],
          "answer": 0,
          "explanation": "Parabol đỉnh (0; 4,5) có dạng y = ax<sup>2</sup> + 4,5. Đi qua chân cổng (3; 0) ⇒ 9a + 4,5 = 0 ⇒ a = −0,5 ⇒ y = −0,5x<sup>2</sup> + 4,5."
        },
        {
          "id": "VACT27-P10-089",
          "number": 89,
          "difficulty": 2,
          "prompt": "Tổng diện tích phần mặt phẳng giới hạn bởi đường cong mái vòm và mặt đất bằng:",
          "options": [
            "13,5 m<sup>2</sup>.",
            "16,0 m<sup>2</sup>.",
            "18,0 m<sup>2</sup>.",
            "27,0 m<sup>2</sup>."
          ],
          "answer": 2,
          "explanation": "S = ∫<sub>−3</sub><sup>3</sup> (4,5 − 0,5x<sup>2</sup>)dx = 2·(4,5x − x<sup>3</sup>/6)|<sub>0</sub><sup>3</sup> = 2·(13,5 − 4,5) = 18,0 m<sup>2</sup>."
        },
        {
          "id": "VACT27-P10-090",
          "number": 90,
          "difficulty": 2,
          "prompt": "Ban quản lý thiết kế lắp một khung cửa gỗ hình chữ nhật rộng <strong>2 m</strong>, cao <strong>2,5 m</strong> ở chính giữa chân cổng; toàn bộ phần diện tích còn lại của vòm cổng được lắp kính cường lực với đơn giá <strong>1,2 triệu đồng/m<sup>2</sup></strong>. Tổng chi phí lắp kính cường lực bằng:",
          "options": [
            "14,4 triệu đồng.",
            "15,6 triệu đồng.",
            "18,0 triệu đồng.",
            "21,6 triệu đồng."
          ],
          "answer": 1,
          "explanation": "Diện tích cửa gỗ = 2 × 2,5 = 5 m<sup>2</sup> (tại x = ±1 độ cao vòm là 4,0 m > 2,5 m nên cửa nằm gọn trong vòm). Diện tích kính = 18 − 5 = 13 m<sup>2</sup> ⇒ chi phí = 13 × 1,2 = 15,6 triệu đồng."
        }
      ]
    },
    {
      "unitId": "U10-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Lập lịch bảng 2×3 (6 diễn giả trong 3 ngày hội thảo)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Sáu diễn giả gồm <strong>F, G, H, K, L, M</strong> được xếp lịch trình bày trong một hội thảo kéo dài <strong>3 ngày (Ngày 1, Ngày 2, Ngày 3)</strong>; mỗi ngày có đúng 2 ca: <strong>ca Sáng</strong> và <strong>ca Chiều</strong> (mỗi diễn giả trình bày đúng 1 ca). Lịch trình phải thỏa mãn 5 điều kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>F</strong> trình bày vào một <strong>ca Sáng</strong> và diễn ra vào ngày sớm hơn ngày của <strong>G</strong>.</li><li><strong>H</strong> và <strong>K</strong> trình bày trong <strong>cùng một ngày</strong>, trong đó <strong>H</strong> ở ca Sáng và <strong>K</strong> ở ca Chiều.</li><li><strong>L</strong> trình bày vào ca Chiều của <strong>Ngày 1</strong> hoặc ca Chiều của <strong>Ngày 2</strong>.</li><li><strong>M</strong> trình bày vào <strong>Ngày 3</strong>.</li><li><strong>G</strong> không trình bày vào <strong>Ngày 2</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P10-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Hai diễn giả nào sau đây <strong>chắc chắn</strong> cùng trình bày trong <strong>Ngày 3</strong>?",
          "options": [
            "F và M.",
            "G và M.",
            "H và K.",
            "L và M."
          ],
          "answer": 1,
          "explanation": "F trình bày vào ngày sớm hơn G nên G không thể ở Ngày 1. Dữ kiện 5 loại G khỏi Ngày 2 ⇒ G chắc chắn ở Ngày 3. Kết hợp với M ở Ngày 3 (dữ kiện 4) ⇒ hai diễn giả của Ngày 3 chắc chắn là G và M."
        },
        {
          "id": "VACT27-P10-092",
          "number": 92,
          "difficulty": 2,
          "prompt": "Trong mọi lịch trình hợp lệ, diễn giả <strong>F</strong> luôn trình bày cùng ngày với ai?",
          "options": [
            "G.",
            "H.",
            "K.",
            "L."
          ],
          "answer": 3,
          "explanation": "Ngày 3 đã kín (G và M). Hai ngày đầu (Ngày 1 và Ngày 2) chứa 4 người {F, H, K, L}. Vì H và K bắt buộc chung một ngày (cặp Sáng–Chiều), nên hai người còn lại là F (Sáng) và L (Chiều) bắt buộc trình bày cùng ngày còn lại."
        },
        {
          "id": "VACT27-P10-093",
          "number": 93,
          "difficulty": 2,
          "prompt": "Nếu <strong>L</strong> trình bày vào <strong>ca Chiều Ngày 1</strong>, thì ai bắt buộc trình bày vào <strong>ca Sáng Ngày 2</strong>?",
          "options": [
            "F.",
            "G.",
            "H.",
            "K."
          ],
          "answer": 2,
          "explanation": "Khi L ở Chiều Ngày 1 ⇒ F ở Sáng Ngày 1 (vì chung ngày với L). Khi đó cặp (H – Sáng, K – Chiều) bắt buộc rơi vào Ngày 2 ⇒ ca Sáng Ngày 2 là H."
        }
      ]
    },
    {
      "unitId": "U10-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Phân nhóm 3 đội với điều kiện kéo theo",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Sáu thí sinh gồm <strong>A, B, C, D, E, F</strong> được chia vào <strong>3 đội thi: Đội Đỏ, Đội Xanh và Đội Vàng</strong> sao cho mỗi đội có đúng <strong>2 thí sinh</strong>. Việc chia đội tuân thủ 5 điều kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>A</strong> và <strong>B</strong> phải ở <strong>cùng một đội</strong>.</li><li><strong>C</strong> thuộc <strong>Đội Đỏ</strong>.</li><li><strong>D</strong> và <strong>E</strong> không được ở cùng một đội.</li><li>Nếu <strong>F</strong> thuộc <strong>Đội Xanh</strong> thì <strong>D</strong> phải thuộc <strong>Đội Vàng</strong>.</li><li><strong>E</strong> không thuộc <strong>Đội Đỏ</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P10-094",
          "number": 94,
          "difficulty": 3,
          "prompt": "Cặp đôi <strong>A và B</strong> bắt buộc phải thuộc đội nào?",
          "options": [
            "Đội Đỏ.",
            "Đội Xanh.",
            "Đội Vàng.",
            "Có thể ở Đội Xanh hoặc Đội Vàng."
          ],
          "answer": 1,
          "explanation": "Đội Đỏ đã có C nên chỉ còn 1 suất ⇒ cặp (A, B) không thể ở Đội Đỏ. Thử giả sử (A, B) ở Đội Vàng ⇒ Đội Vàng kín chỗ, 3 người {D, E, F} chia vào Đội Đỏ (1 suất) và Đội Xanh (2 suất). Vì E ≠ Đỏ và D ≠ E nên D buộc ở Đội Đỏ, còn {E, F} ở Đội Xanh ⇒ khi đó F ở Đội Xanh nhưng D không ở Đội Vàng (vi phạm điều kiện 4)! Vậy (A, B) bắt buộc thuộc Đội Xanh."
        },
        {
          "id": "VACT27-P10-095",
          "number": 95,
          "difficulty": 2,
          "prompt": "Ai là người ghép cặp cùng <strong>C</strong> trong <strong>Đội Đỏ</strong>?",
          "options": [
            "A.",
            "D.",
            "E.",
            "F."
          ],
          "answer": 1,
          "explanation": "Khi (A, B) chiếm kín Đội Xanh, còn {D, E, F} phân vào Đội Đỏ (1 suất) và Đội Vàng (2 suất). Vì E ≠ Đỏ nên E ở Đội Vàng; lại có D ≠ E nên D không thể ở Đội Vàng ⇒ D bắt buộc vào Đội Đỏ cùng C."
        },
        {
          "id": "VACT27-P10-096",
          "number": 96,
          "difficulty": 1,
          "prompt": "Hai thành viên của <strong>Đội Vàng</strong> là:",
          "options": [
            "A và B.",
            "C và D.",
            "D và F.",
            "E và F."
          ],
          "answer": 3,
          "explanation": "Phương án chia đội duy nhất thỏa mãn cả 5 điều kiện là: Đội Đỏ {C, D}, Đội Xanh {A, B} và Đội Vàng {E, F}."
        }
      ]
    },
    {
      "unitId": "U10-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Biểu đồ kết hợp Cột – Đường (SVG) về Du lịch",
      "passage": "<p class='mb-2'><strong>Dựa vào biểu đồ kết hợp dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Biết <strong>Tổng doanh thu du lịch quốc tế (tỉ USD) = [Lượng khách (triệu lượt) × Chi tiêu bình quân (USD/khách)] / 1.000</strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-white overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Biểu đồ kết hợp thể hiện Lượng khách quốc tế (triệu lượt) và Chi tiêu bình quân (USD/khách) giai đoạn 2021 – 2025</div><div class=\"p-3 sm:p-4\"><svg viewBox=\"0 0 560 252\" class=\"w-full h-auto block\" role=\"img\" aria-label=\"Biểu đồ kết hợp cột lượng khách du lịch và đường chi tiêu bình quân từ 2021 đến 2025\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"58\" y1=\"40\" x2=\"500\" y2=\"40\" /><line x1=\"58\" y1=\"100\" x2=\"500\" y2=\"100\" /><line x1=\"58\" y1=\"160\" x2=\"500\" y2=\"160\" /><line x1=\"58\" y1=\"220\" x2=\"500\" y2=\"220\" stroke=\"#94A3B8\" /></g><g fill=\"#1D4ED8\" font-size=\"10.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"end\"><text x=\"50\" y=\"44\">14</text><text x=\"50\" y=\"104\">9,3</text><text x=\"50\" y=\"164\">4,7</text><text x=\"50\" y=\"224\">0</text><text x=\"54\" y=\"24\" text-anchor=\"start\">Triệu lượt</text></g><g fill=\"#C2410C\" font-size=\"10.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"start\"><text x=\"508\" y=\"44\">1.300</text><text x=\"508\" y=\"104\">1.067</text><text x=\"508\" y=\"164\">833</text><text x=\"508\" y=\"224\">600</text><text x=\"504\" y=\"24\" text-anchor=\"end\">USD/khách</text></g><rect x=\"73\" y=\"168.6\" width=\"44\" height=\"51.4\" rx=\"4\" fill=\"#3B82F6\" fill-opacity=\"0.85\" /><text x=\"95\" y=\"184.6\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">4.0</text><text x=\"95\" y=\"238\" fill=\"#0F172A\" font-size=\"11.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">2021</text><rect x=\"163\" y=\"142.9\" width=\"44\" height=\"77.1\" rx=\"4\" fill=\"#3B82F6\" fill-opacity=\"0.85\" /><text x=\"185\" y=\"158.9\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">6.0</text><text x=\"185\" y=\"238\" fill=\"#0F172A\" font-size=\"11.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">2022</text><rect x=\"253\" y=\"117.1\" width=\"44\" height=\"102.9\" rx=\"4\" fill=\"#3B82F6\" fill-opacity=\"0.85\" /><text x=\"275\" y=\"133.1\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">8.0</text><text x=\"275\" y=\"238\" fill=\"#0F172A\" font-size=\"11.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">2023</text><rect x=\"343\" y=\"91.4\" width=\"44\" height=\"128.6\" rx=\"4\" fill=\"#3B82F6\" fill-opacity=\"0.85\" /><text x=\"365\" y=\"107.4\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">10.0</text><text x=\"365\" y=\"238\" fill=\"#0F172A\" font-size=\"11.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">2024</text><rect x=\"433\" y=\"65.7\" width=\"44\" height=\"154.3\" rx=\"4\" fill=\"#3B82F6\" fill-opacity=\"0.85\" /><text x=\"455\" y=\"81.7\" fill=\"#FFFFFF\" font-size=\"11\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">12.0</text><text x=\"455\" y=\"238\" fill=\"#0F172A\" font-size=\"11.5\" font-weight=\"600\" font-family=\"sans-serif\" text-anchor=\"middle\">2025</text><polyline fill=\"none\" stroke=\"#EA580C\" stroke-width=\"2.6\" points=\"95,168.6 185,142.9 275,130.0 365,117.1 455,91.4\" /><circle cx=\"95\" cy=\"168.6\" r=\"4.5\" fill=\"#EA580C\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" /><text x=\"95\" y=\"158.6\" fill=\"#C2410C\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">800</text><circle cx=\"185\" cy=\"142.9\" r=\"4.5\" fill=\"#EA580C\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" /><text x=\"185\" y=\"132.9\" fill=\"#C2410C\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">900</text><circle cx=\"275\" cy=\"130.0\" r=\"4.5\" fill=\"#EA580C\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" /><text x=\"275\" y=\"120.0\" fill=\"#C2410C\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">950</text><circle cx=\"365\" cy=\"117.1\" r=\"4.5\" fill=\"#EA580C\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" /><text x=\"365\" y=\"107.1\" fill=\"#C2410C\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">1000</text><circle cx=\"455\" cy=\"91.4\" r=\"4.5\" fill=\"#EA580C\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" /><text x=\"455\" y=\"81.4\" fill=\"#C2410C\" font-size=\"11.5\" font-weight=\"bold\" font-family=\"sans-serif\" text-anchor=\"middle\">1100</text></svg><div class=\"flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 mt-2 pt-2.5 border-t border-slate-100 text-xs text-slate-700 font-medium\"><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-3 h-3 rounded-sm\" style=\"background:#3B82F6\"></span>Lượng khách quốc tế (triệu lượt — Cột)</span><span class=\"inline-flex items-center gap-1.5\"><span class=\"inline-block w-4 h-1 rounded-full\" style=\"background:#EA580C\"></span>Chi tiêu bình quân (USD/khách — Đường)</span></div></div></div>",
      "questions": [
        {
          "id": "VACT27-P10-097",
          "number": 97,
          "difficulty": 1,
          "prompt": "Tổng doanh thu du lịch quốc tế trong năm <strong>2025</strong> bằng:",
          "options": [
            "10,0 tỉ USD.",
            "12,0 tỉ USD.",
            "13,2 tỉ USD.",
            "14,4 tỉ USD."
          ],
          "answer": 2,
          "explanation": "Năm 2025 có 12,0 triệu lượt khách với chi tiêu bình quân 1.100 USD/khách ⇒ tổng doanh thu = (12,0 × 1.100) / 1.000 = 13,2 tỉ USD."
        },
        {
          "id": "VACT27-P10-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "So với năm 2021, tổng doanh thu du lịch quốc tế năm 2025 đã tăng thêm bao nhiêu phần trăm (%)?",
          "options": [
            "200,0%.",
            "250,0%.",
            "312,5%.",
            "412,5%."
          ],
          "answer": 2,
          "explanation": "Tổng doanh thu năm 2021 = (4,0 × 800)/1.000 = 3,2 tỉ USD; năm 2025 = 13,2 tỉ USD. Tốc độ tăng trưởng = (13,2 − 3,2) / 3,2 × 100% = 10 / 3,2 × 100% = 312,5%."
        },
        {
          "id": "VACT27-P10-099",
          "number": 99,
          "difficulty": 2,
          "prompt": "Tốc độ tăng trưởng <strong>tổng doanh thu du lịch (%)</strong> so với năm liền trước đạt mức cao nhất vào giai đoạn nào?",
          "options": [
            "2021 – 2022.",
            "2022 – 2023.",
            "2023 – 2024.",
            "2024 – 2025."
          ],
          "answer": 0,
          "explanation": "Doanh thu các năm lần lượt là: 3,2 (2021) → 5,4 (2022) → 7,6 (2023) → 10,0 (2024) → 13,2 (2025). Tốc độ tăng từng năm: 2021–2022 tăng (5,4−3,2)/3,2 = +68,75% (cao nhất); 2022–2023: +40,7%; 2023–2024: +31,6%; 2024–2025: +32,0%."
        }
      ]
    },
    {
      "unitId": "U10-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Bảng thu nhập nhân viên (Bẫy mức lương 1 người vs quỹ lương phòng)",
      "passage": "<p class='mb-2'><strong>Dựa vào bảng số liệu dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Công ty P có 80 nhân viên làm việc tại 4 phòng ban. Biết <strong>Thu nhập hằng tháng của 1 nhân viên = Lương cơ bản + Phụ cấp (% lương cơ bản) + Thưởng cố định</strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Thống kê nhân sự, lương cơ bản, phụ cấp và thưởng cố định hằng tháng tại 4 phòng ban Công ty P</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Phòng ban</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Số nhân viên</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Lương cơ bản (tr.đ/người)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Phụ cấp (% lương CB)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Thưởng cố định (tr.đ/người)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Hành chính</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">15</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">12,0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">20%</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">1,0</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Kế toán</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">20</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">14,0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">15%</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">1,5</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Kinh doanh</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">30</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">12,5</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">20%</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">2,0</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Kỹ thuật</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">15</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">16,0</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">25%</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">1,0</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P10-100",
          "number": 100,
          "difficulty": 2,
          "prompt": "Phòng ban nào có <strong>mức thu nhập hằng tháng của một nhân viên</strong> cao nhất và mức đó bằng bao nhiêu?",
          "options": [
            "Phòng Hành chính (15,4 triệu đồng/người).",
            "Phòng Kế toán (17,6 triệu đồng/người).",
            "Phòng Kinh doanh (17,0 triệu đồng/người).",
            "Phòng Kỹ thuật (21,0 triệu đồng/người)."
          ],
          "answer": 3,
          "explanation": "Tính mức thu nhập 1 người (không nhân số nhân viên): Hành chính = 12×1,2 + 1 = 15,4; Kế toán = 14×1,15 + 1,5 = 17,6; Kinh doanh = 12,5×1,2 + 2 = 17,0; Kỹ thuật = 16×1,25 + 1 = 21,0 triệu/người (cao nhất)."
        },
        {
          "id": "VACT27-P10-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Xét về <strong>tổng quỹ thu nhập hằng tháng của cả phòng</strong> (bằng thu nhập 1 người nhân số nhân viên), phòng ban nào chiếm quỹ chi trả lớn nhất?",
          "options": [
            "Phòng Hành chính (231 triệu đồng).",
            "Phòng Kế toán (352 triệu đồng).",
            "Phòng Kinh doanh (510 triệu đồng).",
            "Phòng Kỹ thuật (315 triệu đồng)."
          ],
          "answer": 2,
          "explanation": "Quỹ thu nhập từng phòng: Hành chính = 15×15,4 = 231; Kế toán = 20×17,6 = 352; Kinh doanh = 30×17,0 = 510 (lớn nhất); Kỹ thuật = 15×21,0 = 315 triệu đồng."
        },
        {
          "id": "VACT27-P10-102",
          "number": 102,
          "difficulty": 2,
          "prompt": "Thu nhập bình quân hằng tháng tính chung cho toàn bộ <strong>80 nhân viên</strong> của Công ty P bằng:",
          "options": [
            "17,00 triệu đồng/người.",
            "17,40 triệu đồng/người.",
            "17,60 triệu đồng/người.",
            "17,75 triệu đồng/người."
          ],
          "answer": 2,
          "explanation": "Tổng quỹ thu nhập toàn công ty = 231 + 352 + 510 + 315 = 1.408 triệu đồng ⇒ bình quân chung = 1.408 / 80 = 17,60 triệu đồng/người."
        }
      ]
    },
    {
      "unitId": "U10-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Cân bằng hóa học quy trình Haber – Bosch)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Trong công nghiệp sản xuất phân đạm, khí amoniac (NH<sub>3</sub>) được tổng hợp theo <strong>quy trình Haber – Bosch</strong> bằng phản ứng thuận nghịch tỏa nhiệt:</p><p class='mb-2 font-semibold text-center'>N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g) &nbsp;&nbsp;&nbsp; Δ<sub>r</sub>H°<sub>298</sub> = −92 kJ</p><p>Ở trạng thái cân bằng hóa học tại nhiệt độ không đổi, hằng số cân bằng nồng độ được xác định bởi <strong>K<sub>C</sub> = [NH<sub>3</sub>]<sup>2</sup> / ([N<sub>2</sub>]·[H<sub>2</sub>]<sup>3</sup>)</strong>. Theo <strong>nguyên lí chuyển dịch cân bằng Le Chatelier</strong>, khi tác động vào hệ đang cân bằng (thay đổi nồng độ, áp suất, nhiệt độ), cân bằng sẽ chuyển dịch theo chiều chống lại tác động đó. Tại một nhiệt độ khảo sát T trong bình kín, khi phản ứng đạt trạng thái cân bằng, nồng độ các khí đo được là: <strong>[N<sub>2</sub>] = 0,5 M</strong>; <strong>[H<sub>2</sub>] = 1,0 M</strong> và <strong>[NH<sub>3</sub>] = 0,4 M</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P10-103",
          "number": 103,
          "difficulty": 2,
          "prompt": "Giá trị hằng số cân bằng K<sub>C</sub> của phản ứng tổng hợp NH<sub>3</sub> tại nhiệt độ T bằng:",
          "options": [
            "0,16.",
            "0,32.",
            "0,64.",
            "0,80."
          ],
          "answer": 1,
          "explanation": "Áp dụng công thức K<sub>C</sub> = [NH<sub>3</sub>]<sup>2</sup> / ([N<sub>2</sub>]·[H<sub>2</sub>]<sup>3</sup>) = (0,4)<sup>2</sup> / (0,5 × 1,0<sup>3</sup>) = 0,16 / 0,5 = 0,32."
        },
        {
          "id": "VACT27-P10-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Theo nguyên lí Le Chatelier, cặp biện pháp nào sau đây sẽ làm cân bằng trên chuyển dịch theo <strong>chiều thuận</strong> (tăng hiệu suất tạo thành NH<sub>3</sub>)?",
          "options": [
            "Tăng áp suất chung của hệ và hạ nhiệt độ.",
            "Giảm áp suất chung của hệ và tăng nhiệt độ thật cao.",
            "Rút bớt khí N<sub>2</sub> ra khỏi bình và tăng nhiệt độ.",
            "Bổ sung chất xúc tác bột sắt (Fe) để thay đổi hằng số cân bằng K<sub>C</sub>."
          ],
          "answer": 0,
          "explanation": "Chiều thuận giảm số mol khí (4 mol → 2 mol) nên TĂNG ÁP SUẤT đẩy cân bằng theo chiều thuận; đồng thời phản ứng thuận tỏa nhiệt (ΔH < 0) nên HẠ NHIỆT ĐỘ đẩy cân bằng theo chiều thuận. (Lưu ý: chất xúc tác chỉ giúp nhanh đạt cân bằng, không làm chuyển dịch cân bằng)."
        },
        {
          "id": "VACT27-P10-105",
          "number": 105,
          "difficulty": 3,
          "prompt": "Trong thực tế sản xuất công nghiệp Haber – Bosch, dù hạ nhiệt độ có lợi về mặt cân bằng nhưng nhà máy vẫn vận hành ở khoảng <strong>400–450°C có mặt xúc tác sắt</strong> chứ không hạ xuống nhiệt độ phòng (25°C) vì lí do nào?",
          "options": [
            "Vì ở nhiệt độ quá thấp, tốc độ phản ứng diễn ra quá chậm (do năng lượng liên kết ba N≡N rất bền), không đạt hiệu quả kinh tế sản xuất công nghiệp.",
            "Vì ở 25°C, khí N<sub>2</sub> và H<sub>2</sub> đều hóa rắn hoàn toàn.",
            "Vì chất xúc tác sắt làm tăng nhiệt độ tỏa ra của phản ứng lên gấp mười lần.",
            "Vì ở 450°C thì hằng số cân bằng K<sub>C</sub> lớn hơn so với ở 25°C."
          ],
          "answer": 0,
          "explanation": "Phân tử N<sub>2</sub> có liên kết ba rất bền nên ở nhiệt độ thấp tốc độ phản ứng gần như bằng 0; mức 400–450°C kèm xúc tác sắt là điểm dung hòa tối ưu giữa hiệu suất cân bằng và tốc độ sản xuất."
        }
      ]
    },
    {
      "unitId": "U10-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Sóng dừng trên dây đàn hồi hai đầu cố định)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin và hình vẽ dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Sóng dừng được hình thành do sự giao thoa giữa sóng tới và sóng phản xạ truyền ngược chiều nhau trên cùng một phương, tạo ra những điểm luôn đứng yên gọi là <strong>nút sóng</strong> và những điểm dao động với biên độ cực đại gọi là <strong>bụng sóng</strong>. Trên một sợi dây đàn hồi chiều dài <strong>l</strong> có hai đầu cố định A, B, điều kiện có sóng dừng là <strong>l = k · (λ / 2)</strong> (k = 1, 2, 3...), trong đó <strong>k</strong> là số bụng sóng, tổng số nút sóng (tính cả A và B) là <strong>k + 1</strong>, bước sóng <strong>λ = v / f</strong> và tần số âm cơ bản (ứng với k = 1 bụng sóng) là <strong>f<sub>1</sub> = v / (2l)</strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-white overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Hình ảnh sóng dừng ổn định trên sợi dây đàn hồi chiều dài l = 1,2 m có hai đầu cố định A, B</div><div class=\"p-3 sm:p-4\"><svg viewBox=\"0 0 540 165\" class=\"w-full h-auto block\" role=\"img\" aria-label=\"Sóng dừng trên dây dài 1,2 m gồm 4 bụng sóng và 5 nút sóng\"><line x1=\"50\" y1=\"85\" x2=\"490\" y2=\"85\" stroke=\"#94A3B8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\" /><polyline fill=\"none\" stroke=\"#1E3A8A\" stroke-width=\"2.5\" points=\"50.0,85.0 52.8,81.4 55.5,77.8 58.2,74.3 61.0,70.8 63.8,67.4 66.5,64.1 69.2,61.0 72.0,58.0 74.8,55.1 77.5,52.5 80.2,50.0 83.0,47.8 85.8,45.8 88.5,44.0 91.2,42.5 94.0,41.3 96.8,40.3 99.5,39.6 102.2,39.1 105.0,39.0 107.8,39.1 110.5,39.6 113.2,40.3 116.0,41.3 118.8,42.5 121.5,44.0 124.2,45.8 127.0,47.8 129.8,50.0 132.5,52.5 135.2,55.1 138.0,58.0 140.8,61.0 143.5,64.1 146.2,67.4 149.0,70.8 151.8,74.3 154.5,77.8 157.2,81.4 160.0,85.0 162.8,88.6 165.5,92.2 168.2,95.7 171.0,99.2 173.8,102.6 176.5,105.9 179.2,109.0 182.0,112.0 184.8,114.9 187.5,117.5 190.2,120.0 193.0,122.2 195.8,124.2 198.5,126.0 201.2,127.5 204.0,128.7 206.8,129.7 209.5,130.4 212.2,130.9 215.0,131.0 217.8,130.9 220.5,130.4 223.2,129.7 226.0,128.7 228.8,127.5 231.5,126.0 234.2,124.2 237.0,122.2 239.8,120.0 242.5,117.5 245.2,114.9 248.0,112.0 250.8,109.0 253.5,105.9 256.2,102.6 259.0,99.2 261.8,95.7 264.5,92.2 267.2,88.6 270.0,85.0 272.8,81.4 275.5,77.8 278.2,74.3 281.0,70.8 283.8,67.4 286.5,64.1 289.2,61.0 292.0,58.0 294.8,55.1 297.5,52.5 300.2,50.0 303.0,47.8 305.8,45.8 308.5,44.0 311.2,42.5 314.0,41.3 316.8,40.3 319.5,39.6 322.2,39.1 325.0,39.0 327.8,39.1 330.5,39.6 333.2,40.3 336.0,41.3 338.8,42.5 341.5,44.0 344.2,45.8 347.0,47.8 349.8,50.0 352.5,52.5 355.2,55.1 358.0,58.0 360.8,61.0 363.5,64.1 366.2,67.4 369.0,70.8 371.8,74.3 374.5,77.8 377.2,81.4 380.0,85.0 382.8,88.6 385.5,92.2 388.2,95.7 391.0,99.2 393.8,102.6 396.5,105.9 399.2,109.0 402.0,112.0 404.8,114.9 407.5,117.5 410.2,120.0 413.0,122.2 415.8,124.2 418.5,126.0 421.2,127.5 424.0,128.7 426.8,129.7 429.5,130.4 432.2,130.9 435.0,131.0 437.8,130.9 440.5,130.4 443.2,129.7 446.0,128.7 448.8,127.5 451.5,126.0 454.2,124.2 457.0,122.2 459.8,120.0 462.5,117.5 465.2,114.9 468.0,112.0 470.8,109.0 473.5,105.9 476.2,102.6 479.0,99.2 481.8,95.7 484.5,92.2 487.2,88.6 490.0,85.0\" /><polyline fill=\"none\" stroke=\"#3B82F6\" stroke-width=\"2\" stroke-dasharray=\"5,3\" points=\"50.0,85.0 52.8,88.6 55.5,92.2 58.2,95.7 61.0,99.2 63.8,102.6 66.5,105.9 69.2,109.0 72.0,112.0 74.8,114.9 77.5,117.5 80.2,120.0 83.0,122.2 85.8,124.2 88.5,126.0 91.2,127.5 94.0,128.7 96.8,129.7 99.5,130.4 102.2,130.9 105.0,131.0 107.8,130.9 110.5,130.4 113.2,129.7 116.0,128.7 118.8,127.5 121.5,126.0 124.2,124.2 127.0,122.2 129.8,120.0 132.5,117.5 135.2,114.9 138.0,112.0 140.8,109.0 143.5,105.9 146.2,102.6 149.0,99.2 151.8,95.7 154.5,92.2 157.2,88.6 160.0,85.0 162.8,81.4 165.5,77.8 168.2,74.3 171.0,70.8 173.8,67.4 176.5,64.1 179.2,61.0 182.0,58.0 184.8,55.1 187.5,52.5 190.2,50.0 193.0,47.8 195.8,45.8 198.5,44.0 201.2,42.5 204.0,41.3 206.8,40.3 209.5,39.6 212.2,39.1 215.0,39.0 217.8,39.1 220.5,39.6 223.2,40.3 226.0,41.3 228.8,42.5 231.5,44.0 234.2,45.8 237.0,47.8 239.8,50.0 242.5,52.5 245.2,55.1 248.0,58.0 250.8,61.0 253.5,64.1 256.2,67.4 259.0,70.8 261.8,74.3 264.5,77.8 267.2,81.4 270.0,85.0 272.8,88.6 275.5,92.2 278.2,95.7 281.0,99.2 283.8,102.6 286.5,105.9 289.2,109.0 292.0,112.0 294.8,114.9 297.5,117.5 300.2,120.0 303.0,122.2 305.8,124.2 308.5,126.0 311.2,127.5 314.0,128.7 316.8,129.7 319.5,130.4 322.2,130.9 325.0,131.0 327.8,130.9 330.5,130.4 333.2,129.7 336.0,128.7 338.8,127.5 341.5,126.0 344.2,124.2 347.0,122.2 349.8,120.0 352.5,117.5 355.2,114.9 358.0,112.0 360.8,109.0 363.5,105.9 366.2,102.6 369.0,99.2 371.8,95.7 374.5,92.2 377.2,88.6 380.0,85.0 382.8,81.4 385.5,77.8 388.2,74.3 391.0,70.8 393.8,67.4 396.5,64.1 399.2,61.0 402.0,58.0 404.8,55.1 407.5,52.5 410.2,50.0 413.0,47.8 415.8,45.8 418.5,44.0 421.2,42.5 424.0,41.3 426.8,40.3 429.5,39.6 432.2,39.1 435.0,39.0 437.8,39.1 440.5,39.6 443.2,40.3 446.0,41.3 448.8,42.5 451.5,44.0 454.2,45.8 457.0,47.8 459.8,50.0 462.5,52.5 465.2,55.1 468.0,58.0 470.8,61.0 473.5,64.1 476.2,67.4 479.0,70.8 481.8,74.3 484.5,77.8 487.2,81.4 490.0,85.0\" /><circle cx=\"50\" cy=\"85\" r=\"4.5\" fill=\"#DC2626\" /><circle cx=\"160\" cy=\"85\" r=\"4.5\" fill=\"#DC2626\" /><circle cx=\"270\" cy=\"85\" r=\"4.5\" fill=\"#DC2626\" /><circle cx=\"380\" cy=\"85\" r=\"4.5\" fill=\"#DC2626\" /><circle cx=\"490\" cy=\"85\" r=\"4.5\" fill=\"#DC2626\" /><g fill=\"#0F172A\" font-size=\"12\" font-weight=\"bold\" font-family=\"sans-serif\"><text x=\"42\" y=\"89\" text-anchor=\"end\">A</text><text x=\"498\" y=\"89\" text-anchor=\"start\">B</text><text x=\"270\" y=\"152\" text-anchor=\"middle\" fill=\"#334155\">Chiều dài dây l = 1,2 m (tần số f = 50 Hz)</text></g><g stroke=\"#64748B\" stroke-width=\"1.2\"><line x1=\"50\" y1=\"138\" x2=\"490\" y2=\"138\" /><line x1=\"50\" y1=\"132\" x2=\"50\" y2=\"144\" /><line x1=\"490\" y1=\"132\" x2=\"490\" y2=\"144\" /></g></svg></div></div>",
      "questions": [
        {
          "id": "VACT27-P10-106",
          "number": 106,
          "difficulty": 1,
          "prompt": "Quan sát hình ảnh sóng dừng trên dây AB dài l = 1,2 m, số <strong>nút sóng</strong> (kể cả hai đầu A, B) và <strong>bước sóng λ</strong> lần lượt là:",
          "options": [
            "4 nút sóng và λ = 0,30 m.",
            "5 nút sóng và λ = 0,60 m.",
            "5 nút sóng và λ = 0,30 m.",
            "4 nút sóng và λ = 0,60 m."
          ],
          "answer": 1,
          "explanation": "Đếm trên hình có k = 4 bụng sóng ⇒ số nút sóng = 4 + 1 = 5 nút sóng. Từ l = k·(λ/2) ⇔ 1,2 = 4·(λ/2) ⇒ λ = 0,60 m."
        },
        {
          "id": "VACT27-P10-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Biết tần số dao động kích thích trên dây là <strong>f = 50 Hz</strong>. Tốc độ truyền sóng v trên sợi dây đàn hồi bằng:",
          "options": [
            "15 m/s.",
            "24 m/s.",
            "30 m/s.",
            "60 m/s."
          ],
          "answer": 2,
          "explanation": "Tốc độ truyền sóng v = λ · f = 0,60 × 50 = 30 m/s."
        },
        {
          "id": "VACT27-P10-108",
          "number": 108,
          "difficulty": 2,
          "prompt": "Giữ nguyên lực căng và chiều dài dây l = 1,2 m (nên tốc độ truyền sóng v không đổi). Tần số <strong>nhỏ nhất f<sub>1</sub></strong> (họa âm bậc 1) để trên dây vẫn hình thành sóng dừng bằng:",
          "options": [
            "10,0 Hz.",
            "12,5 Hz.",
            "25,0 Hz.",
            "50,0 Hz."
          ],
          "answer": 1,
          "explanation": "Tần số cơ bản ứng với k = 1 bụng sóng: f<sub>1</sub> = v / (2l) = 30 / (2 × 1,2) = 12,5 Hz (cũng bằng f / 4 = 50 / 4 = 12,5 Hz)."
        }
      ]
    },
    {
      "unitId": "U10-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Quang hợp ở thực vật C3, C4 và CAM)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Trong pha tối quang hợp, thực vật bậc cao tiến hóa ba con đường cố định khí CO<sub>2</sub> thích nghi với các điều kiện khí hậu khác nhau: <strong>thực vật C<sub>3</sub></strong> (lúa, lúa mì, đậu tương — sống ở vùng ôn đới và nhiệt đới ẩm), <strong>thực vật C<sub>4</sub></strong> (ngô, mía, cao lương — sống ở vùng nhiệt đới nắng nóng, cường độ sáng mạnh) và <strong>thực vật CAM</strong> (xương rồng, dứa, thanh long — sống ở vùng khô hạn, hoang mạc).</p><p>Ở thực vật C<sub>3</sub>, khi trời quá nắng nóng, khí khổng khép lại làm nồng độ CO<sub>2</sub> trong lá giảm và O<sub>2</sub> tăng, dẫn đến hiện tượng <strong>hô hấp sáng</strong> gây tiêu hao 20–50% sản phẩm quang hợp. Ngược lại, thực vật C<sub>4</sub> tách biệt hai giai đoạn cố định CO<sub>2</sub> <strong>về mặt không gian</strong> (cố định sơ cấp bằng enzim PEP-cacboxylaza ở tế bào mô giậu rồi chuyển sang chu trình Calvin ở tế bào bao bó mạch), giúp không xảy ra hô hấp sáng, sử dụng nước tiết kiệm và đạt năng suất sinh học rất cao. Riêng thực vật CAM tách biệt hai giai đoạn <strong>về mặt thời gian</strong>: mở khí khổng vào <strong>ban đêm</strong> mát mẻ để hút CO<sub>2</sub> dự trữ dưới dạng axit malic, rồi đóng chặt khí khổng vào <strong>ban ngày</strong> để chống mất nước trong khi vẫn tiến hành chu trình Calvin nhờ nguồn ánh sáng ban ngày.</p>",
      "questions": [
        {
          "id": "VACT27-P10-109",
          "number": 109,
          "difficulty": 1,
          "prompt": "Nhóm cây trồng nào sau đây gồm toàn các loài thuộc nhóm <strong>thực vật C<sub>4</sub></strong> có năng suất sinh học cao ở vùng nhiệt đới nắng nóng?",
          "options": [
            "Ngô, mía, cao lương.",
            "Lúa nước, đậu tương, lúa mì.",
            "Xương rồng, dứa, thanh long.",
            "Rêu, dương xỉ, tảo lục."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu trực tiếp: ngô, mía, cao lương là các đại diện tiêu biểu của thực vật C<sub>4</sub>."
        },
        {
          "id": "VACT27-P10-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Điểm khác biệt cốt lõi về <strong>cơ chế thích nghi</strong> giữa thực vật <strong>C<sub>4</sub></strong> và thực vật <strong>CAM</strong> là gì?",
          "options": [
            "Thực vật C<sub>4</sub> tách biệt hai giai đoạn cố định CO<sub>2</sub> về mặt không gian (hai loại tế bào khác nhau); còn thực vật CAM tách biệt về mặt thời gian (hút CO<sub>2</sub> ban đêm, chạy chu trình Calvin ban ngày).",
            "Thực vật C<sub>4</sub> chỉ quang hợp vào ban đêm; còn thực vật CAM chỉ quang hợp dưới nước.",
            "Thực vật C<sub>4</sub> có hô hấp sáng rất mạnh; còn thực vật CAM không cần ánh sáng Mặt Trời.",
            "Thực vật C<sub>4</sub> không có chu trình Calvin; còn thực vật CAM không sử dụng khí CO<sub>2</sub>."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 đối chiếu rõ: C<sub>4</sub> phân tách theo không gian (tế bào mô giậu → tế bào bao bó mạch), còn CAM phân tách theo thời gian (đêm mở khí khổng lấy CO<sub>2</sub>, ngày đóng khí khổng chạy chu trình Calvin)."
        },
        {
          "id": "VACT27-P10-111",
          "number": 111,
          "difficulty": 2,
          "prompt": "Tập tính <strong>đóng chặt khí khổng vào ban ngày và chỉ mở vào ban đêm</strong> của cây thanh long, xương rồng (thực vật CAM) đem lại lợi ích sinh tồn quyết định nào?",
          "options": [
            "Hạn chế tối đa sự thoát hơi nước trong điều kiện ban ngày khô nóng gay gắt mà vẫn bảo đảm nguồn CO<sub>2</sub> dự trữ cho quang hợp.",
            "Giúp lá cây hấp thụ nhiều khí oxi hơn vào ban đêm để tăng hô hấp sáng.",
            "Làm tăng tốc độ sinh trưởng của thực vật CAM vượt xa mọi loài thực vật C<sub>4</sub>.",
            "Ngăn cản hoàn toàn ánh sáng Mặt Trời chiếu vào tế bào diệp lục ban ngày."
          ],
          "answer": 0,
          "explanation": "Ở môi trường khô hạn, mở khí khổng ban ngày sẽ làm cây mất nước nhanh chóng và chết héo; cơ chế mở đêm – đóng ngày giúp thực vật CAM giữ nước tối đa trong khi vẫn hoàn thành quang hợp."
        }
      ]
    },
    {
      "unitId": "U10-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Cơ cấu dân số vàng & Nguồn lao động Việt Nam)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Với quy mô vượt mốc <strong>100 triệu dân</strong> (đứng thứ 3 Đông Nam Á và thứ 15 thế giới), Việt Nam đang trải qua thời kỳ <strong>“cơ cấu dân số vàng”</strong> (bắt đầu từ khoảng năm 2007 và dự kiến kéo dài đến cuối thập niên 2030), khi số người trong độ tuổi lao động (15–64 tuổi) cao gấp đôi số người trong độ tuổi phụ thuộc (trẻ em dưới 15 tuổi và người già từ 65 tuổi trở lên). Nguồn lao động dồi dào, cần cù, có khả năng tiếp thu nhanh khoa học – công nghệ chính là động lực quan trọng giúp Việt Nam thu hút mạnh mẽ vốn đầu tư nước ngoài (FDI) và trở thành mắt xích lớn trong chuỗi sản xuất toàn cầu.</p><p>Tuy nhiên, chất lượng nguồn nhân lực nước ta vẫn còn những hạn chế cần sớm khắc phục: tỷ lệ lao động đã qua đào tạo có bằng cấp, chứng chỉ còn thấp (khoảng gần 30%), phân bố lao động chưa đều giữa đô thị và nông thôn, và năng suất lao động xã hội còn khoảng cách đáng kể so với nhiều nước trong khu vực như Singapore, Malaysia hay Thái Lan. Trong bối cảnh Việt Nam đồng thời đang tiến nhanh tới ngưỡng <strong>già hóa dân số</strong>, việc tận dụng tốt giai đoạn cuối của “cơ cấu dân số vàng” đòi hỏi đột phá mạnh mẽ trong giáo dục nghề nghiệp, kỹ năng số và nâng cao năng suất lao động để tránh rơi vào “bẫy thu nhập trung bình” trước khi dân số bước sang giai đoạn già.</p>",
      "questions": [
        {
          "id": "VACT27-P10-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Theo đoạn 1, một quốc gia được coi là đang ở thời kỳ <strong>“cơ cấu dân số vàng”</strong> khi đạt tiêu chí nhân khẩu học nào?",
          "options": [
            "Số người trong độ tuổi lao động (15–64 tuổi) cao gấp đôi trở lên so với tổng số người trong độ tuổi phụ thuộc (dưới 15 và từ 65 tuổi trở lên).",
            "Số người trên 65 tuổi chiếm hơn 50% tổng dân số toàn quốc.",
            "Tỷ lệ sinh hằng năm liên tục tăng gấp đôi qua mỗi thập kỷ.",
            "Toàn bộ dân số đều sinh sống tập trung tại các thành phố lớn."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 định nghĩa trực tiếp 'cơ cấu dân số vàng': nhóm tuổi lao động (15–64) cao gấp đôi nhóm phụ thuộc (<15 và ≥65 tuổi), tạo nguồn cung lao động dồi dào nhất trong lịch sử phát triển."
        },
        {
          "id": "VACT27-P10-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Theo đoạn 2, đâu là một trong những hạn chế cốt lõi hiện nay của nguồn lao động Việt Nam cần sớm khắc phục?",
          "options": [
            "Thiếu hụt tuyệt đối số lượng người trẻ trong độ tuổi 15–64.",
            "Tỷ lệ lao động qua đào tạo có bằng cấp, chứng chỉ còn thấp (~gần 30%), phân bố chưa đều và năng suất lao động còn thấp hơn nhiều nước trong khu vực.",
            "Người lao động hoàn toàn không có khả năng tiếp thu khoa học – công nghệ mới.",
            "Tất cả lao động đều tập trung ở các ngành công nghệ cao, không có lao động công nghiệp."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 chỉ rõ 3 hạn chế: tỷ lệ qua đào tạo có bằng cấp chứng chỉ còn thấp (~30%), phân bố không đều giữa thành thị – nông thôn, và năng suất lao động còn thấp hơn nhiều nước ASEAN."
        },
        {
          "id": "VACT27-P10-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Giải pháp mang tính chiến lược để Việt Nam tận dụng chặng cuối của “cơ cấu dân số vàng” và tránh rơi vào “bẫy thu nhập trung bình” trước khi già hóa là gì?",
          "options": [
            "Đẩy mạnh đột phá giáo dục nghề nghiệp, nâng cao kỹ năng số và tăng năng suất lao động xã hội.",
            "Ngừng thu hút vốn FDI để duy trì mô hình sản xuất nông nghiệp thủ công.",
            "Hạn chế đào tạo bậc đại học và cao đẳng nghề trên phạm vi toàn quốc.",
            "Chờ đến sau khi kết thúc giai đoạn dân số già mới đầu tư cho khoa học công nghệ."
          ],
          "answer": 0,
          "explanation": "Câu cuối đoạn 2 nhấn mạnh yêu cầu sống còn: đột phá giáo dục nghề nghiệp, kỹ năng số và năng suất lao động để 'giàu trước khi già', vượt bẫy thu nhập trung bình."
        }
      ]
    },
    {
      "unitId": "U10-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Hiệp hội ASEAN & Cộng đồng ASEAN)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Ngày <strong>8/8/1967</strong>, tại Băng Cốc (Thái Lan), năm quốc gia Đông Nam Á gồm <strong>Inđônêxia, Malaixia, Philíppin, Xingapo và Thái Lan</strong> đã ký Tuyên bố Băng Cốc thành lập <strong>Hiệp hội các quốc gia Đông Nam Á (ASEAN)</strong> với mục tiêu thúc đẩy hợp tác kinh tế, văn hóa và duy trì hòa bình, ổn định khu vực. Sau khi Chiến tranh lạnh kết thúc và vấn đề Campuchia được giải quyết, ASEAN bước vào giai đoạn mở rộng thành viên mạnh mẽ: kết nạp Brunây (1984), <strong>Việt Nam (28/7/1995)</strong>, Lào và Mianma (1997), Campuchia (1999) — hiện thực hóa ý tưởng ASEAN-10 bao trùm hầu khắp khu vực (và tiếp tục mở rộng kết nạp Đông Ti-mo trở thành thành viên thứ 11).</p><p>Một cột mốc hội nhập sâu rộng hơn được xác lập vào ngày <strong>31/12/2015</strong> khi <strong>Cộng đồng ASEAN</strong> chính thức ra đời, vận hành trên <strong>ba trụ cột</strong> liên kết chặt chẽ: <strong>Cộng đồng Chính trị – An ninh (APSC)</strong>, <strong>Cộng đồng Kinh tế (AEC)</strong> và <strong>Cộng đồng Văn hóa – Xã hội (ASCC)</strong>. Với tư cách thành viên tích cực, có trách nhiệm từ năm 1995, Việt Nam đã nhiều lần đảm nhiệm thành công vai trò Chủ tịch luân phiên ASEAN (1998, 2010, 2020), đóng góp quan trọng vào việc duy trì đoàn kết nội khối và vai trò trung tâm của ASEAN tại châu Á – Thái Bình Dương.</p>",
      "questions": [
        {
          "id": "VACT27-P10-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Năm quốc gia sáng lập Hiệp hội các quốc gia Đông Nam Á (ASEAN) tại Băng Cốc ngày 8/8/1967 là:",
          "options": [
            "Inđônêxia, Malaixia, Philíppin, Xingapo và Thái Lan.",
            "Việt Nam, Lào, Campuchia, Thái Lan và Mianma.",
            "Inđônêxia, Brunây, Việt Nam, Xingapo và Thái Lan.",
            "Thái Lan, Philíppin, Nhật Bản, Hàn Quốc và Xingapo."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu rõ 5 nước sáng lập ký Tuyên bố Băng Cốc (8/8/1967): Inđônêxia, Malaixia, Philíppin, Xingapo và Thái Lan."
        },
        {
          "id": "VACT27-P10-116",
          "number": 116,
          "difficulty": 1,
          "prompt": "Ba trụ cột chính thức cấu thành <strong>Cộng đồng ASEAN</strong> (ra đời ngày 31/12/2015) là:",
          "options": [
            "Cộng đồng Quân sự, Cộng đồng Tiền tệ chung và Cộng đồng Vũ trụ.",
            "Cộng đồng Chính trị – An ninh (APSC), Cộng đồng Kinh tế (AEC) và Cộng đồng Văn hóa – Xã hội (ASCC).",
            "Cộng đồng Nông nghiệp, Cộng đồng Công nghiệp nặng và Cộng đồng Du lịch.",
            "Cộng đồng Pháp luật, Cộng đồng Giáo dục và Cộng đồng Năng lượng."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 liệt kê đúng 3 trụ cột của Cộng đồng ASEAN: Chính trị – An ninh (APSC), Kinh tế (AEC) và Văn hóa – Xã hội (ASCC)."
        },
        {
          "id": "VACT27-P10-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Bối cảnh quốc tế và khu vực thuận lợi trực tiếp thúc đẩy quá trình mở rộng ASEAN từ 6 nước lên 10 nước trong thập niên 1990 là gì?",
          "options": [
            "Chiến tranh lạnh kết thúc và vấn đề Campuchia được giải quyết bằng biện pháp hòa bình, tạo môi trường đối thoại và hợp tác rộng mở trong khu vực.",
            "Chiến tranh thế giới thứ hai vừa chấm dứt vào năm 1945.",
            "Tất cả các nước Đông Nam Á quyết định sử dụng chung một đồng tiền duy nhất từ năm 1995.",
            "Tổ chức Liên Hợp Quốc giải thể nên các nước Đông Nam Á phải lập liên minh thay thế."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu trực tiếp: sau khi Chiến tranh lạnh kết thúc và vấn đề Campuchia được giải quyết (Hiệp định Pa-ri 1991), ASEAN nhanh chóng kết nạp Việt Nam (1995), Lào – Mianma (1997) và Campuchia (1999)."
        }
      ]
    },
    {
      "unitId": "U10-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Hội nhập kinh tế, Cán cân thương mại & Tỷ giá)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Trong hội nhập kinh tế quốc tế, <strong>cán cân thương mại</strong> của một quốc gia trong một năm bằng <strong>Kim ngạch xuất khẩu trừ đi Kim ngạch nhập khẩu</strong>: nếu xuất khẩu lớn hơn nhập khẩu gọi là <strong>xuất siêu (thặng dư thương mại)</strong>; ngược lại nếu nhập khẩu lớn hơn xuất khẩu gọi là <strong>nhập siêu (thâm hụt thương mại)</strong>. Để mở rộng thị trường xuất khẩu, các quốc gia thường ký kết các <strong>Hiệp định thương mại tự do (FTA)</strong> nhằm cắt giảm hoặc xóa bỏ thuế quan nhập khẩu cho hàng hóa đạt quy tắc xuất xứ từ nước đối tác.</p><p>Bên cạnh thuế quan, biến động <strong>tỷ giá hối đoái</strong> cũng tác động mạnh hai chiều đến doanh nghiệp xuất nhập khẩu: khi đồng nội tệ (VND) <strong>giảm giá</strong> so với ngoại tệ (ví dụ tỷ giá tăng từ 24.000 lên 25.500 VND/USD), hàng hóa Việt Nam bán ra nước ngoài tính bằng USD trở nên rẻ hơn và tăng sức cạnh tranh (có lợi cho doanh nghiệp <em>xuất khẩu</em> thuần túy sử dụng nguyên liệu trong nước), nhưng ngược lại làm tăng chi phí tính bằng VND đối với các doanh nghiệp phụ thuộc vào việc <em>nhập khẩu</em> máy móc, nhiên liệu và nguyên liệu đầu vào từ nước ngoài.</p>",
      "questions": [
        {
          "id": "VACT27-P10-118",
          "number": 118,
          "difficulty": 1,
          "prompt": "Giả sử trong năm 2025, quốc gia Z đạt kim ngạch xuất khẩu <strong>410 tỉ USD</strong> và kim ngạch nhập khẩu <strong>385 tỉ USD</strong>. Cán cân thương mại của quốc gia Z năm 2025 ở trạng thái nào?",
          "options": [
            "Xuất siêu (thặng dư thương mại) 25 tỉ USD.",
            "Nhập siêu (thâm hụt thương mại) 25 tỉ USD.",
            "Cán cân thương mại cân bằng bằng 0.",
            "Xuất siêu 795 tỉ USD."
          ],
          "answer": 0,
          "explanation": "Cán cân thương mại = Xuất khẩu − Nhập khẩu = 410 − 385 = +25 tỉ USD (> 0) ⇒ trạng thái xuất siêu (thặng dư thương mại) 25 tỉ USD."
        },
        {
          "id": "VACT27-P10-119",
          "number": 119,
          "difficulty": 2,
          "prompt": "Theo đoạn 2, khi tỷ giá hối đoái tăng từ <strong>24.000 lên 25.500 VND/USD</strong> (tức đồng VND giảm giá so với đồng USD), nhóm doanh nghiệp nào dưới đây thường <strong>hưởng lợi trực tiếp nhất</strong>?",
          "options": [
            "Doanh nghiệp xuất khẩu nông sản, thủy sản thu về ngoại tệ USD và sử dụng chủ yếu nguyên liệu, nhân công trong nước.",
            "Doanh nghiệp chuyên nhập khẩu máy móc thiết bị bằng USD để bán lại trong thị trường nội địa thu tiền VND.",
            "Doanh nghiệp đang có khoản vay nợ lớn bằng đồng USD nhưng toàn bộ doanh thu đều bằng VND.",
            "Cả doanh nghiệp xuất khẩu lẫn nhập khẩu đều chịu thiệt hại hoàn toàn giống nhau."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 chỉ rõ: đồng nội tệ giảm giá giúp hàng xuất khẩu cạnh tranh hơn và mỗi USD thu về đổi được nhiều VND hơn → có lợi trực tiếp cho doanh nghiệp xuất khẩu dùng nguyên liệu nội địa, ngược lại gây áp lực chi phí cho doanh nghiệp nhập khẩu hoặc vay nợ USD."
        },
        {
          "id": "VACT27-P10-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Để hàng hóa của một doanh nghiệp Việt Nam được hưởng ưu đãi cắt giảm thuế quan khi xuất khẩu sang thị trường đối tác trong một <strong>Hiệp định thương mại tự do (FTA)</strong>, điều kiện pháp lý bắt buộc hàng hóa đó phải đáp ứng là gì?",
          "options": [
            "Đáp ứng đúng quy tắc xuất xứ (chứng minh tỷ lệ giá trị/nguyên liệu sản xuất theo cam kết FTA) và các tiêu chuẩn kỹ thuật của thị trường đối tác.",
            "Chỉ cần vận chuyển hàng hóa qua cảng biển quốc tế mà không cần chứng nhận xuất xứ.",
            "Bắt buộc phải bán với giá cao gấp đôi mức giá trung bình trên thị trường quốc tế.",
            "Chỉ áp dụng duy nhất đối với các tập đoàn có 100% vốn nhà nước."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu trực tiếp: ưu đãi cắt giảm/xóa bỏ thuế quan trong FTA chỉ dành cho hàng hóa đạt 'quy tắc xuất xứ' từ nước đối tác (tránh tình trạng gian lận xuất xứ trung chuyển)."
        }
      ]
    }
  ]
};

  global.VACT_QUESTION_PACKS = global.VACT_QUESTION_PACKS || [];
  if (!global.VACT_QUESTION_PACKS.some(function (p) { return p && p.packId === PACK_10.packId; })) {
    global.VACT_QUESTION_PACKS.push(PACK_10);
  }
  global.VACT_QUESTION_PACK_10 = PACK_10;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PACK_10;
  }
})(typeof window !== "undefined" ? window : globalThis);
