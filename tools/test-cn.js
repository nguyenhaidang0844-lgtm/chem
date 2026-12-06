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

// ---------- chạy ----------
var failed = 0;
tests.forEach(function (t) {
  try { t[1](); console.log('ok   - ' + t[0]); }
  catch (e) { failed++; console.log('FAIL - ' + t[0] + '\n         ' + String(e && e.message || e).split('\n')[0]); }
});
console.log(failed ? 'FAILED ' + failed + '/' + tests.length : 'OK');
process.exit(failed ? 1 : 0);
