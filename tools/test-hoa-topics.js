'use strict';
/* Kiểm thử mục nhỏ Hóa cuối kì I (js/exams/topics-ck1.js). Chạy: node tools/test-hoa-topics.js -> "OK", mã thoát 0. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..'), ctx = {};
ctx.window = ctx; vm.createContext(ctx);
['js/engine.js', 'js/render.js', 'js/chung/ds.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); });
ctx.MON.lay('hoa').file.forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); });
var C = ctx.Chem, T = C.Topics, DES = C.Exams.list().filter(function (e) { return e.section === T.section && !e.blend; }), K = { m: 'mcq', t: 'tf', s: 'short' };
// Mỗi câu của Phần 4 thuộc đúng một mục (hoặc nằm trong danh sách câu trùng)
var want = [], src = {};
DES.forEach(function (e) { Object.keys(K).forEach(function (k) { C.Exams.parts(e.id)[K[k]].forEach(function (q, i) { var c = e.id.slice(2) + k + (i + 1); want.push(c); src[c] = q; }); }); });
var got = T.skip.slice(); T.list.forEach(function (t) { if (!t.gom) got = got.concat(t.q); });
assert.strictEqual(got.slice().sort().join(' '), want.slice().sort().join(' '));
assert.strictEqual(new Set(T.list.map(function (t) { return t.id; })).size, T.list.length);
// Đáp án sau khi xáo vẫn trỏ đúng phương án gốc
T.list.forEach(function (t) {
  var key = {}; t.q.forEach(function (c) { var q = src[c]; key[q.explain + '|' + q.text] = q; });
  for (var seed = 1; seed <= 30; seed++) {
    var qs = C.buildCodes(t.q, seed); assert.strictEqual(qs.length, t.q.length);
    qs.forEach(function (q, i) {
      var o = key[q.explain + '|' + q.text]; assert(o, t.id);
      if (q.type === 'mcq') { assert.strictEqual(q.options[q.correct], o.options[o.answer]); if (o.fixed) assert.strictEqual(q.options.join(), o.options.join()); }
      assert(!/undefined|NaN/.test(ctx.Render.questionHTML(q, i, undefined, 'checked')), t.id + ': ' + q.text);
    });
  }
});
// Lời giải nhắc "A sai…" thì phương án phải giữ nguyên thứ tự (mọi đề)
var giu = 0;
C.Exams.list().filter(function (e) { return !e.blend; }).forEach(function (e) {
  var goc = C.Exams.parts(e.id).mcq;
  C.build(e.id, 7).filter(function (q) { return q.type === 'mcq'; }).forEach(function (q, i) {
    if (typeof goc[i] === 'function' || !C.nhacChuCai(q.explain)) return;
    giu++; assert.strictEqual(q.options.join('|'), goc[i].options.join('|'), e.id + ' câu ' + (i + 1));
  });
});
assert(giu > 40);
console.log('OK: ' + T.list.filter(function (t) { return !t.gom; }).map(function (t) { return t.id + ' ' + t.q.length; }).join(', ') + '; ' + T.list.filter(function (t) { return t.gom; }).map(function (t) { return t.id + ' ' + t.q.length; }).join(', '));
