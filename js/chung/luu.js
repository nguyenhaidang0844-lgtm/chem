/* Những gì lưu trên trình duyệt của học sinh: điểm đã làm, câu sai, câu đã gặp, câu đã đúng (mỗi câu một bông hoa), bài làm dở, tùy chọn, kỷ lục trò chơi.
   Mỗi môn một bộ khóa "mon.<môn>.*". Hỏng hoặc bị chặn localStorage thì coi như chưa có gì, trang vẫn chạy.
   Lịch sử của các trang cũ được chép sang một lần (m.lichSuCu, m.saiCu trong js/mon/*.js); khóa cũ để nguyên. */
(function (g) {
  'use strict';
  var MAX = 200, DO = 6;
  function doc(k, md) { try { var v = JSON.parse(g.localStorage.getItem(k)); return v === null || v === undefined ? md : v; } catch (e) { return md; } }
  function ghi(k, v) { try { g.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function laMap(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }

  // ---------- Bông và quái của một môn, trang chủ đọc được mà không cần nạp kho câu ----------
  // { mã câu: 1 } các câu đang làm đúng. Người dùng cũ chưa có khóa này thì lấy câu đã gặp trừ câu sai
  function daNo(id) {
    var v = doc('mon.' + id + '.no', null); if (v !== null) return laMap(v);
    var s = laMap(doc('mon.' + id + '.sai', {})), o = {};
    Object.keys(laMap(doc('mon.' + id + '.gap', {}))).forEach(function (k) { if (!s[k]) o[k] = 1; });
    return o;
  }
  /* Quái ngủ khi môn đó vừa được học, bỏ lâu thì thức dậy và cành rụng bớt hoa (học lại một bài là đủ hoa như cũ).
     tt: 'ngu' (dưới 3 ngày) · 'gat' (3 đến 6 ngày) · 'thuc'; ngay: số ngày bỏ, null là chưa học lần nào; tuoi: phần hoa còn trên cành */
  function quai(id) {
    var luc = +doc('mon.' + id + '.luc', 0) || 0, kq = doc('mon.' + id + '.kq', []), dg = laMap(doc('mon.' + id + '.do', {}));
    if (Array.isArray(kq) && kq[0]) luc = Math.max(luc, kq[0].luc || 0);
    Object.keys(dg).forEach(function (k) { luc = Math.max(luc, (dg[k] && dg[k].luc) || 0); });
    var n = Object.keys(daNo(id)).length, sai = Object.keys(laMap(doc('mon.' + id + '.sai', {}))).length, ngay = luc ? Math.max(0, Math.floor((Date.now() - luc) / 864e5)) : null;
    return { bong: n, sai: sai, ngay: ngay, tt: ngay === null || ngay > 6 ? 'thuc' : ngay > 2 ? 'gat' : 'ngu', tuoi: ngay === null || ngay <= 7 ? 1 : ngay <= 14 ? 0.6 : 0.3 };
  }
  // Trang không chấm câu (Ngữ văn, SAT, Tiếng Trung) gọi hàm này khi mở, để quái biết là có học
  function vuaHoc(id) { ghi('mon.' + id + '.luc', Date.now()); }

  function mon(m) {
    var K = 'mon.' + m.id + '.';
    // ---------- Điểm đã làm: { ma, ten, kieu, che, diem, thang, dung, so, giay, luc } ----------
    function lichSu() {
      var v = doc(K + 'kq', null);
      if (Array.isArray(v)) return v;
      v = [];
      (m.lichSuCu || []).forEach(function (c) { var l = doc(c.khoa, []); if (Array.isArray(l)) l.forEach(function (x) { try { var y = c.doi(x); if (y && isFinite(y.diem)) v.push(y); } catch (e) { /* mục hỏng thì bỏ */ } }); });
      v.sort(function (a, b) { return (b.luc || 0) - (a.luc || 0); }); v = v.slice(0, MAX);
      if (v.length) ghi(K + 'kq', v);
      return v;
    }
    function them(x) { ghi(K + 'kq', [x].concat(lichSu()).slice(0, MAX)); }
    function xoaLichSu() { ghi(K + 'kq', []); }
    // Điểm cao nhất của từng đề, chỉ tính lần làm trọn đề
    function caoNhat() { var o = {}; lichSu().forEach(function (x) { if (typeof x.diem === 'number' && (o[x.ma] === undefined || x.diem > o[x.ma])) o[x.ma] = x.diem; }); return o; }

    // ---------- Câu sai: { mã câu: số lần sai }. Làm đúng lại một lần thì ra khỏi danh sách ----------
    function sai() {
      var v = doc(K + 'sai', null);
      if (v === null && m.saiCu) { v = {}; m.saiCu(doc).forEach(function (id) { v[id] = 1; }); ghi(K + 'sai', v); }
      return laMap(v);
    }
    function dsSai() { var v = sai(); return Object.keys(v).filter(function (id) { return m.by[id] || (m.cuaMon && m.cuaMon(id)); }); }
    function cham(ds) { // ds: [{ id, dung }]
      var v = sai(), n = daNo(m.id), gap = laMap(doc(K + 'gap', {}));
      ds.forEach(function (x) { gap[x.id] = 1; if (x.dung) { delete v[x.id]; n[x.id] = 1; } else { v[x.id] = (v[x.id] || 0) + 1; delete n[x.id]; } });
      ghi(K + 'sai', v); ghi(K + 'gap', gap); ghi(K + 'no', n); ghi(K + 'luc', Date.now());
    }
    function soBong() { return Object.keys(daNo(m.id)).length; }

    // ---------- Câu đã gặp: để lượt sau ưu tiên câu mới; gặp hết kho rồi thì quay vòng ----------
    function gap(ds, can) {
      var v = laMap(doc(K + 'gap', {}));
      if (ds && ds.length && ds.filter(function (id) { return !v[id]; }).length < Math.min(can || 1, ds.length)) { ds.forEach(function (id) { delete v[id]; }); ghi(K + 'gap', v); }
      return v;
    }

    // ---------- Bài làm dở: { khóa đề: { de, ans, xem, che, giay, i, luc, lam, so } }, giữ vài bài mới nhất ----------
    function dangLam() { return laMap(doc(K + 'do', {})); }
    function giu(k, v) {
      var o = dangLam(); o[k] = v;
      Object.keys(o).sort(function (a, b) { return (o[b].luc || 0) - (o[a].luc || 0); }).slice(DO).forEach(function (x) { delete o[x]; });
      ghi(K + 'do', o);
    }
    function bo(k) { var o = dangLam(); if (o[k]) { delete o[k]; ghi(K + 'do', o); } }

    // ---------- Trò chơi: { trò: { ky, lan } } và số cánh hoa ----------
    function choi() { var v = laMap(doc(K + 'choi', {})); v.canh = v.canh || 0; v.tro = laMap(v.tro); return v; }
    // ky lục mới? tot(a, b): a có hơn b không
    function xongTro(tro, ky, canh, tot) {
      var v = choi(), t = v.tro[tro] = laMap(v.tro[tro]), moi = t.ky === undefined || tot(ky, t.ky), cu = t.ky;
      if (moi) t.ky = ky; t.lan = (t.lan || 0) + 1; v.canh += canh; ghi(K + 'choi', v);
      return { moi: moi && cu !== undefined, dau: cu === undefined, ky: t.ky, canh: v.canh };
    }
    return { lichSu: lichSu, them: them, xoaLichSu: xoaLichSu, caoNhat: caoNhat, sai: sai, dsSai: dsSai, cham: cham, soBong: soBong, gap: gap, dangLam: dangLam, giu: giu, bo: bo, choi: choi, xongTro: xongTro };
  }

  var TC = 'mon.tuychon';
  function tuyChon(k, v) { var o = laMap(doc(TC, {})); if (v === undefined) return o[k]; o[k] = v; ghi(TC, o); return v; }
  // "23/12/2026 14:05" của lịch sử cũ -> mili giây
  function luc(s) { var x = /^(\d+)\/(\d+)\/(\d+) (\d+):(\d+)$/.exec(String(s)); return x ? new Date(+x[3], x[2] - 1, +x[1], +x[4], +x[5]).getTime() : 0; }

  g.Luu = { mon: mon, quai: quai, vuaHoc: vuaHoc, tuyChon: tuyChon, luc: luc, doc: doc, ghi: ghi };
})(window);
