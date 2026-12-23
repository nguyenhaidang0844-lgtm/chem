'use strict';
/* Kiểm thử lõi dùng chung: kho câu, luật ra đề, chấm điểm, lưu trên máy, cho MỌI môn khai trong js/chung/ds.js.
   Chạy: node tools/test-chung.js -> "OK", mã thoát 0. */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ROOT = path.join(__dirname, '..');
function may() { // một "trình duyệt" tối thiểu cho mỗi môn
  var kho = {}, c = { console: console, setTimeout: setTimeout, Promise: Promise };
  c.window = c; c.localStorage = { getItem: function (k) { return k in kho ? kho[k] : null; }, setItem: function (k, v) { kho[k] = String(v); }, removeItem: function (k) { delete kho[k]; } }; c.kho = kho;
  c.Khung = { esc: function (s) { return String(s); } };
  vm.createContext(c); c.nap = function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), c, { filename: f }); };
  ['js/engine.js', 'js/render.js', 'js/chung/ds.js', 'js/chung/kho.js', 'js/chung/luu.js'].forEach(c.nap); return c;
}
function mon(id, truoc) {
  var c = may(); if (truoc) truoc(c); var d = c.MON.lay(id); d.file.concat('js/mon/' + id + '.js').forEach(function (f) { assert(fs.existsSync(path.join(ROOT, f)), 'thiếu ' + f); c.nap(f); });
  var m = c.Kho.mon(id); assert(m, id + ' chưa khai'); if (m.sanSang) m.sanSang(); if (m.napHet) m.napHet(c.nap); return { c: c, m: m, K: c.Kho, C: c.Chem, l: c.Luu.mon(m) };
}
function dapAn(C, q) { return q.type === 'mcq' ? q.correct : q.type === 'tf' ? q.items.map(function (x) { return x.a; }) : q.type === 'short' ? C.fmt(q.answer, 4) : q.keys.slice(); }
var SEEDS = [1, 7, 123456, 987654321], tong = 0;

may().MON.ds.forEach(function (d) {
  var x = mon(d.id), m = x.m, K = x.K, C = x.C, ten = m.ten + ': ';
  assert(m.cau.length > 0, ten + 'kho rỗng'); if (m.dem) m.phan.forEach(function (l) { assert.strictEqual(m.dem(l, ''), m.cau.filter(function (q) { return q.loai === l; }).length, ten + 'manifest lệch số câu ' + l); }); assert.strictEqual(new Set(m.cau.map(function (q) { return q.id; })).size, m.cau.length, ten + 'trùng mã câu');
  // Đáp án gốc theo mã câu, để chắc rằng xáo xong vẫn trỏ đúng
  function goc(id) { return m.by[id].goc; }
  function soat(de, at) {
    var qs = K.dungCau(m, de), ans = {}; tong += qs.length;
    assert.strictEqual(new Set(de.ids).size, de.ids.length, at + 'trùng câu trong đề');
    assert.strictEqual(JSON.stringify(K.dungCau(m, JSON.parse(JSON.stringify(de)))), JSON.stringify(qs), at + 'cùng seed phải ra cùng đề (làm tiếp bài dở)');
    qs.forEach(function (q, i) {
      var g = goc(q.id), w = at + q.id + ' ';
      if (typeof g !== 'function') {
        if (q.type === 'mcq') { assert.strictEqual(q.options[q.correct], g.options[g.answer], w + 'lệch đáp án'); assert.strictEqual(q.options.slice().sort().join('|'), g.options.slice().sort().join('|'), w + 'mất phương án'); }
        if (q.type === 'tf') { var a = function (l) { return l.map(function (y) { return y.t + y.a; }); }; assert.strictEqual(a(q.items).sort().join('|'), a(g.items).sort().join('|'), w + 'lệch đúng/sai'); if (de.kieu !== 'hard' || K.noiY(g)) assert.strictEqual(a(q.items).join('|'), a(g.items).join('|'), w + 'đảo ý'); }
        if (q.type === 'short') assert.strictEqual(q.answer, g.answer, w);
      }
      if (q.type === 'mcq') {
        assert((q.options.length === 4 || q.id === 'de16.m12') && new Set(q.options).size === q.options.length && q.correct >= 0, w + 'phương án'); // đề gốc câu này chỉ có 3 phương án
        if (!q.luonXao && C.nhacChuCai(q.explain) && typeof g !== 'function') assert.strictEqual(q.options.join('|'), g.options.join('|'), w + 'lời giải nhắc chữ cái mà phương án bị xáo');
      }
      ans[i] = dapAn(C, q);
      assert(Math.abs(C.scoreQuestion(q, ans[i]) - C.fullScore(q)) < 1e-9, w + 'làm đúng mà không đủ điểm');
      ['open', 'checked'].forEach(function (st) { assert(!/undefined|NaN|\^\{|_\{|\[\[/.test(x.c.Render.questionHTML(q, i, ans[i], st)), w + 'hiển thị lỗi'); });
    });
    var kq = K.cham(m, de, qs, ans); assert.strictEqual(kq.dung, qs.length, at);
    if (kq.diem !== null) assert(Math.abs(kq.diem - (de.kieu === 'hard' ? 10 : m.thang)) < 1e-9 && kq.thang === (de.kieu === 'hard' ? 10 : m.thang), at + 'đúng hết được ' + kq.diem + '/' + kq.thang);
    assert.strictEqual(K.cham(m, de, qs, {}).dung, 0); return qs;
  }
  function dem(m, de) { var o = {}; de.ids.forEach(function (id) { var l = m.by[id].loai; o[l] = (o[l] || 0) + 1; }); return o; }
  var vung = ['']; m.chuong.forEach(function (c) { vung.push('c:' + c.id); (c.bai || []).forEach(function (b) { vung.push('b:' + b.id); }); });
  vung.forEach(function (pv) {
    var n = m.phan.reduce(function (a, l) { return a + K.loc(m, l, pv).length; }, 0); assert(n > 0, ten + (pv || 'cả môn') + ' không có câu nào'); if (pv) assert(K.tenPham(m, pv), ten + pv);
    m.phan.forEach(function (l) { SEEDS.slice(0, 2).forEach(function (s) { var de = K.dePhan(m, l, pv, s, x.l.gap); assert.strictEqual(de.ids.length, Math.min(m.khung[l], K.loc(m, l, pv).length), ten + pv + ' ' + l); if (de.ids.length) soat(de, ten + 'theo phần ' + pv + ' '); }); });
    var b = K.deBai(m, pv, 5); if (b.ids.length <= 300) soat(b, ten + 'cả bài ' + pv + ' ');
  });
  if (!m.khongDe) {
    if (!m.thu && !m.khongThu) SEEDS.forEach(function (s) { var de = K.deThu(m, s, x.l.gap); assert.deepStrictEqual(dem(m, de), JSON.parse(JSON.stringify(m.khung)), ten + 'đề thử sai cấu trúc'); soat(de, ten + 'đề thử '); });
    m.de.forEach(function (d2) {
      assert(d2.an || m.nhomDe.some(function (n) { return n.id === d2.nhom; }), ten + d2.id + ' không thuộc nhóm nào');
      SEEDS.slice(0, 2).forEach(function (s) {
        var de = K.deCo(m, d2.id, s, x.l.gap); soat(de, ten + d2.id + ' '); assert(de.phut > 0);
        if (d2.id !== 'dc') assert.deepStrictEqual(dem(m, de), JSON.parse(JSON.stringify(d2.khung || m.khung)), ten + d2.id + ' sai cấu trúc');
        if (!d2.tron && !d2.dung) assert.strictEqual(de.ids.join(), m.cau.filter(function (q) { return q.de === d2.id; }).map(function (q) { return q.id; }).join(), ten + d2.id + ' đổi thứ tự câu');
      });
    });
    if (m.thu) assert(K.deCua(m, m.thu), ten + 'thu');
    if (!m.khongHard) {
      var ng = K.nguon(m).map(function (y) { return y.pv; }); assert(ng.length > 1, ten + 'nguồn hardcore'); assert.strictEqual(new Set(K.nguon(m).map(function (y) { return y.ten; })).size, ng.length, ten + 'tên nguồn trùng');
      SEEDS.forEach(function (s) {
        var a = m.khongTuBoc ? K.deHard(m, ng.slice(0, 3), 1, s) : K.hardTuDong(m, s); soat(a, ten + 'hardcore tự bốc '); if (ng[0].charAt(0) === 'd' || m.khongTuBoc) assert.strictEqual(a.ids.length, m.soCau, ten + 'hardcore'); else assert.strictEqual(a.ids.length, K.demHard(m, ng, 0));
        [[ng.slice(0, 2), 1], [ng.slice(-2), 0], [ng, 2]].forEach(function (y) { var h = K.deHard(m, y[0], y[1], s); assert.strictEqual(h.ids.length, K.demHard(m, y[0], y[1]), ten + 'số câu khác số báo trước'); if (h.ids.length <= 300) soat(h, ten + 'hardcore '); });
      });
      if (ng[0].charAt(0) === 'd') { var bon = K.hardTuDong(m, 3), src = {}; bon.ids.forEach(function (id) { src[m.by[id].de] = 1; }); assert.strictEqual(Object.keys(src).length, Math.min(4, ng.length), ten + 'có đề không góp câu nào'); }
    }
  }
  var ra = K.dePhan(m, m.phan[0], '', 11, x.l.gap); ['phan', 'bai', 'thu', 'hard'].forEach(function (k) { if (((m.khongDe || m.khongThu) && k === 'thu') || ((m.khongDe || m.khongTuBoc) && k === 'hard')) return; var de = k === 'phan' ? ra : k === 'bai' ? K.deBai(m, vung[1], 1) : k === 'thu' ? (m.thu ? K.deCo(m, m.thu, 1) : K.deThu(m, 1)) : K.hardTuDong(m, 1), l2 = K.raLai(m, de, 99, x.l.gap); assert.strictEqual(l2.ids.length, de.ids.length, ten + 'ra đề lại ' + k); });

  // Lưu trên máy: câu sai vào danh sách, làm đúng thì ra; câu đã gặp nhường chỗ cho câu mới
  var l = x.l, loai = m.phan[0], kho = K.loc(m, loai, ''), can = m.khung[loai];
  l.cham([{ id: kho[0].id, dung: false }, { id: kho[1].id, dung: true }]); assert.strictEqual(l.dsSai().join(), kho[0].id); l.cham([{ id: kho[0].id, dung: true }]); assert.strictEqual(l.dsSai().length, 0);
  if (kho.length >= can * 2) {
    var gx = mon(d.id), l1 = gx.K.dePhan(gx.m, loai, '', 1, gx.l.gap); gx.l.cham(l1.ids.map(function (id) { return { id: id, dung: true }; }));
    var l3 = gx.K.dePhan(gx.m, loai, '', 2, gx.l.gap); assert.strictEqual(l3.ids.filter(function (id) { return l1.ids.indexOf(id) >= 0; }).length, 0, ten + 'câu cũ quay lại khi còn câu mới');
  }
  l.giu('thu', { de: ra, ans: { 0: 1 }, luc: 5 }); assert.strictEqual(l.dangLam().thu.de.ids.length, ra.ids.length); l.bo('thu'); assert(!l.dangLam().thu);
  console.log('✓ ' + m.ten + ': ' + m.cau.length + ' câu, ' + vung.length + ' phạm vi, ' + m.de.length + ' đề có sẵn');
});

// ---------- Chép lịch sử cũ ----------
var NGAY = '22/12/2026 20:15';
[['hoa', 'chem12.history.v1', [{ id: 'de21', title: 'Đề 21 · x', seed: 1, mode: 'luyen', total: 8.25, parts: {}, used: 900, date: NGAY }], { ma: 'de21', diem: 8.25, giay: 900 }],
  ['ly', 'ly12dc.history.v1', [{ date: NGAY, p: {}, total: 7 }], { ma: 'thu', diem: 7 }], ['su', 'su12.history.v1', [{ date: NGAY, mc: 40, ds: 6, total: 8, hard: true }], { ma: 'hard', diem: 8 }],
  ['dia', 'dia12.history.v1', [{ date: NGAY, p: {}, total: 9 }], { ma: 'thu', diem: 9 }], ['gdqp', 'gdqp12.history.v1', [{ date: NGAY, mc: 20, cl: 4, total: 5.33 }], { ma: 'thu', diem: 5.33, thang: 7.5 }],
  ['sinh', 'sinh12.history.v1', [{ id: 'si1', title: 'Đề 1', mode: 'thi', total: 6, used: 1200, date: NGAY }], { ma: 'si1', diem: 6 }]].forEach(function (t) {
  var x = mon(t[0], function (c) { c.kho[t[1]] = JSON.stringify(t[2]); }), h = x.l.lichSu(); assert.strictEqual(h.length, 1, t[0]);
  Object.keys(t[3]).forEach(function (k) { assert.strictEqual(h[0][k], t[3][k], t[0] + '.' + k); }); assert.strictEqual(new Date(h[0].luc).getDate(), 22);
  x.l.them({ ma: 'thu', diem: 10, luc: Date.now() }); assert.strictEqual(x.l.lichSu().length, 2); assert(x.c.kho[t[1]], 'khóa cũ phải để nguyên');
});
var qa = mon('qa', function (c) { c.nap('js/qa/data.js'); c.nap('js/qa/dia.js'); c.kho['qa.wrong.v1'] = JSON.stringify([c.QA.bank[3].text, c.QADIA.mcq[1].text, c.QADIA.tf[0].text, 'dia.short.' + c.QADIA.short.findIndex(function (q) { return q.goc; }), 'câu không còn nữa']); });
assert.strictEqual(qa.l.dsSai().map(function (id) { return id.replace(/\d+$/, ''); }).sort().join(), 'qa.dm,qa.ds,qa.dt,qa.m', 'câu sai của trang Quỳnh Anh cũ phải theo sang, cả Sử lẫn Địa');
// localStorage hỏng thì trang vẫn chạy
var hong = mon('su', function (c) { c.kho['mon.su.kq'] = '{hỏng'; c.kho['mon.su.sai'] = '5'; }); assert.strictEqual(hong.l.lichSu().length, 0); assert.strictEqual(hong.l.dsSai().length, 0);
hong.c.localStorage.setItem = function () { throw new Error('đầy'); }; hong.l.cham([{ id: 'su.m1', dung: false }]); hong.l.them({ ma: 'thu', diem: 1 });

console.log('OK: đã dựng và chấm thử ' + tong + ' lượt câu.');
