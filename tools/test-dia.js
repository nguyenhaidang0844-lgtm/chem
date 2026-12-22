'use strict';
/* Kiểm thử đề cương Địa lí 12 (js/dia/data.js). Chạy: node tools/test-dia.js -> "OK", mã thoát 0. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..'), ctx = {};
ctx.window = ctx; vm.createContext(ctx);
['js/engine.js', 'js/render.js', 'js/dia/data.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); });
var D = ctx.DIA12, R = ctx.Render, C = ctx.Chem;
// Đáp án của trường (phương án gạch chân trong đề cương), mỗi dòng 18 câu
var KEY = 'CADBACCABAAADAAAAC' + 'BBBBBCBACAABCAAACA' + 'ADBCDAACBABCAADADA';
var TF = ['DSSD', 'SDDS', 'DDDS', 'DDSD', 'DSSD', 'DSDS', 'SDDD', 'DSSD', 'DSDD'];
// Tính lại từ số liệu trong đề: [giá trị, số chữ số thập phân]
var SHORT = [[200 * 1.852, 0], [(14874.3 - 10133.9) / 14874.3 * 100, 1], [101.3 * 13.49 / 1000, 2], [101.3 * 0.615, 1], [11511867.2 / 101.3 / 1000 - 8487475.6 / 98.5 / 1000, 1], [5.82 / 9.66 * 100, 1],
  [12 * 1.852, 1], [0.6 / 14.3 * 100, 1], [52.9 / 101.3 * 100, 1], [101.3 * 0.23, 1], [(11511867.2 / 101.3) / (8487475.6 / 98.5) * 100 - 100, 1], [9.66 * 0.398, 1],
  [(1570.7 + 1453.5 + 1423.5 + 1341.1) / 4, 0], [(148743 - 133900) / 331000 * 100, 1], [(13.49 - 5.64) / 10, 2], [62.3 / 101.3 * 100, 1], [4318248.8 / 904775 * 100 - 4875107.5 / 1113126 * 100, 1], [(3642.9 - 2220) / 2220 * 100, 1]];
assert.strictEqual(D.mcq.map(function (q) { return 'ABCD'[q.answer]; }).join(''), KEY);
assert.strictEqual(D.tf.map(function (q) { return q.items.map(function (x) { return x.a ? 'D' : 'S'; }).join(''); }).join(), TF.join());
assert.strictEqual(D.short.length, 18);
function clean(q, name) {
  (q.tables || []).forEach(function (t) { t.rows.forEach(function (r) { assert.strictEqual(r.length, t.head.length, name); }); });
  assert(!/undefined|<sub>|<sup>|\{U|ROW /.test(R.questionHTML(q, 0, undefined, 'checked')), name);
}
D.mcq.forEach(function (q, i) {
  var name = 'câu ' + q.n;
  assert.strictEqual(q.n, i + 1); assert.strictEqual(new Set(q.options).size, 4, name);
  assert(q.explain && /^cd[1-5]$/.test(q.cd), name);
  assert(!C.nhacChuCai(q.explain), name + ': giải thích nhắc chữ cái phương án, trong khi phương án bị xáo');
  clean({ type: 'mcq', text: q.text, tables: q.tables, options: q.options, correct: q.answer, explain: q.explain }, name);
});
D.tf.forEach(function (q, i) {
  assert.strictEqual(q.n, i + 1); assert.strictEqual(q.items.length, 4);
  q.items.forEach(function (x) { assert(x.t && x.explain); });
  clean({ type: 'tf', text: q.text, tables: q.tables, items: q.items }, 'đúng/sai ' + q.n);
});
D.short.forEach(function (q, i) {
  var name = 'TLN ' + q.n, p = Math.pow(10, SHORT[i][1]);
  assert.strictEqual(q.n, i + 1); assert(q.explain && q.unit, name);
  assert.strictEqual(Math.round((SHORT[i][0] + 1e-9) * p) / p, q.answer, name);
  assert.strictEqual(C.scoreQuestion({ type: 'short', answer: q.answer, tol: 0.0051 }, C.fmt(q.answer, 4)), 0.25, name);
  clean({ type: 'short', text: q.text, tables: q.tables, answer: q.answer, unit: q.unit, explain: q.explain }, name);
});
console.log('OK: ' + D.mcq.length + ' trắc nghiệm, ' + D.tf.length + ' đúng/sai, ' + D.short.length + ' trả lời ngắn, khớp đáp án đề cương.');
