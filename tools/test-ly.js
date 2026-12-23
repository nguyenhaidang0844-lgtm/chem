'use strict';
/* Kiểm thử đề Vật lý 12 (không cần trình duyệt): nạp engine + js/ly/exams/*.js trong vm,
   dựng từng đề bằng Chem.build(id, seed), kiểm tra 28 câu, đáp án hợp lệ, hiển thị không còn ký hiệu thô.
   Chạy: node tools/test-ly.js   -> dòng cuối "OK", mã thoát 0. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..');
var ctx = { console: console };
ctx.window = ctx;
vm.createContext(ctx);
function load(rel) { vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel }); }
load('js/engine.js');
var dir = path.join(ROOT, 'js', 'ly', 'exams');
load('js/ly/exams/meta.js');
var files = fs.readdirSync(dir).filter(function (f) { return /^ly\d+\.js$/.test(f); })
  .sort(function (a, b) { return parseInt(a.slice(2), 10) - parseInt(b.slice(2), 10); });
files.forEach(function (f) { load('js/ly/exams/' + f); });
load('js/render.js');

var C = ctx.Chem, R = ctx.Render, list = C.Exams.list();
assert(list.length > 0, 'không có đề nào');
assert.strictEqual(list.length, files.length, 'số define (' + list.length + ') khác số file lyN.js (' + files.length + ')');
var w = {}; w.window = w; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/chung/ds.js'), 'utf8'), w); var nap = w.MON.lay('ly').file;
var bad = 0;
function fail(m) { bad++; console.log('  - ' + m); }

list.forEach(function (m) {
  var n = parseInt(m.id.replace('ly', ''), 10), msg0 = bad;
  if (nap.indexOf('js/ly/exams/' + m.id + '.js') < 0) fail('js/chung/ds.js chưa nạp ' + m.id + '.js');
  if (m.docx && !fs.existsSync(path.join(ROOT, m.docx))) fail('thiếu file Word ' + m.docx);
  [1, 7, 123456].forEach(function (seed) {
    var qs = C.build(m.id, seed), cnt = { mcq: 0, tf: 0, short: 0 };
    if (qs.length !== 28) fail(m.id + ' seed ' + seed + ': ' + qs.length + ' câu (cần 28)');
    qs.forEach(function (q, i) {
      cnt[q.type]++;
      var at = m.id + ' câu ' + (i + 1) + ': ';
      if (q.type === 'mcq') {
        if (q.options.length !== 4) fail(at + 'cần 4 phương án');
        if (!(q.correct >= 0 && q.correct <= 3)) fail(at + 'correct không hợp lệ');
        if (new Set(q.options).size !== 4) fail(at + 'phương án trùng');
      } else if (q.type === 'tf') {
        if (q.items.length !== 4) fail(at + 'cần 4 ý');
        if (q.items.some(function (x) { return typeof x.a !== 'boolean'; })) fail(at + 'a không phải boolean');
        if (q.items.every(function (x) { return x.a === q.items[0].a; })) fail(at + '4 ý cùng đáp án');
      } else {
        if (typeof q.answer !== 'number' || !isFinite(q.answer)) fail(at + 'answer không phải số');
        if (!(q.tol > 0)) fail(at + 'thiếu tol');
        if (C.scoreQuestion(q, C.fmt(q.answer, 4)) !== 0.25) fail(at + 'nhập đúng đáp án vẫn không được điểm');
      }
      var h = R.questionHTML(q, i, undefined, 'checked');
      if (/\^\{|_\{/.test(h)) fail(at + 'còn ký hiệu ^{ _{ chưa định dạng');
      if (q.type !== 'short' && !/class="explain"/.test(h)) fail(at + 'thiếu lời giải');
    });
    if (cnt.mcq !== 18 || cnt.tf !== 4 || cnt.short !== 6) fail(m.id + ': phân bố ' + JSON.stringify(cnt) + ' (cần 18/4/6)');
    if (seed === 1) {
      // chấm thử: đáp án đúng hết => 10 điểm
      var ans = {};
      qs.forEach(function (q, i) { ans[i] = q.type === 'mcq' ? q.correct : q.type === 'tf' ? q.items.map(function (x) { return x.a; }) : C.fmt(q.answer, 4); });
      var sc = C.scoreExam(qs, ans).total;
      if (Math.abs(sc - 10) > 1e-9) fail(m.id + ': làm đúng hết nhưng được ' + sc + ' điểm');
    }
  });
  // đề không bị cắt/xáo thứ tự câu: thứ tự câu giống kho gốc
  var raw = C.Exams.parts(m.id);
  var qs2 = C.build(m.id, 99);
  var texts = qs2.filter(function (q) { return q.type === 'mcq'; }).map(function (q) { return q.text; });
  if (JSON.stringify(texts) !== JSON.stringify(raw.mcq.map(function (q) { return q.text; }))) fail(m.id + ': thứ tự câu trắc nghiệm bị thay đổi');
  console.log((bad === msg0 ? '✓ ' : '✗ ') + m.id + ' · ' + m.title);
});
if (bad) { console.log('LỖI: ' + bad + ' vấn đề'); process.exit(1); }
console.log('OK: ' + list.length + ' đề × 3 seed, mỗi đề 28 câu (18/4/6).');
