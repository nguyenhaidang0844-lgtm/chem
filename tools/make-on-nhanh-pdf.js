'use strict';
/* Xuất bản in PDF khổ A5 của hai trang ôn nhanh (dùng phần @media print trong css/on-nhanh.css).
   Chạy: node tools/make-on-nhanh-pdf.js   (cần Chrome hoặc Edge, có mạng để tải font)
   Sửa nội dung tieng-anh-on-nhanh.html hay vat-ly-on-nhanh.html xong thì chạy lại. */
var fs = require('fs'), os = require('os'), path = require('path'), url = require('url'), cp = require('child_process');
var ROOT = path.join(__dirname, '..');
var CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].filter(function (f) { return f && fs.existsSync(f); })[0];
if (!CHROME) throw new Error('Không thấy Chrome hoặc Edge. Đặt biến môi trường CHROME trỏ tới trình duyệt.');

var tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'on-nhanh-'));
[['tieng-anh-on-nhanh.html', 'files/tieng-anh/on-nhanh-anh-12-hk1.pdf'], ['vat-ly-on-nhanh.html', 'files/vat-ly/on-nhanh-ly-12-hk1.pdf']].forEach(function (x) {
  // Bỏ script (có cổng đăng nhập), trỏ css về thư mục site
  var html = fs.readFileSync(path.join(ROOT, x[0]), 'utf8').replace(/<script[\s\S]*?<\/script>\s*/g, '')
    .replace('<head>', '<head><base href="' + url.pathToFileURL(ROOT + path.sep).href + '">');
  var src = path.join(tmp, x[0]), out = path.join(ROOT, x[1]);
  fs.writeFileSync(src, html); fs.mkdirSync(path.dirname(out), { recursive: true });
  cp.execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--user-data-dir=' + path.join(tmp, 'p'), '--no-pdf-header-footer', '--virtual-time-budget=8000',
    '--print-to-pdf=' + out, url.pathToFileURL(src).href], { stdio: 'ignore', timeout: 60000 });
  console.log(x[1], Math.round(fs.statSync(out).size / 1024) + ' KB');
});
try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* Chrome còn giữ file tạm thì để hệ thống dọn */ }
