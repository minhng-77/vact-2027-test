/*
 * V-ACT 2027 — Verified Question Pack 05 (120 câu mới hoàn toàn, chuẩn phân hóa cao)
 * Chuẩn cấu trúc ĐHQG-HCM 2026-2027 (GDPT 2018): 30 Tiếng Việt (có đọc hiểu so sánh 2 văn bản) + 30 Tiếng Anh + 30 Toán + 12 Logic/Số liệu + 18 Suy luận KH.
 * Tự động đăng ký vào window.VACT_QUESTION_PACKS để ghép kho Multi-Pack (nâng tổng kho lên 600 câu / 5 bộ gốc độc lập).
 */
(function (global) {
  "use strict";

  const PACK_05 = {
  "packId": "pack-05",
  "meta": {
    "name": "V-ACT 2027 Standard Question Bank — Pack 05 (120 câu mới chuẩn nâng cao)",
    "version": "2.4.0",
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
      "level1_nhanBiet": 26,
      "level2_thongHieu": 77,
      "level3_vanDung": 17,
      "level4_vanDungCao": 0
    },
    "qaVerified": true
  },
  "UNITS": [
    {
      "unitId": "U5-TV-VH01",
      "slot": "TV-VH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Truyền thuyết Sơn Tinh, Thủy Tinh",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-001",
          "number": 1,
          "difficulty": 2,
          "prompt": "Trong truyền thuyết <em>Sơn Tinh, Thủy Tinh</em>, chi tiết hằng năm Thủy Tinh vẫn dâng nước đánh Sơn Tinh nhưng năm nào cũng thua phản ánh sâu sắc nhất điều gì trong đời sống của cư dân Việt cổ?",
          "options": [
            "Mâu thuẫn quyền lực gay gắt giữa các bộ lạc miền núi và các bộ lạc ven biển thời dựng nước.",
            "Tâm lý sợ hãi, bất lực hoàn toàn của con người cổ đại trước sức mạnh tàn phá của bão lũ.",
            "Kinh nghiệm xây dựng hệ thống thuyền chiến vượt biển của quân đội nhà nước Văn Lang.",
            "Hiện tượng lũ lụt diễn ra theo quy luật tự nhiên hằng năm cùng ý chí kiên cường, ước mơ chế ngự thiên tai, trị thủy của nhân dân ta."
          ],
          "answer": 3,
          "explanation": "Sơn Tinh tượng trưng cho sức mạnh đoàn kết trị thủy, đắp đê của cư dân nông nghiệp sông Hồng, còn Thủy Tinh tượng trưng cho bão lũ hằng năm; chiến thắng lặp lại của Sơn Tinh thể hiện niềm tin và khát vọng chinh phục tự nhiên."
        }
      ]
    },
    {
      "unitId": "U5-TV-VH02",
      "slot": "TV-VH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học dân gian - Đặc trưng Truyện cười",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-002",
          "number": 2,
          "difficulty": 2,
          "prompt": "Trong truyện cười dân gian <em>Lợn cưới áo mới</em>, tiếng cười châm biếm được bật ra trực tiếp từ cơ chế nghệ thuật nào sau đây?",
          "options": [
            "Sự chuyển biến nội tâm sâu sắc khiến cả hai nhân vật tự nhận ra khuyết điểm và sửa đổi ngay lập tức.",
            "Sự xuất hiện bất ngờ của các yếu tố thần kỳ giúp nhân vật tìm lại được con lợn bị thất lạc.",
            "Giọng điệu trang nghiêm, bi tráng kết hợp với nhiều điển cố cổ điển của văn học bác học.",
            "Sự đối lập giữa hành động hỏi – đáp thừa thãi, khoe khoang lộ liễu của hai nhân vật với tình huống giao tiếp bình thường cần sự ngắn gọn."
          ],
          "answer": 3,
          "explanation": "Truyện cười tạo mâu thuẫn trái tự nhiên: người mất lợn chỉ cần hỏi 'có thấy con lợn nào chạy qua không' lại chêm thêm 'lợn cưới', người trả lời chỉ cần nói 'không' lại giơ vạt áo khoe 'từ lúc tôi mặc cái áo mới này' — phơi bày trọn vẹn thói khoe khoang."
        }
      ]
    },
    {
      "unitId": "U5-TV-VH03",
      "slot": "TV-VH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Nam quốc sơn hà",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-003",
          "number": 3,
          "difficulty": 2,
          "prompt": "Vì sao bài thơ <em>Nam quốc sơn hà</em> (thời Lý) được xem là <strong>“bản Tuyên ngôn Độc lập đầu tiên”</strong> của dân tộc Việt Nam?",
          "options": [
            "Vì bài thơ miêu tả chi tiết địa hình sông núi và sản vật trù phú của khắp ba miền đất nước.",
            "Vì bài thơ ghi lại toàn bộ điều khoản ký kết hòa ước giữa nhà Lý và nhà Tống sau trận Như Nguyệt.",
            "Vì bài thơ được viết bằng thể thơ lục bát dân gian dễ thuộc và phổ biến rộng rãi trong nông dân.",
            "Vì bài thơ khẳng định dõng dạc chủ quyền lãnh thổ thiêng liêng đã được định rõ ở 'sách trời' và cảnh báo sự thất bại tất yếu của mọi kẻ xâm lược."
          ],
          "answer": 3,
          "explanation": "Chỉ bằng 4 câu thất ngôn tứ tuyệt súc tích, bài thơ xác lập chân lý bất khả xâm phạm về chủ quyền ('Nam quốc sơn hà Nam đế cư / Tiệt nhiên định phận tại thiên thư') và tuyên cáo đanh thép ý chí bảo vệ đất nước."
        }
      ]
    },
    {
      "unitId": "U5-TV-VH04",
      "slot": "TV-VH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Chuyện người con gái Nam Xương (Nguyễn Dữ)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-004",
          "number": 4,
          "difficulty": 3,
          "prompt": "Trong <em>Chuyện người con gái Nam Xương</em> (Nguyễn Dữ), màn kết kỳ ảo khi Vũ Nương hiện về trên bến Hoàng Giang giữa cờ hoa rực rỡ rồi vĩnh viễn biến mất mang ý nghĩa nghệ thuật sâu sắc nào?",
          "options": [
            "Xóa bỏ hoàn toàn tính bi kịch của câu chuyện để mang lại kết thúc đoàn tụ viên mãn cho gia đình Trương Sinh.",
            "Chỉ nhằm phô diễn tài năng miêu tả cảnh đẹp lộng lẫy dưới thủy cung mà không gắn với số phận nhân vật.",
            "Chứng tỏ tác giả Nguyễn Dữ hoàn toàn đồng tình với chế độ phụ quyền và thói ghen tuông của Trương Sinh.",
            "Vừa hoàn chỉnh vẻ đẹp nhân hậu, minh oan cho Vũ Nương theo ước mơ công lý, vừa tô đậm nỗi xót xa vì hạnh phúc trần gian đã tan vỡ không thể cứu vãn."
          ],
          "answer": 3,
          "explanation": "Chi tiết kỳ ảo là đặc trưng của thể truyền kỳ: tuy giải oan cho Vũ Nương và an ủi người đọc, nhưng hình ảnh nàng chỉ hiện về trong chốc lát rồi tan biến mãi mãi càng khắc sâu bi kịch không thể hàn gắn của người phụ nữ dưới chế độ cũ."
        }
      ]
    },
    {
      "unitId": "U5-TV-VH05",
      "slot": "TV-VH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Bài ca ngất ngưởng (Nguyễn Công Trứ)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-005",
          "number": 5,
          "difficulty": 2,
          "prompt": "Trong <em>Bài ca ngất ngưởng</em>, thái độ sống <strong>“ngất ngưởng”</strong> của Nguyễn Công Trứ mang bản chất tích cực như thế nào?",
          "options": [
            "Thái độ ngạo mạn vô căn cứ, coi thường hoàn toàn trách nhiệm với dân với nước ngay từ khi còn trẻ.",
            "Sự tuân thủ khép nép, rập khuôn mọi lễ giáo khắc nghiệt của tầng lớp quan lại đương thời.",
            "Lối sống buông xuôi, bi quan chán đời vì không đạt được bất kỳ chức tước nào trong triều đình.",
            "Bản lĩnh tự ý thức sâu sắc về tài năng, công danh kinh bang tế thế và phong cách sống tự do, vượt lên khuôn sáo tầm thường."
          ],
          "answer": 3,
          "explanation": "Cái 'ngất ngưởng' của Nguyễn Công Trứ không phải thói ngông cuồng rỗng tuếch mà dựa trên nền tảng công nghiệp thực tế ('Ông Hi Văn tài bộ đã vào lồng'), vừa hết lòng gánh vác nợ tang bồng vừa giữ trọn cá tính tự do khoáng đạt."
        }
      ]
    },
    {
      "unitId": "U5-TV-VH06",
      "slot": "TV-VH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học trung đại - Thương vợ (Trần Tế Xương)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-006",
          "number": 6,
          "difficulty": 2,
          "prompt": "Trong hai câu thực bài thơ <em>Thương vợ</em> của Trần Tế Xương:<br><em>“Lặn lội thân cò khi quãng vắng,<br>Eo sèo mặt nước buổi đò đông.”</em><br>Tác giả đã kết hợp những thủ pháp nghệ thuật nào để khắc họa sâu sắc nỗi vất vả của bà Tú?",
          "options": [
            "Lối kể chuyện ngôi thứ nhất kết hợp đối thoại trực tiếp giữa bà Tú và khách buôn.",
            "Phép nói quá phóng đại kết hợp giọng điệu trang trọng, hào hùng đậm chất sử thi.",
            "Biện pháp chơi chữ đồng âm và hàng loạt điển cố văn học cổ điển Trung Hoa.",
            "Đảo ngữ hai từ láy gợi hình – gợi thanh ('lặn lội', 'eo sèo'), nghệ thuật đối chỉnh và sáng tạo hình ảnh 'thân cò' từ ca dao."
          ],
          "answer": 3,
          "explanation": "Đưa 'lặn lội' và 'eo sèo' lên đầu câu (đảo ngữ), đối lập chỉnh giữa 'quãng vắng' – 'đò đông', cùng hình ảnh 'thân cò' vận dụng sáng tạo từ ca dao đã khắc họa thấm thía cảnh buôn bán tảo tần, hiểm nguy của bà Tú."
        }
      ]
    },
    {
      "unitId": "U5-TV-VH07",
      "slot": "TV-VH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Chí Phèo (Nam Cao)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-007",
          "number": 7,
          "difficulty": 2,
          "prompt": "Trong truyện ngắn <em>Chí Phèo</em> của Nam Cao, chi tiết <strong>bát cháo hành</strong> mà Thị Nở nấu cho Chí Phèo mang ý nghĩa tư tưởng quan trọng nhất là gì?",
          "options": [
            "Chỉ là một món ăn dân gian giải cảm đơn thuần, không tạo ra bất kỳ thay đổi nào trong tâm lý nhân vật.",
            "Thể hiện sự tính toán vụ lợi của Thị Nở nhằm chiếm đoạt mảnh vườn nhỏ của Chí Phèo.",
            "Là nguyên nhân trực tiếp khiến Chí Phèo quyết định rời bỏ làng Vũ Đại lên thành phố sinh sống.",
            "Là biểu tượng của tình người mộc mạc, vô tư giúp đánh thức phần lương thiện và khát vọng hoàn lương bị vùi lấp lâu nay trong Chí Phèo."
          ],
          "answer": 3,
          "explanation": "Bát cháo hành là lần đầu tiên Chí Phèo được một người khác chăm sóc bằng tình thương tự nguyện không đòi hỏi cướp giật, làm sống dậy nỗi thèm lương thiện và khát khao làm hòa với mọi người."
        }
      ]
    },
    {
      "unitId": "U5-TV-VH08",
      "slot": "TV-VH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Số đỏ (Vũ Trọng Phụng)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-008",
          "number": 8,
          "difficulty": 3,
          "prompt": "Nhan đề chương truyện <strong><em>“Hạnh phúc của một tang gia”</em></strong> (trích tiểu thuyết <em>Số đỏ</em> của Vũ Trọng Phụng) tạo ấn tượng trào phúng sắc bén chủ yếu nhờ thủ pháp nào?",
          "options": [
            "Thủ pháp so sánh mở rộng để tôn vinh tấm lòng hiếu thảo của cụ cố Hồng và vợ chồng Văn Minh.",
            "Thủ pháp tả cảnh ngụ tình nhằm chia sẻ nỗi đau mất mát sâu sắc của con cháu trước cái chết của cụ cố tổ.",
            "Thủ pháp ẩn dụ tượng trưng ca ngợi phong trào cải cách trang phục Âu hóa ở Hà Nội những năm 1930.",
            "Thủ pháp nghịch ngữ (đặt hai khái niệm đối chọi 'hạnh phúc' và 'tang gia' cạnh nhau) để lật tẩy bản chất bất hiếu, giả dối và vụ lợi của gia đình tư sản rởm."
          ],
          "answer": 3,
          "explanation": "Tang gia vốn là chuyện đau buồn, nhưng cái chết của cụ cố tổ lại khiến từng thành viên trong nhà đều hoan hỉ vì mục đích riêng (chia gia tài, diện mốt tang phục, khoe râu...). Nghịch ngữ ở nhan đề cô đọng toàn bộ tiếng cười châm biếm chua cay của Vũ Trọng Phụng."
        }
      ]
    },
    {
      "unitId": "U5-TV-VH09",
      "slot": "TV-VH09",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Vợ nhặt (Kim Lân)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-009",
          "number": 9,
          "difficulty": 2,
          "prompt": "Điểm sáng nhân đạo sâu sắc và độc đáo nhất làm nên sức sống lâu bền cho truyện ngắn <em>Vợ nhặt</em> (Kim Lân) là gì?",
          "options": [
            "Phản ánh bức tranh cuộc sống sung túc, no đủ của người nông dân đồng bằng Bắc Bộ trước Cách mạng tháng Tám.",
            "Khẳng định rằng con người hoàn toàn bất lực và chỉ còn biết chấp nhận cái chết khi đối diện với nạn đói.",
            "Phê phán gay gắt anh cu Tràng vì đã liều lĩnh lấy vợ trong hoàn cảnh gia đình nghèo túng.",
            "Ngay trên bờ vực của cái đói và cái chết năm 1945, những người lao động nghèo vẫn cưu mang nhau, khát khao tổ ấm hạnh phúc và hướng về ánh sáng tương lai."
          ],
          "answer": 3,
          "explanation": "Kim Lân không chỉ tố cáo tội ác của nạn đói 1945 mà còn phát hiện, ngợi ca vẻ đẹp kỳ diệu của tình người (bà cụ Tứ thương con dâu, Tràng chín chắn hơn, người vợ nhặt vun vén nhà cửa) và niềm tin mãnh liệt vào sự sống."
        }
      ]
    },
    {
      "unitId": "U5-TV-VH10",
      "slot": "TV-VH10",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Tràng giang (Huy Cận)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-010",
          "number": 10,
          "difficulty": 3,
          "prompt": "Trong bài thơ <em>Tràng giang</em> của Huy Cận, câu thơ <em>“Củi một cành khô lạc mấy dòng”</em> cùng kết cấu toàn bài cho thấy sự giao thoa thẩm mỹ đặc sắc nào?",
          "options": [
            "Sự kết hợp giữa tiếng cười trào phúng châm biếm với nghệ thuật miêu tả cảnh lao động công nghiệp.",
            "Sự kết hợp giữa ngôn ngữ khẩu ngữ sinh hoạt đời thường với nhịp điệu sôi nổi của thơ tuyên truyền cách mạng.",
            "Sự mô phỏng hoàn toàn thơ cổ Trung Hoa mà không gửi gắm bất kỳ tâm trạng cá nhân nào của thi sĩ.",
            "Sự kết hợp giữa bút pháp ước lệ cổ điển đậm chất Đường thi (không gian mênh mông, sông nước, cánh chim chiều) với cảm xúc cô đơn, bơ vơ rất hiện đại của cái tôi Thơ Mới."
          ],
          "answer": 3,
          "explanation": "Tràng giang vừa mang vẻ đẹp cổ điển (thể thất ngôn trường thiên, thi liệu sông nước – khói sóng – chim nghiêng cánh nhỏ) vừa mang nét mới mẻ hiện đại (hình ảnh 'củi một cành khô' tầm thường gợi thân phận lạc loài và nỗi sầu cái tôi cá nhân)."
        }
      ]
    },
    {
      "unitId": "U5-TV-VH11",
      "slot": "TV-VH11",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Văn học hiện đại - Đất Nước (Nguyễn Khoa Điềm)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-011",
          "number": 11,
          "difficulty": 2,
          "prompt": "Tư tưởng cốt lõi xuyên suốt và làm nên chiều sâu mới mẻ của đoạn trích <em>Đất Nước</em> (trích trường ca <em>Mặt đường khát vọng</em> – Nguyễn Khoa Điềm) là gì?",
          "options": [
            "Đất Nước chỉ được tạo nên bởi chiến công lẫy lừng của các triều đại phong kiến và những nhân vật lịch sử có tên tuổi.",
            "Khẳng định thế hệ trẻ chỉ cần ghi nhớ lịch sử cổ đại mà không cần gắn bó với hiện tại.",
            "Đất Nước là một khái niệm địa lý thuần túy tách rời khỏi đời sống phong tục, ca dao và sinh hoạt hằng ngày.",
            "Tư tưởng “Đất Nước của Nhân Dân”: chính những con người vô danh bình dị qua bao thế hệ đã làm ra, gìn giữ và truyền lại mọi giá trị địa lý, lịch sử, văn hóa của Đất Nước."
          ],
          "answer": 3,
          "explanation": "Nguyễn Khoa Điềm nhìn Đất Nước từ những điều gần gũi (miếng trầu, hạt gạo, câu chuyện cổ tích) để đúc kết chân lý lớn: 'Đất Nước này là Đất Nước Nhân Dân' — chính nhân dân vô danh đã hóa thân làm nên hình hài và hồn cốt non sông."
        }
      ]
    },
    {
      "unitId": "U5-TV-VH12",
      "slot": "TV-VH12",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Lí luận văn học - Khái niệm Chủ thể trữ tình",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-012",
          "number": 12,
          "difficulty": 2,
          "prompt": "Trong lí luận văn học, phát biểu nào sau đây hiểu <strong>đúng nhất</strong> về khái niệm <strong>chủ thể trữ tình</strong> trong một bài thơ?",
          "options": [
            "Là độc giả trực tiếp đọc và đưa ra lời bình luận cho bài thơ đó.",
            "Luôn bắt buộc phải trùng khớp tuyệt đối với giới tính, tuổi tác và hoàn cảnh tiểu sử ngoài đời của nhà thơ.",
            "Chỉ xuất hiện khi trong bài thơ có dùng đại từ nhân xưng ngôi thứ nhất 'tôi'.",
            "Là nhân vật trực tiếp bộc lộ cảm xúc, suy tư xuyên suốt bài thơ — có thể hiện diện tường minh qua đại từ ('tôi', 'ta', 'anh', 'em') hoặc ẩn mình, và không đồng nhất máy móc với con người tiểu sử ngoài đời của tác giả."
          ],
          "answer": 3,
          "explanation": "Chủ thể trữ tình là hình tượng người phát ngôn cảm xúc trong tác phẩm thơ (có thể xưng ngôi trực tiếp, nhập vai nhân vật khác hoặc ẩn mình sau cảnh vật), là sáng tạo nghệ thuật chứ không đồng nhất cơ học với tác giả ngoài đời."
        }
      ]
    },
    {
      "unitId": "U5-TV-TH01",
      "slot": "TV-TH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Thành phần biệt lập (Cảm thán & Gọi - đáp)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-013",
          "number": 13,
          "difficulty": 1,
          "prompt": "Trong hai câu sau: (1) <em>“<strong>Chao ôi</strong>, buổi bình minh trên vịnh Hạ Long hôm nay mới hùng vĩ làm sao!”</em> và (2) <em>“<strong>Thưa cô</strong>, nhóm em đã hoàn thành xong phần tổng hợp số liệu thí nghiệm rồi ạ.”</em>, hai cụm từ in đậm lần lượt thuộc những thành phần biệt lập nào?",
          "options": [
            "Thành phần tình thái và thành phần phụ chú.",
            "Thành phần phụ chú và thành phần tình thái.",
            "Thành phần gọi – đáp và thành phần cảm thán.",
            "Thành phần cảm thán và thành phần gọi – đáp."
          ],
          "answer": 3,
          "explanation": "'Chao ôi' bộc lộ trực tiếp cảm xúc trầm trồ → thành phần cảm thán; 'Thưa cô' dùng để thiết lập và duy trì quan hệ giao tiếp lịch sự → thành phần gọi – đáp."
        }
      ]
    },
    {
      "unitId": "U5-TV-TH02",
      "slot": "TV-TH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi sai quy chiếu chủ ngữ",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-014",
          "number": 14,
          "difficulty": 3,
          "prompt": "Câu văn: <em>“Sau khi đọc xong cuốn tiểu thuyết lịch sử ấy, số phận bi tráng của người anh hùng cứ ám ảnh mãi trong tâm trí tôi.”</em> mắc lỗi ngữ pháp nào?",
          "options": [
            "Lỗi thiếu trạng ngữ chỉ thời gian.",
            "Lỗi viết sai chính tả ở danh từ riêng.",
            "Lỗi lặp nghĩa thừa từ ở cụm danh từ trung tâm.",
            "Lỗi sai quy chiếu chủ ngữ (chủ ngữ ngầm của vế trạng ngữ 'Sau khi đọc xong...' là 'tôi', không khớp với chủ ngữ chính 'số phận bi tráng')."
          ],
          "answer": 3,
          "explanation": "Với cấu trúc 'Sau khi + V..., [Chủ ngữ chính]...', chủ ngữ của hành động 'đọc xong' mặc định quy chiếu về chủ ngữ chính ('số phận bi tráng' không thể tự đọc sách được). Cách sửa đúng: 'Sau khi đọc xong cuốn tiểu thuyết lịch sử ấy, tôi cứ bị ám ảnh mãi bởi số phận bi tráng...'."
        }
      ]
    },
    {
      "unitId": "U5-TV-TH03",
      "slot": "TV-TH03",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phân biệt từ gần âm (Tri thức vs Trí thức)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-015",
          "number": 15,
          "difficulty": 2,
          "prompt": "Câu nào sau đây sử dụng <strong>sai</strong> cặp từ <strong>“tri thức”</strong> và <strong>“trí thức”</strong>?",
          "options": [
            "Đội ngũ trí thức trẻ đang đóng vai trò tiên phong trong chuyển đổi số và nghiên cứu khoa học.",
            "Thư viện đại học là nơi lưu giữ kho tàng tri thức nhân loại phục vụ học tập và sáng tạo.",
            "Học sinh cần không ngừng đọc sách để trau dồi trí thức và mở rộng tầm nhìn về thế giới.",
            "Nền kinh tế tri thức đặt trọng tâm vào công nghệ cao, dữ liệu và năng lực đổi mới sáng tạo."
          ],
          "answer": 2,
          "explanation": "'Tri thức' là kiến thức, hiểu biết (kinh tế tri thức, trau dồi tri thức); còn 'trí thức' là tầng lớp người lao động trí óc có trình độ chuyên môn cao (đội ngũ trí thức). Do đó câu C phải sửa 'trau dồi trí thức' thành 'trau dồi tri thức'."
        }
      ]
    },
    {
      "unitId": "U5-TV-TH04",
      "slot": "TV-TH04",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Chính tả tiếng Việt",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-016",
          "number": 16,
          "difficulty": 1,
          "prompt": "Chọn phương án chứa các từ đều viết <strong>đúng chính tả</strong> tiếng Việt:",
          "options": [
            "Giải bày, chau chuốt, rụt rè.",
            "Dãi bày, trau chuốt, rụt rè.",
            "Giãi bày, chau chuốt, dụt dè.",
            "Giãi bày, trau chuốt, rụt rè."
          ],
          "answer": 3,
          "explanation": "Các từ viết đúng chuẩn chính tả là 'giãi bày' (bộc lộ nỗi lòng, không phải 'giải bày' hay 'dãi bày'), 'trau chuốt' và 'rụt rè'."
        }
      ]
    },
    {
      "unitId": "U5-TV-TH05",
      "slot": "TV-TH05",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phép liên kết văn bản (Liên tưởng)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-017",
          "number": 17,
          "difficulty": 2,
          "prompt": "Đọc hai câu văn sau: <em>“Mùa xuân đến, khu vườn nhỏ bừng tỉnh sau giấc ngủ đông dài. Những <strong>chồi non</strong> khẽ vươn mình đón nắng, còn bầy <strong>ong mật</strong> rộn ràng tìm đến từng <strong>đóa hoa</strong> vừa hé nở.”</em><br>Các từ ngữ in đậm ở câu thứ hai liên kết với <em>“khu vườn”</em> ở câu thứ nhất chủ yếu nhờ phép liên kết nào?",
          "options": [
            "Phép lặp từ ngữ.",
            "Phép trái nghĩa.",
            "Phép nối bằng quan hệ từ nhượng bộ.",
            "Phép liên tưởng (sử dụng các từ ngữ cùng trường nghĩa về thiên nhiên khu vườn)."
          ],
          "answer": 3,
          "explanation": "Các từ 'chồi non', 'ong mật', 'đóa hoa' cùng thuộc trường liên tưởng với 'khu vườn' và 'mùa xuân', giúp đoạn văn gắn kết tự nhiên → phép liên tưởng."
        }
      ]
    },
    {
      "unitId": "U5-TV-TH06",
      "slot": "TV-TH06",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Lỗi thiếu vị ngữ do định ngữ dài",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-018",
          "number": 18,
          "difficulty": 2,
          "prompt": "Câu văn: <em>“Những học sinh lớp 12 kiên trì luyện đề mỗi tuần và luôn ghi chép cẩn thận các lỗi sai để rút kinh nghiệm.”</em> mắc lỗi ngữ pháp nào?",
          "options": [
            "Câu đã hoàn chỉnh và đúng chuẩn ngữ pháp.",
            "Thiếu chủ ngữ do đặt giới từ ở đầu câu.",
            "Sai phong cách ngôn ngữ do dùng từ địa phương.",
            "Thiếu vị ngữ (toàn bộ chuỗi từ trên mới chỉ là một cụm danh từ làm chủ ngữ có định ngữ kéo dài)."
          ],
          "answer": 3,
          "explanation": "Cụm từ 'kiên trì luyện đề... để rút kinh nghiệm' chỉ mới là định ngữ bổ nghĩa cho danh từ trung tâm 'Những học sinh lớp 12'; câu vẫn chưa có vị ngữ chính (ví dụ: '...thường đạt kết quả rất ổn định trong phòng thi')."
        }
      ]
    },
    {
      "unitId": "U5-TV-TH07",
      "slot": "TV-TH07",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Ẩn dụ chuyển đổi cảm giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-019",
          "number": 19,
          "difficulty": 2,
          "prompt": "Trong hai câu thơ của Trần Đăng Khoa: <em>“Ngoài thềm rơi chiếc lá đa / <strong>Tiếng rơi rất mỏng</strong> như là rơi nghiêng”</em>, cụm từ in đậm <em>“Tiếng rơi rất mỏng”</em> là ví dụ tiêu biểu của biện pháp tu từ nào?",
          "options": [
            "Liệt kê các sự vật trong khu vườn ban đêm.",
            "Hoán dụ lấy bộ phận chỉ toàn thể.",
            "Nói quá phóng đại âm lượng của tiếng lá rơi.",
            "Ẩn dụ chuyển đổi cảm giác (cảm nhận âm thanh thuộc thính giác bằng đặc tính 'mỏng' thuộc thị giác và xúc giác)."
          ],
          "answer": 3,
          "explanation": "'Tiếng rơi' vốn được tiếp nhận bằng thính giác, nhưng nhà thơ lại miêu tả bằng tính từ 'rất mỏng' (thị giác/xúc giác) để gợi sự khẽ khàng, tĩnh lặng tuyệt đối của đêm trăng → ẩn dụ chuyển đổi cảm giác."
        }
      ]
    },
    {
      "unitId": "U5-TV-TH08",
      "slot": "TV-TH08",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Thực hành tiếng Việt - Phong cách ngôn ngữ khoa học",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-020",
          "number": 20,
          "difficulty": 1,
          "prompt": "Đoạn văn: <em>“Quang hợp là quá trình sinh hóa trong đó thực vật, tảo và một số vi khuẩn sử dụng năng lượng ánh sáng Mặt Trời để chuyển hóa khí CO<sub>2</sub> và nước thành chất hữu cơ (glucôzơ) đồng thời giải phóng khí O<sub>2</sub>.”</em> thuộc <strong>phong cách ngôn ngữ</strong> nào?",
          "options": [
            "Phong cách ngôn ngữ chính luận.",
            "Phong cách ngôn ngữ nghệ thuật.",
            "Phong cách ngôn ngữ sinh hoạt.",
            "Phong cách ngôn ngữ khoa học."
          ],
          "answer": 3,
          "explanation": "Văn bản sử dụng thuật ngữ chuyên ngành chính xác ('quang hợp', 'sinh hóa', 'CO2', 'glucôzơ'), tính khái quát cao, khách quan, trung hòa về cảm xúc → phong cách ngôn ngữ khoa học."
        }
      ]
    },
    {
      "unitId": "U5-TV-DH01",
      "slot": "TV-DH01",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu văn bản thông tin - Công nghệ Pin thể rắn",
      "passage": "<p class='mb-2'><strong>Đọc đoạn trích sau và trả lời các câu hỏi từ 21 đến 25:</strong></p><p class='mb-2'><strong>(1)</strong> Trong suốt ba thập kỷ qua, pin lithium-ion sử dụng chất điện phân lỏng đã đóng vai trò xương sống cho điện thoại thông minh, máy tính xách tay và làn sóng ô tô điện toàn cầu. Dù giá thành đã giảm mạnh hơn 80% trong thập niên gần đây, công nghệ pin lỏng đang dần tiệm cận giới hạn vật lý về mật độ năng lượng, thời gian sạc nhanh và đặc biệt là rủi ro mất an toàn nhiệt khi lớp chất điện phân hữu cơ dễ cháy bị quá nhiệt hoặc va đập mạnh.</p><p class='mb-2'><strong>(2)</strong> Trước những rào cản đó, <strong>pin thể rắn (Solid-State Battery)</strong> được giới kỹ thuật kỳ vọng là bước nhảy vọt tiếp theo của ngành lưu trữ năng lượng. Thay vì dùng dung dịch điện phân lỏng và màng ngăn polymer mỏng, pin thể rắn sử dụng một lớp vật liệu rắn (như gốm oxit, sunfua hoặc polymer rắn) làm cầu nối dẫn ion lithium giữa hai điện cực. Cấu trúc này cho phép thay cực âm than chì truyền thống bằng kim loại lithium nguyên chất — vật liệu có khả năng tích trữ điện tích cao hơn vượt trội.</p><p class='mb-2'><strong>(3)</strong> Nhờ cải tiến vật liệu trên, pin thể rắn trên lý thuyết có thể tăng mật độ năng lượng lên gấp 1,5 đến 2 lần so với pin lithium-ion hiện tại — đồng nghĩa một chiếc ô tô điện có thể di chuyển trên 1.000 km sau một lần sạc và sạc từ 10% lên 80% chỉ trong khoảng 10–15 phút. Đồng thời, do loại bỏ dung môi hữu cơ dễ bắt lửa, nguy cơ cháy nổ pin được giảm thiểu đáng kể, giúp cắt giảm khối lượng hệ thống làm mát cồng kềnh trên xe.</p><p><strong>(4)</strong> Tuy nhiên, con đường từ phòng thí nghiệm tới dây chuyền sản xuất đại trà vẫn còn nhiều chướng ngại. Hiện nay, chi phí sản xuất chất điện phân rắn còn cao gấp nhiều lần pin lỏng, quá trình đóng mở chu kỳ sạc – xả dễ tạo ra các “nhánh tinh thể lithium” (dendrite) gây đoản mạch nếu bề mặt tiếp xúc rắn – rắn không thật sự hoàn hảo. Bởi vậy, đa số các hãng xe lớn dự báo giai đoạn 2027–2030 sẽ chứng kiến sự lên ngôi trước của dòng pin “bán thể rắn” như bước đệm thương mại trước khi pin thể rắn hoàn toàn phổ cập đại trà.</p>",
      "questions": [
        {
          "id": "VACT27-P5-021",
          "number": 21,
          "difficulty": 1,
          "prompt": "Theo đoạn (1), đâu là một trong những hạn chế cốt lõi khiến pin lithium-ion chất điện phân lỏng đang tiến gần tới ngưỡng giới hạn?",
          "options": [
            "Giá thành sản xuất pin lỏng đã tăng hơn 80% trong mười năm gần đây.",
            "Hoàn toàn không thể tái chế các kim loại sau khi kết thúc vòng đời pin.",
            "Không thể sử dụng cho điện thoại thông minh và máy tính xách tay cỡ nhỏ.",
            "Tiệm cận giới hạn mật độ năng lượng, tốc độ sạc nhanh và tồn tại nguy cơ mất an toàn nhiệt do chất điện phân lỏng dễ cháy."
          ],
          "answer": 3,
          "explanation": "Đoạn (1) nêu rõ: dù giá thành đã giảm >80%, pin lỏng đang tiệm cận giới hạn về mật độ năng lượng, thời gian sạc nhanh và rủi ro mất an toàn nhiệt do chất điện phân hữu cơ dễ cháy."
        },
        {
          "id": "VACT27-P5-022",
          "number": 22,
          "difficulty": 2,
          "prompt": "Theo đoạn (2), thay đổi cấu trúc quan trọng nhất tạo nên sự khác biệt của <strong>pin thể rắn</strong> so với pin lithium-ion truyền thống là gì?",
          "options": [
            "Thay toàn bộ hai điện cực bằng màng ngăn polymer mỏng và nước cất tinh khiết.",
            "Loại bỏ hoàn toàn nguyên tố lithium khỏi cấu tạo pin để giảm trọng lượng.",
            "Thay dung dịch điện phân lỏng bằng lớp chất điện phân rắn, đồng thời cho phép dùng kim loại lithium nguyên chất làm cực âm thay cho than chì.",
            "Tăng gấp đôi lượng dung môi hữu cơ bên trong tế bào pin để dẫn ion nhanh hơn."
          ],
          "answer": 2,
          "explanation": "Đoạn (2) nêu rõ 2 đột phá cấu trúc: thay dung dịch điện phân lỏng bằng vật liệu rắn (gốm oxit, sunfua, polymer rắn) và nhờ đó có thể dùng cực âm kim loại lithium nguyên chất thay than chì."
        },
        {
          "id": "VACT27-P5-023",
          "number": 23,
          "difficulty": 2,
          "prompt": "Theo đoạn (3), việc loại bỏ dung môi hữu cơ dễ bắt lửa trong pin thể rắn mang lại lợi ích gián tiếp nào cho thiết kế ô tô điện?",
          "options": [
            "Giúp xe không cần sử dụng lốp cao su khi di chuyển đường dài.",
            "Giúp xe đạt tốc độ tối đa gấp 3 lần so với xe chạy xăng truyền thống.",
            "Cho phép ô tô điện chạy hoàn toàn bằng năng lượng mặt trời mà không cần sạc điện.",
            "Giảm đáng kể nguy cơ cháy nổ, qua đó cho phép cắt giảm khối lượng hệ thống làm mát cồng kềnh trên xe."
          ],
          "answer": 3,
          "explanation": "Câu cuối đoạn (3) nêu trực tiếp: loại bỏ dung môi dễ cháy làm giảm nguy cơ cháy nổ và giúp cắt giảm khối lượng hệ thống làm mát cồng kềnh."
        },
        {
          "id": "VACT27-P5-024",
          "number": 24,
          "difficulty": 2,
          "prompt": "Theo đoạn (4), vì sao nhiều hãng xe dự báo dòng <strong>pin “bán thể rắn”</strong> sẽ lên ngôi trước trong giai đoạn 2027–2030?",
          "options": [
            "Vì pin thể rắn hoàn toàn có mật độ năng lượng thấp hơn pin lỏng truyền thống.",
            "Vì các chính phủ đã ban hành lệnh cấm thử nghiệm pin thể rắn trên ô tô điện.",
            "Vì pin thể rắn hoàn toàn hiện vẫn gặp rào cản về chi phí sản xuất cao và kỹ thuật kiểm soát hiện tượng nhánh tinh thể (dendrite) gây đoản mạch.",
            "Vì nguồn nguyên liệu gốm oxit trên thế giới đã cạn kiệt hoàn toàn."
          ],
          "answer": 2,
          "explanation": "Đoạn (4) chỉ rõ 2 rào cản thương mại hóa của pin thể rắn hoàn toàn (chi phí cao gấp nhiều lần và lỗi nhánh tinh thể dendrite ở tiếp xúc rắn–rắn), nên pin bán thể rắn đóng vai trò bước đệm thực tế."
        },
        {
          "id": "VACT27-P5-025",
          "number": 25,
          "difficulty": 3,
          "prompt": "Cách trình bày vấn đề của tác giả trong toàn bộ văn bản thể hiện đặc trưng nổi bật nào?",
          "options": [
            "Mang đậm sắc thái trữ tình cá nhân, sử dụng nhiều biện pháp tu từ ẩn dụ nghệ thuật.",
            "Thiên vị một chiều khi khẳng định pin thể rắn sẽ thay thế hoàn toàn pin lỏng ngay trong năm nay.",
            "Bi quan cực đoan khi phủ nhận mọi giá trị cải tiến của ngành xe điện toàn cầu.",
            "Khách quan, cân bằng giữa triển vọng công nghệ đột phá và các thách thức kỹ thuật – kinh tế thực tế khi thương mại hóa."
          ],
          "answer": 3,
          "explanation": "Văn bản mang tính khoa học – thông tin rất cân bằng: chỉ ra giới hạn công nghệ cũ (1), giải thích nguyên lý & ưu điểm pin thể rắn (2–3), rồi đánh giá thực tế rào cản chi phí/kỹ thuật và lộ trình chuyển tiếp (4)."
        }
      ]
    },
    {
      "unitId": "U5-TV-DH02",
      "slot": "TV-DH02",
      "section": "language",
      "subsection": "vietnamese",
      "topic": "Đọc hiểu so sánh hai văn bản thơ - Tình yêu qua hình tượng Biển và Sóng",
      "passage": "<p class='mb-2'><strong>Đọc hai đoạn thơ sau và trả lời các câu hỏi từ 26 đến 30:</strong></p><p class='mb-1'><strong>Đoạn trích 1 (Trích <em>Sóng</em> – Xuân Quỳnh):</strong></p><p class='mb-2 italic pl-3 border-l-2 border-slate-300'>Dữ dội và dịu êm<br>Ồn ào và lặng lẽ<br>Sông không hiểu nổi mình<br>Sóng tìm ra tận bể.<br>Ôi con sóng ngày xưa<br>Và ngày sau vẫn thế<br>Nỗi khát vọng tình yêu<br>Bồi hồi trong ngực trẻ.</p><p class='mb-1'><strong>Đoạn trích 2 (Trích <em>Biển</em> – Xuân Diệu):</strong></p><p class='italic pl-3 border-l-2 border-slate-300'>Anh không xứng là biển xanh<br>Nhưng anh muốn em là bờ cát trắng<br>Bờ cát dài phẳng lặng<br>Soi ánh nắng pha lê...<br>Anh xin làm sóng biếc<br>Hôn mãi cát vàng em<br>Hôn thật khẽ, thật êm<br>Hôn êm đềm mãi mãi.</p>",
      "questions": [
        {
          "id": "VACT27-P5-026",
          "number": 26,
          "difficulty": 2,
          "prompt": "Điểm tương đồng rõ nét nhất giữa hai đoạn thơ trên là gì?",
          "options": [
            "Cả hai đều bộc lộ sự tuyệt vọng, oán trách trước một mối tình tan vỡ không thể hàn gắn.",
            "Cả hai đều sử dụng thể thơ lục bát truyền thống để bày tỏ nỗi buồn chia xa quê hương.",
            "Cả hai đều miêu tả thuần túy vẻ đẹp địa lý của biển đảo Việt Nam không gửi gắm tâm trạng.",
            "Cả hai đều mượn hình tượng sóng – biển của thiên nhiên để diễn tả những cung bậc chân thành, thiết tha của tình yêu đôi lứa."
          ],
          "answer": 3,
          "explanation": "Cả Xuân Quỳnh và Xuân Diệu đều chọn hình tượng sóng và biển giàu sức gợi để hóa thân và bộc lộ khát vọng tình yêu cháy bỏng, đằm thắm."
        },
        {
          "id": "VACT27-P5-027",
          "number": 27,
          "difficulty": 3,
          "prompt": "Điểm khác biệt nổi bật về <strong>hình tượng hóa thân và chủ thể bày tỏ tình yêu</strong> giữa hai đoạn thơ là gì?",
          "options": [
            "Đoạn 1 thiên về lời thổ lộ êm đềm một chiều; còn đoạn 2 chỉ xoay quanh các cặp trạng thái đối lập dữ dội.",
            "Ở đoạn 1, chủ thể trữ tình là chàng trai bày tỏ trực tiếp với đại từ 'anh – em'; ở đoạn 2, chủ thể trữ tình hoàn toàn ẩn mình.",
            "Ở đoạn 1, hình ảnh 'sông' tượng trưng cho hạnh phúc viên mãn; ở đoạn 2, hình ảnh 'bờ cát trắng' tượng trưng cho sự chia lìa.",
            "Ở đoạn 1, cái tôi người phụ nữ hóa thân vào 'sóng' chủ động vượt ra khỏi giới hạn chật hẹp ('sông') để tìm không gian lớn; ở đoạn 2, cái tôi chàng trai tự nhận mình là 'sóng biếc' dịu dàng, nâng niu hướng về 'bờ cát trắng' là người yêu."
          ],
          "answer": 3,
          "explanation": "Xuân Quỳnh phân thân vào 'sóng' (nữ tính nhưng mạnh mẽ, chủ động bỏ 'sông' chật hẹp tìm ra 'bể' lớn), còn Xuân Diệu trực tiếp xưng 'anh – em', khiêm nhường hóa thân làm 'sóng biếc' vỗ về 'bờ cát trắng' dịu êm."
        },
        {
          "id": "VACT27-P5-028",
          "number": 28,
          "difficulty": 2,
          "prompt": "Hai câu mở đầu của đoạn trích 1: <em>“Dữ dội và dịu êm / Ồn ào và lặng lẽ”</em> sử dụng nghệ thuật <strong>đối lập</strong> kết hợp liên từ <em>“và”</em> nhằm diễn tả điều gì?",
          "options": [
            "Sự mâu thuẫn loại trừ hoàn toàn khiến hai trạng thái không thể cùng tồn tại trong một con người.",
            "Sự chênh lệch giữa tính cách của người con trai và tính cách của người con gái.",
            "Quy luật thay đổi thủy triều theo chu kỳ ngày và đêm trên đại dương.",
            "Những cung bậc cảm xúc phong phú, phức tạp nhưng thống nhất tự nhiên trong tâm hồn người phụ nữ đang yêu (cũng như bản chất của con sóng)."
          ],
          "answer": 3,
          "explanation": "Liên từ 'và' nối các cặp tính từ đối lập ('dữ dội – dịu êm', 'ồn ào – lặng lẽ') cho thấy sự song hành, đan xen đầy tinh tế của những trạng thái tâm lý vừa mãnh liệt vừa sâu lắng trong tình yêu."
        },
        {
          "id": "VACT27-P5-029",
          "number": 29,
          "difficulty": 2,
          "prompt": "Trong bốn câu cuối của đoạn trích 2, việc Xuân Diệu sử dụng điệp từ <strong>“Hôn”</strong> kết hợp các từ láy <em>“thật khẽ, thật êm, êm đềm mãi mãi”</em> tạo hiệu quả biểu đạt nào?",
          "options": [
            "Gợi cảm giác dồn dập, vội vã và lo âu trước sự chia ly sắp xảy ra.",
            "Nhấn mạnh tính chất dữ dội, bão táp của thiên nhiên biển cả lúc giông tố.",
            "Tạo nhịp điệu sóng vỗ triền miên, thiết tha, thể hiện tình yêu đắm say nhưng hết sức trân trọng, nâng niu và khao khát vĩnh cửu.",
            "Thể hiện thái độ dè dặt, lạnh nhạt của nhân vật trữ tình trước người mình yêu."
          ],
          "answer": 2,
          "explanation": "Điệp từ 'Hôn' cùng hàng loạt thanh bằng và âm điệu mềm mại ('êm', 'êm đềm', 'mãi mãi') mô phỏng chính nhịp sóng vỗ bờ bất tận, gửi gắm tình yêu nồng nàn mà vô cùng dịu dàng, trân quý."
        },
        {
          "id": "VACT27-P5-030",
          "number": 30,
          "difficulty": 3,
          "prompt": "So sánh câu thơ <em>“Sông không hiểu nổi mình / Sóng tìm ra tận bể”</em> (đoạn 1) với cặp hình ảnh <em>“sóng biếc – bờ cát trắng”</em> (đoạn 2), nhận định nào sau đây là <strong>chính xác nhất</strong>?",
          "options": [
            "Cả hai đoạn đều sử dụng câu hỏi tu từ để bày tỏ nỗi hoài nghi về sự bền vững của tình yêu.",
            "Cả hai đoạn đều khẳng định tình yêu chỉ có thể tồn tại khi con người rời xa nhau thật xa.",
            "Đoạn 1 ca ngợi sự chật hẹp bình yên của dòng sông; còn đoạn 2 phê phán sự phẳng lặng của bờ cát.",
            "Đoạn 1 nhấn mạnh khát vọng tự nhận thức, vượt thoát giới hạn chật hẹp để tìm sự đồng điệu rộng lớn; còn đoạn 2 nhấn mạnh khát vọng gắn bó, quấn quýt không rời bên người yêu."
          ],
          "answer": 3,
          "explanation": "Trong 'Sóng', hành trình từ sông ra bể là khát vọng vươn tới sự cao rộng, bao dung để được thấu hiểu; còn trong 'Biển', sóng tìm về ôm ấp bờ cát là khát khao gần gũi, nâng niu bất tận."
        }
      ]
    },
    {
      "unitId": "U5-EN-MC01",
      "slot": "EN-MC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Gerund after Preposition (accustomed to)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-031",
          "number": 31,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Having lived in Da Lat for nearly a decade, Phong has grown accustomed to ______ in cool morning mist throughout the year.",
          "options": [
            "jog",
            "be jogged",
            "jogged",
            "jogging"
          ],
          "answer": 3,
          "explanation": "Cấu trúc 'be / grow accustomed to + V-ing / N' (quen với việc gì), ở đây 'to' là giới từ nên động từ theo sau phải ở dạng V-ing → 'jogging'."
        }
      ]
    },
    {
      "unitId": "U5-EN-MC02",
      "slot": "EN-MC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Cleft Sentences",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-032",
          "number": 32,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>It was the unexpected drop in global coffee output ______ drove export prices to a ten-year high last quarter.",
          "options": [
            "what",
            "who",
            "that",
            "where"
          ],
          "answer": 2,
          "explanation": "Câu chẻ nhấn mạnh sự vật/sự việc (Cleft sentence): 'It is/was + [thành phần nhấn mạnh] + that + ...' → chọn 'that'."
        }
      ]
    },
    {
      "unitId": "U5-EN-MC03",
      "slot": "EN-MC03",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Quantifiers (little vs few)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-033",
          "number": 33,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Because the archaeological team had very ______ evidence about the settlement's origins, they avoided making premature claims.",
          "options": [
            "few",
            "many",
            "little",
            "several"
          ],
          "answer": 2,
          "explanation": "'evidence' (bằng chứng) là danh từ không đếm được và ngữ cảnh mang nghĩa tiêu cực 'rất ít' ('very ... avoided making premature claims') → dùng 'little' (không dùng 'few/many/several' vốn đi với danh từ đếm được số nhiều)."
        }
      ]
    },
    {
      "unitId": "U5-EN-MC04",
      "slot": "EN-MC04",
      "section": "language",
      "subsection": "english",
      "topic": "English Vocabulary - Academic Collocations",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-034",
          "number": 34,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Recent satellite imagery has helped oceanographers ______ new light on how warm underwater currents melt Antarctic ice shelves.",
          "options": [
            "spill",
            "pour",
            "drop",
            "shed"
          ],
          "answer": 3,
          "explanation": "Cụm từ học thuật cố định: 'shed (new) light on sth' (làm sáng tỏ, cung cấp thêm hiểu biết mới về một vấn đề)."
        }
      ]
    },
    {
      "unitId": "U5-EN-MC05",
      "slot": "EN-MC05",
      "section": "language",
      "subsection": "english",
      "topic": "English Grammar - Conjunctions of Condition",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-035",
          "number": 35,
          "difficulty": 2,
          "prompt": "<strong>Choose a suitable word or phrase (A, B, C, or D) to fill in the blank:</strong><br>Students may borrow laboratory microscopes over the weekend ______ they obtain written approval from their supervisor first.",
          "options": [
            "unless",
            "in spite of",
            "provided that",
            "whereas"
          ],
          "answer": 2,
          "explanation": "'provided that' = 'miễn là / với điều kiện là' phù hợp tuyệt đối về nghĩa (được mượn kính hiển vi miễn là có giấy đồng ý của giảng viên)."
        }
      ]
    },
    {
      "unitId": "U5-EN-ER01",
      "slot": "EN-ER01",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Subject-Verb Agreement (as well as)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-036",
          "number": 36,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The chief architect, as well as two senior structural engineers, <u>are</u> (A) inspecting the newly completed <u>suspension</u> (B) bridge <u>before</u> (C) its official <u>opening</u> (D).",
          "options": [
            "(A) are",
            "(B) suspension",
            "(C) before",
            "(D) opening"
          ],
          "answer": 0,
          "explanation": "Với cấu trúc 'S1, as well as S2, + V', động từ chia theo chủ ngữ thứ nhất S1 ('The chief architect' — số ít) → sửa 'are' thành 'is'."
        }
      ]
    },
    {
      "unitId": "U5-EN-ER02",
      "slot": "EN-ER02",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Confused Adjectives (Economic vs Economical)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-037",
          "number": 37,
          "difficulty": 3,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Switching from older incandescent lamps to modern LED bulbs is a highly <u>economic</u> (A) choice <u>because</u> (B) it cuts household electricity <u>consumption</u> (C) by nearly <u>seventy</u> (D) percent.",
          "options": [
            "(A) economic",
            "(B) because",
            "(C) consumption",
            "(D) seventy"
          ],
          "answer": 0,
          "explanation": "'economic' nghĩa là thuộc về nền kinh tế (economic growth), còn 'tiết kiệm tiền bạc/năng lượng' phải dùng tính từ 'economical' → sửa 'economic' thành 'economical'."
        }
      ]
    },
    {
      "unitId": "U5-EN-ER03",
      "slot": "EN-ER03",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Comprise without 'of'",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-038",
          "number": 38,
          "difficulty": 3,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>The national aptitude test <u>comprises of</u> (A) three <u>distinct</u> (B) sections designed to evaluate language <u>proficiency</u> (C), mathematics, and scientific <u>reasoning</u> (D).",
          "options": [
            "(A) comprises of",
            "(B) distinct",
            "(C) proficiency",
            "(D) reasoning"
          ],
          "answer": 0,
          "explanation": "Động từ 'comprise' ở thể chủ động tự nó đã mang nghĩa 'bao gồm' (tương đương 'consist of') nên không dùng kèm giới từ 'of' → sửa 'comprises of' thành 'comprises' (hoặc 'consists of')."
        }
      ]
    },
    {
      "unitId": "U5-EN-ER04",
      "slot": "EN-ER04",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Double Negative with Hardly",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-039",
          "number": 39,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Due to the thick mountain fog, the hikers <u>couldn't hardly</u> (A) see the trail markers <u>more</u> (B) than five meters <u>ahead</u> (C) of <u>them</u> (D).",
          "options": [
            "(A) couldn't hardly",
            "(B) more",
            "(C) ahead",
            "(D) them"
          ],
          "answer": 0,
          "explanation": "'hardly' đã mang nghĩa bán phủ định ('hầu như không') nên không dùng cùng động từ phủ định 'couldn't' (lỗi phủ định kép) → sửa thành 'could hardly'."
        }
      ]
    },
    {
      "unitId": "U5-EN-ER05",
      "slot": "EN-ER05",
      "section": "language",
      "subsection": "english",
      "topic": "Error Identification - Used to + Bare Infinitive",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-040",
          "number": 40,
          "difficulty": 2,
          "prompt": "<strong>Each sentence has one error (A, B, C, or D). Find it:</strong><br>Before the high-speed railway was built, commuters in this province <u>used to spending</u> (A) nearly four hours <u>traveling</u> (B) to the capital <u>every</u> (C) <u>Monday</u> (D).",
          "options": [
            "(A) used to spending",
            "(B) traveling",
            "(C) every",
            "(D) Monday"
          ],
          "answer": 0,
          "explanation": "Diễn tả thói quen đã từng xảy ra trong quá khứ (nay không còn nữa) dùng 'used to + V (nguyên mẫu)' → sửa 'used to spending' thành 'used to spend'."
        }
      ]
    },
    {
      "unitId": "U5-EN-RW01",
      "slot": "EN-RW01",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Inversion (Not only...but also)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-041",
          "number": 41,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The new mangrove restoration program not only protects coastal villages from storms but also revives local fisheries.</em>",
          "options": [
            "Neither protecting coastal villages nor reviving local fisheries is achieved by the new mangrove restoration program.",
            "Not only the new mangrove restoration program protects coastal villages from storms, but also it revives local fisheries.",
            "Only after protecting coastal villages from storms does the new mangrove restoration program revive local fisheries.",
            "Not only does the new mangrove restoration program protect coastal villages from storms, but it also revives local fisheries."
          ],
          "answer": 3,
          "explanation": "Đảo ngữ với 'Not only' đứng đầu câu: 'Not only + trợ động từ (does) + S + V (nguyên mẫu), but S + also + V'."
        }
      ]
    },
    {
      "unitId": "U5-EN-RW02",
      "slot": "EN-RW02",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - It is high time",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-042",
          "number": 42,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>We really ought to upgrade our school's outdated computer lab without any further delay.</em>",
          "options": [
            "It is high time we upgrade our school's outdated computer lab.",
            "It is high time we upgraded our school's outdated computer lab.",
            "It was high time we will upgrade our school's outdated computer lab.",
            "We had better not upgrade our school's outdated computer lab right now."
          ],
          "answer": 1,
          "explanation": "Cấu trúc 'It is (high/about) time + S + V-ed (quá khứ giả định)' diễn tả đã đến lúc cần làm ngay một việc lẽ ra nên làm sớm hơn."
        }
      ]
    },
    {
      "unitId": "U5-EN-RW03",
      "slot": "EN-RW03",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Causative Form (Have sth done)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-043",
          "number": 43,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>A certified technician calibrated all twenty digital scales in our chemistry lab yesterday afternoon.</em>",
          "options": [
            "A certified technician had our chemistry lab calibrating twenty digital scales yesterday afternoon.",
            "We made all twenty digital scales calibrate a certified technician yesterday afternoon.",
            "We calibrated all twenty digital scales ourselves without a certified technician yesterday afternoon.",
            "We had all twenty digital scales in our chemistry lab calibrated by a certified technician yesterday afternoon."
          ],
          "answer": 3,
          "explanation": "Thể sai khiến bị động (nhờ/thuê ai làm gì cho vật của mình): 'have + sth + V3/ed (by sb)'."
        }
      ]
    },
    {
      "unitId": "U5-EN-RW04",
      "slot": "EN-RW04",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Inversion with So...that",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-044",
          "number": 44,
          "difficulty": 3,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>The violinist's performance was so moving that the entire concert hall gave her a five-minute standing ovation.</em>",
          "options": [
            "So moving was the violinist's performance that the entire concert hall gave her a five-minute standing ovation.",
            "So moving the violinist's performance was that the entire concert hall gave her a five-minute standing ovation.",
            "Such moving was the violinist's performance that the concert hall gave her a standing ovation.",
            "Too moving was the violinist's performance for the concert hall to applaud."
          ],
          "answer": 0,
          "explanation": "Đảo ngữ cấu trúc 'So + adj + be + S + that + mệnh đề kết quả' → 'So moving was the violinist's performance that...'."
        }
      ]
    },
    {
      "unitId": "U5-EN-RW05",
      "slot": "EN-RW05",
      "section": "language",
      "subsection": "english",
      "topic": "Sentence Restatement - Would rather + S + V-ed",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-045",
          "number": 45,
          "difficulty": 2,
          "prompt": "<strong>Which of the following best restates the given sentence?</strong><br><em>Please do not disclose the preliminary survey figures before the official report is published next Friday.</em>",
          "options": [
            "I would rather you didn't disclose the preliminary survey figures before the official report is published next Friday.",
            "I would rather you don't disclose the preliminary survey figures before next Friday.",
            "I prefer disclosing the preliminary survey figures before the official report is published next Friday.",
            "I would rather not to disclose the preliminary survey figures next Friday."
          ],
          "answer": 0,
          "explanation": "Cấu trúc lịch sự mong muốn ai đó không làm gì ở hiện tại/tương lai: 'would rather + S + V-ed (didn't + V)'."
        }
      ]
    },
    {
      "unitId": "U5-EN-RC01",
      "slot": "EN-RC01",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Forest Ecology",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 46 to 52:</strong></p><p class='mb-2'><strong>[1]</strong> Walking through an old-growth forest, it is easy to view trees as solitary competitors battling one another for sunlight, water, and soil nutrients. Beneath the forest floor, however, a vastly different picture unfolds. Roughly 90 percent of land plants form intimate partnerships with microscopic soil fungi known as mycorrhizae, whose hair-like filaments—called hyphae—weave together into sprawling underground networks linking the roots of neighboring trees.</p><p class='mb-2'><strong>[2]</strong> Forest ecologists informally nickname this subterranean lattice the “Wood Wide Web.” The partnership operates as a mutually beneficial trade: through photosynthesis, trees capture sunlight and convert carbon dioxide into sugars, sending up to 30 percent of those carbohydrates down to their fungal partners. In return, the ultra-fine fungal threads reach tiny soil pores that thick tree roots cannot penetrate, gathering phosphorus, nitrogen, and water and delivering them back to the trees.</p><p class='mb-2'><strong>[3]</strong> Even more remarkably, isotope-tracing experiments have shown that carbon and chemical warning signals can travel from one tree to another via shared fungal pathways. Mature, sunlit “hub trees” often channel surplus sugars to shaded seedlings struggling in the dark understory, boosting the young trees' odds of survival. When a tree is attacked by bark beetles, stress hormones can also migrate through the network, prompting nearby trees to synthesize defensive enzymes before the insects arrive.</p><p><strong>[4]</strong> Still, scientists caution against romanticizing forests as purely altruistic communities. Some forest plants—such as ghost pipes—hack the network to siphon carbon without contributing anything back, while certain tree species release growth-inhibiting toxins through fungal links to suppress rivals. Understanding this complex blend of cooperation and competition is reshaping modern forestry, encouraging selective logging practices that preserve ancient hub trees rather than clear-cutting entire woodlands.</p>",
      "questions": [
        {
          "id": "VACT27-P5-046",
          "number": 46,
          "difficulty": 1,
          "prompt": "What is the primary purpose of the passage?",
          "options": [
            "To explain how underground fungal networks connect forest trees and influence both ecology and forestry.",
            "To argue that trees never compete with one another for sunlight or soil nutrients.",
            "To describe how bark beetles destroy ancient forests across northern Europe.",
            "To compare the speed of Internet cables with the growth rate of forest fungi."
          ],
          "answer": 0,
          "explanation": "Toàn bài giới thiệu mạng lưới nấm rễ cộng sinh ('Wood Wide Web'), cơ chế trao đổi chất (đoạn 2), truyền đường và tín hiệu cảnh báo (đoạn 3), mặt cạnh tranh và ứng dụng vào quản lý rừng bền vững (đoạn 4)."
        },
        {
          "id": "VACT27-P5-047",
          "number": 47,
          "difficulty": 2,
          "prompt": "According to paragraph 2, what do mycorrhizal fungi receive from trees in exchange for minerals and water?",
          "options": [
            "Defensive enzymes produced during beetle attacks.",
            "Carbon-rich sugars generated by the trees through photosynthesis.",
            "Growth-inhibiting toxins that eliminate competing fungi.",
            "Direct sunlight channeled through hollow tree trunks."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 nêu rõ giao dịch đôi bên cùng có lợi: cây gửi tới 30% lượng đường carbohydrate tạo ra từ quang hợp xuống cho nấm rễ để đổi lấy phốt pho, nitơ và nước."
        },
        {
          "id": "VACT27-P5-048",
          "number": 48,
          "difficulty": 2,
          "prompt": "Why are fungal filaments (hyphae) better at extracting certain soil nutrients than tree roots alone?",
          "options": [
            "Because fungal threads are much finer and can reach tiny soil pores inaccessible to thicker tree roots.",
            "Because fungi perform photosynthesis underground without needing sunlight.",
            "Because tree roots cannot absorb water from moist forest soil.",
            "Because hyphae transform carbon dioxide directly into phosphorus."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 nêu trực tiếp: các sợi nấm siêu mảnh len lỏi vào những khe đất li ti mà rễ cây dày không thể chạm tới để thu thập phốt pho, nitơ và nước."
        },
        {
          "id": "VACT27-P5-049",
          "number": 49,
          "difficulty": 2,
          "prompt": "According to paragraph 3, what happens when a tree connected to a shared fungal network is attacked by bark beetles?",
          "options": [
            "The hub trees immediately sever all fungal links to isolate the damaged tree.",
            "Chemical stress signals travel through the network, enabling neighboring trees to prepare defensive enzymes in advance.",
            "Shaded seedlings send surplus sugars upward to repair the injured bark.",
            "The bark beetles are directly digested by microscopic soil fungi."
          ],
          "answer": 1,
          "explanation": "Câu cuối đoạn 3 cho biết hormone căng thẳng có thể truyền qua mạng nấm, thúc đẩy các cây gần đó tổng hợp enzyme phòng vệ trước khi côn trùng tấn công tới."
        },
        {
          "id": "VACT27-P5-050",
          "number": 50,
          "difficulty": 2,
          "prompt": "In paragraph 4, the word <strong>altruistic</strong> is closest in meaning to ______.",
          "options": [
            "selflessly generous",
            "biologically fragile",
            "rapidly expanding",
            "financially profitable"
          ],
          "answer": 0,
          "explanation": "Đoạn 4 cảnh báo không nên lãng mạn hóa khu rừng như những cộng đồng hoàn toàn vị tha ('purely altruistic') vì vẫn có loài 'ăn cắp' carbon và tiết độc ức chế đối thủ → 'altruistic' = vị tha, vô tư giúp đỡ ('selflessly generous')."
        },
        {
          "id": "VACT27-P5-051",
          "number": 51,
          "difficulty": 2,
          "prompt": "Why does the author mention <strong>ghost pipes</strong> in paragraph 4?",
          "options": [
            "To give an example of a mature hub tree that nourishes shaded seedlings.",
            "To illustrate that not all participants in underground fungal networks cooperate fairly.",
            "To prove that isotope-tracing experiments cannot detect carbon movement.",
            "To show which tree species produces the highest yield of commercial timber."
          ],
          "answer": 1,
          "explanation": "Loài thực vật ghost pipes hút trộm carbon từ mạng nấm mà không đóng góp lại gì — được nêu làm dẫn chứng rằng mạng lưới dưới lòng đất không hoàn toàn chỉ có hợp tác vị tha."
        },
        {
          "id": "VACT27-P5-052",
          "number": 52,
          "difficulty": 3,
          "prompt": "According to paragraph 4, how is research on mycorrhizal networks influencing modern forestry practices?",
          "options": [
            "It promotes clear-cutting entire forests so new seedlings can grow without competition.",
            "It encourages selective logging that keeps ancient hub trees intact to support forest regeneration.",
            "It recommends applying chemical fungicides to eliminate underground filaments before planting.",
            "It suggests replacing diverse forests with single-species plantations."
          ],
          "answer": 1,
          "explanation": "Câu cuối đoạn 4 nêu rõ: hiểu biết này thúc đẩy phương pháp khai thác chọn lọc ('selective logging') nhằm giữ lại các cây trung tâm cổ thụ thay vì chặt trắng toàn bộ khu rừng."
        }
      ]
    },
    {
      "unitId": "U5-EN-RC02",
      "slot": "EN-RC02",
      "section": "language",
      "subsection": "english",
      "topic": "English Reading Comprehension - Behavioral Economics",
      "passage": "<p class='mb-2'><strong>Read the passage carefully and answer questions 53 to 60:</strong></p><p class='mb-2'><strong>[1]</strong> Classical economic theory long assumed that human beings act as perfectly rational calculators who carefully weigh costs and benefits before every purchase or investment. Yet everyday behavior repeatedly contradicts that tidy model: shoppers eagerly buy discounted items they rarely use, and investors hold onto losing stocks far longer than logic justifies. Behavioral economics—pioneered by psychologists Daniel Kahneman and Amos Tversky—explains these puzzling habits by studying mental shortcuts known as cognitive biases.</p><p class='mb-2'><strong>[2]</strong> One of the most powerful mental traps is the <strong>anchoring effect</strong>, the tendency to rely heavily on the very first piece of information encountered when estimating value. When a retail store displays a jacket tagged “Originally $180, Now $99,” shoppers instinctively anchor on $180 and view $99 as an impressive bargain—even if the jacket's true market value was never more than $90. Remarkably, experiments demonstrate that even completely arbitrary numbers can subtly skew people's price judgments.</p><p class='mb-2'><strong>[3]</strong> Equally influential is <strong>loss aversion</strong>: psychological studies consistently reveal that the emotional pain of losing a given amount of money feels roughly twice as intense as the pleasure of gaining the exact same sum. Because losses sting so sharply, people often take disproportionate risks to avoid locking in a definite loss, or refuse to abandon failing projects simply because they have already invested significant time and money—a related pitfall called the sunk-cost fallacy.</p><p class='mb-2'><strong>[4]</strong> Another widespread distortion is <strong>confirmation bias</strong>, our habit of seeking out, remembering, and interpreting evidence in ways that validate what we already believe while dismissing contradictory data. On social media platforms, algorithmic feeds can amplify this tendency by continuously surfacing articles and videos that echo a user's existing views.</p><p class='mb-2'><strong>[5]</strong> Recognizing cognitive biases does not magically erase them, because mental shortcuts evolved to help our brains make fast decisions under uncertainty. However, behavioral researchers suggest practical “decision hygiene” habits: comparing prices against an independent budget rather than a store's listed original price, actively listing counterarguments before major commitments, and evaluating ongoing projects based strictly on future returns rather than past spending.</p><p><strong>[6]</strong> By building simple structural safeguards into daily choices, consumers and leaders alike can steer clear of predictable errors without having to become emotionless computers.</p>",
      "questions": [
        {
          "id": "VACT27-P5-053",
          "number": 53,
          "difficulty": 2,
          "prompt": "What is the main subject of the passage?",
          "options": [
            "How cognitive biases lead people away from purely rational choices and how practical habits can reduce their impact.",
            "Why classical economic formulas are superior to modern psychological experiments.",
            "How retail stores design jackets to reduce manufacturing expenses.",
            "Why social media platforms were originally invented by behavioral economists."
          ],
          "answer": 0,
          "explanation": "Bài đọc trình bày kinh tế học hành vi, giải thích 3 thiên kiến nhận thức phổ biến (anchoring, loss aversion/sunk-cost, confirmation bias) và nêu các thói quen 'vệ sinh quyết định' để hạn chế sai lầm."
        },
        {
          "id": "VACT27-P5-054",
          "number": 54,
          "difficulty": 2,
          "prompt": "According to paragraph 1, how does behavioral economics challenge classical economic theory?",
          "options": [
            "By proving that people never compare prices when shopping online.",
            "By showing that human decisions are regularly influenced by mental shortcuts rather than purely rational cost-benefit calculations.",
            "By claiming that stock markets are controlled solely by emotional algorithms.",
            "By arguing that discounts always increase the quality of consumer goods."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 đối lập kinh tế học cổ điển (con người tính toán lý trí hoàn hảo) với kinh tế học hành vi (quyết định chịu chi phối bởi các lối tắt tư duy gọi là thiên kiến nhận thức)."
        },
        {
          "id": "VACT27-P5-055",
          "number": 55,
          "difficulty": 2,
          "prompt": "In paragraph 2, how does the jacket price tag (“Originally $180, Now $99”) illustrate the <strong>anchoring effect</strong>?",
          "options": [
            "It shows that shoppers always calculate a product's true manufacturing cost before buying.",
            "It demonstrates how an initial high reference price shapes buyers' perception of a deal, regardless of the item's actual value.",
            "It proves that shoppers prefer buying items priced above $180.",
            "It shows that arbitrary numbers have zero influence on experienced consumers."
          ],
          "answer": 1,
          "explanation": "Người mua neo tâm lý vào con số đầu tiên ($180) nên thấy $99 rất hời, kể cả khi giá trị thị trường thực tế của chiếc áo không quá $90."
        },
        {
          "id": "VACT27-P5-056",
          "number": 56,
          "difficulty": 2,
          "prompt": "According to paragraph 3, what does research on <strong>loss aversion</strong> indicate about human emotions?",
          "options": [
            "The joy of winning $100 is twice as strong as the pain of losing $100.",
            "The psychological sting of losing an amount feels roughly twice as intense as the pleasure of gaining the same amount.",
            "People easily abandon failing projects once they realize money has been spent.",
            "Financial losses affect only professional stock investors rather than ordinary consumers."
          ],
          "answer": 1,
          "explanation": "Đoạn 3 nêu rõ: nỗi đau tâm lý khi mất một số tiền mạnh gấp khoảng hai lần niềm vui khi nhận được đúng số tiền đó."
        },
        {
          "id": "VACT27-P5-057",
          "number": 57,
          "difficulty": 2,
          "prompt": "In paragraph 2, the word <strong>skew</strong> is closest in meaning to ______.",
          "options": [
            "distort",
            "verify",
            "stabilize",
            "eliminate"
          ],
          "answer": 0,
          "explanation": "'even completely arbitrary numbers can subtly skew people's price judgments' → 'skew' = làm lệch lạc, bóp méo ('distort')."
        },
        {
          "id": "VACT27-P5-058",
          "number": 58,
          "difficulty": 2,
          "prompt": "According to paragraph 4, how can social media algorithms worsen <strong>confirmation bias</strong>?",
          "options": [
            "By forcing users to read lengthy academic studies with opposing viewpoints.",
            "By repeatedly presenting content that reinforces a user's preexisting beliefs.",
            "By hiding all news articles and videos from users' personal feeds.",
            "By charging higher subscription fees for balanced journalism."
          ],
          "answer": 1,
          "explanation": "Câu cuối đoạn 4 nêu trực tiếp: thuật toán khuếch đại thiên kiến xác nhận bằng cách liên tục hiển thị các bài viết, video đồng vọng với quan điểm sẵn có của người dùng."
        },
        {
          "id": "VACT27-P5-059",
          "number": 59,
          "difficulty": 3,
          "prompt": "Which of the following actions best represents a “decision hygiene” habit recommended in paragraph 5 to counter the <strong>sunk-cost fallacy</strong>?",
          "options": [
            "Continuing a losing business project solely because you have already spent two years on it.",
            "Judging whether to continue an ongoing project strictly on its expected future returns rather than past spending.",
            "Relying on a retailer's original list price to decide whether a discount is fair.",
            "Consulting only friends who already agree with your initial business plan."
          ],
          "answer": 1,
          "explanation": "Đoạn 5 khuyến nghị đánh giá các dự án đang triển khai dựa thuần túy trên lợi ích tương lai thay vì số tiền/thời gian đã bỏ ra trong quá khứ — đây chính là cách hóa giải ngụy biện chi phí chìm (sunk-cost fallacy)."
        },
        {
          "id": "VACT27-P5-060",
          "number": 60,
          "difficulty": 2,
          "prompt": "Why does the author state in paragraph 5 that merely knowing about cognitive biases does not erase them?",
          "options": [
            "Because cognitive biases only occur during sleep when the conscious mind is inactive.",
            "Because mental shortcuts evolved deeply to help human brains make rapid choices amid uncertainty.",
            "Because most behavioral economists disagree on whether biases actually exist.",
            "Because human brains are incapable of following simple structural safeguards."
          ],
          "answer": 1,
          "explanation": "Câu đầu đoạn 5 nêu rõ: nhận biết thiên kiến không tự xóa bỏ chúng vì các lối tắt tư duy đã tiến hóa để giúp não bộ ra quyết định nhanh trong điều kiện thiếu chắc chắn."
        }
      ]
    },
    {
      "unitId": "U5-M01",
      "slot": "M01",
      "section": "math",
      "subsection": "math",
      "topic": "Đại số - Bài toán chuyển động ca nô xuôi dòng, ngược dòng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-061",
          "number": 61,
          "difficulty": 1,
          "prompt": "Một chiếc ca nô có vận tốc thực khi nước yên lặng là 18 km/h chạy trên một dòng sông có vận tốc dòng nước là 2 km/h. Tổng thời gian để ca nô đi xuôi dòng 40 km rồi quay ngược dòng 40 km trở về điểm xuất phát là:",
          "options": [
            "4 giờ 00 phút.",
            "4 giờ 20 phút.",
            "4 giờ 30 phút.",
            "4 giờ 45 phút."
          ],
          "answer": 2,
          "explanation": "Vận tốc xuôi dòng = 18 + 2 = 20 km/h ⇒ t<sub>xuôi</sub> = 40 / 20 = 2 giờ. Vận tốc ngược dòng = 18 − 2 = 16 km/h ⇒ t<sub>ngược</sub> = 40 / 16 = 2,5 giờ. Tổng thời gian = 2 + 2,5 = 4,5 giờ = 4 giờ 30 phút."
        }
      ]
    },
    {
      "unitId": "U5-M02",
      "slot": "M02",
      "section": "math",
      "subsection": "math",
      "topic": "Đạo hàm - Đơn điệu hàm bậc ba chứa tham số trên R",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-062",
          "number": 62,
          "difficulty": 2,
          "prompt": "Có bao nhiêu giá trị nguyên của tham số m để hàm số y = (1/3)x<sup>3</sup> − mx<sup>2</sup> + (m + 6)x − 2 đồng biến trên toàn bộ tập số thực ℝ?",
          "options": [
            "4.",
            "5.",
            "6.",
            "7."
          ],
          "answer": 2,
          "explanation": "Đạo hàm y' = x<sup>2</sup> − 2mx + (m + 6). Hàm số đồng biến trên ℝ ⇔ y' ≥ 0 với mọi x ∈ ℝ ⇔ Δ' = m<sup>2</sup> − (m + 6) ≤ 0 ⇔ (m − 3)(m + 2) ≤ 0 ⇔ −2 ≤ m ≤ 3. Các giá trị nguyên là {−2; −1; 0; 1; 2; 3}, có đúng 6 giá trị."
        }
      ]
    },
    {
      "unitId": "U5-M03",
      "slot": "M03",
      "section": "math",
      "subsection": "math",
      "topic": "Hàm số mũ - Tăng trưởng quần thể vi khuẩn",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-063",
          "number": 63,
          "difficulty": 1,
          "prompt": "Một mẫu nuôi cấy ban đầu có 500 tế bào vi khuẩn. Trong điều kiện tối ưu, số lượng vi khuẩn tăng gấp đôi sau mỗi 30 phút. Số tế bào vi khuẩn có trong mẫu sau đúng 3 giờ bằng:",
          "options": [
            "8.000.",
            "16.000.",
            "32.000.",
            "64.000."
          ],
          "answer": 2,
          "explanation": "Trong 3 giờ = 180 phút, số lần nhân đôi là 180 / 30 = 6 lần. Tổng số tế bào sau 3 giờ: N = 500 × 2<sup>6</sup> = 500 × 64 = 32.000 tế bào."
        }
      ]
    },
    {
      "unitId": "U5-M04",
      "slot": "M04",
      "section": "math",
      "subsection": "math",
      "topic": "Bất phương trình logarit cơ số nhỏ hơn 1",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-064",
          "number": 64,
          "difficulty": 2,
          "prompt": "Số nghiệm nguyên của bất phương trình log<sub>1/2</sub>(x − 2) ≥ −3 là:",
          "options": [
            "6.",
            "7.",
            "8.",
            "9."
          ],
          "answer": 2,
          "explanation": "Điều kiện x > 2. Vì cơ số 1/2 < 1 nên bất phương trình đảo chiều: x − 2 ≤ (1/2)<sup>−3</sup> = 8 ⇔ x ≤ 10. Kết hợp điều kiện ta được 2 < x ≤ 10 ⇒ các nghiệm nguyên là {3; 4; 5; 6; 7; 8; 9; 10}, gồm đúng 8 nghiệm."
        }
      ]
    },
    {
      "unitId": "U5-M05",
      "slot": "M05",
      "section": "math",
      "subsection": "math",
      "topic": "Nhị thức Newton - Tìm hệ số của số hạng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-065",
          "number": 65,
          "difficulty": 2,
          "prompt": "Hệ số của x<sup>3</sup> trong khai triển nhị thức (2x − 1)<sup>5</sup> bằng:",
          "options": [
            "−80.",
            "40.",
            "80.",
            "160."
          ],
          "answer": 2,
          "explanation": "Số hạng tổng quát là C<sub>5</sub><sup>k</sup>·(2x)<sup>5−k</sup>·(−1)<sup>k</sup>. Để có x<sup>3</sup> cần 5 − k = 3 ⇒ k = 2. Hệ số tương ứng = C<sub>5</sub><sup>2</sup> · 2<sup>3</sup> · (−1)<sup>2</sup> = 10 × 8 × 1 = 80."
        }
      ]
    },
    {
      "unitId": "U5-M06",
      "slot": "M06",
      "section": "math",
      "subsection": "math",
      "topic": "Lý thuyết đồ thị - Bổ đề bắt tay (Handshaking Lemma)",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-066",
          "number": 66,
          "difficulty": 2,
          "prompt": "Một đơn đồ thị vô hướng gồm 8 đỉnh, trong đó có đúng 4 đỉnh bậc 4, 2 đỉnh bậc 3 và 2 đỉnh bậc 2. Tổng số cạnh của đồ thị này bằng:",
          "options": [
            "11.",
            "12.",
            "13.",
            "14."
          ],
          "answer": 2,
          "explanation": "Theo bổ đề bắt tay, tổng bậc tất cả các đỉnh bằng 2 lần số cạnh: 2E = 4·4 + 2·3 + 2·2 = 16 + 6 + 4 = 26 ⇒ số cạnh E = 26 / 2 = 13."
        }
      ]
    },
    {
      "unitId": "U5-M07",
      "slot": "M07",
      "section": "math",
      "subsection": "math",
      "topic": "Hàm số lượng giác - Giá trị lớn nhất, nhỏ nhất",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-067",
          "number": 67,
          "difficulty": 2,
          "prompt": "Giá trị lớn nhất của hàm số y = 3sin x − 4cos x + 5 trên ℝ bằng:",
          "options": [
            "8.",
            "9.",
            "10.",
            "12."
          ],
          "answer": 2,
          "explanation": "Áp dụng bất đẳng thức Bunhiacôpxki: |3sin x − 4cos x| ≤ √(3<sup>2</sup> + (−4)<sup>2</sup>) = 5 ⇒ −5 ≤ 3sin x − 4cos x ≤ 5. Cộng thêm 5 vào các vế ta được 0 ≤ y ≤ 10 ⇒ giá trị lớn nhất bằng 10."
        }
      ]
    },
    {
      "unitId": "U5-M08",
      "slot": "M08",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Khoảng cách từ điểm đến đường thẳng",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-068",
          "number": 68,
          "difficulty": 1,
          "prompt": "Trong mặt phẳng tọa độ Oxy, khoảng cách từ điểm M(2; −1) đến đường thẳng Δ: 3x − 4y + 5 = 0 bằng:",
          "options": [
            "1.",
            "2.",
            "3.",
            "5."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức khoảng cách: d(M, Δ) = |3(2) − 4(−1) + 5| / √(3<sup>2</sup> + (−4)<sup>2</sup>) = |6 + 4 + 5| / 5 = 15 / 5 = 3."
        }
      ]
    },
    {
      "unitId": "U5-M09",
      "slot": "M09",
      "section": "math",
      "subsection": "math",
      "topic": "Đạo hàm - Phương trình tiếp tuyến của đồ thị",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-069",
          "number": 69,
          "difficulty": 2,
          "prompt": "Phương trình tiếp tuyến của đồ thị hàm số y = x<sup>3</sup> − 3x + 1 tại điểm M(2; 3) là:",
          "options": [
            "y = 9x − 15.",
            "y = 9x + 15.",
            "y = 6x − 9.",
            "y = 9x − 21."
          ],
          "answer": 0,
          "explanation": "Đạo hàm y' = 3x<sup>2</sup> − 3 ⇒ hệ số góc tiếp tuyến tại x<sub>0</sub> = 2 là k = y'(2) = 3·4 − 3 = 9. Phương trình tiếp tuyến: y = 9(x − 2) + 3 = 9x − 15."
        }
      ]
    },
    {
      "unitId": "U5-M10",
      "slot": "M10",
      "section": "math",
      "subsection": "math",
      "topic": "Tích phân xác định hàm lượng giác",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-070",
          "number": 70,
          "difficulty": 1,
          "prompt": "Giá trị của tích phân I = ∫<sub>0</sub><sup>π/2</sup> (2sin x + 3cos x)dx bằng:",
          "options": [
            "1.",
            "3.",
            "5.",
            "6."
          ],
          "answer": 2,
          "explanation": "I = (−2cos x + 3sin x)|<sub>0</sub><sup>π/2</sup> = (−2·0 + 3·1) − (−2·1 + 3·0) = 3 − (−2) = 5."
        }
      ]
    },
    {
      "unitId": "U5-M11",
      "slot": "M11",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng tích phân - Diện tích hình phẳng giới hạn bởi parabol và trục hoành",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-071",
          "number": 71,
          "difficulty": 2,
          "prompt": "Diện tích hình phẳng giới hạn bởi đồ thị hàm số y = 4 − x<sup>2</sup> và trục hoành Ox bằng:",
          "options": [
            "16/3.",
            "28/3.",
            "32/3.",
            "16."
          ],
          "answer": 2,
          "explanation": "Giao điểm với Ox: 4 − x<sup>2</sup> = 0 ⇔ x = ±2. Diện tích S = ∫<sub>−2</sub><sup>2</sup> (4 − x<sup>2</sup>)dx = 2·(4x − x<sup>3</sup>/3)|<sub>0</sub><sup>2</sup> = 2·(8 − 8/3) = 32/3."
        }
      ]
    },
    {
      "unitId": "U5-M12",
      "slot": "M12",
      "section": "math",
      "subsection": "math",
      "topic": "Ứng dụng đạo hàm - Tối ưu thể tích chiếc hộp không nắp",
      "passage": null,
      "questions": [
        {
          "id": "VACT27-P5-072",
          "number": 72,
          "difficulty": 3,
          "prompt": "Từ một tấm bìa hình vuông cạnh 12 cm, người ta cắt bỏ ở bốn góc bốn hình vuông bằng nhau có cạnh x (cm) rồi gấp lại thành một chiếc hộp hình hộp chữ nhật không nắp. Thể tích lớn nhất có thể của chiếc hộp bằng:",
          "options": [
            "108 cm<sup>3</sup>.",
            "128 cm<sup>3</sup>.",
            "144 cm<sup>3</sup>.",
            "216 cm<sup>3</sup>."
          ],
          "answer": 1,
          "explanation": "Đáy hộp là hình vuông cạnh 12 − 2x, chiều cao x (0 < x < 6). Thể tích V(x) = x(12 − 2x)<sup>2</sup> = 4x<sup>3</sup> − 48x<sup>2</sup> + 144x. Đạo hàm V'(x) = 12x<sup>2</sup> − 96x + 144 = 12(x − 2)(x − 6) = 0 ⇒ x = 2 cm ⇒ V<sub>max</sub> = 2 × 8<sup>2</sup> = 128 cm<sup>3</sup>."
        }
      ]
    },
    {
      "unitId": "U5-MC1",
      "slot": "MC1",
      "section": "math",
      "subsection": "math",
      "topic": "Quy hoạch tuyến tính - Tối thiểu hóa chi phí phối trộn",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 73 đến 74:</strong></p><p>Một trang trại cần phối trộn hai loại phân bón A (x kg) và B (y kg) để cung cấp dinh dưỡng cho vườn cây. Mỗi kg phân A chứa 2 đơn vị Đạm và 1 đơn vị Lân; mỗi kg phân B chứa 1 đơn vị Đạm và 2 đơn vị Lân. Khu vườn cần tối thiểu <strong>10 đơn vị Đạm</strong> và <strong>11 đơn vị Lân</strong>. Giá mua phân A là <strong>30 nghìn đồng/kg</strong> và phân B là <strong>25 nghìn đồng/kg</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P5-073",
          "number": 73,
          "difficulty": 1,
          "prompt": "Hệ bất phương trình biểu diễn các điều kiện ràng buộc về lượng dinh dưỡng tối thiểu là:",
          "options": [
            "2x + y ≥ 10; x + 2y ≥ 11; x ≥ 0; y ≥ 0.",
            "2x + y ≤ 10; x + 2y ≤ 11; x ≥ 0; y ≥ 0.",
            "x + 2y ≥ 10; 2x + y ≥ 11; x ≥ 0; y ≥ 0.",
            "30x + 25y ≥ 10; x + y ≥ 11; x ≥ 0; y ≥ 0."
          ],
          "answer": 0,
          "explanation": "Lượng Đạm: 2x + y ≥ 10; lượng Lân: x + 2y ≥ 11; khối lượng không âm: x ≥ 0, y ≥ 0."
        },
        {
          "id": "VACT27-P5-074",
          "number": 74,
          "difficulty": 3,
          "prompt": "Chi phí mua phân bón thấp nhất để đáp ứng đủ yêu cầu dinh dưỡng của khu vườn bằng:",
          "options": [
            "180 nghìn đồng.",
            "190 nghìn đồng.",
            "225 nghìn đồng.",
            "250 nghìn đồng."
          ],
          "answer": 1,
          "explanation": "Miền nghiệm có 3 điểm góc là A(0; 10), B(11; 0) và giao điểm C(3; 4) của hệ 2x + y = 10 và x + 2y = 11. Tính chi phí C(x, y) = 30x + 25y: tại A là 250; tại B là 330; tại C là 30·3 + 25·4 = 190 nghìn đồng (nhỏ nhất)."
        }
      ]
    },
    {
      "unitId": "U5-MC2",
      "slot": "MC2",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học Oxyz - Giao điểm & Góc giữa đường thẳng và mặt phẳng",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 75 đến 76:</strong></p><p>Trong không gian tọa độ Oxyz, cho đường thẳng d có phương trình tham số x = 1 + t, y = 2, z = −1 + t (t ∈ ℝ) và mặt phẳng (P): x + y − 5 = 0.</p>",
      "questions": [
        {
          "id": "VACT27-P5-075",
          "number": 75,
          "difficulty": 1,
          "prompt": "Tọa độ giao điểm M của đường thẳng d và mặt phẳng (P) là:",
          "options": [
            "M(3; 2; 1).",
            "M(2; 2; 0).",
            "M(3; 2; −1).",
            "M(1; 4; −1)."
          ],
          "answer": 0,
          "explanation": "Thay phương trình tham số của d vào (P): (1 + t) + 2 − 5 = 0 ⇔ t = 2. Thay t = 2 vào d thu được M(3; 2; 1)."
        },
        {
          "id": "VACT27-P5-076",
          "number": 76,
          "difficulty": 2,
          "prompt": "Góc giữa đường thẳng d và mặt phẳng (P) bằng:",
          "options": [
            "30°.",
            "45°.",
            "60°.",
            "90°."
          ],
          "answer": 0,
          "explanation": "Vectơ chỉ phương của d là u = (1; 0; 1), vectơ pháp tuyến của (P) là n = (1; 1; 0). Ta có sin(d, (P)) = |u·n| / (|u|·|n|) = |1·1 + 0·1 + 1·0| / (√2 · √2) = 1/2 ⇒ góc bằng 30°."
        }
      ]
    },
    {
      "unitId": "U5-MC3",
      "slot": "MC3",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học tọa độ phẳng Oxy - Đường Parabol",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 77 đến 78:</strong></p><p>Trong mặt phẳng tọa độ Oxy, cho parabol (P) có phương trình chính tắc y<sup>2</sup> = 8x.</p>",
      "questions": [
        {
          "id": "VACT27-P5-077",
          "number": 77,
          "difficulty": 1,
          "prompt": "Tọa độ tiêu điểm F và phương trình đường chuẩn Δ của parabol (P) lần lượt là:",
          "options": [
            "F(2; 0) và Δ: x = −2.",
            "F(4; 0) và Δ: x = −4.",
            "F(2; 0) và Δ: x = 2.",
            "F(0; 2) và Δ: y = −2."
          ],
          "answer": 0,
          "explanation": "Từ y<sup>2</sup> = 2px = 8x ⇒ p = 4 ⇒ p/2 = 2. Do đó tiêu điểm F(2; 0) và đường chuẩn Δ: x = −2."
        },
        {
          "id": "VACT27-P5-078",
          "number": 78,
          "difficulty": 2,
          "prompt": "Điểm M(x<sub>0</sub>; y<sub>0</sub>) thuộc parabol (P) thỏa mãn khoảng cách đến tiêu điểm MF = 6. Hoành độ x<sub>0</sub> của điểm M bằng:",
          "options": [
            "2.",
            "4.",
            "6.",
            "8."
          ],
          "answer": 1,
          "explanation": "Bán kính qua tiêu điểm của điểm M(x<sub>0</sub>; y<sub>0</sub>) thuộc (P) là MF = x<sub>0</sub> + p/2 = x<sub>0</sub> + 2. Từ x<sub>0</sub> + 2 = 6 ⇒ x<sub>0</sub> = 4."
        }
      ]
    },
    {
      "unitId": "U5-MC4",
      "slot": "MC4",
      "section": "math",
      "subsection": "math",
      "topic": "Khảo sát hàm trùng phương & Tam giác cực trị",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 79 đến 81:</strong></p><p>Cho hàm số trùng phương y = x<sup>4</sup> − 6x<sup>2</sup> + 5 có đồ thị là (C).</p>",
      "questions": [
        {
          "id": "VACT27-P5-079",
          "number": 79,
          "difficulty": 1,
          "prompt": "Giá trị cực đại y<sub>CĐ</sub> và giá trị cực tiểu y<sub>CT</sub> của hàm số đã cho lần lượt là:",
          "options": [
            "y<sub>CĐ</sub> = 5 và y<sub>CT</sub> = −4.",
            "y<sub>CĐ</sub> = 5 và y<sub>CT</sub> = −3.",
            "y<sub>CĐ</sub> = 0 và y<sub>CT</sub> = −4.",
            "y<sub>CĐ</sub> = 4 và y<sub>CT</sub> = −5."
          ],
          "answer": 0,
          "explanation": "Đạo hàm y' = 4x<sup>3</sup> − 12x = 4x(x<sup>2</sup> − 3) = 0 ⇔ x = 0 hoặc x = ±√3. Tại x = 0: y<sub>CĐ</sub> = 5; tại x = ±√3: y<sub>CT</sub> = 9 − 18 + 5 = −4."
        },
        {
          "id": "VACT27-P5-080",
          "number": 80,
          "difficulty": 2,
          "prompt": "Ba điểm cực trị A, B, C của đồ thị (C) tạo thành một tam giác cân. Diện tích của tam giác ABC bằng:",
          "options": [
            "9/2.",
            "9√3.",
            "18.",
            "18√3."
          ],
          "answer": 1,
          "explanation": "Ba điểm cực trị là A(0; 5), B(−√3; −4) và C(√3; −4). Cạnh đáy BC = 2√3, chiều cao từ A xuống BC là h = 5 − (−4) = 9 ⇒ diện tích S = (1/2) · 2√3 · 9 = 9√3."
        },
        {
          "id": "VACT27-P5-081",
          "number": 81,
          "difficulty": 2,
          "prompt": "Có bao nhiêu giá trị nguyên của tham số m để phương trình x<sup>4</sup> − 6x<sup>2</sup> + 5 = m có đúng 4 nghiệm thực phân biệt?",
          "options": [
            "7.",
            "8.",
            "9.",
            "10."
          ],
          "answer": 1,
          "explanation": "Đường thẳng y = m cắt đồ thị (C) tại 4 điểm phân biệt ⇔ y<sub>CT</sub> < m < y<sub>CĐ</sub> ⇔ −4 < m < 5. Các giá trị nguyên của m là {−3; −2; −1; 0; 1; 2; 3; 4}, gồm đúng 8 giá trị."
        }
      ]
    },
    {
      "unitId": "U5-MC5",
      "slot": "MC5",
      "section": "math",
      "subsection": "math",
      "topic": "Xác suất độc lập & Phép thử Bernoulli",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 82 đến 84:</strong></p><p>Một vận động viên bắn cung thực hiện <strong>3 phát bắn độc lập</strong> vào hồng tâm. Biết xác suất bắn trúng hồng tâm ở mỗi phát bắn đều bằng <strong>0,8</strong> (và xác suất bắn trượt bằng 0,2).</p>",
      "questions": [
        {
          "id": "VACT27-P5-082",
          "number": 82,
          "difficulty": 1,
          "prompt": "Xác suất để vận động viên đó bắn <strong>trúng cả 3 phát</strong> bằng:",
          "options": [
            "24,0%.",
            "51,2%.",
            "64,0%.",
            "80,0%."
          ],
          "answer": 1,
          "explanation": "Vì 3 phát bắn độc lập nên P(trúng cả 3) = 0,8<sup>3</sup> = 0,512 = 51,2%."
        },
        {
          "id": "VACT27-P5-083",
          "number": 83,
          "difficulty": 2,
          "prompt": "Xác suất để vận động viên đó bắn <strong>trúng đúng 2 phát</strong> trong 3 phát bắn bằng:",
          "options": [
            "12,8%.",
            "25,6%.",
            "38,4%.",
            "48,0%."
          ],
          "answer": 2,
          "explanation": "Áp dụng công thức Bernoulli: P(trúng đúng 2) = C<sub>3</sub><sup>2</sup> · (0,8)<sup>2</sup> · (0,2)<sup>1</sup> = 3 × 0,64 × 0,2 = 0,384 = 38,4%."
        },
        {
          "id": "VACT27-P5-084",
          "number": 84,
          "difficulty": 2,
          "prompt": "Xác suất để vận động viên đó bắn <strong>trúng ít nhất 1 phát</strong> bằng:",
          "options": [
            "96,0%.",
            "98,4%.",
            "99,2%.",
            "99,8%."
          ],
          "answer": 2,
          "explanation": "Dùng biến cố đối (trượt cả 3 phát: 0,2<sup>3</sup> = 0,008): P(trúng ít nhất 1) = 1 − 0,008 = 0,992 = 99,2%."
        }
      ]
    },
    {
      "unitId": "U5-MC6",
      "slot": "MC6",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Hình nón tròn xoay",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 85 đến 87:</strong></p><p>Cho hình nón tròn xoay có bán kính đáy r = 6 cm và chiều cao h = 8 cm.</p>",
      "questions": [
        {
          "id": "VACT27-P5-085",
          "number": 85,
          "difficulty": 1,
          "prompt": "Độ dài đường sinh l và diện tích xung quanh S<sub>xq</sub> của hình nón lần lượt bằng:",
          "options": [
            "l = 10 cm và S<sub>xq</sub> = 60π cm<sup>2</sup>.",
            "l = 10 cm và S<sub>xq</sub> = 120π cm<sup>2</sup>.",
            "l = 14 cm và S<sub>xq</sub> = 84π cm<sup>2</sup>.",
            "l = 10 cm và S<sub>xq</sub> = 48π cm<sup>2</sup>."
          ],
          "answer": 0,
          "explanation": "Đường sinh l = √(r<sup>2</sup> + h<sup>2</sup>) = √(6<sup>2</sup> + 8<sup>2</sup>) = 10 cm. Diện tích xung quanh S<sub>xq</sub> = πrl = π·6·10 = 60π cm<sup>2</sup>."
        },
        {
          "id": "VACT27-P5-086",
          "number": 86,
          "difficulty": 1,
          "prompt": "Diện tích toàn phần S<sub>tp</sub> của hình nón đã cho bằng:",
          "options": [
            "60π cm<sup>2</sup>.",
            "84π cm<sup>2</sup>.",
            "96π cm<sup>2</sup>.",
            "108π cm<sup>2</sup>."
          ],
          "answer": 2,
          "explanation": "Diện tích toàn phần S<sub>tp</sub> = S<sub>xq</sub> + πr<sup>2</sup> = 60π + 36π = 96π cm<sup>2</sup>."
        },
        {
          "id": "VACT27-P5-087",
          "number": 87,
          "difficulty": 1,
          "prompt": "Thể tích V của khối nón đã cho bằng:",
          "options": [
            "48π cm<sup>3</sup>.",
            "72π cm<sup>3</sup>.",
            "96π cm<sup>3</sup>.",
            "288π cm<sup>3</sup>."
          ],
          "answer": 2,
          "explanation": "Thể tích khối nón V = (1/3)πr<sup>2</sup>h = (1/3)·π·36·8 = 96π cm<sup>3</sup>."
        }
      ]
    },
    {
      "unitId": "U5-MC7",
      "slot": "MC7",
      "section": "math",
      "subsection": "math",
      "topic": "Hình học không gian - Hình chóp có cạnh bên vuông góc với đáy",
      "passage": "<p><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 88 đến 90:</strong></p><p>Cho hình chóp S.ABC có cạnh bên SA vuông góc với mặt phẳng đáy (ABC). Đáy ABC là tam giác vuông tại B với AB = a√3, BC = a và chiều cao SA = a.</p>",
      "questions": [
        {
          "id": "VACT27-P5-088",
          "number": 88,
          "difficulty": 1,
          "prompt": "Thể tích V của khối chóp S.ABC bằng:",
          "options": [
            "(a<sup>3</sup>√3) / 6.",
            "(a<sup>3</sup>√3) / 3.",
            "(a<sup>3</sup>√3) / 2.",
            "a<sup>3</sup>√3."
          ],
          "answer": 0,
          "explanation": "Diện tích đáy S<sub>ABC</sub> = (1/2)·AB·BC = (a<sup>2</sup>√3)/2. Thể tích V = (1/3)·S<sub>ABC</sub>·SA = (1/3)·[(a<sup>2</sup>√3)/2]·a = (a<sup>3</sup>√3)/6."
        },
        {
          "id": "VACT27-P5-089",
          "number": 89,
          "difficulty": 2,
          "prompt": "Góc giữa mặt phẳng (SBC) và mặt phẳng đáy (ABC) bằng:",
          "options": [
            "30°.",
            "45°.",
            "60°.",
            "90°."
          ],
          "answer": 0,
          "explanation": "Vì BC ⊥ AB và BC ⊥ SA ⇒ BC ⊥ (SAB) ⇒ BC ⊥ SB. Do đó góc giữa (SBC) và (ABC) là góc SBA. Ta có tan(SBA) = SA / AB = a / (a√3) = 1/√3 ⇒ góc bằng 30°."
        },
        {
          "id": "VACT27-P5-090",
          "number": 90,
          "difficulty": 3,
          "prompt": "Khoảng cách từ điểm A đến mặt phẳng (SBC) bằng:",
          "options": [
            "a / 2.",
            "(a√2) / 2.",
            "(a√3) / 2.",
            "a."
          ],
          "answer": 2,
          "explanation": "Trong mặt phẳng (SAB), kẻ AH ⊥ SB (H ∈ SB). Vì BC ⊥ (SAB) ⇒ BC ⊥ AH ⇒ AH ⊥ (SBC). Trong tam giác vuông SAB: SB = √(SA<sup>2</sup> + AB<sup>2</sup>) = √(a<sup>2</sup> + 3a<sup>2</sup>) = 2a ⇒ d(A, (SBC)) = AH = (SA·AB) / SB = (a·a√3) / (2a) = (a√3) / 2."
        }
      ]
    },
    {
      "unitId": "U5-LG1",
      "slot": "LG1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Phân bổ căn hộ tòa nhà 6 tầng",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 91 đến 93:</strong></p><p class='mb-2'>Sáu người gồm <strong>Dũng, Hà, Khánh, My, Quang, Tâm</strong> sống tại 6 tầng khác nhau của một tòa chung cư đánh số từ <strong>tầng 1 (thấp nhất) đến tầng 6 (cao nhất)</strong>, mỗi tầng đúng 1 người. Biết các dữ kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>Tâm</strong> sống ở tầng 1.</li><li><strong>Quang</strong> sống ở tầng ngay phía trên tầng của <strong>Dũng</strong>.</li><li>Giữa tầng của <strong>Hà</strong> và tầng của <strong>My</strong> có đúng 2 tầng khác.</li><li><strong>Khánh</strong> sống ở một tầng mang số chẵn và ở tầng thấp hơn <strong>Hà</strong>.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P5-091",
          "number": 91,
          "difficulty": 2,
          "prompt": "Ai là người <strong>chắc chắn</strong> sống ở <strong>tầng 2</strong>?",
          "options": [
            "Dũng.",
            "Khánh.",
            "My.",
            "Quang."
          ],
          "answer": 1,
          "explanation": "Tâm = tầng 1. Khánh ở tầng chẵn và thấp hơn Hà nên Khánh chỉ có thể ở tầng 2 hoặc 4. Nếu Khánh = tầng 4 ⇒ Hà = tầng 6 ⇒ My = tầng 3 (cách Hà 2 tầng); khi đó chỉ còn tầng 2 và tầng 5 không liền kề nên không xếp được cặp (Dũng – Quang). Vậy Khánh bắt buộc ở tầng 2."
        },
        {
          "id": "VACT27-P5-092",
          "number": 92,
          "difficulty": 3,
          "prompt": "Hai người <strong>chắc chắn</strong> sống ở <strong>tầng 4</strong> và <strong>tầng 5</strong> lần lượt là:",
          "options": [
            "Dũng và Quang.",
            "My và Hà.",
            "Quang và Dũng.",
            "Khánh và Quang."
          ],
          "answer": 0,
          "explanation": "Đã có Tâm = 1, Khánh = 2 ⇒ còn 4 tầng {3, 4, 5, 6}. Để giữa Hà và My có đúng 2 tầng thì Hà và My bắt buộc chiếm hai đầu là {tầng 3, tầng 6}. Hai tầng liên tiếp còn lại là tầng 4 và tầng 5 bắt buộc thuộc về Dũng (tầng 4) và Quang (tầng 5)."
        },
        {
          "id": "VACT27-P5-093",
          "number": 93,
          "difficulty": 2,
          "prompt": "Nếu <strong>My</strong> sống ở <strong>tầng 3</strong>, thì ai là người sống ở <strong>tầng 6</strong> (tầng cao nhất)?",
          "options": [
            "Dũng.",
            "Hà.",
            "Khánh.",
            "Quang."
          ],
          "answer": 1,
          "explanation": "Vì Hà và My chiếm cặp {tầng 3, tầng 6}, nên nếu My ở tầng 3 thì Hà bắt buộc ở tầng 6 (đồng thời thỏa mãn Khánh ở tầng 2 < Hà ở tầng 6)."
        }
      ]
    },
    {
      "unitId": "U5-LG2",
      "slot": "LG2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Tư duy logic - Xếp hạng cuộc đua chạy 5 vận động viên",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 94 đến 96:</strong></p><p class='mb-2'>Năm vận động viên gồm <strong>Nam, Oanh, Phong, Quân, Sơn</strong> cùng tham gia một cuộc thi chạy 1.500 m và về đích ở 5 thứ hạng khác nhau từ <strong>hạng 1 đến hạng 5</strong> (không có trường hợp đồng hạng). Biết các dữ kiện sau:</p><ul class='list-disc pl-5 space-y-1'><li><strong>Nam</strong> về đích trước <strong>Oanh</strong>.</li><li><strong>Oanh</strong> về đích trước <strong>Quân</strong>.</li><li><strong>Phong</strong> về đích ngay sau <strong>Quân</strong>.</li><li><strong>Sơn</strong> không về đích hạng 1 và cũng không về đích hạng 5.</li></ul>",
      "questions": [
        {
          "id": "VACT27-P5-094",
          "number": 94,
          "difficulty": 2,
          "prompt": "Ai là người <strong>chắc chắn</strong> giành <strong>hạng 1</strong>?",
          "options": [
            "Nam.",
            "Oanh.",
            "Quân.",
            "Sơn."
          ],
          "answer": 0,
          "explanation": "Từ 3 dữ kiện đầu có chuỗi thứ tự Nam < Oanh < Quân < Phong (4 người), nên Oanh, Quân, Phong không thể hạng 1. Dữ kiện 4 loại Sơn khỏi hạng 1. Vậy Nam chắc chắn về đích hạng 1."
        },
        {
          "id": "VACT27-P5-095",
          "number": 95,
          "difficulty": 2,
          "prompt": "Hai vận động viên <strong>chắc chắn</strong> về đích ở <strong>hạng 4</strong> và <strong>hạng 5</strong> lần lượt là:",
          "options": [
            "Oanh và Phong.",
            "Quân và Phong.",
            "Sơn và Phong.",
            "Sơn và Quân."
          ],
          "answer": 1,
          "explanation": "Vì Sơn không về hạng 5 và Nam < Oanh < Quân < Phong, nên Phong chắc chắn về hạng 5. Mà Phong về ngay sau Quân ⇒ Quân chắc chắn về hạng 4."
        },
        {
          "id": "VACT27-P5-096",
          "number": 96,
          "difficulty": 2,
          "prompt": "Có tất cả bao nhiêu bảng xếp hạng đầy đủ (từ hạng 1 đến hạng 5) thỏa mãn đồng thời các dữ kiện trên?",
          "options": [
            "1.",
            "2.",
            "3.",
            "4."
          ],
          "answer": 1,
          "explanation": "Đã cố định hạng 1 (Nam), hạng 4 (Quân) và hạng 5 (Phong). Chỉ còn hạng 2 và hạng 3 có thể hoán đổi giữa Oanh và Sơn: (Nam – Oanh – Sơn – Quân – Phong) hoặc (Nam – Sơn – Oanh – Quân – Phong). Có đúng 2 bảng xếp hạng hợp lệ."
        }
      ]
    },
    {
      "unitId": "U5-DA1",
      "slot": "DA1",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Kim ngạch xuất khẩu theo nhóm hàng",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 97 đến 99:</strong></p><p class='mb-2'>Bảng số liệu sau thống kê kim ngạch xuất khẩu (đơn vị: tỉ USD) của 4 nhóm hàng chủ lực trong năm 2024 và năm 2025 tại nền kinh tế X:</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Kim ngạch xuất khẩu 4 nhóm hàng chủ lực năm 2024 và 2025 của nền kinh tế X (đơn vị: tỉ USD)</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Nhóm hàng xuất khẩu</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Năm 2024 (tỉ USD)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Năm 2025 (tỉ USD)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Điện tử & Máy tính</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">60</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">78</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Máy móc & Thiết bị</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">40</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">48</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Dệt may & Da giày</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">35</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">42</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Nông – Lâm – Thủy sản</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">25</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">32</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">Tổng cộng 4 nhóm</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">160</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">200</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P5-097",
          "number": 97,
          "difficulty": 1,
          "prompt": "Tổng kim ngạch xuất khẩu của 4 nhóm hàng năm 2025 tăng bao nhiêu phần trăm (%) so với năm 2024?",
          "options": [
            "20,0%.",
            "22,5%.",
            "25,0%.",
            "28,0%."
          ],
          "answer": 2,
          "explanation": "Tốc độ tăng trưởng tổng kim ngạch = (200 − 160) / 160 × 100% = 40 / 160 × 100% = 25,0%."
        },
        {
          "id": "VACT27-P5-098",
          "number": 98,
          "difficulty": 2,
          "prompt": "Nhóm hàng nào đạt <strong>tốc độ tăng trưởng kim ngạch (%)</strong> cao nhất trong năm 2025 so với năm 2024?",
          "options": [
            "Điện tử & Máy tính.",
            "Máy móc & Thiết bị.",
            "Dệt may & Da giày.",
            "Nông – Lâm – Thủy sản."
          ],
          "answer": 0,
          "explanation": "Tính mức tăng phần trăm từng nhóm: Điện tử & Máy tính: (78−60)/60 = 30,0%; Máy móc: (48−40)/40 = 20,0%; Dệt may: (42−35)/35 = 20,0%; Nông – Lâm – Thủy sản: (32−25)/25 = 28,0%. Cao nhất là Điện tử & Máy tính (30,0%)."
        },
        {
          "id": "VACT27-P5-099",
          "number": 99,
          "difficulty": 2,
          "prompt": "Năm 2025, kim ngạch xuất khẩu của nhóm <strong>Điện tử & Máy tính</strong> chiếm tỷ trọng bao nhiêu phần trăm trong tổng kim ngạch của 4 nhóm hàng?",
          "options": [
            "36,0%.",
            "37,5%.",
            "39,0%.",
            "41,0%."
          ],
          "answer": 2,
          "explanation": "Tỷ trọng năm 2025 của Điện tử & Máy tính = 78 / 200 × 100% = 39,0%."
        }
      ]
    },
    {
      "unitId": "U5-DA2",
      "slot": "DA2",
      "section": "science",
      "subsection": "logic_data",
      "topic": "Phân tích số liệu - Phương sai & Độ lệch chuẩn ghép nhóm (GDPT 2018)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 100 đến 102:</strong></p><p class='mb-2'>Khảo sát thời gian di chuyển từ nhà đến nơi làm việc mỗi ngày (đơn vị: phút) của 50 nhân viên văn phòng thu được bảng tần số ghép nhóm sau. Biết phương sai mẫu số liệu ghép nhóm được tính theo công thức <strong>s<sup>2</sup> = (1/N) · Σ f<sub>i</sub>(c<sub>i</sub> − x̄)<sup>2</sup></strong> (với c<sub>i</sub> là giá trị đại diện của từng nhóm) và độ lệch chuẩn là <strong>s = √(s<sup>2</sup>)</strong>.</p><div class=\"rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden my-3\"><div class=\"px-3.5 sm:px-4 py-2 sm:py-2.5 border-b border-slate-200 bg-slate-100/90 text-xs sm:text-sm font-bold text-slate-700\">Bảng phân bố thời gian di chuyển đến nơi làm việc mỗi ngày (phút) của 50 nhân viên văn phòng</div><div class=\"overflow-x-auto\"><table class=\"w-full text-center text-xs sm:text-sm\"><thead><tr class=\"border-b border-slate-200 text-slate-600 bg-white\"><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Khoảng thời gian (phút)</th><th class=\"py-2 px-2.5 sm:px-3 font-semibold whitespace-nowrap\">Số nhân viên (tần số f)</th></tr></thead><tbody><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[10; 20)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">3</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[20; 30)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">13</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[30; 40)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">18</td></tr><tr class=\"bg-slate-50/70 border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[40; 50)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">13</td></tr><tr class=\"bg-white border-t border-slate-200/80\"><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap font-semibold text-slate-900 text-left\">[50; 60)</td><td class=\"py-2 px-2.5 sm:px-3 whitespace-nowrap\">3</td></tr></tbody></table></div></div>",
      "questions": [
        {
          "id": "VACT27-P5-100",
          "number": 100,
          "difficulty": 1,
          "prompt": "Thời gian di chuyển trung bình x̄ của 50 nhân viên trên bằng:",
          "options": [
            "32,5 phút.",
            "34,0 phút.",
            "35,0 phút.",
            "36,5 phút."
          ],
          "answer": 2,
          "explanation": "Giá trị đại diện các nhóm là 15; 25; 35; 45; 55. Do bảng phân bố đối xứng hoàn toàn quanh 35 (hoặc tính trực tiếp: [3×15 + 13×25 + 18×35 + 13×45 + 3×55] / 50 = 1.750 / 50), ta có x̄ = 35,0 phút."
        },
        {
          "id": "VACT27-P5-101",
          "number": 101,
          "difficulty": 2,
          "prompt": "Phương sai s<sup>2</sup> của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "80.",
            "96.",
            "100.",
            "120."
          ],
          "answer": 2,
          "explanation": "Tính tổng độ lệch bình phương: Σ f<sub>i</sub>(c<sub>i</sub> − 35)<sup>2</sup> = 3·(−20)<sup>2</sup> + 13·(−10)<sup>2</sup> + 18·0<sup>2</sup> + 13·10<sup>2</sup> + 3·20<sup>2</sup> = 1.200 + 1.300 + 0 + 1.300 + 1.200 = 5.000 ⇒ phương sai s<sup>2</sup> = 5.000 / 50 = 100."
        },
        {
          "id": "VACT27-P5-102",
          "number": 102,
          "difficulty": 1,
          "prompt": "Độ lệch chuẩn s của mẫu số liệu ghép nhóm trên bằng:",
          "options": [
            "8,0 phút.",
            "9,5 phút.",
            "10,0 phút.",
            "12,0 phút."
          ],
          "answer": 2,
          "explanation": "Độ lệch chuẩn s = √(s<sup>2</sup>) = √100 = 10,0 phút."
        }
      ]
    },
    {
      "unitId": "U5-SC-HOA",
      "slot": "SC-HOA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Hóa học (Pin điện hóa Zn – Cu)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 103 đến 105:</strong></p><p class='mb-2'>Pin điện hóa (pin Galvani) là thiết bị chuyển hóa trực tiếp năng lượng của phản ứng oxi hóa – khử tự diễn biến thành điện năng. Xét pin điện hóa <strong>Zn – Cu</strong> ở điều kiện chuẩn (25°C, nồng độ các ion 1 M), gồm hai bán pin: thanh kẽm nhúng trong dung dịch ZnSO<sub>4</sub> 1 M và thanh đồng nhúng trong dung dịch CuSO<sub>4</sub> 1 M, được nối với nhau bằng cầu muối KCl và dây dẫn ngoài có gắn vôn kế.</p><p>Cho thế điện cực chuẩn của hai cặp oxi hóa – khử lần lượt là <strong>E°(Zn<sup>2+</sup>/Zn) = −0,76 V</strong> và <strong>E°(Cu<sup>2+</sup>/Cu) = +0,34 V</strong>. Khi pin hoạt động, suất điện động chuẩn của pin được tính theo công thức <strong>E°<sub>pin</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub></strong>. Biết nguyên tử khối của Zn = 65 và Cu = 64.</p>",
      "questions": [
        {
          "id": "VACT27-P5-103",
          "number": 103,
          "difficulty": 1,
          "prompt": "Suất điện động chuẩn E°<sub>pin</sub> của pin điện hóa Zn – Cu trên bằng:",
          "options": [
            "0,42 V.",
            "0,76 V.",
            "1,10 V.",
            "1,44 V."
          ],
          "answer": 2,
          "explanation": "Vì E°(Zn<sup>2+</sup>/Zn) = −0,76 V < E°(Cu<sup>2+</sup>/Cu) = +0,34 V nên Zn là anode (cực âm), Cu là cathode (cực dương). Suất điện động chuẩn E°<sub>pin</sub> = (+0,34) − (−0,76) = 1,10 V."
        },
        {
          "id": "VACT27-P5-104",
          "number": 104,
          "difficulty": 2,
          "prompt": "Khi pin Zn – Cu hoạt động, quá trình hóa học và chiều dòng electron ở mạch ngoài diễn ra như thế nào?",
          "options": [
            "Tại anode (Zn) xảy ra sự oxi hóa (Zn → Zn<sup>2+</sup> + 2e); electron chạy qua dây dẫn ngoài từ cực Zn sang cực Cu.",
            "Tại cathode (Cu) xảy ra sự oxi hóa (Cu → Cu<sup>2+</sup> + 2e); electron chạy qua dây dẫn ngoài từ cực Cu sang cực Zn.",
            "Tại anode (Zn) xảy ra sự khử ion Zn<sup>2+</sup>; khối lượng thanh Zn tăng dần theo thời gian.",
            "Electron di chuyển trực tiếp qua cầu muối KCl từ dung dịch CuSO<sub>4</sub> sang dung dịch ZnSO<sub>4</sub>."
          ],
          "answer": 0,
          "explanation": "Thanh Zn có tính khử mạnh hơn đóng vai trò anode (cực âm), bị oxi hóa nhường electron (Zn → Zn<sup>2+</sup> + 2e); dòng electron đi qua mạch ngoài từ Zn sang cathode (Cu), nơi ion Cu<sup>2+</sup> nhận 2e tạo Cu bám lên điện cực."
        },
        {
          "id": "VACT27-P5-105",
          "number": 105,
          "difficulty": 2,
          "prompt": "Trong quá trình pin hoạt động, giả sử có đúng <strong>6,5 g kẽm</strong> ở cực anode bị tan vào dung dịch (theo phản ứng Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu). Khối lượng đồng (Cu) bám thêm lên cực cathode bằng:",
          "options": [
            "3,2 g.",
            "6,4 g.",
            "6,5 g.",
            "12,8 g."
          ],
          "answer": 1,
          "explanation": "Số mol Zn bị hòa tan = 6,5 / 65 = 0,10 mol. Theo tỉ lệ phản ứng 1:1, số mol Cu sinh ra bám lên cathode là 0,10 mol ⇒ khối lượng Cu bám thêm = 0,10 × 64 = 6,4 g."
        }
      ]
    },
    {
      "unitId": "U5-SC-LY",
      "slot": "SC-LY",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Vật lí (Các quá trình biến đổi trạng thái khí lí tưởng)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 106 đến 108:</strong></p><p class='mb-2'>Trạng thái của một lượng khí lí tưởng xác định tuân theo phương trình trạng thái: <strong>(p·V) / T = hằng số</strong>, trong đó p là áp suất, V là thể tích và <strong>T (K) = t (°C) + 273</strong> là nhiệt độ tuyệt đối. Khi chất khí giãn nở đẳng áp (áp suất p không đổi) từ thể tích V<sub>1</sub> sang V<sub>2</sub>, công mà chất khí thực hiện được tính bằng <strong>A = p · (V<sub>2</sub> − V<sub>1</sub>)</strong> (với p tính theo Pa và V tính theo m<sup>3</sup>; biết 1 L = 10<sup>−3</sup> m<sup>3</sup> và 1 atm ≈ 10<sup>5</sup> Pa).</p><p>Một xilanh có pít-tông chuyển động không ma sát chứa một lượng khí lí tưởng ở trạng thái ban đầu (1) có thể tích <strong>V<sub>1</sub> = 4,0 L</strong>, áp suất <strong>p<sub>1</sub> = 1,5 atm</strong> (tức 1,5 × 10<sup>5</sup> Pa) và nhiệt độ <strong>t<sub>1</sub> = 27°C</strong>.</p>",
      "questions": [
        {
          "id": "VACT27-P5-106",
          "number": 106,
          "difficulty": 1,
          "prompt": "Nếu nén lượng khí từ trạng thái (1) theo quá trình <strong>đẳng nhiệt</strong> (nhiệt độ giữ nguyên 27°C) cho đến khi thể tích giảm còn V<sub>2</sub> = 2,0 L, thì áp suất mới p<sub>2</sub> của khối khí bằng:",
          "options": [
            "0,75 atm.",
            "2,0 atm.",
            "3,0 atm.",
            "4,5 atm."
          ],
          "answer": 2,
          "explanation": "Áp dụng định luật Boyle (đẳng nhiệt): p<sub>1</sub>V<sub>1</sub> = p<sub>2</sub>V<sub>2</sub> ⇒ p<sub>2</sub> = (1,5 × 4,0) / 2,0 = 3,0 atm."
        },
        {
          "id": "VACT27-P5-107",
          "number": 107,
          "difficulty": 2,
          "prompt": "Quay lại trạng thái ban đầu (1), nếu đun nóng lượng khí theo quá trình <strong>đẳng áp</strong> (áp suất giữ nguyên 1,5 atm) lên đến nhiệt độ t<sub>3</sub> = 177°C, thì thể tích mới V<sub>3</sub> của khối khí bằng:",
          "options": [
            "5,0 L.",
            "6,0 L.",
            "7,5 L.",
            "8,0 L."
          ],
          "answer": 1,
          "explanation": "Đổi sang nhiệt độ tuyệt đối: T<sub>1</sub> = 27 + 273 = 300 K; T<sub>3</sub> = 177 + 273 = 450 K. Áp dụng định luật Charles (đẳng áp): V<sub>3</sub> = V<sub>1</sub> · (T<sub>3</sub> / T<sub>1</sub>) = 4,0 × (450 / 300) = 6,0 L."
        },
        {
          "id": "VACT27-P5-108",
          "number": 108,
          "difficulty": 2,
          "prompt": "Trong quá trình giãn nở đẳng áp từ V<sub>1</sub> = 4,0 L lên V<sub>3</sub> = 6,0 L ở áp suất p<sub>1</sub> = 1,5 × 10<sup>5</sup> Pa nói trên, công A mà khối khí đã thực hiện để đẩy pít-tông bằng:",
          "options": [
            "150 J.",
            "250 J.",
            "300 J.",
            "450 J."
          ],
          "answer": 2,
          "explanation": "Độ tăng thể tích ΔV = 6,0 − 4,0 = 2,0 L = 2,0 × 10<sup>−3</sup> m<sup>3</sup>. Công khí thực hiện: A = p · ΔV = (1,5 × 10<sup>5</sup>) × (2,0 × 10<sup>−3</sup>) = 300 J."
        }
      ]
    },
    {
      "unitId": "U5-SC-SINH",
      "slot": "SC-SINH",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Sinh học (Di truyền nhóm máu hệ ABO)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 109 đến 111:</strong></p><p class='mb-2'>Ở người, nhóm máu hệ ABO do một gen nằm trên nhiễm sắc thể thường số 9 có 3 alen là <strong>I<sup>A</sup>, I<sup>B</sup>, I<sup>O</sup></strong> quy định. Trong đó, alen I<sup>A</sup> quy định kháng nguyên A trên màng hồng cầu, alen I<sup>B</sup> quy định kháng nguyên B, còn alen I<sup>O</sup> không quy định kháng nguyên. Hai alen <strong>I<sup>A</sup> và I<sup>B</sup> đồng trội</strong> với nhau và đều <strong>trội hoàn toàn so với I<sup>O</sup></strong>. Do đó: nhóm máu A có kiểu gen I<sup>A</sup>I<sup>A</sup> hoặc I<sup>A</sup>I<sup>O</sup>; nhóm máu B có kiểu gen I<sup>B</sup>I<sup>B</sup> hoặc I<sup>B</sup>I<sup>O</sup>; nhóm máu AB có kiểu gen I<sup>A</sup>I<sup>B</sup>; nhóm máu O có kiểu gen I<sup>O</sup>I<sup>O</sup>.</p><p>Xét một gia đình có người bố mang <strong>nhóm máu A</strong> và người mẹ mang <strong>nhóm máu B</strong>. Đứa con đầu lòng của hai vợ chồng sinh ra mang <strong>nhóm máu O</strong> (biết không xảy ra đột biến trong quá trình giảm phân và thụ tinh).</p>",
      "questions": [
        {
          "id": "VACT27-P5-109",
          "number": 109,
          "difficulty": 2,
          "prompt": "Từ thông tin đứa con đầu lòng mang nhóm máu O, kiểu gen của người bố và người mẹ lần lượt phải là:",
          "options": [
            "I<sup>A</sup>I<sup>A</sup> và I<sup>B</sup>I<sup>B</sup>.",
            "I<sup>A</sup>I<sup>O</sup> và I<sup>B</sup>I<sup>O</sup>.",
            "I<sup>A</sup>I<sup>A</sup> và I<sup>B</sup>I<sup>O</sup>.",
            "I<sup>A</sup>I<sup>O</sup> và I<sup>B</sup>I<sup>B</sup>."
          ],
          "answer": 1,
          "explanation": "Con đầu lòng nhóm máu O có kiểu gen I<sup>O</sup>I<sup>O</sup>, bắt buộc nhận 1 alen I<sup>O</sup> từ bố và 1 alen I<sup>O</sup> từ mẹ. Do bố nhóm máu A và mẹ nhóm máu B nên kiểu gen của cả hai đều dị hợp: bố I<sup>A</sup>I<sup>O</sup> và mẹ I<sup>B</sup>I<sup>O</sup>."
        },
        {
          "id": "VACT27-P5-110",
          "number": 110,
          "difficulty": 2,
          "prompt": "Xác suất để đứa con thứ hai của cặp vợ chồng trên sinh ra mang <strong>nhóm máu AB</strong> bằng:",
          "options": [
            "12,5%.",
            "25,0%.",
            "50,0%.",
            "75,0%."
          ],
          "answer": 1,
          "explanation": "Phép lai I<sup>A</sup>I<sup>O</sup> × I<sup>B</sup>I<sup>O</sup> cho đời con có 4 tổ hợp tỉ lệ bằng nhau: 1/4 I<sup>A</sup>I<sup>B</sup> (AB) : 1/4 I<sup>A</sup>I<sup>O</sup> (A) : 1/4 I<sup>B</sup>I<sup>O</sup> (B) : 1/4 I<sup>O</sup>I<sup>O</sup> (O). Xác suất sinh con nhóm máu AB là 1/4 = 25,0%."
        },
        {
          "id": "VACT27-P5-111",
          "number": 111,
          "difficulty": 2,
          "prompt": "Vì sao người có kiểu gen <strong>I<sup>A</sup>I<sup>B</sup></strong> (nhóm máu AB) là ví dụ kinh điển cho hiện tượng <strong>đồng trội</strong> trong di truyền học?",
          "options": [
            "Vì cả hai alen I<sup>A</sup> và I<sup>B</sup> đều biểu hiện độc lập trên kiểu hình, tạo ra đồng thời cả kháng nguyên A và kháng nguyên B trên màng hồng cầu.",
            "Vì alen I<sup>A</sup> lấn át hoàn toàn alen I<sup>B</sup> khiến hồng cầu chỉ có kháng nguyên A.",
            "Vì hai alen I<sup>A</sup> và I<sup>B</sup> triệt tiêu nhau làm màng hồng cầu không có bất kỳ kháng nguyên nào.",
            "Vì nhóm máu AB chỉ xuất hiện duy nhất ở giới tính nam do gen nằm trên nhiễm sắc thể Y."
          ],
          "answer": 0,
          "explanation": "Hiện tượng đồng trội xảy ra khi ở thể dị hợp, cả hai alen khác nhau đều biểu hiện đầy đủ sản phẩm của mình trên kiểu hình (màng hồng cầu người nhóm máu AB mang đồng thời cả kháng nguyên A và B)."
        }
      ]
    },
    {
      "unitId": "U5-SC-DIA",
      "slot": "SC-DIA",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Địa lí (Vùng Đông Nam Bộ & Hạ tầng liên vùng)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 112 đến 114:</strong></p><p class='mb-2'>Vùng Đông Nam Bộ (gồm TP. Hồ Chí Minh, Bình Dương, Đồng Nai, Bà Rịa – Vũng Tàu, Tây Ninh và Bình Phước) chỉ chiếm khoảng 7% diện tích tự nhiên cả nước nhưng đóng góp hơn 30% GDP và trên 40% tổng thu ngân sách quốc gia. Vùng giữ vai trò trung tâm công nghiệp, dịch vụ, tài chính, thương mại và thu hút vốn đầu tư trực tiếp nước ngoài (FDI) năng động nhất Việt Nam, nhờ vị trí cầu nối giữa Đồng bằng sông Cửu Long với Tây Nguyên và Nam Trung Bộ cùng lực lượng lao động dồi dào, trình độ chuyên môn cao.</p><p>Tuy nhiên, tăng trưởng nóng kéo dài cũng đặt vùng Đông Nam Bộ trước những “điểm nghẽn” lớn về hạ tầng giao thông kết nối, ùn tắc đô thị, quá tải hệ thống cảng và sân bay hiện hữu (đặc biệt là sân bay Tân Sơn Nhất), cùng áp lực môi trường và nhà ở cho người lao động nhập cư. Để tạo dư địa phát triển mới theo định hướng công nghiệp công nghệ cao và trung tâm tài chính quốc tế, hàng loạt công trình hạ tầng chiến lược liên vùng đang được đẩy mạnh thi công đồng bộ — nổi bật là <strong>Cảng hàng không quốc tế Long Thành</strong>, các tuyến đường <strong>Vành đai 3 và Vành đai 4 TP.HCM</strong>, cùng cụm cảng nước sâu <strong>Cái Mép – Thị Vải</strong> kết nối trực tiếp tàu mẹ đi châu Âu và Bắc Mỹ.</p>",
      "questions": [
        {
          "id": "VACT27-P5-112",
          "number": 112,
          "difficulty": 1,
          "prompt": "Số liệu nào trong đoạn 1 chứng minh rõ nhất vai trò <strong>“đầu tàu kinh tế”</strong> có mật độ đóng góp rất cao của vùng Đông Nam Bộ?",
          "options": [
            "Chiếm hơn 50% diện tích tự nhiên cả nước và đứng đầu về sản lượng lúa gạo.",
            "Chỉ chiếm khoảng 7% diện tích tự nhiên cả nước nhưng đóng góp hơn 30% GDP và trên 40% tổng thu ngân sách quốc gia.",
            "Là vùng duy nhất ở Việt Nam có đường biên giới tiếp giáp với biển Đông.",
            "Có mật độ dân số thấp nhất trong 6 vùng kinh tế – xã hội của Việt Nam."
          ],
          "answer": 1,
          "explanation": "Đoạn 1 nêu trực tiếp cặp số liệu đối chiếu rất ấn tượng: diện tích chỉ ~7% cả nước nhưng đóng góp >30% GDP và >40% tổng thu ngân sách quốc gia."
        },
        {
          "id": "VACT27-P5-113",
          "number": 113,
          "difficulty": 2,
          "prompt": "Theo đoạn 2, đâu là một trong những <strong>“điểm nghẽn”</strong> kìm hãm đà tăng trưởng của vùng Đông Nam Bộ trong thời gian qua?",
          "options": [
            "Thiếu hụt hoàn toàn nguồn lao động và không thu hút được vốn FDI.",
            "Quá tải hạ tầng giao thông kết nối liên vùng, ùn tắc đô thị, quá tải sân bay hiện hữu và áp lực môi trường – nhà ở.",
            "Khí hậu mùa đông quá lạnh làm gián đoạn sản xuất công nghiệp nhiều tháng liền.",
            "Không có cụm cảng nước sâu để tiếp nhận tàu biển trọng tải lớn."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 chỉ rõ các điểm nghẽn: hạ tầng giao thông kết nối, ùn tắc đô thị, quá tải sân bay Tân Sơn Nhất và cảng hiện hữu, cùng áp lực môi trường – nhà ở cho lao động nhập cư."
        },
        {
          "id": "VACT27-P5-114",
          "number": 114,
          "difficulty": 2,
          "prompt": "Các dự án trọng điểm như Cảng hàng không quốc tế Long Thành, Vành đai 3 – Vành đai 4 TP.HCM và cụm cảng Cái Mép – Thị Vải chủ yếu hướng tới mục tiêu chiến lược nào?",
          "options": [
            "Tháo gỡ điểm nghẽn kết nối giao thông – logistics liên vùng, mở rộng không gian phát triển công nghiệp công nghệ cao và giao thương quốc tế.",
            "Chuyển dịch hoàn toàn vùng Đông Nam Bộ từ công nghiệp – dịch vụ quay về sản xuất nông nghiệp thuần túy.",
            "Ngăn chặn dòng lao động nhập cư từ các tỉnh khác đến làm việc tại vùng.",
            "Đóng cửa hoàn toàn hệ thống giao thông đường bộ nối với Đồng bằng sông Cửu Long."
          ],
          "answer": 0,
          "explanation": "Đoạn 2 khẳng định các công trình hạ tầng liên vùng này được triển khai đồng bộ nhằm phá vỡ điểm nghẽn kết nối, kết nối trực tiếp vận tải quốc tế và tạo dư địa cho công nghiệp công nghệ cao, trung tâm tài chính."
        }
      ]
    },
    {
      "unitId": "U5-SC-SU",
      "slot": "SC-SU",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Lịch sử (Chiến dịch Điện Biên Phủ 1954 & Hiệp định Giơ-ne-vơ)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 115 đến 117:</strong></p><p class='mb-2'>Cuối năm 1953, với sự viện trợ của Mỹ, thực dân Pháp triển khai Kế hoạch Na-va và xây dựng Điện Biên Phủ thành tập đoàn cứ điểm quân sự mạnh nhất Đông Dương (gồm 49 cứ điểm chia thành 3 phân khu, có 2 sân bay và hỏa lực pháo binh dày đặc), mệnh danh là “pháo đài bất khả xâm phạm” nhằm thu hút và tiêu diệt bộ đội chủ lực của ta. Đáp lại, đầu tháng 12/1953, Bộ Chính trị quyết định mở <strong>Chiến dịch Điện Biên Phủ</strong> với mục tiêu tiêu diệt tập đoàn cứ điểm này để giải phóng vùng Tây Bắc và tạo bước ngoặt quyết định cho cuộc kháng chiến.</p><p>Trước giờ nổ súng dự kiến (26/1/1954), sau khi cân nhắc thực tế địch đã tăng cường phòng ngự vững chắc, Đại tướng Tổng tư lệnh <strong>Võ Nguyên Giáp</strong> đã đưa ra quyết định mang tính lịch sử: chuyển phương châm tác chiến từ <strong>“đánh nhanh, thắng nhanh”</strong> sang <strong>“đánh chắc, tiến chắc”</strong> — kéo pháo ra, xây dựng trận địa hào vây lấn từng bước và đảm bảo hậu cần bền vững. Sau 56 ngày đêm chiến đấu kiên cường qua 3 đợt tiến công (từ 13/3 đến 7/5/1954), lá cờ “Quyết chiến – Quyết thắng” đã tung bay trên nóc hầm tướng Đờ Cát-xtơ-ri (De Castries). Thắng lợi “lừng lẫy năm châu, chấn động địa cầu” này đã đập tan hoàn toàn Kế hoạch Na-va, trực tiếp buộc thực dân Pháp phải ký <strong>Hiệp định Giơ-ne-vơ (21/7/1954)</strong> chấm dứt chiến tranh, lập lại hòa bình ở Đông Dương.</p>",
      "questions": [
        {
          "id": "VACT27-P5-115",
          "number": 115,
          "difficulty": 1,
          "prompt": "Âm mưu chính của thực dân Pháp khi xây dựng Điện Biên Phủ thành tập đoàn cứ điểm mạnh nhất Đông Dương vào cuối năm 1953 là gì?",
          "options": [
            "Thu hút và tiêu diệt bộ đội chủ lực của ta để xoay chuyển cục diện chiến tranh theo Kế hoạch Na-va.",
            "Mở rộng tuyến đường thương mại đường biển nối liền Đông Dương với châu Âu.",
            "Rút toàn bộ quân đội Pháp khỏi miền Bắc Việt Nam trước tháng 3/1954.",
            "Ký kết ngay Hiệp định Giơ-ne-vơ mà không cần giao chiến trên chiến trường."
          ],
          "answer": 0,
          "explanation": "Đoạn 1 nêu rõ: Pháp dựng 'pháo đài bất khả xâm phạm' gồm 49 cứ điểm tại Điện Biên Phủ nhằm biến nơi đây thành cái bẫy thu hút và tiêu diệt bộ đội chủ lực của ta."
        },
        {
          "id": "VACT27-P5-116",
          "number": 116,
          "difficulty": 2,
          "prompt": "Quyết định mang tính bước ngoặt của Đại tướng Võ Nguyên Giáp ngay trước giờ nổ súng dự kiến (26/1/1954) là gì?",
          "options": [
            "Hủy bỏ hoàn toàn Chiến dịch Điện Biên Phủ để rút quân về vùng đồng bằng.",
            "Chuyển phương châm tác chiến từ 'đánh nhanh, thắng nhanh' sang 'đánh chắc, tiến chắc', xây dựng trận địa vây lấn và bảo đảm hậu cần bền vững.",
            "Giữ nguyên phương án 'đánh nhanh, thắng nhanh' trong 3 đêm 2 ngày bất chấp hệ thống phòng ngự của địch.",
            "Chỉ sử dụng lực lượng du kích địa phương thay vì huy động các đại đoàn chủ lực."
          ],
          "answer": 1,
          "explanation": "Đoạn 2 nêu rõ: đánh giá chính xác thực tế địch tăng cường phòng ngự vững chắc, Đại tướng Võ Nguyên Giáp chuyển từ 'đánh nhanh, thắng nhanh' sang 'đánh chắc, tiến chắc' — quyết định bảo đảm thắng lợi trọn vẹn của chiến dịch."
        },
        {
          "id": "VACT27-P5-117",
          "number": 117,
          "difficulty": 2,
          "prompt": "Ý nghĩa lịch sử trực tiếp và quyết định nhất của chiến thắng Điện Biên Phủ (7/5/1954) đối với mặt trận ngoại giao là gì?",
          "options": [
            "Đập tan hoàn toàn Kế hoạch Na-va, trực tiếp buộc thực dân Pháp phải ký Hiệp định Giơ-ne-vơ (21/7/1954) chấm dứt chiến tranh, lập lại hòa bình ở Đông Dương.",
            "Thống nhất ngay lập tức hai miền Nam – Bắc Việt Nam ngay trong tháng 7/1954.",
            "Mở đầu cuộc Tổng khởi nghĩa giành chính quyền trên phạm vi cả nước năm 1945.",
            "Đưa Việt Nam chính thức trở thành thành viên của tổ chức ASEAN."
          ],
          "answer": 0,
          "explanation": "Chiến thắng quân sự Điện Biên Phủ (7/5/1954) đã xoay chuyển hoàn toàn cục diện trên bàn đàm phán, buộc Pháp ký Hiệp định Giơ-ne-vơ (21/7/1954) công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ ba nước Đông Dương."
        }
      ]
    },
    {
      "unitId": "U5-SC-GDKTPL",
      "slot": "SC-GDKTPL",
      "section": "science",
      "subsection": "scientific_reasoning",
      "topic": "Suy luận khoa học - Giáo dục Kinh tế & Pháp luật (Cạnh tranh & Quyền người tiêu dùng)",
      "passage": "<p class='mb-2'><strong>Dựa vào thông tin dưới đây để trả lời các câu từ 118 đến 120:</strong></p><p class='mb-2'>Trong nền kinh tế thị trường, <strong>cạnh tranh</strong> là sự ganh đua giữa các chủ thể kinh tế nhằm giành lấy những điều kiện thuận lợi trong sản xuất, tiêu thụ hàng hóa và dịch vụ để thu được nhiều lợi ích nhất. Pháp luật phân biệt rõ giữa <strong>cạnh tranh lành mạnh</strong> (đổi mới công nghệ, nâng cao chất lượng sản phẩm, tối ưu dịch vụ hậu mãi, giảm chi phí sản xuất hợp pháp) với <strong>cạnh tranh không lành mạnh</strong> (tung tin sai sự thật bôi nhọ đối thủ, làm hàng giả, quảng cáo gian dối, xâm phạm bí mật kinh doanh) vốn bị nghiêm cấm.</p><p>Trên thị trường đồ uống thảo mộc, Công ty A đầu tư dây chuyền chiết rót lạnh hiện đại giúp giữ nguyên hương vị tự nhiên, công khai minh bạch bảng thành phần và đạt chứng nhận an toàn thực phẩm, nhờ đó doanh số tăng ổn định. Thấy thị phần sụt giảm, Công ty B đã thuê nhiều tài khoản mạng xã hội đăng bài bịa đặt rằng sản phẩm của Công ty A chứa chất bảo quản cấm; đồng thời Công ty B còn bán ra lô sản phẩm ghi nhãn sai lệch hàm lượng đường so với thực tế. Sau khi tiếp nhận đơn phản ánh của người tiêu dùng và Công ty A, cơ quan quản lý thị trường đã tiến hành kiểm tra, xử phạt hành chính Công ty B và buộc gỡ bỏ toàn bộ thông tin sai sự thật.</p>",
      "questions": [
        {
          "id": "VACT27-P5-118",
          "number": 118,
          "difficulty": 1,
          "prompt": "Trong tình huống trên, hoạt động của <strong>Công ty A</strong> là biểu hiện của hình thức cạnh tranh nào và mang lại lợi ích gì cho xã hội?",
          "options": [
            "Cạnh tranh lành mạnh; thúc đẩy đổi mới công nghệ, nâng cao chất lượng và đáp ứng tốt hơn nhu cầu người tiêu dùng.",
            "Cạnh tranh không lành mạnh; gây độc quyền tuyệt đối trên thị trường đồ uống.",
            "Hành vi vi phạm quyền sở hữu trí tuệ vì đầu tư dây chuyền chiết rót hiện đại.",
            "Hành vi đầu cơ tích trữ làm khan hiếm hàng hóa trên thị trường."
          ],
          "answer": 0,
          "explanation": "Công ty A cạnh tranh bằng cách cải tiến dây chuyền công nghệ, đảm bảo an toàn thực phẩm và minh bạch thông tin — đây là cạnh tranh lành mạnh tạo giá trị tích cực cho người tiêu dùng và nền kinh tế."
        },
        {
          "id": "VACT27-P5-119",
          "number": 119,
          "difficulty": 2,
          "prompt": "Hành vi của <strong>Công ty B</strong> (thuê tài khoản bịa đặt bôi nhọ Công ty A và ghi nhãn sai lệch hàm lượng đường) đã vi phạm những quy định pháp luật nào?",
          "options": [
            "Chỉ vi phạm quy tắc đạo đức nội bộ, không chịu bất kỳ chế tài pháp lý nào.",
            "Vi phạm pháp luật về cạnh tranh (hành vi cạnh tranh không lành mạnh gây rối, gièm pha doanh nghiệp khác) và xâm phạm quyền được cung cấp thông tin chính xác của người tiêu dùng.",
            "Chỉ vi phạm quyền tự do kinh doanh của các tài khoản mạng xã hội.",
            "Không vi phạm pháp luật vì mọi doanh nghiệp đều có quyền tự do quảng cáo theo ý muốn."
          ],
          "answer": 1,
          "explanation": "Bịa đặt bôi nhọ đối thủ là hành vi cạnh tranh không lành mạnh bị cấm theo Luật Cạnh tranh; còn ghi nhãn sai lệch hàm lượng đường trực tiếp xâm phạm quyền được cung cấp thông tin trung thực, chính xác của người tiêu dùng."
        },
        {
          "id": "VACT27-P5-120",
          "number": 120,
          "difficulty": 2,
          "prompt": "Việc cơ quan quản lý thị trường kiểm tra, xử phạt Công ty B và buộc cải chính thông tin thể hiện vai trò nào của Nhà nước trong nền kinh tế thị trường?",
          "options": [
            "Trực tiếp ấn định giá bán và sản lượng của tất cả các công ty đồ uống tư nhân.",
            "Thực thi pháp luật để duy trì môi trường cạnh tranh công bằng, lành mạnh và bảo vệ quyền, lợi ích hợp pháp của người tiêu dùng cũng như doanh nghiệp chân chính.",
            "Cấm hoàn toàn hoạt động quảng cáo sản phẩm trên các nền tảng mạng xã hội.",
            "Thay thế cơ chế thị trường bằng cơ chế bao cấp trong ngành thực phẩm."
          ],
          "answer": 1,
          "explanation": "Trong kinh tế thị trường có sự quản lý của Nhà nước, cơ quan chức năng giữ vai trò 'trọng tài' thực thi pháp luật: ngăn chặn cạnh tranh bẩn, bảo vệ doanh nghiệp làm ăn chân chính và bảo vệ người tiêu dùng."
        }
      ]
    }
  ]
};

  global.VACT_QUESTION_PACKS = global.VACT_QUESTION_PACKS || [];
  if (!global.VACT_QUESTION_PACKS.some(function (p) { return p && p.packId === PACK_05.packId; })) {
    global.VACT_QUESTION_PACKS.push(PACK_05);
  }
  global.VACT_QUESTION_PACK_05 = PACK_05;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PACK_05;
  }
})(typeof window !== "undefined" ? window : globalThis);
