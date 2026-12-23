'use strict';
/* Vẽ hai biểu đồ mẫu cho phần Địa của Quiz Quỳnh Anh: img/qa/ket-hop.svg và img/qa/cot-ghep.svg. Chạy: node tools/ve-hinh-qa.js */
var fs = require('fs'), path = require('path'), DIR = path.join(__dirname, '..', 'img', 'qa');
var NAM = [1980, 1990, 2000, 2010, 2024], DAN = [10.1, 12.9, 18.7, 26.5, 39], TL = [19.2, 19.5, 24.1, 30.4, 38.5];
var T = 50, D = 300, L = 62, R = 578, DO = '#9b1c40', XANH = '#1f5f8b';
function vn(x) { return x.toFixed(1).replace('.', ','); }
function y(v) { return D - (D - T) * v / 50; } // hai trục cùng chia 0 – 50
function chu(x, yy, s, o) { return '<text x="' + x + '" y="' + yy + '" ' + (o || 'text-anchor="middle"') + '>' + s + '</text>'; }
function khung(than, chuGiai) {
  var h = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 370" width="640" height="370" font-family="Arial, sans-serif" font-size="15" fill="#222"><rect width="640" height="370" fill="#fff"/>';
  for (var v = 0; v <= 50; v += 10) h += '<path d="M' + L + ' ' + y(v) + 'H' + R + '" stroke="' + (v ? '#ddd' : '#222') + '"/>' + chu(L - 8, y(v) + 5, v, 'text-anchor="end"') + chu(R + 8, y(v) + 5, v, 'text-anchor="start"');
  h += '<path d="M' + L + ' ' + (T - 12) + 'V' + D + 'M' + R + ' ' + (T - 12) + 'V' + D + '" stroke="#222" fill="none"/>' + chu(8, 24, 'Triệu người', 'text-anchor="start"') + chu(632, 24, '%', 'text-anchor="end"') + chu(R + 30, D + 22, 'Năm');
  return h + than + chuGiai + '</svg>\n';
}
function cot(x, w, v, mau) { return '<rect x="' + (x - w / 2) + '" y="' + y(v) + '" width="' + w + '" height="' + (D - y(v)) + '" fill="' + mau + '"/>'; }
var CG = '<rect x="150" y="341" width="22" height="14" fill="' + DO + '"/>' + chu(180, 353, 'Số dân thành thị', 'text-anchor="start"');
// Kết hợp: khoảng cách năm đúng tỉ lệ. Số của cột nằm trong cột, số của đường nằm trên điểm
var X = NAM.map(function (n) { return L + 50 + (n - 1980) / 44 * (R - L - 100); }), a = '';
NAM.forEach(function (n, i) { a += cot(X[i], 46, DAN[i], DO) + '<text x="' + X[i] + '" y="' + (D - 10) + '" text-anchor="middle" fill="#fff" font-weight="700">' + vn(DAN[i]) + '</text>' + chu(X[i], D + 22, n); });
a += '<polyline points="' + X.map(function (x, i) { return x + ',' + y(TL[i]); }).join(' ') + '" fill="none" stroke="#fff" stroke-width="6"/><polyline points="' + X.map(function (x, i) { return x + ',' + y(TL[i]); }).join(' ') + '" fill="none" stroke="' + XANH + '" stroke-width="3"/>';
X.forEach(function (x, i) { a += '<circle cx="' + x + '" cy="' + y(TL[i]) + '" r="5.5" fill="' + XANH + '" stroke="#fff" stroke-width="2"/><text x="' + x + '" y="' + (Math.min(y(TL[i]), y(DAN[i])) - 12) + '" text-anchor="middle" fill="' + XANH + '" font-weight="700">' + vn(TL[i]) + '</text>'; });
fs.mkdirSync(DIR, { recursive: true });
fs.writeFileSync(path.join(DIR, 'ket-hop.svg'), khung(a, CG + '<path d="M340 348h30" stroke="' + XANH + '" stroke-width="3"/><circle cx="355" cy="348" r="5" fill="' + XANH + '"/>' + chu(378, 353, 'Tỉ lệ dân thành thị', 'text-anchor="start"')));
var b = ''; [[200, 0], [440, 4]].forEach(function (p) {
  var i = p[1]; b += cot(p[0] - 32, 60, DAN[i], DO) + cot(p[0] + 32, 60, TL[i], XANH) + chu(p[0] - 32, y(DAN[i]) - 8, vn(DAN[i])) + chu(p[0] + 32, y(TL[i]) - 8, vn(TL[i])) + chu(p[0], D + 22, NAM[i]);
});
fs.writeFileSync(path.join(DIR, 'cot-ghep.svg'), khung(b, CG + '<rect x="345" y="341" width="22" height="14" fill="' + XANH + '"/>' + chu(375, 353, 'Tỉ lệ dân thành thị', 'text-anchor="start"')));
console.log('OK: 2 hình');
