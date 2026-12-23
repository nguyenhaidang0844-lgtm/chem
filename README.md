# Ôn tập THPT · Hóa, Sinh 12, Công nghệ & SAT

Website ôn tập gồm các môn:
- **Hóa học 12** (`hoa.html`) — đề thi thử theo cấu trúc đề THPT (18 trắc nghiệm · 4 đúng/sai · 6 trả lời ngắn = 28 câu, 10 điểm, 40 phút), câu tính toán tự **đổi số** mỗi lần làm. Chia theo phần, mỗi đợt thêm đề là một phần mới: Phần 1 · Ester – Lipid (Đề 1 – 7), Phần 2 · Carbohydrate (Đề 8 – 13), Phần 3 · Ôn tập giữa kì I (Đề 14 – 20: 6 đề giữa kì của các trường, có hướng dẫn giải chi tiết từng câu, kèm 1 đề trộn), Phần 4 · Ôn tập cuối kì I (Đề 21 – 29: 6 đề cuối kì của các trường, 2 đề ôn Chương 5 · Pin điện và điện phân, kèm 1 đề trộn).
  Mỗi phần có trang **lý thuyết** riêng: `ester-lipid.html` (Chương 1, Bài 1 – 3) và `carbohydrate.html` (Chương 2, Bài 4 – 7), gồm ghi nhớ, bẫy hay gặp, bài tập có đáp án ẩn (bấm để xem), câu hỏi tự kiểm tra chấm ngay, công thức bỏ túi, các dạng bài có lời giải và 7 mô phỏng tương tác.
- **Sinh học 12** (`sinh.html` → `di-truyen-phan-tu.html`) — lý thuyết kèm mô phỏng tương tác (xưởng lắp DNA, chạc sao chép, bán bảo toàn, cắt nối exon, bảng mã di truyền, dịch mã từng bước) và 3 đề luyện (28 câu, 50 phút). Chương 1: Di truyền phân tử.

- **Công nghệ 10–12** (`cong-nghe.html`) — lý thuyết từng bài theo Chương trình GDPT 2018 (hai định hướng Công nghiệp và Nông nghiệp, 6 bộ sách bám khung Kết nối tri thức: 43 chương, 155 bài), câu tự kiểm tra trong bài, 6 mô phỏng tương tác, kiểm tra nhanh theo chương, đề trắc nghiệm kiểu THPT (24 trắc nghiệm + 4 đúng/sai, 50 phút), 6 bộ đề tự luận kiểu HSG TP.HCM (tự soạn) và tìm kiếm toàn mục.
- **Tiếng Trung nhập môn** (`tieng-trung.html`) — giáo trình 44 chương, 176 bài (từ hai bản PDF giáo trình + vở tập viết, đã kiểm tra và sửa), bài tương tác (nghe, xếp câu, viết pinyin), tập viết chữ Hán theo thứ tự nét, ôn ngắt quãng, XP/chuỗi ngày/tem/huy hiệu, trò chơi.
- **Đề Sinh cuối kì I** (`sinh-de.html`) — 2 đề THPT chuyên Lê Quý Đôn 2026 – 2027. Xem mục "Đề Sinh cuối kì I và GDQP" bên dưới.
- **Lịch sử 12** (`lich-su.html`) — đề cương học kì I: 48 trắc nghiệm, 8 đúng/sai, đề thử.
- **Địa lí 12** (`dia-li.html`) — đề cương cuối học kì I: 54 trắc nghiệm, 9 đúng/sai, 18 trả lời ngắn, đề thử.
- **Ngữ văn 12** (`ngu-van.html`) — 7 thẻ ôn nhanh: cách trả lời đọc hiểu, lưu ý, khung bài viết so sánh, mẫu mở bài và kết bài. Trang tĩnh, bản in ở `files/ngu-van/`.
- **Ôn nhanh Tiếng Anh 12, Vật lý 12** (`tieng-anh.html`, `vat-ly-on-nhanh.html`) — thẻ ôn nhanh học kì I, nội dung sửa thẳng trong HTML; câu tự kiểm tra (tự soạn) ở `js/on/anh-data.js`, `js/on/ly-data.js`, phần chạy chung ở `js/on/on-nhanh.js`, `css/on-nhanh.css`. Sửa xong chạy `node tools/make-on-nhanh-pdf.js` (xuất lại PDF ở `files/`) rồi `node tools/test-on-nhanh.js`.
- **Quiz của Quỳnh Anh** (`quynh-anh.html`) — Lịch sử 12: 62 câu (`js/qa/data.js`, phương án đầu tiên luôn là đáp án đúng). Địa lí 12: 40 câu trắc nghiệm theo file 12A12, thêm đúng/sai chuyển dịch cơ cấu kinh tế, tính tỉ lệ dân thành thị, tính năng suất lúa, chọn biểu đồ, nhận xét bảng (`js/qa/dia.js`, hai biểu đồ mẫu do `tools/ve-hinh-qa.js` vẽ). Kiểm thử bằng `node tools/test-qa.js`.
- **GDQP–AN 12** (`gdqp.html`) — ôn học kì I Bài 4, 5: trắc nghiệm, liên hệ, điền cụm từ, đề thử.
- **Vật lý 12** (`vat-ly.html`) — trang mở đầu 3 phần: Ôn nhanh (`vat-ly-on-nhanh.html`), Làm theo phần (`#theo-phan`, bốc câu theo loại và chương từ mọi đề + đề cương, trường `ch` = chương), Làm full đề (`#full-de`: 2 đề ôn, đề cương `vat-ly-de-cuong.html`, 20 đề tự soạn có nút tải Word). Xem mục "Môn Vật lý 12" bên dưới.
- **Vật lý 12 · 2 đề ôn cuối kì I** — đề số 2 và số 3 từ file PDF, 50 phút; dữ liệu `js/ly/de-on.js`, hình `files/vat-ly/do2-*.svg`, `do3-*.svg`. Đề gốc không có đáp án nên đáp án là tự giải; sửa xong chạy `node tools/test-ly-de-on.js`. `vat-ly-de-on.html` chỉ còn để chuyển hướng.
- **Từ vựng SAT** (`sat.html`) — toàn bộ bảng SAT Vocabulary (Google Sheets), chia theo sheet và theo buổi, học kiểu Quizlet.

`index.html` ở gốc là trang chọn môn học, dẫn vào từng môn ở trên.

## Môn Hóa học 12
- **Lý thuyết:** trang chủ môn Hóa có mục "Lý thuyết" (lấy từ khai báo `theory` trong `E.section` ở `js/exams/meta.js`), mỗi phần đề có link "Ôn lý thuyết". Mô phỏng chương 1: đếm đồng phân, máy ghép ester, lắp chất béo, xà phòng làm sạch vết dầu (kèm nước cứng). Mô phỏng chương 2: mạch hở ⇄ mạch vòng, bàn thí nghiệm nhận biết, máy tính bài toán (tinh bột → ethanol, lên men, tráng bạc, cellulose trinitrate).
- **Phần 3 · Ôn tập giữa kì I:** đề lấy từ đề giữa kì thật (Ester – Lipid, Carbohydrate, Amine – Amino acid – Peptide), giữ nguyên số liệu của đề gốc (không đổi số). Hình/công thức dạng ảnh nằm ở `img/gk1/`.
- **Phần 4 · Ôn tập cuối kì I:** đề cuối kì thật của các trường (đủ 5 chương) và 2 đề ôn Chương 5 (Pin điện và điện phân), giữ nguyên số liệu đề gốc. Hai đề Chương 5 và Đề 29 không có đáp án gốc nên lời giải là tự giải. Hình ở `img/ck1/`. Phần này còn chia thành 12 mục nhỏ theo bài (thêm 2 mục gom câu đúng/sai và trả lời ngắn), khai báo ở `js/exams/topics-ck1.js`: chỉ trỏ tới mã câu (vd `22m5`), không chép câu. Thêm đề vào Phần 4 hoặc đổi thứ tự câu thì cập nhật file này rồi chạy `node tools/test-hoa-topics.js`. Câu trắc nghiệm mà lời giải nhắc chữ cái phương án ("A sai: …") được `js/engine.js` giữ nguyên thứ tự, các câu khác vẫn xáo.
- **Săn quái Hóa 12** (`hoa-san-quai.html`): trò chơi ôn Phần 4, mỗi mục nhỏ là một con quái với 3 bước: học mẹo nhớ (116 mẹo), tập cách làm (32 dạng, làm chung bằng số liệu đề thật rồi tự làm với số mới), đánh trùm bằng đúng 222 câu thật. Câu sai quay lại trong trận và trong mục "Ôn lại" (ôn ngắt quãng 1 – 3 – 7 – 14 – 30 ngày). Lõi ở `js/hoa/loi.js` (đầu file có mô tả cách khai báo), nội dung ở `js/hoa/bai-1.js` … `bai-4.js`, hình ở `js/hoa/quai.js`, giao diện ở `js/hoa/choi.js` và `css/hoa-san-quai.css`. Tiến độ lưu trong trình duyệt, không có bảng xếp hạng. Sửa xong chạy `node tools/test-hoa-game.js`: kiểm mọi câu đều có mẹo hoặc cách làm, và cách làm áp vào câu thật phải ra đúng đáp án của đề.
- **Đề 7 / Đề 13 / Đề 20 / Đề 28 (trộn):** mỗi mã đề bốc ngẫu nhiên 18 + 4 + 6 câu từ kho câu của Đề 1 – 6 (chương 1) / Đề 8 – 12 (chương 2) / Đề 14 – 19 (giữa kì) / Đề 21 – 27 và 29 (cuối kì), không trùng dạng câu. Thêm đề mới vào kho bằng cách khai báo thêm id trong `blend` ở `js/exams/meta.js`.
- **Đăng nhập Google và bảng xếp hạng** (theo từng đề và tab Tổng): cần bật Firebase một lần, xem [SETUP.md](SETUP.md). Chưa bật thì web tự ẩn phần này.
- 2 chế độ: **Thi thử** (đồng hồ 40 phút, chấm khi nộp) và **Luyện tập** (xem đáp án ngay).
- Lời giải chi tiết sau khi nộp bài; lịch sử điểm lưu trong trình duyệt (localStorage).

## Môn Sinh học 12
- Một file HTML độc lập (`di-truyen-phan-tu.html`), không phụ thuộc `js/engine.js` của môn Hóa, nhưng cùng định dạng làm đề với Hóa (đáp án dạng nút, palette câu, băng kết quả).
- Tab "Kiến thức + mô phỏng" và tab "Luyện đề" (3 đề, đổi thứ tự đáp án mỗi lần vào).
- 2 chế độ như Hóa: **Thi thử** (đồng hồ 50 phút, chấm khi nộp) và **Luyện tập** (không giới hạn giờ; mỗi câu có nút "Kiểm tra đáp án" riêng, trắc nghiệm thì chấm ngay khi chọn).
- Muốn thêm chương mới: tạo file HTML tương tự, thêm 1 thẻ `.card` trỏ tới file đó trong `sinh.html`.

## Môn Công nghệ 10–12
- **Trang:** `cong-nghe.html` (chọn sách/chương) → `cn.html?b=<sách>&c=<chương>` (đọc lý thuyết một chương) · `cong-nghe-de.html` (đề trắc nghiệm kiểu THPT: 24 trắc nghiệm + 4 đúng/sai, 50 phút, thang 10; đề trộn theo sách/định hướng và đề cố định; kiểm tra nhanh theo chương ở `?quick=<sách>:<chương>`) · `cong-nghe-hsg.html` (đề tự luận kiểu HSG: 120 phút, thang 20, đáp án mẫu và biểu điểm tự chấm; mở thẳng một câu bằng `?id=<bộ đề>#eq<số câu>`) · `cong-nghe-mo-phong.html` (thư viện 6 mô phỏng, mở một mô phỏng bằng `?s=<mã>`) · `cong-nghe-tim.html` (tìm kiếm toàn mục, `?q=<từ khóa>`).
- **Hiện có:** đủ 6 sách, 43 chương, 155 bài (kể cả bài Tổng ôn của mỗi chương) với 868 câu trắc nghiệm và 158 câu đúng/sai (1026 câu hỏi); 26 đề trắc nghiệm kiểu THPT (mỗi sách 1 đề trộn + 2 đề cố định; mỗi định hướng thêm 1 đề trộn + 3 đề cố định gộp ba lớp); 43 bài kiểm tra nhanh; 6 bộ đề tự luận HSG (3 Công nghiệp, 3 Nông nghiệp); 6 mô phỏng. Nội dung bài soạn từ bản tóm tắt các trang giải bài (không có văn bản gốc của sách), nên số liệu quan trọng cần đối chiếu sách giáo khoa; chỗ các nguồn lệch nhau được ghi chú ngay trong bài.
- **6 bộ sách** (bám khung bài sách Kết nối tri thức, CT GDPT 2018): Công nghiệp = `cn10-tk` Thiết kế và Công nghệ, `cn11-ck` Cơ khí, `cn12-ddt` Điện – điện tử; Nông nghiệp = `cn10-tt` Trồng trọt, `cn11-cn` Chăn nuôi, `cn12-lts` Lâm nghiệp – Thủy sản. Danh mục chương/bài ở `js/cn/books.js`; chương chưa viết hiện "Sắp ra mắt".
- **Dữ liệu:** mỗi chương một file `js/cn/data/<sách>/cN.js` gọi `CN.chapter({...})` (ghi chú HTML từng bài + câu hỏi `mc` / `tf`); kho câu hỏi dùng chung cho câu tự kiểm tra trong bài và đề trộn. Sau khi sửa dữ liệu chạy `node tools/check-cn.js --strict --write` (kiểm tra và sinh lại `js/cn/manifest.js`, đừng sửa tay); `node tools/test-cn.js` kiểm thử phần logic. Tên chương/bài trong file dữ liệu phải trùng `js/cn/books.js`.
- **Không có bảng xếp hạng** cho Công nghệ (không gọi Firestore nên không cần sửa `firestore.rules`); lịch sử làm bài lưu trong trình duyệt.
- **Đề HSG** là đề luyện tự soạn, ghi rõ không phải đề chính thức. Công nghệ chỉ có trong kỳ HSG lớp 12 TP.HCM từ năm học 2025–2026 (tự luận, 120 phút) và chưa có đề gốc công khai.
- **Thêm bộ đề HSG:** thêm file `js/cn/hsg/hsg-ind-N.js` (hoặc `hsg-agr-N.js` cho Nông nghiệp) gọi `CN.hsg({ id, track, title, scope, time, total, qs })`; `scope` (tùy chọn) là dòng "Phạm vi" trên thẻ bộ đề, bỏ trống thì nối từ `scope` từng câu; tổng điểm các mục biểu điểm `rub` phải bằng `total`. Rồi chạy lệnh kiểm tra ở trên để bộ đề vào manifest.
- **Thêm chương mới:** thêm file `js/cn/data/<sách>/cN.js` (copy một chương có sẵn, giữ khung `html` với các khối `.key`, `.trap`, `.tip`, `.ext`, `.tbl`, `.fig`, `.mind`), rồi chạy lệnh kiểm tra ở trên. Chỉ số dưới/trên viết bằng thẻ `<sub>`/`<sup>` (trang Công nghệ không tự định dạng công thức hóa học).
- **Kiểm tra nhanh theo chương:** bốc 10 trắc nghiệm + 2 đúng/sai trong chương (chia theo bài), 15 phút, thang 10, có lời giải từng câu; cuối mỗi chương có thẻ dẫn vào. Chương cần ≥ 10 trắc nghiệm và ≥ 2 đúng/sai mới mở. Lịch sử và điểm cao nhất lưu trong trình duyệt.
- **Mô phỏng:** 6 mô phỏng đặt ngay trong bài (trước phần bài tập) và gom ở `cong-nghe-mo-phong.html`: hình chiếu vuông góc (CN10 Thiết kế · Bài 9), động cơ đốt trong 4 kì (CN11 Cơ khí · Bài 18), đọc vạch màu điện trở (CN12 Điện – điện tử · Bài 15), cổng logic (Bài 21), tính lượng phân bón (CN10 Trồng trọt · Bài 8), tính thức ăn theo FCR (CN12 Lâm nghiệp – Thủy sản · Bài 16). Danh mục (mã, bài gắn, file) khai báo ở `SIMS` trong `js/cn/cn-sim-core.js` (phần tính toán thuần, chạy cả trong Node, có kiểm thử); phần vẽ và tương tác ở `js/cn/sim/*.js`, nạp khi cần bằng thẻ `<script>`. Số liệu và hình học viết từ nguyên lý, cần đối chiếu SGK. Thêm mô phỏng: khai báo vào `SIMS`, viết file trong `js/cn/sim/` gọi `CNSim.register(mã, function (root) {...})` (xem `dien-tro.js` làm mẫu).
- **Tìm kiếm:** `js/cn/cn-search-core.js` (lõi thuần, có kiểm thử) và `cn-search.js`; tìm theo đầu chữ, phải có đủ mọi từ gõ; gõ không dấu thì khớp mọi dấu, gõ có dấu thì phải đúng dấu; lọc theo loại (bài học, câu HSG, mô phỏng) và định hướng. Dữ liệu nạp bằng thẻ `<script>` nên mở thẳng file `.html` vẫn chạy.
- **Thứ tự phương án:** câu trắc nghiệm trong bài và trong đề được xáo phương án theo mã câu (mỗi lần tải ra cùng một thứ tự) để đáp án đúng rải đều A–D, nên trong file dữ liệu cứ viết đáp án đúng ở vị trí nào cũng được. Câu có `fix: 1` giữ nguyên thứ tự soạn (dùng cho phương án xếp theo thứ tự có nghĩa, như số tăng dần, hoặc kiểu "Cả A và B đúng").

## Từ vựng SAT
- 8 bộ thẻ theo đúng các sheet: SAT Vocab v3.0 (794 thẻ, 40 buổi), SAT Vocab v2.1 (723, 36 buổi), Prefixes/Suffixes/Roots (33), Archaic words (53), SAT Math Vocab (140, theo chủ đề); và "Kho mở rộng" từ các sheet ẩn: SAT Vocab (Cũ) (757), SAT Vocab-old (721), Merge (2090, theo mức ưu tiên). Tổng 5.311 thẻ, 2.846 từ khác nhau. Sheet `Diff` không đưa vào vì trùng đúng danh sách từ của `Merge`.
- 4 cách học mỗi buổi/bộ: **Thẻ ghi nhớ** (lật, phát âm, Đã biết/Chưa biết, vuốt trên điện thoại), **Học** (trắc nghiệm rồi gõ từ, sai thì hỏi lại), **Kiểm tra** (trắc nghiệm, đúng/sai, tự luận, chấm điểm, in đề/lưu PDF), **Ghép thẻ** (tính giờ, lưu kỷ lục); kèm danh sách đầy đủ (nghĩa, phiên âm, ví dụ, mẹo nhớ, CEFR) và tìm kiếm toàn bộ.
- **Chuỗi ngày học**, mục tiêu thẻ/ngày, **số từ đã biết**, **Ôn từ cũ** (lặp lại ngắt quãng 1 → 3 → 7 → 14 → 30 → 60 ngày; tạo bài kiểm tra/bộ thẻ từ: đến hạn, hay sai, đã biết, tất cả từ đã học, gắn sao). Tiến độ lưu trong localStorage (`satvocab.progress.v1`), có nút sao lưu/khôi phục ra file JSON.
- Cập nhật dữ liệu khi sheet thay đổi: tải sheet dạng .xlsx (Tệp → Tải xuống → Microsoft Excel) rồi chạy `node tools/build-vocab.js duong-dan/file.xlsx` — tạo lại `js/vocab/*.js`. Cùng một từ ở các bộ khác nhau dùng chung tiến độ.

Không cần build: chỉ là HTML/CSS/JS thuần, chạy được trên GitHub Pages.

## Chạy trên GitHub Pages
1. Tạo repo mới trên GitHub, đẩy toàn bộ nội dung thư mục này lên nhánh `main`.
2. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)`** → Save.
3. Sau ~1 phút web có tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

Chạy thử trên máy: mở `index.html` bằng trình duyệt (hoặc `npx serve`).

## Cấu trúc
```
index.html                trang chọn môn học (Hóa / Sinh / Công nghệ / SAT)
hoa.html                   trang chính môn Hóa học 12
ester-lipid.html           Hóa 12 · lý thuyết Chương 1: Ester – Lipid, xà phòng và chất giặt rửa
carbohydrate.html          Hóa 12 · lý thuyết Chương 2: Carbohydrate
sinh.html                  trang chọn chương môn Sinh học 12
sat.html                   Từ vựng SAT (thẻ ghi nhớ, học, kiểm tra, ghép thẻ, ôn từ cũ)
css/vocab.css              giao diện trang Từ vựng SAT
js/vocab-app.js            điều khiển trang Từ vựng SAT (tiến độ, chuỗi ngày, các chế độ học)
js/vocab/index.js, *.js    dữ liệu từ vựng (tạo tự động, đừng sửa tay)
tools/build-vocab.js       tạo js/vocab/*.js từ file .xlsx của Google Sheets
di-truyen-phan-tu.html     Sinh 12 · Chương 1: Di truyền phân tử (lý thuyết + mô phỏng + đề)
cong-nghe.html             Công nghệ · trang chủ môn (chọn sách/chương, lối vào luyện đề)
cn.html                    Công nghệ · trang đọc một chương (?b=<sách>&c=<chương>)
cong-nghe-de.html          Công nghệ · luyện đề trắc nghiệm kiểu THPT
cong-nghe-hsg.html         Công nghệ · luyện đề tự luận kiểu HSG
cong-nghe-mo-phong.html    Công nghệ · thư viện 6 mô phỏng
cong-nghe-tim.html         Công nghệ · tìm kiếm toàn mục
css/cong-nghe.css          giao diện bổ sung cho mục Công nghệ
js/cn/books.js             danh mục 6 sách, chương, bài
js/cn/manifest.js          chương/bộ đề đã viết + số câu (SINH TỰ ĐỘNG)
js/cn/cn-core.js           lõi: dựng đề, chấm điểm, định dạng chữ (chạy cả trong Node)
js/cn/cn-ui.js, cn-hub.js, cn-reader.js, cn-exam.js, cn-hsg.js, cn-index.js   giao diện các trang Công nghệ
js/cn/cn-sim-core.js       lõi mô phỏng: danh mục SIMS và phần tính toán thuần (chạy cả trong Node)
js/cn/cn-sim.js, cn-sim-page.js   dựng khung/nạp từng mô phỏng, trang thư viện mô phỏng
js/cn/sim/*.js             vẽ và tương tác từng mô phỏng (hinh-chieu, dong-co, dien-tro, cong-logic, tinh-toan)
js/cn/cn-search-core.js    lõi tìm kiếm (thuần, chạy cả trong Node)
js/cn/cn-search.js         trang tìm kiếm
js/cn/data/<sách>/cN.js    nội dung từng chương
js/cn/hsg/<id>.js          từng bộ đề tự luận
tools/check-cn.js          kiểm tra dữ liệu Công nghệ, sinh manifest
tools/test-cn.js           kiểm thử logic Công nghệ (node tools/test-cn.js, 80 kiểm thử)
css/style.css              giao diện dùng chung
css/ly-thuyet.css          giao diện trang lý thuyết Hóa (mục lục, khung ghi nhớ, mô phỏng, câu hỏi)
js/ly-thuyet.js            trang lý thuyết: tự viết chỉ số công thức, mục lục, ô đáp án ẩn, câu tự kiểm tra
js/sim-ester.js            mô phỏng chương 1
js/sim-carb.js             mô phỏng chương 2
js/engine.js               seed, chấm điểm THPT, dựng đề (môn Hóa)
js/calc1.js, calc2.js      bộ sinh câu tính toán (ester, chất béo, xà phòng)
js/render.js, app.js       hiển thị và điều khiển (môn Hóa)
js/backend.js              đăng nhập Google + bảng xếp hạng (Firebase, môn Hóa)
js/firebase-config.js      cấu hình Firebase (dán vào theo SETUP.md)
js/gate.js                 cổng bắt buộc đăng nhập + nhập thông tin học sinh (mọi trang)
firestore.rules            luật bảo mật Firestore
js/exams/meta.js           danh sách đề (môn Hóa)
js/exams/deN.js            nội dung từng đề (môn Hóa)
```

## Thêm đề / chương mới (Hóa)
1. Mỗi đợt thêm đề là một phần mới: thêm `E.section({ id: 3, title: 'Phần 3 · ...', desc: '...' })` trong `js/exams/meta.js`, các `define()` viết sau dòng này sẽ thuộc phần đó.
2. Thêm `E.define({ id: 'de7', chapter: '...', title: '...', desc: '...' })` vào `js/exams/meta.js`.
3. Copy một file `js/exams/deN.js`, đổi id, viết câu hỏi (`mc`, `tf`, `sh`, hoặc câu tính toán `K.xxx()`).
4. Thêm `<script src="js/exams/de7.js"></script>` vào `hoa.html`.

Câu có hình: thêm `img: { src: 'img/ten.png', alt: '...' }` vào câu hỏi (hàm `tf(text, items, img)` trong `de8.js` – `de12.js`). Vị trí nguyên tử carbon viết `C#1` để chữ số không bị thành chỉ số dưới.

Ký hiệu công thức: `C4H8O2` tự thành chỉ số dưới; dùng `C_{n}H_{2n}O_{2}` cho chỉ số chữ và `Ca^{2+}` cho chỉ số trên.

## Thêm chương lý thuyết mới (Hóa)
1. Copy `carbohydrate.html` thành file mới, giữ khung `<main class="lt">`, thay nội dung từng `<section class="lesson">`. Mục lục tự dựng từ các thẻ `h2` (trong `.lesson-head`), `h3`, `h4`.
2. Viết công thức như phần đề (tự thành chỉ số); mũi tên có điều kiện viết `→{t°}`, `⇌{H2SO4 đặc, t°}`; `C#1` là nguyên tử carbon số 1.
3. Khung có sẵn: `.box`, `.key` (ghi nhớ), `.trap` (bẫy), `.tip`, `.ext` (mở rộng), `.eq` (phương trình), `.tbl` (bảng), ô ẩn đáp án `class="hid"` + nút `data-reveal="id-bảng"`, lời giải `<details class="ans">`.
4. Câu tự kiểm tra: `<div class="qz" data-a="B"><p>đề</p><ol><li>A</li>…</ol><div class="why">giải thích</div></div>`; câu đúng/sai: `<div class="tfq"><ul><li data-a="1">phát biểu<span class="why">…</span></li></ul></div>`; gom vào `<div class="qset">` để có bộ đếm điểm.
5. Khai báo `theory: { href, chap, name, desc, meta }` trong `E.section(...)` của phần tương ứng ở `js/exams/meta.js`.

## Tiếng Trung nhập môn
- **Trang:** `tieng-trung.html`, điều hướng bằng hash: `#/` lộ trình 8 cấp · `#/c/<chương>[/<bài>]` · `#/viet` bàn tập viết và vở pinyin · `#/viet/<chữ>?c=<chương>` tập chữ · `#/on` ôn hôm nay · `#/choi` trò chơi · `#/in/<chương>` in phiếu ô vuông · `#/kiem-tra` báo cáo kiểm tra giáo trình.
- **Bậc cầu:** `js/zh/bridge.js` (`ZH_BOOK.bridge`, 6 chương C1–C6, 24 bài, mã bài `C1-1`…), soạn thêm ngoài PDF, đặt giữa chương 20 và 21, dạy trước 44 chữ mà ngữ liệu chương 21–24 cần. Đường dẫn `#/c/c1`…`#/c/c6`.
- **Từ mới + pinyin chương 21–44:** `js/zh/gloss.js` (`ZH_GLOSS[n] = { textsPy, gloss }`), soạn thêm bằng Claude Sonnet: pinyin đầy đủ cho ngữ liệu A/B (đoạn toàn tiếng Việt để trống) và 598 mục từ mới có nghĩa theo ngữ cảnh; kiểm thử đếm âm tiết khớp số chữ. Trên trang: ô “Hiện pinyin”, thẻ “Từ mới trong ngữ liệu”, bấm chữ hiện từ chứa chữ đó.
- **Dữ liệu:** `js/zh/book.js` (`window.ZH_BOOK`: 44 chương, mỗi chương 4 bài, phiếu tập viết, câu chính tả; `fixes` liệt kê các chỗ đã sửa so với PDF). Sửa trực tiếp file này. Chương 1–20: bài có `zh/py/vi` (kiểu `build` = xếp câu); bài 1, 2, 25 là `tone`/`pinyin`; chương 21–44 là `open` (bản nháp + mốc đối chiếu + tự chấm 0–3).
- **Lõi:** `js/zh/zh-core.js` (đặt dấu, chấm pinyin có lời nhắc, tách mảnh xếp câu, ôn 1-3-7-14-30 ngày, XP/cấp/huy hiệu), chạy cả trong Node. Kiểm thử: `node tools/test-zh.js` (gồm kiểm tra dữ liệu: 176 bài, pinyin khớp số chữ Hán, chữ tập viết có trong phiếu).
- **Ngoài:** thứ tự nét dùng Hanzi Writer 3.5.0 qua jsDelivr (cần mạng); âm thanh phát từ file MP3 có sẵn trên site (`audio/zh/<mã>.mp3`, 1.564 file, khoảng 21 MB, mã = `ZH.sayHash(ZH.cleanSay(chuỗi))`); chỉ chuỗi ngoài giáo trình (chữ tự gõ) mới dùng giọng tiếng Trung của máy. Sau khi sửa dữ liệu chạy `node tools/build-audio.js` để tạo file còn thiếu, xóa file thừa và ghi lại `js/zh/audio-index.js`; `--check` để kiểm tra. Tiến độ lưu trong localStorage (`zh.v1`), không gọi Firestore.

## Môn Vật lý 12 (Ôn thi HK1)
- **Nguồn đề:** `../vat-ly-hk1/json/deNN.json` (theo `../vat-ly-hk1/SPEC.md`). Thứ tự làm: `python ../vat-ly-hk1/make_docx.py` (ra `../vat-ly-hk1/word/De_NN_On_thi_HK1_Vat_ly_12.docx`) → `node tools/build-ly.js` → `node tools/test-ly.js`.
- `tools/build-ly.js [thư_mục_json] [thư_mục_word]` sinh `js/ly/exams/meta.js` và `js/ly/exams/lyN.js` (đừng sửa tay), cập nhật khối `<!-- ly-exams:begin/end -->` trong `vat-ly.html` và chép file Word vào `files/vat-ly/`. Nút "Tải Word" chỉ hiện với đề đã có file Word lúc build.
- `vat-ly.html` dùng chung `js/engine.js`, `js/render.js` và CSS với Hóa; giao diện riêng ở `js/ly/ly-app.js` (45 phút, lịch sử `ly12.history.v1`). **Không có bảng xếp hạng** (không gọi Firestore, `firestore.rules` chỉ nhận đề Hóa) và không có trang lý thuyết. Vẫn qua cổng đăng nhập `gate.js` như các trang khác.
- Mỗi đề đúng 18/4/6 câu, giữ nguyên thứ tự câu; phương án trắc nghiệm được engine xáo mỗi lần làm (trừ phương án bắt đầu bằng chữ số hoặc có kiểu "Cả A và B").
- `node tools/test-ly.js` dựng mọi đề bằng `Chem.build` với nhiều seed và kiểm tra đủ 28 câu, đáp án hợp lệ, chấm đúng hết ra 10 điểm.

## Đề Sinh cuối kì I và GDQP
- **Sinh:** dữ liệu `js/sinh/exams.js` (đề `si1`, `si2`), hình `img/sinh/`, trang `sinh-de.html` dùng chung `js/ly/ly-app.js` với Vật lý qua cấu hình `window.EXAM_PAGE`; `minutes` trong `E.define` đặt thời gian riêng từng đề. Câu hỏi có thể kèm bảng: `tables: [{ head, rows }]` (hiển thị ở `js/render.js`).
- **GDQP:** dữ liệu `js/gdqp/data.js` (`bank` 40 câu đề cương, `lienhe` tự soạn, `cloze` đoạn điền từ với `[[cụm từ]]`, `notes`), giao diện `js/gdqp/gdqp-app.js`.
- Cả hai không có bảng xếp hạng. Sau khi sửa chạy `node tools/test-sinh-gdqp.js`.

## Môn Địa lí 12
- Dữ liệu `js/dia/data.js` (`mcq`, `tf`, `short`, `notes`; đề và đáp án theo đề cương của trường, giải thích soạn thêm), giao diện `js/dia/dia-app.js`. Không có bảng xếp hạng. Đề thử dựa vào thứ tự câu (3 đề song song) nên đừng đổi thứ tự. Sau khi sửa chạy `node tools/test-dia.js`.

## Môn Lịch sử 12
- Dữ liệu `js/su/data.js` (`bank`, `tf`, `notes`; đáp án theo đề cương của trường, giải thích soạn thêm), giao diện `js/su/su-app.js`. Không có bảng xếp hạng. Sau khi sửa chạy `node tools/test-su.js`.
