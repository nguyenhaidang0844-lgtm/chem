'use strict';
/* Kiểm thử dữ liệu Quiz của Quỳnh Anh (js/qa/data.js). Chạy: node tools/test-qa.js */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ctx = {}; ctx.window = ctx; vm.createContext(ctx);
['js/engine.js', 'js/render.js', 'js/qa/data.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ctx, { filename: f }); });
var D = ctx.QA, seen = {}, src = {}, longest = 0;
D.bank.forEach(function (q) {
  assert(!seen[q.text], 'trùng: ' + q.text); seen[q.text] = 1;
  assert(D.sets[q.s] && q.explain && q.options.length === 4 && new Set(q.options).size === 4, q.text);
  String(q.src).split(', ').forEach(function (s) { src[s] = 1; });
  if (q.options.slice(1).every(function (o) { return o.length < q.options[0].length; })) longest++;
  var h = ctx.Render.questionHTML({ type: 'mcq', text: q.text, options: q.options, correct: 0, explain: q.explain }, 0, 0, 'checked');
  assert(!/undefined|<sub>|<sup>/.test(h), q.text);
});
for (var i = 1; i <= 48; i++) assert(src[i], 'thiếu câu ' + i + ' của đề cương');
for (i = 1; i <= 8; i++) assert(src['B' + i], 'thiếu tư liệu B' + i);


// ---------- Địa lí (js/qa/dia.js) ----------
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js/qa/dia.js'), 'utf8'), ctx, { filename: 'js/qa/dia.js' });
var A = ctx.QADIA, KEY = 'DDCDCBBACBADCBABBDBBAAABCDDCAAAABBADDCBC'; // bảng đáp án ở cuối file 12A12
assert.strictEqual(A.mcq.map(function (q) { return 'ABCD'[q.answer]; }).join(''), KEY, 'lệch đáp án file 12A12');
A.mcq.forEach(function (q, k) { assert.strictEqual(q.src, k + 1); });
A.mcq.concat(A.mcqThem).forEach(function (q) { assert(q.explain && q.options.length === 4 && new Set(q.options).size === 4, q.text); if (q.img) assert(fs.existsSync(path.join(__dirname, '..', q.img.src)), q.img.src); });
A.hinh.forEach(function (h) { assert(fs.existsSync(path.join(__dirname, '..', h.src)), h.src); });
A.tf.forEach(function (q) { assert(q.items.length === 4 && q.items.every(function (x) { return x.t && x.explain && typeof x.a === 'boolean'; }), q.text); });
// Tính lại từ số trong bảng: lấy đúng thứ tự các câu có số thật
function tron(x, n) { var p = Math.pow(10, n); return Math.round(x * p) / p; }
var that = A.short.filter(function (q) { return !q.goc; }).map(function (q) { return q.answer; });
assert.strictEqual(that.join(), [tron(39 / 101.3 * 100, 1), tron(26.5 / 87.1 * 100, 1), tron(101.3 * 0.385, 1), tron(12.9 / 19.5 * 100, 1), tron(28.9 / 10.1 * 100, 1),
  tron(5824.7 / 937 * 10, 1), tron(24156.4 / 3838.6 * 10, 1), tron(24156.4 / 3838.6, 2), tron((5824.7 + 24156.4) / (937 + 3838.6) * 10, 1)].join());
// Câu tự sinh số: học sinh tính lại từ đề phải ra đúng đáp án
A.short.filter(function (q) { return q.goc; }).forEach(function (q, k) {
  for (var s = 1; s <= 500; s++) {
    var c = q.goc(ctx.Chem.makeRng(s * 97)), n = c.text.match(/\d[\d ]*,\d/g).map(function (t) { return +t.replace(/ /g, '').replace(',', '.'); });
    var kq = [function () { return n[1] / n[0] * 100; }, function () { return n[0] / (n[0] + n[1]) * 100; }, function () { return n[1] / n[0] * 10; }, function () { return n[0] * n[1] / 10; }][k]();
    assert(n.length === 2 && Math.abs(kq - c.answer) < 0.0501, c.text + ' → ' + c.answer); assert(!/NaN|undefined/.test(c.text + c.explain));
  }
});
console.log('OK: Sử ' + D.bank.length + ' câu (đáp án đúng dài nhất ở ' + longest + ' câu); Địa ' + A.mcq.length + ' câu theo file 12A12, thêm ' + (A.mcqThem.length + A.tf.length + A.short.length) + ' câu dạng bài.');
// Trang nhớ câu sai theo nội dung câu nên không được có hai câu trùng nội dung; chữ của Địa không được bị hiểu thành công thức hóa
var khoa = D.bank.concat(A.mcq, A.mcqThem, A.tf, A.short).map(function (q) { return q.text; }).filter(Boolean); assert.strictEqual(new Set(khoa).size, khoa.length, 'trùng nội dung câu');
A.mcq.concat(A.mcqThem).forEach(function (q) { assert(!/<su[bp]>/.test(ctx.Render.questionHTML({ type: 'mcq', text: q.text, tables: q.tables, options: q.options, correct: q.answer, explain: q.explain }, 0, 0, 'checked')), q.text); });
A.tf.forEach(function (q) { assert(!/<su[bp]>/.test(ctx.Render.questionHTML({ type: 'tf', text: q.text, tables: q.tables, items: q.items }, 0, [], 'checked')), q.text); });
