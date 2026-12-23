/* Kho câu và luật ra đề dùng chung cho mọi môn. Không đụng tới giao diện, chạy được trong Node (kiểm thử: tools/test-chung.js).

   Mỗi môn khai báo một lần bằng Kho.khai({...}) trong js/mon/<môn>.js:
     id, ten, ngan      tên môn, tên ngắn trên thanh đầu trang
     khung              số câu từng phần của một đề, vd { mcq: 18, tf: 4, short: 6 }
     phut, thang        thời gian một đề (phút), thang điểm
     diem               điểm một câu nếu khác 0,25 / 1 / 0,25 (tùy chọn)
     chu: 'thuong'      môn không có công thức: chữ liền số không bị hạ chỉ số
     chuong             [{ id, ten, moTa, bai: [{ id, ten, moTa }] }]
     cau                [{ id, loai, goc, ch, bai, de, nhan }]; goc là câu gốc trong file dữ liệu (hoặc hàm sinh số)
     nhomDe, de         đề có sẵn: [{ id, ten, moTa, nhom, phut, tai, tron: [mã đề nguồn] }]
     maTran             đề thử lấy bao nhiêu câu ở đâu: { mcq: [[phạm vi, số câu], …] }; bỏ trống thì chia theo tỉ lệ kho
   Phạm vi viết bằng chuỗi: '' cả môn · 'c:<chương>' · 'b:<bài>' · 'd:<đề>'; hoặc mảng các chuỗi đó.

   KIỂU ĐỀ (môn nào cũng cùng luật, xem bảng trong js/chung/README.md):
     phan  Luyện theo phần  số câu bằng đúng một phần của đề, câu chưa gặp ra trước
     bai   Cả bài           mọi câu trong phạm vi, xếp phần I → II → III
     thu   Đề thử           bốc theo ma trận, mỗi lần một đề khác
     de    Đề có sẵn        giữ thứ tự câu của đề gốc
     hard  Hardcore         trộn nhiều nguồn, các dạng câu nằm lẫn nhau, đảo cả ý đúng/sai
     sai   Câu sai          những câu từng làm sai */
(function (g) {
  'use strict';
  var C = g.Chem, LOAI = ['mcq', 'tf', 'short', 'cloze'], MA = { m: 'mcq', t: 'tf', s: 'short' }, MON = {};

  function seedMoi() { return 100000 + Math.floor(Math.random() * 900000000); }
  function bam(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  // ---------- Khai báo ----------
  function khai(m) {
    m.thang = m.thang || 10; m.chuong = m.chuong || []; m.de = m.de || []; m.nhomDe = m.nhomDe || []; m.by = {};
    m.phan = LOAI.filter(function (l) { return m.khung[l]; });
    m.soCau = m.phan.reduce(function (a, l) { return a + m.khung[l]; }, 0);
    var ds = m.cau || []; m.cau = []; MON[m.id] = m; nhap(m, ds);
    return m;
  }
  function nhap(m, ds) { ds.forEach(function (x) { if (!m.by[x.id]) { m.by[x.id] = x; m.cau.push(x); } }); }
  // Câu của các đề khai trong js/exams, js/ly, js/sinh (Chem.Exams): mã câu = <đề>.<m|t|s><số thứ tự>
  function tuDe(loc, them) {
    var out = [];
    C.Exams.list().filter(function (e) { return loc.test(e.id) && !e.blend; }).forEach(function (e) {
      Object.keys(MA).forEach(function (k) {
        C.Exams.parts(e.id)[MA[k]].forEach(function (q, i) {
          var x = { id: e.id + '.' + k + (i + 1), loai: MA[k], goc: q, de: e.id, so: i + 1 }, t = them(x, e);
          Object.keys(t).forEach(function (f) { x[f] = t[f]; }); out.push(x);
        });
      });
    });
    return out;
  }

  // ---------- Tìm câu ----------
  function trong(x, pv) {
    if (!pv) return true;
    if (Array.isArray(pv)) return pv.some(function (p) { return trong(x, p); });
    var v = pv.slice(2); return pv.charAt(0) === 'c' ? x.ch === v : pv.charAt(0) === 'b' ? x.bai === v : x.de === v;
  }
  // Hai câu cùng nội dung ở hai đề chỉ tính một lần
  function khoa(x) {
    if (x.khoa) return x.khoa;
    var q = x.goc; if (typeof q === 'function') return (x.khoa = x.id);
    return (x.khoa = [q.text, (q.options || []).slice().sort().join('|'), (q.items || []).map(function (y) { return y.t; }).sort().join('|')].join('¦'));
  }
  function loc(m, loai, pv) {
    var co = {};
    return m.cau.filter(function (x) { if ((loai && x.loai !== loai) || !trong(x, pv) || co[khoa(x)]) return false; return (co[khoa(x)] = true); });
  }
  // Số câu của một phần trong phạm vi; môn nạp dữ liệu dần (Công nghệ) tự khai m.dem
  function dem(m, loai, pv) { return m.dem ? m.dem(loai, pv) : loc(m, loai, pv).length; }

  // ---------- Dựng câu ----------
  var THAM = /(cả\s+[ABCD]\b|phương án\s+[ABCD]\b|(^|[\s(])[ABCD]\s+và\s+[ABCD]([\s.,)]|$)|(tất cả|cả hai|cả ba)\s+(các\s+)?(phương án|đáp án|ý)\b)/i;
  // Phương án phải giữ thứ tự: đã đánh dấu fixed, lời giải nhắc chữ cái, phương án nhắc nhau, hoặc toàn số xếp tăng dần
  function giuThuTu(q) {
    if (q.luonXao) return false;
    return !!q.fixed || C.nhacChuCai(q.explain) || q.options.some(function (t) { return THAM.test(t); }) || q.options.every(function (t) { return /^[\d.,\s%−–-]/.test(String(t)); });
  }
  // Ý sau nối theo ý trước ("khi đó", "quá trình này") thì giữ thứ tự a b c d
  function noiY(q) { return q.items.some(function (x) { return /(khi|lúc) đó| này(?=[\s.,;:]|$)/i.test(x.t); }); }
  function dienTu(q, r, giu) { // [[cụm từ]] thành chỗ trống; giu: chỉ để trống bấy nhiêu cụm
    var p = q.text.split(/\[\[|\]\]/), on = p.map(function (_, k) { return k; }).filter(function (k) { return k % 2; }), seg = [], keys = [];
    if (giu && giu < on.length) on = r.shuffle(on).slice(0, giu);
    p.forEach(function (s, k) { if (on.indexOf(k) >= 0) { seg.push({ key: s }); keys.push(s); } else seg.push(s); });
    return { text: q.title, seg: seg, keys: keys, bank: r.shuffle(keys) };
  }
  // Một câu, dựng từ mã và seed: cùng seed luôn ra cùng số liệu, cùng thứ tự phương án
  function dung1(m, id, de) {
    var x = m.by[id], r = C.makeRng(bam(de.seed + '|' + id)), q;
    if (x.loai === 'cloze') q = dienTu(x.goc, r, de.giuTrong);
    else q = typeof x.goc === 'function' ? x.goc(r) : JSON.parse(JSON.stringify(x.goc));
    q.type = x.loai; q.id = id; if (m.chu) q.chu = m.chu;
    var max = (de.diem || m.diem || {})[x.loai]; if (max) q.max = max;
    if (q.type === 'mcq') {
      var goc = q.options, idx = goc.map(function (_, i) { return i; }); if (!giuThuTu(q)) idx = r.shuffle(idx);
      q.correct = idx.indexOf(q.answer); q.options = idx.map(function (i) { return goc[i]; });
    }
    if (q.type === 'tf' && de.kieu === 'hard' && !noiY(q)) q.items = r.shuffle(q.items);
    if (de.kieu === 'hard' || de.kieu === 'sai' || de.kieu === 'thu' || de.kieu === 'phan') { if (x.nhan) q.nguon = x.nhan; }
    return q;
  }
  function dungCau(m, de) { return de.ids.map(function (id) { return dung1(m, id, de); }); }
  // Dấu vết để một đề bốc ngẫu nhiên không có hai câu cùng dạng chỉ khác số
  function dang(m, x, seed) {
    var q = typeof x.goc === 'function' ? x.goc(C.makeRng(bam(seed + '|' + x.id))) : x.goc;
    return String(q.text).replace(/[\d,.]+/g, '#').replace(/\s+/g, ' ').slice(0, 70) + '|' + (q.options ? q.options.map(function (o) { return String(o).replace(/[\d,.]+/g, '#'); }).sort().join('|').slice(0, 60) : '');
  }

  // ---------- Bốc câu ----------
  // Câu chưa gặp ra trước. gap: { mã câu: 1 } hoặc hàm (các mã, số cần) -> { … } (Luu.mon(m).gap, tự quay vòng khi gặp hết kho).
  // co: { dấu vết } để tránh hai câu cùng dạng; hết lựa chọn thì vẫn lấy cho đủ
  function rut(m, ds, n, r, gap, seed, co) {
    var a = r.shuffle(ds), out = [], bo = [], da = typeof gap === 'function' ? gap(ma(ds), n) : gap || {};
    a = a.filter(function (x) { return !da[x.id]; }).concat(a.filter(function (x) { return da[x.id]; }));
    a.forEach(function (x) {
      if (out.length >= n) return;
      if (co) { var d = dang(m, x, seed); if (co[d]) { bo.push(x); return; } co[d] = 1; }
      out.push(x);
    });
    return out.concat(bo).slice(0, n);
  }
  // Chia n suất theo tỉ lệ, không vượt số câu có sẵn
  function chia(n, co) {
    var tong = co.reduce(function (a, b) { return a + b; }, 0), out, du;
    if (!tong) return co.map(function () { return 0; });
    n = Math.min(n, tong);
    out = co.map(function (c) { return Math.floor(n * c / tong); });
    du = co.map(function (c, i) { return { i: i, r: n * c / tong - out[i] }; }).sort(function (a, b) { return b.r - a.r; });
    for (var k = 0, con = n - out.reduce(function (a, b) { return a + b; }, 0); con > 0; k = (k + 1) % du.length) if (out[du[k].i] < co[du[k].i]) { out[du[k].i]++; con--; }
    return out;
  }
  function ma(ds) { return ds.map(function (x) { return x.id; }); }
  function theoLoai(m, ds, r) { return m.phan.concat(LOAI.filter(function (l) { return m.phan.indexOf(l) < 0; })).reduce(function (a, l) { return a.concat(r.shuffle(ds.filter(function (x) { return x.loai === l; }))); }, []); }
  function tenPham(m, pv) {
    if (!pv) return '';
    var v = pv.slice(2), ten = '';
    if (pv.charAt(0) === 'd') return (deCua(m, v) || {}).ten || '';
    m.chuong.forEach(function (c) { if (pv.charAt(0) === 'c' && c.id === v) ten = c.ten; (c.bai || []).forEach(function (b) { if (pv.charAt(0) === 'b' && b.id === v) ten = b.ten; }); });
    return ten;
  }
  function deCua(m, id) { return m.de.filter(function (d) { return d.id === id; })[0]; }
  var TEN = { mcq: 'Trắc nghiệm', tf: 'Đúng / sai', short: 'Trả lời ngắn', cloze: 'Điền cụm từ' }, LA = ['I', 'II', 'III', 'IV'];
  function tenPhan(m, loai) { return 'Phần ' + LA[Math.max(0, m.phan.indexOf(loai))]; }

  // ---------- Các kiểu đề ----------
  function dePhan(m, loai, pv, seed, gap) {
    var r = C.makeRng(seed), ds = rut(m, loc(m, loai, pv), m.khung[loai], r, gap);
    return { kieu: 'phan', ma: 'phan:' + loai + ':' + (pv || ''), ten: (m.phan.length > 1 ? tenPhan(m, loai) + ' · ' : '') + TEN[loai], phu: tenPham(m, pv), ids: ma(ds), seed: seed, lai: ['phan', loai, pv || ''] };
  }
  function deBai(m, pv, seed) {
    var r = C.makeRng(seed);
    return { kieu: 'bai', ma: 'bai:' + (pv || ''), ten: tenPham(m, pv) || 'Cả môn', phu: 'Cả bài', ids: ma(theoLoai(m, loc(m, null, pv), r)), seed: seed, lai: ['bai', pv || ''] };
  }
  function deThu(m, seed, gap) {
    var r = C.makeRng(seed), co = {}, ids = [];
    if (m.deThu) ids = m.deThu(r, gap);
    else m.phan.forEach(function (l) {
      var o = (m.maTran || {})[l], ra = [];
      if (!o) { // không có ma trận: chia theo tỉ lệ số câu của từng chương
        var pv = m.chuong.map(function (c) { return 'c:' + c.id; }), so = chia(m.khung[l], pv.map(function (p) { return loc(m, l, p).length; }));
        o = pv.map(function (p, i) { return [p, so[i]]; });
      }
      o.forEach(function (y) { ra = ra.concat(rut(m, loc(m, l, y[0]).filter(function (x) { return ra.indexOf(x) < 0 && (!m.thuTuDe || x.de === m.thuTuDe); }), y[1], r, gap, seed, co)); });
      ids = ids.concat(ma(r.shuffle(ra)));
    });
    var de = { kieu: 'thu', ma: 'thu', ten: 'Đề thử', ids: ids, seed: seed, phut: m.phut, lai: ['thu'] };
    if (m.giuTrong) de.giuTrong = m.giuTrong;
    return de;
  }
  function deCo(m, id, seed, gap) {
    var d = deCua(m, id), r = C.makeRng(seed), ids = [], co = {};
    if (d.dung) ids = d.dung(seed); // môn có cách dựng đề riêng (Công nghệ)
    else if (d.tron) m.phan.forEach(function (l) { ids = ids.concat(ma(rut(m, loc(m, l, d.tron.map(function (x) { return 'd:' + x; })), m.khung[l], r, gap, seed, co))); });
    else m.phan.forEach(function (l) { ids = ids.concat(ma(m.cau.filter(function (x) { return x.de === id && x.loai === l; }))); });
    var de = { kieu: 'de', ma: id, ten: d.ten, phu: d.phu || '', ids: ids, seed: d.seed || seed, phut: d.phut || m.phut, lai: ['de', id] };
    if (d.tron || d.ngau) de.ngau = true;
    if (d.diem) de.diem = d.diem;
    return de;
  }
  // Nguồn để trộn hardcore: các đề có sẵn; môn chỉ có đề cương thì trộn theo chuyên đề
  function nguon(m) {
    if (m.nguon) return m.nguon();
    var ds = m.de.filter(function (d) { return !d.tron && !d.dung; });
    if (ds.length > 1) return ds.map(function (d) { return { pv: 'd:' + d.id, ten: d.ten, moTa: d.phu, nhom: d.nhom }; });
    return m.chuong.map(function (c) { return { pv: 'c:' + c.id, ten: c.ngan || c.ten, moTa: c.ngan ? c.ten : '' }; });
  }
  function han(m, l, n) { return n ? m.khung[l] * n : Infinity; } // n: gấp mấy lần một đề; 0 là làm hết
  function demHard(m, pvs, n) { return m.phan.reduce(function (a, l) { return a + Math.min(han(m, l, n), dem(m, l, pvs)); }, 0); }
  function phutCho(m, so) { return Math.ceil(so * m.phut / m.soCau / 5) * 5; }
  function deHard(m, pvs, n, seed, tuDong) {
    var r = C.makeRng(seed), out = [], used = {}, co = {};
    m.phan.forEach(function (l) {
      var by = {}, can = han(m, l, n), got = 0;
      r.shuffle(pvs).forEach(function (p) { by[p] = r.shuffle(m.cau.filter(function (x) { return x.loai === l && trong(x, p); })); });
      // luôn lấy từ nguồn đang góp ít câu nhất, để nguồn nào đã chọn cũng có câu
      while (got < can) {
        var con = Object.keys(by).filter(function (p) { return by[p].length; }); if (!con.length) break;
        var p = con.reduce(function (a, b) { return (used[b] || 0) < (used[a] || 0) ? b : a; }), x = by[p].pop();
        if (co[khoa(x)]) continue; co[khoa(x)] = 1; out.push(x); used[p] = (used[p] || 0) + 1; got++;
      }
    });
    var ten = nguon(m).filter(function (y) { return pvs.indexOf(y.pv) >= 0; }).map(function (y) { return y.ten; });
    return { kieu: 'hard', ma: 'hard', ten: 'Hardcore', phu: ten.length > 4 ? ten.slice(0, 3).join(' + ') + ' + ' + (ten.length - 3) + ' nguồn khác' : ten.join(' + '),
      ids: ma(r.shuffle(out)), seed: seed, phut: phutCho(m, out.length), thang: 10, lai: ['hard', pvs, n, !!tuDong] };
  }
  // Máy tự bốc: có nhiều đề thì lấy 4 đề, trộn thành đề bằng một đề thật; môn trộn theo chuyên đề thì lấy hết
  function hardTuDong(m, seed) {
    var ds = nguon(m).map(function (y) { return y.pv; }), r = C.makeRng(seed + 7);
    return ds[0].charAt(0) === 'd' ? deHard(m, r.shuffle(ds).slice(0, 4), 1, seed, true) : deHard(m, ds, 0, seed, true);
  }
  function deSai(m, ids, seed, ten) {
    var r = C.makeRng(seed), ds = ids.filter(function (id) { return m.by[id]; }).map(function (id) { return m.by[id]; });
    return { kieu: 'sai', ma: 'sai', ten: ten || 'Câu sai', ids: ma(theoLoai(m, ds, r)), seed: seed, lai: ['sai'] };
  }
  // Ra đề mới cùng kiểu với đề vừa làm
  function raLai(m, de, seed, gap) {
    var l = de.lai;
    if (l[0] === 'phan') return dePhan(m, l[1], l[2], seed, gap);
    if (l[0] === 'bai') return deBai(m, l[1], seed);
    if (l[0] === 'thu') return deThu(m, seed, gap);
    if (l[0] === 'de') return deCo(m, l[1], seed, gap);
    if (l[0] === 'hard') return l[3] ? hardTuDong(m, seed) : deHard(m, l[1], l[2], seed);
    return deSai(m, de.ids, seed, de.ten);
  }

  // ---------- Chấm ----------
  function tron2(x) { return Math.round(x * 100) / 100; }
  function chamDe(m, de, qs, ans) {
    var phan = {}, tho = 0, max = 0, dung = 0, lam = 0;
    var cau = qs.map(function (q, i) {
      var d = C.scoreQuestion(q, ans[i]), f = C.fullScore(q), p = phan[q.type] || (phan[q.type] = { d: 0, max: 0, dung: 0, so: 0 }), ok = d >= f - 1e-9, tl = C.isAnswered(q, ans[i]);
      tho += d; max += f; p.d += d; p.max += f; p.so++; if (ok) { p.dung++; dung++; } if (tl) lam++;
      return { d: d, max: f, ok: ok, lam: tl };
    });
    Object.keys(phan).forEach(function (l) { phan[l].d = tron2(phan[l].d); phan[l].max = tron2(phan[l].max); });
    var tinh = de.kieu === 'thu' || de.kieu === 'de' || de.kieu === 'hard', thang = de.thang || m.thang; // hardcore luôn quy về thang 10
    return { diem: tinh ? tron2(Math.abs(max - thang) < 1e-6 ? tho : tho / max * thang) : null, thang: thang, dung: dung, lam: lam, so: qs.length, phan: phan, cau: cau };
  }

  g.Kho = {
    LOAI: LOAI, TEN: TEN, khai: khai, nhap: nhap, tuDe: tuDe, mon: function (id) { return MON[id]; }, seedMoi: seedMoi, bam: bam, loc: loc, dem: dem, dung1: dung1, dungCau: dungCau,
    giuThuTu: giuThuTu, noiY: noiY, rut: rut, chia: chia, tenPham: tenPham, tenPhan: tenPhan, deCua: deCua, nguon: nguon, demHard: demHard, phutCho: phutCho,
    dePhan: dePhan, deBai: deBai, deThu: deThu, deCo: deCo, deHard: deHard, hardTuDong: hardTuDong, deSai: deSai, raLai: raLai, cham: chamDe
  };
})(window);
