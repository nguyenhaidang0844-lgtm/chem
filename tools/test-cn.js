'use strict';
/* Kiểm thử logic thuần của mục Công nghệ (không cần trình duyệt).
   Chạy: node tools/test-cn.js   -> phải in OK ở dòng cuối, mã thoát 0. */
var assert = require('assert');
var path = require('path');

var tests = [];
function test(name, fn) { tests.push([name, fn]); }
function fresh() {
  var CN = require(path.join(__dirname, '..', 'js', 'cn', 'cn-core.js'));
  CN.chapters = {};
  return CN;
}

// Dữ liệu tổng hợp: mỗi bài 6 trắc nghiệm + 1 bộ đúng/sai
function synthBook(CN, book, chapters, lessonsPerCh, fix) {
  var no = 0, ch, l, i;
  for (ch = 1; ch <= chapters; ch++) {
    var lessons = [];
    for (l = 1; l <= lessonsPerCh; l++) {
      no++;
      var qs = [];
      for (i = 0; i < 6; i++) {
        qs.push({ t: 'mc', q: book + ' c' + ch + ' b' + no + ' q' + i, o: ['A' + i, 'B' + i, 'C' + i, 'D' + i], a: i % 4, why: 'g' + i, lv: 1 + (i % 3), fix: fix ? 1 : 0 });
      }
      qs.push({ t: 'tf', q: book + ' c' + ch + ' b' + no + ' tf', it: [['p1', 1, 'e1'], ['p2', 0, 'e2'], ['p3', 1, 'e3'], ['p4', 0, 'e4']], lv: 2 });
      lessons.push({ no: no, title: 'Bài ' + no, aim: '', html: '<p>x</p>', qs: qs });
    }
    CN.chapter({ book: book, ch: ch, title: 'Chương ' + ch, lead: '', lessons: lessons });
  }
}
function srcMap(CN, ids) { var m = {}; CN.questions(ids).forEach(function (q) { m[q.id] = q; }); return m; }
function bookEntry(id) { return { id: 'b:' + id + ':r', kind: 'book', book: id, books: [id], mode: 'random' }; }
function ofType(exam, t) { return exam.filter(function (q) { return q.type === t; }); }

// ---------- rng ----------
test('rng: cùng seed cho cùng dãy, khác seed cho dãy khác', function () {
  var CN = fresh(), seq = function (s) { var r = CN.rng(s); return [1, 2, 3, 4, 5].map(function () { return r.int(0, 1000); }); };
  assert.deepStrictEqual(seq(42), seq(42));
  assert.notDeepStrictEqual(seq(42), seq(43));
});
test('rng.shuffle: là hoán vị và không sửa mảng gốc', function () {
  var CN = fresh(), a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], b = CN.rng(9).shuffle(a);
  assert.deepStrictEqual(a, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.deepStrictEqual(b.slice().sort(function (x, y) { return x - y; }), a);
});

// ---------- định dạng chữ ----------
test('text: escape HTML, thẻ lạ không chạy được', function () {
  var CN = fresh();
  assert.ok(CN.text('<script>alert(1)</script>').indexOf('<script') === -1);
  assert.ok(CN.text('<img src=x onerror=alert(1)>').indexOf('<img') === -1);
  assert.strictEqual(CN.text('A < B & C'), 'A &lt; B &amp; C');
  assert.strictEqual(CN.text(null), '');
});
test('text: cho phép b, i, sub, sup, br, chỉ số _{} ^{} và xuống dòng', function () {
  var CN = fresh();
  assert.strictEqual(CN.text('H_{2}O^{2+} <b>x</b>'), 'H<sub>2</sub>O<sup>2+</sup> <b>x</b>');
  assert.strictEqual(CN.text('a\nb'), 'a<br>b');
  assert.strictEqual(CN.text('m<sup>2</sup> <i>y</i>'), 'm<sup>2</sup> <i>y</i>');
});
test('fmt: số kiểu Việt Nam', function () {
  var CN = fresh();
  assert.strictEqual(CN.fmt(12.5), '12,5');
  assert.strictEqual(CN.fmt(3), '3');
  assert.strictEqual(CN.fmt(0.25), '0,25');
  assert.strictEqual(CN.fmt(2.34567, 3), '2,346');
});

// ---------- gom câu hỏi ----------
test('questions: có id, grade, ch, lesson và đi theo thứ tự chương, bài', function () {
  var CN = fresh(); synthBook(CN, 'cn11-ck', 2, 2);
  var qs = CN.questions(['cn11-ck']);
  assert.strictEqual(qs.length, 2 * 2 * 7);
  assert.strictEqual(qs[0].id, 'cn11-ck:1:1:0');
  assert.strictEqual(qs[0].grade, 11);
  assert.strictEqual(qs[qs.length - 1].ch, 2);
  assert.strictEqual(qs[qs.length - 1].lesson, 4);
  assert.strictEqual(CN.questions(['cn10-tk']).length, 0);
});

// ---------- dựng đề ----------
test('buildExam: đề sách có 24 trắc nghiệm rồi 4 đúng/sai, id không trùng', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 3, 8);
  var ex = CN.buildExam(bookEntry('cn10-tk'), 12345);
  assert.strictEqual(ofType(ex, 'mcq').length, 24);
  assert.strictEqual(ofType(ex, 'tf').length, 4);
  assert.ok(ex.slice(0, 24).every(function (q) { return q.type === 'mcq'; }));
  assert.ok(ex.slice(24).every(function (q) { return q.type === 'tf'; }));
  assert.strictEqual(new Set(ex.map(function (q) { return q.id; })).size, 28);
  ofType(ex, 'tf').forEach(function (q) { assert.strictEqual(q.items.length, 4); });
});
test('buildExam: cùng seed ra cùng đề, khác seed ra đề khác', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 3, 8);
  assert.deepStrictEqual(CN.buildExam(bookEntry('cn10-tk'), 5), CN.buildExam(bookEntry('cn10-tk'), 5));
  assert.notDeepStrictEqual(CN.buildExam(bookEntry('cn10-tk'), 5), CN.buildExam(bookEntry('cn10-tk'), 6));
});
test('buildExam: xáo đáp án nhưng đáp án đúng vẫn đúng chữ gốc', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 3, 8);
  var src = srcMap(CN, ['cn10-tk']), ex = CN.buildExam(bookEntry('cn10-tk'), 12345), mc = ofType(ex, 'mcq');
  mc.forEach(function (q) {
    var s = src[q.id];
    assert.strictEqual(q.options.length, 4);
    assert.strictEqual(q.options[q.correct], s.o[s.a]);
    assert.deepStrictEqual(q.options.slice().sort(), s.o.slice().sort());
  });
  assert.ok(mc.some(function (q) { return q.correct !== src[q.id].a; }), 'phải có câu bị đổi thứ tự');
});
test('buildExam: câu có fix giữ nguyên thứ tự đáp án', function () {
  var CN = fresh(); synthBook(CN, 'cn99-fx', 3, 8, true);
  var src = srcMap(CN, ['cn99-fx']);
  ofType(CN.buildExam(bookEntry('cn99-fx'), 77), 'mcq').forEach(function (q) {
    assert.deepStrictEqual(q.options, src[q.id].o);
    assert.strictEqual(q.correct, src[q.id].a);
  });
});
test('buildExam: phủ nhiều chương, tối đa 2 câu mỗi bài', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 3, 8);
  var ex = CN.buildExam(bookEntry('cn10-tk'), 31), per = {}, chs = {};
  ex.forEach(function (q) { var p = q.id.split(':'); chs[p[1]] = 1; var k = q.type + p[0] + ':' + p[1] + ':' + p[2]; per[k] = (per[k] || 0) + 1; });
  assert.ok(Object.keys(chs).length >= 3);
  Object.keys(per).forEach(function (k) { assert.ok(per[k] <= 2, k + ' có ' + per[k] + ' câu'); });
});
test('buildExam: sách chỉ 12 bài thì mỗi bài đúng 2 trắc nghiệm (giới hạn mỗi bài có tác dụng thật)', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 2, 6);
  [3, 4, 5].forEach(function (seed) {
    var per = {};
    ofType(CN.buildExam(bookEntry('cn10-tk'), seed), 'mcq').forEach(function (q) { var k = q.id.split(':').slice(0, 3).join(':'); per[k] = (per[k] || 0) + 1; });
    assert.strictEqual(Object.keys(per).length, 12);
    Object.keys(per).forEach(function (k) { assert.strictEqual(per[k], 2, k + ' có ' + per[k] + ' câu'); });
  });
});
test('buildExam: đề cố định không phụ thuộc seed truyền vào', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 3, 8);
  var e = { id: 'b:cn10-tk:1', kind: 'book', book: 'cn10-tk', books: ['cn10-tk'], mode: 'fixed', seed: 777 };
  assert.deepStrictEqual(CN.buildExam(e, 1), CN.buildExam(e, 2));
});
test('buildExam: không đủ câu thì ném lỗi rõ ràng, không dựng đề thiếu', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 1, 2);
  assert.throws(function () { CN.buildExam(bookEntry('cn10-tk'), 1); }, /Không đủ/);
});

// ---------- chấm điểm ----------
test('scoreExam: đúng hết = 10, sai hết = 0, bỏ trống = 0', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 3, 8);
  var ex = CN.buildExam(bookEntry('cn10-tk'), 7), good = {}, bad = {};
  ex.forEach(function (q, i) {
    good[i] = q.type === 'mcq' ? q.correct : q.items.map(function (it) { return it.a; });
    bad[i] = q.type === 'mcq' ? (q.correct + 1) % 4 : q.items.map(function (it) { return !it.a; });
  });
  assert.strictEqual(CN.scoreExam(ex, good).total, 10);
  assert.strictEqual(CN.scoreExam(ex, good).parts.mcq, 6);
  assert.strictEqual(CN.scoreExam(ex, good).parts.tf, 4);
  assert.strictEqual(CN.scoreExam(ex, bad).total, 0);
  assert.strictEqual(CN.scoreExam(ex, {}).total, 0);
});
test('scoreExam: đúng/sai tính 0,1 / 0,25 / 0,5 / 1 theo số ý đúng', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 3, 8);
  var ex = CN.buildExam(bookEntry('cn10-tk'), 7), want = [0, 0.1, 0.25, 0.5, 1];
  assert.deepStrictEqual(CN.TF_SCORE, want);
  want.forEach(function (w, right) {
    var ans = {}; ans[24] = ex[24].items.map(function (it, k) { return k < right ? it.a : !it.a; });
    assert.strictEqual(CN.scoreExam(ex, ans).parts.tf, w, right + ' ý đúng');
  });
});

// ---------- danh mục đề ----------
var BOOKS = [
  { id: 'cn10-tk', track: 'ind', grade: 10, short: 'Thiết kế và Công nghệ' },
  { id: 'cn11-ck', track: 'ind', grade: 11, short: 'Cơ khí' },
  { id: 'cn12-ddt', track: 'ind', grade: 12, short: 'Điện – điện tử' }
];
test('examCatalog: sách thiếu câu thì đề bị vô hiệu kèm lý do', function () {
  var CN = fresh(), cat = CN.examCatalog(BOOKS, { chapters: { 'cn10-tk:1': { file: 'x', lessons: 2, mc: 10, tf: 2 } } });
  var e = cat.filter(function (x) { return x.id === 'b:cn10-tk:r'; })[0];
  assert.strictEqual(e.available, false);
  assert.ok(typeof e.reason === 'string' && e.reason.length > 0);
});
test('examCatalog: đủ câu thì mở; đề định hướng cần đủ 3 sách', function () {
  var CN = fresh(), full = { file: 'x', lessons: 9, mc: 40, tf: 6 };
  var cat = CN.examCatalog(BOOKS, { chapters: { 'cn10-tk:1': full, 'cn11-ck:1': full, 'cn12-ddt:1': full } });
  var by = function (id) { return cat.filter(function (x) { return x.id === id; })[0]; };
  assert.strictEqual(by('b:cn10-tk:r').available, true);
  assert.strictEqual(by('t:ind:r').available, true);
  assert.deepStrictEqual(by('t:ind:1').books, ['cn10-tk', 'cn11-ck', 'cn12-ddt']);
  assert.ok(by('b:cn11-ck:1') && by('b:cn11-ck:2') && by('t:ind:3'));
  assert.strictEqual(by('b:cn11-ck:1').mode, 'fixed');
  assert.ok(typeof by('b:cn11-ck:1').seed === 'number');
  var thin = CN.examCatalog(BOOKS, { chapters: { 'cn10-tk:1': full, 'cn11-ck:1': full } });
  assert.strictEqual(thin.filter(function (x) { return x.id === 't:ind:r'; })[0].available, false);
});
test('buildExam: đề định hướng chia 8/8/8 trắc nghiệm và 1/1/2 đúng/sai theo lớp', function () {
  var CN = fresh();
  synthBook(CN, 'cn10-tk', 3, 6); synthBook(CN, 'cn11-ck', 3, 6); synthBook(CN, 'cn12-ddt', 3, 6);
  var full = { file: 'x', lessons: 18, mc: 100, tf: 18 };
  var e = CN.examCatalog(BOOKS, { chapters: { 'cn10-tk:1': full, 'cn11-ck:1': full, 'cn12-ddt:1': full } }).filter(function (x) { return x.id === 't:ind:r'; })[0];
  var ex = CN.buildExam(e, 5), src = srcMap(CN, e.books), cnt = { mcq: { 10: 0, 11: 0, 12: 0 }, tf: { 10: 0, 11: 0, 12: 0 } };
  ex.forEach(function (q) { cnt[q.type][src[q.id].grade]++; });
  assert.deepStrictEqual(cnt.mcq, { 10: 8, 11: 8, 12: 8 });
  assert.deepStrictEqual(cnt.tf, { 10: 1, 11: 1, 12: 2 });
});

// ---------- chạy ----------
var failed = 0;
tests.forEach(function (t) {
  try { t[1](); console.log('ok   - ' + t[0]); }
  catch (e) { failed++; console.log('FAIL - ' + t[0] + '\n         ' + String(e && e.message || e).split('\n')[0]); }
});
console.log(failed ? 'FAILED ' + failed + '/' + tests.length : 'OK');
process.exit(failed ? 1 : 0);
