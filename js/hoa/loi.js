/* Săn quái Hóa 12 (hoa-san-quai.html), phần lõi: không đụng tới giao diện nên chạy được trong Node để kiểm thử.
   Nội dung từng bài khai báo bằng SQ.bai({...}) ở js/hoa/bai-1.js … bai-4.js. Câu đánh trùm lấy từ js/exams/topics-ck1.js.

   Một bài: { id (trùng id mục nhỏ), quai, loi, meo: [mẹo], cach: [cách làm] }
   Một mẹo: { k, t, meo, ro, q: 'mã các câu mẹo này giải được', hoi: [câu hỏi nhanh] }; chữ giữa hai dấu * được tô đậm.
   Một cách làm: { k, t, dau, buoc: [...], q, mau: số liệu của câu thật, rand(r): số liệu mới, lam(p): { de, b: [câu hỏi từng bước] }, cuoi }
     Bước cuối của b là đáp số; cuoi = số bước cuối phải tự trả lời khi tự làm (mặc định 1).
   Câu hỏi nhanh (phương án đầu tiên luôn là đáp án đúng, lúc hiện sẽ xáo):
     ['chon', hỏi, [đúng, sai…], vì] · ['ghep', hỏi, [[trái, phải]…], vì] · ['xep', hỏi, [đúng thứ tự], vì]
     ['loai', hỏi, [các nhóm], [[món, số nhóm]…], vì] · ['so', hỏi, đáp số, đơn vị, vì, sai số] */
(function (g) {
  'use strict';
  var C = g.Chem, LIST = [], BY = {}, GOI = null;
  // Số ngày chờ trước lần ôn kế tiếp, theo số lần nhớ đúng
  var CACH = [0, 1, 3, 7, 14, 30];

  function bai(t) { LIST.push(t); BY[t.id] = t; GOI = null; }
  function cauCua(id) { return C.Topics.list.filter(function (t) { return t.id === id; })[0].q; }

  // ---------- Số ----------
  function so(hoi, dap, dv, vi, saiSo) { return ['so', hoi, dap, dv || '', vi || '', saiSo === undefined ? Math.max(Math.abs(dap) * 0.006, 1e-6) : saiSo]; }
  function hien(x) {
    var a = Math.abs(x), s = C.fmt(x, a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : 4).replace('-', '–');
    return a >= 10000 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : s;
  }
  function the(x, dp) { return (x < 0 ? '–' : '+') + Math.abs(x).toFixed(dp === undefined ? 3 : dp).replace('.', ','); }

  // ---------- Ôn ngắt quãng: mỗi món là [mức, ngày ôn lại, số lần gặp, số lần sai] ----------
  function ngay(d) { d = d || new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  // lai = đúng ở lần hỏi lại trong cùng buổi (vừa xem lời giải xong) nên chỉ được mức 1
  function cham(m, dung, hom, lai) {
    var b = m ? m[0] : 0, gap = (m ? m[2] : 0) + (lai ? 0 : 1), sai = m ? m[3] : 0;
    if (!dung) return [0, hom, gap, sai + 1];
    if (lai) return [1, hom + CACH[1], gap, sai];
    if (m && b > 0 && m[1] > hom) return [b, m[1], gap, sai];   // ôn sớm thì giữ nguyên lịch
    b = Math.min(b + 1, CACH.length - 1);
    return [b, hom + CACH[b], gap, sai];
  }
  function thuoc(m) { return !!m && m[0] >= 1; }
  function denHan(m, hom) { return !!m && m[1] <= hom; }
  function chuoi(ds, hom) {
    var co = {}, n = 0, d; (ds || []).forEach(function (x) { co[x] = 1; });
    d = co[hom] ? hom : hom - 1;
    while (co[d]) { n++; d--; }
    return n;
  }

  // ---------- Hàng đợi: sai thì quay lại sau vài câu, chỉ hết khi câu nào cũng đúng ----------
  function hang(ds) {
    var q = ds.map(function (x) { return { x: x, sai: 0 }; }), tong = q.length;
    return {
      tong: tong,
      nay: function () { return q[0]; },
      xong: function () { return tong - q.length; },
      dung: function () { return q.shift(); },
      sai: function (cach) { var o = q.shift(); o.sai++; q.splice(Math.min(cach || 3, q.length), 0, o); return o; }
    };
  }

  // ---------- Bài học ----------
  // Chia mẹo của một bài thành các buổi ngắn 3 – 5 mẹo
  function buoi(t) {
    var n = t.meo.length, k = Math.max(1, Math.round(n / 4)), out = [], i = 0, j;
    for (j = 0; j < k; j++) { var s = Math.ceil((n - i) / (k - j)); out.push(t.meo.slice(i, i + s)); i += s; }
    return out;
  }
  // Mã câu -> mẹo và cách làm giải được câu đó
  function goiY(ma) {
    if (!GOI) {
      GOI = {};
      LIST.forEach(function (t) {
        [['meo', t.meo], ['cach', t.cach]].forEach(function (p) {
          p[1].forEach(function (m) { (m.q ? m.q.split(' ') : []).forEach(function (c) { (GOI[c] = GOI[c] || { meo: [], cach: [] })[p[0]].push({ t: t, m: m }); }); });
        });
      });
    }
    return GOI[ma] || { meo: [], cach: [] };
  }
  function khoaMeo(t, m) { return 'm:' + t.id + '.' + m.k; }
  function khoaCach(t, m) { return 'c:' + t.id + '.' + m.k; }
  function tienDo(t, D) {
    var q = cauCua(t.id), ha = q.filter(function (c) { return thuoc(D['q:' + c]); }).length;
    return {
      ha: ha, tong: q.length, xong: ha === q.length,
      sao: ha === q.length ? 3 : ha * 3 >= q.length * 2 ? 2 : ha * 3 >= q.length ? 1 : 0,
      buoi: buoi(t).map(function (b) { return b.every(function (m) { return !!D[khoaMeo(t, m)]; }); }),
      cach: t.cach.map(function (m) { return !!D[khoaCach(t, m)]; })
    };
  }
  // Chọn câu cho một trận: câu từng sai trước, rồi câu chưa gặp, cuối cùng mới tới câu đã thuộc
  function chonTran(t, D, r, n) {
    var q = r.shuffle(cauCua(t.id)), nhom = [[], [], []];
    q.forEach(function (c) { var m = D['q:' + c]; nhom[!m ? 1 : thuoc(m) ? 2 : 0].push(c); });
    var chua = nhom[0].concat(nhom[1]);
    return chua.length ? r.shuffle(chua.slice(0, n)) : nhom[2].slice(0, n);
  }
  // Những món tới ngày ôn, trả về [{ loai, t, m | ma }]
  function canOn(D, hom) {
    var out = [];
    LIST.forEach(function (t) {
      t.meo.forEach(function (m) { if (denHan(D[khoaMeo(t, m)], hom)) out.push({ loai: 'meo', t: t, m: m, k: khoaMeo(t, m) }); });
      t.cach.forEach(function (m) { if (denHan(D[khoaCach(t, m)], hom)) out.push({ loai: 'cach', t: t, m: m, k: khoaCach(t, m) }); });
      cauCua(t.id).forEach(function (c) { if (denHan(D['q:' + c], hom)) out.push({ loai: 'cau', t: t, ma: c, k: 'q:' + c }); });
    });
    return out;
  }

  // ---------- Chấm câu hỏi ----------
  function dungSo(a, s) { var v = C.parseNum(String(s === undefined ? '' : s).replace('–', '-').replace('−', '-')); return !isNaN(v) && Math.abs(v - a[2]) <= (a[5] === undefined ? 0.0011 : a[5]); }
  function dungCau(q, tl) {
    if (q.type === 'tf') return q.items.filter(function (it, i) { return tl && tl[i] === it.a; }).length;
    return C.scoreQuestion(q, tl) > 0 ? 4 : 0;
  }

  // ---------- Hình quái (js/hoa/quai.js) ----------
  function hinh(id) {
    var h = g.SanQuai.HINH[id], s = '';
    h.r.forEach(function (r, y) {
      for (var x = 0, n; x < r.length; x += n) {
        var c = r.charAt(x); n = 1; while (r.charAt(x + n) === c) n++;
        if (c !== '.') s += '<rect x="' + x + '" y="' + y + '" width="' + n + '" height="1" fill="' + (c === 'k' ? '#2a0a14' : c === 'w' ? '#fff' : h.c[c]) + '"/>';
      }
    });
    return '<svg class="quai" viewBox="0 0 20 20" shape-rendering="crispEdges" aria-hidden="true">' + s + '</svg>';
  }

  g.SanQuai = {
    hinh: hinh, KEY: 'hoa12.sanquai.v1', CACH: CACH, bai: bai, list: function () { return LIST; }, lay: function (id) { return BY[id]; }, cauCua: cauCua,
    so: so, hien: hien, the: the, ngay: ngay, cham: cham, thuoc: thuoc, denHan: denHan, chuoi: chuoi, hang: hang, buoi: buoi, goiY: goiY,
    khoaMeo: khoaMeo, khoaCach: khoaCach, tienDo: tienDo, chonTran: chonTran, canOn: canOn, dungSo: dungSo, dungCau: dungCau
  };
})(window);
