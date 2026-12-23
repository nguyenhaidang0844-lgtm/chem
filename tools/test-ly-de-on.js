'use strict';
/* Kiểm thử 2 đề ôn Vật lý 12 (js/ly/de-on.js). Chạy: node tools/test-ly-de-on.js -> "OK", mã thoát 0.
   Kiểm tra cấu trúc 18/4/6, hình có đủ, và tính lại các đáp số từ số liệu của đề. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..'), ctx = { console: console }; ctx.window = ctx; vm.createContext(ctx);
['js/engine.js', 'js/ly/de-on.js', 'js/render.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); });
var C = ctx.Chem, R = ctx.Render;
assert.strictEqual(C.Exams.list().length, 2);
C.Exams.list().forEach(function (m) {
  [1, 7, 123456].forEach(function (seed) {
    var qs = C.build(m.id, seed), cnt = { mcq: 0, tf: 0, short: 0 }, ans = {};
    qs.forEach(function (q, i) {
      var at = m.id + ' câu ' + (i + 1) + ': '; cnt[q.type]++;
      if (q.type === 'mcq') { assert(q.options.length === 4 && new Set(q.options).size === 4 && q.correct >= 0, at + 'phương án'); ans[i] = q.correct; }
      else if (q.type === 'tf') { assert(q.items.length === 4 && q.items.every(function (x) { return typeof x.a === 'boolean' && x.explain; }), at + 'ý'); ans[i] = q.items.map(function (x) { return x.a; }); }
      else { assert(q.tol > 0 && q.explain, at + 'trả lời ngắn'); ans[i] = C.fmt(q.answer, 4); }
      if (q.img) assert(fs.existsSync(path.join(ROOT, q.img.src)), at + 'thiếu hình ' + q.img.src);
      assert(!/\^\{|_\{|undefined/.test(R.questionHTML(q, i, undefined, 'checked')), at + 'còn ký hiệu thô');
    });
    assert.deepStrictEqual(cnt, { mcq: 18, tf: 4, short: 6 });
    assert.strictEqual(C.scoreExam(qs, ans).total, 10);
  });
});
function near(a, b, tol, m) { assert(Math.abs(a - b) <= tol, m + ': đề ghi ' + b + ', tính ra ' + a); }
function S(id, i) { return C.Exams.parts(id).short[i - 1].answer; }
function opt(id, i) { var q = C.Exams.parts(id).mcq[i - 1]; return q.options[q.answer]; }
// Đề 2
near(0.4 * 4200 * 20 / (3.34e5 + 4200 * 15) * 1e3, S('do2', 1), 0.05, 'đề 2 câu 1');
var p2 = 1e5 + 6000 * 0.12 / 0.01, V2 = 2.4e-3 + 0.01 * 0.12;
near(1.5 * (p2 * V2 - 240) + (1e5 + p2) / 2 * 1.2e-3, S('do2', 2), 0.5, 'đề 2 câu 2');
near(20 * 760 / (760 - 1920 / 12) * 272 / 300, S('do2', 3), 0.5, 'đề 2 câu 3');
near(Math.sqrt(2100 / (600 / 25e4 + 1500 / 64e4)), S('do2', 4), 0.5, 'đề 2 câu 4');
near(0.089 * 1.05e5 / 101325 * 273 / 300 * 15.8, S('do2', 5), 0.005, 'đề 2 câu 5');
near((300 - 300 * 1.82e4 * 72 / (1.05e5 * 15.8)) / 6.5, S('do2', 6), 0.05, 'đề 2 câu 6');
near(1e23 * 2 * 3.3e-27 * 1000 * Math.sin(Math.PI / 6) / 1e-4, 3300, 1, 'đề 2 trắc nghiệm 17'); assert.strictEqual(opt('do2', 17), '3,3 × 10^{3} Pa.');
near((2 * 2100 * 35 - 0.5 * 4200 * 60) / 3.4e5, 0.062, 0.0005, 'đề 2 đúng/sai 2d');
var P0 = (30 * 100 - 18 * 150) / 50; near((18 + P0) * 150 / 0.0108, 3.33e5, 500, 'đề 2 đúng/sai 4c'); near(P0 * 300 / ((18 + P0) * 150 / 0.0108) * 1e3, 5.4, 0.01, 'đề 2 đúng/sai 4d');
// Đề 3
near(2.5 * 2e5 * 3e-3 / 1e3, S('do3', 1), 1e-9, 'đề 3 câu 1');
near(0.2 * 4200 * 6 / (16 * 360) * 100, S('do3', 2), 0.05, 'đề 3 câu 2');
var k = 1.01 * 280 / (0.65 * 300);
near(k, S('do3', 3), 0.005, 'đề 3 câu 3'); assert.strictEqual(Math.ceil(15 * k), S('do3', 4));
near(6 / 3 * 1000 * 10 / 1e3, S('do3', 5), 1e-9, 'đề 3 câu 5');
var best = 0, vb = 0; for (var v = 10; v <= 30; v += 0.01) if ((20 - v / 2) * v > best) { best = (20 - v / 2) * v; vb = v; }
near((5 + 20 - vb / 2) / 2 * (30 - vb) * 101.3 / 1e3, S('do3', 6), 0.01, 'đề 3 câu 6');
near((0.3 * 4200 * 35 - 0.06 * 3.34e5) / (0.36 * 4200), parseFloat(opt('do3', 13).replace(',', '.')), 0.05, 'đề 3 trắc nghiệm 13');
near(1.2 / (1 + 200 / 80e-4 / 1e5), parseFloat(opt('do3', 18).replace(',', '.')), 0.005, 'đề 3 trắc nghiệm 18');
near(300 * 60 / 48 - 273, 102, 1e-9, 'đề 3 đúng/sai 3c'); near((60 - 45 - 12) * 9.8, 29.4, 1e-9, 'đề 3 đúng/sai 3d');
// Không đưa thông tin riêng trong file gốc lên web
['vat-ly.html', 'js/ly/de-on.js'].forEach(function (f) { assert(!/0\d{9}|SĐT/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')), f + ' có số điện thoại'); });
assert(fs.readFileSync(path.join(ROOT, 'js/chung/ds.js'), 'utf8').indexOf('js/ly/de-on.js') > 0, 'js/chung/ds.js chưa nạp de-on.js');
// Mục Làm theo phần: câu nào cũng phải biết thuộc chương nào
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/ly/exams/meta.js'), 'utf8'), ctx);
for (var no = 1; no <= 20; no++) vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/ly/exams/ly' + no + '.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/ly/dc-data.js'), 'utf8'), ctx);
var co = function (q) { assert(q.ch === 1 || q.ch === 2, 'thiếu chương: ' + q.text.slice(0, 60)); };
C.Exams.list().forEach(function (m) { ['mcq', 'tf', 'short'].forEach(function (k) { C.Exams.parts(m.id)[k].forEach(co); }); });
['mcq', 'tf', 'short'].forEach(function (k) { ctx.LY12DC[k].forEach(co); });
assert.strictEqual(C.Exams.list().filter(function (m) { return m.docx; }).length, 20, 'thiếu nút tải Word');
var key = function (id) { return C.Exams.parts(id).mcq.map(function (q) { return 'ABCD'[q.answer]; }).join('') + ' | ' + C.Exams.parts(id).tf.map(function (q) { return q.items.map(function (x) { return x.a ? 'Đ' : 'S'; }).join(''); }).join(' '); };
console.log('Đề 2: ' + key('do2') + '\nĐề 3: ' + key('do3') + '\nOK: 2 đề, mỗi đề 28 câu, đáp số tính lại khớp.');
