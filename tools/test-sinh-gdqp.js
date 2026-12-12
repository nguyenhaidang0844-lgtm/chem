'use strict';
/* Kiểm thử đề Sinh cuối kì (js/sinh/exams.js) và dữ liệu GDQP (js/gdqp/data.js), không cần trình duyệt.
   Chạy: node tools/test-sinh-gdqp.js -> "OK", mã thoát 0. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..'), ctx = { console: console };
ctx.window = ctx; vm.createContext(ctx);
['js/engine.js', 'js/render.js', 'js/sinh/exams.js', 'js/gdqp/data.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); });
var C = ctx.Chem, R = ctx.Render, D = ctx.GDQP;

assert.strictEqual(C.Exams.list().length, 2);
C.Exams.list().forEach(function (m) {
  [1, 7, 123456].forEach(function (seed) {
    var qs = C.build(m.id, seed), ans = {}, n = { mcq: 0, tf: 0, short: 0 };
    qs.forEach(function (q, i) {
      var at = m.id + ' câu ' + (i + 1);
      n[q.type]++;
      if (q.type === 'mcq') { assert.strictEqual(new Set(q.options).size, 4, at); assert(q.correct >= 0, at); assert(q.explain, at); ans[i] = q.correct; }
      else if (q.type === 'tf') { assert.strictEqual(q.items.length, 4, at); ans[i] = q.items.map(function (x) { assert(typeof x.a === 'boolean' && x.explain, at); return x.a; }); }
      else ans[i] = C.fmt(q.answer, 4);
      if (q.img) assert(fs.existsSync(path.join(ROOT, q.img.src)), at + ': thiếu ' + q.img.src);
      var h = R.questionHTML(q, i, ans[i], 'checked');
      assert(!/\^\{|_\{|undefined/.test(h), at + ': hiển thị lỗi');
      (q.tables || []).forEach(function (t) { t.rows.forEach(function (r) { assert.strictEqual(r.length, t.head.length, at + ': bảng lệch cột'); }); });
    });
    assert.deepStrictEqual(n, { mcq: 18, tf: 4, short: 6 }, m.id);
    assert.strictEqual(C.scoreExam(qs, ans).total, 10, m.id);
  });
});

assert.strictEqual(D.bank.length, 40);
[4, 5].forEach(function (b) { assert.strictEqual(D.bank.filter(function (q) { return q.bai === b; }).length, 20); });
D.bank.concat(D.lienhe).forEach(function (q) { assert.strictEqual(new Set(q.options).size, 4, q.text); assert(q.answer >= 0 && q.answer < 4 && q.explain, q.text); });
D.cloze.forEach(function (c) { assert((c.text.match(/\[\[[^\[\]]+\]\]/g) || []).length >= 3, c.title); });
console.log('OK: 2 đề Sinh, ' + D.bank.length + ' + ' + D.lienhe.length + ' câu GDQP, ' + D.cloze.length + ' đoạn điền từ.');
