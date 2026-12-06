'use strict';
/* Kiểm thử logic thuần của mục Công nghệ (không cần trình duyệt).
   Chạy: node tools/test-cn.js   -> phải in OK ở dòng cuối, mã thoát 0. */
var assert = require('assert');
var path = require('path');
var fs = require('fs');
var os = require('os');
var vm = require('vm');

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

// ---------- kiểm tra nhanh theo chương ----------
test('buildExam: đề cố định cũ giữ nguyên từng câu (mốc trước khi thêm kiểm tra nhanh)', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 3, 6);
  var ex = CN.buildExam({ id: 'b:cn10-tk:1', kind: 'book', books: ['cn10-tk'], mode: 'fixed', seed: CN.hashSeed('b:cn10-tk:1') }, 0);
  assert.deepStrictEqual(ex.map(function (q) { return q.type === 'mcq' ? q.id + '=' + q.correct : q.id; }), ['cn10-tk:1:1:1=2', 'cn10-tk:1:1:2=1', 'cn10-tk:1:2:4=3', 'cn10-tk:1:3:4=3', 'cn10-tk:1:3:5=2', 'cn10-tk:1:5:0=3', 'cn10-tk:1:5:3=3', 'cn10-tk:1:6:5=2', 'cn10-tk:2:7:1=3', 'cn10-tk:2:7:4=2', 'cn10-tk:2:8:1=1', 'cn10-tk:2:10:1=1', 'cn10-tk:2:10:2=3', 'cn10-tk:2:11:0=2', 'cn10-tk:2:12:3=0', 'cn10-tk:2:12:5=0', 'cn10-tk:3:13:2=2', 'cn10-tk:3:14:2=3', 'cn10-tk:3:14:3=1', 'cn10-tk:3:15:2=2', 'cn10-tk:3:15:4=1', 'cn10-tk:3:17:2=3', 'cn10-tk:3:18:0=1', 'cn10-tk:3:18:2=1', 'cn10-tk:1:3:6', 'cn10-tk:1:4:6', 'cn10-tk:2:9:6', 'cn10-tk:3:18:6']);
});
var QBOOK = { id: 'cn10-tk', track: 'ind', grade: 10, short: 'Thiết kế và Công nghệ', chapters: [{ ch: 1, title: 'Đại cương về công nghệ', lessons: [] }, { ch: 2, title: 'Vẽ kĩ thuật', lessons: [] }] };
function qman(mc, tf) { return { chapters: { 'cn10-tk:2': { file: 'x', lessons: 4, mc: mc, tf: tf } } }; }
test('quickEntry: chương đủ câu thì mở (10 trắc nghiệm + 2 đúng/sai, 15 phút), thiếu thì khóa kèm lý do', function () {
  var CN = fresh(), e = CN.quickEntry(QBOOK, 2, qman(10, 2));
  assert.strictEqual(e.id, 'q:cn10-tk:2');
  assert.strictEqual(e.kind, 'quick');
  assert.strictEqual(e.available, true);
  assert.strictEqual(e.mode, 'random');
  assert.strictEqual(e.minutes, 15);
  assert.deepStrictEqual(e.quota, { mcq: 10, tf: 2 });
  assert.ok(e.title.indexOf('Vẽ kĩ thuật') >= 0);
  var thin = CN.quickEntry(QBOOK, 2, qman(9, 2));
  assert.strictEqual(thin.available, false);
  assert.ok(/9/.test(thin.reason));
  assert.strictEqual(CN.quickEntry(QBOOK, 1, qman(10, 2)).available, false);
  assert.strictEqual(CN.quickEntry(QBOOK, 7, qman(10, 2)), null);
});
test('quickRef: đọc "sách:chương" hợp lệ, sai dạng hoặc không tồn tại trả null', function () {
  var CN = fresh();
  assert.deepStrictEqual(CN.quickRef('cn10-tk:2', [QBOOK]), { book: QBOOK, ch: 2 });
  assert.strictEqual(CN.quickRef('cn10-tk:9', [QBOOK]), null);
  assert.strictEqual(CN.quickRef('cn99:1', [QBOOK]), null);
  assert.strictEqual(CN.quickRef('cn10-tk:2x', [QBOOK]), null);
  assert.strictEqual(CN.quickRef('', [QBOOK]), null);
  assert.strictEqual(CN.quickRef(null, [QBOOK]), null);
});
test('buildExam: kiểm tra nhanh chỉ lấy câu của chương đó, chia đều theo bài, 10 trắc nghiệm rồi 2 đúng/sai', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 3, 4);
  var e = CN.quickEntry({ id: 'cn10-tk', track: 'ind', grade: 10, short: 'x', chapters: [{ ch: 2, title: 'C2' }] }, 2, qman(24, 4));
  [1, 2, 3, 99, 12345].forEach(function (seed) {
    var ex = CN.buildExam(e, seed), per = {};
    assert.deepStrictEqual(ex.map(function (q) { return q.type; }).join(','), 'mcq,mcq,mcq,mcq,mcq,mcq,mcq,mcq,mcq,mcq,tf,tf');
    ex.forEach(function (q) { assert.ok(q.id.indexOf('cn10-tk:2:') === 0, q.id); });
    assert.strictEqual(new Set(ex.map(function (q) { return q.id; })).size, 12);
    ofType(ex, 'mcq').forEach(function (q) { var l = q.id.split(':')[2]; per[l] = (per[l] || 0) + 1; });
    assert.deepStrictEqual(Object.keys(per).map(function (k) { return per[k]; }).sort(), [2, 2, 3, 3]);
    assert.notStrictEqual(ofType(ex, 'tf')[0].id.split(':')[2], ofType(ex, 'tf')[1].id.split(':')[2]);
  });
});
test('buildExam: kiểm tra nhanh không phải lúc nào cũng lấy đúng/sai ở hai bài đầu', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 1, 4);
  var e = CN.quickEntry({ id: 'cn10-tk', track: 'ind', grade: 10, short: 'x', chapters: [{ ch: 1, title: 'C1' }] }, 1, { chapters: { 'cn10-tk:1': { mc: 24, tf: 4 } } });
  var seen = {};
  for (var s = 1; s <= 40; s++) ofType(CN.buildExam(e, s), 'tf').forEach(function (q) { seen[q.id] = 1; });
  assert.strictEqual(Object.keys(seen).length, 4);
});
test('buildExam: chương chỉ 2 bài vẫn đủ 10 trắc nghiệm, chia 5/5', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 1, 2);
  var e = CN.quickEntry({ id: 'cn10-tk', track: 'ind', grade: 10, short: 'x', chapters: [{ ch: 1, title: 'C1' }] }, 1, { chapters: { 'cn10-tk:1': { mc: 12, tf: 2 } } });
  var per = {};
  ofType(CN.buildExam(e, 8), 'mcq').forEach(function (q) { var l = q.id.split(':')[2]; per[l] = (per[l] || 0) + 1; });
  assert.deepStrictEqual(per, { 1: 5, 2: 5 });
});
test('scoreExam: kiểm tra nhanh đúng hết = 10 (6 + 4), đúng/sai tính 0,2 / 0,5 / 1 / 2 theo số ý đúng', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 1, 4);
  var e = CN.quickEntry({ id: 'cn10-tk', track: 'ind', grade: 10, short: 'x', chapters: [{ ch: 1, title: 'C1' }] }, 1, { chapters: { 'cn10-tk:1': { mc: 24, tf: 4 } } });
  var ex = CN.buildExam(e, 3), good = {};
  ex.forEach(function (q, i) { good[i] = q.type === 'mcq' ? q.correct : q.items.map(function (it) { return it.a; }); });
  assert.deepStrictEqual(CN.scoreExam(ex, good), { parts: { mcq: 6, tf: 4 }, total: 10 });
  assert.strictEqual(CN.scoreQuestion(ex[0], ex[0].correct), 0.6);
  [0, 0.2, 0.5, 1, 2].forEach(function (w, right) {
    assert.strictEqual(CN.scoreQuestion(ex[10], ex[10].items.map(function (it, k) { return k < right ? it.a : !it.a; })), w, right + ' ý đúng');
  });
});
test('dữ liệu thật: mọi chương đã viết đều dựng được bài kiểm tra nhanh', function () {
  var CN = fresh(), ctx = { CN: CN };
  var books = require(path.join(__dirname, '..', 'js', 'cn', 'books.js'));
  var man = require(path.join(__dirname, 'check-cn.js')).buildManifest(path.join(__dirname, '..'));
  Object.keys(man.chapters).forEach(function (k) { vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', man.chapters[k].file), 'utf8'), ctx); });
  var n = 0;
  books.forEach(function (b) {
    b.chapters.forEach(function (c) {
      var e = CN.quickEntry(b, c.ch, man);
      assert.strictEqual(e.available, true, e.id + ' ' + (e.reason || ''));
      var ex = CN.buildExam(e, 7 + n); n++;
      assert.strictEqual(ex.length, 12, e.id);
    });
  });
  assert.strictEqual(n, 43);
});

// ---------- lịch sử làm bài, đồng hồ, chấm từng câu ----------
test('parseHistory: null, JSON hỏng, không phải mảng, phần tử rác đều không ném lỗi', function () {
  var CN = fresh(), good = { id: 'b:cn10-tk:r', title: 'Đề trộn', mode: 'thi', total: 7.5, used: 1200, date: '12/11/2026 10:00', seed: 5 };
  assert.deepStrictEqual(CN.parseHistory(null), []);
  assert.deepStrictEqual(CN.parseHistory(undefined), []);
  assert.deepStrictEqual(CN.parseHistory('{bad'), []);
  assert.deepStrictEqual(CN.parseHistory('{"a":1}'), []);
  var junk = [good, null, 5, 'x', { id: 1 }, { id: 'a', title: 't', mode: 'thi', total: 'zz', date: 'd' }, { id: 'a', title: 't', mode: 'thi', total: 11, date: 'd' }, { id: 'a', title: 't', mode: 'lạ', total: 1, date: 'd' }, good];
  assert.deepStrictEqual(CN.parseHistory(JSON.stringify(junk)), [good, good]);
});
test('addHistory: bài mới lên đầu, giữ tối đa 200 dòng, không sửa mảng cũ', function () {
  var CN = fresh(), list = [], i;
  for (i = 0; i < 205; i++) list = CN.addHistory(list, { id: 'x', title: 't', mode: 'thi', total: 1, date: 'd' + i });
  assert.strictEqual(list.length, 200);
  assert.strictEqual(list[0].date, 'd204');
  var before = list.slice(); CN.addHistory(list, { id: 'y', title: 't', mode: 'thi', total: 1, date: 'z' });
  assert.deepStrictEqual(list, before);
});
test('mmss: dạng mm:ss, số âm thành 00:00', function () {
  var CN = fresh();
  assert.strictEqual(CN.mmss(0), '00:00');
  assert.strictEqual(CN.mmss(75), '01:15');
  assert.strictEqual(CN.mmss(3000), '50:00');
  assert.strictEqual(CN.mmss(-5), '00:00');
});
test('durationFrom: lấy ?dur= (giây) nếu hợp lệ, còn lại dùng mặc định', function () {
  var CN = fresh();
  assert.strictEqual(CN.durationFrom('?dur=10', 3000), 10);
  assert.strictEqual(CN.durationFrom('?b=cn10-tk&dur=45&mock=1', 3000), 45);
  assert.strictEqual(CN.durationFrom('?dur=abc', 3000), 3000);
  assert.strictEqual(CN.durationFrom('?dur=0', 3000), 3000);
  assert.strictEqual(CN.durationFrom('?dur=99999', 3000), 3000);
  assert.strictEqual(CN.durationFrom('', 3000), 3000);
});
test('scoreQuestion: trắc nghiệm 0,25 ; đúng/sai theo số ý đúng ; bỏ trống 0', function () {
  var CN = fresh(); synthBook(CN, 'cn10-tk', 3, 8);
  var ex = CN.buildExam(bookEntry('cn10-tk'), 7), mc = ex[0], tf = ex[24];
  assert.strictEqual(CN.scoreQuestion(mc, mc.correct), 0.25);
  assert.strictEqual(CN.scoreQuestion(mc, (mc.correct + 1) % 4), 0);
  assert.strictEqual(CN.scoreQuestion(mc, undefined), 0);
  assert.strictEqual(CN.scoreQuestion(tf, tf.items.map(function (it) { return it.a; })), 1);
  assert.strictEqual(CN.scoreQuestion(tf, tf.items.map(function (it, k) { return k < 2 ? it.a : !it.a; })), 0.25);
  assert.strictEqual(CN.scoreQuestion(tf, undefined), 0);
});

// ---------- đề tự luận HSG ----------
function goodHsg() {
  return { id: 'hsg-ind-1', track: 'ind', title: 'Đề luyện số 1', time: 120, total: 4, qs: [
    { no: 1, scope: 'Công nghệ 10 · Chương 1', text: '<p>Câu 1?</p>', parts: [
      { k: 'a', text: 'Ý a', ans: '<p>Đáp án a</p>', rub: [['Nêu đúng X', 0.5], ['Nêu đúng Y', 0.5]] },
      { k: 'b', text: 'Ý b', ans: '<p>Đáp án b</p>', rub: [['Giải đúng', 1]] }] },
    { no: 2, scope: 'Công nghệ 10 · Chương 2', text: '<p>Câu 2?</p>', parts: [
      { k: 'a', text: 'Ý a', ans: '<p>Đáp án</p>', rub: [['Bước 1', 1.5], ['Bước 2', 0.5]] }] }] };
}
test('hsgScore: tích hết = total, không tích = 0, tích một phần cộng đúng, khóa lạ bị bỏ qua', function () {
  var CN = fresh(), set = goodHsg(), all = {};
  set.qs.forEach(function (q, qi) { q.parts.forEach(function (p, pi) { p.rub.forEach(function (r, ri) { all[qi + '.' + pi + '.' + ri] = true; }); }); });
  assert.strictEqual(CN.hsgScore(set, all).total, 4);
  assert.deepStrictEqual(CN.hsgScore(set, all).perQ, [2, 2]);
  assert.strictEqual(CN.hsgScore(set, {}).total, 0);
  assert.strictEqual(CN.hsgScore(set, null).total, 0);
  var some = CN.hsgScore(set, { '0.0.0': true, '1.0.1': true });
  assert.deepStrictEqual(some.perQ, [0.5, 0.5]);
  assert.strictEqual(some.total, 1);
  assert.strictEqual(CN.hsgScore(set, { '9.9.9': true, '0.0.0': 'yes', '0.0.1': false }).total, 0);
});
test('parseMap: đọc bản nháp/ô tích từ localStorage, hỏng thì trả {} và lọc giá trị sai kiểu', function () {
  var CN = fresh(), isStr = function (v) { return typeof v === 'string'; }, isTrue = function (v) { return v === true; };
  assert.deepStrictEqual(CN.parseMap(null, isStr), {});
  assert.deepStrictEqual(CN.parseMap('{bad', isStr), {});
  assert.deepStrictEqual(CN.parseMap('[1,2]', isStr), {});
  assert.deepStrictEqual(CN.parseMap('"x"', isStr), {});
  assert.deepStrictEqual(CN.parseMap('{"0.0":"nháp","0.1":5,"0.2":null}', isStr), { '0.0': 'nháp' });
  assert.deepStrictEqual(CN.parseMap('{"0.0.0":true,"0.0.1":false,"0.0.2":"yes"}', isTrue), { '0.0.0': true });
});
test('CN.hsg: đăng ký bộ đề theo id', function () {
  var CN = fresh(); CN.hsgSets = {};
  var set = goodHsg(); CN.hsg(set);
  assert.strictEqual(CN.hsgSets['hsg-ind-1'], set);
});
test('validateHsg: bộ đề tốt không lỗi; tổng điểm lệch, thiếu đáp án, id sai, thứ tự câu sai đều bị bắt', function () {
  var v = chk().validateHsg;
  assert.deepStrictEqual(v(goodHsg()), []);
  var s = goodHsg(); s.total = 20;
  assert.ok(has(v(s), /tổng điểm biểu điểm \(4\) khác total \(20\)/));
  s = goodHsg(); s.qs[0].parts[0].ans = '';
  assert.ok(has(v(s), /thiếu ans/));
  s = goodHsg(); s.id = 'de-hsg';
  assert.ok(has(v(s), /id phải có dạng/));
  s = goodHsg(); s.track = 'zzz';
  assert.ok(has(v(s), /định hướng/));
  s = goodHsg(); s.qs[1].no = 5;
  assert.ok(has(v(s), /số câu/));
  s = goodHsg(); s.qs[0].parts[1].rub = [['Sai điểm', 0]];
  assert.ok(has(v(s), /điểm phải là số dương/));
  s = goodHsg(); s.qs[0].text = '<div>không đóng';
  assert.ok(has(v(s), /không đóng/));
});
test('checkAll: quét js/cn/hsg, ghi manifest, id phải trùng tên file', function () {
  var root = tmpSite({ 'js/cn/books.js': BOOKS_JS, 'js/cn/hsg/hsg-ind-1.js': 'CN.hsg(' + JSON.stringify(goodHsg()) + ');' });
  var r = chk().checkAll(root);
  assert.deepStrictEqual(r.errors, []);
  assert.deepStrictEqual(r.manifest.hsg, [{ id: 'hsg-ind-1', file: 'js/cn/hsg/hsg-ind-1.js', track: 'ind', title: 'Đề luyện số 1', time: 120, total: 4, qs: 2, scope: 'Công nghệ 10 · Chương 1; Công nghệ 10 · Chương 2' }]);
  root = tmpSite({ 'js/cn/books.js': BOOKS_JS, 'js/cn/hsg/hsg-ind-9.js': 'CN.hsg(' + JSON.stringify(goodHsg()) + ');' });
  assert.ok(has(chk().checkAll(root).errors, /không khớp tên file/));
  var bad = goodHsg(); bad.total = 7;
  root = tmpSite({ 'js/cn/books.js': BOOKS_JS, 'js/cn/hsg/hsg-ind-1.js': 'CN.hsg(' + JSON.stringify(bad) + ');' });
  assert.ok(has(chk().checkAll(root).errors, /khác total/));
});
test('checkAll: bộ đề có scope riêng thì manifest dùng đúng chuỗi đó; scope không phải chuỗi là lỗi', function () {
  var s = goodHsg(); s.scope = 'Công nghệ 10 (Chương 1–2)';
  var root = tmpSite({ 'js/cn/books.js': BOOKS_JS, 'js/cn/hsg/hsg-ind-1.js': 'CN.hsg(' + JSON.stringify(s) + ');' });
  var r = chk().checkAll(root);
  assert.deepStrictEqual(r.errors, []);
  assert.strictEqual(r.manifest.hsg[0].scope, 'Công nghệ 10 (Chương 1–2)');
  var bad = goodHsg(); bad.scope = 5;
  assert.ok(has(chk().validateHsg(bad), /scope/));
});

// ---------- bộ kiểm tra dữ liệu (tools/check-cn.js) ----------
function chk() { return require(path.join(__dirname, 'check-cn.js')); }
var BOOK = {
  id: 'cn10-tk', track: 'ind', grade: 10, short: 'T', title: 'Công nghệ 10 · T', desc: 'd', toc: 'verified',
  chapters: [
    { ch: 1, title: 'Chương một', lessons: [[1, 'Bài một'], [2, 'Bài hai']] },
    { ch: 2, title: 'Chương hai', lessons: [[3, 'Bài ba'], [0, 'Tổng ôn T']] }
  ]
};
function goodLesson(no, title, nmc) {
  var qs = [], i;
  for (i = 0; i < (nmc || 5); i++) qs.push({ t: 'mc', q: 'Câu ' + i, o: ['a', 'b', 'c', 'd'], a: i % 4, why: 'g', lv: 1 });
  qs.push({ t: 'tf', q: 'Dẫn', it: [['1', 1, 'g'], ['2', 0, 'g'], ['3', 1, 'g'], ['4', 0, 'g']], lv: 2 });
  return { no: no, title: title, aim: 'Học xong bài này em cần…', html: '<h3>I</h3><p>x</p>', qs: qs };
}
function goodChap() { return { book: 'cn10-tk', ch: 1, title: 'Chương một', lead: 'Tóm tắt', lessons: [goodLesson(1, 'Bài một'), goodLesson(2, 'Bài hai')] }; }
function has(errs, re) { return errs.some(function (e) { return re.test(e); }); }

test('validateChapter: chương tốt không có lỗi', function () {
  assert.deepStrictEqual(chk().validateChapter(goodChap(), BOOK), []);
});
test('validateChapter: trắc nghiệm không đủ 4 đáp án, đáp án trùng, chỉ số a sai', function () {
  var c = goodChap(); c.lessons[0].qs[0].o.pop();
  assert.ok(has(chk().validateChapter(c, BOOK), /đúng 4 đáp án/));
  c = goodChap(); c.lessons[0].qs[0].o = ['a', 'a', 'c', 'd'];
  assert.ok(has(chk().validateChapter(c, BOOK), /trùng/));
  c = goodChap(); c.lessons[0].qs[0].a = 4;
  assert.ok(has(chk().validateChapter(c, BOOK), /số nguyên từ 0 đến 3/));
});
test('validateChapter: đúng/sai phải đúng 4 ý, mỗi ý có đáp án 0/1 và giải thích', function () {
  var c = goodChap(); c.lessons[0].qs[5].it.pop();
  assert.ok(has(chk().validateChapter(c, BOOK), /đúng 4 ý/));
  c = goodChap(); c.lessons[0].qs[5].it[1][1] = 'x';
  assert.ok(has(chk().validateChapter(c, BOOK), /0 hoặc 1/));
});
test('validateChapter: html lệch thẻ, có dấu huyền hoặc ${', function () {
  var c = goodChap(); c.lessons[0].html = '<div><p>x</p>';
  assert.ok(has(chk().validateChapter(c, BOOK), /thẻ <div> không đóng/));
  c = goodChap(); c.lessons[0].html = '<p>x</p></div>';
  assert.ok(has(chk().validateChapter(c, BOOK), /thẻ đóng <\/div> thừa/));
  c = goodChap(); c.lessons[0].html = '<p>a ${b}</p>';
  assert.ok(has(chk().validateChapter(c, BOOK), /\$\{/));
  c = goodChap(); c.lessons[0].html = '<p>a ` b</p>';
  assert.ok(has(chk().validateChapter(c, BOOK), /dấu huyền/));
  c = goodChap(); c.lessons[0].html = '<p>ok<br><!-- <div> --><svg viewBox="0 0 1 1"><path d="M0 0 L1 1"/></svg> <img src="a.png"></p>';
  assert.deepStrictEqual(chk().validateChapter(c, BOOK), []);
});
test('validateChapter: bài thiếu câu hỏi, sai tiêu đề, sai thứ tự', function () {
  var c = goodChap(); c.lessons[0] = goodLesson(1, 'Bài một', 3);
  assert.ok(has(chk().validateChapter(c, BOOK), /tối thiểu 4 trắc nghiệm/));
  c = goodChap(); c.lessons[0] = goodLesson(1, 'Bài một', 4);
  var w = [];
  assert.deepStrictEqual(chk().validateChapter(c, BOOK, { warnings: w }), []);
  assert.ok(w.length >= 1, '4 trắc nghiệm phải có cảnh báo');
  c = goodChap(); c.lessons[0].title = 'Tên khác';
  assert.ok(has(chk().validateChapter(c, BOOK), /tiêu đề/));
  c = goodChap(); c.lessons.reverse();
  assert.ok(has(chk().validateChapter(c, BOOK), /thứ tự/));
});
test('validateChapter: --strict bắt buộc đủ bài của chương', function () {
  var c = goodChap(); c.lessons.pop();
  assert.deepStrictEqual(chk().validateChapter(c, BOOK), []);
  assert.ok(has(chk().validateChapter(c, BOOK, { strict: true }), /thiếu bài 2/));
});
test('validateBooks: bắt lỗi id, lớp, định hướng, số bài', function () {
  var v = chk().validateBooks, clone = function () { return JSON.parse(JSON.stringify([BOOK])); };
  assert.deepStrictEqual(v(clone()), []);
  var b = clone(); b[0].grade = 11; assert.ok(has(v(b), /lớp/));
  b = clone(); b[0].track = 'zzz'; assert.ok(has(v(b), /định hướng/));
  b = clone(); b[0].chapters[1].lessons[0][0] = 2; assert.ok(has(v(b), /số bài/));
  b = clone().concat(clone()); assert.ok(has(v(b), /trùng id/));
  b = clone(); b[0].chapters[0].lessons.push([0, 'Tổng ôn sai chỗ']); assert.ok(has(v(b), /Tổng ôn/));
});
test('books.js thật: đủ 6 sách, 2 định hướng × lớp 10/11/12, hợp lệ', function () {
  var books = require(path.join(__dirname, '..', 'js', 'cn', 'books.js'));
  assert.deepStrictEqual(chk().validateBooks(books), []);
  assert.deepStrictEqual(books.map(function (b) { return b.id; }).sort(), ['cn10-tk', 'cn10-tt', 'cn11-ck', 'cn11-cn', 'cn12-ddt', 'cn12-lts']);
  ['ind', 'agr'].forEach(function (t) {
    assert.deepStrictEqual(books.filter(function (b) { return b.track === t; }).map(function (b) { return b.grade; }).sort(), [10, 11, 12]);
  });
});
function tmpSite(files) {
  var root = fs.mkdtempSync(path.join(os.tmpdir(), 'cn-site-'));
  Object.keys(files).forEach(function (rel) {
    var f = path.join(root, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, files[rel]);
  });
  return root;
}
var BOOKS_JS = '(function(g){ g.CN_BOOKS = ' + JSON.stringify([BOOK]) + '; })(typeof window !== "undefined" ? window : globalThis);';
function chapJs(def) { return 'CN.chapter(' + JSON.stringify(def) + ');'; }
test('checkAll: đọc thư mục dữ liệu, đếm bài/câu và sinh manifest', function () {
  var root = tmpSite({ 'js/cn/books.js': BOOKS_JS, 'js/cn/data/cn10-tk/c1.js': chapJs(goodChap()) });
  var r = chk().checkAll(root, { strict: true });
  assert.deepStrictEqual(r.errors, []);
  assert.deepStrictEqual(r.manifest.chapters['cn10-tk:1'], { file: 'js/cn/data/cn10-tk/c1.js', lessons: 2, mc: 10, tf: 2 });
  assert.deepStrictEqual(r.manifest.hsg, []);
  assert.deepStrictEqual(chk().buildManifest(root), r.manifest);
});
test('checkAll: tên file/thư mục phải khớp book và ch trong nội dung', function () {
  var root = tmpSite({ 'js/cn/books.js': BOOKS_JS, 'js/cn/data/cn10-tk/c2.js': chapJs(goodChap()) });
  assert.ok(has(chk().checkAll(root).errors, /không khớp tên file/));
  root = tmpSite({ 'js/cn/books.js': BOOKS_JS, 'js/cn/data/cn10-tk/c1.js': 'var x = 1;' });
  assert.ok(has(chk().checkAll(root).errors, /đúng một lần CN\.chapter/));
  root = tmpSite({ 'js/cn/books.js': BOOKS_JS, 'js/cn/data/cn10-tk/c1.js': 'CN.chapter({ unterminated' });
  assert.ok(has(chk().checkAll(root).errors, /không chạy được/));
});
test('manifestSource: chuỗi nạp lại cho đúng manifest ban đầu', function () {
  var m = { chapters: { 'cn10-tk:1': { file: 'js/cn/data/cn10-tk/c1.js', lessons: 2, mc: 10, tf: 2 } }, hsg: [] };
  var src = chk().manifestSource(m), ctx = { window: {} };
  vm.createContext(ctx); vm.runInContext(src, ctx);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(ctx.window.CN_MANIFEST)), m);
  assert.ok(/^\/\*/.test(src), 'có dòng chú thích sinh tự động');
});

// ---------- mô phỏng (js/cn/cn-sim-core.js) ----------
function sim() { return require(path.join(__dirname, '..', 'js', 'cn', 'cn-sim-core.js')); }
test('danh mục mô phỏng: id không trùng, mỗi vị trí nhúng trỏ tới bài có thật và chương đã viết', function () {
  var S = sim(), books = require(path.join(__dirname, '..', 'js', 'cn', 'books.js'));
  var man = require(path.join(__dirname, 'check-cn.js')).buildManifest(path.join(__dirname, '..'));
  assert.strictEqual(new Set(S.SIMS.map(function (x) { return x.id; })).size, S.SIMS.length);
  S.SIMS.forEach(function (m) {
    assert.ok(m.title && m.desc && m.keys, m.id);
    assert.ok(fs.existsSync(path.join(__dirname, '..', m.file)), 'thiếu file ' + m.file);
    assert.ok(m.at.length, m.id + ' chưa gắn vào bài nào');
    m.at.forEach(function (a) {
      var b = books.filter(function (x) { return x.id === a[0]; })[0], c = b && b.chapters.filter(function (x) { return x.ch === a[1]; })[0];
      assert.ok(c && c.lessons.some(function (l) { return l[0] === a[2]; }), m.id + ' trỏ sai bài ' + a.join(':'));
      assert.ok(man.chapters[a[0] + ':' + a[1]], m.id + ' chương chưa viết ' + a.join(':'));
    });
  });
  assert.deepStrictEqual(S.simsAt('cn12-ddt', 6, 15).map(function (x) { return x.id; }), ['dien-tro']);
  assert.deepStrictEqual(S.simsAt('cn12-ddt', 6, 16), []);
  assert.strictEqual(S.simById('dong-co').title.indexOf('Động cơ') >= 0, true);
  assert.strictEqual(S.simById('khong-co'), null);
});
test('điện trở: đọc 4 vạch và 5 vạch đúng bảng màu của bài 15, có khoảng sai số', function () {
  var S = sim();
  assert.deepStrictEqual(S.readResistor(['vang', 'tim', 'do', 'kim']), { ohms: 4700, tol: 5, min: 4465, max: 4935 });
  assert.deepStrictEqual(S.readResistor(['nau', 'den', 'den', 'nau', 'nau']), { ohms: 1000, tol: 1, min: 990, max: 1010 });
  assert.strictEqual(S.readResistor(['vang', 'tim', 'cam', 'bac']).ohms, 47000);
  assert.strictEqual(S.readResistor(['nau', 'den', 'kim', 'kim']).ohms, 1);
  assert.strictEqual(S.readResistor(['vang', 'tim', 'bac', 'bac']).ohms, 0.47);
  assert.strictEqual(S.readResistor(['do', 'do', 'do', 'khong']).tol, 20);
});
test('điện trở: vạch đặt sai vị trí thì báo lỗi, không trả số bừa', function () {
  var S = sim();
  assert.ok(S.readResistor(['kim', 'tim', 'do', 'kim']).error);
  assert.ok(S.readResistor(['vang', 'tim', 'do', 'cam']).error);
  assert.ok(S.readResistor(['vang', 'tim', 'do']).error);
  assert.ok(S.readResistor(['vang', 'tim', 'xxx', 'kim']).error);
  assert.ok(S.readResistor(['vang', 'tim', 'khong', 'kim']).error);
});
test('điện trở: lựa chọn màu theo vị trí khớp quy tắc đọc', function () {
  var S = sim();
  assert.strictEqual(S.bandChoices(4, 0).indexOf('den'), -1);       // vạch đầu không dùng đen
  assert.ok(S.bandChoices(4, 1).indexOf('den') >= 0);
  assert.strictEqual(S.bandChoices(4, 1).indexOf('kim'), -1);
  assert.ok(S.bandChoices(4, 2).indexOf('kim') >= 0);               // vạch nhân
  assert.deepStrictEqual(S.bandChoices(4, 3), ['nau', 'do', 'luc', 'lam', 'tim', 'xam', 'kim', 'bac', 'khong']);
  assert.strictEqual(S.bandChoices(5, 4).indexOf('khong'), -1);
  assert.ok(S.bandChoices(5, 2).indexOf('den') >= 0);
});
test('điện trở: ghi trị số kiểu Việt Nam theo Ω, kΩ, MΩ', function () {
  var S = sim();
  assert.strictEqual(S.fmtOhm(4700), '4,7 kΩ');
  assert.strictEqual(S.fmtOhm(1000000), '1 MΩ');
  assert.strictEqual(S.fmtOhm(0.47), '0,47 Ω');
  assert.strictEqual(S.fmtOhm(1020), '1,02 kΩ');
  assert.strictEqual(S.fmtOhm(4465), '4,465 kΩ');
  assert.strictEqual(S.fmtOhm(2200000000), '2,2 GΩ');
});
test('điện trở: câu đố có 4 đáp án khác nhau, đáp án đúng khớp vạch màu, cùng seed cùng câu', function () {
  var S = sim();
  for (var s = 1; s <= 200; s++) {
    var q = S.resistorQuiz(s), v = S.readResistor(q.bands);
    assert.ok(!v.error, 'seed ' + s);
    assert.strictEqual(q.options.length, 4);
    assert.strictEqual(new Set(q.options).size, 4, 'seed ' + s + ' ' + q.options);
    assert.strictEqual(q.options[q.answer], S.fmtOhm(v.ohms) + ' ±' + String(v.tol).replace('.', ',') + ' %');
  }
  assert.deepStrictEqual(S.resistorQuiz(5), S.resistorQuiz(5));
  var pos = {}; for (var t = 1; t <= 100; t++) pos[S.resistorQuiz(t).answer] = 1;
  assert.strictEqual(Object.keys(pos).length, 4);
});
test('cổng logic: bảng chân lí khớp bài 21', function () {
  var S = sim();
  var col = function (id) { return S.truthTable(id).map(function (r) { return r[r.length - 1]; }).join(''); };
  assert.strictEqual(col('and'), '0001');
  assert.strictEqual(col('or'), '0111');
  assert.strictEqual(col('nand'), '1110');
  assert.strictEqual(col('nor'), '1000');
  assert.strictEqual(col('xor'), '0110');
  assert.deepStrictEqual(S.truthTable('not'), [[0, 1], [1, 0]]);
  assert.strictEqual(S.gate('and', 1, 1), 1);
});
test('phân bón: phân đơn theo đúng ví dụ trong đề HSG và trong bài 8', function () {
  var S = sim(), kg = function (p) { var o = {}; p.items.forEach(function (x) { o[x.id] = x.kg; }); return o; };
  assert.deepStrictEqual(kg(S.fertPlan({ area: 1, n: 92, p: 64, k: 60 })), { urea: 200, lan: 400, kali: 100 });
  assert.deepStrictEqual(kg(S.fertPlan({ area: 1, n: 60, p: 40, k: 30 })), { urea: 130.4, lan: 250, kali: 50 });
  assert.deepStrictEqual(kg(S.fertPlan({ area: 0.5, n: 92, p: 64, k: 60 })), { urea: 100, lan: 200, kali: 50 });
});
test('phân bón: dùng NPK hỗn hợp không bón thừa chất nào, phần thiếu bù bằng phân đơn (đề HSG số 3)', function () {
  var S = sim(), r = S.fertPlan({ area: 1, n: 100, p: 60, k: 45, npk: [20, 20, 15] }), o = {};
  r.items.forEach(function (x) { o[x.id] = x.kg; });
  assert.deepStrictEqual(o, { npk: 300, urea: 87, lan: 0, kali: 0 });
  assert.deepStrictEqual(r.fromNpk, { n: 60, p: 60, k: 45 });
  var z = S.fertPlan({ area: 1, n: 100, p: 0, k: 45, npk: [20, 20, 15] });
  assert.strictEqual(z.items.filter(function (x) { return x.id === 'npk'; })[0].kg, 0);
});
test('phân bón: số liệu sai thì báo lỗi', function () {
  var S = sim();
  assert.ok(S.fertPlan({ area: 0, n: 92, p: 64, k: 60 }).error);
  assert.ok(S.fertPlan({ area: 1, n: -1, p: 64, k: 60 }).error);
  assert.ok(S.fertPlan({ area: 1, n: NaN, p: 64, k: 60 }).error);
  assert.ok(S.fertPlan({ area: 1, n: 1, p: 1, k: 1, npk: [0, 0, 0] }).error);
  assert.ok(S.fertPlan({ area: 1, n: 1, p: 1, k: 1, grade: { urea: 0 } }).error);
});
test('thức ăn: tính theo FCR đúng ví dụ tôm trong đề HSG số 3', function () {
  var S = sim(), r = S.feedPlan({ count: 240000, survival: 85, startG: 5, endG: 25, fcr: 1.2 });
  assert.deepStrictEqual(r, { alive: 204000, startKg: 1200, endKg: 5100, gainKg: 3900, feedKg: 4680 });
  assert.ok(S.feedPlan({ count: 100, survival: 120, startG: 5, endG: 25, fcr: 1.2 }).error);
  assert.ok(S.feedPlan({ count: 100, survival: 50, startG: 20, endG: 30, fcr: 1.2 }).error);   // sản lượng không tăng
  assert.ok(S.feedPlan({ count: 100, survival: 90, startG: 5, endG: 25, fcr: 0 }).error);
});
test('động cơ: bốn kì đúng thứ tự, xu páp và tia lửa/phun nhiên liệu đúng kì', function () {
  var S = sim(), st = function (a, f) { return S.engineState(a, f || 'xang'); };
  assert.deepStrictEqual([0, 180, 360, 540].map(function (a) { return st(a).stroke; }), [0, 1, 2, 3]);
  assert.deepStrictEqual(S.STROKES.map(function (s) { return s.id; }), ['nap', 'nen', 'chay', 'thai']);
  assert.strictEqual(st(90).intake, true); assert.strictEqual(st(90).exhaust, false);
  assert.strictEqual(st(630).exhaust, true); assert.strictEqual(st(630).intake, false);
  assert.strictEqual(st(270).intake || st(270).exhaust || st(450).intake || st(450).exhaust, false);
  assert.strictEqual(st(355).spark, true); assert.strictEqual(st(355).inject, false);
  assert.strictEqual(st(355, 'diesel').spark, false); assert.strictEqual(st(355, 'diesel').inject, true);
  assert.strictEqual(st(200).spark, false);
  assert.strictEqual(st(720).angle, 0); assert.strictEqual(st(-10).angle, 710); assert.strictEqual(st(-10).stroke, 3);
});
test('động cơ: pít tông ở ĐCT/ĐCD đúng góc, giữa hành trình đã qua nửa đường (thanh truyền nghiêng)', function () {
  var S = sim(), p = function (a) { return S.engineState(a, 'xang').piston; };
  assert.strictEqual(p(0), 0); assert.strictEqual(p(180), 1); assert.strictEqual(p(360), 0); assert.strictEqual(p(540), 1);
  assert.ok(p(90) > 0.5 && p(90) < 0.7, String(p(90)));
  assert.ok(Math.abs(p(100) - p(620)) < 1e-9);
});
function uniq(lines) { var o = {}; lines.forEach(function (l) { o[l.join(',')] = 1; }); return Object.keys(o).sort(); }
function seg(v) { return v.lines.map(function (l) { return [l.x1, l.y1, l.x2, l.y2, l.hidden ? 'h' : 'v'].join(' '); }).sort(); }
test('hình chiếu: khối lập phương cho ba hình vuông, không nét khuất', function () {
  var S = sim(), cube = { size: [1, 1, 1], add: [[0, 0, 0, 1, 1, 1]] };
  ['front', 'top', 'left'].forEach(function (v) {
    var p = S.projection(cube, v);
    assert.deepStrictEqual([p.w, p.h], [1, 1]);
    assert.deepStrictEqual(seg(p), ['0 0 0 1 v', '0 0 1 0 v', '0 1 1 1 v', '1 0 1 1 v']);
  });
});
test('hình chiếu: khối chữ L theo góc thứ nhất, bậc khuất ở hình chiếu cạnh là nét đứt', function () {
  var S = sim(), L = { size: [2, 2, 1], add: [[0, 0, 0, 2, 1, 1], [0, 1, 0, 1, 2, 1]] };
  assert.deepStrictEqual(seg(S.projection(L, 'front')), ['0 0 0 2 v', '0 0 1 0 v', '0 2 2 2 v', '1 0 1 1 v', '1 1 2 1 v', '2 1 2 2 v']);
  assert.deepStrictEqual(seg(S.projection(L, 'top')), ['0 0 0 1 v', '0 0 2 0 v', '0 1 2 1 v', '1 0 1 1 v', '2 0 2 1 v']);
  var left = S.projection(L, 'left');
  assert.deepStrictEqual([left.w, left.h], [1, 2]);
  assert.deepStrictEqual(seg(left), ['0 0 0 2 v', '0 0 1 0 v', '0 1 1 1 h', '0 2 1 2 v', '1 0 1 2 v']);
});
test('hình chiếu: mặt trước vật thể nằm bên phải hình chiếu cạnh và phía dưới hình chiếu bằng (góc thứ nhất)', function () {
  var S = sim(), s = { size: [1, 2, 2], add: [[0, 0, 0, 1, 1, 2], [0, 1, 0, 1, 2, 1]] };   // phần cao nằm phía sau (z = 0)
  var left = S.projection(s, 'left'), top = S.projection(s, 'top');
  assert.ok(seg(left).indexOf('1 1 2 1 v') >= 0, 'bậc nằm bên phải hình chiếu cạnh: ' + seg(left));
  assert.ok(seg(left).indexOf('0 0 0 2 v') >= 0);
  assert.ok(seg(left).indexOf('2 0 2 1 v') === -1);
  assert.ok(seg(top).indexOf('0 1 1 1 v') >= 0);   // vạch chia: nửa trên (sau) cao, nửa dưới (trước) thấp
});
test('hình chiếu: hình trục đo chỉ vẽ cạnh thật, mặt kề đồng phẳng không có đường chia', function () {
  var S = sim();
  var one = S.isoDrawing({ size: [1, 1, 1], add: [[0, 0, 0, 1, 1, 1]] });
  assert.strictEqual(one.faces.length, 3);
  assert.strictEqual(uniq([].concat.apply([], one.faces.map(function (f) { return f.edges3; }))).length, 9);
  var two = S.isoDrawing({ size: [2, 1, 1], add: [[0, 0, 0, 2, 1, 1]] });
  assert.strictEqual(two.faces.length, 5);
  var e = uniq([].concat.apply([], two.faces.map(function (f) { return f.edges3; })));
  assert.strictEqual(e.length, 12);
  assert.strictEqual(e.indexOf('1,1,0,1,1,1'), -1);
  two.faces.forEach(function (f) { assert.strictEqual(f.pts.length, 4); });
});
test('hình chiếu: mọi vật thể mẫu hợp lệ, tên không trùng, ba hình cùng khớp kích thước (đường gióng)', function () {
  var S = sim();
  assert.ok(S.SOLIDS.length >= 6);
  assert.strictEqual(new Set(S.SOLIDS.map(function (s) { return s.name; })).size, S.SOLIDS.length);
  S.SOLIDS.forEach(function (s) {
    var f = S.projection(s, 'front'), t = S.projection(s, 'top'), l = S.projection(s, 'left');
    assert.deepStrictEqual([f.w, f.h], [s.size[0], s.size[1]], s.id);
    assert.deepStrictEqual([t.w, t.h], [s.size[0], s.size[2]], s.id);
    assert.deepStrictEqual([l.w, l.h], [s.size[2], s.size[1]], s.id);
    [f, t, l].forEach(function (p) { assert.ok(p.lines.length >= 4, s.id); });
  });
  assert.ok(S.SOLIDS.some(function (s) { return ['front', 'top', 'left'].some(function (v) { return S.projection(s, v).lines.some(function (x) { return x.hidden; }); }); }));
});
test('hình chiếu: câu đố chọn hình chiếu cạnh có 4 phương án khác nhau, đúng một phương án đúng', function () {
  var S = sim(), pos = {};
  for (var s = 1; s <= 150; s++) {
    var q = S.sideQuiz(s), key = S.viewKey(S.projection(q.solid, 'left'));
    assert.strictEqual(q.options.length, 4);
    var keys = q.options.map(S.viewKey);
    assert.strictEqual(new Set(keys).size, 4, 'seed ' + s);
    assert.strictEqual(keys[q.answer], key);
    pos[q.answer] = 1;
  }
  assert.strictEqual(Object.keys(pos).length, 4);
  assert.deepStrictEqual(S.sideQuiz(9), S.sideQuiz(9));
});

// ---------- thứ tự phương án trong bài học ----------
test('thứ tự phương án: câu fix giữ nguyên, câu thường xáo cố định theo mã câu', function () {
  var CN = fresh(), seen = {};
  assert.deepStrictEqual(CN.optionOrder({ fix: 1 }, 'x:1:1:0'), [0, 1, 2, 3]);
  for (var i = 0; i < 60; i++) {
    var o = CN.optionOrder({}, 'b:1:1:' + i);
    assert.deepStrictEqual(o.slice().sort(), [0, 1, 2, 3]);
    assert.deepStrictEqual(CN.optionOrder({}, 'b:1:1:' + i), o);
    seen[o.join('')] = 1;
  }
  assert.ok(Object.keys(seen).length >= 12, 'các mã câu khác nhau phải cho các thứ tự khác nhau');
});
test('thứ tự phương án: dữ liệu thật, đáp án đúng rải đều A–D (cả toàn bộ lẫn từng sách) và vẫn trỏ đúng phương án', function () {
  var CN = fresh(), root = path.join(__dirname, '..'), w = {}, tot = [0, 0, 0, 0], per = {}, n = 0;
  vm.runInNewContext(fs.readFileSync(path.join(root, 'js', 'cn', 'manifest.js'), 'utf8'), { window: w });
  var reg = {}, box = { CN: { chapter: function (d) { reg[d.book + ':' + d.ch] = d; }, hsg: function () {} } };
  vm.createContext(box);
  Object.keys(w.CN_MANIFEST.chapters).forEach(function (k) {
    vm.runInContext(fs.readFileSync(path.join(root, w.CN_MANIFEST.chapters[k].file), 'utf8'), box);
    var d = reg[k];
    d.lessons.forEach(function (ls) {
      (ls.qs || []).forEach(function (q, i) {
        if (q.t !== 'mc') return;
        var ord = CN.optionOrder(q, d.book + ':' + d.ch + ':' + ls.no + ':' + i), pos = ord.indexOf(q.a);
        assert.strictEqual(q.o[ord[pos]], q.o[q.a]);
        if (q.fix) assert.strictEqual(pos, q.a);
        tot[pos]++; n++; (per[d.book] = per[d.book] || [0, 0, 0, 0])[pos]++;
      });
    });
  });
  tot.forEach(function (c, p) { assert.ok(c / n >= 0.2 && c / n <= 0.3, 'vị trí ' + 'ABCD'.charAt(p) + ' chiếm ' + Math.round(100 * c / n) + ' %'); });
  Object.keys(per).forEach(function (b) {
    var m = per[b].reduce(function (a, c) { return a + c; }, 0);
    per[b].forEach(function (c, p) { assert.ok(c / m >= 0.15 && c / m <= 0.36, b + ' vị trí ' + 'ABCD'.charAt(p) + ' chiếm ' + Math.round(100 * c / m) + ' %'); });
  });
});

// ---------- lời giải ý đúng/sai: bỏ chữ "Đúng."/"Sai." đầu câu khi bảng kết quả đã có nhãn ĐÚNG/SAI ----------
test('lời giải đúng/sai: bỏ từ phán quyết đầu câu khi khớp đáp án, giữ nguyên các trường hợp còn lại', function () {
  var CN = fresh();
  assert.strictEqual(CN.trimVerdict('Đúng. Đây là các lĩnh vực của khoa học tự nhiên.', true), 'Đây là các lĩnh vực của khoa học tự nhiên.');
  assert.strictEqual(CN.trimVerdict('Sai. Công nghệ là giải pháp, quy trình.', false), 'Công nghệ là giải pháp, quy trình.');
  assert.strictEqual(CN.trimVerdict('Sai. Nhưng lệch đáp án.', true), 'Sai. Nhưng lệch đáp án.');       // mâu thuẫn dữ liệu: không che
  assert.strictEqual(CN.trimVerdict('Đúng theo bài.', true), 'Đúng theo bài.');                          // không phải mẫu "Đúng. "
  assert.strictEqual(CN.trimVerdict('Đúng.', true), '');                                                 // chỉ có phán quyết: bỏ hẳn (nhãn ĐÚNG đã đủ)
  assert.strictEqual(CN.trimVerdict('Sai.', true), 'Sai.');                                              // lệch đáp án thì giữ
  assert.strictEqual(CN.trimVerdict('', false), '');
  assert.strictEqual(CN.trimVerdict(undefined, true), '');
});
test('lời giải đúng/sai: dữ liệu thật, lời giải bắt đầu bằng Đúng./Sai. luôn khớp đáp án đã lưu và sau khi bỏ không còn lặp phán quyết', function () {
  var CN = fresh(), root = path.join(__dirname, '..'), w = {}, n = 0, cut = 0;
  vm.runInNewContext(fs.readFileSync(path.join(root, 'js', 'cn', 'manifest.js'), 'utf8'), { window: w });
  var reg = {}, box = { CN: { chapter: function (d) { reg[d.book + ':' + d.ch] = d; }, hsg: function () {} } };
  vm.createContext(box);
  Object.keys(w.CN_MANIFEST.chapters).forEach(function (k) {
    vm.runInContext(fs.readFileSync(path.join(root, w.CN_MANIFEST.chapters[k].file), 'utf8'), box);
    reg[k].lessons.forEach(function (ls) {
      (ls.qs || []).forEach(function (q) {
        if (q.t !== 'tf') return;
        q.it.forEach(function (it) {
          var m = /^(Đúng|Sai)\.\s/.exec(it[2] || '');
          if (m) assert.strictEqual(m[1] === 'Đúng', !!it[1], 'lời giải mâu thuẫn đáp án: ' + it[2].slice(0, 60));
          var t = CN.trimVerdict(it[2], !!it[1]);
          n++; if (t !== it[2]) { cut++; assert.ok(!/^(Đúng|Sai)(\.|$)/.test(t) || /^(Đúng|Sai)\.\s+(Đúng|Sai)\./.test(it[2]), 'chưa bỏ: ' + t.slice(0, 40)); }
        });
      });
    });
  });
  assert.ok(n > 600 && cut / n > 0.9, 'bỏ được ' + cut + '/' + n);
});

// ---------- tìm kiếm (js/cn/cn-search-core.js) ----------
function se() { return require(path.join(__dirname, '..', 'js', 'cn', 'cn-search-core.js')); }
function doc(type, title, body, extra) {
  var d = { type: type, track: 'ind', title: title, crumb: '', href: title, body: body };
  Object.keys(extra || {}).forEach(function (k) { d[k] = extra[k]; });
  return d;
}
function titles(r) { return r.results.map(function (x) { return x.doc.title; }); }
test('tìm kiếm: low chữ thường, gộp hai kiểu đặt dấu thanh, chỉ số về số thường, giữ độ dài', function () {
  var F = se();
  assert.strictEqual(F.low('Hoà BÌNH'), F.low('hòa bình'));
  assert.strictEqual(F.low('thuỷ sản'), F.low('thủy sản'));
  assert.strictEqual(F.low('khoẻ'), F.low('khỏe'));
  assert.strictEqual(F.low('P₂O₅ và cm³'), 'p2o5 và cm3');
  assert.strictEqual(F.low('Đòn bẩy'.normalize('NFD')), 'đòn bẩy');
  ['Hoà thuận, khoẻ mạnh', 'Động cơ ĐỐT TRONG', 'P₂O₅ ≈ 5 %'].forEach(function (s) {
    assert.strictEqual(F.low(s).length, s.normalize('NFC').length, s);
    assert.strictEqual(F.fold(F.low(s)).length, s.normalize('NFC').length, s);
  });
});
test('tìm kiếm: fold bỏ dấu tiếng Việt và đ thành d', function () {
  assert.strictEqual(se().fold('đòn bẩy ở động cơ, thủy sản ưu tiên'), 'don bay o dong co, thuy san uu tien');
});
test('tìm kiếm: plain bỏ thẻ, giải mã thực thể, nối chỉ số dưới vào chữ', function () {
  var F = se();
  assert.strictEqual(F.plain('<p>H<sub>2</sub>O &lt; 5&nbsp;kg &amp; hơn</p><ul><li>a</li><li><b>b</b>c</li></ul>'), 'H2O < 5 kg & hơn a bc');
  assert.strictEqual(F.plain('H_{2}O và x^{2}<br>dòng hai'), 'H2O và x2 dòng hai');
  assert.strictEqual(F.plain('<svg><text x="1">ĐCT</text><text>ĐCD</text></svg>'), 'ĐCT ĐCD');
  assert.strictEqual(F.plain('<div class="key"><b class="lbl">Ghi nhớ</b>Công nghệ là <b>giải pháp</b>.</div>'), 'Ghi nhớ Công nghệ là giải pháp.');
  assert.strictEqual(F.plain(undefined), '');
});
test('tìm kiếm: tài liệu từ chương, đề HSG và mô phỏng có đường dẫn đúng chỗ', function () {
  var F = se(), book = { id: 'cn10-tk', track: 'ind', grade: 10, short: 'Thiết kế và Công nghệ', chapters: [{ ch: 2, title: 'Vẽ kĩ thuật', lessons: [[9, 'Hình chiếu vuông góc']] }] };
  var d = F.chapterDocs({ book: 'cn10-tk', ch: 2, title: 'Vẽ kĩ thuật', lead: '', lessons: [
    { no: 9, title: 'Hình chiếu vuông góc', aim: 'mục tiêu alpha', html: '<p>nội dung beta</p>', ex: [{ q: '<p>đề gamma</p>', a: 'giải delta' }], qs: [{ t: 'mc', q: 'hỏi epsilon', o: ['zeta', 'b', 'c', 'd'], a: 0, why: 'vì eta' }, { t: 'tf', q: 'xét theta', it: [['ý iota', 1, 'vì kappa'], ['b', 0, ''], ['c', 0, ''], ['d', 1, '']] }] },
    { no: 0, title: 'Tổng ôn sách', aim: '', html: '<p>x</p>', qs: [] }
  ] }, book);
  assert.deepStrictEqual(d.map(function (x) { return x.href; }), ['cn.html?b=cn10-tk&c=2#b9', 'cn.html?b=cn10-tk&c=2#tong-on']);
  assert.deepStrictEqual([d[0].type, d[0].track, d[0].title, d[1].title], ['bai', 'ind', 'Bài 9 · Hình chiếu vuông góc', 'Tổng ôn sách']);
  assert.ok(/Thiết kế và Công nghệ · Chương 2/.test(d[0].crumb));
  ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta', 'eta', 'theta', 'iota', 'kappa'].forEach(function (w) { assert.ok(d[0].body.indexOf(w) >= 0, w); });
  var h = F.hsgDocs({ id: 'hsg-ind-1', track: 'ind', title: 'Đề số 1', qs: [{ no: 2, scope: 'Công nghệ 11 · Bài 3', text: '<p>câu lambda</p>', parts: [{ k: 'a', text: 'ý mu', ans: '<ul><li>đáp nu</li></ul>', rub: [['mốc', 1]] }] }] });
  assert.deepStrictEqual([h[0].type, h[0].href, h[0].title, h[0].crumb], ['hsg', 'cong-nghe-hsg.html?id=hsg-ind-1#eq2', 'Đề số 1 · Câu 2', 'Đề tự luận HSG · Công nghệ 11 · Bài 3']);
  ['lambda', 'mu', 'nu'].forEach(function (w) { assert.ok(h[0].body.indexOf(w) >= 0, w); });
  var m = F.simDocs([{ id: 'x', title: 'Mô phỏng X', at: [['cn10-tk', 2, 9]], desc: 'mô tả omicron', keys: 'từ khóa pi' }], [book]);
  assert.deepStrictEqual([m[0].type, m[0].track, m[0].href, m[0].crumb], ['sim', 'ind', 'cong-nghe-mo-phong.html?s=x', 'Mô phỏng · Thiết kế và Công nghệ · Bài 9']);
  assert.ok(/omicron/.test(m[0].body) && /pi/.test(m[0].body));
});
test('tìm kiếm: không dấu khớp mọi dấu; có dấu thì phải đúng dấu; chỉ khớp từ đầu chữ', function () {
  var F = se(), D = [doc('bai', 'Điện trở', 'linh kiện cản trở dòng điện'), doc('bai', 'Trò chơi', 'cơm nắm')];
  assert.deepStrictEqual(titles(F.search(D, 'dien tro')), ['Điện trở']);
  assert.deepStrictEqual(titles(F.search(D, 'tro')).length, 2);
  assert.deepStrictEqual(titles(F.search(D, 'trở')), ['Điện trở']);
  assert.deepStrictEqual(titles(F.search(D, 'ơm')), []);
  assert.deepStrictEqual(titles(F.search(D, 'co')), ['Trò chơi']);
  assert.deepStrictEqual(titles(F.search(D, 'ĐIỆN')), ['Điện trở']);
});
test('tìm kiếm: phải đủ mọi từ; ô trống không ra gì', function () {
  var F = se(), D = [doc('bai', 'Điện trở', 'linh kiện')];
  assert.strictEqual(F.search(D, 'điện trở xyz').total, 0);
  assert.strictEqual(F.search(D, '   ').total, 0);
  assert.strictEqual(F.search(D, '?!').total, 0);
  assert.deepStrictEqual(F.search(D, 'Điện, TRỞ!').terms, ['điện', 'trở']);
});
test('tìm kiếm: tiêu đề đứng trên nội dung, cụm từ liền nhau đứng trên từ rời', function () {
  var F = se();
  var D = [doc('bai', 'Bài khác', 'động cơ động cơ động cơ'), doc('bai', 'Động cơ', 'x'), doc('bai', 'Rời', 'cổng nhà có mạch logic'), doc('bai', 'Liền', 'đây là cổng logic')];
  assert.strictEqual(titles(F.search(D, 'động cơ'))[0], 'Động cơ');
  assert.deepStrictEqual(titles(F.search(D, 'cổng logic')), ['Liền', 'Rời']);
});
test('tìm kiếm: lọc theo loại và định hướng, giới hạn số kết quả nhưng đếm đủ', function () {
  var F = se(), D = [];
  for (var i = 0; i < 7; i++) D.push(doc(i % 2 ? 'hsg' : 'bai', 'T' + i, 'phân bón', { track: i < 4 ? 'agr' : 'ind' }));
  assert.strictEqual(F.search(D, 'phan bon').total, 7);
  assert.strictEqual(F.search(D, 'phan bon', { type: 'hsg' }).total, 3);
  assert.strictEqual(F.search(D, 'phan bon', { track: 'ind' }).total, 3);
  assert.strictEqual(F.search(D, 'phan bon', { type: 'bai', track: 'agr' }).total, 2);
  var r = F.search(D, 'phan bon', { limit: 2 });
  assert.deepStrictEqual([r.total, r.results.length], [7, 2]);
});
test('tìm kiếm: đoạn trích bọc <mark> đúng chữ gốc và escape HTML', function () {
  var F = se(), long = new Array(60).join('chữ đệm ') + 'xem &lt;script&gt; rồi Điện trở màu ' + new Array(60).join('đuôi ');
  var r = F.search([doc('bai', 'Bài <1>', F.plain(long))], 'dien tro').results[0];
  assert.ok(r.snippet.indexOf('<mark>Điện</mark> <mark>trở</mark>') >= 0, r.snippet);
  assert.ok(r.snippet.indexOf('&lt;script&gt;') >= 0 && r.snippet.indexOf('<script>') < 0);
  assert.ok(r.snippet.indexOf('… ') === 0 && /…$/.test(r.snippet));
  assert.ok(r.snippet.replace(/<\/?mark>/g, '').length < 260);
  assert.strictEqual(r.title, 'Bài &lt;1&gt;');
});
test('tìm kiếm: dữ liệu thật nạp đủ và trả đúng bài cần tìm', function () {
  var F = se(), CN = require(path.join(__dirname, '..', 'js', 'cn', 'cn-core.js')), root = path.join(__dirname, '..');
  var BOOKS = require(path.join(root, 'js', 'cn', 'books.js')), S = sim(), w = {};
  vm.runInNewContext(fs.readFileSync(path.join(root, 'js', 'cn', 'manifest.js'), 'utf8'), { window: w });
  var reg = { chapters: {}, sets: {} }, box = { CN: { chapter: function (d) { reg.chapters[d.book + ':' + d.ch] = d; }, hsg: function (d) { reg.sets[d.id] = d; } } };
  vm.createContext(box);
  var docs = [], lessons = 0;
  Object.keys(w.CN_MANIFEST.chapters).forEach(function (k) {
    vm.runInContext(fs.readFileSync(path.join(root, w.CN_MANIFEST.chapters[k].file), 'utf8'), box);
    var d = reg.chapters[k], b = BOOKS.filter(function (x) { return x.id === d.book; })[0];
    lessons += d.lessons.length; docs = docs.concat(F.chapterDocs(d, b));
  });
  var hsg = 0;
  w.CN_MANIFEST.hsg.forEach(function (e) { vm.runInContext(fs.readFileSync(path.join(root, e.file), 'utf8'), box); hsg += e.qs; docs = docs.concat(F.hsgDocs(reg.sets[e.id])); });
  docs = docs.concat(F.simDocs(S.SIMS, BOOKS));
  assert.strictEqual(docs.length, lessons + hsg + S.SIMS.length);
  assert.strictEqual(new Set(docs.map(function (d) { return d.href; })).size, docs.length);
  var top = function (q, n) { return F.search(docs, q).results.slice(0, n || 3).map(function (x) { return x.doc.href; }); };
  assert.ok(top('hinh chieu vuong goc').indexOf('cn.html?b=cn10-tk&c=2#b9') >= 0, String(top('hinh chieu vuong goc')));
  assert.ok(top('fcr', 6).indexOf('cong-nghe-mo-phong.html?s=thuc-an') >= 0, String(top('fcr', 6)));
  assert.ok(top('vạch màu điện trở').indexOf('cong-nghe-mo-phong.html?s=dien-tro') >= 0, String(top('vạch màu điện trở')));
  assert.ok(F.search(docs, 'thủy sản').total >= 20);
  assert.strictEqual(F.search(docs, 'thủy sản').total, F.search(docs, 'thuỷ sản').total);
  assert.ok(CN);
});

// ---------- chạy ----------
var failed = 0;
tests.forEach(function (t) {
  try { t[1](); console.log('ok   - ' + t[0]); }
  catch (e) { failed++; console.log('FAIL - ' + t[0] + '\n         ' + String(e && e.message || e).split('\n')[0]); }
});
console.log(failed ? 'FAILED ' + failed + '/' + tests.length : 'OK');
process.exit(failed ? 1 : 0);
