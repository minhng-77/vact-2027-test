/*
 * V-ACT 2027 — Full 120-Question Verified Pack 14 (Unit + Slot Architecture)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 60 Ngôn ngữ (30 Việt + 30 Anh), 30 Toán, 30 Tư duy khoa học (12 Logic/Số liệu + 18 Suy luận KH).
 * Toàn bộ 120 câu biên soạn mới hoàn toàn, đã kiểm định toán học, logic vét cạn, số liệu, đồ thị SVG và cân bằng thẻ HTML bằng Python.
 * Gắn sẵn meta.releasedAt để bảo toàn đề miễn phí chu kỳ 10 ngày đang chạy; tự động đăng ký vào window.VACT_QUESTION_PACKS và hỗ trợ module.exports.
 */
(function (global) {
  "use strict";

  const PACK_DATA = {
  "packId": "pack-14",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank (Full 120-Question Set 14)",
    "packId": "pack-14",
    "packOrder": 14,
    "releasedAt": "2026-12-01T13:00:00+07:00",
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
      "level1_nhanBiet": 20,
      "level2_thongHieu": 82,
      "level3_vanDung": 16,
      "level4_vanDungCao": 2
    },
    "hasSvgCharts": true,
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "P14-U-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Truyện cổ tích",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-001",
          "number": 1,
          "difficulty": 1,
          "prompt": "Trong truyện cổ tích thần kì <em>Tấm Cám</em>, chuỗi chi tiết cô Tấm liên tiếp hóa thân từ chim vàng anh, cây xoan đào, khung cửi đến quả thị để trở về làm người mang ý nghĩa biểu tượng sâu sắc nhất là gì?",
          "options": [
            "Lý giải nguồn gốc tự nhiên của các loài chim và cây ăn quả ở làng quê Việt Nam.",
            "Khẳng định sức sống mãnh liệt, tinh thần kiên cường không chịu khuất phục trước cái ác và khát vọng công bằng của nhân dân lao động.",
            "Thể hiện thái độ cam chịu, buông xuôi trước số phận nghiệt ngã của người con gái xưa.",
            "Ca ngợi cuộc sống nhàn nhã, sung túc chốn cung đình của tầng lớp quý tộc phong kiến."
          ],
          "answer": 1,
          "explanation": "Những lần hóa thân liên tiếp thể hiện sự chuyển biến từ thụ động sang chủ động đấu tranh bảo vệ hạnh phúc, qua đó kết tinh ước mơ ngàn đời của nhân dân: cái thiện luôn có sức sống bất diệt và cuối cùng sẽ chiến thắng cái ác."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Ca dao nghĩa tình",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Đọc bài ca dao sau:<br><em>“Tay bưng chén muối đĩa gừng,<br>Gừng cay muối mặn xin đừng quên nhau.”</em><br>Hình ảnh <strong>“gừng cay muối mặn”</strong> trong câu ca dao trên biểu trưng cho điều gì?",
          "options": [
            "Kinh nghiệm bảo quản thực phẩm truyền thống của cư dân nông nghiệp vùng đồng bằng.",
            "Những bất hòa, mâu thuẫn gay gắt không thể hóa giải giữa vợ và chồng.",
            "Tình nghĩa thủy chung, sâu nặng và gắn bó bền chặt dù phải cùng nhau trải qua nhiều gian khó, thử thách.",
            "Sự giàu sang, sung túc về vật chất trong bữa cơm của các gia đình quyền quý xưa."
          ],
          "answer": 2,
          "explanation": "Vị mặn bền lâu của muối và vị cay nồng của gừng là ẩn dụ dân gian giàu sức gợi cho tình cảm chân thành, đậm đà, trải qua năm tháng gian truân vẫn sắt son không đổi thay."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Văn chính luận thời Trần",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Trong <em>Hịch tướng sĩ</em> của Trần Quốc Tuấn, đoạn văn: <em>“Ta thường tới bữa quên ăn, nửa đêm vỗ gối; ruột đau như cắt, nước mắt đầm đìa; chỉ căm tức chưa xả thịt lột da, nuốt gan uống máu quân thù”</em> thể hiện nổi bật nhất điều gì?",
          "options": [
            "Tâm trạng oán trách các tướng sĩ vì không đóng góp đủ lương thực cho triều đình.",
            "Sự lo lắng tuyệt vọng của Trần Quốc Tuấn trước tương quan lực lượng chênh lệch với quân thù.",
            "Lối viết lạnh lùng, khách quan thuần túy không bộc lộ cảm xúc cá nhân của thể hịch.",
            "Lòng yêu nước nồng nàn, nỗi đau xót trước họa ngoại xâm và ý chí quyết tâm tiêu diệt giặc Mông – Nguyên của vị chủ soái."
          ],
          "answer": 3,
          "explanation": "Bằng loạt hình ảnh đặc tả chân thực ('quên ăn', 'vỗ gối', 'ruột đau như cắt', 'nước mắt đầm đìa') và ngôn từ mạnh mẽ, Trần Quốc Tuấn bày tỏ trực tiếp lòng căm thù giặc sâu sắc để lay động, thức tỉnh tinh thần chiến đấu của tướng sĩ."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thơ Nôm Hồ Xuân Hương",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-004",
          "number": 4,
          "difficulty": 2,
          "prompt": "Đọc hai câu luận trong bài thơ <em>Tự tình</em> (bài II) của Hồ Xuân Hương:<br><em>“Xiên ngang mặt đất, rêu từng đám,<br>Đâm toạc chân mây, đá mấy hòn.”</em><br>Việc sử dụng các động từ mạnh <em>“xiên ngang”</em>, <em>“đâm toạc”</em> kết hợp nghệ thuật đảo ngữ làm nổi bật điều gì?",
          "options": [
            "Sự tàn phá khủng khiếp của thiên tai đối với đời sống nông dân.",
            "Tâm trạng thanh thản, bình yên khi nhà thơ tìm thấy sự an ủi nơi cảnh vật.",
            "Cảnh sắc thiên nhiên êm đềm, thơ mộng lúc bình minh trên vùng đồng bằng Bắc Bộ.",
            "Sự phẫn uất, bản lĩnh ngang tàng và khát vọng phản kháng mạnh mẽ trước số phận bất công của người phụ nữ."
          ],
          "answer": 3,
          "explanation": "Thiên nhiên như mang chính cá tính của Hồ Xuân Hương: dù nhỏ bé như rêu hay góc cạnh như đá vẫn bướng bỉnh 'xiên ngang', 'đâm toạc', gửi gắm nỗi uất ức và sức phản kháng mãnh liệt của thân phận người phụ nữ xưa."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Truyện Kiều",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Trong đoạn trích <em>Trao duyên</em> (<em>Truyện Kiều</em> — Nguyễn Du), hai câu mở đầu:<br><em>“Cậy em em có chịu lời,<br>Ngồi lên cho chị lạy rồi sẽ thưa.”</em><br>Sự tinh tế của Nguyễn Du khi chọn dùng từ <strong>“cậy”</strong> (thay vì “nhờ”) và <strong>“chịu”</strong> (thay vì “nhận”) nhằm diễn tả sắc thái nào?",
          "options": [
            "Thể hiện thái độ ra lệnh hách dịch của người chị đối với người em gái trong gia đình.",
            "Cho thấy Thúy Kiều hoàn toàn thanh thản, nhẹ nhõm khi trao lại mối tình đầu cho em.",
            "Tạo không khí vui tươi, trang trọng của một nghi lễ cưới hỏi truyền thống.",
            "Vừa gửi gắm niềm tin tha thiết, vừa đặt Thúy Vân vào tình thế nài ép đầy thương cảm khiến em khó lòng từ chối."
          ],
          "answer": 3,
          "explanation": "'Cậy' hàm chứa cả sự tin tưởng tuyệt đối lẫn lời cầu khẩn tha thiết; 'chịu' mang sắc thái chấp nhận một việc có phần thiệt thòi, bất đắc dĩ. Cặp từ cho thấy sự khôn khéo, trân trọng và nỗi đau giằng xé của Kiều."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Hát nói Nguyễn Công Trứ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Trong <em>Bài ca ngất ngưởng</em> của Nguyễn Công Trứ, thái độ sống <strong>“ngất ngưởng”</strong> của tác giả được hiểu đúng nhất là gì?",
          "options": [
            "Lối sống buông thả, chán đời của kẻ thất bại trên con đường khoa cử.",
            "Sự tuân phục tuyệt đối mọi lễ giáo hà khắc của chốn quan trường phong kiến.",
            "Bản lĩnh cá nhân tự ý thức sâu sắc về tài năng, công danh và dám sống phóng khoáng, vượt lên khuôn phép gò bó tầm thường.",
            "Thái độ ngạo mạn, vô trách nhiệm, hoàn toàn quay lưng lại với bổn phận giúp nước cứu dân."
          ],
          "answer": 2,
          "explanation": "Cái 'ngất ngưởng' của Nguyễn Công Trứ dựa trên nền tảng thực tài và công trạng hiển hách ('Đô môn giải tổ chi niên'), từ đó sống tự do, chân thực với bản ngã mà không bị danh lợi trói buộc."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn 1930-1945",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Lão Hạc</em> của Nam Cao, việc Lão Hạc thà tự tìm đến cái chết dữ dội bằng bả chó chứ nhất quyết không đụng vào mảnh vườn và số tiền dành dụm cho con trai thể hiện vẻ đẹp cốt lõi nào của nhân vật?",
          "options": [
            "Sự thiếu tin tưởng vào tình làng nghĩa xóm của ông giáo và binh Tư.",
            "Tính cách bảo thủ, keo kiệt đến mức không chịu chi tiêu cho bản thân dù còn nhiều tài sản.",
            "Tâm lý tuyệt vọng vì không thể tìm được công việc làm thuê ở làng quê.",
            "Lòng tự trọng cao cả, nhân cách trong sạch và tình phụ tử hy sinh thầm lặng đến tận cuối đời."
          ],
          "answer": 3,
          "explanation": "Lão Hạc chấp nhận hy sinh thân mình để giữ trọn mảnh vườn cho con, giữ trọn danh dự không muốn làm phiền hàng xóm và tự trừng phạt mình vì nỗi day dứt khi phải bán cậu Vàng — sáng ngời phẩm giá người nông dân nghèo."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Phong trào Thơ Mới",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-008",
          "number": 8,
          "difficulty": 2,
          "prompt": "Trong bài thơ <em>Nhớ rừng</em> của Thế Lữ, việc mượn lời con hổ bị giam cầm trong cũi sắt ở vườn bách thú nhớ về chốn đại ngàn xưa nhằm gửi gắm tâm sự nào của người dân Việt Nam đầu thế kỷ XX?",
          "options": [
            "Sự chấp nhận cuộc sống an nhàn, không cần phải săn mồi nơi rừng sâu.",
            "Nỗi chán ghét thực tại tù túng, giả dối và niềm khao khát tự do mãnh liệt, ẩn chứa tâm sự yêu nước thầm kín.",
            "Lời kêu gọi đóng cửa toàn bộ các vườn thú công cộng để bảo vệ động vật hoang dã.",
            "Niềm tự hào về vẻ đẹp nhân tạo, ngăn nắp của cảnh quan đô thị thời thuộc địa."
          ],
          "answer": 1,
          "explanation": "Hình tượng con hổ bị cầm tù mang nỗi uất ức của người dân mất nước phải sống trong thực tại tù túng, tầm thường; nỗi nhớ 'thời oanh liệt' là khát vọng tự do và lòng yêu nước kín đáo của thế hệ Thơ Mới."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Trường ca kháng chiến",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-009",
          "number": 9,
          "difficulty": 2,
          "prompt": "Tư tưởng cốt lõi mang tính phát hiện mới mẻ của nhà thơ Nguyễn Khoa Điềm trong đoạn trích <em>Đất Nước</em> (trích trường ca <em>Mặt đường khát vọng</em>) là gì?",
          "options": [
            "Đất Nước chỉ xuất hiện trong những tác phẩm văn học viết bằng chữ Hán thời trung đại.",
            "Đất Nước không chỉ là lãnh thổ hay triều đại xa xôi mà kết tinh từ đời sống bình dị hằng ngày và do chính Nhân dân làm ra.",
            "Mỗi cá nhân nên tách rời cuộc sống riêng tư khỏi trách nhiệm chung với cộng đồng.",
            "Đất Nước chỉ được định nghĩa thông qua các bản đồ địa lí và biên niên sử của các bậc đế vương."
          ],
          "answer": 1,
          "explanation": "Nguyễn Khoa Điềm cảm nhận Đất Nước gần gũi từ miếng trầu, mái tóc, hạt gạo, câu ca dao và chốt lại bằng tư tưởng 'Đất Nước của Nhân dân, Đất Nước của ca dao thần thoại' — chính Nhân dân là người hóa thân vào dáng hình sông núi và làm nên lịch sử."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn miền núi",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-010",
          "number": 10,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Vợ chồng A Phủ</em> của Tô Hoài, chi tiết âm thanh <strong>tiếng sáo gọi bạn tình</strong> vọng lại trong đêm tình mùa xuân ở Hồng Ngài có ý nghĩa nghệ thuật nổi bật nào đối với diễn biến tâm lí nhân vật Mị?",
          "options": [
            "Báo hiệu sự xuất hiện của đoàn quân giải phóng tiến vào bản Hồng Ngài ngay đêm đó.",
            "Đánh thức ký ức tuổi trẻ và sức sống tiềm tàng đang bị vùi lấp, khiến Mị ý thức trở lại quyền được sống và đi chơi xuân.",
            "Chỉ là âm thanh nền miêu tả phong tục lễ hội, không liên quan đến hành động của nhân vật.",
            "Làm cho Mị càng thêm sợ hãi uy quyền của thống lí Pá Tra và tự nguyện thu mình vào buồng tối."
          ],
          "answer": 1,
          "explanation": "Tiếng sáo là biểu tượng của mùa xuân, tình yêu và tự do; nó đi từ ngoài không gian vào tận tâm tưởng Mị, thổi bùng lên ngọn lửa sức sống tiềm tàng sau những năm tháng sống lùi lũi như con rùa nuôi trong xó cửa."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Truyện ngắn sử thi Tây Nguyên",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Rừng xà nu</em> của Nguyễn Trung Thành, hình tượng <strong>rừng cây xà nu</strong> xuất hiện xuyên suốt từ mở đầu đến kết thúc tác phẩm mang giá trị biểu tượng chủ yếu nào?",
          "options": [
            "Gợi cảm giác bi quan, tàn lụi không thể phục hồi sau các trận pháo kích của kẻ thù.",
            "Biểu tượng sử thi cho nỗi đau mất mát, sức sống bất diệt và tinh thần kiên cường nối tiếp qua nhiều thế hệ của đồng bào Tây Nguyên.",
            "Thể hiện sự hoang sơ, vắng bóng con người của vùng núi cao miền Trung.",
            "Khẳng định giá trị kinh tế to lớn của ngành khai thác gỗ rừng nhiệt đới tại Tây Nguyên."
          ],
          "answer": 1,
          "explanation": "Cây xà nu chịu thương tích bom đạn nhưng nhựa vẫn ứa tràn, một cây ngã xuống thì bốn năm cây con mọc lên vươn thẳng về phía ánh sáng — tượng trưng trực tiếp cho các thế hệ dân làng Xô Man (cụ Mết, Tnú, Mai, Dít, bé Heng)."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Chức năng văn học",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-012",
          "number": 12,
          "difficulty": 3,
          "prompt": "Điền cặp cụm từ thích hợp nhất vào hai chỗ trống trong nhận định lí luận văn học sau:<br><em>“Văn học không giáo huấn bằng những mệnh lệnh khô khan; trái lại, tác phẩm chân chính thực hiện chức năng ______ thông qua chức năng ______ — nghĩa là thanh lọc tâm hồn và bồi đắp nhân cách người đọc bằng rung động trước cái đẹp.”</em>",
          "options": [
            "giáo dục – thẩm mĩ.",
            "thống kê – hành chính.",
            "giải trí – kỹ thuật.",
            "phản ánh – thương mại."
          ],
          "answer": 0,
          "explanation": "Chức năng thẩm mĩ (tạo khoái cảm, rung động trước cái đẹp) là đặc trưng cơ bản của nghệ thuật; văn học thực hiện chức năng giáo dục nhân cách một cách tự giác, thấm sâu chính thông qua con đường thẩm mĩ."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-013",
          "number": 13,
          "difficulty": 1,
          "prompt": "Dòng nào sau đây gồm toàn các từ viết <strong>đúng chính tả</strong>?",
          "options": [
            "Bàng hoàn, trăn trở, súc tích.",
            "Bàng hoàng, trăn trở, súc tích.",
            "Bàng hoàng, chăn trở, xúc tích.",
            "Bàng hoàn, trăn trở, xúc tích."
          ],
          "answer": 1,
          "explanation": "Cách viết chuẩn theo Từ điển tiếng Việt là: 'bàng hoàng' (vần -oang), 'trăn trở' (phụ âm đầu tr-) và 'súc tích' (cô đọng, giàu hàm ý, phụ âm đầu s-)."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Dùng từ chuẩn xác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-014",
          "number": 14,
          "difficulty": 2,
          "prompt": "Câu nào sau đây sử dụng từ ngữ <strong>đúng</strong> cả về chính tả lẫn ý nghĩa?",
          "options": [
            "Hội đồng khoa học đã đề xuất bổ sung thêm hai tiêu chí đánh giá thực hành cho kỳ thi năm tới.",
            "Hội đồng khoa học đã đề xuất bổ xung thêm hai tiêu chí đánh giá thực hành cho kỳ thi năm tới.",
            "Sau khi nhận được giải thưởng, cậu ấy rất kiêu hãnh nên đối xử rất khiêm tốn và hòa nhã với mọi người.",
            "Bản báo cáo quá dài dòng nhưng nội dung lại rất cô đọng và súc tích khiến ai cũng mệt mỏi."
          ],
          "answer": 0,
          "explanation": "B sai chính tả ('bổ sung' mới đúng, không phải 'bổ xung'). C mâu thuẫn ngữ nghĩa ('kiêu hãnh' / tự cao không phù hợp lập luận 'nên đối xử khiêm tốn'). D tự mâu thuẫn giữa 'dài dòng' với 'cô đọng, súc tích'. Chỉ A hoàn toàn chuẩn xác."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ Hán Việt",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-015",
          "number": 15,
          "difficulty": 3,
          "prompt": "Trong câu: <em>“Dù các đại biểu đưa ra nhiều phương án chi tiết khác nhau, <strong>tựu trung</strong> tất cả đều thống nhất cần ưu tiên đầu tư cho giáo dục phổ thông”</em>, từ <strong>“tựu trung”</strong> có nghĩa là gì?",
          "options": [
            "Tạm dừng thảo luận để chờ quyết định cuối cùng từ cấp trên.",
            "Giữ thái độ trung lập, không ủng hộ bất kỳ phương án nào.",
            "Tập trung đông đủ mọi người tại một địa điểm trung tâm.",
            "Tóm lại, xét cho cùng, quy về điểm cốt lõi chung nhất."
          ],
          "answer": 3,
          "explanation": "'Tựu trung' (就中 — chú ý viết đúng là 'trung', không phải 'chung') là từ Hán Việt dùng để tổng kết, mang nghĩa 'tóm lại, xét cho cùng, quy về điểm chung cốt lõi'."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Nghĩa từ trong ngữ cảnh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-016",
          "number": 16,
          "difficulty": 2,
          "prompt": "Từ <strong>“ngọt”</strong> trong câu nào sau đây được dùng theo <strong>nghĩa gốc</strong>?",
          "options": [
            "Những trái cam trồng trên đất đồi năm nay có vị rất ngọt và thơm.",
            "Con dao mới mài xong sắc đến mức cắt từng lát trái cây rất ngọt.",
            "Cơn gió mùa đông bắc tràn về mang theo cái rét ngọt thấu xương.",
            "Lời động viên dịu ngọt của cô giáo giúp cả lớp tự tin hơn hẳn."
          ],
          "answer": 0,
          "explanation": "Nghĩa gốc của 'ngọt' là cảm giác vị giác giống vị của đường, mật ('trái cam... có vị rất ngọt'). Các câu B (sắc bén, trơn tru), C (lạnh buốt sắc), D (êm tai, dễ chịu) đều là nghĩa chuyển ẩn dụ."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi ngữ pháp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-017",
          "number": 17,
          "difficulty": 2,
          "prompt": "Xét câu sau: <em>“Khi vừa bước ra khỏi thư viện trường, một cơn mưa rào bất chợt đổ xuống làm ướt sũng tập ghi chép của Minh.”</em><br>Câu trên mắc lỗi diễn đạt/ngữ pháp nào?",
          "options": [
            "Lỗi dùng sai chính tả ở từ 'ướt sũng'.",
            "Lỗi quy chiếu sai chủ thể của trạng ngữ (khiến người đọc hiểu nhầm 'cơn mưa rào' là chủ thể vừa bước ra khỏi thư viện).",
            "Lỗi thiếu thành phần vị ngữ chính của câu.",
            "Lỗi lặp từ 'thư viện' quá nhiều lần trong cùng một câu."
          ],
          "answer": 1,
          "explanation": "Trong cấu trúc câu có trạng ngữ rút gọn chủ ngữ ở đầu ('Khi vừa bước ra...'), chủ ngữ của mệnh đề chính phải là chủ thể thực hiện hành động đó ('Minh'). Đặt 'một cơn mưa rào' làm chủ ngữ chính gây lệch quy chiếu logic."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Sửa lỗi câu sai cấu trúc",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Câu <em>“Tuy thời gian ôn tập không còn nhiều nhưng vì tinh thần quyết tâm cao nên cả nhóm đã hoàn thành mục tiêu.”</em> mắc lỗi dùng thừa và lộn xộn quan hệ từ. Cách sửa nào sau đây <strong>chuẩn xác và mạch lạc nhất</strong>?",
          "options": [
            "Mặc dù thời gian ôn tập không còn nhiều nhưng mà cả nhóm vì quyết tâm nên hoàn thành mục tiêu.",
            "Tuy thời gian ôn tập không còn nhiều nhưng nhờ tinh thần quyết tâm cao, cả nhóm vẫn hoàn thành mục tiêu.",
            "Tuy thời gian ôn tập không còn nhiều nhưng vì vậy nên cả nhóm đã hoàn thành mục tiêu.",
            "Vì thời gian ôn tập không còn nhiều nhưng cả nhóm đã hoàn thành mục tiêu."
          ],
          "answer": 1,
          "explanation": "Cặp quan hệ từ tương phản 'Tuy... nhưng...' kết hợp gọn gàng với cụm trạng ngữ nguyên nhân 'nhờ tinh thần quyết tâm cao' và phó từ 'vẫn' giúp câu rõ nghĩa, bỏ sự chồng chéo 'nhưng vì... nên...'."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phong cách ngôn ngữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-019",
          "number": 19,
          "difficulty": 2,
          "prompt": "Đoạn văn nào sau đây mang đặc trưng rõ nét nhất của <strong>phong cách ngôn ngữ báo chí</strong>?",
          "options": [
            "Ủy ban nhân dân thành phố quyết định ban hành quy định mới về quản lí trật tự đô thị kể từ ngày 01/01.",
            "Trăng đêm nay sáng vằng vặc như chiếc đĩa bạc treo lơ lửng giữa nền trời thu thăm thẳm.",
            "Trong điều kiện nhiệt độ không đổi, áp suất của một khối khí tỉ lệ nghịch với thể tích của nó.",
            "Sáng ngày 15/11, tại TP. Hồ Chí Minh, Diễn đàn Khởi nghiệp Xanh 2026 đã chính thức khai mạc, thu hút hơn 400 doanh nghiệp công nghệ và 1.200 sinh viên tham dự."
          ],
          "answer": 3,
          "explanation": "Phong cách ngôn ngữ báo chí (bản tin) nổi bật với tính thông tin thời sự, ngắn gọn, sinh động và giàu chi tiết định vị cụ thể (thời gian 'Sáng ngày 15/11', địa điểm 'TP. Hồ Chí Minh', số liệu 'hơn 400 doanh nghiệp', '1.200 sinh viên')."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Biện pháp tu từ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-020",
          "number": 20,
          "difficulty": 2,
          "prompt": "Trong hai câu thơ của nhà thơ Thanh Hải (bài <em>Mùa xuân nho nhỏ</em>):<br><em>“Từng giọt long lanh rơi<br>Tôi đưa tay tôi hứng”</em><br>Hình ảnh <strong>“giọt long lanh”</strong> (gợi tiếng chim chiền chiện hót vang trời xuân) sử dụng biện pháp tu từ đặc sắc nào?",
          "options": [
            "Chơi chữ đồng âm để tạo sắc thái châm biếm nhẹ nhàng.",
            "Nói giảm nói tránh nhằm che giấu nỗi buồn chia xa.",
            "Điệp ngữ nối tiếp nhằm tạo nhịp điệu dồn dập, gấp gáp.",
            "Ẩn dụ chuyển đổi cảm giác (chuyển âm thanh cảm nhận bằng thính giác sang hình khối long lanh cảm nhận bằng thị giác và xúc giác)."
          ],
          "answer": 3,
          "explanation": "Tiếng chim hót vốn vô hình (thính giác) được thi sĩ hình dung thành từng 'giọt long lanh' có thể nhìn thấy (thị giác) và đưa tay hứng lấy (xúc giác) — đây là mẫu mực của ẩn dụ chuyển đổi cảm giác."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - văn hóa",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Hình thành vào cuối thế kỷ XIX từ sự giao thoa giữa nhạc lễ cung đình Huế và dân ca miệt vườn, nghệ thuật <strong>Đờn ca tài tử Nam Bộ</strong> từ lâu đã trở thành sinh hoạt tinh thần không thể thiếu của cư dân vùng sông nước phương Nam. Năm 2013, UNESCO chính thức ghi danh Đờn ca tài tử Nam Bộ là Di sản văn hóa phi vật thể đại diện của nhân loại.</p><p class='mb-2'><strong>(2)</strong> Từ “tài tử” trong tên gọi này không mang nghĩa nghiệp dư hay hời hợt, mà bắt nguồn từ cách gọi người có tài hoa, am hiểu âm nhạc và chơi đàn ca vì niềm đam mê tri âm, không đặt nặng mục đích mưu sinh. Một buổi đờn ca thường diễn ra rất gần gũi: dưới mái hiên nhà, bên chòi lá giữa vườn cây trái hay trên khoang ghe những đêm trăng sáng. Dàn nhạc cổ điển gồm bộ “tứ tuyệt” nổi tiếng: đàn kìm, đàn cò, đàn tranh và đàn bầu, về sau được bổ sung thêm cây <em>guitar phím lõm</em> — một sáng tạo Việt hóa độc đáo giúp cây đàn phương Tây diễn đạt trọn vẹn độ nhấn nhá, luyến láy của âm nhạc ngũ cung.</p><p class='mb-2'><strong>(3)</strong> Sức hấp dẫn riêng biệt của Đờn ca tài tử nằm ở tính ngẫu hứng và sáng tạo trên nền khuôn khổ chặt chẽ. Dựa trên hai mươi bài bản tổ cổ điển (chia thành bốn hơi điệu lớn: Bắc, Hạ, Nam, Oán), người đờn và người ca không lặp lại máy móc từng nốt nhạc mà tự do “hoa lá” — biến tấu tiết tấu và luyến láy theo cảm xúc ngay tại khoảnh khắc trình diễn. Chính sự tương tác tinh tế giữa các nghệ nhân khiến mỗi lần hòa tấu đều là một sáng tạo mới mẻ, đồng thời đặt nền móng trực tiếp cho sự ra đời của sân khấu Cải lương vào đầu thế kỷ XX.</p><p class='mb-2'><strong>(4)</strong> Tuy vậy, trước sự bùng nổ của âm nhạc đại chúng và các nền tảng giải trí trực tuyến, không gian sinh hoạt truyền thống của Đờn ca tài tử đang dần thu hẹp. Nhiều nghệ nhân gạo cội tuổi đã cao, trong khi việc học thuần thục các bài bản tổ đòi hỏi sự kiên nhẫn kéo dài nhiều năm nên lớp trẻ kế cận còn mỏng.</p><p><strong>(5)</strong> Để di sản tiếp tục ngân vang trong đời sống hiện đại, nhiều tỉnh thành Nam Bộ đã đưa Đờn ca tài tử vào hoạt động ngoại khóa tại trường học, tổ chức liên hoan định kỳ cho câu lạc bộ trẻ và kết hợp trình diễn tinh tế trong các tour du lịch sinh thái miệt vườn. Song song đó, việc số hóa các bản ghi âm cổ và kho ký âm bài bản tổ đang giúp thế hệ trẻ tiếp cận di sản thuận tiện hơn mà vẫn giữ trọn cốt cách mộc mạc ban đầu.</p>",
      "questions": [
        {
          "id": "VACT27-P14-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (2), từ <strong>“tài tử”</strong> trong tên gọi <em>Đờn ca tài tử Nam Bộ</em> có nghĩa gốc là gì?",
          "options": [
            "Những nghệ sĩ chuyên sáng tác nhạc hiện đại theo phong cách phương Tây.",
            "Người mới tập chơi đàn ở trình độ nghiệp dư, chưa nắm vững nhạc lí cơ bản.",
            "Người có tài hoa, am hiểu âm nhạc, chơi đàn ca vì đam mê tri âm chứ không đặt nặng mục đích mưu sinh.",
            "Các nhạc công chuyên biểu diễn trong những nghi lễ trang nghiêm của triều đình."
          ],
          "answer": 2,
          "explanation": "Đoạn (2) giải thích rõ: 'tài tử' không mang nghĩa nghiệp dư hay hời hợt mà chỉ người có tài hoa, am hiểu âm nhạc, chơi đàn ca vì niềm đam mê tri âm, không đặt nặng mưu sinh."
        },
        {
          "id": "VACT27-P14-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Chi tiết về cây <em>guitar phím lõm</em> ở cuối đoạn (2) minh chứng rõ nhất cho đặc điểm nào của văn hóa Nam Bộ?",
          "options": [
            "Khả năng tiếp biến và sáng tạo Việt hóa linh hoạt nhạc cụ phương Tây để phù hợp với sắc thái nhấn nhá của âm nhạc ngũ cung dân tộc.",
            "Sự thay thế hoàn toàn bộ tứ tuyệt truyền thống bằng các nhạc cụ điện tử hiện đại.",
            "Sự tách biệt tuyệt đối giữa Đờn ca tài tử Nam Bộ và âm nhạc bên ngoài.",
            "Quy định bắt buộc mọi dàn nhạc tài tử chỉ được sử dụng nhạc cụ nhập khẩu."
          ],
          "answer": 0,
          "explanation": "Đoạn (2) gọi guitar phím lõm là 'một sáng tạo Việt hóa độc đáo giúp cây đàn phương Tây diễn đạt trọn vẹn độ nhấn nhá, luyến láy của âm nhạc ngũ cung' — thể hiện tinh thần cởi mở và sáng tạo tiếp biến văn hóa."
        },
        {
          "id": "VACT27-P14-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "Theo đoạn (3), yếu tố nào tạo nên sức hấp dẫn đặc trưng của mỗi buổi hòa tấu Đờn ca tài tử?",
          "options": [
            "Tính ngẫu hứng và khả năng biến tấu (“hoa lá”) đầy cảm xúc của người đờn, người ca trên nền khuôn khổ hai mươi bài bản tổ.",
            "Quy định mỗi buổi biểu diễn chỉ sử dụng duy nhất một điệu Oán.",
            "Việc trình diễn hoàn toàn giống hệt nhau từng nốt nhạc theo bản thu âm có sẵn.",
            "Hệ thống sân khấu hoành tráng với hiệu ứng ánh sáng điện tử rực rỡ."
          ],
          "answer": 0,
          "explanation": "Đoạn (3) nêu rõ sức hấp dẫn nằm ở 'tính ngẫu hứng và sáng tạo trên nền khuôn khổ chặt chẽ' — người chơi tự do 'hoa lá' biến tấu dựa trên 20 bài bản tổ cổ điển."
        },
        {
          "id": "VACT27-P14-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Thông tin nào sau đây <strong>không được đề cập</strong> trong văn bản?",
          "options": [
            "Số hóa bản ghi âm cổ và đưa vào ngoại khóa trường học là các giải pháp đang được triển khai.",
            "Đờn ca tài tử Nam Bộ bắt nguồn từ sự giao thoa giữa nhạc lễ cung đình Huế và dân ca miệt vườn.",
            "Đờn ca tài tử đặt nền móng trực tiếp cho sự ra đời của nghệ thuật sân khấu Cải lương.",
            "UNESCO yêu cầu mọi địa phương phải thay đổi hoàn toàn 20 bài bản tổ sang hệ thống nhạc hiện đại."
          ],
          "answer": 3,
          "explanation": "Ba thông tin đầu đều xuất hiện rõ ở các đoạn (1), (3) và (5); văn bản không hề đề cập việc UNESCO yêu cầu thay đổi 20 bài bản tổ sang nhạc hiện đại."
        },
        {
          "id": "VACT27-P14-025",
          "number": 25,
          "difficulty": 2,
          "prompt": "Mục đích chính của đoạn (5) trong cấu trúc toàn bài là gì?",
          "options": [
            "Thống kê danh sách tất cả các câu lạc bộ Đờn ca tài tử tại đồng bằng sông Cửu Long.",
            "Trình bày các hướng đi kết hợp giữa giáo dục, du lịch sinh thái và số hóa nhằm bảo tồn, lan tỏa Đờn ca tài tử cho thế hệ trẻ.",
            "Kêu gọi cấm các nền tảng giải trí trực tuyến để bảo vệ âm nhạc truyền thống.",
            "Phủ nhận hoàn toàn những khó khăn về lớp nghệ nhân kế cận đã nêu ở đoạn (4)."
          ],
          "answer": 1,
          "explanation": "Sau khi nêu thách thức ở đoạn (4), đoạn (5) đưa ra các giải pháp thực tiễn (ngoại khóa học đường, câu lạc bộ trẻ, du lịch sinh thái, số hóa tư liệu cổ) để giữ gìn và phát huy di sản."
        }
      ]
    },
    {
      "unitId": "P14-U-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản nghị luận",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-2'><strong>(1)</strong> Trong không gian mạng nơi mọi sự kiện đều được bình luận ngay lập tức, phản ứng nhanh đôi khi bị đánh đồng với sự sắc sảo. Chỉ vài phút sau một dòng tin ngắn ngủi, hàng nghìn ý kiến khen chê đã kịp bùng nổ. Nhiều người sợ rằng nếu mình giữ im lặng vài giờ để kiểm chứng, họ sẽ trở nên chậm chạp hoặc lạc hậu trước dòng chảy thời cuộc.</p><p class='mb-2'><strong>(2)</strong> Tuy nhiên, im lặng chủ động không phải là sự thờ ơ hay né tránh trách nhiệm. Khác với sự im lặng của kẻ vô cảm, khoảng lặng chủ động là khoảnh khắc ta tạm lùi lại một bước để quan sát đủ đa chiều, tách cảm xúc bốc đồng khỏi sự thật khách quan và lắng nghe trọn vẹn góc nhìn của người đối diện. Khi biết dừng lại trước khi cất lời, ta cho lý trí cơ hội gạn lọc những định kiến vội vàng mà cơn nóng giận thường dễ dàng phóng đại.</p><p class='mb-2'><strong>(3)</strong> Trong giao tiếp hằng ngày cũng vậy, phần lớn những cuộc tranh luận rơi vào bế tắc không phải vì hai bên thiếu lý lẽ, mà vì mỗi người chỉ mải chuẩn bị câu phản bác trong lúc người kia đang nói. Một người biết lắng nghe sâu thường không cần nói nhiều nhất trong căn phòng, nhưng mỗi lời họ đưa ra lại có sức nặng kết nối và hóa giải mâu thuẫn, bởi nó được xây dựng từ sự thấu hiểu thực sự chứ không phải từ ham muốn thắng thua.</p><p><strong>(4)</strong> Nói lưu loát là một kỹ năng đáng quý, nhưng biết khi nào cần im lặng để lắng nghe và suy ngẫm còn là biểu hiện cao hơn của bản lĩnh trưởng thành. Giữa một thế giới không ngừng ồn ào, người giữ được sự điềm tĩnh bên trong chính là người làm chủ được tiếng nói của mình.</p>",
      "questions": [
        {
          "id": "VACT27-P14-026",
          "number": 26,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), tâm lí nào khiến nhiều người trên không gian mạng vội vàng đưa ra bình luận ngay lập tức trước một dòng tin mới?",
          "options": [
            "Mong muốn tìm hiểu đầy đủ mọi góc nhìn đa chiều trước khi nêu quan điểm.",
            "Thói quen đọc báo in truyền thống từ nhiều thập kỷ trước.",
            "Yêu cầu bắt buộc của các nền tảng mạng xã hội buộc người dùng phải bình luận trong vòng vài phút.",
            "Sự nhầm lẫn giữa phản ứng nhanh với sắc sảo và nỗi sợ bị xem là chậm chạp, lạc hậu nếu dừng lại kiểm chứng."
          ],
          "answer": 3,
          "explanation": "Đoạn (1) chỉ rõ tâm lí đánh đồng phản ứng nhanh với sự sắc sảo và nỗi lo bị coi là chậm chạp, lạc hậu nếu giữ im lặng để kiểm chứng."
        },
        {
          "id": "VACT27-P14-027",
          "number": 27,
          "difficulty": 2,
          "prompt": "Ở đoạn (2), tác giả phân biệt <strong>“im lặng chủ động”</strong> với <strong>“sự im lặng của kẻ vô cảm”</strong> dựa trên dấu hiệu cốt lõi nào?",
          "options": [
            "Im lặng chủ động chỉ xuất hiện ở những người có tính cách hướng nội và ít nói.",
            "Sự im lặng của kẻ vô cảm luôn kéo dài ít hơn khoảng lặng chủ động.",
            "Im lặng chủ động nghĩa là không bao giờ tham gia đóng góp ý kiến trong bất kỳ hoàn cảnh nào.",
            "Im lặng chủ động là khoảng lặng có ý thức để quan sát đa chiều, lắng nghe và dùng lý trí gạn lọc cảm xúc bốc đồng, chứ không phải thờ ơ hay né tránh."
          ],
          "answer": 3,
          "explanation": "Đoạn (2) xác lập ranh giới rõ ràng: im lặng chủ động không phải thờ ơ né tránh mà là tạm lùi lại để quan sát đa chiều, tách cảm xúc bốc đồng khỏi sự thật và lắng nghe trọn vẹn."
        },
        {
          "id": "VACT27-P14-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Theo đoạn (3), nguyên nhân phổ biến nhất khiến nhiều cuộc tranh luận rơi vào bế tắc là gì?",
          "options": [
            "Hai bên đều không có đủ vốn từ vựng để diễn đạt quan điểm của mình.",
            "Mỗi bên chỉ mải chuẩn bị câu phản bác trong lúc người kia đang nói thay vì thực sự lắng nghe.",
            "Người lắng nghe sâu thường không muốn hóa giải mâu thuẫn.",
            "Cuộc tranh luận diễn ra trong không gian quá yên tĩnh."
          ],
          "answer": 1,
          "explanation": "Đoạn (3) chỉ ra phần lớn cuộc tranh luận bế tắc không phải vì thiếu lý lẽ mà vì mỗi người chỉ chăm chăm chuẩn bị lời phản bác ngay khi đối phương đang trình bày."
        },
        {
          "id": "VACT27-P14-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Phương thức lập luận chủ yếu được tác giả sử dụng xuyên suốt các đoạn (2) và (3) là gì?",
          "options": [
            "Kể lại một câu chuyện hư cấu có cốt truyện kịch tính và nhiều nhân vật.",
            "Phân loại chi tiết các loại hình mạng xã hội phổ biến hiện nay.",
            "Thống kê số liệu thực nghiệm từ các phòng thí nghiệm ngôn ngữ học.",
            "Đối chiếu, tương phản giữa thái độ vội vàng/chỉ muốn thắng thua với thái độ điềm tĩnh/lắng nghe sâu để làm nổi bật luận điểm."
          ],
          "answer": 3,
          "explanation": "Cả hai đoạn đều dùng phép tương phản rõ nét: 'im lặng chủ động' vs 'kẻ vô cảm', 'mải chuẩn bị phản bác' vs 'lắng nghe sâu', 'ham muốn thắng thua' vs 'sự thấu hiểu thực sự'."
        },
        {
          "id": "VACT27-P14-030",
          "number": 30,
          "difficulty": 2,
          "prompt": "Thông điệp chính mà tác giả khẳng định ở đoạn kết (4) là gì?",
          "options": [
            "Kỹ năng nói lưu loát hoàn toàn không còn giá trị trong xã hội hiện đại.",
            "Con người nên rời bỏ hoàn toàn thế giới ồn ào để sống tách biệt khỏi cộng đồng.",
            "Giữ được sự điềm tĩnh, biết lúc nào cần im lặng lắng nghe và suy ngẫm là biểu hiện bản lĩnh trưởng thành giúp con người làm chủ tiếng nói của mình.",
            "Ai nói càng nhiều và càng nhanh thì càng dễ tạo ra sự kết nối bền vững."
          ],
          "answer": 2,
          "explanation": "Đoạn (4) ghi nhận nói lưu loát là kỹ năng đáng quý, nhưng khẳng định biết lúc nào nên im lặng lắng nghe và giữ sự điềm tĩnh nội tâm mới là đỉnh cao của bản lĩnh làm chủ tiếng nói."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Verb Tenses & Passive Voice",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-031",
          "number": 31,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>When the inspectors visited the historic bridge last week, three steel cables ______ to improve its load capacity.",
          "options": [
            "were being replaced",
            "are replacing",
            "have replaced",
            "will be replacing"
          ],
          "answer": 0,
          "explanation": "Hành động đang diễn ra tại một thời điểm trong quá khứ ('When the inspectors visited... last week') và chủ ngữ 'three steel cables' mang nghĩa bị động → dùng quá khứ tiếp diễn bị động: 'were being replaced'."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Phrasal Verbs",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-032",
          "number": 32,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Although the software company offered him a generous salary, Quang decided to turn ______ the job to pursue a master's degree.",
          "options": [
            "down",
            "over",
            "into",
            "out"
          ],
          "answer": 0,
          "explanation": "Cụm động từ 'turn down' = refuse/reject (từ chối một lời mời, đề nghị). 'turn over' (lật lại), 'turn into' (biến thành), 'turn out' (hóa ra) không phù hợp ngữ cảnh."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Quantifiers",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>A significant ______ of solar energy is lost during long-distance transmission unless modern high-voltage cables are used.",
          "options": [
            "amount",
            "number",
            "several",
            "many"
          ],
          "answer": 0,
          "explanation": "'solar energy' là danh từ không đếm được nên phải đi với 'a significant amount of' ('number of' chỉ dùng với danh từ đếm được số nhiều)."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Comparisons",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The upgraded battery charges ______ faster than the previous model, reaching 80 percent in under twenty minutes.",
          "options": [
            "far",
            "very",
            "so",
            "too"
          ],
          "answer": 0,
          "explanation": "Trước dạng so sánh hơn ('faster than'), dùng các trạng từ nhấn mạnh như 'much / far / a lot / significantly' (không dùng 'very', 'so', 'too' trực tiếp trước tính từ/trạng từ so sánh hơn)."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Word Formation",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-035",
          "number": 35,
          "difficulty": 1,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>The university awarded first prize to a student team for their ______ approach to filtering rainwater in coastal areas.",
          "options": [
            "innovate",
            "innovation",
            "innovatively",
            "innovative"
          ],
          "answer": 3,
          "explanation": "Đứng giữa tính từ sở hữu 'their' và danh từ 'approach' cần một tính từ → 'innovative' (sáng tạo, đổi mới)."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Subject-Verb Agreement",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The chief architect, <u>along with</u> (A) two senior structural engineers, <u>have</u> (B) reviewed the earthquake safety <u>blueprints</u> (C) <u>thoroughly</u> (D).",
          "options": [
            "(A) along with",
            "(B) have",
            "(C) blueprints",
            "(D) thoroughly"
          ],
          "answer": 1,
          "explanation": "Với cấu trúc 'S1, along with S2, + V', động từ chia theo chủ ngữ thứ nhất S1 ('The chief architect' — số ít) → phải sửa 'have' thành 'has'."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Participle Clauses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-037",
          "number": 37,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br><u>Exhausting</u> (A) by the steep six-hour climb, the mountaineers <u>pitched</u> (B) their tents early <u>to rest</u> (C) before <u>sunset</u> (D).",
          "options": [
            "(A) Exhausting",
            "(B) pitched",
            "(C) to rest",
            "(D) sunset"
          ],
          "answer": 0,
          "explanation": "Chủ ngữ 'the mountaineers' chịu tác động bị kiệt sức bởi chặng leo núi ('by the steep six-hour climb') → phải dùng quá khứ phân từ bị động 'Exhausted' (không dùng 'Exhausting')."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Parallel Structure",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-038",
          "number": 38,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Consumers expect modern public transport <u>to be</u> (A) punctual, <u>comfortable</u> (B), and <u>affordability</u> (C) for <u>daily</u> (D) commuters.",
          "options": [
            "(A) to be",
            "(B) comfortable",
            "(C) affordability",
            "(D) daily"
          ],
          "answer": 2,
          "explanation": "Cấu trúc song song gồm 3 tính từ sau 'to be': 'punctual, comfortable, and affordable' → phải sửa danh từ 'affordability' thành tính từ 'affordable'."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Relative Clauses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-039",
          "number": 39,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The astrophysicist <u>which</u> (A) discovered the <u>unusual</u> (B) exoplanet gave an inspiring <u>lecture</u> (C) at our university <u>yesterday</u> (D).",
          "options": [
            "(A) which",
            "(B) unusual",
            "(C) lecture",
            "(D) yesterday"
          ],
          "answer": 0,
          "explanation": "Danh từ tiền ngữ 'The astrophysicist' chỉ người → đại từ quan hệ làm chủ ngữ phải là 'who' (hoặc 'that'), không dùng 'which'."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Uncountable Nouns",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The travel agency provided clear <u>informations</u> (A) about train schedules, <u>local</u> (B) weather forecasts, and museum <u>opening</u> (C) <u>hours</u> (D).",
          "options": [
            "(A) informations",
            "(B) local",
            "(C) opening",
            "(D) hours"
          ],
          "answer": 0,
          "explanation": "'information' là danh từ không đếm được trong tiếng Anh nên không bao giờ có hình thức số nhiều thêm '-s' → phải sửa 'informations' thành 'information'."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Modals of Criticism/Regret",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-041",
          "number": 41,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>It was careless of you not to double-check the units before submitting the lab report.</em>",
          "options": [
            "You can't have submitted the lab report without checking the units.",
            "You must double-check the units after submitting the lab report.",
            "You should have double-checked the units before submitting the lab report.",
            "You needn't have double-checked the units before submitting the lab report."
          ],
          "answer": 2,
          "explanation": "Lời phê bình/tiếc nuối một việc đáng lẽ nên làm trong quá khứ nhưng đã không làm được viết lại bằng 'should have + V3/ed' → 'should have double-checked'."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Inversion with Time",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-042",
          "number": 42,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Immediately after the orchestra finished the final chord, the entire hall erupted into thunderous applause.</em>",
          "options": [
            "Only after the applause ended did the orchestra finish the final chord.",
            "No sooner the orchestra finished the final chord than the entire hall erupted into applause.",
            "No sooner had the orchestra finished the final chord than the entire hall erupted into thunderous applause.",
            "Hardly had the hall erupted into applause when the orchestra began the final chord."
          ],
          "answer": 2,
          "explanation": "Cấu trúc đảo ngữ 'No sooner + had + S + V3/ed + than + S + V(quá khứ đơn)' diễn tả hai hành động xảy ra nối tiếp ngay lập tức ('Immediately after...')."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Conditional Sentences",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Because the rural clinic lacks an ultrasound scanner, patients have to travel forty kilometers to the city hospital.</em>",
          "options": [
            "If the rural clinic has an ultrasound scanner, patients will travel forty kilometers to the city hospital.",
            "If the rural clinic had an ultrasound scanner, patients would not have to travel forty kilometers to the city hospital.",
            "If the rural clinic had had an ultrasound scanner, patients would not have traveled yesterday.",
            "Unless the rural clinic lacked an ultrasound scanner, patients would travel to the city hospital."
          ],
          "answer": 1,
          "explanation": "Thực tế ở hiện tại ('lacks', 'have to travel') → dùng câu điều kiện loại 2 giả định trái với hiện tại: 'If + S + V2/ed, S + would (not) + V'."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Result Clauses",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-044",
          "number": 44,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The mountain trail was so steep and icy that the hikers could not reach the summit safely.</em>",
          "options": [
            "The mountain trail was steep and icy enough for the hikers to reach the summit safely.",
            "Such steep was the mountain trail that the hikers reached the summit easily.",
            "Because the hikers reached the summit safely, the mountain trail was no longer icy.",
            "The mountain trail was too steep and icy for the hikers to reach the summit safely."
          ],
          "answer": 3,
          "explanation": "Cấu trúc 'so + adj + that + S + could not + V' tương đương trực tiếp với 'too + adj + for sb + to V'."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Reported Speech",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>“Do not touch the freshly painted metal railing until it dries completely,” the janitor told the students.</em>",
          "options": [
            "The janitor apologized to the students for touching the freshly painted metal railing.",
            "The janitor invited the students to paint the metal railing until it dried completely.",
            "The students warned the janitor not to touch the freshly painted metal railing.",
            "The janitor warned the students not to touch the freshly painted metal railing until it dried completely."
          ],
          "answer": 3,
          "explanation": "Câu cảnh báo phủ định 'Do not + V' chuyển sang câu tường thuật bằng 'warn sb not to V' và lùi thì 'dries' → 'dried'."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Light Pollution & Dark-Sky Reserves",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> For nearly all of human history, nightfall revealed a glittering band of stars stretching across the Milky Way. Today, however, more than 80 percent of the world’s population lives beneath skies brightened by artificial light. Streetlamps, illuminated billboards, and glass office towers pour billions of watts of unshielded glow upward, creating vast domes of skyglow that wash out faint stars for hundreds of kilometers around major cities.</p><p class='mb-2'><strong>[2]</strong> Light pollution is far more than an inconvenience for amateur astronomers. Countless nocturnal species depend on natural darkness for survival. Newly hatched sea turtles, which instinctively crawl toward the brightest horizon over the moonlit ocean, are frequently lured inland by beachfront hotel lights and perish before reaching the water. Migratory songbirds navigating by starlight often become disoriented around brightly lit skyscrapers, leading to millions of fatal window collisions each year.</p><p class='mb-2'><strong>[3]</strong> Human health is affected as well. Exposure to intense blue-white LED streetlighting late at night tricks the brain into suppressing melatonin, a hormone that regulates sleep cycles and cellular repair. Medical researchers have linked chronic nighttime light exposure to insomnia, daytime fatigue, and elevated metabolic risks.</p><p><strong>[4]</strong> Unlike greenhouse gases that linger in the atmosphere for centuries, light pollution can be reversed almost instantaneously. Communities worldwide are establishing “dark-sky reserves” and updating municipal lighting codes. Simple engineering fixes—such as installing downward-facing shields on streetlamps, switching to warmer amber-toned LEDs, and using motion sensors in empty parking lots—preserve public safety while cutting electricity bills and restoring the night sky.</p>",
      "questions": [
        {
          "id": "VACT27-P14-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the main purpose of the passage?",
          "options": [
            "To explain the causes and impacts of light pollution and present practical ways to reduce it.",
            "To argue that cities should eliminate all streetlamps to save electricity.",
            "To describe how amateur astronomers build telescopes inside glass office towers.",
            "To compare greenhouse gas emissions with beachfront hotel construction."
          ],
          "answer": 0,
          "explanation": "Bài đọc trình bày thực trạng ô nhiễm ánh sáng đô thị (đoạn 1), tác hại đối với động vật hoang dã và sức khỏe con người (đoạn 2–3), và các giải pháp kỹ thuật đơn giản để đảo ngược tình trạng này (đoạn 4)."
        },
        {
          "id": "VACT27-P14-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "According to paragraph 2, why do beachfront hotel lights endanger newly hatched sea turtles?",
          "options": [
            "Bright lights attract migratory songbirds that hunt baby sea turtles.",
            "Hotel lights prevent the moon from shining over the ocean.",
            "The lights raise beach sand temperatures too high for eggs to hatch.",
            "The artificial brightness misleads the hatchlings away from the ocean and inland."
          ],
          "answer": 3,
          "explanation": "Rùa biển mới nở theo bản năng bò về phía chân trời sáng nhất trên mặt biển có ánh trăng; đèn khách sạn ven biển khiến chúng bò nhầm vào đất liền và chết trước khi ra tới biển."
        },
        {
          "id": "VACT27-P14-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "In paragraph 2, the word <strong>disoriented</strong> is closest in meaning to ______.",
          "options": [
            "confused about direction",
            "completely invisible",
            "extremely energetic",
            "protected from danger"
          ],
          "answer": 0,
          "explanation": "Chim di cư định hướng bằng ánh sao bị 'disoriented' quanh các tòa nhà chọc trời sáng rực = mất phương hướng ('confused about direction'), dẫn tới va vào cửa kính."
        },
        {
          "id": "VACT27-P14-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "According to paragraph 3, how does blue-white nighttime lighting harm human sleep?",
          "options": [
            "It increases the amount of oxygen needed during cellular repair.",
            "It blocks sunlight from reaching bedroom windows the following morning.",
            "It produces loud buzzing noises that keep city residents awake.",
            "It causes the brain to suppress melatonin, a hormone essential for regulating sleep cycles."
          ],
          "answer": 3,
          "explanation": "Đoạn 3 nêu rõ ánh sáng LED trắng xanh mạnh vào ban đêm đánh lừa não bộ ức chế sản sinh melatonin — hormone điều hòa chu kì giấc ngủ và phục hồi tế bào."
        },
        {
          "id": "VACT27-P14-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "In paragraph 4, why does the author contrast light pollution with greenhouse gases?",
          "options": [
            "To claim that switching to amber-toned LEDs increases carbon emissions.",
            "To suggest that dark-sky reserves take centuries to show any visible improvement.",
            "To emphasize that light pollution can be eliminated almost immediately once better lighting practices are adopted.",
            "To prove that greenhouse gases are easier to remove from the atmosphere than artificial light."
          ],
          "answer": 2,
          "explanation": "Khác với khí nhà kính tồn lưu hàng thế kỷ trong khí quyển, ô nhiễm ánh sáng có thể đảo ngược gần như tức thì ngay khi điều chỉnh thiết bị chiếu sáng."
        },
        {
          "id": "VACT27-P14-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "Which of the following is <strong>NOT</strong> mentioned in paragraph 4 as a practical solution to light pollution?",
          "options": [
            "Adding downward-facing shields to streetlamps.",
            "Switching to warmer amber-toned LED lights.",
            "Installing motion sensors in empty parking lots.",
            "Painting skyscraper windows completely black."
          ],
          "answer": 3,
          "explanation": "Đoạn 4 đề cập chao đèn hướng xuống (A), đèn LED ánh sáng vàng ấm (B) và cảm biến chuyển động ở bãi đỗ xe vắng (C); hoàn toàn không nói đến việc sơn đen cửa sổ nhà cao tầng."
        },
        {
          "id": "VACT27-P14-052",
          "number": 52,
          "difficulty": 2,
          "prompt": "What can be inferred from paragraph 4 about reducing urban light pollution?",
          "options": [
            "Dark-sky reserves can only be established in uninhabited desert regions.",
            "Warm amber lights consume significantly more electricity than unshielded billboards.",
            "Motion sensors make urban parking lots too dangerous for drivers at night.",
            "Cities can protect nighttime visibility and wildlife without compromising street safety or wasting money."
          ],
          "answer": 3,
          "explanation": "Đoạn 4 khẳng định các biện pháp đơn giản vẫn giữ nguyên an toàn công cộng ('preserve public safety') đồng thời giảm hóa đơn tiền điện và khôi phục bầu trời đêm."
        }
      ]
    },
    {
      "unitId": "P14-U-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Vertical Farming",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Inside converted warehouses on the edges of Singapore, Tokyo, and Newark, rows of leafy greens grow in tall vertical racks stacked ten meters high without a single handful of soil. Known as vertical farming, this form of controlled-environment agriculture uses hydroponic or aeroponic systems—mist-spraying nutrient-rich water directly onto plant roots—under precisely tuned LED panels.</p><p class='mb-2'><strong>[2]</strong> Proponents highlight striking resource savings compared with conventional open-field farming. Because water evaporates inside sealed rooms and is captured and recirculated continuously, vertical farms consume up to 95 percent less water per kilogram of lettuce. Growing crops indoors also shields harvests from droughts, hailstorms, and crop-eating insects, virtually eliminating the need for chemical pesticides and allowing year-round production regardless of local climate.</p><p class='mb-2'><strong>[3]</strong> Location brings another distinct advantage. Traditional produce often travels thousands of kilometers in refrigerated trucks from distant agricultural valleys to metropolitan supermarkets, losing both freshness and nutrients along the way. By harvesting herbs and salads just blocks from urban restaurants and grocery stores, vertical farms slash food mileage and extend shelf life by several days.</p><p class='mb-2'><strong>[4]</strong> Despite these strengths, the industry has recently confronted harsh economic realities. Several high-profile vertical farming startups went bankrupt between 2023 and 2025 after soaring electricity prices exposed their biggest weakness: replacing free sunlight with artificial LED lighting and climate-control fans demands enormous amounts of power. Unless farms connect to cheap renewable energy grids, their operating costs remain far higher than those of outdoor farms or sunlit glass greenhouses.</p><p class='mb-2'><strong>[5]</strong> Crop variety represents a second biological constraint. Vertical racks excel at fast-growing, high-margin crops whose entire biomass is edible, such as basil, spinach, microgreens, and strawberries. Staple calorie crops that feed humanity—including rice, wheat, corn, and potatoes—require far too much light energy and physical volume to be grown profitably indoors.</p><p><strong>[6]</strong> As a result, agricultural economists increasingly see vertical farming not as a replacement for traditional fields, but as a specialized complement. Paired with solar-powered greenhouses and resilient open-field agriculture, indoor farms can strengthen urban food security for delicate greens while rural farmland continues to supply the world’s core staples.</p>",
      "questions": [
        {
          "id": "VACT27-P14-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "What is the best title for the passage?",
          "options": [
            "Why Vertical Farms Will Soon Replace All Rice and Wheat Fields",
            "How Refrigerated Trucks Improved Urban Lettuce Quality",
            "Vertical Farming: Resource-Saving Promise and Practical Limits",
            "The Complete Collapse of Greenhouse Agriculture in Asia"
          ],
          "answer": 2,
          "explanation": "Bài đọc giới thiệu mô hình nông nghiệp thẳng đứng (đoạn 1), các ưu điểm tiết kiệm nước & gần đô thị (đoạn 2–3), hai rào cản lớn về điện năng & chủng loại cây trồng (đoạn 4–5) và vai trò bổ trợ thực tế (đoạn 6)."
        },
        {
          "id": "VACT27-P14-054",
          "number": 54,
          "difficulty": 1,
          "prompt": "According to paragraph 2, why do vertical farms use up to 95 percent less water than open-field farms?",
          "options": [
            "Because warehouses are always built next to natural freshwater rivers.",
            "Because lettuce grown under LED lights does not need water to survive.",
            "Because chemical pesticides keep moisture trapped inside soil beds.",
            "Because evaporated water inside the sealed rooms is captured and recycled continuously."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 nêu rõ hơi nước bốc hơi trong phòng kín được thu hồi và tuần hoàn liên tục, giúp tiết kiệm tới 95% lượng nước cho mỗi kg rau xà lách."
        },
        {
          "id": "VACT27-P14-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "In paragraph 3, the word <strong>slash</strong> is closest in meaning to ______.",
          "options": [
            "sharply reduce",
            "steadily double",
            "carefully measure",
            "completely ignore"
          ],
          "answer": 0,
          "explanation": "Thu hoạch rau ngay sát nhà hàng và siêu thị đô thị giúp 'slash food mileage' = cắt giảm mạnh quãng đường vận chuyển thực phẩm ('sharply reduce')."
        },
        {
          "id": "VACT27-P14-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "According to paragraph 4, what was the main cause behind the financial struggles of several vertical farming startups between 2023 and 2025?",
          "options": [
            "Lack of consumer interest in fresh herbs and salad greens.",
            "A sudden shortage of chemical pesticides in metropolitan areas.",
            "Unexpected hailstorms that destroyed indoor warehouse roofs.",
            "High electricity costs needed to power artificial LED lighting and climate-control systems."
          ],
          "answer": 3,
          "explanation": "Đoạn 4 chỉ rõ giá điện tăng vọt đã phơi bày điểm yếu lớn nhất: thay thế ánh nắng miễn phí bằng đèn LED và hệ thống điều hòa khí hậu tiêu tốn lượng điện năng khổng lồ."
        },
        {
          "id": "VACT27-P14-057",
          "number": 57,
          "difficulty": 1,
          "prompt": "In paragraph 4, what does the word <strong>those</strong> refer to?",
          "options": [
            "renewable energy grids",
            "operating costs",
            "vertical farming startups",
            "climate-control fans"
          ],
          "answer": 1,
          "explanation": "Câu so sánh: 'their operating costs remain far higher than those of outdoor farms or sunlit glass greenhouses' → 'those' thay thế cho 'operating costs' (chi phí vận hành)."
        },
        {
          "id": "VACT27-P14-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "According to paragraph 5, why are staple crops like wheat and rice unsuitable for vertical farms?",
          "options": [
            "They produce too much edible biomass compared with leafy herbs.",
            "They grow too quickly and spoil before reaching urban supermarkets.",
            "They cannot absorb nutrients from water without chemical pesticides.",
            "They demand too much light energy and growing space to be economically viable indoors."
          ],
          "answer": 3,
          "explanation": "Đoạn 5 giải thích các cây lương thực chủ lực như lúa gạo, lúa mì, ngô, khoai tây đòi hỏi quá nhiều năng lượng ánh sáng và không gian nên không thể trồng có lãi trong nhà."
        },
        {
          "id": "VACT27-P14-059",
          "number": 59,
          "difficulty": 2,
          "prompt": "Which of the following is <strong>NOT</strong> mentioned as a crop well suited to vertical racks in paragraph 5?",
          "options": [
            "Basil",
            "Spinach",
            "Strawberries",
            "Corn"
          ],
          "answer": 3,
          "explanation": "Đoạn 5 liệt kê húng quế (basil), rau chân vịt (spinach), rau mầm (microgreens) và dâu tây (strawberries) rất hợp trồng thẳng đứng; còn ngô (corn) thuộc nhóm cây lương thực không khả thi."
        },
        {
          "id": "VACT27-P14-060",
          "number": 60,
          "difficulty": 3,
          "prompt": "What role do agricultural economists envision for vertical farming in paragraph 6?",
          "options": [
            "Focusing exclusively on exporting rice and potatoes to distant countries.",
            "Operating independently without any need for renewable energy sources.",
            "Gradually replacing all rural farmland once LED panels become slightly brighter.",
            "Serving as a specialized supplement for fresh urban greens alongside greenhouses and rural staple farms."
          ],
          "answer": 3,
          "explanation": "Đoạn 6 khẳng định nông nghiệp thẳng đứng không thay thế ruộng đồng truyền thống mà đóng vai trò bổ trợ chuyên biệt cung cấp rau tươi cho đô thị, song hành cùng nhà kính và nông nghiệp đồng ruộng."
        }
      ]
    },
    {
      "unitId": "P14-U-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Đại số - Hình phẳng thực tế",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-061",
          "number": 61,
          "difficulty": 2,
          "prompt": "Một hộ gia đình tận dụng một bức tường gạch thẳng có sẵn làm một cạnh, rồi dùng đúng 80 m lưới thép để rào ba cạnh còn lại tạo thành một mảnh vườn hình chữ nhật. Diện tích lớn nhất của mảnh vườn có thể tạo được là:",
          "options": [
            "600 m<sup>2</sup>.",
            "750 m<sup>2</sup>.",
            "800 m<sup>2</sup>.",
            "900 m<sup>2</sup>."
          ],
          "answer": 2,
          "explanation": "Gọi chiều dài cạnh song song với tường là a và chiều rộng hai cạnh vuông góc tường là b (a, b > 0). Ta có a + 2b = 80 ⇒ a = 80 − 2b. Diện tích S = ab = 80b − 2b<sup>2</sup> = −2(b − 20)<sup>2</sup> + 800 ≤ 800 m<sup>2</sup> (đạt tại b = 20 m, a = 40 m)."
        }
      ]
    },
    {
      "unitId": "P14-U-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình bậc hai chứa tham số",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Cho phương trình x<sup>2</sup> − 2(m − 2)x + m<sup>2</sup> − 5m + 4 = 0 (với m là tham số thực). Giá trị của m để phương trình có hai nghiệm thực phân biệt x<sub>1</sub>, x<sub>2</sub> thỏa mãn x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> − x<sub>1</sub>x<sub>2</sub> = 10 là:",
          "options": [
            "m = −2.",
            "m = 2.",
            "m = 3.",
            "m = 4."
          ],
          "answer": 2,
          "explanation": "Điều kiện có 2 nghiệm thực phân biệt: Δ' = (m − 2)<sup>2</sup> − (m<sup>2</sup> − 5m + 4) = m > 0. Theo Vi-ét: x<sub>1</sub> + x<sub>2</sub> = 2(m − 2), x<sub>1</sub>x<sub>2</sub> = m<sup>2</sup> − 5m + 4. Ta có (x<sub>1</sub> + x<sub>2</sub>)<sup>2</sup> − 3x<sub>1</sub>x<sub>2</sub> = 10 ⇔ 4(m<sup>2</sup> − 4m + 4) − 3(m<sup>2</sup> − 5m + 4) = 10 ⇔ m<sup>2</sup> − m − 6 = 0 ⇔ m = 3 (nhận) hoặc m = −2 (loại vì m > 0)."
        }
      ]
    },
    {
      "unitId": "P14-U-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Bài toán lãi kép & Logarit",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-063",
          "number": 63,
          "difficulty": 2,
          "prompt": "Cô Hoa gửi tiết kiệm 200 triệu đồng vào ngân hàng theo thể thức lãi kép kỳ hạn 1 năm với lãi suất cố định 6%/năm (tiền lãi cuối mỗi năm được nhập vào vốn gốc). Hỏi sau ít nhất bao nhiêu năm tròn thì tổng số tiền cả gốc lẫn lãi của cô Hoa vượt quá 300 triệu đồng?",
          "options": [
            "6 năm.",
            "7 năm.",
            "8 năm.",
            "9 năm."
          ],
          "answer": 1,
          "explanation": "Sau n năm, tổng số tiền là 200 × (1,06)<sup>n</sup> > 300 ⇔ (1,06)<sup>n</sup> > 1,5 ⇔ n > log<sub>1,06</sub>(1,5) ≈ 6,96. Vì n là số nguyên dương nên cần ít nhất 7 năm (sau 6 năm được ≈ 283,7 triệu, sau 7 năm được ≈ 300,7 triệu)."
        }
      ]
    },
    {
      "unitId": "P14-U-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình mũ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-064",
          "number": 64,
          "difficulty": 2,
          "prompt": "Gọi x<sub>1</sub>, x<sub>2</sub> là hai nghiệm thực của phương trình 4<sup>x</sup> − 5·2<sup>x+1</sup> + 16 = 0. Giá trị của biểu thức P = x<sub>1</sub><sup>2</sup> + x<sub>2</sub><sup>2</sup> bằng:",
          "options": [
            "5.",
            "8.",
            "10.",
            "13."
          ],
          "answer": 2,
          "explanation": "Đặt t = 2<sup>x</sup> (t > 0), phương trình trở thành t<sup>2</sup> − 10t + 16 = 0 ⇔ t = 2 hoặc t = 8. Từ đó 2<sup>x</sup> = 2 ⇒ x<sub>1</sub> = 1 và 2<sup>x</sup> = 8 ⇒ x<sub>2</sub> = 3. Vậy P = 1<sup>2</sup> + 3<sup>2</sup> = 10."
        }
      ]
    },
    {
      "unitId": "P14-U-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Ma trận kề & Đường đi Euler",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-065",
          "number": 65,
          "difficulty": 2,
          "prompt": "Cho đồ thị vô hướng liên thông biểu diễn mạng lưới tuyến xe buýt hai chiều giữa 5 bến A, B, C, D, E qua ma trận kề sau:<div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Ma trận kề biểu diễn các tuyến xe buýt hai chiều giữa 5 bến A, B, C, D, E (1 = có tuyến nối trực tiếp, 0 = không nối trực tiếp)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Bến</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">A</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">B</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">C</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">D</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">E</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">A</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">B</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">C</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">D</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">E</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">0</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">1</td><td class=\"py-2 px-2.5 sm:px-3\">0</td></tr></tbody></table></div></div>Kết luận nào sau đây là <strong>đúng</strong> về đồ thị trên?",
          "options": [
            "Đồ thị có 8 cạnh, tồn tại đường đi Euler nối giữa A và B nhưng không có chu trình Euler.",
            "Đồ thị có 8 cạnh và tồn tại chu trình Euler đi qua mọi cạnh đúng một lần.",
            "Đồ thị có 16 cạnh và có đúng 4 đỉnh bậc lẻ.",
            "Đỉnh E có bậc lớn nhất bằng 4."
          ],
          "answer": 0,
          "explanation": "Tính tổng từng hàng: deg(A) = 3, deg(B) = 3, deg(C) = 4, deg(D) = 4, deg(E) = 2. Tổng bậc = 16 ⇒ số cạnh = 16 : 2 = 8. Đồ thị liên thông có đúng 2 đỉnh bậc lẻ là A và B nên tồn tại đường đi Euler nối giữa A và B, không có chu trình Euler."
        }
      ]
    },
    {
      "unitId": "P14-U-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Đường đi ngắn nhất",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-066",
          "number": 66,
          "difficulty": 3,
          "prompt": "Một mạng lưới vận chuyển gồm 6 trạm trung chuyển A, B, C, D, E, F nối bằng các tuyến đường hai chiều có độ dài (km) như sau: AB = 3, AC = 6, BC = 2, BD = 7, CD = 3, CE = 8, DE = 2, DF = 7, EF = 4. Độ dài quãng đường ngắn nhất từ trạm A đến trạm F bằng:",
          "options": [
            "13 km.",
            "14 km.",
            "15 km.",
            "16 km."
          ],
          "answer": 1,
          "explanation": "Áp dụng thuật toán Dijkstra từ đỉnh A: d(B) = 3; d(C) = min(6, d(B) + 2) = 5; d(D) = min(d(B) + 7, d(C) + 3) = 8; d(E) = min(d(C) + 8, d(D) + 2) = 10; d(F) = min(d(D) + 7, d(E) + 4) = min(15, 14) = 14 km (lộ trình A → B → C → D → E → F)."
        }
      ]
    },
    {
      "unitId": "P14-U-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Phương trình lượng giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-067",
          "number": 67,
          "difficulty": 2,
          "prompt": "Tổng tất cả các nghiệm của phương trình cos 2x − sin x = 0 trên đoạn [0; 2π] bằng:",
          "options": [
            "3π / 2.",
            "2π.",
            "5π / 2.",
            "3π."
          ],
          "answer": 2,
          "explanation": "Biến đổi cos 2x = 1 − 2sin<sup>2</sup>x ⇒ 2sin<sup>2</sup>x + sin x − 1 = 0 ⇔ sin x = 1/2 hoặc sin x = −1. Trên [0; 2π], phương trình có 3 nghiệm là x = π/6, x = 5π/6 và x = 3π/2. Tổng các nghiệm là (π/6 + 5π/6) + 3π/2 = π + 3π/2 = 5π/2."
        }
      ]
    },
    {
      "unitId": "P14-U-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ thức lượng trong tam giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-068",
          "number": 68,
          "difficulty": 2,
          "prompt": "Cho tam giác ABC có độ dài ba cạnh lần lượt là a = 13, b = 14, c = 15. Diện tích S và bán kính đường tròn nội tiếp r của tam giác ABC lần lượt bằng:",
          "options": [
            "S = 84 và r = 4.",
            "S = 84 và r = 6.",
            "S = 78 và r = 4.",
            "S = 90 và r = 4,5."
          ],
          "answer": 0,
          "explanation": "Nửa chu vi p = (13 + 14 + 15) / 2 = 21. Theo công thức Heron: S = √[21·(21−13)·(21−14)·(21−15)] = √(21·8·7·6) = √7.056 = 84. Bán kính đường tròn nội tiếp r = S / p = 84 / 21 = 4."
        }
      ]
    },
    {
      "unitId": "P14-U-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Giới hạn dạng 0/0 chứa căn thức",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-069",
          "number": 69,
          "difficulty": 2,
          "prompt": "Biết rằng các số thực a, b thỏa mãn giới hạn hữu hạn lim<sub>x→2</sub> [√(2x + 5) − a] / (x − 2) = b. Giá trị của biểu thức T = a + 3b bằng:",
          "options": [
            "3.",
            "4.",
            "5.",
            "6."
          ],
          "answer": 1,
          "explanation": "Để giới hạn hữu hạn khi mẫu tiến về 0 thì tử phải bằng 0 tại x = 2 ⇒ √(2·2 + 5) − a = 0 ⇒ a = 3. Nhân liên hợp: lim<sub>x→2</sub> (2x + 5 − 9) / [(x − 2)(√(2x + 5) + 3)] = lim<sub>x→2</sub> 2 / (√(2x + 5) + 3) = 2 / 6 = 1/3 ⇒ b = 1/3. Vậy T = 3 + 3·(1/3) = 4."
        }
      ]
    },
    {
      "unitId": "P14-U-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Đạo hàm - Tối ưu lợi nhuận kinh tế",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-070",
          "number": 70,
          "difficulty": 3,
          "prompt": "Một xưởng sản xuất bán x sản phẩm mỗi ngày với giá bán đơn vị p(x) = 500 − 2x (nghìn đồng/sản phẩm) và tổng chi phí sản xuất là C(x) = x<sup>2</sup> + 80x + 1.200 (nghìn đồng). Lợi nhuận tối đa mà xưởng có thể đạt được trong một ngày là:",
          "options": [
            "12,0 triệu đồng.",
            "13,5 triệu đồng.",
            "14,7 triệu đồng.",
            "15,0 triệu đồng."
          ],
          "answer": 1,
          "explanation": "Hàm lợi nhuận L(x) = x·p(x) − C(x) = x(500 − 2x) − (x<sup>2</sup> + 80x + 1.200) = −3x<sup>2</sup> + 420x − 1.200 (nghìn đồng). Đạo hàm L'(x) = −6x + 420 = 0 ⇔ x = 70 sản phẩm. Lợi nhuận tối đa L(70) = −3(4.900) + 420(70) − 1.200 = 13.500 nghìn đồng = 13,5 triệu đồng."
        }
      ]
    },
    {
      "unitId": "P14-U-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Tính chất tích phân hàm chẵn - hàm lẻ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Cho hàm số y = f(x) là hàm số chẵn và liên tục trên đoạn [−3; 3], biết ∫<sub>0</sub><sup>3</sup> f(x)dx = 5. Giá trị của tích phân I = ∫<sub>−3</sub><sup>3</sup> [2f(x) + 5x<sup>3</sup> + 1]dx bằng:",
          "options": [
            "16.",
            "20.",
            "26.",
            "32."
          ],
          "answer": 2,
          "explanation": "Vì f(x) là hàm chẵn trên đoạn đối xứng [−3; 3] nên ∫<sub>−3</sub><sup>3</sup> f(x)dx = 2∫<sub>0</sub><sup>3</sup> f(x)dx = 10. Vì 5x<sup>3</sup> là hàm lẻ nên ∫<sub>−3</sub><sup>3</sup> 5x<sup>3</sup>dx = 0. Ngoài ra ∫<sub>−3</sub><sup>3</sup> 1·dx = 3 − (−3) = 6. Vậy I = 2·10 + 0 + 6 = 26."
        }
      ]
    },
    {
      "unitId": "P14-U-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Diện tích hình phẳng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P14-072",
          "number": 72,
          "difficulty": 2,
          "prompt": "Cho hình phẳng S (gồm hai phần tô đậm S<sub>1</sub> và S<sub>2</sub>) giới hạn bởi đồ thị hàm số bậc ba y = x<sup>3</sup> − 3x và đường thẳng y = x như minh họa trong hình dưới đây:<div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><svg viewBox=\"0 0 360 225\" class=\"w-full max-w-[360px] mx-auto block\" role=\"img\" aria-label=\"Đồ thị hàm bậc ba y = x^3 - 3x và đường thẳng y = x\"><defs><linearGradient id=\"p14AreaGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#2563EB\" stop-opacity=\"0.32\"/><stop offset=\"100%\" stop-color=\"#2563EB\" stop-opacity=\"0.12\"/></linearGradient></defs><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"40\" y1=\"175\" x2=\"320\" y2=\"175\"/><line x1=\"40\" y1=\"145\" x2=\"320\" y2=\"145\"/><line x1=\"40\" y1=\"85\" x2=\"320\" y2=\"85\"/><line x1=\"40\" y1=\"55\" x2=\"320\" y2=\"55\"/><line x1=\"68\" y1=\"28\" x2=\"68\" y2=\"200\"/><line x1=\"124\" y1=\"28\" x2=\"124\" y2=\"200\"/><line x1=\"236\" y1=\"28\" x2=\"236\" y2=\"200\"/><line x1=\"292\" y1=\"28\" x2=\"292\" y2=\"200\"/></g><path d=\"M 68.0,175.0 L 70.8,161.95 L 73.6,149.77 L 76.4,138.45 L 79.2,127.96 L 82.0,118.28 L 84.8,109.39 L 87.6,101.26 L 90.4,93.88 L 93.2,87.22 L 96.0,81.25 L 98.8,75.96 L 101.6,71.32 L 104.4,67.31 L 107.2,63.91 L 110.0,61.09 L 112.8,58.84 L 115.6,57.13 L 118.4,55.93 L 121.2,55.23 L 124.0,55.0 L 126.8,55.22 L 129.6,55.87 L 132.4,56.92 L 135.2,58.36 L 138.0,60.16 L 140.8,62.29 L 143.6,64.74 L 146.4,67.48 L 149.2,70.49 L 152.0,73.75 L 154.8,77.23 L 157.6,80.92 L 160.4,84.79 L 163.2,88.81 L 166.0,92.97 L 168.8,97.24 L 171.6,101.6 L 174.4,106.03 L 177.2,110.5 L 180.0,115.0 L 68,175 Z\" fill=\"url(#p14AreaGrad)\"/><path d=\"M 180.0,115.0 L 182.8,119.5 L 185.6,123.97 L 188.4,128.4 L 191.2,132.76 L 194.0,137.03 L 196.8,141.19 L 199.6,145.21 L 202.4,149.08 L 205.2,152.77 L 208.0,156.25 L 210.8,159.51 L 213.6,162.52 L 216.4,165.26 L 219.2,167.71 L 222.0,169.84 L 224.8,171.64 L 227.6,173.08 L 230.4,174.13 L 233.2,174.78 L 236.0,175.0 L 238.8,174.77 L 241.6,174.07 L 244.4,172.87 L 247.2,171.16 L 250.0,168.91 L 252.8,166.09 L 255.6,162.69 L 258.4,158.68 L 261.2,154.04 L 264.0,148.75 L 266.8,142.78 L 269.6,136.12 L 272.4,128.74 L 275.2,120.61 L 278.0,111.72 L 280.8,102.04 L 283.6,91.55 L 286.4,80.23 L 289.2,68.05 L 292.0,55.0 L 180,115 Z\" fill=\"url(#p14AreaGrad)\"/><line x1=\"34\" y1=\"115\" x2=\"332\" y2=\"115\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"332,115 324,111 324,119\" fill=\"#334155\"/><line x1=\"180\" y1=\"208\" x2=\"180\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"180,18 176,26 184,26\" fill=\"#334155\"/><path d=\"M 59.6,219.65 L 62.4,203.83 L 65.2,188.95 L 68.0,175.0 L 70.8,161.95 L 73.6,149.77 L 76.4,138.45 L 79.2,127.96 L 82.0,118.28 L 84.8,109.39 L 87.6,101.26 L 90.4,93.88 L 93.2,87.22 L 96.0,81.25 L 98.8,75.96 L 101.6,71.32 L 104.4,67.31 L 107.2,63.91 L 110.0,61.09 L 112.8,58.84 L 115.6,57.13 L 118.4,55.93 L 121.2,55.23 L 124.0,55.0 L 126.8,55.22 L 129.6,55.87 L 132.4,56.92 L 135.2,58.36 L 138.0,60.16 L 140.8,62.29 L 143.6,64.74 L 146.4,67.48 L 149.2,70.49 L 152.0,73.75 L 154.8,77.23 L 157.6,80.92 L 160.4,84.79 L 163.2,88.81 L 166.0,92.97 L 168.8,97.24 L 171.6,101.6 L 174.4,106.03 L 177.2,110.5 L 180.0,115.0 L 182.8,119.5 L 185.6,123.97 L 188.4,128.4 L 191.2,132.76 L 194.0,137.03 L 196.8,141.19 L 199.6,145.21 L 202.4,149.08 L 205.2,152.77 L 208.0,156.25 L 210.8,159.51 L 213.6,162.52 L 216.4,165.26 L 219.2,167.71 L 222.0,169.84 L 224.8,171.64 L 227.6,173.08 L 230.4,174.13 L 233.2,174.78 L 236.0,175.0 L 238.8,174.77 L 241.6,174.07 L 244.4,172.87 L 247.2,171.16 L 250.0,168.91 L 252.8,166.09 L 255.6,162.69 L 258.4,158.68 L 261.2,154.04 L 264.0,148.75 L 266.8,142.78 L 269.6,136.12 L 272.4,128.74 L 275.2,120.61 L 278.0,111.72 L 280.8,102.04 L 283.6,91.55 L 286.4,80.23 L 289.2,68.05 L 292.0,55.0 L 294.8,41.05 L 297.6,26.17 L 300.4,10.35\" fill=\"none\" stroke=\"#1E3A8A\" stroke-width=\"2.4\"/><line x1=\"54.0\" y1=\"182.5\" x2=\"306.0\" y2=\"47.5\" stroke=\"#EA580C\" stroke-width=\"2.2\"/><line x1=\"68\" y1=\"175\" x2=\"68\" y2=\"115\" stroke=\"#64748B\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"292\" y1=\"55\" x2=\"292\" y2=\"115\" stroke=\"#64748B\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><circle cx=\"68\" cy=\"175\" r=\"4\" fill=\"#DC2626\"/><circle cx=\"180\" cy=\"115\" r=\"3.8\" fill=\"#DC2626\"/><circle cx=\"292\" cy=\"55\" r=\"4\" fill=\"#DC2626\"/><g font-family=\"system-ui, sans-serif\" font-size=\"11\" fill=\"#334155\"><text x=\"336\" y=\"119\" font-weight=\"700\">x</text><text x=\"186\" y=\"22\" font-weight=\"700\">y</text><text x=\"167\" y=\"129\">O</text><text x=\"62\" y=\"109\" font-weight=\"700\">−2</text><text x=\"289\" y=\"130\" font-weight=\"700\">2</text><text x=\"186\" y=\"59\" font-weight=\"700\">2</text><text x=\"162\" y=\"179\" font-weight=\"700\">−2</text><text x=\"58\" y=\"42\" fill=\"#1E3A8A\" font-weight=\"700\">y = x³ − 3x</text><text x=\"276\" y=\"40\" fill=\"#EA580C\" font-weight=\"700\">y = x</text><text x=\"122\" y=\"96\" fill=\"#1D4ED8\" font-weight=\"700\" font-size=\"12.5\">S₁</text><text x=\"228\" y=\"138\" fill=\"#1D4ED8\" font-weight=\"700\" font-size=\"12.5\">S₂</text></g></svg></div>Tổng diện tích S = S<sub>1</sub> + S<sub>2</sub> của hình phẳng trên bằng:",
          "options": [
            "4.",
            "6.",
            "8.",
            "12."
          ],
          "answer": 2,
          "explanation": "Hoành độ giao điểm thỏa mãn x<sup>3</sup> − 3x = x ⇔ x(x<sup>2</sup> − 4) = 0 ⇔ x ∈ {−2; 0; 2}. Do tính đối xứng qua gốc tọa độ O: S = 2∫<sub>0</sub><sup>2</sup> [x − (x<sup>3</sup> − 3x)]dx = 2∫<sub>0</sub><sup>2</sup> (4x − x<sup>3</sup>)dx = 2·(2x<sup>2</sup> − x<sup>4</sup>/4) |<sub>0</sub><sup>2</sup> = 2·(8 − 4) = 8."
        }
      ]
    },
    {
      "unitId": "P14-U-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Hệ bất phương trình bậc nhất hai ẩn - Quy hoạch tuyến tính",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Một hợp tác xã nông nghiệp pha trộn hai loại phân bón hữu cơ đóng bao loại A và loại B. Để làm 1 bao loại A cần 3 kg đạm hữu cơ và 1 kg kali sinh học; để làm 1 bao loại B cần 1 kg đạm hữu cơ và 2 kg kali sinh học. Trong đợt sản xuất này, kho chỉ còn tối đa 30 kg đạm hữu cơ và 20 kg kali sinh học.</p>",
      "questions": [
        {
          "id": "VACT27-P14-073",
          "number": 73,
          "difficulty": 1,
          "prompt": "Gọi x là số bao phân bón loại A và y là số bao phân bón loại B cần sản xuất (x, y ≥ 0). Hệ bất phương trình biểu diễn đầy đủ các ràng buộc nguyên liệu là:",
          "options": [
            "x + 3y ≤ 30; 2x + y ≤ 20; x ≥ 0; y ≥ 0.",
            "3x + y ≤ 20; x + 2y ≤ 30; x ≥ 0; y ≥ 0.",
            "3x + 2y ≤ 30; x + y ≤ 20; x ≥ 0; y ≥ 0.",
            "3x + y ≤ 30; x + 2y ≤ 20; x ≥ 0; y ≥ 0."
          ],
          "answer": 3,
          "explanation": "Lượng đạm hữu cơ sử dụng là 3x + y ≤ 30; lượng kali sinh học sử dụng là x + 2y ≤ 20; cùng điều kiện x ≥ 0, y ≥ 0."
        },
        {
          "id": "VACT27-P14-074",
          "number": 74,
          "difficulty": 2,
          "prompt": "Biết lợi nhuận thu được từ mỗi bao loại A là 50 nghìn đồng và mỗi bao loại B là 40 nghìn đồng. Lợi nhuận lớn nhất (nghìn đồng) hợp tác xã có thể thu được trong đợt sản xuất này là:",
          "options": [
            "500.",
            "600.",
            "640.",
            "700."
          ],
          "answer": 2,
          "explanation": "Miền nghiệm là tứ giác có các đỉnh O(0; 0), M(10; 0), N(0; 10) và giao điểm K(8; 6) của hệ 3x + y = 30 và x + 2y = 20. Tính L = 50x + 40y tại các đỉnh: L(O) = 0; L(M) = 500; L(N) = 400; L(K) = 50·8 + 40·6 = 640 nghìn đồng."
        }
      ]
    },
    {
      "unitId": "P14-U-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Cấp số nhân & Tổng cấp số nhân lùi vô hạn",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Một quả bóng cao su được thả rơi tự do theo phương thẳng đứng từ độ cao ban đầu h<sub>0</sub> = 25 m so với mặt sân phẳng. Giả sử sau mỗi lần chạm sân, quả bóng nảy lên đạt độ cao cực đại bằng đúng 60% (tức 3/5) độ cao cực đại của lần rơi ngay trước đó.</p>",
      "questions": [
        {
          "id": "VACT27-P14-075",
          "number": 75,
          "difficulty": 1,
          "prompt": "Độ cao cực đại mà quả bóng đạt được sau lần chạm sân thứ 3 bằng:",
          "options": [
            "5,4 m.",
            "6,0 m.",
            "9,0 m.",
            "15,0 m."
          ],
          "answer": 0,
          "explanation": "Độ cao sau lần nảy thứ n lập thành cấp số nhân với công bội q = 0,6: h<sub>1</sub> = 25 × 0,6 = 15 m; h<sub>2</sub> = 15 × 0,6 = 9 m; h<sub>3</sub> = 9 × 0,6 = 5,4 m."
        },
        {
          "id": "VACT27-P14-076",
          "number": 76,
          "difficulty": 3,
          "prompt": "Tổng quãng đường quả bóng đi được theo phương thẳng đứng kể từ lúc bắt đầu thả rơi cho đến khi dừng hẳn trên mặt sân bằng:",
          "options": [
            "62,5 m.",
            "75,0 m.",
            "100,0 m.",
            "125,0 m."
          ],
          "answer": 2,
          "explanation": "Tổng quãng đường gồm đoạn rơi ban đầu h<sub>0</sub> cộng hai lần tổng các đoạn nảy lên – rơi xuống tiếp theo: S = h<sub>0</sub> + 2(h<sub>1</sub> + h<sub>2</sub> + h<sub>3</sub> + ...) = 25 + 2 · [15 / (1 − 0,6)] = 25 + 2 · 37,5 = 100,0 m."
        }
      ]
    },
    {
      "unitId": "P14-U-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ không gian Oxyz",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Trong không gian tọa độ Oxyz, cho điểm A(3; −1; 4) và mặt phẳng (P): x − 2y + 2z − 4 = 0.</p>",
      "questions": [
        {
          "id": "VACT27-P14-077",
          "number": 77,
          "difficulty": 2,
          "prompt": "Gọi H(x<sub>0</sub>; y<sub>0</sub>; z<sub>0</sub>) là hình chiếu vuông góc của điểm A lên mặt phẳng (P). Giá trị của tổng x<sub>0</sub> + y<sub>0</sub> + z<sub>0</sub> bằng:",
          "options": [
            "3.",
            "4.",
            "5.",
            "6."
          ],
          "answer": 2,
          "explanation": "Đường thẳng d qua A và vuông góc với (P) nhận n<sub>P</sub> = (1; −2; 2) làm vectơ chỉ phương nên có phương trình tham số x = 3 + t, y = −1 − 2t, z = 4 + 2t. Thay vào (P): (3 + t) − 2(−1 − 2t) + 2(4 + 2t) − 4 = 0 ⇔ 9t + 9 = 0 ⇔ t = −1. Suy ra H(2; 1; 2) ⇒ x<sub>0</sub> + y<sub>0</sub> + z<sub>0</sub> = 5."
        },
        {
          "id": "VACT27-P14-078",
          "number": 78,
          "difficulty": 2,
          "prompt": "Gọi A' là điểm đối xứng với điểm A qua mặt phẳng (P). Độ dài đoạn thẳng OA' bằng:",
          "options": [
            "√10.",
            "3.",
            "√14.",
            "4."
          ],
          "answer": 0,
          "explanation": "Vì H(2; 1; 2) là trung điểm đoạn AA' nên A' = 2H − A = (2·2 − 3; 2·1 − (−1); 2·2 − 4) = (1; 3; 0). Do đó OA' = √(1<sup>2</sup> + 3<sup>2</sup> + 0<sup>2</sup>) = √10."
        }
      ]
    },
    {
      "unitId": "P14-U-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Khảo sát hàm bậc ba",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số bậc ba y = x<sup>3</sup> − 3x + m (với m là tham số thực) có đồ thị (C).</p>",
      "questions": [
        {
          "id": "VACT27-P14-079",
          "number": 79,
          "difficulty": 2,
          "prompt": "Khoảng cách giữa hai điểm cực trị A và B của đồ thị hàm số (C) bằng:",
          "options": [
            "2√3.",
            "2√5.",
            "4.",
            "4√2."
          ],
          "answer": 1,
          "explanation": "Đạo hàm y' = 3x<sup>2</sup> − 3 = 0 ⇔ x = −1 hoặc x = 1. Hai điểm cực trị là A(−1; m + 2) và B(1; m − 2). Khoảng cách AB = √[(1 − (−1))<sup>2</sup> + ((m − 2) − (m + 2))<sup>2</sup>] = √(4 + 16) = √20 = 2√5."
        },
        {
          "id": "VACT27-P14-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Với m = 1, hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn [−2; 2] bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "6."
          ],
          "answer": 2,
          "explanation": "Với m = 1, hàm số y = x<sup>3</sup> − 3x + 1 có hai điểm cực trị x = ±1 đều thuộc [−2; 2]. Tính các giá trị: y(−2) = −1; y(−1) = 3; y(1) = −1; y(2) = 3. Vậy Max = 3 và Min = −1 ⇒ Max − Min = 4."
        },
        {
          "id": "VACT27-P14-081",
          "number": 81,
          "difficulty": 3,
          "prompt": "Có bao nhiêu giá trị nguyên của tham số m thuộc đoạn [−5; 5] sao cho đồ thị (C) cắt trục hoành Ox tại <strong>đúng một điểm duy nhất</strong>?",
          "options": [
            "3.",
            "4.",
            "6.",
            "8."
          ],
          "answer": 2,
          "explanation": "Đồ thị hàm bậc ba có hai cực trị cắt trục hoành tại đúng 1 điểm ⇔ y<sub>CĐ</sub>·y<sub>CT</sub> > 0 ⇔ (m + 2)(m − 2) > 0 ⇔ m < −2 hoặc m > 2. Trên đoạn [−5; 5], các giá trị nguyên của m thỏa mãn là {−5; −4; −3; 3; 4; 5}, gồm đúng 6 giá trị."
        }
      ]
    },
    {
      "unitId": "P14-U-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Tổ hợp - Xác suất toàn phần & Công thức Bayes",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Một công ty rang xay cà phê có hai phân xưởng đóng gói cùng một dòng sản phẩm, phân loại thành hai hạng: <em>Thượng hạng</em> và <em>Tiêu chuẩn</em>. Phân xưởng I sản xuất 70% tổng số gói với tỉ lệ đạt Thượng hạng là 80%; phân xưởng II sản xuất 30% tổng số gói với tỉ lệ đạt Thượng hạng là 60%.</p>",
      "questions": [
        {
          "id": "VACT27-P14-082",
          "number": 82,
          "difficulty": 2,
          "prompt": "Lấy ngẫu nhiên 1 gói cà phê từ kho tổng của công ty. Xác suất để gói lấy ra đạt hạng <strong>Thượng hạng</strong> bằng:",
          "options": [
            "70%.",
            "72%.",
            "74%.",
            "76%."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức xác suất toàn phần: P(TH) = 0,70 × 0,80 + 0,30 × 0,60 = 0,56 + 0,18 = 0,74 = 74%."
        },
        {
          "id": "VACT27-P14-083",
          "number": 83,
          "difficulty": 3,
          "prompt": "Biết rằng gói cà phê lấy ngẫu nhiên thuộc hạng <strong>Tiêu chuẩn</strong> (không phải Thượng hạng), xác suất để gói đó do <strong>phân xưởng II</strong> sản xuất bằng:",
          "options": [
            "6 / 13.",
            "7 / 13.",
            "4 / 13.",
            "3 / 10."
          ],
          "answer": 0,
          "explanation": "Tỉ lệ hạng Tiêu chuẩn ở phân xưởng I là 20% và ở phân xưởng II là 40%. Xác suất toàn phần P(TC) = 1 − 0,74 = 0,26. Theo Bayes: P(PX2 | TC) = (0,30 × 0,40) / 0,26 = 0,12 / 0,26 = 6 / 13."
        },
        {
          "id": "VACT27-P14-084",
          "number": 84,
          "difficulty": 2,
          "prompt": "Một thùng quà mẫu gồm 12 gói cà phê, trong đó có 9 gói Thượng hạng và 3 gói Tiêu chuẩn. Lấy ngẫu nhiên đồng thời 2 gói từ thùng. Xác suất để lấy được <strong>đúng 1 gói Thượng hạng và 1 gói Tiêu chuẩn</strong> bằng:",
          "options": [
            "9 / 22.",
            "3 / 11.",
            "9 / 44.",
            "15 / 22."
          ],
          "answer": 0,
          "explanation": "Tổng số cách chọn 2 gói từ 12 gói là C(12, 2) = 66. Số cách chọn 1 gói Thượng hạng và 1 gói Tiêu chuẩn là C(9, 1)·C(3, 1) = 9 × 3 = 27. Xác suất bằng 27 / 66 = 9 / 22."
        }
      ]
    },
    {
      "unitId": "P14-U-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Đường tròn & Đường thẳng",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Trong mặt phẳng tọa độ Oxy, cho đường tròn (C): (x − 1)<sup>2</sup> + (y − 2)<sup>2</sup> = 25 có tâm I và đường thẳng d: 3x + 4y − 26 = 0.</p>",
      "questions": [
        {
          "id": "VACT27-P14-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Khoảng cách từ tâm I của đường tròn (C) đến đường thẳng d bằng:",
          "options": [
            "2.",
            "3.",
            "4.",
            "5."
          ],
          "answer": 1,
          "explanation": "Tâm đường tròn là I(1; 2) và bán kính R = 5. Khoảng cách d(I, d) = |3·1 + 4·2 − 26| / √(3<sup>2</sup> + 4<sup>2</sup>) = |−15| / 5 = 3."
        },
        {
          "id": "VACT27-P14-086",
          "number": 86,
          "difficulty": 2,
          "prompt": "Đường thẳng d cắt đường tròn (C) tại hai điểm phân biệt A và B. Độ dài dây cung AB bằng:",
          "options": [
            "4.",
            "6.",
            "8.",
            "10."
          ],
          "answer": 2,
          "explanation": "Áp dụng định lí Pythagore trong tam giác vuông tại trung điểm dây cung: AB = 2√(R<sup>2</sup> − d<sup>2</sup>) = 2√(5<sup>2</sup> − 3<sup>2</sup>) = 2 × 4 = 8."
        },
        {
          "id": "VACT27-P14-087",
          "number": 87,
          "difficulty": 2,
          "prompt": "Diện tích của tam giác IAB bằng:",
          "options": [
            "10.",
            "12.",
            "16.",
            "24."
          ],
          "answer": 1,
          "explanation": "Chiều cao từ đỉnh I xuống cạnh đáy AB chính là d(I, d) = 3, và độ dài đáy AB = 8 ⇒ S<sub>IAB</sub> = (1/2) · d · AB = (1/2) × 3 × 8 = 12."
        }
      ]
    },
    {
      "unitId": "P14-U-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian cổ điển - Hình chóp tam giác",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho hình chóp S.ABC có đáy ABC là tam giác đều cạnh a (a > 0). Cạnh bên SA vuông góc với mặt phẳng đáy (ABC) và SA = (a√3)/2. Gọi M là trung điểm cạnh BC.</p>",
      "questions": [
        {
          "id": "VACT27-P14-088",
          "number": 88,
          "difficulty": 1,
          "prompt": "Thể tích của khối chóp S.ABC bằng:",
          "options": [
            "a<sup>3</sup> / 8.",
            "a<sup>3</sup> / 4.",
            "(a<sup>3</sup>√3) / 8.",
            "(a<sup>3</sup>√3) / 12."
          ],
          "answer": 0,
          "explanation": "Diện tích tam giác đều ABC là S<sub>ABC</sub> = (a<sup>2</sup>√3)/4. Thể tích V = (1/3)·S<sub>ABC</sub>·SA = (1/3)·[(a<sup>2</sup>√3)/4]·[(a√3)/2] = (3a<sup>3</sup>) / 24 = a<sup>3</sup> / 8."
        },
        {
          "id": "VACT27-P14-089",
          "number": 89,
          "difficulty": 2,
          "prompt": "Góc giữa hai mặt phẳng (SBC) và (ABC) bằng:",
          "options": [
            "30°.",
            "45°.",
            "60°.",
            "75°."
          ],
          "answer": 1,
          "explanation": "Ta có BC ⊥ AM và BC ⊥ SA ⇒ BC ⊥ (SAM) ⇒ góc giữa (SBC) và (ABC) là ∠SMA. Vì ABC là tam giác đều cạnh a nên AM = (a√3)/2 = SA. Suy ra tam giác SAM vuông cân tại A ⇒ ∠SMA = 45°."
        },
        {
          "id": "VACT27-P14-090",
          "number": 90,
          "difficulty": 3,
          "prompt": "Khoảng cách từ đỉnh A đến mặt phẳng (SBC) bằng:",
          "options": [
            "(a√6) / 4.",
            "(a√6) / 2.",
            "(a√3) / 4.",
            "(a√2) / 2."
          ],
          "answer": 0,
          "explanation": "Vì BC ⊥ (SAM) nên kẻ AH ⊥ SM tại H thì AH ⊥ (SBC). Trong tam giác vuông cân SAM có cạnh góc vuông SA = AM = (a√3)/2, đường cao AH = SA / √2 = [(a√3)/2] / √2 = (a√6) / 4."
        }
      ]
    },
    {
      "unitId": "P14-U-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Sắp xếp vị trí theo tầng",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Một tòa nhà khởi nghiệp gồm 6 tầng đánh số từ <strong>Tầng 1</strong> (thấp nhất) đến <strong>Tầng 6</strong> (cao nhất) được bố trí cho 6 văn phòng khác nhau: <strong>J, K, L, M, N, P</strong> (mỗi tầng đúng 1 văn phòng). Việc bố trí tuân theo đầy đủ 5 quy tắc sau:</p><ul class='list-disc pl-5 space-y-1'><li>Văn phòng <strong>K</strong> phải nằm ngay phía trên văn phòng <strong>J</strong> (số tầng của K lớn hơn số tầng của J đúng 1).</li><li>Văn phòng <strong>L</strong> phải nằm ở tầng cao hơn văn phòng <strong>M</strong>.</li><li>Văn phòng <strong>N</strong> chỉ được đặt ở <strong>Tầng 2</strong> hoặc <strong>Tầng 4</strong>.</li><li>Văn phòng <strong>P</strong> phải nằm ở tầng thấp hơn văn phòng <strong>J</strong>.</li><li>Văn phòng <strong>M</strong> không được nằm liền kề với văn phòng <strong>N</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P14-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Thứ tự sắp xếp từ Tầng 1 đến Tầng 6 nào dưới đây là <strong>hợp lệ</strong>?",
          "options": [
            "M, P, L, N, J, K.",
            "P, M, N, J, K, L.",
            "M, L, J, K, P, N.",
            "P, N, L, M, J, K."
          ],
          "answer": 0,
          "explanation": "Kiểm tra các phương án: P–M–N–J–K–L sai vì N ở Tầng 3 (chỉ được Tầng 2 hoặc Tầng 4) và M liền kề N; M–L–J–K–P–N sai vì P cao hơn J và N ở Tầng 6; P–N–L–M–J–K sai vì L thấp hơn M. Thứ tự M, P, L, N, J, K thỏa mãn đủ 5 quy tắc."
        },
        {
          "id": "VACT27-P14-092",
          "number": 92,
          "difficulty": 3,
          "prompt": "Có tối đa bao nhiêu văn phòng khác nhau có thể được đặt ở <strong>Tầng 6</strong> (tầng cao nhất)?",
          "options": [
            "1.",
            "2.",
            "3.",
            "4."
          ],
          "answer": 1,
          "explanation": "Loại trừ từng văn phòng cho Tầng 6: J phải ngay dưới K ⇒ J ≠ 6; P < J ⇒ P ≠ 6; M < L ⇒ M ≠ 6; N chỉ ở Tầng 2 hoặc 4 ⇒ N ≠ 6. Chỉ có K và L có thể ở Tầng 6 (ví dụ M–P–L–N–J–K có K ở Tầng 6; P–N–J–K–M–L có L ở Tầng 6). Vậy có tối đa 2 văn phòng."
        },
        {
          "id": "VACT27-P14-093",
          "number": 93,
          "difficulty": 4,
          "prompt": "Nếu văn phòng <strong>N</strong> được đặt ở <strong>Tầng 2</strong> thì văn phòng nào sau đây <strong>bắt buộc</strong> phải đặt ở <strong>Tầng 5</strong>?",
          "options": [
            "J.",
            "K.",
            "L.",
            "M."
          ],
          "answer": 3,
          "explanation": "Khi N ở Tầng 2: vì M không liền kề N nên M ≠ 1 và M ≠ 3 ⇒ M ∈ {4; 5; 6}; mà L > M nên L ≥ 5 và M ∈ {4; 5}. Xét Tầng 1: không thể là M, không thể là L (vì L > M), không thể là K (vì K = J + 1), cũng không thể là J (vì P < J) ⇒ Tầng 1 bắt buộc là P. Còn 4 tầng {3, 4, 5, 6} cho J, K, M, L: Tầng 3 không thể là M và không thể là L (≥ 5), nên Tầng 3 bắt buộc là J, Tầng 4 là K ⇒ hai tầng còn lại bắt buộc là M ở Tầng 5 và L ở Tầng 6."
        }
      ]
    },
    {
      "unitId": "P14-U-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Chọn nhóm có điều kiện",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Hội đồng khoa học chọn đúng 4 đề tài vào vòng chung kết từ 4 đề tài Khoa học Tự nhiên (<strong>N, P, Q, R</strong>) và 3 đề tài Khoa học Xã hội (<strong>S, T, V</strong>). Danh sách 4 đề tài được chọn phải đáp ứng đủ các điều kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li>Phải chọn ít nhất 2 đề tài Tự nhiên và ít nhất 1 đề tài Xã hội.</li><li>Nếu chọn <strong>N</strong> thì phải chọn <strong>S</strong>.</li><li><strong>P</strong> và <strong>Q</strong> hoặc cùng được chọn, hoặc cùng không được chọn.</li><li>Nếu chọn <strong>R</strong> thì không được chọn <strong>T</strong>.</li><li><strong>S</strong> và <strong>V</strong> không thể cùng được chọn.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P14-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Tổ hợp 4 đề tài nào dưới đây là danh sách chung kết <strong>hợp lệ</strong>?",
          "options": [
            "P, Q, R, V.",
            "N, P, Q, V.",
            "P, Q, R, T.",
            "N, R, S, T."
          ],
          "answer": 0,
          "explanation": "Kiểm tra các tổ hợp: {N, P, Q, V} sai vì chọn N nhưng không chọn S; {P, Q, R, T} sai vì chọn R nhưng vẫn chọn T; {N, R, S, T} sai vì chọn cả R và T. Chỉ có {P, Q, R, V} thỏa mãn đủ 5 quy tắc."
        },
        {
          "id": "VACT27-P14-095",
          "number": 95,
          "difficulty": 3,
          "prompt": "Nếu đề tài <strong>N</strong> được chọn vào vòng chung kết thì ba đề tài còn lại <strong>bắt buộc</strong> phải là:",
          "options": [
            "P, Q và S.",
            "P, Q và T.",
            "P, R và S.",
            "R, S và V."
          ],
          "answer": 0,
          "explanation": "Vì N được chọn ⇒ S phải được chọn ⇒ V bị loại (S và V không cùng chọn). Nếu không chọn cặp (P, Q) thì còn lại duy nhất {R, T} để điền 2 suất, nhưng R và T không thể cùng chọn (quy tắc 4) → vô lý! Do đó bắt buộc phải chọn cả P và Q. Danh sách duy nhất là {N, P, Q, S}."
        },
        {
          "id": "VACT27-P14-096",
          "number": 96,
          "difficulty": 4,
          "prompt": "Cặp đề tài nào sau đây <strong>bắt buộc luôn phải có mặt</strong> trong mọi danh sách chung kết hợp lệ?",
          "options": [
            "N và S.",
            "P và Q.",
            "P và S.",
            "R và V."
          ],
          "answer": 1,
          "explanation": "Giả sử cặp (P, Q) không được chọn. Để đủ ít nhất 2 đề tài Tự nhiên, bắt buộc phải chọn cả N và R. Vì chọn N ⇒ phải chọn S ⇒ loại V; vì chọn R ⇒ loại T. Khi đó tổng số đề tài chọn tối đa chỉ gồm {N, R, S} = 3 đề tài < 4 (vô lý). Vậy cặp P và Q luôn bắt buộc phải có mặt."
        }
      ]
    },
    {
      "unitId": "P14-U-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Biểu đồ kết hợp Du lịch Nội địa & Quốc tế",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Biểu đồ sau thống kê lượng khách du lịch nội địa (cột xanh, trục trái) và lượng khách du lịch quốc tế (đường xanh ngọc, trục phải) đến quốc gia M trong giai đoạn 2021–2025 (đơn vị: triệu lượt khách).</p><div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><div class=\"text-xs sm:text-sm font-bold text-slate-700 mb-2 text-center\">Biểu đồ lượng khách du lịch nội địa và quốc tế (triệu lượt) của quốc gia M (2021–2025)</div><svg viewBox=\"0 0 440 250\" class=\"w-full max-w-[440px] mx-auto block\" role=\"img\" aria-label=\"Biểu đồ khách du lịch nội địa và quốc tế 2021-2025\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"52\" y1=\"182.1\" x2=\"386\" y2=\"182.1\"/><line x1=\"52\" y1=\"159.3\" x2=\"386\" y2=\"159.3\"/><line x1=\"52\" y1=\"136.4\" x2=\"386\" y2=\"136.4\"/><line x1=\"52\" y1=\"113.6\" x2=\"386\" y2=\"113.6\"/><line x1=\"52\" y1=\"90.7\" x2=\"386\" y2=\"90.7\"/><line x1=\"52\" y1=\"67.9\" x2=\"386\" y2=\"67.9\"/><line x1=\"52\" y1=\"45.0\" x2=\"386\" y2=\"45.0\"/></g><line x1=\"52\" y1=\"205\" x2=\"386\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"52\" y1=\"40\" x2=\"52\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.3\"/><line x1=\"386\" y1=\"40\" x2=\"386\" y2=\"205\" stroke=\"#059669\" stroke-width=\"1.3\"/><g font-family=\"system-ui, sans-serif\" font-size=\"10\" fill=\"#475569\"><text x=\"46\" y=\"208.5\" text-anchor=\"end\">0</text><text x=\"46\" y=\"185.6\" text-anchor=\"end\">20</text><text x=\"46\" y=\"162.8\" text-anchor=\"end\">40</text><text x=\"46\" y=\"139.9\" text-anchor=\"end\">60</text><text x=\"46\" y=\"117.1\" text-anchor=\"end\">80</text><text x=\"46\" y=\"94.2\" text-anchor=\"end\">100</text><text x=\"46\" y=\"71.4\" text-anchor=\"end\">120</text><text x=\"46\" y=\"48.5\" text-anchor=\"end\">140</text><text x=\"8\" y=\"32\" font-weight=\"700\" fill=\"#1D4ED8\">Nội địa (tr)</text></g><g font-family=\"system-ui, sans-serif\" font-size=\"10\" fill=\"#047857\"><text x=\"392\" y=\"208.5\" text-anchor=\"start\">0</text><text x=\"392\" y=\"185.6\" text-anchor=\"start\">4</text><text x=\"392\" y=\"162.8\" text-anchor=\"start\">8</text><text x=\"392\" y=\"139.9\" text-anchor=\"start\">12</text><text x=\"392\" y=\"117.1\" text-anchor=\"start\">16</text><text x=\"392\" y=\"94.2\" text-anchor=\"start\">20</text><text x=\"392\" y=\"71.4\" text-anchor=\"start\">24</text><text x=\"392\" y=\"48.5\" text-anchor=\"start\">28</text><text x=\"366\" y=\"32\" font-weight=\"700\" fill=\"#047857\">Quốc tế (tr)</text></g><g font-family=\"system-ui, sans-serif\"><rect x=\"72\" y=\"159.3\" width=\"36\" height=\"45.7\" rx=\"4\" fill=\"#3B82F6\" opacity=\"0.82\"/><text x=\"90\" y=\"173.3\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">40</text><text x=\"90\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2021</text><rect x=\"136\" y=\"113.6\" width=\"36\" height=\"91.4\" rx=\"4\" fill=\"#3B82F6\" opacity=\"0.82\"/><text x=\"154\" y=\"127.6\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">80</text><text x=\"154\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2022</text><rect x=\"200\" y=\"90.7\" width=\"36\" height=\"114.3\" rx=\"4\" fill=\"#3B82F6\" opacity=\"0.82\"/><text x=\"218\" y=\"104.7\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">100</text><text x=\"218\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2023</text><rect x=\"264\" y=\"79.3\" width=\"36\" height=\"125.7\" rx=\"4\" fill=\"#3B82F6\" opacity=\"0.82\"/><text x=\"282\" y=\"93.3\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">110</text><text x=\"282\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2024</text><rect x=\"328\" y=\"67.9\" width=\"36\" height=\"137.1\" rx=\"4\" fill=\"#3B82F6\" opacity=\"0.82\"/><text x=\"346\" y=\"81.9\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#FFFFFF\">120</text><text x=\"346\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">2025</text><polyline points=\"90,193.6 154,182.1 218,136.4 282,102.1 346,67.9\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.5\"/><circle cx=\"90\" cy=\"193.6\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#059669\" stroke-width=\"2.5\"/><text x=\"90\" y=\"184.6\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#047857\">2</text><circle cx=\"154\" cy=\"182.1\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#059669\" stroke-width=\"2.5\"/><text x=\"154\" y=\"173.1\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#047857\">4</text><circle cx=\"218\" cy=\"136.4\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#059669\" stroke-width=\"2.5\"/><text x=\"218\" y=\"127.4\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#047857\">12</text><circle cx=\"282\" cy=\"102.1\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#059669\" stroke-width=\"2.5\"/><text x=\"282\" y=\"93.1\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#047857\">18</text><circle cx=\"346\" cy=\"67.9\" r=\"4.2\" fill=\"#FFFFFF\" stroke=\"#059669\" stroke-width=\"2.5\"/><text x=\"346\" y=\"58.9\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#047857\">24</text></g><g font-family=\"system-ui, sans-serif\" font-size=\"10.5\" fill=\"#334155\"><rect x=\"78\" y=\"234\" width=\"12\" height=\"10\" rx=\"2\" fill=\"#3B82F6\" opacity=\"0.82\"/><text x=\"95\" y=\"243\">Khách nội địa (triệu lượt)</text><line x1=\"238\" y1=\"239\" x2=\"258\" y2=\"239\" stroke=\"#059669\" stroke-width=\"2.5\"/><circle cx=\"248\" cy=\"239\" r=\"3.2\" fill=\"#FFFFFF\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"264\" y=\"243\">Khách quốc tế (triệu lượt)</text></g></svg></div>",
      "questions": [
        {
          "id": "VACT27-P14-097",
          "number": 97,
          "difficulty": 1,
          "prompt": "Trong năm 2025, lượng khách du lịch quốc tế chiếm xấp xỉ bao nhiêu phần trăm trong <strong>tổng số lượt khách du lịch</strong> (nội địa + quốc tế) của quốc gia M?",
          "options": [
            "14,1%.",
            "16,7%.",
            "20,0%.",
            "24,0%."
          ],
          "answer": 1,
          "explanation": "Năm 2025 có 120 triệu lượt khách nội địa và 24 triệu lượt khách quốc tế ⇒ tổng cộng 144 triệu lượt khách. Tỉ trọng khách quốc tế = 24 / 144 × 100% = 1/6 ≈ 16,67% (xấp xỉ 16,7%)."
        },
        {
          "id": "VACT27-P14-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "Giả sử mức chi tiêu bình quân của mỗi lượt khách nội địa là <strong>2 triệu đồng</strong> và mỗi lượt khách quốc tế là <strong>25 triệu đồng</strong>. Tổng doanh thu du lịch của quốc gia M năm 2025 tăng bao nhiêu phần trăm so với năm 2023?",
          "options": [
            "40,0%.",
            "52,5%.",
            "68,0%.",
            "75,0%."
          ],
          "answer": 2,
          "explanation": "Doanh thu năm 2023 = 100×2 + 12×25 = 200 + 300 = 500 nghìn tỉ đồng. Doanh thu năm 2025 = 120×2 + 24×25 = 240 + 600 = 840 nghìn tỉ đồng. Tỉ lệ tăng = (840 − 500) / 500 × 100% = 340 / 500 × 100% = 68,0%."
        },
        {
          "id": "VACT27-P14-099",
          "number": 99,
          "difficulty": 2,
          "prompt": "Với mức chi tiêu bình quân như ở câu trên (2 triệu đồng/khách nội địa; 25 triệu đồng/khách quốc tế), khách quốc tế đóng góp khoảng bao nhiêu phần trăm trong tổng doanh thu du lịch năm 2025 của quốc gia M?",
          "options": [
            "58,3%.",
            "64,5%.",
            "71,4%.",
            "78,6%."
          ],
          "answer": 2,
          "explanation": "Năm 2025, doanh thu từ khách quốc tế là 24 × 25 = 600 nghìn tỉ đồng trên tổng doanh thu 840 nghìn tỉ đồng ⇒ tỉ trọng = 600 / 840 × 100% = 5/7 ≈ 71,43%."
        }
      ]
    },
    {
      "unitId": "P14-U-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Thống kê mẫu ghép nhóm",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Một nhà mạng khảo sát tốc độ tải xuống internet thực tế (đơn vị: Mbps) vào khung giờ tối tại 120 hộ gia đình đăng ký gói cước cáp quang tiêu chuẩn và thu được bảng tần số ghép nhóm sau:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng phân bố tốc độ tải xuống internet (Mbps) đo được tại 120 hộ gia đình</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Tốc độ tải xuống (Mbps)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Số hộ gia đình (tần số f)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[40; 60)</td><td class=\"py-2 px-2.5 sm:px-3\">12</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[60; 80)</td><td class=\"py-2 px-2.5 sm:px-3\">24</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[80; 100)</td><td class=\"py-2 px-2.5 sm:px-3\">42</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[100; 120)</td><td class=\"py-2 px-2.5 sm:px-3\">30</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[120; 140)</td><td class=\"py-2 px-2.5 sm:px-3\">12</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P14-100",
          "number": 100,
          "difficulty": 1,
          "prompt": "Tốc độ tải xuống trung bình (x̄) ước lượng của 120 hộ gia đình trên bằng:",
          "options": [
            "88,0 Mbps.",
            "90,0 Mbps.",
            "91,0 Mbps.",
            "92,5 Mbps."
          ],
          "answer": 2,
          "explanation": "Giá trị đại diện các nhóm là 50, 70, 90, 110, 130. Số trung bình x̄ = (50·12 + 70·24 + 90·42 + 110·30 + 130·12) / 120 = (600 + 1.680 + 3.780 + 3.300 + 1.560) / 120 = 10.920 / 120 = 91,0 Mbps."
        },
        {
          "id": "VACT27-P14-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Tứ phân vị thứ nhất (Q<sub>1</sub>) của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "72,0 Mbps.",
            "75,0 Mbps.",
            "77,5 Mbps.",
            "80,0 Mbps."
          ],
          "answer": 1,
          "explanation": "Cỡ mẫu N = 120 ⇒ vị trí Q<sub>1</sub> là N/4 = 30. Tần số tích lũy lần lượt: 12, 36, 78, 108, 120. Nhóm chứa Q<sub>1</sub> là [60; 80) với tần số tích lũy trước đó là 12, f = 24, độ rộng h = 20 ⇒ Q<sub>1</sub> = 60 + [(30 − 12) / 24] × 20 = 60 + 15 = 75,0 Mbps."
        },
        {
          "id": "VACT27-P14-102",
          "number": 102,
          "difficulty": 3,
          "prompt": "Khoảng tứ phân vị Δ<sub>Q</sub> = Q<sub>3</sub> − Q<sub>1</sub> của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "30,0 Mbps.",
            "31,5 Mbps.",
            "33,0 Mbps.",
            "35,0 Mbps."
          ],
          "answer": 2,
          "explanation": "Vị trí Q<sub>3</sub> là 3N/4 = 90, thuộc nhóm [100; 120) (tần số tích lũy nhóm trước là 78, f = 30, h = 20) ⇒ Q<sub>3</sub> = 100 + [(90 − 78) / 30] × 20 = 100 + 8 = 108,0 Mbps. Khoảng tứ phân vị Δ<sub>Q</sub> = Q<sub>3</sub> − Q<sub>1</sub> = 108,0 − 75,0 = 33,0 Mbps."
        }
      ]
    },
    {
      "unitId": "P14-U-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Chuẩn độ Acid – Base)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Để xác định nồng độ acetic acid (CH<sub>3</sub>COOH, M = 60 g/mol) trong một mẫu giấm ăn thương mại (coi các chất khác trong giấm không phản ứng với dung dịch kiềm), học sinh tiến hành thí nghiệm chuẩn độ theo các bước sau:</p><ul class='list-disc pl-5 space-y-1 mb-2'><li><strong>Bước 1:</strong> Dùng pipette hút chính xác <strong>10,0 mL</strong> giấm ăn nguyên chất cho vào bình định mức 100 mL, thêm nước cất đến vạch định mức và lắc đều (pha loãng đúng 10 lần).</li><li><strong>Bước 2:</strong> Lấy chính xác <strong>20,0 mL</strong> dung dịch giấm đã pha loãng cho vào bình tam giác, thêm 2 giọt chất chỉ thị <em>phenolphthalein</em>.</li><li><strong>Bước 3:</strong> Nhỏ từ từ dung dịch chuẩn <strong>NaOH 0,10 M</strong> từ burette xuống bình tam giác, lắc đều cho đến khi dung dịch xuất hiện màu hồng nhạt bền trong khoảng 30 giây thì dừng chuẩn độ.</li></ul><p>Lặp lại thí nghiệm 3 lần độc lập, thể tích dung dịch NaOH 0,10 M tiêu tốn lần lượt là <strong>15,95 mL</strong>; <strong>16,05 mL</strong> và <strong>16,00 mL</strong>. Biết khối lượng riêng của mẫu giấm ăn nguyên chất là <strong>D = 1,00 g/mL</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P14-103",
          "number": 103,
          "difficulty": 1,
          "prompt": "Trong phép chuẩn độ trên, vai trò của chất chỉ thị <em>phenolphthalein</em> (không màu trong môi trường acid/trung tính và chuyển hồng trong môi trường kiềm pH > 8,2) là gì?",
          "options": [
            "Giúp nhận biết trực quan điểm kết thúc chuẩn độ ngay khi dung dịch vừa chuyển sang môi trường kiềm nhẹ do dư một giọt NaOH.",
            "Trung hòa toàn bộ lượng acetic acid trong bình tam giác trước khi nhỏ NaOH.",
            "Làm chất xúc tác để phản ứng trung hòa giữa CH₃COOH và NaOH có thể xảy ra.",
            "Làm tăng khối lượng riêng của dung dịch giấm ăn lên 1,00 g/mL."
          ],
          "answer": 0,
          "explanation": "Phản ứng trung hòa CH<sub>3</sub>COOH + NaOH → CH<sub>3</sub>COONa + H<sub>2</sub>O không có sự đổi màu tự nhiên; phenolphthalein chuyển từ không màu sang hồng nhạt ngay khi vượt qua điểm tương đương (muối CH<sub>3</sub>COONa thủy phân tạo pH > 7 và dư nhẹ NaOH)."
        },
        {
          "id": "VACT27-P14-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Nồng độ mol của acetic acid trong mẫu giấm ăn <strong>nguyên chất</strong> ban đầu bằng:",
          "options": [
            "0,08 M.",
            "0,40 M.",
            "0,80 M.",
            "1,60 M."
          ],
          "answer": 2,
          "explanation": "Thể tích trung bình dung dịch NaOH = (15,95 + 16,05 + 16,00) / 3 = 16,00 mL. Theo tỉ lệ 1 : 1, nồng độ trong dung dịch pha loãng là C<sub>pha loãng</sub> = (0,10 × 16,00) / 20,0 = 0,080 M. Vì đã pha loãng 10 lần nên nồng độ giấm ăn nguyên chất là 0,080 × 10 = 0,80 M."
        },
        {
          "id": "VACT27-P14-105",
          "number": 105,
          "difficulty": 3,
          "prompt": "Nồng độ phần trăm theo khối lượng (C%) của acetic acid trong mẫu giấm ăn nguyên chất bằng:",
          "options": [
            "2,4%.",
            "3,6%.",
            "4,8%.",
            "6,0%."
          ],
          "answer": 2,
          "explanation": "Xét 1 lít (= 1.000 mL) giấm ăn nguyên chất: do D = 1,00 g/mL nên khối lượng dung dịch là 1.000 gam. Số mol CH<sub>3</sub>COOH = 0,80 mol ⇒ khối lượng chất tan = 0,80 × 60 = 48,0 gam ⇒ C% = (48,0 / 1.000) × 100% = 4,8%."
        }
      ]
    },
    {
      "unitId": "P14-U-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Động học & Động lực học chất điểm)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Một chiếc ô tô điện có tổng khối lượng <strong>m = 1.500 kg</strong> chạy thử nghiệm trên một đoạn đường thẳng nằm ngang từ trạng thái đứng yên. Đồ thị vận tốc v (m/s) theo thời gian t (s) trong suốt 40 giây chuyển động được ghi lại như hình dưới đây (biết quãng đường đi được bằng diện tích hình phẳng giới hạn bởi đồ thị v(t) và trục thời gian Ot):</p><div class=\"my-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto\"><div class=\"text-xs sm:text-sm font-bold text-slate-700 mb-2 text-center\">Đồ thị vận tốc v (m/s) theo thời gian t (s) của ô tô điện chuyển động thẳng</div><svg viewBox=\"0 0 380 228\" class=\"w-full max-w-[380px] mx-auto block\" role=\"img\" aria-label=\"Đồ thị vận tốc thời gian v(t) dạng hình thang từ 0 đến 40 giây\"><g stroke=\"#E2E8F0\" stroke-width=\"1\"><line x1=\"58\" y1=\"160\" x2=\"350\" y2=\"160\"/><line x1=\"58\" y1=\"130\" x2=\"350\" y2=\"130\"/><line x1=\"58\" y1=\"100\" x2=\"350\" y2=\"100\"/><line x1=\"58\" y1=\"70\" x2=\"350\" y2=\"70\"/><line x1=\"128\" y1=\"42\" x2=\"128\" y2=\"190\"/><line x1=\"198\" y1=\"42\" x2=\"198\" y2=\"190\"/><line x1=\"268\" y1=\"42\" x2=\"268\" y2=\"190\"/><line x1=\"338\" y1=\"42\" x2=\"338\" y2=\"190\"/></g><polygon points=\"58,190 128,70 268,70 338,190\" fill=\"#2563EB\" opacity=\"0.14\"/><line x1=\"46\" y1=\"190\" x2=\"362\" y2=\"190\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"362,190 354,186 354,194\" fill=\"#334155\"/><line x1=\"58\" y1=\"202\" x2=\"58\" y2=\"22\" stroke=\"#334155\" stroke-width=\"1.6\"/><polygon points=\"58,22 54,30 62,30\" fill=\"#334155\"/><line x1=\"128\" y1=\"70\" x2=\"128\" y2=\"190\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><line x1=\"268\" y1=\"70\" x2=\"268\" y2=\"190\" stroke=\"#64748B\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polyline points=\"58,190 128,70 268,70 338,190\" fill=\"none\" stroke=\"#1E3A8A\" stroke-width=\"2.6\"/><circle cx=\"58\" cy=\"190\" r=\"3.8\" fill=\"#1E3A8A\"/><circle cx=\"128\" cy=\"70\" r=\"4.2\" fill=\"#DC2626\"/><circle cx=\"268\" cy=\"70\" r=\"4.2\" fill=\"#DC2626\"/><circle cx=\"338\" cy=\"190\" r=\"3.8\" fill=\"#1E3A8A\"/><g font-family=\"system-ui, sans-serif\" font-size=\"11\" fill=\"#334155\"><text x=\"66\" y=\"30\" font-weight=\"700\">v (m/s)</text><text x=\"352\" y=\"209\" font-weight=\"700\">t (s)</text><text x=\"45\" y=\"205\">O</text><text x=\"50\" y=\"134\" text-anchor=\"end\">10</text><text x=\"50\" y=\"74\" text-anchor=\"end\" font-weight=\"700\">20</text><text x=\"128\" y=\"207\" text-anchor=\"middle\" font-weight=\"700\">10</text><text x=\"198\" y=\"207\" text-anchor=\"middle\">20</text><text x=\"268\" y=\"207\" text-anchor=\"middle\" font-weight=\"700\">30</text><text x=\"338\" y=\"207\" text-anchor=\"middle\" font-weight=\"700\">40</text><text x=\"128\" y=\"60\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#DC2626\">A</text><text x=\"268\" y=\"60\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#DC2626\">B</text><text x=\"346\" y=\"182\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#1E3A8A\">C</text></g></svg></div>",
      "questions": [
        {
          "id": "VACT27-P14-106",
          "number": 106,
          "difficulty": 1,
          "prompt": "Gia tốc của ô tô trong giai đoạn tăng tốc OA (từ t = 0 s đến t = 10 s) và giai đoạn giảm tốc BC (từ t = 30 s đến t = 40 s) lần lượt là:",
          "options": [
            "+2,0 m/s² và −2,0 m/s².",
            "+1,0 m/s² và −1,0 m/s².",
            "+2,0 m/s² và 0 m/s².",
            "+20 m/s² và −20 m/s²."
          ],
          "answer": 0,
          "explanation": "Giai đoạn OA: a<sub>1</sub> = (20 − 0) / (10 − 0) = +2,0 m/s<sup>2</sup>. Giai đoạn BC: a<sub>3</sub> = (0 − 20) / (40 − 30) = −2,0 m/s<sup>2</sup>."
        },
        {
          "id": "VACT27-P14-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Tổng quãng đường ô tô đi được và tốc độ trung bình của ô tô trong suốt 40 giây thử nghiệm lần lượt là:",
          "options": [
            "600 m và 15,0 m/s.",
            "800 m và 20,0 m/s.",
            "500 m và 12,5 m/s.",
            "600 m và 20,0 m/s."
          ],
          "answer": 0,
          "explanation": "Quãng đường bằng diện tích hình thang OABC có đáy lớn 40 s, đáy nhỏ (30 − 10) = 20 s và chiều cao 20 m/s: S = [(40 + 20) × 20] / 2 = 600 m. Tốc độ trung bình v<sub>tb</sub> = 600 / 40 = 15,0 m/s."
        },
        {
          "id": "VACT27-P14-108",
          "number": 108,
          "difficulty": 3,
          "prompt": "Giả sử tổng lực cản chuyển động (ma sát và cản không khí) tác dụng lên xe có độ lớn không đổi F<sub>c</sub> = 1.000 N. Độ lớn lực kéo F<sub>k</sub> của động cơ và công A<sub>k</sub> mà lực kéo thực hiện trong 10 giây đầu tiên (đoạn OA) lần lượt là:",
          "options": [
            "4.000 N và 400 kJ.",
            "3.000 N và 300 kJ.",
            "4.000 N và 800 kJ.",
            "2.000 N và 200 kJ."
          ],
          "answer": 0,
          "explanation": "Theo định luật II Newton trên đoạn OA: F<sub>k</sub> − F<sub>c</sub> = m·a<sub>1</sub> ⇒ F<sub>k</sub> = 1.500 × 2,0 + 1.000 = 4.000 N. Quãng đường đi được trong 10 giây đầu là s<sub>1</sub> = (1/2) × 10 × 20 = 100 m ⇒ công lực kéo A<sub>k</sub> = F<sub>k</sub>·s<sub>1</sub> = 4.000 × 100 = 400.000 J = 400 kJ."
        }
      ]
    },
    {
      "unitId": "P14-U-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Thẩm thấu & Trao đổi nước qua màng tế bào)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Thẩm thấu là sự khuếch tán của các phân tử nước qua màng bán thấm từ nơi có nồng độ chất tan thấp (môi trường nhược trương) sang nơi có nồng độ chất tan cao (môi trường ưu trương). Khi đặt tế bào thực vật vào môi trường đẳng trương (nồng độ chất tan bằng dịch bào), lượng nước đi vào và đi ra khỏi tế bào cân bằng nhau nên khối lượng mô thực vật không đổi. Một nhóm học sinh cắt 5 thanh khoai tây tươi hoàn toàn giống nhau (mỗi thanh nặng đúng 5,00 g), ngâm vào 5 ống nghiệm chứa các dung dịch đường sucrose có nồng độ khác nhau ở 25 °C trong 60 phút, sau đó thấm khô bề mặt và cân lại thu được bảng số liệu:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng kết quả thay đổi khối lượng các thanh khoai tây đồng kích thước sau 60 phút ngâm trong dung dịch sucrose ở 25 °C</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Ống nghiệm</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Nồng độ sucrose (M)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Khối lượng ban đầu (g)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Khối lượng sau 60 phút (g)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Mức biến đổi (%)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Ống 1</td><td class=\"py-2 px-2.5 sm:px-3\">0,0 (nước cất)</td><td class=\"py-2 px-2.5 sm:px-3\">5,00</td><td class=\"py-2 px-2.5 sm:px-3\">5,65</td><td class=\"py-2 px-2.5 sm:px-3\">+13,0%</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Ống 2</td><td class=\"py-2 px-2.5 sm:px-3\">0,2</td><td class=\"py-2 px-2.5 sm:px-3\">5,00</td><td class=\"py-2 px-2.5 sm:px-3\">5,20</td><td class=\"py-2 px-2.5 sm:px-3\">+4,0%</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Ống 3</td><td class=\"py-2 px-2.5 sm:px-3\">0,3</td><td class=\"py-2 px-2.5 sm:px-3\">5,00</td><td class=\"py-2 px-2.5 sm:px-3\">5,00</td><td class=\"py-2 px-2.5 sm:px-3\">0,0%</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Ống 4</td><td class=\"py-2 px-2.5 sm:px-3\">0,5</td><td class=\"py-2 px-2.5 sm:px-3\">5,00</td><td class=\"py-2 px-2.5 sm:px-3\">4,55</td><td class=\"py-2 px-2.5 sm:px-3\">−9,0%</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Ống 5</td><td class=\"py-2 px-2.5 sm:px-3\">0,8</td><td class=\"py-2 px-2.5 sm:px-3\">5,00</td><td class=\"py-2 px-2.5 sm:px-3\">4,10</td><td class=\"py-2 px-2.5 sm:px-3\">−18,0%</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P14-109",
          "number": 109,
          "difficulty": 1,
          "prompt": "Từ bảng số liệu thực nghiệm, nồng độ chất tan ước tính bên trong dịch bào của mẫu củ khoai tây trên xấp xỉ bằng:",
          "options": [
            "0,0 M.",
            "0,2 M.",
            "0,3 M.",
            "0,5 M."
          ],
          "answer": 2,
          "explanation": "Ở Ống 3 (nồng độ sucrose 0,3 M), khối lượng thanh khoai tây giữ nguyên 5,00 g (biến đổi 0,0%), chứng tỏ dung dịch 0,3 M là môi trường đẳng trương với dịch bào khoai tây."
        },
        {
          "id": "VACT27-P14-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Nhận xét nào sau đây mô tả <strong>đúng</strong> trạng thái tế bào khoai tây ở Ống 1 (nước cất) và Ống 5 (sucrose 0,8 M) sau 60 phút ngâm?",
          "options": [
            "Tế bào ở Ống 5 hút thêm đường sucrose vào không bào nên tăng khối lượng lên 5,65 g.",
            "Tế bào ở Ống 1 bị vỡ tung hoàn toàn vì màng sinh chất không chịu được áp suất nước.",
            "Cả Ống 1 và Ống 5 đều là môi trường ưu trương so với tế bào khoai tây.",
            "Tế bào ở Ống 1 hút nước căng phồng (nhưng không bị vỡ nhờ thành tế bào cellulose), còn tế bào ở Ống 5 mất nước mạnh và xảy ra hiện tượng co nguyên sinh."
          ],
          "answer": 3,
          "explanation": "Ống 1 (nước cất) là môi trường nhược trương ⇒ tế bào hút nước trương lên nhưng thành tế bào cellulose vững chắc giúp tế bào không bị vỡ. Ống 5 (0,8 M > 0,3 M) là môi trường ưu trương mạnh ⇒ tế bào mất nước (giảm 18% khối lượng) gây co nguyên sinh."
        },
        {
          "id": "VACT27-P14-111",
          "number": 111,
          "difficulty": 3,
          "prompt": "Nếu lấy thanh khoai tây ở Ống 5 (sau 60 phút ngâm trong dung dịch 0,8 M, tế bào vẫn còn sống) rửa nhanh rồi chuyển sang ngâm trong <strong>Ống 1 (nước cất)</strong>, hiện tượng nào sẽ xảy ra?",
          "options": [
            "Thanh khoai tây tiếp tục mất thêm nước và khối lượng giảm xuống dưới 4,10 g.",
            "Nước sẽ thẩm thấu trở lại vào trong tế bào, hiện tượng phản co nguyên sinh diễn ra và khối lượng thanh khoai tây tăng trở lại.",
            "Đường sucrose bên ngoài nước cất sẽ khuếch tán mạnh vào tế bào.",
            "Khối lượng thanh khoai tây giữ nguyên tuyệt đối ở mức 4,10 g vì màng tế bào đã ngừng trao đổi nước."
          ],
          "answer": 1,
          "explanation": "Khi tế bào đang co nguyên sinh (còn sống) được đưa sang môi trường nhược trương (nước cất), nước lại thẩm thấu từ ngoài vào dịch bào gây hiện tượng phản co nguyên sinh, giúp tế bào căng trở lại và tăng khối lượng."
        }
      ]
    },
    {
      "unitId": "P14-U-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Hạ tầng cao tốc & Liên kết vùng ở Việt Nam)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Với hình thể lãnh thổ kéo dài theo chiều Bắc – Nam hơn 1.650 km nhưng chiều ngang hẹp, hệ thống giao thông trục dọc luôn giữ vai trò huyết mạch trong tổ chức lãnh thổ kinh tế Việt Nam. Trước đây, tuyến Quốc lộ 1 và tuyến đường sắt Bắc – Nam đơn tuyến thường xuyên quá tải, khiến chi phí logistics của Việt Nam duy trì ở mức cao so với trung bình khu vực, làm giảm sức cạnh tranh của hàng nông sản và công nghiệp chế biến xuất khẩu.</p><p>Trong giai đoạn 2021–2026, Việt Nam đã đẩy nhanh đầu tư mạng lưới <strong>đường bộ cao tốc Bắc – Nam phía Đông</strong> cùng các tuyến cao tốc trục ngang kết nối vùng Tây Nguyên, Trung du miền núi phía Bắc và Đồng bằng sông Cửu Long với các cảng biển nước sâu và sân bay quốc tế. Việc rút ngắn thời gian vận chuyển từ các trung tâm sản xuất vệ tinh đến các cực tăng trưởng kinh tế như Hà Nội, Đà Nẵng, TP. Hồ Chí Minh không chỉ giảm trực tiếp chi phí vận tải mà còn thúc đẩy phân bố lại các khu công nghiệp về các tỉnh lân cận, giảm áp lực quá tải dân số cho các siêu đô thị.</p>",
      "questions": [
        {
          "id": "VACT27-P14-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Theo đoạn 1, hạn chế của hạ tầng giao thông trục dọc trước đây đã gây ra tác động kinh tế trực tiếp nào?",
          "options": [
            "Làm cho chiều dài lãnh thổ Việt Nam theo chiều Bắc – Nam bị thu hẹp lại.",
            "Ngăn cản hoàn toàn việc hình thành các vùng sản xuất nông sản ở phía Nam.",
            "Khiến các cảng biển nước sâu không thể tiếp nhận tàu hàng quốc tế.",
            "Làm chi phí logistics duy trì ở mức cao và giảm sức cạnh tranh của hàng hóa xuất khẩu Việt Nam."
          ],
          "answer": 3,
          "explanation": "Đoạn 1 nêu rõ sự quá tải của Quốc lộ 1 và đường sắt đơn tuyến khiến chi phí logistics cao, từ đó làm giảm sức cạnh tranh của hàng nông sản và công nghiệp chế biến xuất khẩu."
        },
        {
          "id": "VACT27-P14-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Ý nghĩa quan trọng nhất của việc xây dựng đồng bộ <strong>các tuyến cao tốc trục ngang</strong> song song với trục dọc Bắc – Nam là gì?",
          "options": [
            "Thay thế hoàn toàn vai trò vận tải của đường thủy nội địa và đường hàng không.",
            "Tăng cường liên kết nội địa, kết nối vùng Tây Nguyên, miền núi phía Bắc và ĐBSCL trực tiếp với hệ thống cảng biển nước sâu và sân bay quốc tế.",
            "Tập trung toàn bộ dân cư cả nước dồn về sinh sống tại ba đô thị Hà Nội, Đà Nẵng và TP. Hồ Chí Minh.",
            "Tách biệt các tỉnh miền núi khỏi mạng lưới lưu thông hàng hóa ven biển."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 chỉ rõ các tuyến cao tốc trục ngang giúp kết nối các vùng nội địa (Tây Nguyên, Trung du miền núi phía Bắc, ĐBSCL) ra cửa ngõ biển và hàng không quốc tế."
        },
        {
          "id": "VACT27-P14-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Theo đoạn 2, việc rút ngắn thời gian kết nối giữa các đô thị trung tâm và các tỉnh vệ tinh mang lại lợi ích xã hội – đô thị nào sau đây?",
          "options": [
            "Làm chấm dứt quá trình đô thị hóa tại các tỉnh vùng ven.",
            "Thúc đẩy phân bố lại các khu công nghiệp về các tỉnh lân cận và giảm áp lực quá tải dân số cho các siêu đô thị.",
            "Bắt buộc mọi doanh nghiệp công nghiệp phải đóng cửa nhà máy tại các tỉnh lân cận.",
            "Làm tăng thời gian lưu thông hàng hóa từ vùng sản xuất tới cảng biển."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 nêu rõ hạ tầng cao tốc giúp phân tán các khu công nghiệp ra các tỉnh vệ tinh, qua đó giảm áp lực quá tải dân số và hạ tầng cho các siêu đô thị."
        }
      ]
    },
    {
      "unitId": "P14-U-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Cách mạng tháng Tám năm 1945)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Tháng 8 năm 1945, khi phát xít Nhật tuyên bố đầu hàng quân Đồng minh không điều kiện (15/8/1945), bộ máy cai trị của Nhật và chính quyền thân Nhật ở Đông Dương lập tức rơi vào tình trạng tê liệt, hoang mang tột độ. Chớp lấy thời cơ lịch sử “ngàn năm có một” trước khi quân Đồng minh kéo vào giải giáp quân Nhật, Đảng Cộng sản Đông Dương và Mặt trận Việt Minh đã kịp thời phát động lệnh <strong>Tổng khởi nghĩa</strong> trên phạm vi cả nước.</p><p>Chỉ trong vòng khoảng hai tuần lễ (từ 14/8 đến 28/8/1945), nhân dân cả nước đã đồng loạt vùng dậy giành chính quyền thắng lợi nhanh chóng và ít đổ máu — tiêu biểu là thắng lợi tại Hà Nội (19/8), Huế (23/8) và Sài Gòn (25/8). Ngày <strong>2/9/1945</strong>, tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh trịnh trọng đọc bản <em>Tuyên ngôn Độc lập</em>, khai sinh nước <strong>Việt Nam Dân chủ Cộng hòa</strong> — nhà nước dân chủ nhân dân đầu tiên ở Đông Nam Á, chấm dứt hơn 80 năm đô hộ của thực dân Pháp, ách thống trị của phát xít Nhật và hàng nghìn năm chế độ quân chủ chuyên chế.</p>",
      "questions": [
        {
          "id": "VACT27-P14-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Điều kiện khách quan trực tiếp tạo nên thời cơ “ngàn năm có một” cho Tổng khởi nghĩa tháng Tám năm 1945 là sự kiện nào?",
          "options": [
            "Quân Đồng minh đã hoàn tất việc giải giáp toàn bộ quân Nhật tại Việt Nam.",
            "Phát xít Nhật tuyên bố đầu hàng quân Đồng minh không điều kiện khiến bộ máy cai trị ở Đông Dương tê liệt.",
            "Chiến tranh thế giới thứ hai mới bắt đầu bùng nổ tại châu Âu.",
            "Thực dân Pháp tự nguyện trao trả độc lập hoàn toàn cho các nước Đông Dương."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 chỉ rõ sự kiện Nhật đầu hàng Đồng minh (15/8/1945) làm bộ máy thống trị tê liệt trước khi quân Đồng minh kịp kéo vào Đông Dương đã tạo ra thời cơ lịch sử ngàn năm có một."
        },
        {
          "id": "VACT27-P14-116",
          "number": 116,
          "difficulty": 2,
          "prompt": "Ba mốc thắng lợi tiêu biểu mang tính quyết định đối với tiến trình Tổng khởi nghĩa tháng Tám năm 1945 theo đúng trình tự thời gian là:",
          "options": [
            "Hà Nội (14/8) → Sài Gòn (19/8) → Huế (28/8).",
            "Huế (19/8) → Hà Nội (23/8) → Sài Gòn (25/8).",
            "Sài Gòn (19/8) → Huế (23/8) → Hà Nội (25/8).",
            "Hà Nội (19/8) → Huế (23/8) → Sài Gòn (25/8)."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 nêu chính xác thứ tự 3 đô thị trung tâm giành chính quyền: Hà Nội (19/8), Huế (23/8) và Sài Gòn (25/8/1945)."
        },
        {
          "id": "VACT27-P14-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Ý nghĩa lịch sử to lớn nhất của sự kiện ngày 2/9/1945 tại Quảng trường Ba Đình là gì?",
          "options": [
            "Thiết lập chế độ quân chủ lập hiến mới tại kinh đô Huế.",
            "Khai sinh nước Việt Nam Dân chủ Cộng hòa — nhà nước dân chủ nhân dân đầu tiên ở Đông Nam Á, chấm dứt ách thống trị thực dân, phát xít và chế độ quân chủ chuyên chế.",
            "Ký kết hiệp định gia nhập Hiệp hội các quốc gia Đông Nam Á (ASEAN).",
            "Chính thức mở đầu cuộc kháng chiến chống đế quốc Mỹ tại miền Nam."
          ],
          "answer": 1,
          "explanation": "Bản Tuyên ngôn Độc lập ngày 2/9/1945 khai sinh nước Việt Nam Dân chủ Cộng hòa, mở ra kỷ nguyên độc lập, tự do cho dân tộc Việt Nam và xóa bỏ đồng thời chế độ thực dân, phát xít, phong kiến."
        }
      ]
    },
    {
      "unitId": "P14-U-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Lạm phát, Thất nghiệp & Điều tiết vĩ mô)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Trong một nền kinh tế thị trường, chỉ số giá tiêu dùng (CPI) đo lường mức biến động giá cả chung của giỏ hàng hóa, dịch vụ thiết yếu. Khi mức giá chung tăng liên tục trong một thời gian dài gây suy giảm sức mua của đồng tiền, nền kinh tế rơi vào trạng thái <strong>lạm phát</strong>. Lạm phát ở mức độ vừa phải (thường dưới 4–5%/năm) có thể kích thích nhẹ hoạt động sản xuất kinh doanh; ngược lại, lạm phát phi mã làm đời sống người làm công ăn lương sụt giảm nghiêm trọng và gây bất ổn môi trường đầu tư.</p><p>Giả sử tại quốc gia X, do chi phí nhiên liệu đầu vào thế giới tăng vọt kết hợp với lượng tiền lưu thông mở rộng quá nhanh, tỷ lệ lạm phát trong năm đã vọt lên mức <strong>12%/năm</strong>. Để kiềm chế lạm phát và ổn định kinh tế vĩ mô, Ngân hàng Trung ương quốc gia X đã triển khai chính sách tiền tệ thắt chặt (tăng lãi suất điều hành và giảm tốc độ tăng trưởng tín dụng), đồng thời Chính phủ rà soát cắt giảm các khoản chi tiêu công chưa cấp thiết và tạm thời giảm thuế bảo vệ môi trường đối với xăng dầu để hạ chi phí vận tải cho doanh nghiệp.</p>",
      "questions": [
        {
          "id": "VACT27-P14-118",
          "number": 118,
          "difficulty": 1,
          "prompt": "Theo đoạn thông tin, bản chất của hiện tượng <strong>lạm phát</strong> là gì?",
          "options": [
            "Sự tăng mạnh sức mua của đồng tiền khi mức giá chung giảm liên tục.",
            "Sự tăng giá đột ngột của duy nhất một mặt hàng nông sản trong một ngày do mất mùa.",
            "Tình trạng người lao động tự nguyện nghỉ việc để chuyển sang ngành nghề khác.",
            "Sự tăng lên liên tục của mức giá chung các hàng hóa, dịch vụ trong thời gian dài làm suy giảm sức mua của đồng tiền."
          ],
          "answer": 3,
          "explanation": "Đoạn 1 định nghĩa trực tiếp lạm phát là sự tăng liên tục của mức giá chung trong một thời gian dài, kéo theo sự sụt giảm sức mua của đồng tiền."
        },
        {
          "id": "VACT27-P14-119",
          "number": 119,
          "difficulty": 2,
          "prompt": "Việc Ngân hàng Trung ương quốc gia X <strong>tăng lãi suất điều hành</strong> nhằm tác động kiềm chế lạm phát thông qua cơ chế trực tiếp nào?",
          "options": [
            "Buộc mọi doanh nghiệp phải tăng giá bán lẻ thêm ít nhất 12%.",
            "Bơm thêm thật nhiều tiền mặt ra thị trường để mọi người chi tiêu nhiều hơn.",
            "Khuyến khích người dân gửi tiết kiệm và làm tăng chi phí vay vốn, từ đó giảm lượng tiền lưu thông và hạ nhiệt tổng cầu quá nóng.",
            "Xóa bỏ hoàn toàn hoạt động của các ngân hàng thương mại trong nước."
          ],
          "answer": 2,
          "explanation": "Tăng lãi suất điều hành (chính sách tiền tệ thắt chặt) hút bớt tiền từ lưu thông vào hệ thống ngân hàng và hạn chế vay mượn đầu cơ, giúp hạ nhiệt tổng cầu và kiềm chế đà tăng giá."
        },
        {
          "id": "VACT27-P14-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Biện pháp Chính phủ quốc gia X <strong>tạm thời giảm thuế bảo vệ môi trường đối với xăng dầu</strong> chủ yếu nhắm vào nguyên nhân nào gây lạm phát?",
          "options": [
            "Khuyến khích doanh nghiệp giảm tốc độ sản xuất hàng hóa thiết yếu.",
            "Tăng mạnh nguồn thu ngân sách nhà nước từ mặt hàng xăng dầu.",
            "Tăng chi tiêu công cho các dự án đầu tư chưa cấp thiết.",
            "Giảm áp lực lạm phát do chi phí đẩy (giảm giá nhiên liệu đầu vào và chi phí vận tải cho sản xuất, lưu thông hàng hóa)."
          ],
          "answer": 3,
          "explanation": "Đoạn 2 chỉ rõ một nguyên nhân gây lạm phát tại quốc gia X là chi phí nhiên liệu đầu vào tăng vọt (lạm phát chi phí đẩy); việc tạm giảm thuế xăng dầu giúp hạ trực tiếp chi phí vận tải và giá thành sản phẩm."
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
