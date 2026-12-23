'use strict';
/* Kiểm thử luật các trò chơi và dữ liệu thẻ (js/choi). Chạy: node tools/test-choi.js -> "OK", mã thoát 0. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..');
function may(id) {
  var kho = {}, c = { console: console, Promise: Promise }; c.window = c; c.localStorage = { getItem: function (k) { return k in kho ? kho[k] : null; }, setItem: function (k, v) { kho[k] = String(v); } }; c.Khung = { esc: String };
  vm.createContext(c); c.nap = function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), c, { filename: f }); };
  ['js/engine.js', 'js/render.js', 'js/chung/ds.js', 'js/chung/kho.js', 'js/chung/luu.js', 'js/choi/tu-anh.js', 'js/choi/the.js', 'js/choi/luat.js'].forEach(c.nap);
  if (id) { var d = c.MON.lay(id); d.file.concat('js/mon/' + id + '.js', d.choi || []).forEach(c.nap); c.m = c.Kho.mon(id); if (c.m.napHet) c.m.napHet(c.nap); if (id === 'hoa') c.THE.hoa.cap = c.LuatChoi.capHoa(c.SanQuai); }
  return c;
}
var c = may(), L = c.LuatChoi;

// ---------- Leo tháp ----------
var s = { tang: 0, canh: 3 }; s = L.leo(s, false); assert(s.tang === 0 && s.canh === 2); s = L.leo(s, false, true); assert.strictEqual(s.canh, 2, 'có khiên thì không rụng');
for (var i = 0; i < 5; i++) s = L.leo(s, true); assert(s.tang === 5 && s.canh === 3 && s.nghi); for (i = 0; i < 5; i++) s = L.leo(s, true); assert.strictEqual(s.canh, 3, 'không quá 3 cánh');
assert.strictEqual(L.bac({ de: 'de21', so: 18 }), 3); assert.strictEqual(L.bac({ de: 'ly3', so: 1 }), 1); assert.strictEqual(L.bac({ de: 'dc', so: 18 }), 0); assert.strictEqual(L.bac({}), 0);

// ---------- Phá két ----------
function go(x) { return x.split('').reduce(function (a, k) { return L.phim(a, k); }, ''); }
assert.strictEqual(go('12,5'), '12,5'); assert.strictEqual(go('1,2,5'), '1,25'); assert.strictEqual(go(',5'), '5'); assert.strictEqual(go('1234567'), '123456'); assert.strictEqual(L.phim('0,46', '-'), '–0,46'); assert.strictEqual(L.phim('–0,46', '-'), '0,46'); assert.strictEqual(L.phim('12', 'xoa'), '1');
assert(L.moDuoc({ answer: -0.46, tol: 0.005 }, '–0,46')); assert(!L.moDuoc({ answer: 5 }, '')); assert.strictEqual(L.lech({ answer: 5 }, '3'), 'lớn hơn'); assert.strictEqual(L.lech({ answer: 5 }, '7'), 'nhỏ hơn');
var nam = L.namNao(c.THE.su); assert(nam.length >= 20); nam.forEach(function (q) { assert(/^(19|20)\d\d$/.test(String(q.answer)) && q.explain.indexOf(String(q.answer)) > 0, q.text); });

// ---------- Dòng thời gian ----------
assert.strictEqual(L.cho([['a', 1], ['b', 5]], ['c', 3]), 1); assert.strictEqual(L.cho([['a', 1], ['b', 5]], ['c', 9]), 2); assert.strictEqual(L.cho([['a', 1]], ['c', 0]), 0);

// ---------- Dữ liệu thẻ ----------
Object.keys(c.THE).forEach(function (id) {
  (c.THE[id].cap || []).forEach(function (b) {
    assert(b.ten && b.ds.length >= 3, id + ': ' + b.ten); assert.strictEqual(new Set(b.ds.map(function (p) { return p[1]; })).size, b.ds.length, id + ' / ' + b.ten + ': vế phải trùng nhau'); assert.strictEqual(new Set(b.ds.map(function (p) { return p[0]; })).size, b.ds.length, id + ' / ' + b.ten);
    b.ds.forEach(function (p) { assert(p.length === 2 && p[0] && p[1] && p[0].length <= 70 && p[1].length <= 60, id + ': ' + p); });
  });
  (c.THE[id].thang || []).forEach(function (t) {
    assert(t.ten && t.tu && t.den && t.hoi && t.ds.length >= 6, id); assert.strictEqual(new Set(t.ds.map(function (x) { return x[1]; })).size, t.ds.length, id + ' / ' + t.ten + ': hai thẻ cùng giá trị');
    t.ds.forEach(function (x, k) { assert(typeof x[1] === 'number' && x[0] && x[2], id + ': ' + x); if (k) assert(x[1] > t.ds[k - 1][1], id + ' / ' + t.ten + ': "' + x[0] + '" sai thứ tự'); });
    for (var sd = 1; sd < 20; sd++) { var v = L.rutThe(t, c.Chem.makeRng(sd), 7); assert(v.dat.length === 1 && v.con.length === Math.min(7, t.ds.length - 1)); v.con.forEach(function (x) { v.dat.splice(L.cho(v.dat, x), 0, x); }); assert.strictEqual(v.dat.map(function (x) { return x[1]; }).join(), v.dat.map(function (x) { return x[1]; }).sort(function (a, b) { return a - b; }).join()); }
  });
});
// Số trên thẻ tự tính lại được
c.THE.ly.thang[0].ds.forEach(function (x) { var so = function (t) { return parseFloat(t.replace('–', '-').replace(',', '.')); }, K = /K$/.test(x[0]) ? so(x[0]) : so(x[0]) + 273, K2 = /K$/.test(x[2]) ? so(x[2]) : so(x[2]) + 273; assert.strictEqual(K, x[1], x[0]); assert.strictEqual(K2, x[1], x[2]); });
c.THE.ly.thang[1].ds.forEach(function (x) { var t = x[0], v = parseFloat(t.replace(',', '.')), p = /MPa/.test(t) ? v * 1e6 : /kPa/.test(t) ? v * 1e3 : /atm/.test(t) ? v * 1.013e5 : v * Math.pow(10, +/\^\{(\d)\}/.exec(t)[1]); assert(Math.abs(p - x[1] * 1e5) < 200, t + ' = ' + p); });
c.THE.su.thang.concat(c.THE.gdqp.thang).forEach(function (t) { t.ds.forEach(function (x) { var so = x[2].split('/').map(Number), y = Math.floor(x[1] / 10000), m = Math.floor(x[1] / 100) % 100, d = x[1] % 100; assert.strictEqual(so[so.length - 1], y, x[0]); if (so.length > 1) assert.strictEqual(so[so.length - 2], m, x[0]); if (so.length > 2) assert.strictEqual(so[0], d, x[0]); }); });
c.THE.dia.thang[0].ds.forEach(function (x) { var m = /^(\d+)°(\d+)’B$/.exec(x[2]); assert(Math.abs(+m[1] + m[2] / 60 - x[1]) < 0.02, x[0]); });
// 81 từ tiếng Anh phải khớp trang ôn nhanh
assert.strictEqual(JSON.stringify(c.TU_ANH), JSON.stringify(require('./lay-tu-anh.js')()), 'js/choi/tu-anh.js cũ rồi, chạy node tools/lay-tu-anh.js');

// ---------- Từng môn: trò nào chơi được thì phải đủ câu ----------
var bang = [];
c.MON.ds.forEach(function (d) {
  var x = may(d.id), m = x.m, K = x.Kho, R = x.Render, LC = x.LuatChoi, the = x.THE[d.id] || {}, r = x.Chem.makeRng(7), mcq = K.loc(m, 'mcq', ''), dong = [m.ten];
  assert(mcq.length >= 20, m.ten);
  for (var k = 0; k < 60; k++) { // nhận định rút từ câu trắc nghiệm: nhãn đúng/sai phải khớp đáp án
    var q = K.dung1(m, r.pick(mcq).id, { seed: k, kieu: 'choi' }), nd = LC.nhanDinh(q, r); assert.strictEqual(nd.items[0].a, nd.items[0].t === q.options[q.correct], q.id);
    if (nd.items[0].a === false) assert(nd.items[0].explain.indexOf('Đáp án là:') === 0); assert(!/undefined|NaN/.test(R.questionHTML(nd, 0, [true], 'checked')));
  }
  dong.push('trắc nghiệm ' + mcq.length, 'đúng/sai ' + K.loc(m, 'tf', '').length);
  if (m.khung.short) K.loc(m, 'short', '').forEach(function (y) { var q2 = K.dung1(m, y.id, { seed: 3, kieu: 'choi' }), s2 = x.Chem.fmt(q2.answer, 4).replace('-', '–'), go2 = s2.split('').reduce(function (a, ch) { return LC.phim(a, ch === '–' ? '-' : ch); }, ''); assert(LC.moDuoc(q2, go2), y.id + ': đáp số ' + s2 + ' không bấm được trên két (bấm ra ' + go2 + ')'); });
  var bo = the.cap && the.cap.length ? the.cap : [{ ten: '', ds: LC.capMcq(mcq) }]; if (the.cap || m.nap) for (k = 1; k < 30; k++) { var ba = LC.baDot(bo, x.Chem.makeRng(k), ''); assert.strictEqual(ba.length, 3, m.ten + ': ghép đôi chỉ được ' + ba.length + ' đợt'); ba.forEach(function (b) { assert(b.ds.length >= 3 && b.ds.length <= 5 && new Set(b.ds.map(function (p) { return p[1]; })).size === b.ds.length); }); }
  if (m.nap) m.chuong.forEach(function (ch) { assert(LC.capMcq(K.loc(m, 'mcq', 'c:' + ch.id)).length >= 9, ch.ten + ' thiếu cặp: ' + LC.capMcq(K.loc(m, 'mcq', 'c:' + ch.id)).length); });
  var ngan = mcq.filter(LC.cauNgan).length; assert(ngan >= 11, m.ten + ': chỉ có ' + ngan + ' câu ngắn cho Đấu đôi'); dong.push('câu ngắn ' + ngan); bang.push(dong.join(', '));
});
console.log(bang.join('\n')); console.log('OK');
