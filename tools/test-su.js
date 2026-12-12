'use strict';
/* Kiểm thử dữ liệu Lịch sử 12 (js/su/data.js). Chạy: node tools/test-su.js -> "OK", mã thoát 0. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..'), ctx = {};
ctx.window = ctx; vm.createContext(ctx);
['js/engine.js', 'js/render.js', 'js/su/data.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); });
var D = ctx.SU12, R = ctx.Render;
// Đáp án của trường, chép lại từ bảng cuối đề cương
var KEY = 'BABCDAADCB' + 'ADCCAACDAA' + 'ABBCDBCDAB' + 'DAACAADBDA' + 'ACAADAAB';
var TF = ['SDSS', 'DSSS', 'DSDD', 'DSDS', 'DSDS', 'DSDS', 'DSSS', 'SDSS'];
assert.strictEqual(D.bank.map(function (q) { return 'ABCD'[q.answer]; }).join(''), KEY);
assert.strictEqual(D.tf.map(function (q) { return q.items.map(function (x) { return x.a ? 'D' : 'S'; }).join(''); }).join(), TF.join());
D.bank.forEach(function (q, i) {
  assert.strictEqual(q.n, i + 1);
  assert.strictEqual(new Set(q.options).size, 4, 'câu ' + q.n);
  assert(q.text.length > 15 && q.explain && /^cd[1-5]$/.test(q.cd), 'câu ' + q.n);
});
D.tf.forEach(function (q) {
  assert.strictEqual(q.items.length, 4); q.items.forEach(function (x) { assert(x.t && x.explain); });
  q.type = 'tf'; assert(!/undefined|<sub>/.test(R.questionHTML(q, 0, undefined, 'checked')), 'đúng/sai ' + q.n);
});
console.log('OK: ' + D.bank.length + ' trắc nghiệm, ' + D.tf.length + ' đúng/sai, khớp đáp án đề cương.');
