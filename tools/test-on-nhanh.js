'use strict';
/* Kiểm thử hai trang ôn nhanh (tieng-anh-on-nhanh.html, vat-ly-on-nhanh.html). Chạy: node tools/test-on-nhanh.js -> "OK", mã thoát 0.
   Phần Vật lý tính lại từng đáp số trả lời ngắn và ví dụ trong thẻ từ số liệu của đề. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..');
function read(f) { return fs.readFileSync(path.join(ROOT, f), 'utf8'); }
function load(data) {
  var ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  ['js/engine.js', 'js/render.js', data].forEach(function (f) { vm.runInContext(read(f), ctx, { filename: f }); });
  return ctx;
}
function near(a, b, tol, m) { assert(Math.abs(a - b) <= tol, m + ': tính được ' + a + ', trang ghi ' + b); }

function check(page, data) {
  var ctx = load(data), D = ctx.ONNHANH, C = ctx.Chem, R = ctx.Render, html = read(page), n = 0, pos = [0, 0, 0, 0];
  var ids = (html.match(/data-quiz="([^"]+)"/g) || []).map(function (s) { return s.slice(11, -1); });
  assert.deepStrictEqual(ids.slice().sort(), Object.keys(D).sort(), page + ': ô tự kiểm tra và dữ liệu không khớp');
  ids.forEach(function (id) {
    var so = html.match(new RegExp('\\((\\d+) câu\\)</summary><div>(?:(?!</details>)[\\s\\S])*?data-quiz="' + id + '"'));
    assert.strictEqual(+so[1], D[id].length, id + ': số câu ghi ở tiêu đề');
    D[id].forEach(function (q, i) {
      var ten = id + ' câu ' + (i + 1), a; n++;
      if (q.type === 'mcq') {
        assert.strictEqual(q.options.length, 4, ten); assert.strictEqual(new Set(q.options).size, 4, ten);
        assert(q.correct >= 0 && q.correct < 4 && q.explain, ten); pos[q.correct]++; a = q.correct;
      } else if (q.type === 'tf') {
        assert.strictEqual(q.items.length, 4, ten); q.items.forEach(function (x) { assert(x.t && x.explain && typeof x.a === 'boolean', ten); });
        a = q.items.map(function (x) { return x.a; });
      } else { assert(q.explain && typeof q.answer === 'number' && q.tol > 0, ten); a = C.fmt(q.answer, 4); assert(a.length <= 5, ten); }
      assert.strictEqual(C.scoreQuestion(q, a), q.type === 'tf' ? 1 : 0.25, ten + ': đáp án đúng phải được chấm đúng');
      ['open', 'checked'].forEach(function (st) { var h = R.questionHTML(q, 0, a, st); assert(!/undefined|NaN|\^\{|_\{/.test(h), ten + ': ' + h.slice(0, 200)); });
    });
  });
  // Liên kết trong trang và file đi kèm
  (html.match(/href="#[^"]+"/g) || []).forEach(function (h) { var k = h.slice(7, -1); assert(html.indexOf('id="' + k + '"') > 0, page + ' thiếu #' + k); });
  (html.match(/(?:href|src)="(?!https?:|#)[^"]+"/g) || []).forEach(function (h) { var f = h.replace(/^\w+="|"$/g, '').split('?')[0]; assert(fs.existsSync(path.join(ROOT, (f).split('#')[0])), page + ' thiếu file ' + f); });
  assert(!/⟦|⟧|~\{|\^\{|undefined/.test(html), page + ': còn sót kí hiệu soạn thảo');
  assert(Math.max.apply(null, pos) - Math.min.apply(null, pos) <= 2, page + ': vị trí đáp án lệch ' + pos);
  return { D: D, n: n, pos: pos, html: html };
}

var anh = check('tieng-anh-on-nhanh.html', 'js/on/anh-data.js');
Object.keys(anh.D).forEach(function (k) { anh.D[k].forEach(function (q) {
  var h = load('js/on/anh-data.js').Render.questionHTML(q, 0, 0, 'checked');
  assert(!/<sub>/.test(h), 'Tiếng Anh ' + k + ': chữ liền số bị đổi thành chỉ số dưới: ' + q.text);
}); });

var ly = check('vat-ly-on-nhanh.html', 'js/on/ly-data.js'), L = ly.D;
var R = 8.31, k = 1.38e-23, e = 1.6e-19, lam = 3.34e5, c = 4200;
function ans(id, i) { assert.strictEqual(L[id][i].type, 'short', id + i); return L[id][i]; }
function so(id, i, v) { var q = ans(id, i); near(v, q.answer, q.tol, id + ' câu ' + (i + 1)); }
so('c2', 1, 900 + 1.5e5 * (6 - 2) * 1e-3);
so('c3', 0, 60 * 7 * 60 / (0.25 * (46 - 22)));
so('c4', 0, (lam * 0.2 + 0.2 * c * 50) / 1000);
so('c4', 2, Math.max(0, (0.3 * c * 30 - lam * 0.15) / (0.45 * c)));
so('c5', 2, 1e5 * 800 / (1e5 + 10 * 10 / 40e-4));
so('c6', 1, 300 * 6 / 4 - 273);
so('c6', 2, 1.5e5 * 8.31e-3 / (R * 300) * 32);
so('c7', 2, 1.5 * k * 400 / e);
assert.strictEqual(L.c6[0].options[L.c6[0].correct], 'tăng 1,5 lần.'); near(3 / 2, 1.5, 0, 'tỉ số V');
(function () { var P = 100, P0 = 20; assert((2 * P - P0) / (P - P0) > 2); assert.strictEqual(L.c3[2].items.map(function (x) { return x.a ? 'D' : 'S'; }).join(''), 'DSDD'); })();
// Ví dụ trong thẻ: [đoạn chữ phải có trong trang, giá trị tính lại, giá trị ghi, sai số]
var chu = ly.html.replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<i>\/<\/i>/g, '/').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
[
  ['ΔU = 500 − 200 = 300 J', 500 - 2e5 * 1e-3, 300, 1e-9],
  ['nên t ≈ 23,6 °C', (0.2 * 380 * 100 + 0.38 * c * 20) / (0.2 * 380 + 0.38 * c), 23.6, 0.05],
  ['= 80 s', 80 * 180 / 180, 80, 1e-9],
  ['Q1 = 33 400 J, Q2 = 67 200 J', lam * 0.1, 33400, 1e-6],
  ['≈ 16,1 °C', (0.4 * c * 40 - lam * 0.1) / (0.5 * c), 16.1, 0.05],
  ['= 1,2·10^5 Pa', 1e5 + 100 / 50e-4, 1.2e5, 1e-6],
  ['= 480 K = 207 °C', 300 * 8 / 5 - 273, 207, 1e-9],
  ['≈ 0,802 mol', 2e5 * 0.01 / (R * 300), 0.802, 0.0005],
  ['≈ 25,7 g', 2e5 * 0.01 / (R * 300) * 32, 25.7, 0.05],
  ['= 2,5·10^5 Pa', 1e5 * (2 + 30 * 0.1) / 2, 2.5e5, 1e-6],
  ['≈ 0,039 eV', 1.5 * k * 300 / e, 0.039, 0.0005],
  ['= 6,21·10^−21 J'.replace('−', '-'), 1.5 * k * 300, 6.21e-21, 1e-24],
  ['≈ 100 K, T2 ≈ 400 K', 623 / (1.5 * 0.5 * R), 100, 0.5],
  ['≈ 1579 m/s', Math.sqrt(3 * R * 400 / 0.004), 1579, 0.5],
  ['khoảng 7 lần', 2.26e6 / lam, 7, 0.5]
].forEach(function (x) { assert(chu.indexOf(x[0]) >= 0, 'không thấy ví dụ: ' + x[0]); near(x[1], x[2], x[3], x[0]); });
near(0.4 * c * 40, 67200, 1e-6, 'Q2');
// Bảng trọng tâm: đủ 40 lệnh hỏi, khớp con số ghi ở tên thẻ
var bang = ly.html.match(/<table class="on-bang on-dt">[\s\S]*?<\/table>/)[0], tong = 0, m, re = /<td>Thẻ (\d)[^<]*<\/td><td>(\d+)<\/td>/g;
while ((m = re.exec(bang))) { tong += +m[2]; assert(ly.html.indexOf('<h2><span>' + m[1] + '</span>') > 0); assert(new RegExp('<h2><span>' + m[1] + '</span>[^<]*<em>' + m[2] + '/40</em>').test(ly.html), 'thẻ ' + m[1]); }
assert.strictEqual(tong, 40);

var home = read('index.html');
assert(home.indexOf('href="tieng-anh.html"') > 0 && read('js/mon/ly.js').indexOf("link: 'vat-ly-on-nhanh.html'") > 0 && read('js/mon/anh.js').indexOf("link: 'tieng-anh-on-nhanh.html'") > 0, 'trang chủ hoặc trang Vật lý chưa dẫn vào trang ôn nhanh');
console.log('OK: Tiếng Anh ' + anh.n + ' câu (A–D: ' + anh.pos.join(', ') + '), Vật lý ' + ly.n + ' câu (A–D: ' + ly.pos.join(', ') + '), đáp số tính lại khớp.');
