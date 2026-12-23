# Sổ tay: Ôn tập THPT

> Đọc file này trước khi đụng vào code. Sửa gì xong thì cập nhật đúng chỗ đó ở đây, trong cùng một commit.

Hạng: C, vì có lưu họ tên, trường lớp và số điện thoại học sinh trong Firestore. Người giữ: [điền tên]. Khám gần nhất: [chưa khám].

## Nó là gì

Trang ôn thi lớp 12 cho học sinh, chạy tĩnh trên GitHub Pages. Phải đăng nhập Google mới dùng. Không có máy chủ riêng: tài khoản, bảng xếp hạng Hóa và giờ học lưu ở Firebase, mọi thứ còn lại lưu trên trình duyệt của học sinh.

## Chạy trên máy mình

1. `npx serve` trong thư mục này, mở địa chỉ nó báo.
2. Kiểm thử: `node tools/test.js` (chạy mọi bộ, khoảng nửa phút).

Đăng lên: đẩy lên nhánh `main` là GitHub Pages tự đăng sau khoảng một phút. Lỡ đăng bản hỏng: `git revert <commit>` rồi đẩy lại.

Sửa file trong `js/chung`, `js/mon`, `js/choi` hoặc `css` xong thì chạy `node tools/tao-trang.js` để tăng số phiên bản, không thì trình duyệt có thể dùng file cũ thêm 10 phút.

## Bản đồ

| Chỗ | Lo việc gì |
|---|---|
| `js/chung/` | phần dùng chung: kho câu, luật ra đề, màn làm bài, trang môn. Xem `js/chung/README.md` |
| `js/den.js` | nút đèn: nền sáng, nền tối. Nạp trước CSS ở mọi trang |
| `css/style.css` | màu, chữ, nút, câu hỏi của cả web. Đổi giao diện thì bắt đầu ở đây, luật nằm trong mục "Cách vẽ" của `js/chung/README.md` |
| `js/mon/` | khai báo từng môn |
| `js/choi/`, `choi.html` | phòng chơi: 6 trò dùng chung kho câu |
| `js/exams`, `js/ly`, `js/sinh`, `js/su`, `js/dia`, `js/gdqp`, `js/cn`, `js/on`, `js/qa` | dữ liệu câu hỏi |
| `js/hoa/`, `hoa-san-quai.html` | trò Săn quái Hóa 12 |
| `js/backend.js`, `js/gate.js`, `firestore.rules` | đăng nhập, cổng thông tin học sinh, luật Firestore |
| `js/zh`, `js/vocab-app.js` | Tiếng Trung, từ vựng SAT: hai trang riêng, chưa dùng khung chung |
| `tools/` | tạo trang, sinh dữ liệu, kiểm thử |

## Dịch vụ ngoài

| Dịch vụ | Dùng để | File bọc | Hạn mức |
|---|---|---|---|
| Firebase (gói Spark) | đăng nhập Google, bảng xếp hạng, giờ học, thông tin học sinh | `js/backend.js` | 50.000 lượt đọc mỗi ngày |
| GitHub Pages | chỗ đặt web | | |
| jsDelivr | thứ tự nét chữ Hán | `js/zh/zh-app.js` | |

## Luồng không được hỏng

1. Vào môn, chọn đề, làm, nộp, xem lời giải.
2. Thoát giữa chừng hoặc tải lại trang thì làm tiếp được đúng chỗ.
3. Điểm đề Hóa (`de1` – `de29`) lên bảng xếp hạng. Thêm mã đề mới thì phải dán lại `firestore.rules` vào Firebase Console.

## Quyết định đã chốt

- 21/12/2026: bảng xếp hạng Hóa tính cả bài xem đáp án ngay, bảng chung là trung bình các đề.
- 23/12/2026: trang môn gồm ôn nhanh, làm theo phần, làm full đề; mỗi môn một ô ở trang chủ. Lấy khung của Vật lý áp cho mọi môn, thêm lối Chơi.
- 23/12/2026: hardcore là máy tự bốc 4 đề trộn thành một đề, hoặc tự chọn. Môn chỉ có đề cương thì hardcore là làm hết.

- 23/12/2026: đổi cách vẽ cả web: giữ đỏ rượu, hồng cherry và hoa đào pixel; bỏ khung đen, bóng lệch. Trang chủ là một bông đào phóng to, mỗi môn một dòng kẻ có hoa và một con quái. Nền tối bật bằng nút đèn, mặc định sáng.
- 23/12/2026: gọi lại hai kiểu làm đề là Thi thử và Luyện tập.

## Nhật ký lỗi

| Ngày | Thấy gì | Gốc ở đâu | Test canh |
|---|---|---|---|
| 23/12/2026 | Nộp bài, đổi chế độ là trang tự trôi hàng nghìn px | `css/style.css` bật `scroll-behavior: smooth` cho cả web | mục "Trang không tự cuộn" trong `test.js` |
| 23/12/2026 | Luyện đề cương Lý: lời giải nói "A là bay hơi" nhưng A trên màn hình là câu khác | `js/ly/dc-app.js` xáo phương án mà không xem lời giải có nhắc chữ cái | `test-chung.js`, đoạn "lời giải nhắc chữ cái" |
