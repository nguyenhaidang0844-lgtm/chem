'use strict';
/* Tạo lại các trang môn (cùng một khung HTML), đặt lại font và nút đèn trong <head>, tăng số phiên bản ?v= trên mọi trang.
   Chạy: node tools/tao-trang.js [phiên bản]   (bỏ trống thì lấy ngày giờ hiện tại)
   Cần chạy sau khi: thêm môn, sửa file trong js/chung, js/mon, js/choi, css/chung.css; để trình duyệt không dùng bản cũ còn lưu. */
var fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
var d = new Date(), V = process.argv[2] || [d.getFullYear() % 100, d.getMonth() + 1, d.getDate(), 't', d.getHours(), d.getMinutes()].map(function (n) { return (n < 10 ? '0' : '') + n; }).join(''); // vd 261223t1730, có chữ t để không bị nhầm là số điện thoại
// Handjet: tiêu đề, số. IBM Plex Sans: phần đọc, phân biệt được l, I và 1. Đổi font thì đổi ở đây và ở --to, --doc trong css/style.css
var FONT = 'https://fonts.googleapis.com/css2?family=Handjet:wght@500..700&family=IBM+Plex+Sans:ital,wght@0,400..700;1,400&display=swap';
var TRANG = [
  ['hoa', 'Hóa học 12', 'Ôn thi Hóa học 12: lý thuyết có mô phỏng, luyện theo từng bài và từng dạng câu, 29 đề có lời giải, bảng xếp hạng.', ['js/chung/xep-hang.js']],
  ['ly', 'Vật lý 12', 'Ôn thi học kì I Vật lý 12 (Vật lí nhiệt, Khí lí tưởng): ôn nhanh, làm theo phần, làm full đề, trò chơi. Có lời giải từng câu.'],
  ['sinh', 'Sinh học 12', 'Ôn thi Sinh học 12: lý thuyết di truyền phân tử có mô phỏng, luyện theo bài, 2 đề cuối kì I của trường và 3 đề theo chương.'],
  ['su', 'Lịch sử 12', 'Ôn tập học kì I Lịch sử 12 theo đề cương THPT chuyên Lê Quý Đôn: 48 trắc nghiệm, 8 đúng/sai có đáp án và giải thích, đề thử 10 điểm.'],
  ['dia', 'Địa lí 12', 'Ôn tập cuối học kì I Địa lí 12 theo đề cương THPT chuyên Lê Quý Đôn: 54 trắc nghiệm, 9 đúng/sai, 18 trả lời ngắn có giải thích, đề thử 10 điểm.'],
  ['gdqp', 'GDQP – AN 12', 'Ôn tập học kì I Giáo dục quốc phòng và an ninh 12, Bài 4 và Bài 5: trắc nghiệm theo đề cương, câu liên hệ, điền cụm từ và đề thử.'],
  ['cn', 'Công nghệ 10 – 12', 'Ôn Công nghệ 10, 11, 12 hai định hướng Công nghiệp và Nông nghiệp: lý thuyết từng bài, kiểm tra nhanh theo chương, 26 đề kiểu THPT, tự luận kiểu HSG.'],
  ['anh', 'Tiếng Anh 12', 'Tiếng Anh 12 Global Success, Unit 1 – 5: thẻ ôn nhanh, câu tự kiểm tra theo unit và theo dạng đề, trò ghép từ.'],
  ['qa', 'Quiz của Quỳnh Anh', 'Lịch sử và Địa lí 12 học kì I: trắc nghiệm, đúng/sai, tính tỉ lệ dân thành thị, năng suất lúa, chọn biểu đồ và nhận xét bảng số liệu.']
];
var w = {}; w.window = w; require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'js/chung/ds.js'), 'utf8'), w);
function esc(s) { return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;'); }
function s(f) { return '  <script src="' + f + '?v=' + V + '"></script>\n'; }
TRANG.forEach(function (t) {
  var mon = w.MON.lay(t[0]);
  fs.writeFileSync(path.join(ROOT, mon.trang), '<!DOCTYPE html>\n<html lang="vi">\n<!-- Trang này do tools/tao-trang.js tạo, đừng sửa tay. Nội dung môn ở js/mon/' + t[0] + '.js -->\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '  <title>' + esc(t[1]) + '</title>\n' + (mon.rieng ? '  <meta name="robots" content="noindex">\n' : '') + '  <meta name="description" content="' + esc(t[2]) + '">\n  <meta name="theme-color" content="#ffc2d6">\n  <link rel="icon" href="img/hoa.svg" type="image/svg+xml">\n' + s('js/den.js') +
    '  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n  <link rel="stylesheet" href="' + FONT.replace(/&/g, '&amp;') + '">\n' +
    '  <link rel="stylesheet" href="css/style.css?v=' + V + '">\n  <link rel="stylesheet" href="css/chung.css?v=' + V + '">\n' + ['js/firebase-config.js', 'js/backend.js', 'js/gate.js'].map(s).join('') +
    '</head>\n<body>\n  <div id="app"><p style="padding:40px 16px">Đang tải…</p></div>\n  <noscript>Trang này cần bật JavaScript.</noscript>\n' +
    ['js/engine.js', 'js/render.js', 'js/chung/ds.js', 'js/chung/kho.js', 'js/chung/luu.js', 'js/chung/hinh.js', 'js/chung/khung.js'].concat(t[3] || [], ['js/chung/lam-bai.js', 'js/chung/trang-mon.js']).map(s).join('') +
    '  <script>TrangMon.mo(\'' + t[0] + '\');</script>\n</body>\n</html>\n');
});
var n = 0;
fs.readdirSync(ROOT).filter(function (f) { return /\.html$/.test(f); }).forEach(function (f) {
  var p = path.join(ROOT, f), h = fs.readFileSync(p, 'utf8'), m = h.replace(/(<link rel="stylesheet" href=")(?:FONT|https:\/\/fonts\.googleapis\.com\/[^"]*)"/g, '$1' + FONT.replace(/&/g, '&amp;') + '"').replace(/((?:src|href)="(?:js|css)\/[^"?]+)\?v=\w+"/g, '$1?v=' + V + '"'); if (m !== h) { fs.writeFileSync(p, m); n++; }
});
console.log('OK: ' + TRANG.length + ' trang môn, phiên bản ' + V + (n ? ', cập nhật thêm ' + n + ' trang khác' : ''));
