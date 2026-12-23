'use strict';
/* Kiểm thử Săn quái Hóa 12 (js/hoa/*.js). Chạy: node tools/test-hoa-game.js -> "OK", mã thoát 0. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..'), ctx = {};
ctx.window = ctx; vm.createContext(ctx);
fs.readFileSync(path.join(ROOT, 'hoa-san-quai.html'), 'utf8').match(/js\/[\w\/-]+\.js/g).filter(function (f) { return !/firebase|backend|gate|den\.js|hinh|choi|quai\.js/.test(f); })
  .forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); });
var C = ctx.Chem, SQ = ctx.SanQuai, KIND = { m: 'mcq', t: 'tf', s: 'short' }, loi = [];
function cau(ma) { var c = /^(\d+)([mts])(\d+)$/.exec(ma); assert(c, 'mã câu ' + ma); var q = C.Exams.parts('de' + c[1])[KIND[c[2]]][c[3] - 1]; assert(q, 'không có câu ' + ma); return q; }
function chu(s, o) { assert(typeof s === 'string' && s.length && !/undefined|NaN|Infinity|\[object/.test(s), o + ': ' + s); assert.strictEqual((s.match(/\*/g) || []).length % 2, 0, o + ' lẻ dấu *: ' + s); }

// ---------- Một câu hỏi nhanh có hợp lệ không ----------
function hop(a, o) {
  chu(a[1], o);
  if (a[0] === 'chon') { assert(a[2].length >= 2 && a[2].length <= 4, o); a[2].forEach(function (x) { chu(x, o); }); assert.strictEqual(new Set(a[2]).size, a[2].length, o + ' trùng phương án: ' + a[2].join(' | ')); if (a[3]) chu(a[3], o); }
  else if (a[0] === 'ghep') { assert(a[2].length >= 3, o); [0, 1].forEach(function (i) { assert.strictEqual(new Set(a[2].map(function (p) { return p[i]; })).size, a[2].length, o); }); a[2].forEach(function (p) { chu(p[0], o); chu(p[1], o); }); }
  else if (a[0] === 'xep') { assert(a[2].length >= 3, o); assert.strictEqual(new Set(a[2]).size, a[2].length, o + ': ' + a[2].join()); a[2].forEach(function (x) { chu(x, o); }); }
  else if (a[0] === 'loai') { assert(a[2].length >= 2 && a[3].length >= 3, o); var co = {}; a[3].forEach(function (x) { chu(x[0], o); assert(a[2][x[1]], o); co[x[1]] = 1; }); assert.strictEqual(Object.keys(co).length, a[2].length, o + ' có nhóm trống'); assert.strictEqual(new Set(a[3].map(function (x) { return x[0]; })).size, a[3].length, o); }
  else if (a[0] === 'so') { assert(isFinite(a[2]), o + ' ' + a[2]); if (a[4]) chu(a[4], o); assert(SQ.dungSo(a, SQ.hien(a[2])), o + ': đáp án hiện ra ' + SQ.hien(a[2]) + ' lại bị chấm sai so với ' + a[2]); }
  else assert.fail(o + ' loại lạ ' + a[0]);
}

// ---------- Khung nội dung ----------
var mucNho = C.Topics.list.filter(function (t) { return !t.gom; }), tongMeo = 0, tongCach = 0, phu = {};
assert.strictEqual(SQ.list().map(function (t) { return t.id; }).join(), mucNho.map(function (t) { return t.id; }).join());
SQ.list().forEach(function (t) {
  var k = {}; chu(t.quai, t.id); chu(t.loi, t.id);
  t.meo.forEach(function (m) {
    var o = t.id + '.' + m.k; assert(!k['m' + m.k], o + ' trùng khóa'); k['m' + m.k] = 1; tongMeo++;
    chu(m.t, o); chu(m.meo, o); chu(m.ro, o); assert(m.hoi.length, o); m.hoi.forEach(function (a) { hop(a, o); });
    m.q.split(' ').forEach(function (c) { cau(c); phu[c] = (phu[c] || 0) + 1; });
  });
  t.cach.forEach(function (m) {
    var o = t.id + '/' + m.k; assert(!k['c' + m.k], o + ' trùng khóa'); k['c' + m.k] = 1; tongCach++;
    chu(m.t, o); chu(m.dau, o); assert(m.buoc.length >= 3, o); m.buoc.forEach(function (b) { chu(b, o); });
    m.q.split(' ').forEach(function (c) { cau(c); phu[c] = (phu[c] || 0) + 1; });
    function mot(p, ten) { var x = m.lam(p); chu(x.de, ten); assert(x.b.length >= 2, ten); x.b.forEach(function (a) { hop(a, ten + ' ' + JSON.stringify(p)); }); return x; }
    mot(m.mau, o + ' mẫu');
    var khac = {}; for (var s = 1; s <= 400; s++) khac[mot(m.rand(C.makeRng(s * 7919)), o + ' #' + s).de] = 1;
    assert(Object.keys(khac).length >= 4, o + ' ít biến thể: ' + Object.keys(khac).length);
  });
  SQ.buoi(t).forEach(function (b) { assert(b.length >= 3 && b.length <= 5, t.id + ' buổi ' + b.length); });
  assert.strictEqual([].concat.apply([], SQ.buoi(t)).length, t.meo.length);
});
// Mọi câu thật đều có mẹo hoặc cách làm giải được
var tong = 0; mucNho.forEach(function (t) { t.q.forEach(function (c) { tong++; if (!phu[c]) loi.push(c); var g = SQ.goiY(c); assert.strictEqual(g.meo.length + g.cach.length, phu[c] || 0); }); });
assert.strictEqual(loi.length, 0, 'câu chưa có mẹo: ' + loi.join(' '));

// ---------- Cách làm áp vào câu thật phải ra đúng đáp án của đề ----------
function cuoi(id, p) { var a = id.split('/'), t = SQ.lay(a[0]), m = t.cach.filter(function (x) { return x.k === a[1]; })[0]; var b = m.lam(p || m.mau).b; return b[b.length - 1]; }
function gan(id, ma, dp, p) { var q = cau(ma), dap = q.answer; if (q.options) dap = parseFloat(String(q.options[q.answer]).replace(',', '.')); assert.strictEqual(C.fmt(cuoi(id, p)[2], dp), C.fmt(dap, dp), id + ' khác đáp án câu ' + ma); }
gan('ester/hieusuat', '24s6', 0); gan('ester/nguoc', '25s5', 1); gan('xaphong/muoi', '23s4', 1); gan('xaphong/btkl', '21s6', 1); gan('duong/guong', '24s5', 0);
gan('tinhbot/glucose', '21m17', 0); gan('tinhbot/ruou', '23s5', 0); gan('amine/dem', '25s3', 0); gan('amine/hcl', '23m14', 0); gan('peptide/M', '23m17', 0); gan('peptide/hon', '23s6', 1);
gan('peptide/demtri', '21s5', 0); gan('peptide/domino', '29s3', 0); gan('polymer/n', '21s1', 0); gan('polymer/mono', '22s6', 0); gan('pin/sdd', '26s4', 2); gan('pin/timE', '29m15', 3);
gan('pin/timE', '26s5', 2, { a: 'Zn', u: 'Cu', b: 'Ag' }); gan('pin/cong', '27s5', 3); gan('pin/sdd', '23m12', 2, { a: 'Fe', b: 'Ag' }); gan('dienphan/fe', '26s6', 2); gan('dienphan/cucl', '27s6', 2);
assert.strictEqual(cau('29m18').options[cau('29m18').answer], Math.round(cuoi('ester/haichang')[2]) + ' m³ và ' + Math.round(cuoi('ester/haichang', { v: 2000, a: 80, b: 80, hoi: 'H2' })[2]) + ' m³.');
assert(Math.abs(cuoi('tinhbot/ruou', { m: 10, pc: 93.15, hs: 60, k: 40 })[2] - 9918.75) < 1, 'câu 22t2 ý d');
assert.strictEqual(cuoi('aminoacid/huong')[2][0], 'cực dương'); assert.strictEqual(Math.round(cuoi('aminoacid/ketinh')[2]), 215);
assert.strictEqual(cuoi('vatlieu/ptc')[2], 62.5); assert.strictEqual(cuoi('vatlieu/ctpt')[2][0], 'polypropylene');
assert.strictEqual(cuoi('thedc/xep3')[2].join(' > '), 'Z > Y > X'); assert(/^Có/.test(cuoi('thedc/chay')[2][0]));
assert.strictEqual(cuoi('pin/truc')[2].filter(function (x) { return x !== 'Cu'; }).join(' < ') + '.', cau('26m16').options[cau('26m16').answer]);
assert.strictEqual(cuoi('pin/truc', { o: ['T', 'Z', 'Y', 'X'], v: [0, 1.1, 2, 2.46], d: [[0, 3], [0, 2], [1, 2]], t: 1 })[2].join(' < ') + '.', cau('27m16').options[cau('27m16').answer]);
assert.strictEqual(Math.round(cuoi('pin/den')[2]), 536); assert.strictEqual(C.fmt(cuoi('dienphan/bte')[2], 2), '1,24'); assert.strictEqual(C.fmt(cuoi('dienphan/ait')[2], 1), '6,4');
assert.strictEqual(cuoi('dienphan/so2a')[2][0], 'Cl2 và O2'); assert.strictEqual(cuoi('dienphan/so2a', { a: 0.1, b: 0.2 })[2][0], 'chỉ Cl2');

// ---------- Đếm lại đồng phân bằng cách liệt kê hẳn ra ----------
(function () {
  var GOC = [0, 1, 1, 2, 4, 8];
  for (var n = 3; n <= 5; n++) for (var b = 1; b <= 3; b++) {
    var g = []; for (var i = 1; i <= n; i++) for (var j = 0; j < GOC[i]; j++) g.push([i, i + '.' + j]);
    var co = new Set(); (function di(d, c, t) { if (d === b) { if (c === n) co.add(t.slice().sort().join()); return; } g.forEach(function (x) { if (c + x[0] <= n) di(d + 1, c + x[0], t.concat(x[1])); }); })(0, 0, []);
    if (!co.size) continue;
    assert.strictEqual(cuoi('amine/dem', { n: n, b: b })[2], co.size, 'amine C' + n + ' bậc ' + b);
  }
  // α-amino acid no: H2N–C(R)(R’)–COOH, R và R’ có thể là H
  var aa = [], H0 = [1, 1, 1, 2]; for (var p = 0; p <= 3; p++) for (var q = p; q <= 3 - p; q++) for (var u = 0; u < H0[p]; u++) for (var v = 0; v < H0[q]; v++) aa.push([2 + p + q, p + '.' + u + '/' + q + '.' + v]);
  [6, 7, 8, 9].forEach(function (c) { var k = 0; aa.forEach(function (x) { aa.forEach(function (y) { aa.forEach(function (z) { if (x[0] + y[0] + z[0] === c) k++; }); }); }); assert.strictEqual(cuoi('peptide/demtri', { c: c })[2], k, 'tripeptide C' + c); });
})();

// ---------- Lịch ôn, hàng đợi, chọn câu ----------
var m = SQ.cham(null, true, 100); assert.deepStrictEqual(Array.from(m), [1, 101, 1, 0]); assert.deepStrictEqual(Array.from(SQ.cham(m, true, 100)), [1, 101, 2, 0]);
m = SQ.cham(m, true, 101); assert.strictEqual(m[1], 104); m = SQ.cham(m, false, 104); assert.deepStrictEqual(Array.from(m), [0, 104, 3, 1]); assert.deepStrictEqual(Array.from(SQ.cham(m, true, 104, true)), [1, 105, 3, 1]);
assert.strictEqual(SQ.chuoi([5, 6, 7], 7), 3); assert.strictEqual(SQ.chuoi([5, 6, 7], 8), 3); assert.strictEqual(SQ.chuoi([5, 6, 7], 9), 0);
var h = SQ.hang(['a', 'b', 'c', 'd', 'e']); h.sai(); assert.strictEqual(h.nay().x, 'b'); h.dung(); h.dung(); h.dung(); assert.strictEqual(h.nay().x, 'a'); h.dung(); h.dung(); assert.strictEqual(h.xong(), 5); assert(!h.nay());
var t0 = SQ.lay('thedc'), D = {}, dem = 0; while (!SQ.tienDo(t0, D).xong) { var tr = SQ.chonTran(t0, D, C.makeRng(dem + 1), 10); assert(tr.length && new Set(tr).size === tr.length); tr.forEach(function (c) { D['q:' + c] = SQ.cham(D['q:' + c], true, 1); }); assert(++dem < 9); }
assert.strictEqual(dem, 4); assert.strictEqual(SQ.tienDo(t0, D).sao, 3); assert.strictEqual(SQ.canOn(D, 2).length, 31); assert.strictEqual(SQ.canOn(D, 1).length, 0);
var q1 = { type: 'tf', items: [{ a: true }, { a: false }, { a: true }, { a: true }] }; assert.strictEqual(SQ.dungCau(q1, [true, false, true, false]), 3);
console.log('OK: 12 quái, ' + tongMeo + ' mẹo, ' + tongCach + ' cách làm, ' + tong + ' câu thật đều có mẹo hoặc cách làm đi kèm.');
