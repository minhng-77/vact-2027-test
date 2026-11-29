# VACTLab — Nền tảng luyện thi Đánh giá năng lực V-ACT

Website ôn luyện và thi thử mô phỏng kỳ thi Đánh giá năng lực (ĐGNL) V-ACT theo định hướng chương trình GDPT 2018, tối ưu cho cả máy tính và điện thoại.

- **Website:** https://minhng-77.github.io/vact-2027-test/

## Tính năng chính

- **Test nhanh 15 phút (Miễn phí):** Bài kiểm tra chẩn đoán 15 câu gồm Toán học, Logic & Phân tích số liệu, và Tiếng Anh, kèm kết quả và lời giải chi tiết.
- **Phòng luyện đề 120 câu:** Gồm 10 đề chuẩn cố định (120 câu / 150 phút) và chế độ tạo đề ngẫu nhiên từ kho câu hỏi Multi-Pack, hỗ trợ chế độ tập trung làm bài (Focus Mode) và lưu lịch sử làm bài.
- **Tra cứu & Quy đổi điểm:** Hỗ trợ quy đổi điểm, xem vị trí bách phân vị và tra cứu thông tin xét tuyển của 112 trường ĐH/CĐ tham chiếu theo Công văn 1540/ĐHQG-ĐT (2026).
- **Tài khoản & Kích hoạt VIP:** Đăng ký/đăng nhập tài khoản, kích hoạt quyền VIP bằng mã dùng một lần và bảng quản trị tạo/theo dõi mã.

## Cấu trúc dự án

- `index.html`: Giao diện chính 3 phân khu, chế độ làm bài tập trung, phiếu kết quả và các cửa sổ tài khoản/quản trị.
- `question-bank.js`: Bộ điều phối Multi-Pack, quản lý 68 khe ma trận, sinh 10 đề cố định và đề ngẫu nhiên.
- `vact-2027-question-bank-120.js`: Gói câu hỏi gốc (Pack 01 — 120 câu).
- `vact-2027-pack-02.js`: Gói câu hỏi mở rộng (Pack 02 — 120 câu).
- `vact-lookup-data.js`: Dữ liệu bách phân vị, bảng quy đổi tổ hợp và danh sách 112 trường.
- `supabase-client.js`: Kết nối cơ sở dữ liệu, xác thực tài khoản, mã kích hoạt VIP và lịch sử thi.

## Công nghệ sử dụng

- Frontend: HTML5, Tailwind CSS, Vanilla JavaScript (`Be Vietnam Pro`)
- Backend & Auth: Supabase
- Hosting: GitHub Pages

## Tác giả & Liên hệ

- **Tác giả:** Khởi Minh (951 điểm V-ACT)
- **Email hỗ trợ:** hotro.vactlab@gmail.com

## Miễn trừ trách nhiệm

VACTLab là dự án ôn tập độc lập, không trực thuộc, không được bảo trợ và không đại diện cho Đại học Quốc gia TP. Hồ Chí Minh (ĐHQG-HCM) hay Trung tâm Khảo thí và Đánh giá Chất lượng Đào tạo. Các thông tin quy đổi và danh sách trường mang tính chất tham khảo phục vụ tự học.
