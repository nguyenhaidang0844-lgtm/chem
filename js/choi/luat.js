/* Luật của các trò chơi, tách khỏi giao diện để kiểm thử trong Node (tools/test-choi.js). */
(function (g) {
  'use strict';
  var C = g.Chem;

  // ---------- Leo tháp: đúng lên một tầng, sai rụng một cánh (có bùa thì không), cứ 5 tầng được trả lại một cánh ----------
  var CANH = 3;
  function leo(s, ok, bua) {
    var t = { tang: s.tang, canh: s.canh, nghi: false };
    if (ok) { t.tang++; if (t.tang % 5 === 0) { t.nghi = true; t.canh = Math.min(CANH, t.canh + 1); } } else if (!bua) t.canh--;
    return t;
  }
  // Độ khó theo vị trí câu trong đề thật: 6 câu đầu dễ, 6 câu cuối khó. Đề cương thì không xếp khó dần nên trả về 0
  function bac(x) { return x.de && x.de !== 'dc' && x.so && /^(de|ly|do|si|dt)\d/.test(x.de) ? Math.min(3, Math.ceil(x.so / 6)) : 0; }
  function bacTang(tang) { return tang < 5 ? 1 : tang < 12 ? 2 : 3; }

  // ---------- Bắt bài: môn không có câu đúng/sai thì lấy một phương án của câu trắc nghiệm làm nhận định ----------
  function nhanDinh(q, r) {
    var dung = r.next() < 0.5, k = q.correct; if (!dung) do { k = r.int(0, q.options.length - 1); } while (k === q.correct);
    return { id: q.id, type: 'tf', chu: q.chu, text: q.text, doan: q.doan, img: q.img, tables: q.tables, mot: true, items: [{ t: q.options[k], a: dung, explain: (dung ? '' : 'Đáp án là: ' + q.options[q.correct].replace(/[.\s]+$/, '') + '. ') + (C.nhacChuCai(q.explain) ? '' : q.explain || '') }] };
  }

  // ---------- Phá két ----------
  function phim(s, k) { // nhập như ô đáp án phần III: tối đa 6 kí tự, một dấu phẩy, dấu trừ chỉ đứng đầu
    if (k === 'xoa') return s.slice(0, -1);
    if (k === '-') return s.charAt(0) === '–' ? s.slice(1) : ('–' + s).slice(0, 6);
    if (s.length >= 6) return s;
    if (k === ',') return s.indexOf(',') >= 0 || !/\d/.test(s) ? s : s + ',';
    return /^\d$/.test(k) ? s + k : s;
  }
  function so(s) { return C.parseNum(String(s).replace('–', '-')); }
  function moDuoc(q, s) { var v = so(s); return !isNaN(v) && Math.abs(v - q.answer) <= (q.tol !== undefined ? q.tol : 0.0051); }
  function lech(q, s) { return so(s) < q.answer ? 'lớn hơn' : 'nhỏ hơn'; }
  function namNao(the) { // sự kiện -> "xảy ra năm nào", đáp án là 4 chữ số của két
    var out = []; (the.thang || []).forEach(function (t) { if (t.nam) t.ds.forEach(function (x) { out.push({ type: 'short', chu: 'thuong', text: x[0] + ' vào năm nào?', answer: Math.floor(x[1] / 10000), tol: 0, unit: '', explain: x[0] + ': ' + x[2] + '.' }); }); });
    return out;
  }

  // ---------- Ghép đôi ----------
  function capHoa(SQ) { // bộ ghép có sẵn trong mẹo của Săn quái
    var out = []; SQ.list().forEach(function (t) { t.meo.forEach(function (m) { m.hoi.forEach(function (h) { if (h[0] === 'ghep') out.push({ ten: h[1], ds: h[2], bai: t.id }); }); }); });
    return out;
  }
  // Câu trắc nghiệm hỏi thẳng một thứ, đáp án ngắn: ghép câu hỏi với đáp án. Bỏ câu kiểu "nào sau đây" vì phải nhìn phương án mới trả lời được
  function capMcq(ds) {
    var co = {};
    return ds.map(function (x) { return x.goc; }).filter(function (q) { return typeof q !== 'function' && !q.img && !q.tables && q.text.length <= 110 && q.options[q.answer].length <= 44 && !/sau đây|dưới đây|nào sau|không (phải|đúng|thuộc)|hình|bảng|trên|ở đâu\?|\n/i.test(q.text); })
      .map(function (q) { return [q.text.replace(/\s*[:?]?\s*$/, ''), q.options[q.answer].replace(/\.\s*$/, '')]; }).filter(function (p) { if (co[p[1].toLowerCase()]) return false; return (co[p[1].toLowerCase()] = true); });
  }
  // Ba đợt, mỗi đợt một bộ khác nhau, tối đa 5 cặp; vế phải trong một đợt không trùng nhau
  function baDot(bo, r, pv) {
    var ds = bo.filter(function (b) { return !pv || !b.bai || pv.charAt(0) !== 'b' || pv === 'b:' + b.bai; }); if (!ds.length) ds = bo;
    var out = [], q = r.shuffle(ds), i = 0;
    while (out.length < 3 && i < 12) { var b = q[i % q.length], da = out.filter(function (o) { return o.goc === b; }).reduce(function (a, o) { return a.concat(o.ds); }, []), con = r.shuffle(b.ds.filter(function (p) { return da.indexOf(p) < 0; })), co = {}, ra = []; con.forEach(function (p) { if (ra.length < 5 && !co[p[1]]) { co[p[1]] = 1; ra.push(p); } }); if (ra.length >= 3) out.push({ ten: b.ten, ds: ra, goc: b }); i++; }
    return out;
  }

  // ---------- Dòng thời gian ----------
  function rutThe(t, r, n) { // một thẻ đặt sẵn ở giữa, n thẻ phải xếp
    var q = r.shuffle(t.ds).slice(0, n + 1), giua = q.slice().sort(function (a, b) { return a[1] - b[1]; })[Math.floor(q.length / 2)];
    return { dat: [giua], con: q.filter(function (x) { return x !== giua; }) };
  }
  function cho(dat, the) { var i = 0; while (i < dat.length && dat[i][1] < the[1]) i++; return i; }

  // ---------- Đấu đôi: câu ngắn để vừa nửa màn hình điện thoại ----------
  function cauNgan(x) { var q = x.goc; return typeof q !== 'function' && !q.img && !q.tables && !q.doan && q.text.length <= 170 && q.options.length === 4 && q.options.every(function (o) { return o.length <= 64; }); }

  function canh(phan) { return phan >= 0.8 ? 3 : phan >= 0.5 ? 2 : 1; }
  g.LuatChoi = { CANH: CANH, leo: leo, bac: bac, bacTang: bacTang, nhanDinh: nhanDinh, phim: phim, so: so, moDuoc: moDuoc, lech: lech, namNao: namNao, capHoa: capHoa, capMcq: capMcq, baDot: baDot, rutThe: rutThe, cho: cho, cauNgan: cauNgan, canh: canh };
})(window);
