'use strict';
/* Chạy mọi bộ kiểm thử cùng lúc, rồi soát vài lỗi hay quay lại của cả trang. Chạy: node tools/test.js -> "OK", mã thoát 0. */
var fs = require('fs'), path = require('path'), cp = require('child_process'), ROOT = path.join(__dirname, '..'), hong = 0;
function loi(m) { hong++; console.log('✗ ' + m); }
function quet(dir, duoi) { return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).reduce(function (a, f) { var p = dir ? dir + '/' + f.name : f.name; return a.concat(f.isDirectory() ? quet(p, duoi) : duoi.test(f.name) ? [p] : []); }, []); }
var html = fs.readdirSync(ROOT).filter(function (f) { return /\.html$/.test(f); }), ma = html.concat(quet('js', /\.js$/), quet('css', /\.css$/));

// Trang không tự cuộn: không bật cuộn mượt ở bất cứ đâu
ma.forEach(function (f) { var s = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''); if (/scroll-behavior\s*:\s*smooth|behavior\s*:\s*['"]smooth/.test(s)) loi(f + ': có cuộn mượt'); });
// Cách vẽ thống nhất: không quay lại khung đen, bóng cứng, font và biến màu cũ; trang nào cũng có nút đèn
html.concat(quet('css', /\.css$/), quet('js', /\.js$/)).forEach(function (f) { var s = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''), m = /Silkscreen|Be Vietnam Pro|--(?:burg|pink)-\d+|box-shadow:\s*\d+px \d+px 0 /.exec(s); if (m) loi(f + ': còn kiểu vẽ cũ "' + m[0] + '"'); });
html.forEach(function (f) { var s = fs.readFileSync(path.join(ROOT, f), 'utf8'); if (/js\/gate\.js/.test(s) && !/js\/den\.js[\s\S]*css\/style\.css/.test(s)) loi(f + ': thiếu js/den.js trước css'); });
// Quái: môn nào cũng có một con, lưới đủ 16 x 16, ô nào cũng có màu, có mắt
(function () {
  var vm = require('vm'), c = {}; c.window = c; vm.createContext(c); ['js/chung/hinh.js', 'js/chung/ds.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), c); });
  c.MON.ds.forEach(function (d) { if (!c.Hinh.Q[d.id]) loi('môn ' + d.id + ' chưa có quái trong js/chung/hinh.js'); });
  Object.keys(c.Hinh.Q).forEach(function (id) { var q = c.Hinh.Q[id]; if (q.r.length !== 16 || q.r.some(function (r) { return r.length !== 16; })) loi('quái ' + id + ' không phải lưới 16 x 16'); q.r.join('').replace(/[.EM]/g, '').split('').some(function (k) { return !q.c[k] && !loi('quái ' + id + ' thiếu màu ' + k); }); if (!/E/.test(q.r.join(''))) loi('quái ' + id + ' không có mắt'); });
})();
// Liên kết và file trong trang phải có thật
html.forEach(function (f) {
  var s = fs.readFileSync(path.join(ROOT, f), 'utf8');
  (s.match(/(?:href|src)="(?!https?:|#|data:|mailto:)[^"]+"/g) || []).forEach(function (h) { var t = h.replace(/^\w+="|"$/g, '').split(/[?#]/)[0]; if (t && !fs.existsSync(path.join(ROOT, decodeURIComponent(t)))) loi(f + ' trỏ tới ' + t + ' không có'); });
});
quet('js', /\.js$/).forEach(function (f) { (fs.readFileSync(path.join(ROOT, f), 'utf8').match(/['"=(]([a-z0-9-]+\.html)(?=['"?#)])/g) || []).forEach(function (h) { var t = h.slice(1); if (!fs.existsSync(path.join(ROOT, t))) loi(f + ' trỏ tới ' + t + ' không có'); }); });

var bo = fs.readdirSync(__dirname).filter(function (f) { return /^test-.+\.js$/.test(f); });
Promise.all(bo.map(function (f) {
  return new Promise(function (xong) { cp.execFile(process.execPath, [path.join(__dirname, f)], { maxBuffer: 1e7 }, function (e, ra, er) { if (e) loi(f + '\n' + (er || ra).split('\n').filter(function (l) { return /Error|LỖI|  - /.test(l); }).slice(0, 5).join('\n')); else console.log('✓ ' + f + ' · ' + ra.trim().split('\n').pop().slice(0, 90)); xong(); }); });
})).then(function () { console.log(hong ? 'HỎNG ' + hong + ' chỗ' : 'OK'); process.exit(hong ? 1 : 0); });
