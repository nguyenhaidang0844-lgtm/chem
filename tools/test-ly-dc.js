'use strict';
/* Kiểm thử đề cương Vật lý 12 (js/ly/dc-data.js). Chạy: node tools/test-ly-dc.js -> "OK", mã thoát 0. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..'), ctx = {};
ctx.window = ctx; vm.createContext(ctx);
['js/engine.js', 'js/render.js', 'js/ly/dc-data.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); });
var D = ctx.LY12DC, R = ctx.Render, C = ctx.Chem;
// Đáp án của trường, chép lại từ "Đáp án ôn tập HKI VL 12 Thường.pdf"
var KEY = 'BCCDBAABDC' + 'DADCABDCAC' + 'ABADCBADBA';
var TF = ['DSDS', 'SSDD', 'DSDS', 'SDDS', 'DSDD', 'DSSD', 'SDDS'];
var SHORT = [4000, 3.33, 270, 468, 800, 23.7, 24, 1.54, 16.7, 6.84];
assert.strictEqual(D.mcq.map(function (q) { return 'ABCD'[q.answer]; }).join(''), KEY);
assert.strictEqual(D.tf.map(function (q) { return q.items.map(function (x) { return x.a ? 'D' : 'S'; }).join(''); }).join(), TF.join());
assert.strictEqual(D.short.map(function (q) { return q.answer; }).join(), SHORT.join());
D.mcq.forEach(function (q, i) {
  assert.strictEqual(q.n, i + 1);
  assert.strictEqual(new Set(q.options).size, 4, 'câu ' + q.n);
  assert(q.explain && (q.ch === 1 || q.ch === 2), 'câu ' + q.n);
  var h = R.questionHTML({ type: 'mcq', text: q.text, options: q.options, correct: q.answer, explain: q.explain }, 0, undefined, 'checked');
  assert(!/undefined|\^\{|_\{/.test(h), 'câu ' + q.n);
});
D.tf.forEach(function (q, i) {
  assert.strictEqual(q.n, i + 1); assert.strictEqual(q.items.length, 4);
  q.items.forEach(function (x) { assert(x.t && x.explain && typeof x.a === 'boolean'); });
  if (q.img) assert(fs.existsSync(path.join(ROOT, q.img.src)), 'thiếu ' + q.img.src);
  var h = R.questionHTML({ type: 'tf', text: q.text, items: q.items, img: q.img }, 0, undefined, 'checked');
  assert(!/undefined|\^\{|_\{/.test(h), 'đúng/sai ' + q.n);
});
D.short.forEach(function (q, i) {
  assert.strictEqual(q.n, i + 1); assert(q.explain);
  var s = { type: 'short', answer: q.answer, tol: 0.0051 };
  assert.strictEqual(C.scoreQuestion(s, C.fmt(q.answer, 4)), 0.25, 'TLN ' + q.n);
  var h = R.questionHTML({ type: 'short', text: q.text, answer: q.answer, unit: q.unit || '', explain: q.explain }, 0, undefined, 'checked');
  assert(!/undefined|\^\{|_\{/.test(h), 'TLN ' + q.n);
});
// Ma trận: đủ câu cho đề thử 8/10 TN, 3/1 Đ-S, 2/4 TLN
function n(l, c) { return l.filter(function (q) { return q.ch === c; }).length; }
assert(n(D.mcq, 1) >= 8 && n(D.mcq, 2) >= 10 && n(D.tf, 1) >= 3 && n(D.tf, 2) >= 1 && n(D.short, 1) >= 2 && n(D.short, 2) >= 4);
var html = fs.readFileSync(path.join(ROOT, 'vat-ly-de-cuong.html'), 'utf8');
assert(html.indexOf('js/ly/dc-data.js') > 0 && html.indexOf('js/ly/dc-app.js') > 0);
console.log('OK: ' + D.mcq.length + ' trắc nghiệm, ' + D.tf.length + ' đúng/sai, ' + D.short.length + ' trả lời ngắn, khớp đáp án của trường.');
