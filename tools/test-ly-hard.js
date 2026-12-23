'use strict';
/* Kiểm thử đề hardcore tự trộn của Vật lý 12 (vat-ly.html#hardcore). Chạy: node tools/test-ly-hard.js -> "OK", mã thoát 0. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..');
var el = { innerHTML: '', addEventListener: function () {} };
var ctx = { console: console, location: { hash: '' }, localStorage: { getItem: function () { return null; }, setItem: function () {} }, scrollTo: function () {}, addEventListener: function () {},
  document: { querySelector: function (s) { return s === '#app' ? el : null; }, addEventListener: function () {} }, Backend: { enabled: false } };
ctx.window = ctx; vm.createContext(ctx);
var html = fs.readFileSync(path.join(ROOT, 'vat-ly.html'), 'utf8');
html.match(/src="js\/[^"]+"/g).map(function (s) { return s.slice(5, -1); }).filter(function (f) { return !/firebase|backend|gate/.test(f); })
  .forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); });
var C = ctx.Chem, H = ctx.LY12HARD, all = H.sources().map(function (x) { return x.id; });
function key(q) { return q.text + (q.options ? q.options.slice().sort().join() : '') + (q.items ? q.items.map(function (x) { return x.t; }).sort().join() : ''); }
// đáp án gốc theo nội dung câu
var goc = {};
all.forEach(function (id) {
  var p = id === 'dc' ? ctx.LY12DC : C.Exams.parts(id);
  p.mcq.forEach(function (q) { goc[key(q)] = q.options[q.answer]; });
  p.tf.forEach(function (q) { goc[key(q)] = q.items.map(function (x) { return x.t + x.a; }); });
  p.short.forEach(function (q) { goc[key(q)] = q.answer; });
});
assert.strictEqual(all.length, 23); assert.strictEqual(new Set(H.sources().map(function (x) { return x.label; })).size, 23, 'tên đề bị trùng');
[['ly1', 'ly2'], ['do2', 'do3', 'dc'], ['ly5', 'ly12', 'ly20', 'do3'], all].forEach(function (ids) {
  [28, 56, 0].forEach(function (n) {
    [1, 7, 123456].forEach(function (seed) {
      var qs = H.build(ids, n, seed), at = ids.join('+') + ' n=' + n + ': ', cnt = { mcq: 0, tf: 0, short: 0 }, ans = {}, src = {};
      qs.forEach(function (q, i) {
        cnt[q.type]++; src[q.src] = 1; var g = goc[key(q)];
        assert(g !== undefined, at + 'câu lạ');
        if (q.type === 'mcq') { assert.strictEqual(q.options[q.correct], g, at + 'lệch đáp án'); ans[i] = q.correct; }
        else if (q.type === 'tf') {
          var now = q.items.map(function (x) { return x.t + x.a; });
          assert.strictEqual(now.slice().sort().join('|'), g.slice().sort().join('|'), at + 'lệch đúng/sai');
          if (H.linked(q)) assert.strictEqual(now.join('|'), g.join('|'), at + 'ý nối nhau bị đảo');
          ans[i] = q.items.map(function (x) { return x.a; });
        } else { assert.strictEqual(q.answer, g); ans[i] = C.fmt(q.answer, 4); }
      });
      assert.strictEqual(new Set(qs.map(key)).size, qs.length, at + 'trùng câu');
      assert.strictEqual(qs.length, H.count(ids, n), at + 'số câu khác số báo trước');
      if (n === 28) assert.deepStrictEqual(cnt, { mcq: 18, tf: 4, short: 6 });
      if (n === 28 || !n) assert(Object.keys(src).length === ids.length, at + 'có đề không góp câu nào');
      assert(Math.abs(C.scoreExam(qs, ans).total - H.max(qs)) < 1e-9, at + 'làm đúng hết mà không đủ điểm');
      assert.strictEqual(JSON.stringify(H.build(ids, n, seed)), JSON.stringify(qs), at + 'cùng seed phải ra cùng đề');
    });
  });
  console.log('✓ ' + (ids === all ? 'cả 23 đề' : ids.join(' + ')) + ' · làm hết ' + H.count(ids, 0) + ' câu');
});
console.log('OK');
