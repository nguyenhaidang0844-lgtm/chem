# Phần dùng chung cho mọi môn

Tra bảng này trước khi viết hàm mới. Thêm, đổi, xóa một file thì sửa dòng của nó trong cùng commit.

| File | Lo việc gì | Gọi thế nào | Kiểm thử |
|---|---|---|---|
| `ds.js` | danh sách môn, file dữ liệu của từng môn, nạp file | `MON.nap('su')` trả về promise môn; `MON.tai(file)` | `test-chung.js` |
| `kho.js` | kho câu, luật ra đề, chấm điểm (không đụng giao diện) | `Kho.khai({...})`, `Kho.deThu(m, seed, gap)`, `Kho.dungCau(m, de)`, `Kho.cham(...)` | `test-chung.js` |
| `luu.js` | lưu trên máy học sinh: điểm, câu sai, câu đã gặp, bài làm dở, kỷ lục trò chơi | `Luu.mon(m).cham([{ id, dung }])`, `Luu.tuyChon(k, v)` | `test-chung.js` |
| `hinh.js` | hình pixel: quái của từng môn (thức, gà gật, ngủ), bông đào, biểu tượng | `Hinh.quai('hoa', 'ngu')`, `Hinh.icon('phieu')` | mục "Quái" trong `test.js` |
| `khung.js` | thanh đầu trang, mảng hồng đầu trang, cành hoa của môn, hộp hỏi, đổi vị trí trang | `Khung.dau(ten, ve)`, `Khung.to(ten, chu, hinh)`, `Khung.canh(el, { n })`, `Khung.hoi({...})`, `Khung.nhay(y)` | bấm thử |
| `lam-bai.js` | màn làm bài, kết quả, làm lại tại chỗ | `LamBai.mo(m, de, { che, tiep, thoat, xong })` | bấm thử |
| `trang-mon.js` | trang của một môn: ôn nhanh, theo phần, full đề, hardcore | `TrangMon.mo('su')` | bấm thử |
| `xep-hang.js` | bảng xếp hạng Hóa (Firestore) | tự chạy khi `m.xepHang` | bấm thử |

`js/mon/<môn>.js` khai báo từng môn. `js/choi/` là phòng chơi (`choi.html`), mỗi trò một file, luật chơi nằm riêng ở `luat.js`. Câu hỏi hiển thị bằng `js/render.js`, chấm bằng `js/engine.js`.

## Chuẩn ra đề

Môn nào cũng có đúng các kiểu đề dưới đây, cùng luật. Đổi luật thì đổi một chỗ trong `kho.js`.

| Kiểu | Lấy câu thế nào | Giờ | Đáp án | Điểm |
|---|---|---|---|---|
| Luyện theo phần | số câu bằng đúng phần đó trong đề thật, câu chưa gặp ra trước | không | hiện ngay | số câu đúng |
| Làm hết | mọi câu trong chương hoặc bài, xếp phần I, II, III | không | hiện ngay | số câu đúng |
| Đề thử | bốc theo ma trận (`maTran`), tránh hai câu cùng dạng | có | đổi được lúc đang làm | thang của môn |
| Đề có sẵn | giữ thứ tự câu của đề gốc | có | đổi được lúc đang làm | thang của môn |
| Hardcore | máy bốc 4 đề trộn thành một đề; môn chỉ có đề cương thì lấy hết. Hoặc tự chọn nguồn và số câu | có | nộp bài mới biết | quy về 10 |
| Câu sai | câu từng sai ở mọi chỗ, kể cả trong trò chơi; đúng lại một lần thì ra khỏi danh sách | không | hiện ngay | số câu đúng |

Đề thử và đề có sẵn làm được hai kiểu: **Thi thử** (tính giờ, nộp mới biết) và **Luyện tập** (chọn là biết đúng sai). Chọn ở đầu trang Làm full đề hoặc trong phiếu trả lời khi đang làm.

Luật chung:

- Chấm theo đề THPT: trắc nghiệm và trả lời ngắn 0,25 điểm; đúng/sai 1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1 điểm.
- Phương án được xáo, trừ khi câu đánh dấu `fixed`, lời giải nhắc chữ cái ("A sai vì…"), phương án nhắc nhau ("Cả A và B") hoặc toàn số xếp tăng dần.
- Bốn ý đúng/sai giữ thứ tự, chỉ hardcore mới đảo, và không đảo khi ý sau nối ý trước ("khi đó…").
- Cùng một đề và cùng seed luôn dựng ra đúng như nhau, nhờ vậy bài làm dở mở lại được.

| Môn | Phần I | Phần II | Phần III | Phút | Thang |
|---|---|---|---|---|---|
| Hóa | 18 | 4 | 6 | 40 | 10 |
| Lý | 18 | 4 | 6 | 45 (đề ôn thầy cô phát: 50) | 10 |
| Sinh | 18 | 4 | 6 | 45 (đề chương 1: 50) | 10 |
| Địa | 18 | 4 | 6 | 50 | 10 |
| Sử | 24 | 4 | | 50 | 10 |
| Công nghệ | 24 | 4 | | 50 (kiểm tra nhanh: 10 + 2 câu, 15 phút) | 10 |
| GDQP | 28 | 2 đoạn điền từ | | 35 | 7,5 theo đề cương |

Tiếng Anh chỉ có trắc nghiệm, Quiz của Quỳnh Anh ghép hai môn, nên cả hai không có full đề.

## Trang không tự cuộn

- Không đặt `scroll-behavior: smooth`, không gọi `scrollIntoView({ behavior: 'smooth' })`.
- Cần đổi vị trí thì gọi `Khung.nhay(y)`. Đổi lựa chọn trên trang thì chỉ vẽ lại đúng mảng đó, đừng vẽ lại cả trang.
- Màn làm bài hiện từng câu, nút chuyển câu cố định ở đáy. Thoát ra thì về đúng chỗ đang đứng.

## Cách vẽ

- Không khung, không bóng đổ. Mọi thứ nằm trên dòng kẻ 3px; mảng hồng là chỗ đang chọn hoặc đầu trang.
- Hai font: Handjet (`--to`) cho tiêu đề, chữ cái phương án và số; IBM Plex Sans (`--doc`) cho phần đọc. Đừng đổi `--doc` sang font có l và I giống nhau: đề Hóa đầy chữ Al, Cl, I₂.
- Màu lấy từ biến trong `css/style.css`, đừng viết mã màu thẳng vào trang. Nhờ vậy nền tối (nút đèn, `js/den.js`) tự đúng. Hình, mô phỏng nền trắng thì thêm class `.giay`.
- Mỗi câu làm đúng là một bông trên cành của môn (`mon.<môn>.no`). Quái ngủ khi môn vừa được học, 3 ngày thì gà gật, 7 ngày thì thức và hoa rụng bớt; học lại một bài là đủ hoa như cũ (`Luu.quai`).
- Danh sách câu là phiếu trả lời như lúc thi: chọn thì tô bút chì, biết đáp án rồi thì ô đúng nở thành hoa.

## Thêm một môn

1. Dữ liệu câu: mỗi câu `{ text, options, answer, explain }` (trắc nghiệm), `{ text, items: [{ t, a, explain }] }` (đúng/sai), `{ text, answer, unit, tol, explain }` (trả lời ngắn). Hình: `img: { src, alt }`, bảng: `tables: [{ head, rows }]`.
2. Thêm một mục vào `DS` trong `ds.js`, viết `js/mon/<id>.js` (chép `su.js` cho môn chỉ có đề cương, `ly.js` cho môn có nhiều đề).
3. Thêm một dòng vào `TRANG` trong `tools/tao-trang.js`, chạy file đó để có trang HTML.
4. Vẽ một con quái 16 x 16 cho môn đó trong `hinh.js` (E là mắt, M là miệng).
5. Thẻ cho trò Ghép đôi và Đúng chỗ: thêm vào `js/choi/the.js` (tùy chọn).
6. Chạy `node tools/test.js`, rồi thêm dòng của môn vào `index.html`.

Thêm đề cho môn đang có: thêm file dữ liệu như cũ, thêm tên file vào `ds.js`, khai trong `js/mon/<môn>.js` nếu cần.
